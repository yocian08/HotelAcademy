// Shift handover, reminders (in-app bell + daily email digest).
const DAY = 864e5;
const { handoverPdf } = require('./pdf');
const look = require('./lookup');

module.exports = function hub(app, h) {
  const { db, save, id, now, auth, bad, str, pick, langOf, can, canSeePage, onboardingFor, passed, hotelName, homeOf, recordHere, userHere, main } = h;
  const SECTIONS = ['open', 'arrivals', 'rooms', 'cash', 'other'];
  const forDept = (item, u) => !(item.departments || []).length || (item.departments || []).includes(u.department);

  /* ---------------- shift handover ---------------- */
  const handoverOut = (x, u) => ({ ...x, hotelName: hotelName(x.hotelId), mine: x.authorId === u.id, readByMe: x.reads.some(r => r.userId === u.id),
    mayDelete: (x.authorId === u.id && Date.now() - new Date(x.createdAt) < 2 * 36e5) || can(u, 'people.manage') });
  /** handovers this person should read: their hotel, their department (or none), last 36 hours, not their own */
  const unreadHandovers = (u, hotel, since = new Date(Date.now() - 36 * 36e5).toISOString()) => (db().handovers || []).filter(x => x.createdAt > since && recordHere(hotel, x.hotelId) && x.authorId !== u.id
    && (!x.department || !u.department || x.department === u.department) && !x.reads.some(r => r.userId === u.id));

  /** Who sees which department: managers/trainers all; everyone else their own department plus handovers for all departments. */
  const allDeps = u => !u.department || can(u, 'people.view', 'people.manage', 'hotels.all');
  const depOk = (x, u) => allDeps(u) || !x.department || x.department === u.department;
  const isDay = v => /^\d{4}-\d{2}-\d{2}$/.test(v || '');
  /** Filtered history: ?from=&to= (YYYY-MM-DD) or ?days=N (0 = everything), ?department=, ?q= search text */
  function handoverQuery(req) {
    const q = req.query;
    let from = isDay(q.from) ? q.from : '', to = isDay(q.to) ? q.to : '';
    const days = q.days === undefined ? 7 : Number(q.days);
    if (!from && !to && days > 0) from = new Date(Date.now() - Math.min(days, 3650) * DAY).toISOString().slice(0, 10);
    const dep = str(q.department, 80), text = str(q.q, 100).trim().toLowerCase();
    const list = (db().handovers || []).filter(x => recordHere(req.hotel, x.hotelId) && depOk(x, req.user)
      && (!from || x.date >= from) && (!to || x.date <= to) && (!dep || x.department === dep)
      && (!text || [x.authorName, x.shift, x.department, ...Object.values(x.sections || {})].join(' ').toLowerCase().includes(text)))
      .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
    return { list, from, to, dep };
  }
  app.get('/api/handovers', auth('handover.use'), (req, res) => {
    const { list } = handoverQuery(req);
    res.setHeader('X-Total-Count', String(list.length));
    res.json(list.slice(0, 500).map(x => handoverOut(x, req.user)));
  });
  /** Printable PDF of the filtered history (or one handover with ?id=). Add &download=1 to save instead of open. */
  app.get('/api/handovers/pdf', auth('handover.use'), (req, res) => {
    const lang = ['de', 'en'].includes(req.query.lang) ? req.query.lang : langOf(req.user);
    let list, from = '', to = '', dep = '';
    if (req.query.id) {
      const x = (db().handovers || []).find(y => y.id === req.query.id && recordHere(req.hotel, y.hotelId) && depOk(y, req.user));
      if (!x) return bad(res, 'Not found', 404);
      list = [x];
    } else ({ list, from, to, dep } = handoverQuery(req));
    if (!dep && !allDeps(req.user)) dep = req.user.department; // the report only holds this person's department
    list = list.slice(0, 2000).map(x => ({ ...x, hotelName: hotelName(x.hotelId) }));
    const single = !!req.query.id;
    const name = single ? `${lang === 'de' ? 'Schichtuebergabe' : 'Shift handover'} ${list[0].date}${list[0].shift ? ' ' + list[0].shift : ''}.pdf`
      : `${lang === 'de' ? 'Schichtuebergaben' : 'Shift handovers'}${dep ? ' ' + dep : ''} ${from || ''}${to ? '_' + to : ''}.pdf`.replace(/\s+/g, ' ');
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `${req.query.download ? 'attachment' : 'inline'}; filename*=UTF-8''${encodeURIComponent(name)}`);
    handoverPdf(list, db().settings || {}, res, { lang, from, to: to || (single ? '' : new Date().toISOString().slice(0, 10)), department: dep, single });
  });
  app.post('/api/handovers', auth('handover.use'), (req, res) => {
    const b = req.body || {};
    const sections = Object.fromEntries(SECTIONS.map(k => [k, str(b.sections?.[k], 4000).trim()]));
    if (!SECTIONS.some(k => sections[k])) return bad(res, 'Write at least one point for the next shift');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(b.date || '')) return bad(res, 'Pick the date of the shift');
    const department = str(b.department, 80);
    if (department && !depOk({ department }, req.user)) return bad(res, 'You can only write handovers for your own department', 403);
    const x = { id: id('o'), hotelId: homeOf(req), department, shift: str(b.shift, 80), date: b.date, important: !!b.important, sections,
      authorId: req.user.id, authorName: req.user.name, createdAt: now(), reads: [] };
    db().handovers.push(x); save(); res.json(handoverOut(x, req.user));
  });
  app.post('/api/handovers/:id/read', auth('handover.use'), (req, res) => {
    const x = (db().handovers || []).find(y => y.id === req.params.id && recordHere(req.hotel, y.hotelId) && depOk(y, req.user));
    if (!x) return bad(res, 'Not found', 404);
    if (x.authorId !== req.user.id && !x.reads.some(r => r.userId === req.user.id)) x.reads.push({ userId: req.user.id, name: req.user.name, at: now() });
    save(); res.json(handoverOut(x, req.user));
  });
  app.delete('/api/handovers/:id', auth('handover.use'), (req, res) => {
    const x = (db().handovers || []).find(y => y.id === req.params.id);
    if (!x || !handoverOut(x, req.user).mayDelete) return bad(res, 'Only the author (within 2 hours) or a manager can delete this', 403);
    db().handovers = db().handovers.filter(y => y !== x); save(); res.json({ ok: true });
  });

  /* ---------------- reminders ---------------- */
  /** Everything a person should act on. level: bad (overdue), warn (due), info. */
  function notesFor(u, hotel) {
    const d = db(), lang = langOf(u), T = (de, en) => (lang === 'de' ? de : en), P = v => pick(v, lang);
    const fmt = iso => new Date(iso).toLocaleDateString(lang === 'de' ? 'de-AT' : 'en-GB', { day: 'numeric', month: 'short' });
    const out = [];
    // New staff on an onboarding plan: what the plan schedules for a later day is not nagged about yet
    // ("day 0" steps are due on the first day, so they only count as late from day 2).
    const ob = onboardingFor(u);
    const dayNo = ob && u.startDate ? Math.floor((Date.now() - new Date(u.startDate + 'T00:00')) / DAY) + 1 : 0;
    const dueDay = s => Math.max(1, s.day || 0);
    const planned = new Set(ob && dayNo ? ob.steps.filter(s => !s.done && s.refId && dueDay(s) >= dayNo).map(s => s.refId) : []);
    const openCourses = [];
    if (can(u, 'handover.use')) for (const x of unreadHandovers(u, hotel).slice(0, 5))
      out.push({ key: 'ho-' + x.id, kind: 'handover', level: x.important ? 'bad' : 'warn', link: '#/handover',
        text: T(`Neue Schichtübergabe${x.shift ? ' (' + x.shift + ')' : ''}${x.department ? ' – ' + x.department : ''} von ${x.authorName}`, `New shift handover${x.shift ? ' (' + x.shift + ')' : ''}${x.department ? ' – ' + x.department : ''} from ${x.authorName}`) });
    if (can(u, 'training.view')) for (const c of d.courses.filter(c => c.published && c.mandatory && forDept(c, u))) {
      const p = look(d).progress(u.id, c.id);
      const passedAt = p ? p.attempts.filter(a => a.passed).map(a => a.at).sort().pop() : null;
      const link = '#/learning/' + c.id;
      if (!passedAt) { if (!planned.has(c.id)) openCourses.push({ key: 'c-' + c.id, kind: 'course', level: 'warn', link, text: T('Pflichtkurs offen: ', 'Mandatory course to do: ') + P(c.title) }); continue; }
      if (!c.validMonths) continue;
      const exp = new Date(passedAt); exp.setMonth(exp.getMonth() + c.validMonths);
      if (exp < new Date()) out.push({ key: 'ce-' + c.id, kind: 'course', level: 'bad', link, text: T('Schulung abgelaufen – bitte wiederholen: ', 'Training expired – please retake: ') + P(c.title) });
      else if (exp - Date.now() < (c.compliance ? 60 : 30) * DAY) out.push({ key: 'cx-' + c.id, kind: 'course', level: 'warn', link, text: T(`Läuft am ${fmt(exp)} ab: `, `Expires on ${fmt(exp)}: `) + P(c.title) });
    }
    // many open courses are one reminder, not a wall of warnings
    if (openCourses.length > 3) out.push({ key: 'c-many', kind: 'course', level: 'warn', link: '#/learning', text: T(`${openCourses.length} Pflichtkurse noch offen`, `${openCourses.length} mandatory courses still to do`) });
    else out.push(...openCourses);
    if (can(u, 'wiki.view')) {
      const reads = new Set(look(d).readsOf(u.id).map(r => r.pageId));
      const unread = d.wiki.filter(w => w.requireRead && canSeePage(w, u) && forDept(w, u) && !reads.has(w.id) && !planned.has(w.id));
      if (unread.length > 2) out.push({ key: 'w-many', kind: 'wiki', level: 'info', link: '#/wiki', text: T(`${unread.length} Pflichtseiten im Wiki noch nicht gelesen`, `${unread.length} required wiki pages not read yet`) });
      else for (const w of unread) out.push({ key: 'w-' + w.id, kind: 'wiki', level: 'info', link: '#/wiki/' + w.id, text: T('Bitte lesen: ', 'Please read: ') + P(w.title) });
    }
    if (ob && dayNo) {
      const late = ob.steps.filter(s => !s.done && dueDay(s) < dayNo);
      if (late.length) out.push({ key: 'ob', kind: 'onboarding', level: 'warn', link: '#/onboarding', text: T(`${late.length} Einarbeitungsschritt${late.length === 1 ? '' : 'e'} überfällig`, `${late.length} onboarding step${late.length === 1 ? '' : 's'} overdue`) });
    }
    if (can(u, 'people.view', 'dashboard.view')) {
      // team summary for managers and trainers
      const team = d.users.filter(x => x.active !== false && x.username !== '__system' && x.id !== u.id && userHere(hotel, x));
      let expired = 0;
      for (const x of team) if (d.courses.some(c => {
        if (!c.published || !c.mandatory || !c.validMonths || !forDept(c, x)) return false;
        const p = look(d).progress(x.id, c.id);
        const at = p ? p.attempts.filter(a => a.passed).map(a => a.at).sort().pop() : null;
        if (!at) return false; const e = new Date(at); e.setMonth(e.getMonth() + c.validMonths); return e < new Date();
      })) expired++;
      if (expired) out.push({ key: 'team-exp', kind: 'team', level: 'info', link: '#/stats', text: T(`${expired} Mitarbeitende mit abgelaufener Pflichtschulung`, `${expired} staff with expired mandatory training`) });
      const pending = (d.dailyTasks || []).filter(t => t.submittedAt && !t.approvedAt && team.some(x => x.id === t.userId)).length;
      if (pending && can(u, 'daily.manage')) out.push({ key: 'daily', kind: 'team', level: 'info', link: '#/daily', text: T(`${pending} Tagesaufgaben warten auf Freigabe`, `${pending} daily tasks waiting for approval`) });
    }
    // other modules add their own reminders (e.g. questions waiting for an answer)
    for (const f of (h.extraNotes || [])) { try { out.push(...f(u, hotel, T)); } catch (e) { console.error('reminder', e.message); } }
    const rank = { bad: 0, warn: 1, info: 2 };
    return out.sort((a, b) => rank[a.level] - rank[b.level]);
  }

  app.get('/api/notifications', auth(), (req, res) => {
    const items = notesFor(req.user, req.hotel);
    res.json({ items, count: items.length, handovers: can(req.user, 'handover.use') ? unreadHandovers(req.user, req.hotel).length : 0 });
  });

  /* ---------------- email: daily digest ---------------- */
  const transport = m => require('nodemailer').createTransport({ host: m.host, port: m.port || 587, secure: !!m.secure, auth: m.user ? { user: m.user, pass: m.pass } : undefined });
  const viennaNow = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Vienna', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
    return { day: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour) };
  };
  const escH = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function digestMail(u, items, s) {
    const de = langOf(u) === 'de', base = s.mail.appUrl || '';
    const subject = de ? `${s.hotelName}: ${items.length} offene${items.length === 1 ? 'r Punkt' : ' Punkte'} für dich` : `${s.hotelName}: ${items.length} open item${items.length === 1 ? '' : 's'} for you`;
    const dot = { bad: '#b91c1c', warn: '#b45309', info: '#52525b' };
    const html = `<div style="font-family:Segoe UI,Arial,sans-serif;max-width:560px;color:#1c1c1c"><h2 style="margin:0 0 6px">${de ? 'Hallo' : 'Hi'} ${escH(u.name.split(' ')[0])},</h2>
      <p style="margin:0 0 14px;color:#444">${de ? 'das steht heute für dich an:' : 'this is waiting for you today:'}</p>
      ${items.map(i => `<p style="margin:0 0 8px;padding:10px 12px;border-radius:10px;background:#faf7ef;border-left:4px solid ${dot[i.level]}">${base ? `<a href="${escH(base + '/' + i.link)}" style="color:#1c1c1c;text-decoration:none">${escH(i.text)}</a>` : escH(i.text)}</p>`).join('')}
      ${base ? `<p style="margin:16px 0"><a href="${escH(base)}" style="background:#fbc71e;color:#1c1c1c;padding:10px 18px;border-radius:99px;text-decoration:none;font-weight:600">${de ? 'Plattform öffnen' : 'Open the platform'}</a></p>` : ''}
      <p style="font-size:12px;color:#888">${de ? 'Du bekommst diese E-Mail, weil Erinnerungen eingeschaltet sind. Ausschalten: ⋯ → Dein Konto.' : 'You get this email because reminders are on. Turn them off under ⋯ → Your account.'}</p></div>`;
    const text = items.map(i => '• ' + i.text + (base ? '  ' + base + '/' + i.link : '')).join('\n');
    return { from: s.mail.from || s.mail.user, to: u.email, subject, html, text };
  }
  let running = false;
  async function runDigest() {
    const s = main.data.settings, m = s?.mail;
    if (running || !m?.enabled || !m.host) return;
    const { day, hour } = viennaNow();
    if (hour < (m.hour ?? 7) || m.lastRun === day) return;
    running = true; m.lastRun = day; main.save();
    try {
      const tr = transport(m);
      for (const u of main.data.users.filter(x => x.active !== false && x.email && !x.mailOff && x.username !== '__system')) {
        const hid = (u.hotels || [])[0] || '*'; Object.defineProperty(u, '_hotel', { value: hid, writable: true, configurable: true, enumerable: false });
        const items = notesFor(u, hid);
        if (items.length) await tr.sendMail(digestMail(u, items, s)).catch(e => console.error('Reminder email to', u.email, 'failed:', e.message));
      }
    } finally { running = false; }
  }
  setInterval(() => runDigest().catch(e => console.error('Reminder emails:', e.message)), 10 * 60 * 1000).unref();
  setTimeout(() => runDigest().catch(() => {}), 30 * 1000).unref();

  app.post('/api/mail/test', auth('settings.manage'), async (req, res) => {
    if (req.isDemo) return bad(res, 'Not allowed', 403);
    const s = db().settings, m = s.mail;
    if (!m?.host) return bad(res, 'Save the email settings first');
    const to = str(req.body?.to, 200).trim() || req.user.email;
    if (!to) return bad(res, 'Enter an address to send the test to');
    try {
      const items = notesFor(req.user, req.hotel);
      await transport(m).sendMail(digestMail({ ...req.user, email: to }, items.length ? items : [{ level: 'info', link: '#/home', text: langOf(req.user) === 'de' ? 'Test: E-Mail-Erinnerungen funktionieren.' : 'Test: email reminders work.' }], s));
      res.json({ ok: true });
    } catch (e) { bad(res, 'Sending failed: ' + e.message); }
  });
};
