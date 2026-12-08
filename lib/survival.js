// First-shift cheat sheet ("Erste Schicht"): golden rules, who to call for what, quick answers to guest questions.
// One sheet per hotel when several hotels share the platform; otherwise one shared sheet. Until a hotel saves
// its own, everyone sees the starter sheet, with [gaps] the hotel still has to fill in.
const starter = require('./templates/survival');

module.exports = function survival(app, h) {
  const { db, save, now, auth, bad, str, tx, hasText, can } = h;
  const EDIT = ['info.manage', 'content.edit', 'content.central'];
  const store = () => { if (!Array.isArray(db().survival)) db().survival = []; return db().survival; };
  const multi = () => (db().settings?.hotels || []).length > 1;
  /** which sheet this request edits: the hotel's own when several hotels, else the shared one ('') */
  const keyOf = req => multi() && req.hotel && req.hotel !== '*' ? req.hotel : '';
  const sheetFor = req => {
    const own = store().find(s => s.hotelId === keyOf(req)), shared = store().find(s => s.hotelId === '');
    return own || shared || null;
  };

  const clean = b => ({
    rules: (Array.isArray(b.rules) ? b.rules : []).slice(0, 20).map(r => ({ title: tx(r?.title, 200), text: tx(r?.text, 1000) })).filter(r => hasText(r.title)),
    calls: (Array.isArray(b.calls) ? b.calls : []).slice(0, 40).map(c => ({ problem: tx(c?.problem, 200), who: tx(c?.who, 200), phone: str(c?.phone, 40).trim() })).filter(c => hasText(c.problem) && (hasText(c.who) || c.phone)),
    questions: (Array.isArray(b.questions) ? b.questions : []).slice(0, 60).map(q => ({ q: tx(q?.q, 300), a: tx(q?.a, 1500) })).filter(q => hasText(q.q) && hasText(q.a)),
  });

  app.get('/api/survival', auth(), (req, res) => {
    const s = sheetFor(req);
    const sheet = s ? { rules: s.rules, calls: s.calls, questions: s.questions } : starter();
    res.json({ ...sheet, isStarter: !s, updatedAt: s?.updatedAt || '', updatedByName: s?.updatedByName || '',
      mayEdit: can(req.user, ...EDIT), read: req.user.survivalRead || '' });
  });
  app.put('/api/survival', auth(...EDIT), (req, res) => {
    const x = clean(req.body || {});
    if (!x.rules.length && !x.calls.length && !x.questions.length) return bad(res, 'The cheat sheet cannot be empty');
    const key = keyOf(req);
    let s = store().find(y => y.hotelId === key);
    if (!s) store().push(s = { hotelId: key });
    Object.assign(s, x, { updatedAt: now(), updatedByName: req.user.name });
    save(); res.json({ ...x, isStarter: false, updatedAt: s.updatedAt, updatedByName: s.updatedByName, mayEdit: true });
  });
  /** go back to the starter sheet (or, for one hotel of several, to the shared sheet) */
  app.delete('/api/survival', auth(...EDIT), (req, res) => {
    db().survival = store().filter(y => y.hotelId !== keyOf(req)); save(); res.json({ ok: true });
  });
  /** the person's own "I have read it" – hides the reminder on Today */
  app.post('/api/survival/read', auth(), (req, res) => {
    req.user.survivalRead = req.body?.on === false ? '' : now(); save(); res.json({ read: req.user.survivalRead });
  });

  /** used by "Ask a question": add a question and its answer to this hotel's sheet (starting from what people see now) */
  return {
    addQuestion(req, u, q, a) {
      const key = keyOf(req);
      let s = store().find(y => y.hotelId === key);
      if (!s) { const base = JSON.parse(JSON.stringify(sheetFor(req) || starter())); store().push(s = { hotelId: key, rules: base.rules, calls: base.calls, questions: base.questions }); }
      s.questions.push({ q: tx(q, 300), a: tx(a, 1500) });
      s.updatedAt = now(); s.updatedByName = u.name;
    },
  };
};
