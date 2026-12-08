// Situation training: choose-your-path stories with feedback on every choice.
// The server walks the chosen path itself to score it, so a score cannot be faked.
// Trainers (people.view) see how the team does; editors write and change stories.
const starter = require('./templates/scenarios');
const CAT_KEYS = starter.CATS.map(c => c[0]);
const stars = s => s >= 85 ? 3 : s >= 60 ? 2 : 1;

module.exports = function scenarios(app, h) {
  const { db, save, id, now, auth, bad, str, tx, hasText, can, userHere } = h;
  const EDIT = ['content.edit', 'content.central'];
  const VIEW = ['training.view', ...EDIT];
  const list = () => {
    const d = db();
    if (!Array.isArray(d.scenarios)) { d.scenarios = starter().map(x => ({ id: id('sc'), ...x, updatedAt: now(), updatedByName: '' })); save(); }
    return d.scenarios;
  };
  const runs = () => { if (!Array.isArray(db().scenarioRuns)) db().scenarioRuns = []; return db().scenarioRuns; };
  const staffHere = req => db().users.filter(u => u.active !== false && u.username !== '__system' && userHere(req.hotel, u));

  /** Walk a path of choice numbers. Returns { score, steps } or null if the path is not a complete story. */
  function walk(sc, path) {
    if (!Array.isArray(path) || path.length > 30) return null;
    let node = sc.nodes[sc.start], got = 0, max = 0;
    const steps = [];
    for (let i = 0; i < path.length; i++) {
      if (!node) return null;
      const k = path[i], ch = Number.isInteger(k) ? node.choices[k] : null;
      if (!ch) return null;
      got += ch.q; max += 2; steps.push({ choice: k, q: ch.q });
      node = ch.next ? sc.nodes[ch.next] : null;
      if (!node && i < path.length - 1) return null;
    }
    if (node || !max) return null; // must end at the end of the story
    return { score: Math.round(got / max * 100), steps };
  }

  const summary = (sc, u) => {
    const mine = runs().filter(r => r.scenarioId === sc.id && r.userId === u.id);
    const o = { id: sc.id, key: sc.key, title: sc.title, intro: sc.intro, category: sc.category, level: sc.level, mins: sc.mins, sop: sc.sop || '',
      steps: Object.keys(sc.nodes).length, best: mine.length ? Math.max(...mine.map(r => r.score)) : null, tries: mine.length };
    if (can(u, 'people.view')) {
      const all = runs().filter(r => r.scenarioId === sc.id);
      const people = new Set(all.map(r => r.userId));
      o.team = { people: people.size, avg: all.length ? Math.round(all.reduce((a, r) => a + r.score, 0) / all.length) : null };
    }
    return o;
  };

  /* ---------- checking a story written by an editor ---------- */
  function input(b) {
    const nodes = {}, src = b.nodes && typeof b.nodes === 'object' && !Array.isArray(b.nodes) ? b.nodes : {};
    for (const [k, n] of Object.entries(src).slice(0, 20)) {
      if (!/^[\w-]{1,20}$/.test(k) || !n || typeof n !== 'object') continue;
      nodes[k] = { text: tx(n.text, 1500), choices: (Array.isArray(n.choices) ? n.choices : []).slice(0, 5).map(c => ({
        text: tx(c?.text, 600), q: [0, 1, 2].includes(c?.q) ? c.q : 0, feedback: tx(c?.feedback, 1000), next: str(c?.next, 20) })) };
    }
    return { title: tx(b.title, 160), intro: tx(b.intro, 2000), sop: str(b.sop, 120).trim(), category: CAT_KEYS.includes(b.category) ? b.category : CAT_KEYS[0],
      level: [1, 2, 3].includes(b.level) ? b.level : 1, mins: Math.min(30, Math.max(1, Number(b.mins) || 3)), start: str(b.start, 20) || 'a', nodes };
  }
  function problem(x) {
    if (!hasText(x.title)) return 'Please give the story a title';
    if (!x.nodes[x.start]) return 'The story needs a first step';
    for (const [k, n] of Object.entries(x.nodes)) {
      if (!hasText(n.text)) return 'Every step needs a text';
      if (n.choices.length < 2) return 'Every step needs at least two choices';
      for (const c of n.choices) {
        if (!hasText(c.text)) return 'Every choice needs a text';
        if (c.next && !x.nodes[c.next]) return 'A choice leads to a step that does not exist';
        if (c.next === k) return 'A choice cannot lead back to its own step';
      }
      if (!n.choices.some(c => c.q === 2)) return 'Every step needs at least one best answer';
    }
    // no loops: every way through the story must come to an end
    const state = {};
    const loop = k => { if (state[k] === 1) return true; if (state[k] === 2) return false; state[k] = 1;
      for (const c of x.nodes[k].choices) if (c.next && loop(c.next)) return true; state[k] = 2; return false; };
    if (loop(x.start)) return 'The story goes round in a circle – every path must end';
    return '';
  }

  app.get('/api/scenarios', auth(...VIEW), (req, res) => {
    res.json({ cats: starter.CATS.map(([key, label]) => ({ key, label })), list: list().map(sc => summary(sc, req.user)) });
  });
  app.get('/api/scenarios/:id', auth(...VIEW), (req, res) => {
    const sc = list().find(x => x.id === req.params.id);
    if (!sc) return bad(res, 'Not found', 404);
    res.json({ ...sc, ...summary(sc, req.user), mayEdit: can(req.user, ...EDIT) });
  });
  app.post('/api/scenarios/:id/run', auth(...VIEW), (req, res) => {
    const sc = list().find(x => x.id === req.params.id);
    if (!sc) return bad(res, 'Not found', 404);
    const r = walk(sc, req.body?.path);
    if (!r) return bad(res, 'This path does not fit the story');
    const run = { id: id('sr'), scenarioId: sc.id, userId: req.user.id, score: r.score, path: req.body.path, at: now() };
    runs().push(run);
    // keep the last 20 tries per person and story
    const mine = runs().filter(x => x.scenarioId === sc.id && x.userId === req.user.id);
    if (mine.length > 20) { const drop = new Set(mine.slice(0, mine.length - 20).map(x => x.id)); db().scenarioRuns = runs().filter(x => !drop.has(x.id)); }
    save(); res.json({ score: r.score, stars: stars(r.score), best: Math.max(...runs().filter(x => x.scenarioId === sc.id && x.userId === req.user.id).map(x => x.score)) });
  });
  /** Trainers: who has done this story and how well (best try per person). */
  app.get('/api/scenarios/:id/results', auth('people.view'), (req, res) => {
    const sc = list().find(x => x.id === req.params.id);
    if (!sc) return bad(res, 'Not found', 404);
    const people = staffHere(req), byUser = new Map(people.map(u => [u.id, u]));
    const rows = [...new Set(runs().filter(r => r.scenarioId === sc.id && byUser.has(r.userId)).map(r => r.userId))].map(uid => {
      const mine = runs().filter(r => r.scenarioId === sc.id && r.userId === uid);
      return { name: byUser.get(uid).name, department: byUser.get(uid).department || '', best: Math.max(...mine.map(r => r.score)), tries: mine.length, last: mine[mine.length - 1].at };
    }).sort((a, b) => a.best - b.best);
    // which choices people pick most often at each step – shows what to coach
    const picks = {};
    for (const r of runs().filter(x => x.scenarioId === sc.id && byUser.has(x.userId))) {
      let node = sc.start;
      for (const k of r.path) { const n = sc.nodes[node]; if (!n || !n.choices[k]) break; picks[node] = picks[node] || {}; picks[node][k] = (picks[node][k] || 0) + 1; node = n.choices[k].next; if (!node) break; }
    }
    res.json({ rows, picks });
  });
  app.post('/api/scenarios', auth(...EDIT), (req, res) => {
    const x = input(req.body || {}), p = problem(x);
    if (p) return bad(res, p);
    const sc = { id: id('sc'), ...x, updatedAt: now(), updatedByName: req.user.name };
    list().push(sc); save(); res.json(sc);
  });
  app.put('/api/scenarios/:id', auth(...EDIT), (req, res) => {
    const sc = list().find(x => x.id === req.params.id);
    if (!sc) return bad(res, 'Not found', 404);
    const x = input(req.body || {}), p = problem(x);
    if (p) return bad(res, p);
    Object.assign(sc, x, { updatedAt: now(), updatedByName: req.user.name });
    // old tries no longer fit a changed story
    db().scenarioRuns = runs().filter(r => { if (r.scenarioId !== sc.id) return true; const w = walk(sc, r.path); if (w) r.score = w.score; return !!w; });
    save(); res.json(sc);
  });
  app.delete('/api/scenarios/:id', auth(...EDIT), (req, res) => {
    db().scenarios = list().filter(x => x.id !== req.params.id);
    db().scenarioRuns = runs().filter(r => r.scenarioId !== req.params.id);
    save(); res.json({ ok: true });
  });
  app.post('/api/scenarios/starter', auth(...EDIT), (req, res) => {
    const have = new Set(list().map(x => x.key).filter(Boolean));
    const add = starter().filter(x => !have.has(x.key)).map(x => ({ id: id('sc'), ...x, updatedAt: now(), updatedByName: req.user.name }));
    list().push(...add); save(); res.json({ added: add.length });
  });
};
module.exports.stars = stars;
