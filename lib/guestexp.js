// Guest Experience Intelligence: guest feedback → patterns → training or management actions.
// Feedback is recorded by staff, imported from surveys/review exports, analysed with rules (always) and
// optionally with Claude. Every insight lists the feedback records behind it. Training is only
// recommended when the evidence points to training – staffing, equipment, maintenance, systems and
// procedures go to management. Nothing here names or blames individual employees.
const G = require('./guest-themes');
const { THEMES, CAUSES } = G;

const SOURCES = ['manual', 'complaint', 'survey', 'post_stay', 'review', 'questionnaire', 'compliment', 'service_recovery'];
const TYPES = ['complaint', 'compliment', 'comment'];
const SENTIMENTS = ['positive', 'neutral', 'negative'];
const SEVERITY = ['low', 'medium', 'high', 'critical'];
const STATUS = ['open', 'in_progress', 'resolved', 'closed'];
const ACTION_STATUS = ['planned', 'in_progress', 'done'];
const DAY = 864e5;
const AI_MODEL = 'claude-opus-5-5';

module.exports = function guestexp(app, h) {
  const { db, save, id, now, auth, bad, str, can, userHotels } = h;
  const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
  const addDays = (day, n) => new Date(new Date(day + 'T12:00:00Z').getTime() + n * DAY).toISOString().slice(0, 10);
  const isDay = v => /^\d{4}-\d{2}-\d{2}$/.test(v || '');
  const store = k => { if (!Array.isArray(db()[k])) db()[k] = []; return db()[k]; };
  const L = (v, lang) => v && typeof v === 'object' ? (v[lang] || v.en || v.de || '') : String(v || '');
  const both = v => v && typeof v === 'object' ? [v.de, v.en].filter(Boolean).join(' ') : String(v || '');
  const langOf = req => h.langOf(req.user) === 'de' ? 'de' : 'en';

  /* ---------- scope ---------- */
  // hotels this request looks at: the selected hotel, or all of the person's hotels ("*")
  const scope = req => req.hotel && req.hotel !== '*' ? [req.hotel] : userHotels(req.user);
  const inScope = (req, x) => scope(req).includes(x.hotelId);
  const mayView = req => can(req.user, 'feedback.view', 'feedback.manage');
  const mayManage = (req, x) => can(req.user, 'feedback.manage') && (!x || userHotels(req.user).includes(x.hotelId));
  const visible = req => store('feedback').filter(f => inScope(req, f) && (mayView(req) || f.createdBy === req.user.id));
  const homeHotel = req => scope(req)[0] || '';

  /* ---------- helpers ---------- */
  const deptName = key => {
    const words = G.DEPTS[key] || [];
    return (db().settings.departments || []).find(d => { const n = d.toLowerCase(); return words.some(w => w.length <= 3 ? n === w : n.includes(w)); }) || '';
  };
  const userOk = (uid, hotelId) => db().users.find(u => u.id === uid && u.active !== false && (can(u, 'hotels.all') || (u.hotels || []).includes(hotelId)));
  const mask = v => v ? '••••' + String(v).slice(-2) : '';
  const textOf = f => `${f.title || ''} ${f.description || ''}`;
  const causeOf = f => f.cause || G.suggestCause(textOf(f), (f.themes || [])[0]);

  const clean = (b, req, old) => {
    const hotels = userHotels(req.user);
    const hotelId = hotels.includes(b.hotelId) ? b.hotelId : (old ? old.hotelId : homeHotel(req));
    const type = TYPES.includes(b.type) ? b.type : (old ? old.type : 'comment');
    const rating = Math.max(0, Math.min(5, Math.round(Number(b.rating) || 0)));
    const title = str(b.title, 160).trim(), description = str(b.description, 4000).trim();
    const text = `${title} ${description}`;
    let themes = Array.isArray(b.themes) ? b.themes.filter(k => G.theme(k)).slice(0, 3) : null;
    if (!themes || (!themes.length && !old)) themes = G.suggestThemes(text);
    const t0 = G.theme(themes[0]);
    const manage = can(req.user, 'feedback.manage');
    const rec = {
      hotelId, date: isDay(b.date) && b.date <= today() ? b.date : (old ? old.date : today()),
      source: SOURCES.includes(b.source) ? b.source : (old ? old.source : (type === 'complaint' ? 'complaint' : type === 'compliment' ? 'compliment' : 'manual')),
      platform: str(b.platform, 40).trim(), externalId: str(b.externalId, 120).trim(),
      type, rating, sentiment: SENTIMENTS.includes(b.sentiment) ? b.sentiment : G.suggestSentiment({ rating, type, text }),
      department: str(b.department, 80).trim() || (t0 ? deptName(t0.dept) : ''), themes,
      area: str(b.area, 80).trim(), severity: SEVERITY.includes(b.severity) ? b.severity : (old ? old.severity : (type === 'compliment' ? 'low' : 'medium')),
      title, description,
    };
    if (manage) Object.assign(rec, {
      status: STATUS.includes(b.status) ? b.status : (old ? old.status : (type === 'compliment' ? 'closed' : 'open')),
      assignedTo: b.assignedTo && userOk(b.assignedTo, hotelId) ? b.assignedTo : '',
      resolution: str(b.resolution, 2000).trim(),
      sopId: db().wiki.some(p => p.id === b.sopId) ? b.sopId : '', courseId: db().courses.some(c => c.id === b.courseId) ? b.courseId : '',
      cause: CAUSES.includes(b.cause) ? b.cause : '',
      reservationRef: str(b.reservationRef, 40).replace(/[^\w\-\/ ]/g, '').trim(),
    });
    else if (!old) Object.assign(rec, { status: type === 'compliment' ? 'closed' : 'open', assignedTo: '', resolution: '', sopId: '', courseId: '', cause: '',
      reservationRef: str(b.reservationRef, 40).replace(/[^\w\-\/ ]/g, '').trim() });
    return rec;
  };
  const out = (f, req) => {
    const manage = mayManage(req, f);
    const u = f.assignedTo ? db().users.find(x => x.id === f.assignedTo) : null;
    return { ...f, reservationRef: manage ? f.reservationRef : mask(f.reservationRef), assignedName: u ? u.name : '',
      suggestedCause: f.cause ? '' : causeOf(f), mayEdit: manage, createdByName: (db().users.find(x => x.id === f.createdBy) || {}).name || '' };
  };

  /* ---------- meta: catalogue, people, SOPs and courses to link ---------- */
  app.get('/api/guest/meta', auth('feedback.add', 'feedback.view', 'feedback.manage'), (req, res) => {
    const lang = langOf(req), hs = scope(req);
    const view = mayView(req);
    res.json({
      themes: THEMES.map(t => ({ key: t.key, label: L(t.label, lang), dept: t.dept, deptName: deptName(t.dept), area: L(t.area, lang), cause: t.cause })),
      causes: CAUSES.map(k => ({ key: k, label: L(G.CAUSE_LABEL[k], lang) })),
      departments: db().settings.departments || [],
      hotels: (db().settings.hotels || []).filter(x => userHotels(req.user).includes(x.id)).map(x => ({ id: x.id, name: x.name })),
      home: homeHotel(req),
      managers: view ? db().users.filter(u => u.active !== false && can(u, 'feedback.manage', 'feedback.view') && (can(u, 'hotels.all') || (u.hotels || []).some(x => hs.includes(x))))
        .map(u => ({ id: u.id, name: u.name, department: u.department || '' })).sort((a, b) => a.name.localeCompare(b.name)) : [],
      sops: view ? db().wiki.filter(p => !(p.hotels || []).length || p.hotels.some(x => hs.includes(x))).map(p => ({ id: p.id, title: L(p.title, lang) })).sort((a, b) => a.title.localeCompare(b.title)) : [],
      courses: view ? db().courses.filter(c => c.published).map(c => ({ id: c.id, title: L(c.title, lang) })).sort((a, b) => a.title.localeCompare(b.title)) : [],
      may: { view, manage: can(req.user, 'feedback.manage'), daily: can(req.user, 'daily.manage'), settings: can(req.user, 'settings.manage') },
      ai: { available: aiConfigured(), enabled: !!(db().settings.guestAi || {}).enabled },
    });
  });
  app.post('/api/guest/suggest', auth('feedback.add', 'feedback.manage'), (req, res) => {
    const b = req.body || {}, text = `${str(b.title, 160)} ${str(b.description, 4000)}`;
    const themes = G.suggestThemes(text);
    res.json({ themes, sentiment: G.suggestSentiment({ rating: b.rating, type: b.type, text }), cause: G.suggestCause(text, themes[0]) });
  });

  /* ---------- feedback records ---------- */
  app.get('/api/feedback', auth('feedback.add', 'feedback.view', 'feedback.manage'), (req, res) => {
    const q = req.query;
    let list = visible(req);
    if (q.ids) { const ids = String(q.ids).split(','); list = list.filter(f => ids.includes(f.id)); }
    if (isDay(q.from)) list = list.filter(f => f.date >= q.from);
    if (isDay(q.to)) list = list.filter(f => f.date <= q.to);
    if (q.theme) list = list.filter(f => (f.themes || []).includes(q.theme));
    if (q.status === 'active') list = list.filter(f => f.status === 'open' || f.status === 'in_progress');
    else if (STATUS.includes(q.status)) list = list.filter(f => f.status === q.status);
    if (SENTIMENTS.includes(q.sentiment)) list = list.filter(f => f.sentiment === q.sentiment);
    if (q.department) list = list.filter(f => f.department === q.department);
    if (q.mine) list = list.filter(f => f.assignedTo === req.user.id);
    if (q.q) { const w = String(q.q).toLowerCase(); list = list.filter(f => textOf(f).toLowerCase().includes(w) || (f.platform || '').toLowerCase().includes(w)); }
    list = list.slice().sort((a, b) => b.date.localeCompare(a.date) || String(b.createdAt).localeCompare(String(a.createdAt)));
    res.json({ total: list.length, items: list.slice(0, 500).map(f => out(f, req)) });
  });
  app.post('/api/feedback', auth('feedback.add', 'feedback.manage'), (req, res) => {
    const f = clean(req.body || {}, req);
    if (!f.hotelId) return bad(res, 'Choose the hotel');
    if (!f.description && !f.title) return bad(res, 'Please describe the feedback');
    const rec = { id: id('gf'), ...f, createdBy: req.user.id, createdAt: now(), updatedAt: now() };
    store('feedback').push(rec); save(); res.json(out(rec, req));
  });
  app.put('/api/feedback/:id', auth('feedback.manage'), (req, res) => {
    const f = store('feedback').find(x => x.id === req.params.id);
    if (!f || !inScope(req, f)) return bad(res, 'Not found', 404);
    if (!mayManage(req, f)) return bad(res, 'This feedback belongs to another hotel', 403);
    const n = clean({ ...f, ...(req.body || {}) }, req, f);
    if (!n.description && !n.title) return bad(res, 'Please describe the feedback');
    if ((n.status === 'resolved' || n.status === 'closed') && f.status !== n.status) n.resolvedAt = now();
    Object.assign(f, n, { updatedAt: now(), updatedBy: req.user.id }); save(); res.json(out(f, req));
  });
  app.delete('/api/feedback/:id', auth('feedback.manage'), (req, res) => {
    const f = store('feedback').find(x => x.id === req.params.id);
    if (!f || !mayManage(req, f)) return bad(res, 'Not found', 404);
    db().feedback = store('feedback').filter(x => x !== f);
    for (const a of store('guestActions')) a.feedbackIds = (a.feedbackIds || []).filter(x => x !== f.id);
    save(); res.json({ ok: true });
  });

  /* ---------- import (survey tools, review exports) ---------- */
  const HEAD = { date: /^(date|datum|review date|stay date|aufenthalt)$/i, rating: /^(rating|bewertung|sterne|stars|score|punkte|note)$/i,
    description: /^(text|comment|kommentar|review|feedback|beschreibung|description|bemerkung|positive|negative)$/i, title: /^(title|titel|betreff|subject|headline)$/i,
    platform: /^(platform|plattform|portal|channel|kanal)$/i, source: /^(source|quelle|art)$/i, externalId: /^(id|review id|externalid|external id|referenz)$/i,
    department: /^(department|abteilung|bereich)$/i, type: /^(type|typ)$/i, reservationRef: /^(reservation|reservierung|buchungsnummer|booking number|confirmation)$/i };
  function parseCsv(text) {
    const lines = String(text).replace(/^﻿/, '').split(/\r?\n/).filter(l => l.trim());
    if (lines.length < 2) return [];
    const sep = [';', ',', '\t'].map(s => [s, lines[0].split(s).length]).sort((a, b) => b[1] - a[1])[0][0];
    const split = l => { const o = []; let cur = '', q = false; for (let i = 0; i < l.length; i++) { const ch = l[i]; if (q) { if (ch === '"' && l[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; } else if (ch === '"') q = true; else if (ch === sep) { o.push(cur); cur = ''; } else cur += ch; } o.push(cur); return o.map(s => s.trim()); };
    const head = split(lines[0]).map(hd => Object.keys(HEAD).find(k => HEAD[k].test(hd.trim())) || '');
    if (!head.includes('description') && !head.includes('title')) return null;
    return lines.slice(1, 5001).map(l => { const cells = split(l), o = {}; head.forEach((k, i) => { if (!k || !cells[i]) return; o[k] = o[k] ? o[k] + ' ' + cells[i] : cells[i]; }); return o; });
  }
  const toDay = v => {
    const s = String(v || '').trim();
    if (isDay(s.slice(0, 10))) return s.slice(0, 10);
    const m = s.match(/^(\d{1,2})[./](\d{1,2})[./](\d{2,4})/);
    if (m) { const y = m[3].length === 2 ? '20' + m[3] : m[3]; return `${y}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; }
    return '';
  };
  app.post('/api/feedback/import', auth('feedback.manage'), (req, res) => {
    const rows = parseCsv(req.body?.csv || '');
    if (rows === null) return bad(res, 'The first row needs column names, at least a text column (e.g. "Text" or "Kommentar")');
    const hotelId = userHotels(req.user).includes(req.body?.hotelId) ? req.body.hotelId : homeHotel(req);
    let added = 0, updated = 0, skipped = 0;
    for (const r of rows) {
      if (!r.description && !r.title) { skipped++; continue; }
      let rating = parseFloat(String(r.rating || '').replace(',', '.')) || 0;
      if (rating > 5) rating = rating / 2; // 10-point scales (e.g. booking platforms)
      const type = /beschw|complain/i.test(r.type || '') ? 'complaint' : /lob|compliment|praise/i.test(r.type || '') ? 'compliment' : 'comment';
      const body = { ...r, hotelId, date: toDay(r.date) || today(), rating: Math.round(rating), type, source: SOURCES.includes(r.source) ? r.source : (r.platform ? 'review' : 'survey') };
      const twin = r.externalId ? store('feedback').find(x => x.hotelId === hotelId && x.externalId === str(r.externalId, 120).trim() && (x.platform || '') === str(r.platform, 40).trim()) : null;
      if (twin) { Object.assign(twin, clean({ ...twin, ...body, sentiment: '', themes: G.suggestThemes(`${r.title || ''} ${r.description || ''}`) }, req, twin), { updatedAt: now() }); updated++; }
      else { store('feedback').push({ id: id('gf'), ...clean(body, req), createdBy: req.user.id, createdAt: now(), updatedAt: now(), imported: true }); added++; }
    }
    save(); res.json({ added, updated, skipped });
  });

  /* ---------- insights ---------- */
  const titleText = v => both(v).toLowerCase();
  function findBest(list, words, hotels) {
    if (!words.length) return null;
    let best = null, score = 0;
    for (const x of list) {
      if (x.hotels && x.hotels.length && !x.hotels.some(hh => hotels.includes(hh))) continue;
      const t = titleText(x.title), s = words.filter(w => t.includes(w)).length;
      if (s > score) { best = x; score = s; }
    }
    return best;
  }
  function ownerFor(th, hotels) {
    const dn = deptName(th.dept);
    const u = dn && db().users.filter(x => x.active !== false && x.department === dn && (can(x, 'hotels.all') || (x.hotels || []).some(hh => hotels.includes(hh))) && can(x, 'feedback.manage', 'people.view', 'daily.manage'))
      .sort((a, b) => Number(can(b, 'feedback.manage')) - Number(can(a, 'feedback.manage')) || a.name.localeCompare(b.name))[0];
    return u ? { id: u.id, name: u.name } : null;
  }
  function recommend(th, hotels, lang) {
    const sop = findBest(db().wiki, th.sop, hotels), course = findBest(db().courses.filter(c => c.published), th.course, hotels);
    const practice = ['checkin_speed', 'billing', 'reservation', 'group_arrival'].includes(th.key);
    return {
      department: deptName(th.dept) || (th.dept ? L(G.DEPT_LABEL[th.dept], lang) : ''),
      sop: sop ? { id: sop.id, title: L(sop.title, lang) } : null,
      course: course ? { id: course.id, title: L(course.title, lang) } : null,
      assessment: L(th.assessment, lang), practice, action: L(th.action, lang), ownerRole: L(th.owner, lang), owner: ownerFor(th, hotels),
    };
  }
  app.get('/api/guest/insights', auth('feedback.view', 'feedback.manage'), (req, res) => {
    const lang = langOf(req), hotels = scope(req);
    const days = Math.max(7, Math.min(730, Number(req.query.days) || 90));
    const end = today(), start = addDays(end, -days + 1), pStart = addDays(start, -days);
    const all = visible(req);
    const cur = all.filter(f => f.date >= start && f.date <= end), prev = all.filter(f => f.date >= pStart && f.date < start);
    const sat = l => { const p = l.filter(f => f.sentiment === 'positive').length, n = l.filter(f => f.sentiment === 'negative').length; return p + n ? Math.round(p / (p + n) * 100) : null; };
    const avg = l => { const r = l.filter(f => f.rating > 0); return r.length ? Math.round(r.reduce((s, f) => s + f.rating, 0) / r.length * 10) / 10 : null; };
    const neg = l => l.filter(f => f.sentiment === 'negative' || f.type === 'complaint');
    const pos = l => l.filter(f => f.sentiment === 'positive' && f.type !== 'complaint');
    const ids = l => l.map(f => f.id);

    const themes = THEMES.map(th => {
      const n = neg(cur).filter(f => (f.themes || []).includes(th.key)), p = pos(cur).filter(f => (f.themes || []).includes(th.key));
      const pn = neg(prev).filter(f => (f.themes || []).includes(th.key)).length;
      return { th, key: th.key, label: L(th.label, lang), complaints: n.length, complaintIds: ids(n), compliments: p.length, complimentIds: ids(p), prev: pn, recs: n };
    });
    const complaints = themes.filter(t => t.complaints).sort((a, b) => b.complaints - a.complaints)
      .map(t => ({ key: t.key, label: t.label, count: t.complaints, prev: t.prev, ids: t.complaintIds }));
    const compliments = themes.filter(t => t.compliments).sort((a, b) => b.compliments - a.compliments)
      .map(t => ({ key: t.key, label: t.label, count: t.compliments, ids: t.complimentIds }));
    const emerging = themes.filter(t => t.complaints >= 3 && t.complaints >= Math.max(2, t.prev * 2))
      .map(t => ({ key: t.key, label: t.label, count: t.complaints, prev: t.prev, ids: t.complaintIds }));

    // recurring issues: training gap or a job for management?
    const issues = themes.filter(t => t.complaints >= 3).sort((a, b) => b.complaints - a.complaints).map(t => {
      const tally = {};
      for (const f of t.recs) { const c = causeOf(f) || 'procedure'; tally[c] = (tally[c] || 0) + 1; }
      const sorted = Object.entries(tally).sort((a, b) => b[1] - a[1]);
      const trainingShare = Math.round((tally.training || 0) / t.complaints * 100);
      const kind = trainingShare >= 50 ? 'training' : 'operational';
      const main = kind === 'training' ? 'training' : (sorted.find(([k]) => k !== 'training') || ['procedure'])[0];
      const confirmed = t.recs.filter(f => f.cause).length;
      return { key: t.key, label: t.label, count: t.complaints, prev: t.prev, ids: t.complaintIds, kind, trainingShare, cause: main, causeLabel: L(G.CAUSE_LABEL[main], lang),
        causes: sorted.map(([k, n]) => ({ key: k, label: L(G.CAUSE_LABEL[k], lang), count: n })), confirmed,
        open: t.recs.filter(f => f.status === 'open' || f.status === 'in_progress').length,
        recommendation: recommend(t.th, hotels, lang),
        action: store('guestActions').find(a => a.themeKey === t.key && hotels.includes(a.hotelId) && a.status !== 'done') ? true : false };
    });

    const depts = {};
    for (const f of neg(cur)) {
      const d = f.department || (G.theme((f.themes || [])[0]) ? deptName(G.theme(f.themes[0]).dept) : '') || (lang === 'de' ? 'Ohne Abteilung' : 'No department');
      (depts[d] = depts[d] || { name: d, count: 0, ids: [], themes: {} }).count++;
      depts[d].ids.push(f.id);
      for (const k of f.themes || []) depts[d].themes[k] = (depts[d].themes[k] || 0) + 1;
    }
    const departments = Object.values(depts).sort((a, b) => b.count - a.count).map(d => ({ ...d, repeated: d.count >= 3,
      themes: Object.entries(d.themes).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, n]) => ({ key: k, label: L(G.theme(k).label, lang), count: n })) }));

    // satisfaction by month (at least the last 6 months)
    const months = [];
    const mFirst = new Date(Math.min(new Date(start), new Date(addDays(end, -180))));
    for (let d = new Date(Date.UTC(mFirst.getUTCFullYear(), mFirst.getUTCMonth(), 1)); d <= new Date(end + 'T12:00:00Z'); d.setUTCMonth(d.getUTCMonth() + 1)) {
      const m = d.toISOString().slice(0, 7), l = all.filter(f => f.date.startsWith(m));
      months.push({ month: m, total: l.length, positive: pos(l).length, negative: neg(l).length, satisfaction: sat(l), rating: avg(l) });
    }
    const active = neg(cur).filter(f => f.status === 'open' || f.status === 'in_progress');
    res.json({
      period: { days, start, end, prevStart: pStart },
      kpi: { total: cur.length, prevTotal: prev.length, positive: pos(cur).length, negative: neg(cur).length, neutral: cur.filter(f => f.sentiment === 'neutral' && f.type !== 'complaint').length,
        satisfaction: sat(cur), prevSatisfaction: sat(prev), rating: avg(cur), prevRating: avg(prev),
        open: active.length, openIds: ids(active), critical: active.filter(f => f.severity === 'critical' || f.severity === 'high').length,
        criticalIds: ids(active.filter(f => f.severity === 'critical' || f.severity === 'high')), unassigned: active.filter(f => !f.assignedTo).length },
      complaints, compliments, emerging, issues, departments, months,
      ai: aiResult(req),
    });
  });

  /* ---------- improvement actions ---------- */
  const actionsHere = req => store('guestActions').filter(a => inScope(req, a));
  const impact = a => {
    if (!a.themeKey) return null;
    const t0 = new Date(a.createdAt).getTime(), since = Math.max(1, Math.round((Date.now() - t0) / DAY));
    const recs = store('feedback').filter(f => f.hotelId === a.hotelId && (f.themes || []).includes(a.themeKey) && (f.sentiment === 'negative' || f.type === 'complaint'));
    const t = f => new Date(f.date + 'T12:00:00Z').getTime();
    const before = recs.filter(f => t(f) < t0 && t(f) >= t0 - 30 * DAY).length;
    const after = recs.filter(f => t(f) >= t0 - DAY / 2).length;
    return { before, after, days: since, per30: since >= 14 ? Math.round(after / since * 30 * 10) / 10 : null };
  };
  const actionOut = (a, req) => {
    const owner = db().users.find(u => u.id === a.ownerId), lang = langOf(req);
    const sop = db().wiki.find(p => p.id === a.sopId), course = db().courses.find(c => c.id === a.courseId);
    return { ...a, ownerName: owner ? owner.name : '', sop: sop ? { id: sop.id, title: L(sop.title, lang) } : null, course: course ? { id: course.id, title: L(course.title, lang) } : null,
      themeLabel: a.themeKey && G.theme(a.themeKey) ? L(G.theme(a.themeKey).label, lang) : '', impact: impact(a), mayEdit: mayManage(req, a),
      refreshers: (a.dailyIds || []).map(did => db().dailyTasks.find(t => t.id === did)).filter(Boolean)
        .map(t => ({ id: t.id, name: (db().users.find(u => u.id === t.userId) || {}).name || '', date: t.date, submitted: !!t.submittedAt, approved: !!t.approvedAt })) };
  };
  const actionIn = (b, req, old) => {
    const hotels = userHotels(req.user);
    const hotelId = hotels.includes(b.hotelId) ? b.hotelId : (old ? old.hotelId : homeHotel(req));
    const fb = Array.isArray(b.feedbackIds) ? b.feedbackIds.filter(x => store('feedback').some(f => f.id === x && f.hotelId === hotelId)).slice(0, 500) : (old ? old.feedbackIds : []);
    return { hotelId, themeKey: G.theme(b.themeKey) ? b.themeKey : '', kind: b.kind === 'operational' ? 'operational' : 'training', title: str(b.title, 200).trim(),
      cause: CAUSES.includes(b.cause) ? b.cause : '', department: str(b.department, 80).trim(), feedbackIds: fb,
      sopId: db().wiki.some(p => p.id === b.sopId) ? b.sopId : '', courseId: db().courses.some(c => c.id === b.courseId) ? b.courseId : '',
      assessment: str(b.assessment, 400).trim(), ownerId: b.ownerId && userOk(b.ownerId, hotelId) ? b.ownerId : '',
      due: isDay(b.due) ? b.due : '', status: ACTION_STATUS.includes(b.status) ? b.status : (old ? old.status : 'planned'), note: str(b.note, 4000) };
  };
  app.get('/api/guest/actions', auth('feedback.view', 'feedback.manage'), (req, res) => {
    res.json(actionsHere(req).slice().sort((a, b) => (a.status === 'done') - (b.status === 'done') || String(a.due || '9').localeCompare(String(b.due || '9')) || b.createdAt.localeCompare(a.createdAt)).map(a => actionOut(a, req)));
  });
  app.post('/api/guest/actions', auth('feedback.manage'), (req, res) => {
    const a = actionIn(req.body || {}, req);
    if (!a.title) return bad(res, 'Please give the action a title');
    const rec = { id: id('ga'), ...a, dailyIds: [], createdBy: req.user.id, createdAt: now(), updatedAt: now() };
    store('guestActions').push(rec); save(); res.json(actionOut(rec, req));
  });
  app.put('/api/guest/actions/:id', auth('feedback.manage'), (req, res) => {
    const a = store('guestActions').find(x => x.id === req.params.id);
    if (!a || !mayManage(req, a)) return bad(res, 'Not found', 404);
    const n = actionIn({ ...a, ...(req.body || {}) }, req, a);
    if (!n.title) return bad(res, 'Please give the action a title');
    if (n.status === 'done' && a.status !== 'done') n.doneAt = now();
    Object.assign(a, n, { updatedAt: now() }); save(); res.json(actionOut(a, req));
  });
  app.delete('/api/guest/actions/:id', auth('feedback.manage'), (req, res) => {
    const a = store('guestActions').find(x => x.id === req.params.id);
    if (!a || !mayManage(req, a)) return bad(res, 'Not found', 404);
    db().guestActions = store('guestActions').filter(x => x !== a); save(); res.json({ ok: true });
  });
  // refresher: a daily task list per staff member (read SOP, do course, practise) – the trainer approves as usual
  app.post('/api/guest/actions/:id/refresher', auth('feedback.manage'), (req, res) => {
    if (!can(req.user, 'daily.manage')) return bad(res, 'You need the permission to create daily tasks', 403);
    const a = store('guestActions').find(x => x.id === req.params.id);
    if (!a || !mayManage(req, a)) return bad(res, 'Not found', 404);
    const lang = langOf(req), b = req.body || {};
    const people = (Array.isArray(b.userIds) ? b.userIds : []).map(uid => userOk(uid, a.hotelId)).filter(Boolean).slice(0, 100);
    if (!people.length) return bad(res, 'Choose at least one person');
    const date = isDay(b.date) ? b.date : today();
    const sop = db().wiki.find(p => p.id === a.sopId), course = db().courses.find(c => c.id === a.courseId);
    const de = lang === 'de';
    const tasks = [
      sop && { text: (de ? 'SOP lesen: ' : 'Read the SOP: ') + L(sop.title, lang), done: false },
      course && { text: (de ? 'Kurs abschließen: ' : 'Complete the course: ') + L(course.title, lang), done: false },
      a.assessment && a.assessment !== '—' && { text: (de ? 'Üben / Nachweis: ' : 'Practise / assessment: ') + a.assessment, done: false },
      { text: de ? 'Kurz notieren: was mache ich ab jetzt anders?' : 'Note briefly: what will I do differently from now on?', done: false },
    ].filter(Boolean);
    const th = a.themeKey && G.theme(a.themeKey);
    const objective = (de ? 'Auffrischung im Team: ' : 'Team refresher: ') + a.title + (th ? (de ? ` – Gäste haben zuletzt mehrfach „${L(th.label, 'de')}“ angesprochen.` : ` – guests recently mentioned “${L(th.label, 'en')}” several times.`) : '');
    a.dailyIds = a.dailyIds || [];
    for (const u of people) {
      const t = { id: id('d'), userId: u.id, trainerId: req.user.id, date, shift: '', department: u.department || '', objective, tasks: tasks.map(x => ({ ...x })),
        trainerComment: '', reflection: '', submittedAt: null, approvedBy: null, approvedAt: null, createdAt: now(), guestActionId: a.id };
      db().dailyTasks.push(t); a.dailyIds.push(t.id);
    }
    if (a.status === 'planned') a.status = 'in_progress';
    a.updatedAt = now(); save(); res.json(actionOut(a, req));
  });
  // people who could get a refresher (by department of the action)
  app.get('/api/guest/staff', auth('feedback.manage'), (req, res) => {
    const hs = scope(req);
    res.json(db().users.filter(u => u.active !== false && (u.hotels || []).some(x => hs.includes(x))).map(u => ({ id: u.id, name: u.name, department: u.department || '' }))
      .sort((a, b) => a.department.localeCompare(b.department) || a.name.localeCompare(b.name)));
  });

  /* ---------- optional AI analysis (Claude) ---------- */
  function aiConfigured() { return !!(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN); }
  const aiKey = req => scope(req).slice().sort().join(',');
  function aiResult(req) {
    const r = (db().guestAi || {})[aiKey(req)];
    if (!r) return null;
    const known = new Set(visible(req).map(f => f.id));
    return { ...r, themes: r.themes.map(t => ({ ...t, ids: t.ids.filter(x => known.has(x)) })).filter(t => t.ids.length) };
  }
  app.put('/api/guest/ai', auth('settings.manage'), (req, res) => {
    db().settings.guestAi = { enabled: !!req.body?.enabled };
    save(); res.json({ ...db().settings.guestAi, available: aiConfigured() });
  });
  // remove things that identify people before text leaves the server
  const anonymise = s => String(s || '')
    .replace(/[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+/g, '[email]')
    .replace(/\+?\d[\d\s/().-]{6,}\d/g, '[number]')
    .replace(/\b(?=[A-Z0-9-]*\d)[A-Z0-9-]{6,}\b/g, '[ref]')
    .replace(/\b(Herr|Frau|Hr\.|Fr\.|Mr\.?|Mrs\.?|Ms\.?|Familie|Family)\s+[A-ZÄÖÜ][\wäöüß-]+/g, '$1 [name]')
    .slice(0, 700);
  const AI_SCHEMA = {
    type: 'object', additionalProperties: false, required: ['summary', 'themes'],
    properties: {
      summary: { type: 'string' },
      themes: { type: 'array', items: { type: 'object', additionalProperties: false,
        required: ['theme', 'label', 'sentiment', 'record_ids', 'cause', 'explanation', 'recommendation'],
        properties: {
          theme: { type: 'string', enum: [...THEMES.map(t => t.key), 'other'] }, label: { type: 'string' },
          sentiment: { type: 'string', enum: ['negative', 'positive', 'mixed'] },
          record_ids: { type: 'array', items: { type: 'string' } },
          cause: { type: 'string', enum: [...CAUSES, 'unclear'] }, explanation: { type: 'string' }, recommendation: { type: 'string' },
        } } },
    },
  };
  /** keep only what the records support: known ids, at least one record per theme */
  function cleanAi(result, sentIds) {
    const ok = new Set(sentIds);
    const themes = (Array.isArray(result?.themes) ? result.themes : []).slice(0, 12).map(t => ({
      theme: G.theme(t.theme) ? t.theme : 'other', label: str(t.label, 120), sentiment: ['negative', 'positive', 'mixed'].includes(t.sentiment) ? t.sentiment : 'mixed',
      ids: [...new Set((Array.isArray(t.record_ids) ? t.record_ids : []).map(String).filter(x => ok.has(x)))],
      cause: [...CAUSES, 'unclear'].includes(t.cause) ? t.cause : 'unclear', explanation: str(t.explanation, 1200), recommendation: str(t.recommendation, 1200),
    })).filter(t => t.ids.length);
    return { summary: str(result?.summary, 3000), themes };
  }
  async function callClaude(records, lang) {
    const Anthropic = require('@anthropic-ai/sdk').default;
    const client = new Anthropic();
    const catalogue = THEMES.map(t => `${t.key}: ${t.label.en} (usual cause: ${t.cause})`).join('\n');
    const system = `You analyse guest feedback for a hotel training and quality platform. Find recurring patterns in the records you are given.
Rules:
- Group the records into at most 10 themes. Use a theme key from the catalogue when it fits, otherwise "other" with a short label.
- record_ids must list the ids of the records that support the theme, copied exactly from the input. Never invent ids. A theme needs at least one record.
- Decide the most likely cause: "training" only when the records show missing knowledge or skills. Use staffing, equipment, maintenance, system or procedure when the problem is caused by too few staff, broken or missing equipment, defects, software, or hotel rules and processes. Use "unclear" when the records do not say.
- Never blame or name individual employees. Describe processes and departments.
- Include positive themes (compliments) too.
- explanation: one or two sentences on what guests say and why you chose the cause. recommendation: one concrete next step for the hotel (training, or a management action when it is not a training issue).
- Write label, summary, explanation and recommendation in ${lang === 'de' ? 'German' : 'English'}. summary: 3–5 sentences on the overall picture.
Theme catalogue:
${catalogue}`;
    const resp = await client.beta.messages.create({
      model: AI_MODEL, max_tokens: 16000,
      betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',
      output_config: { effort: 'medium', format: { type: 'json_schema', schema: AI_SCHEMA } },
      system, messages: [{ role: 'user', content: 'Guest feedback records (JSON):\n' + JSON.stringify(records) }],
    });
    if (resp.stop_reason === 'refusal') throw new Error('The AI declined this request');
    if (resp.stop_reason === 'max_tokens') throw new Error('The AI answer was cut off – try a shorter period');
    const text = resp.content.filter(b => b.type === 'text').map(b => b.text).join('');
    return { data: JSON.parse(text), model: resp.model || AI_MODEL };
  }
  let aiBusy = false;
  app.post('/api/guest/ai/analyse', auth('feedback.manage'), async (req, res) => {
    if (!aiConfigured()) return bad(res, 'AI analysis is not set up on this server (no Anthropic API key)');
    if (!(db().settings.guestAi || {}).enabled) return bad(res, 'AI analysis is switched off. An admin can switch it on.');
    if (aiBusy) return bad(res, 'An analysis is already running – please wait a moment', 429);
    const days = Math.max(7, Math.min(365, Number(req.body?.days) || 90)), from = addDays(today(), -days + 1);
    const recs = visible(req).filter(f => f.date >= from).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 300);
    if (recs.length < 3) return bad(res, 'Not enough feedback in this period (at least 3 records)');
    const payload = recs.map(f => ({ id: f.id, date: f.date, type: f.type, rating: f.rating || null, department: f.department || null, text: anonymise(textOf(f).trim()) }));
    aiBusy = true;
    try {
      const { data, model } = await callClaude(payload, langOf(req));
      const r = cleanAi(data, payload.map(p => p.id));
      db().guestAi = db().guestAi || {};
      db().guestAi[aiKey(req)] = { at: now(), days, count: payload.length, model, by: req.user.name, ...r };
      save(); res.json(aiResult(req));
    } catch (e) {
      const status = e && e.status;
      bad(res, status === 401 ? 'The Anthropic API key was not accepted' : status === 429 ? 'The AI service is busy – try again in a minute' : 'AI analysis failed: ' + String(e.message || e).slice(0, 200), 502);
    } finally { aiBusy = false; }
  });
  // exposed for tests
  app.locals.guestAiTest = { cleanAi, anonymise };
};
