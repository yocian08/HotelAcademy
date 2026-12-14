// Guest Experience Intelligence: guest feedback → patterns → training or management actions.
// Feedback is recorded by staff, imported from surveys/review exports, analysed with rules. Every insight lists the feedback records behind it. Training is only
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
const REQ_TYPES = ['sop', 'lesson'];
const REQ_STATUS = ['requested', 'approved', 'declined', 'done'];
const WINDOWS = [30, 60, 90];
const DAY = 864e5;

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
  // decision history on records (who changed what, when) – shown to managers
  const fhist = (f, req, what, from, to) => { (f.history = f.history || []).push({ at: now(), by: req.user.id, byName: req.user.name, what, from: String(from).slice(0, 80), to: String(to).slice(0, 80) }); };
  const hist = (a, req, what, detail = '') => { (a.history = a.history || []).push({ at: now(), by: req.user.id, byName: req.user.name, what, detail: String(detail).slice(0, 300) }); };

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
      themes: THEMES.map(t => ({ key: t.key, label: L(t.label, lang), training: L(t.training, lang), sopName: L(t.sopName, lang), dept: t.dept, deptName: deptName(t.dept), area: L(t.area, lang), cause: t.cause })),
      causes: CAUSES.map(k => ({ key: k, label: L(G.CAUSE_LABEL[k], lang) })),
      departments: db().settings.departments || [],
      hotels: (db().settings.hotels || []).filter(x => userHotels(req.user).includes(x.id)).map(x => ({ id: x.id, name: x.name })),
      home: homeHotel(req),
      managers: view ? db().users.filter(u => u.active !== false && can(u, 'feedback.manage', 'feedback.view') && (can(u, 'hotels.all') || (u.hotels || []).some(x => hs.includes(x))))
        .map(u => ({ id: u.id, name: u.name, department: u.department || '' })).sort((a, b) => a.name.localeCompare(b.name)) : [],
      sops: view ? db().wiki.filter(p => !(p.hotels || []).length || p.hotels.some(x => hs.includes(x))).map(p => ({ id: p.id, title: L(p.title, lang) })).sort((a, b) => a.title.localeCompare(b.title)) : [],
      courses: view ? db().courses.filter(c => c.published).map(c => ({ id: c.id, title: L(c.title, lang) })).sort((a, b) => a.title.localeCompare(b.title)) : [],
      may: { view, manage: can(req.user, 'feedback.manage'), daily: can(req.user, 'daily.manage'), settings: can(req.user, 'settings.manage'), content: can(req.user, 'content.edit') },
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
    for (const k of ['status', 'assignedTo', 'cause', 'severity']) if ((f[k] || '') !== (n[k] || '')) fhist(f, req, k, f[k] || '', n[k] || '');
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
  // Columns are recognised by what their name contains, in German or English, so exports from Booking.com,
  // Google, TrustYou, survey tools or a hand-made list work without renaming anything. The first rule that
  // fits a column wins (e.g. "Bewertungspunktzahl" is the score, "Positive Bewertung" is text).
  const COLS = [
    ['skip', /(antwort|reply|response|replied|beantwortet)/],
    ['externalId', /^(id|review id|bewertungs id|bewertungsid|external id|externalid|referenz|review number)$/],
    ['reservationRef', /(reservation|reservierung|buchungsnummer|buchungs nr|booking number|booking id|booking reference|confirmation|bestaetigung)/],
    ['positive', /(positiv|positive|liked|gefallen hat|pros\b)/],
    ['negative', /(negativ|negative|disliked|nicht gefallen|cons\b)/],
    ['title', /(title|titel|betreff|subject|headline|ueberschrift)/],
    ['rating', /(score|rating|punktzahl|punkte|sterne|stars|^note$|^bewertung$|gesamtbewertung|overall)/],
    ['date', /(date|datum|^zeit|created|erstellt|^stay|aufenthalt)/],
    ['platform', /(platform|plattform|portal|channel|kanal|^site$|website)/],
    ['source', /^(source|quelle|art)$/],
    ['department', /(department|abteilung|bereich)/],
    ['type', /^(type|typ|kategorie|category)$/],
    ['guest', /(guest name|name des gastes|gastname|^name$|reviewer|verfasser|autor|author)/],
    ['description', /(text|comment|kommentar|review|feedback|beschreibung|description|bemerkung|bewertung|meinung|message|nachricht|anmerkung)/],
  ];
  const normHead = h => String(h).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, ' ').trim();
  // "no comment" placeholders that review exports put into empty cells
  const EMPTY = /^(-+|n\/?a|none|null|keine?( angabe| kommentare?)?|no comments?( available)?|there are no comments.*|es gibt keine kommentare.*|\.)$/i;
  /** CSV with quoted cells that may contain the separator, quotes ("") and line breaks */
  function csvRows(text) {
    const t = String(text).replace(/^﻿/, '');
    const first = t.slice(0, t.search(/\r?\n/) >>> 0 || t.length);
    const sep = [';', ',', '\t', '|'].map(c => [c, first.replace(/"[^"]*"/g, '').split(c).length]).sort((x, y) => y[1] - x[1])[0][0];
    const rows = []; let row = [], cur = '', q = false;
    for (let i = 0; i < t.length; i++) {
      const ch = t[i];
      if (q) { if (ch === '"' && t[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
      else if (ch === '"') q = true;
      else if (ch === sep) { row.push(cur.trim()); cur = ''; }
      else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; row.push(cur.trim()); cur = ''; if (row.some(c => c)) rows.push(row); row = []; if (rows.length > 5005) break; }
      else cur += ch;
    }
    row.push(cur.trim()); if (row.some(c => c)) rows.push(row);
    return rows;
  }
  /** which field each column is: by its name first, otherwise the column with the longest texts is the comment */
  function mapColumns(head, body) {
    const map = head.map(h => { const n = normHead(h); const r = n && COLS.find(([, re]) => re.test(n)); return r ? r[0] : ''; });
    // only one column per single-value field: the first one (for the score, prefer the overall one)
    const seen = new Set();
    const ratingCols = map.map((k, i) => k === 'rating' ? i : -1).filter(i => i >= 0);
    const bestRating = ratingCols.find(i => /(overall|gesamt|review score|bewertungspunktzahl|^score$|^rating$|^bewertung$)/.test(normHead(head[i]))) ?? ratingCols[0];
    map.forEach((k, i) => {
      if (k === 'rating' && i !== bestRating) { map[i] = ''; return; }
      if (['description', 'positive', 'negative', 'skip', ''].includes(k)) return;
      if (seen.has(k)) map[i] = ''; else seen.add(k);
    });
    if (!map.some(k => ['description', 'positive', 'negative', 'title'].includes(k))) {
      const avg = i => body.slice(0, 200).reduce((n, r) => n + (r[i] || '').length, 0) / Math.max(1, Math.min(200, body.length));
      const free = head.map((_, i) => i).filter(i => !map[i] || map[i] === 'guest').map(i => [i, avg(i)]).filter(([i, n]) => n >= 15 && !/^\d+([.,]\d+)?$/.test(body[0]?.[i] || '')).sort((x, y) => y[1] - x[1]);
      if (free.length) map[free[0][0]] = 'description';
    }
    return map;
  }
  /** rows from an export; null when no column with guest text can be found */
  function parseCsv(text, fileName = '') {
    const all = csvRows(text);
    if (all.length < 2) return { rows: [], map: [], head: [] };
    // the header is the first of the top lines that has recognisable column names (some exports start with a title line)
    let hi = 0, best = -1;
    for (let i = 0; i < Math.min(5, all.length - 1); i++) { const n = all[i].filter(h => COLS.some(([, re]) => re.test(normHead(h)))).length * 100 + all[i].filter(Boolean).length; if (n > best) { best = n; hi = i; } }
    const head = all[hi], body = all.slice(hi + 1, hi + 5001), map = mapColumns(head, body);
    if (!map.some(k => ['description', 'positive', 'negative', 'title'].includes(k))) return null;
    const heads = head.map(h => normHead(h));
    const booking = /booking/i.test(fileName) || (map.includes('positive') && map.includes('negative') && map.includes('reservationRef'));
    const platform = booking ? 'Booking.com' : /google/i.test(fileName) ? 'Google' : /tripadvisor/i.test(fileName) ? 'Tripadvisor' : /trustyou/i.test(fileName) ? 'TrustYou' : /holidaycheck/i.test(fileName) ? 'HolidayCheck' : '';
    const rows = body.map(cells => {
      const o = {}, pos = [], neg = [], txt = [];
      map.forEach((k, i) => {
        const v = (cells[i] || '').trim();
        if (!k || k === 'skip' || k === 'guest' || !v || EMPTY.test(v)) return;
        if (k === 'positive') pos.push(v); else if (k === 'negative') neg.push(v); else if (k === 'description') txt.push(v);
        else o[k] = v;
      });
      const label = (k, list) => list.length ? `${head[map.indexOf(k)]}: ${list.join(' ')}` : '';
      o.description = [txt.join('\n'), label('positive', pos), label('negative', neg)].filter(Boolean).join('\n');
      if (!o.type && (pos.length || neg.length)) o.type = neg.length && !pos.length ? 'complaint' : pos.length && !neg.length ? 'compliment' : '';
      if (!o.platform && platform) o.platform = platform;
      return o;
    });
    return { rows, map, head, platform, heads };
  }
  const toDay = v => {
    const s = String(v || '').trim();
    if (isDay(s.slice(0, 10))) return s.slice(0, 10);
    const m = s.match(/^(\d{1,2})[./](\d{1,2})[./](\d{2,4})/);
    if (m) { const y = m[3].length === 2 ? '20' + m[3] : m[3]; return `${y}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; }
    const d = Date.parse(s); // e.g. "Nov 2, 2026" or "2 November 2026"
    return Number.isNaN(d) ? '' : new Date(d - new Date(d).getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  };
  const FIELD_NAMES = { date: 'Date', rating: 'Rating', description: 'Text', positive: 'Text (positive)', negative: 'Text (negative)', title: 'Title', platform: 'Platform',
    source: 'Source', externalId: 'ID', department: 'Department', type: 'Type', reservationRef: 'Reservation' };
  app.post('/api/feedback/import', auth('feedback.manage'), (req, res) => {
    const parsed = parseCsv(req.body?.csv || '', str(req.body?.fileName, 200));
    if (parsed === null) return bad(res, 'No column with guest comments found. The file needs a column with the review text (e.g. "Text", "Kommentar", "Positive review").');
    const rows = parsed.rows;
    // what each column is used for, so the person can see it before importing
    const columns = parsed.head.map((h, i) => ({ name: h, field: FIELD_NAMES[parsed.map[i]] || '' })).filter(c => c.name);
    if (req.body?.preview) return res.json({ columns, rows: rows.filter(r => r.description || r.title).length, platform: parsed.platform || '' });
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
    save(); res.json({ added, updated, skipped, columns });
  });

  /* ---------- insights ---------- */
  const titleText = v => both(v).toLowerCase();
  // Ranks wiki pages (SOPs) and published courses for a theme: words in the title count most, then the text.
  function candidates(list, words, hotels, lang, n = 3) {
    if (!words || !words.length) return [];
    const scored = [];
    for (const x of list) {
      if (x.hotels && x.hotels.length && !x.hotels.some(hh => hotels.includes(hh))) continue;
      const t = titleText(x.title);
      const body = (both(x.body) + ' ' + (x.lessons || []).map(l => both(l.title) + ' ' + both(l.body).slice(0, 3000)).join(' ')).toLowerCase().slice(0, 40000);
      const inTitle = words.filter(w => t.includes(w)).length, inBody = words.filter(w => body.includes(w)).length;
      if (!inTitle && inBody < 2) continue;
      scored.push({ x, s: inTitle * 3 + inBody });
    }
    return scored.sort((a, b) => b.s - a.s).slice(0, n).map(({ x }) => ({ id: x.id, title: L(x.title, lang) }));
  }
  function ownerFor(th, hotels) {
    const dn = deptName(th.dept);
    const u = dn && db().users.filter(x => x.active !== false && x.department === dn && (can(x, 'hotels.all') || (x.hotels || []).some(hh => hotels.includes(hh))) && can(x, 'feedback.manage', 'people.view', 'daily.manage'))
      .sort((a, b) => Number(can(b, 'feedback.manage')) - Number(can(a, 'feedback.manage')) || a.name.localeCompare(b.name))[0];
    return u ? { id: u.id, name: u.name } : null;
  }
  function recommend(th, hotels, lang) {
    const sops = candidates(db().wiki, th.sop, hotels, lang), courses = candidates(db().courses.filter(c => c.published), th.course, hotels, lang);
    const sop = sops[0] || null, course = courses[0] || null;
    const practice = ['checkin_speed', 'billing', 'reservation', 'group_arrival'].includes(th.key);
    return {
      department: deptName(th.dept) || (th.dept ? L(G.DEPT_LABEL[th.dept], lang) : ''),
      sop, sopAlternatives: sops.slice(1), course, courseAlternatives: courses.slice(1),
      training: L(th.training, lang), sopName: L(th.sopName, lang),
      assessment: L(th.assessment, lang), practice, action: L(th.action, lang), ownerRole: L(th.owner, lang), owner: ownerFor(th, hotels),
    };
  }
  // complaints on a theme in the last 90 days (used to re-show a rejected suggestion when more come in)
  const recentCount = (hotels, key) => { const from = addDays(today(), -89);
    return store('feedback').filter(f => hotels.includes(f.hotelId) && f.date >= from && (f.themes || []).includes(key) && (f.sentiment === 'negative' || f.type === 'complaint')).length; };
  const decisionFor = (hotels, key) => store('guestDecisions').filter(d => hotels.includes(d.hotelId) && d.themeKey === key).sort((a, b) => b.at.localeCompare(a.at))[0] || null;
  function insightsData(req, days) {
    const lang = langOf(req), hotels = scope(req);
    days = Math.max(7, Math.min(730, Number(days) || 90));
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
        recommendation: recommend(t.th, hotels, lang), ...suggestionState(hotels, t.key) };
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
    return {
      period: { days, start, end, prevStart: pStart },
      kpi: { total: cur.length, prevTotal: prev.length, positive: pos(cur).length, negative: neg(cur).length, neutral: cur.filter(f => f.sentiment === 'neutral' && f.type !== 'complaint').length,
        satisfaction: sat(cur), prevSatisfaction: sat(prev), rating: avg(cur), prevRating: avg(prev),
        open: active.length, openIds: ids(active), critical: active.filter(f => f.severity === 'critical' || f.severity === 'high').length,
        criticalIds: ids(active.filter(f => f.severity === 'critical' || f.severity === 'high')), unassigned: active.filter(f => !f.assignedTo).length },
      complaints, compliments, emerging, issues, departments, months,
    };
  }
  // A recurring issue is a suggestion until a manager acts on it: an open action exists, or it was rejected
  // (hidden again only until 3 more complaints come in or 90 days pass).
  function suggestionState(hotels, key) {
    const mine = store('guestActions').filter(a => a.themeKey === key && hotels.includes(a.hotelId));
    const open = mine.find(a => a.status !== 'done');
    // a finished action: only suggest again when 3 or more new complaints came in after it started
    const last = mine.filter(a => a.status === 'done').sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
    const since = last && store('feedback').filter(f => hotels.includes(f.hotelId) && (f.themes || []).includes(key) && (f.sentiment === 'negative' || f.type === 'complaint') && f.date > dayOf(last.createdAt)).length;
    const d = decisionFor(hotels, key);
    const rejected = d && d.decision === 'rejected' && recentCount(hotels, key) < (d.count || 0) + 3 && Date.now() - new Date(d.at).getTime() < 90 * DAY;
    const state = open ? 'action' : rejected ? 'rejected' : last && since < 3 ? 'done' : 'pending';
    return { action: !!open, actionId: open ? open.id : (state === 'done' ? last.id : ''), state, doneAt: state === 'done' ? last.doneAt || '' : '',
      decision: d && d.decision !== 'reopened' ? { decision: d.decision, reason: d.reason, byName: d.byName || '', at: d.at } : null };
  }
  app.get('/api/guest/insights', auth('feedback.view', 'feedback.manage'), (req, res) => res.json(insightsData(req, req.query.days)));
  app.post('/api/guest/decisions', auth('feedback.manage'), (req, res) => {
    const b = req.body || {};
    if (!G.theme(b.themeKey)) return bad(res, 'Unknown topic');
    if (!['rejected', 'reopened'].includes(b.decision)) return bad(res, 'Unknown decision');
    const reason = str(b.reason, 1000).trim();
    if (b.decision === 'rejected' && !reason) return bad(res, 'Please give a reason');
    const hotelId = userHotels(req.user).includes(b.hotelId) ? b.hotelId : homeHotel(req);
    if (!hotelId) return bad(res, 'Choose the hotel');
    const d = { id: id('gd'), hotelId, themeKey: b.themeKey, decision: b.decision, reason, count: recentCount([hotelId], b.themeKey), by: req.user.id, byName: req.user.name, at: now() };
    store('guestDecisions').push(d); save(); res.json(d);
  });

  /* ---------- improvement actions ---------- */
  const actionsHere = req => store('guestActions').filter(a => inScope(req, a));
  // Does it work? Same-length periods before the training started and after it was completed, with sample
  // sizes. It shows a change at the same time as the training – not proof that the training caused it.
  const dayOf = v => String(v || '').slice(0, 10);
  const tasksOf = a => (a.dailyIds || []).map(did => db().dailyTasks.find(t => t.id === did)).filter(Boolean);
  function impact(a) {
    if (!a.themeKey) return null;
    const N = WINDOWS.includes(a.windowDays) ? a.windowDays : 30, t0 = today();
    const tasks = tasksOf(a);
    const start = a.trainingStart || (tasks.length ? tasks.map(t => t.date).sort()[0] : dayOf(a.createdAt));
    let afterStart = start;
    if (tasks.length) afterStart = tasks.every(t => t.approvedAt) ? addDays(tasks.map(t => dayOf(t.approvedAt)).sort().pop(), 1)
      : (a.status === 'done' && a.doneAt ? addDays(dayOf(a.doneAt), 1) : null);
    const fb = store('feedback').filter(f => f.hotelId === a.hotelId);
    const isC = f => (f.themes || []).includes(a.themeKey) && (f.sentiment === 'negative' || f.type === 'complaint');
    const period = (from, to) => { const l = fb.filter(f => f.date >= from && f.date <= to), c = l.filter(isC);
      return { from, to, complaints: c.length, total: l.length, rate: l.length ? Math.round(c.length / l.length * 1000) / 10 : null, ids: c.map(f => f.id) }; };
    const before = period(addDays(start, -N), addDays(start, -1));
    let after = null, elapsed = 0, complete = false;
    if (afterStart) {
      const end = addDays(afterStart, N - 1);
      after = afterStart > t0 ? { from: afterStart, to: end, complaints: 0, total: 0, rate: null, ids: [] } : { ...period(afterStart, end < t0 ? end : t0), to: end };
      elapsed = afterStart > t0 ? 0 : Math.min(N, Math.round((new Date(t0 + 'T12:00:00Z') - new Date(afterStart + 'T12:00:00Z')) / DAY) + 1);
      complete = end < t0;
    }
    const change = after && complete && before.complaints ? Math.round((after.complaints - before.complaints) / before.complaints * 100) : null;
    const verdict = !afterStart ? 'waiting_training' : !complete ? 'measuring' : (before.complaints < 5 && after.complaints < 5) ? 'too_few'
      : after.complaints < before.complaints ? 'fewer' : after.complaints > before.complaints ? 'more' : 'same';
    const others = store('guestActions').filter(o => o !== a && o.hotelId === a.hotelId && o.themeKey === a.themeKey && (o.status !== 'done' || dayOf(o.doneAt) >= before.from)).map(o => o.title);
    // training completion and course results of the people who got the refresher (team level only)
    const people = [...new Set(tasks.map(t => t.userId))];
    let course = null;
    if (a.courseId && people.length) {
      const pv = db().settings.privacy || {};
      const res = people.map(uid => db().progress.find(p => p.userId === uid && p.courseId === a.courseId)).filter(Boolean);
      const bests = res.filter(p => p.attempts.length).map(p => Math.max(...p.attempts.map(x => x.score)));
      course = pv.worksCouncil && people.length < (pv.minGroup || 5) ? { people: people.length, hidden: true }
        : { people: people.length, passed: res.filter(p => p.attempts.some(x => x.passed)).length, avgBest: bests.length ? Math.round(bests.reduce((x, y) => x + y, 0) / bests.length) : null };
    }
    return { windowDays: N, start, before, after, elapsed, complete, change, verdict, others,
      training: { assigned: tasks.length, submitted: tasks.filter(t => t.submittedAt).length, approved: tasks.filter(t => t.approvedAt).length, course } };
  }
  const actionOut = (a, req) => {
    const owner = db().users.find(u => u.id === a.ownerId), lang = langOf(req);
    const sop = db().wiki.find(p => p.id === a.sopId), course = db().courses.find(c => c.id === a.courseId);
    return { ...a, ownerName: owner ? owner.name : '', sop: sop ? { id: sop.id, title: L(sop.title, lang) } : null, course: course ? { id: course.id, title: L(course.title, lang) } : null,
      themeLabel: a.themeKey && G.theme(a.themeKey) ? L(G.theme(a.themeKey).label, lang) : '', impact: impact(a), mayEdit: mayManage(req, a),
      notes: a.notes || [], history: a.history || [], requests: (a.requests || []).map(r => reqOut(r, lang)), tasks: (a.tasks || []).map(taskOut), windowDays: a.windowDays || 30,
      refreshers: tasksOf(a)
        .map(t => ({ id: t.id, name: (db().users.find(u => u.id === t.userId) || {}).name || '', date: t.date, submitted: !!t.submittedAt, approved: !!t.approvedAt })) };
  };
  const reqOut = (r, lang) => {
    const link = r.linkId ? (r.type === 'sop' ? db().wiki.find(p => p.id === r.linkId) : db().courses.find(c => c.id === r.linkId)) : null;
    return { ...r, link: link ? { id: link.id, title: L(link.title, lang) } : null };
  };
  // operational tasks are posted on the shift board; the action keeps its own copy in case the post is cleaned up
  const taskOut = x => {
    const p = store('boardPosts').find(bp => bp.id === x.postId);
    if (p && p.doneAt && !x.doneAt) Object.assign(x, { doneAt: p.doneAt, doneBy: p.doneBy || '' });
    return { ...x, onBoard: !!p };
  };
  const actionIn = (b, req, old) => {
    const hotels = userHotels(req.user);
    const hotelId = hotels.includes(b.hotelId) ? b.hotelId : (old ? old.hotelId : homeHotel(req));
    const fb = Array.isArray(b.feedbackIds) ? b.feedbackIds.filter(x => store('feedback').some(f => f.id === x && f.hotelId === hotelId)).slice(0, 500) : (old ? old.feedbackIds : []);
    return { hotelId, themeKey: G.theme(b.themeKey) ? b.themeKey : '', kind: b.kind === 'operational' ? 'operational' : 'training', title: str(b.title, 200).trim(),
      cause: CAUSES.includes(b.cause) ? b.cause : '', department: str(b.department, 80).trim(), feedbackIds: fb,
      sopId: db().wiki.some(p => p.id === b.sopId) ? b.sopId : '', courseId: db().courses.some(c => c.id === b.courseId) ? b.courseId : '',
      assessment: str(b.assessment, 400).trim(), ownerId: b.ownerId && userOk(b.ownerId, hotelId) ? b.ownerId : '',
      due: isDay(b.due) ? b.due : '', status: ACTION_STATUS.includes(b.status) ? b.status : (old ? old.status : 'planned'), note: str(b.note, 4000),
      windowDays: WINDOWS.includes(Number(b.windowDays)) ? Number(b.windowDays) : (old && old.windowDays) || 30 };
  };
  app.get('/api/guest/actions', auth('feedback.view', 'feedback.manage'), (req, res) => {
    res.json(actionsHere(req).slice().sort((a, b) => (a.status === 'done') - (b.status === 'done') || String(a.due || '9').localeCompare(String(b.due || '9')) || b.createdAt.localeCompare(a.createdAt)).map(a => actionOut(a, req)));
  });
  app.post('/api/guest/actions', auth('feedback.manage'), (req, res) => {
    const a = actionIn(req.body || {}, req);
    if (!a.title) return bad(res, 'Please give the action a title');
    const rec = { id: id('ga'), ...a, dailyIds: [], notes: [], requests: [], tasks: [], history: [], createdBy: req.user.id, createdAt: now(), updatedAt: now() };
    hist(rec, req, 'created', req.body?.fromSuggestion ? 'suggestion' : '');
    if (req.body?.fromSuggestion && rec.themeKey) store('guestDecisions').push({ id: id('gd'), hotelId: rec.hotelId, themeKey: rec.themeKey, decision: 'accepted', reason: '',
      count: recentCount([rec.hotelId], rec.themeKey), by: req.user.id, byName: req.user.name, at: now(), actionId: rec.id });
    store('guestActions').push(rec); save(); res.json(actionOut(rec, req));
  });
  app.put('/api/guest/actions/:id', auth('feedback.manage'), (req, res) => {
    const a = store('guestActions').find(x => x.id === req.params.id);
    if (!a || !mayManage(req, a)) return bad(res, 'Not found', 404);
    const n = actionIn({ ...a, ...(req.body || {}) }, req, a);
    if (!n.title) return bad(res, 'Please give the action a title');
    if (n.status === 'done' && a.status !== 'done') n.doneAt = now();
    const names = { ownerId: v => (db().users.find(u => u.id === v) || {}).name || '–', sopId: v => L((db().wiki.find(p => p.id === v) || {}).title, langOf(req)) || '–',
      courseId: v => L((db().courses.find(c => c.id === v) || {}).title, langOf(req)) || '–' };
    for (const k of ['status', 'title', 'kind', 'ownerId', 'due', 'sopId', 'courseId', 'windowDays'])
      if (String(a[k] || '') !== String(n[k] || '')) hist(a, req, k, `${names[k] ? names[k](a[k]) : a[k] || '–'} → ${names[k] ? names[k](n[k]) : n[k] || '–'}`);
    if (n.status === 'done' && req.body?.resolveFeedback) {
      let k = 0;
      for (const f of store('feedback').filter(f => n.feedbackIds.includes(f.id) && f.hotelId === a.hotelId && (f.status === 'open' || f.status === 'in_progress'))) {
        fhist(f, req, 'status', f.status, 'resolved');
        Object.assign(f, { status: 'resolved', resolvedAt: now(), updatedAt: now(), updatedBy: req.user.id, resolution: f.resolution || (langOf(req) === 'de' ? 'Erledigt über Maßnahme: ' : 'Resolved through action: ') + n.title });
        k++;
      }
      if (k) hist(a, req, 'resolved_feedback', k);
    }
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
    const depts = Array.isArray(b.departments) ? b.departments.map(x => str(x, 80)) : [];
    const ids = new Set([...(Array.isArray(b.userIds) ? b.userIds : []),
      ...db().users.filter(u => depts.length && depts.includes(u.department) && u.username !== '__system' && (u.hotels || []).includes(a.hotelId)).map(u => u.id)]);
    const people = [...ids].map(uid => userOk(uid, a.hotelId)).filter(Boolean).slice(0, 200);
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
    if (!a.trainingStart || date < a.trainingStart) a.trainingStart = date;
    hist(a, req, 'training', `${people.length}${depts.length ? ' · ' + depts.join(', ') : ''}`);
    a.updatedAt = now(); save(); res.json(actionOut(a, req));
  });
  const actionFor = (req, res) => {
    const a = store('guestActions').find(x => x.id === req.params.id);
    if (!a || !mayManage(req, a)) { bad(res, 'Not found', 404); return null; }
    return a;
  };
  // dated management notes
  app.post('/api/guest/actions/:id/notes', auth('feedback.manage'), (req, res) => {
    const a = actionFor(req, res); if (!a) return;
    const text = str(req.body?.text, 4000).trim();
    if (!text) return bad(res, 'Write a note first');
    (a.notes = a.notes || []).push({ id: id('gn'), text, at: now(), by: req.user.id, byName: req.user.name });
    hist(a, req, 'note'); a.updatedAt = now(); save(); res.json(actionOut(a, req));
  });
  // operational task for another team: a request on the shift board (shows on that team's Today page)
  app.post('/api/guest/actions/:id/task', auth('feedback.manage'), (req, res) => {
    const a = actionFor(req, res); if (!a) return;
    const b = req.body || {}, teams = (db().settings.departments || []).filter(Boolean);
    const toTeam = str(b.toTeam, 80);
    if (!teams.includes(toTeam)) return bad(res, 'Choose the team');
    const text = str(b.text, 2000).trim();
    if (!text) return bad(res, 'Write what needs to be done');
    const from = teams.includes(req.user.department) && req.user.department !== toTeam ? req.user.department : '';
    const p = { id: id('bp'), hotelId: a.hotelId, type: from ? 'request' : 'note', team: from || toTeam, text, room: str(b.room, 20).trim(), by: '', urgent: !!b.urgent,
      authorId: req.user.id, authorName: req.user.name, createdAt: now(), guestActionId: a.id };
    if (from) p.toTeam = toTeam;
    store('boardPosts').push(p);
    (a.tasks = a.tasks || []).push({ id: id('gt'), postId: p.id, toTeam, text, kind: p.type, at: now(), byName: req.user.name });
    hist(a, req, 'task', toTeam); a.updatedAt = now(); save(); res.json(actionOut(a, req));
  });
  // request a new SOP or lesson – nothing is written or published without a content editor
  app.post('/api/guest/actions/:id/requests', auth('feedback.manage'), (req, res) => {
    const a = actionFor(req, res); if (!a) return;
    const b = req.body || {};
    const title = str(b.title, 200).trim();
    if (!REQ_TYPES.includes(b.type)) return bad(res, 'Choose SOP or lesson');
    if (!title) return bad(res, 'Give the new content a title');
    (a.requests = a.requests || []).push({ id: id('cr'), type: b.type, title, why: str(b.why, 2000).trim(), status: 'requested', at: now(), by: req.user.id, byName: req.user.name });
    hist(a, req, 'request', title); a.updatedAt = now(); save(); res.json(actionOut(a, req));
  });
  app.put('/api/guest/actions/:id/requests/:rid', auth('content.edit'), (req, res) => {
    const a = store('guestActions').find(x => x.id === req.params.id);
    if (!a || !userHotels(req.user).includes(a.hotelId)) return bad(res, 'Not found', 404);
    const r = (a.requests || []).find(x => x.id === req.params.rid);
    if (!r) return bad(res, 'Not found', 404);
    const b = req.body || {};
    if (!REQ_STATUS.includes(b.status) || b.status === 'requested') return bad(res, 'Unknown status');
    if (b.status === 'done') {
      const ok = r.type === 'sop' ? db().wiki.some(p => p.id === b.linkId) : db().courses.some(c => c.id === b.linkId);
      if (!ok) return bad(res, r.type === 'sop' ? 'Choose the wiki page that was written' : 'Choose the course that contains the lesson');
      r.linkId = b.linkId;
      if (r.type === 'sop' && !a.sopId) a.sopId = b.linkId;
      if (r.type === 'lesson' && !a.courseId) a.courseId = b.linkId;
    }
    Object.assign(r, { status: b.status, decidedAt: now(), decidedBy: req.user.name, answer: str(b.answer, 1000).trim() });
    hist(a, req, 'request_' + b.status, r.title); a.updatedAt = now(); save(); res.json(actionOut(a, req));
  });
  app.get('/api/guest/requests', auth('content.edit', 'feedback.manage'), (req, res) => {
    const lang = langOf(req);
    res.json(store('guestActions').filter(a => userHotels(req.user).includes(a.hotelId))
      .flatMap(a => (a.requests || []).map(r => ({ ...reqOut(r, lang), actionId: a.id, actionTitle: a.title, hotelId: a.hotelId })))
      .sort((x, y) => (x.status !== 'requested') - (y.status !== 'requested') || y.at.localeCompare(x.at)));
  });
  // action centre: everything a manager needs to decide on, in one call
  app.get('/api/guest/centre', auth('feedback.view', 'feedback.manage'), (req, res) => {
    const ins = insightsData(req, req.query.days || 90);
    const all = visible(req), weekAgo = new Date(Date.now() - 7 * DAY).toISOString();
    const isNeg = f => f.sentiment === 'negative' || f.type === 'complaint';
    const active = all.filter(f => isNeg(f) && (f.status === 'open' || f.status === 'in_progress'));
    const critical = active.filter(f => f.severity === 'critical' || f.severity === 'high').sort((a, b) => b.date.localeCompare(a.date));
    const fresh = all.filter(f => String(f.createdAt || '') >= weekAgo);
    const acts = actionsHere(req).map(a => actionOut(a, req));
    const refreshers = acts.flatMap(a => a.refreshers);
    res.json({ period: ins.period,
      tiles: { newFeedback: fresh.map(f => f.id), critical: critical.map(f => f.id), unassigned: active.filter(f => !f.assignedTo).map(f => f.id),
        suggestions: ins.issues.filter(i => i.state === 'pending').length, openActions: acts.filter(a => a.status !== 'done').length,
        trainingAssigned: refreshers.length, trainingDone: refreshers.filter(r => r.approved).length,
        operationalOpen: acts.filter(a => a.kind === 'operational' && a.status !== 'done').length,
        requestsOpen: acts.reduce((n, a) => n + a.requests.filter(r => r.status === 'requested' || r.status === 'approved').length, 0) },
      issues: ins.issues, critical: critical.slice(0, 20).map(f => out(f, req)), actions: acts });
  });
  // people who could get a refresher (by department of the action)
  app.get('/api/guest/staff', auth('feedback.manage'), (req, res) => {
    const hs = scope(req);
    res.json(db().users.filter(u => u.active !== false && (u.hotels || []).some(x => hs.includes(x))).map(u => ({ id: u.id, name: u.name, department: u.department || '' }))
      .sort((a, b) => a.department.localeCompare(b.department) || a.name.localeCompare(b.name)));
  });
};
