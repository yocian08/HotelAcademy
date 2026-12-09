// Word list (Hotel-ABC): hotel, front office and Shiji words explained in plain language, in German and English.
// Everyone who can read the wiki sees it; editors add, change and remove words. People can "keep" words they want to learn.
const starter = require('./templates/glossary');
const CAT_KEYS = starter.CATS.map(c => c[0]);

// A starter word nobody has changed: seeded at set-up (no editor name) or added from the starter list.
const untouched = g => g.starter === true || (g.starter === undefined && !g.updatedByName);
const pick = x => ({ category: x.category, term: x.term, aliases: x.aliases, meaning: x.meaning, example: x.example, inline: x.inline });
module.exports = function glossary(app, h) {
  const { db, save, id, now, auth, bad, str, tx, hasText } = h;
  const EDIT = ['content.edit', 'content.central'];
  /** The list; a store that never had one gets the starter words once. */
  const list = () => {
    const d = db();
    if (!Array.isArray(d.glossary)) { d.glossary = starter().map(x => ({ id: id('g'), ...x, starter: true, updatedAt: now(), updatedByName: '' })); save(); }
    return d.glossary;
  };
  const stars = () => { if (!Array.isArray(db().glossaryStars)) db().glossaryStars = []; return db().glossaryStars; };
  const out = (g, u) => ({ ...g, starred: stars().some(s => s.termId === g.id && s.userId === u.id) });
  const input = b => ({
    term: tx(b.term, 120), meaning: tx(b.meaning, 2000), example: tx(b.example, 1000),
    category: CAT_KEYS.includes(b.category) ? b.category : 'front',
    inline: b.inline !== false,
    aliases: (Array.isArray(b.aliases) ? b.aliases : []).map(a => str(a, 60).trim()).filter(Boolean).slice(0, 12),
  });
  const check = (x, res) => {
    if (!hasText(x.term)) return bad(res, 'Please enter the word'), false;
    if (!hasText(x.meaning)) return bad(res, 'Please explain what it means'), false;
    return true;
  };

  app.get('/api/glossary', auth('wiki.view', ...EDIT), (req, res) => {
    res.json({ cats: starter.CATS.map(([key, label]) => ({ key, label })), terms: list().map(g => out(g, req.user)) });
  });
  app.post('/api/glossary', auth(...EDIT), (req, res) => {
    const x = input(req.body || {});
    if (!check(x, res)) return;
    const g = { id: id('g'), ...x, updatedAt: now(), updatedByName: req.user.name };
    list().push(g); save(); res.json(out(g, req.user));
  });
  app.put('/api/glossary/:id', auth(...EDIT), (req, res) => {
    const g = list().find(x => x.id === req.params.id);
    if (!g) return bad(res, 'Not found', 404);
    const x = input(req.body || {});
    if (!check(x, res)) return;
    Object.assign(g, x, { starter: false, updatedAt: now(), updatedByName: req.user.name }); save(); res.json(out(g, req.user));
  });
  app.delete('/api/glossary/:id', auth(...EDIT), (req, res) => {
    db().glossary = list().filter(x => x.id !== req.params.id);
    db().glossaryStars = stars().filter(s => s.termId !== req.params.id);
    save(); res.json({ ok: true });
  });
  /** Put back starter words that are missing (by key) and refresh starter words nobody has edited; edited ones stay. */
  app.post('/api/glossary/starter', auth(...EDIT), (req, res) => {
    const byKey = new Map(list().filter(g => g.key).map(g => [g.key, g]));
    let added = 0, updated = 0;
    for (const x of starter()) {
      const g = byKey.get(x.key);
      if (!g) { list().push({ id: id('g'), ...x, starter: true, updatedAt: now(), updatedByName: req.user.name }); added++; continue; }
      if (!untouched(g) || JSON.stringify(pick(g)) === JSON.stringify(pick(x))) continue;
      Object.assign(g, pick(x), { updatedAt: now() }); updated++;
    }
    save(); res.json({ added, updated });
  });
  /** Keep a word in "My words" (or remove it). */
  app.post('/api/glossary/:id/star', auth('wiki.view', ...EDIT), (req, res) => {
    const g = list().find(x => x.id === req.params.id);
    if (!g) return bad(res, 'Not found', 404);
    if (typeof req.body?.on !== 'boolean') return bad(res, 'Please say on or off');
    db().glossaryStars = stars().filter(s => !(s.termId === g.id && s.userId === req.user.id));
    if (req.body.on) db().glossaryStars.push({ termId: g.id, userId: req.user.id, at: now() });
    save(); res.json({ ok: true, starred: req.body.on });
  });
};
