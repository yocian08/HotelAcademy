// Daily information (red IMPORTANT / MUST READ alerts), events & function sheets, and the shift takeover
// (sign the previous shift's checklist when you start).
const HOUR = 36e5;
// 'update' = normal post from management (not red, but staff still tap "Got it")
const LEVELS = ['important', 'mustread', 'update'];

module.exports = function info(app, h) {
  const { db, save, id, now, auth, bad, str, can, homeOf, recordHere } = h;
  const isDay = v => /^\d{4}-\d{2}-\d{2}$/.test(v || '');
  const isTime = v => /^\d{2}:\d{2}$/.test(v || '');
  const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
  const addDays = (day, n) => new Date(new Date(day + 'T12:00:00Z').getTime() + n * 864e5).toISOString().slice(0, 10);
  const files = list => (Array.isArray(list) ? list : []).filter(f => f && /^\/api\/files\/[\w.-]+$/.test(f.url || '')).slice(0, 10)
    .map(f => ({ url: f.url, name: str(f.name, 120) || 'PDF' }));
  /** applies to this person? (managers additionally see every notice on the management list) */
  const forDept = (x, u, manageList = false) => !(x.departments || []).length || !u.department || x.departments.includes(u.department) || (manageList && can(u, 'info.manage'));
  const store = k => { if (!Array.isArray(db()[k])) db()[k] = []; return db()[k]; };

  /* ---------------- daily information ---------------- */
  const noticeOut = (x, u) => {
    const mine = x.reads.find(r => r.userId === u.id);
    const out = { ...x, readByMe: !!mine, printedByMe: !!(mine && mine.printed), active: x.from <= today() && today() <= x.to };
    if (!can(u, 'info.manage')) delete out.reads;
    return out;
  };
  const noticeIn = b => {
    const from = isDay(b.from) ? b.from : today();
    const to = isDay(b.to) && b.to >= from ? b.to : from;
    return { level: LEVELS.includes(b.level) ? b.level : 'important', title: str(b.title, 200).trim(), body: str(b.body, 20000), files: files(b.files),
      printRequired: !!b.printRequired, from, to, departments: Array.isArray(b.departments) ? b.departments.map(x => str(x, 80)).filter(Boolean) : [] };
  };
  /** ?scope=active (default: valid today) | all (last 60 days and upcoming) */
  app.get('/api/notices', auth(), (req, res) => {
    const t = today(), all = req.query.scope === 'all';
    res.json(store('notices').filter(x => recordHere(req.hotel, x.hotelId) && forDept(x, req.user, all)
      && (all ? x.to >= addDays(t, -60) : x.from <= t && t <= x.to))
      .sort((a, b) => (a.level === b.level ? 0 : a.level === 'mustread' ? -1 : b.level === 'mustread' ? 1 : a.level === 'update' ? 1 : b.level === 'update' ? -1 : 0) || b.from.localeCompare(a.from) || b.createdAt.localeCompare(a.createdAt))
      .map(x => noticeOut(x, req.user)));
  });
  app.post('/api/notices', auth('info.manage'), (req, res) => {
    const x = { id: id('n'), hotelId: homeOf(req), ...noticeIn(req.body || {}), createdBy: req.user.id, createdByName: req.user.name, createdAt: now(), reads: [] };
    if (!x.title) return bad(res, 'Give the information a title');
    store('notices').push(x); save(); res.json(noticeOut(x, req.user));
  });
  app.put('/api/notices/:id', auth('info.manage'), (req, res) => {
    const x = store('notices').find(y => y.id === req.params.id && recordHere(req.hotel, y.hotelId));
    if (!x) return bad(res, 'Not found', 404);
    const n = noticeIn(req.body || {});
    if (!n.title) return bad(res, 'Give the information a title');
    // a changed text must be read again
    if (n.body !== x.body || n.title !== x.title || JSON.stringify(n.files) !== JSON.stringify(x.files)) x.reads = [];
    Object.assign(x, n, { updatedAt: now(), updatedByName: req.user.name }); save(); res.json(noticeOut(x, req.user));
  });
  app.delete('/api/notices/:id', auth('info.manage'), (req, res) => {
    db().notices = store('notices').filter(y => !(y.id === req.params.id && recordHere(req.hotel, y.hotelId))); save(); res.json({ ok: true });
  });
  app.post('/api/notices/:id/read', auth(), (req, res) => {
    const x = store('notices').find(y => y.id === req.params.id && recordHere(req.hotel, y.hotelId) && forDept(y, req.user, true));
    if (!x) return bad(res, 'Not found', 404);
    if (x.printRequired && !req.body?.printed) return bad(res, 'Please print it out and tick "Printed" first');
    let r = x.reads.find(y => y.userId === req.user.id);
    if (!r) x.reads.push(r = { userId: req.user.id, name: req.user.name, at: now() });
    if (req.body?.printed) r.printed = true;
    save(); res.json(noticeOut(x, req.user));
  });

  /* ---------------- events & function sheets ---------------- */
  const eventIn = b => ({ date: isDay(b.date) ? b.date : today(), start: isTime(b.start) ? b.start : '', end: isTime(b.end) ? b.end : '',
    title: str(b.title, 200).trim(), room: str(b.room, 120), where: str(b.where, 500), pax: Math.max(0, Math.min(100000, parseInt(b.pax, 10) || 0)),
    organiser: str(b.organiser, 200), contact: str(b.contact, 200), notes: str(b.notes, 10000), files: files(b.files) });
  /** ?days=N upcoming (default 30, max 365); past=1 adds the last 30 days */
  app.get('/api/events', auth(), (req, res) => {
    const t = today(), days = Math.max(1, Math.min(365, Number(req.query.days) || 30));
    const from = req.query.past ? addDays(t, -30) : t, to = addDays(t, days);
    const list = store('events').filter(x => recordHere(req.hotel, x.hotelId) && x.date >= from && x.date <= to)
      .sort((a, b) => a.date.localeCompare(b.date) || (a.start || '99').localeCompare(b.start || '99'));
    const guide = store('venueGuides').find(g => g.hotelId === homeOf(req)) || null;
    res.json({ today: t, events: list, guide, mayEdit: can(req.user, 'info.manage') });
  });
  app.post('/api/events', auth('info.manage'), (req, res) => {
    const x = { id: id('e'), hotelId: homeOf(req), ...eventIn(req.body || {}), createdByName: req.user.name, createdAt: now() };
    if (!x.title) return bad(res, 'Give the event a name');
    store('events').push(x); save(); res.json(x);
  });
  app.put('/api/events/:id', auth('info.manage'), (req, res) => {
    const x = store('events').find(y => y.id === req.params.id && recordHere(req.hotel, y.hotelId));
    if (!x) return bad(res, 'Not found', 404);
    const n = eventIn(req.body || {});
    if (!n.title) return bad(res, 'Give the event a name');
    Object.assign(x, n, { updatedAt: now(), updatedByName: req.user.name }); save(); res.json(x);
  });
  app.delete('/api/events/:id', auth('info.manage'), (req, res) => {
    db().events = store('events').filter(y => !(y.id === req.params.id && recordHere(req.hotel, y.hotelId))); save(); res.json({ ok: true });
  });
  /** "Where to find everything": rooms, seminar rooms, directions – one text per hotel */
  app.put('/api/venue-guide', auth('info.manage'), (req, res) => {
    const hotelId = homeOf(req), list = store('venueGuides');
    let g = list.find(x => x.hotelId === hotelId);
    if (!g) list.push(g = { hotelId });
    Object.assign(g, { body: str(req.body?.body, 50000), files: files(req.body?.files), updatedAt: now(), updatedByName: req.user.name });
    save(); res.json(g);
  });

  /* ---------------- shift takeover ---------------- */
  /** The previous shift's newest signed checklist in my department (last 16 hours, by someone else, not yet confirmed by me). */
  const pendingTakeover = (u, hotel) => {
    if (!u.department) return null;
    const subs = (db().submissions || []).filter(s => recordHere(hotel, s.hotelId) && s.department === u.department && Date.now() - new Date(s.createdAt) < 16 * HOUR);
    const last = subs.sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
    if (!last || last.userId === u.id || (last.takeovers || []).some(t => t.userId === u.id)) return null;
    return last;
  };
  app.get('/api/takeover', auth('checklists.use', 'handover.use'), (req, res) => {
    const s = pendingTakeover(req.user, req.hotel);
    res.json(s ? { id: s.id, title: s.title, date: s.date, shift: s.shift, department: s.department, userName: s.userName, signedName: s.signedName, createdAt: s.createdAt,
      notes: s.notes, mode: s.mode, sections: s.sections, takeovers: (s.takeovers || []).map(t => ({ name: t.name, at: t.at })) } : null);
  });
  app.post('/api/takeover/:id', auth('checklists.use', 'handover.use'), (req, res) => {
    const s = pendingTakeover(req.user, req.hotel);
    if (!s || s.id !== req.params.id) return bad(res, 'This checklist was already confirmed or is no longer open', 404);
    const b = req.body || {};
    if (!b.confirmed) return bad(res, 'Tick that you have read and checked everything');
    if (!str(b.signedName, 120).trim()) return bad(res, 'Type your name');
    if (!/^data:image\/png;base64,/.test(b.signature || '') || b.signature.length > 400000) return bad(res, 'Please sign');
    (s.takeovers = s.takeovers || []).push({ userId: req.user.id, name: req.user.name, signedName: str(b.signedName, 120), signature: b.signature, note: str(b.note, 2000), at: now() });
    save(); res.json({ ok: true });
  });

  return { pendingTakeover };
};
