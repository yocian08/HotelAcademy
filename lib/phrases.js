// "What do I say?" – phrase cards for real situations, German and English side by side.
// Everyone who can read the wiki sees them; editors change them. People mark cards as "I can say this".
const starter = require('./templates/phrases');
const { fillHotel } = require('./brand');
const CAT_KEYS = starter.CATS.map(c => c[0]);

module.exports = function phrases(app, h) {
  const { db, save, id, now, auth, bad, str, tx, hasText } = h;
  const EDIT = ['content.edit', 'content.central'];
  const list = () => {
    const d = db();
    if (!Array.isArray(d.phrases)) { d.phrases = fillHotel(starter(), d.settings?.hotelName).map(x => ({ id: id('ph'), ...x, updatedAt: now(), updatedByName: '' })); save(); }
    return d.phrases;
  };
  const done = () => { if (!Array.isArray(db().phraseDone)) db().phraseDone = []; return db().phraseDone; };
  const out = (p, u) => ({ ...p, practised: done().some(x => x.phraseId === p.id && x.userId === u.id) });
  /** a line of wording: German and English, either may be empty but not both */
  const lines = (v, max) => (Array.isArray(v) ? v : []).map(l => ({ de: str(l?.de, 500).trim(), en: str(l?.en, 500).trim() })).filter(l => l.de || l.en).slice(0, max);
  const input = b => ({
    title: tx(b.title, 160), when: tx(b.when, 600), tip: tx(b.tip, 800),
    category: CAT_KEYS.includes(b.category) ? b.category : CAT_KEYS[0],
    say: lines(b.say, 8), avoid: lines(b.avoid, 6),
  });
  const check = (x, res) => {
    if (!hasText(x.title)) return bad(res, 'Please give the situation a title'), false;
    if (!x.say.length) return bad(res, 'Please add at least one sentence to say'), false;
    return true;
  };

  app.get('/api/phrases', auth('wiki.view', ...EDIT), (req, res) => {
    res.json({ cats: starter.CATS.map(([key, label]) => ({ key, label })), cards: list().map(p => out(p, req.user)) });
  });
  app.post('/api/phrases', auth(...EDIT), (req, res) => {
    const x = input(req.body || {});
    if (!check(x, res)) return;
    const p = { id: id('ph'), ...x, updatedAt: now(), updatedByName: req.user.name };
    list().push(p); save(); res.json(out(p, req.user));
  });
  app.put('/api/phrases/:id', auth(...EDIT), (req, res) => {
    const p = list().find(x => x.id === req.params.id);
    if (!p) return bad(res, 'Not found', 404);
    const x = input(req.body || {});
    if (!check(x, res)) return;
    Object.assign(p, x, { updatedAt: now(), updatedByName: req.user.name }); save(); res.json(out(p, req.user));
  });
  app.delete('/api/phrases/:id', auth(...EDIT), (req, res) => {
    db().phrases = list().filter(x => x.id !== req.params.id);
    db().phraseDone = done().filter(x => x.phraseId !== req.params.id);
    save(); res.json({ ok: true });
  });
  app.post('/api/phrases/starter', auth(...EDIT), (req, res) => {
    const have = new Set(list().map(p => p.key).filter(Boolean));
    const add = fillHotel(starter(), db().settings?.hotelName).filter(x => !have.has(x.key)).map(x => ({ id: id('ph'), ...x, updatedAt: now(), updatedByName: req.user.name }));
    list().push(...add); save(); res.json({ added: add.length });
  });
  /** "I can say this" – the person's own practice mark */
  app.post('/api/phrases/:id/practised', auth('wiki.view', ...EDIT), (req, res) => {
    const p = list().find(x => x.id === req.params.id);
    if (!p) return bad(res, 'Not found', 404);
    if (typeof req.body?.on !== 'boolean') return bad(res, 'Please say on or off');
    db().phraseDone = done().filter(x => !(x.phraseId === p.id && x.userId === req.user.id));
    if (req.body.on) db().phraseDone.push({ phraseId: p.id, userId: req.user.id, at: now() });
    save(); res.json({ ok: true, practised: req.body.on });
  });
};
