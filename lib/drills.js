// Guided Shiji practice.
// 1) The practice screen (simulated Shiji dashboard, tasks t1–t9): results with mistakes and hints used.
// 2) Exercises for the hotel's real Shiji test system: one step at a time, hints, and a check question
//    that the server marks, so the right answer is never sent to the person before they answer.
// Trainers (people.view) see who has done what; editors write and change the exercises.
const starter = require('./templates/drills');
const simStars = (mistakes, hints) => mistakes + hints === 0 ? 3 : mistakes + hints <= 2 ? 2 : 1;
const drillStars = (right, stuck) => !right ? 0 : stuck === 0 ? 3 : stuck <= 2 ? 2 : 1;
const SIM_TASKS = ['t1', 't2', 't3', 't4'];

module.exports = function drills(app, h) {
  const { db, save, id, now, auth, bad, str, tx, hasText, can, userHere } = h;
  const EDIT = ['content.edit', 'content.central'];
  const VIEW = ['practice.use', ...EDIT];
  const list = () => {
    const d = db();
    if (!Array.isArray(d.drills)) { d.drills = starter().map(x => ({ id: id('dr'), ...x, starter: true, updatedAt: now(), updatedByName: '' })); save(); }
    return d.drills;
  };
  const arr = k => { if (!Array.isArray(db()[k])) db()[k] = []; return db()[k]; };
  const keepLast = (k, match, n = 20) => { const mine = arr(k).filter(match); if (mine.length > n) { const drop = new Set(mine.slice(0, mine.length - n).map(x => x.id)); db()[k] = arr(k).filter(x => !drop.has(x.id)); } };
  const count = v => Math.min(99, Math.max(0, Math.floor(Number(v) || 0)));

  const mine = (dr, uid) => arr('drillRuns').filter(r => r.drillId === dr.id && r.userId === uid);
  const summary = (dr, u) => {
    const m = mine(dr, u.id);
    return { id: dr.id, key: dr.key, title: dr.title, goal: dr.goal, level: dr.level, mins: dr.mins, steps: dr.steps.length,
      done: m.some(r => r.right), stars: m.length ? Math.max(...m.map(r => r.stars)) : null, tries: m.length };
  };
  /** what a learner may see: no right answer, no explanation until they answered */
  const forLearner = (dr, u) => ({ ...summary(dr, u), steps: dr.steps, check: { q: dr.check.q, options: dr.check.options } });

  /* ---------- the practice screen (simulator) ---------- */
  app.post('/api/practice/:task', auth('practice.use'), (req, res) => {
    if (!/^t[1-9]$/.test(req.params.task)) return bad(res, 'Unknown task');
    const b = req.body || {}, mistakes = count(b.mistakes), hints = count(b.hints);
    req.user.practice = { ...(req.user.practice || {}), [req.params.task]: now() };
    const run = { id: id('pr'), task: req.params.task, userId: req.user.id, mistakes, hints, guided: b.guided !== false, secs: Math.min(36000, Math.max(0, Math.floor(Number(b.secs) || 0))), stars: simStars(mistakes, hints), at: now() };
    arr('practiceRuns').push(run);
    keepLast('practiceRuns', x => x.task === run.task && x.userId === run.userId);
    save();
    const best = Math.max(...arr('practiceRuns').filter(x => x.task === run.task && x.userId === run.userId).map(x => x.stars));
    // the old answer shape (task → date) stays, so older screens keep working
    res.json({ ...req.user.practice, _result: { stars: run.stars, best, mistakes, hints } });
  });
  app.get('/api/practice/mine', auth('practice.use'), (req, res) => {
    const out = {};
    for (const r of arr('practiceRuns').filter(x => x.userId === req.user.id)) {
      const o = out[r.task] = out[r.task] || { best: 0, tries: 0, alone: false };
      o.best = Math.max(o.best, r.stars); o.tries++; if (!r.guided && r.mistakes === 0) o.alone = true;
    }
    res.json(out);
  });

  /* ---------- exercises in the real Shiji test system ---------- */
  app.get('/api/drills', auth(...VIEW), (req, res) => res.json({ list: list().map(dr => summary(dr, req.user)), mayEdit: can(req.user, ...EDIT) }));
  app.get('/api/drills/:id', auth(...VIEW), (req, res) => {
    const dr = list().find(x => x.id === req.params.id);
    if (!dr) return bad(res, 'Not found', 404);
    // editors get everything to edit; learners never get the answer up front
    res.json(req.query.edit && can(req.user, ...EDIT) ? { ...dr, mayEdit: true } : { ...forLearner(dr, req.user), mayEdit: can(req.user, ...EDIT) });
  });
  app.post('/api/drills/:id/finish', auth(...VIEW), (req, res) => {
    const dr = list().find(x => x.id === req.params.id);
    if (!dr) return bad(res, 'Not found', 404);
    const a = req.body?.answer;
    if (!Number.isInteger(a) || a < 0 || a >= dr.check.options.length) return bad(res, 'Please choose an answer');
    const stuck = Math.min(dr.steps.length, count(req.body.stuck)), right = a === dr.check.right;
    const run = { id: id('dx'), drillId: dr.id, userId: req.user.id, right, stuck, answer: a, stars: drillStars(right, stuck), at: now() };
    arr('drillRuns').push(run);
    keepLast('drillRuns', x => x.drillId === dr.id && x.userId === req.user.id);
    save();
    res.json({ right, right_answer: dr.check.right, explain: dr.check.explain, stars: run.stars, best: Math.max(...mine(dr, req.user.id).map(r => r.stars)) });
  });

  /** Trainers: who has done which simulator task and which exercise, for people of this hotel. */
  app.get('/api/practice/team', auth('people.view'), (req, res) => {
    const people = db().users.filter(u => u.active !== false && u.username !== '__system' && userHere(req.hotel, u) && can(u, 'practice.use'));
    const drs = list();
    const rows = people.map(u => {
      const sim = {};
      for (const t of SIM_TASKS) {
        const rs = arr('practiceRuns').filter(r => r.userId === u.id && r.task === t);
        sim[t] = rs.length ? Math.max(...rs.map(r => r.stars)) : (u.practice || {})[t] ? 1 : 0;
      }
      const ex = {};
      for (const dr of drs) { const rs = mine(dr, u.id); ex[dr.id] = rs.length ? Math.max(...rs.map(r => r.stars)) : null; }
      const done = Object.values(sim).filter(Boolean).length + Object.values(ex).filter(v => v > 0).length;
      return { id: u.id, name: u.name, department: u.department || '', sim, drills: ex, done };
    }).sort((a, b) => a.done - b.done || a.name.localeCompare(b.name));
    res.json({ sim: SIM_TASKS, drills: drs.map(d => ({ id: d.id, title: d.title })), rows });
  });

  /* ---------- editors ---------- */
  const bi = (v, max) => tx(v, max);
  const has = hasText;
  function input(b) {
    const c = b.check || {};
    const options = (Array.isArray(c.options) ? c.options : []).slice(0, 5).map(o => bi(o, 300)).filter(has);
    return {
      title: tx(b.title, 160), goal: tx(b.goal, 1000),
      level: [1, 2, 3].includes(b.level) ? b.level : 1, mins: Math.min(60, Math.max(1, Number(b.mins) || 5)),
      steps: (Array.isArray(b.steps) ? b.steps : []).slice(0, 15).map(s => ({ do: bi(s?.do, 600), hint: bi(s?.hint, 600), see: bi(s?.see, 600) })).filter(s => has(s.do)),
      check: { q: bi(c.q, 400), options, right: Number.isInteger(c.right) ? c.right : -1, explain: bi(c.explain, 800) },
    };
  }
  function problem(x) {
    if (!hasText(x.title)) return 'Please give the exercise a title';
    if (!x.steps.length) return 'Please add at least one step';
    if (!has(x.check.q)) return 'Please write the check question';
    if (x.check.options.length < 2) return 'The check question needs at least two answers';
    if (x.check.right < 0 || x.check.right >= x.check.options.length) return 'Please mark the right answer';
    return '';
  }
  app.post('/api/drills', auth(...EDIT), (req, res) => {
    const x = input(req.body || {}), p = problem(x);
    if (p) return bad(res, p);
    const dr = { id: id('dr'), ...x, updatedAt: now(), updatedByName: req.user.name };
    list().push(dr); save(); res.json(dr);
  });
  app.put('/api/drills/:id', auth(...EDIT), (req, res) => {
    const dr = list().find(x => x.id === req.params.id);
    if (!dr) return bad(res, 'Not found', 404);
    const x = input(req.body || {}), p = problem(x);
    if (p) return bad(res, p);
    Object.assign(dr, x, { starter: false, updatedAt: now(), updatedByName: req.user.name }); save(); res.json(dr);
  });
  app.delete('/api/drills/:id', auth(...EDIT), (req, res) => {
    db().drills = list().filter(x => x.id !== req.params.id);
    db().drillRuns = arr('drillRuns').filter(r => r.drillId !== req.params.id);
    save(); res.json({ ok: true });
  });
  /** Add starter exercises that are missing (by key) and refresh starter exercises nobody has edited. */
  app.post('/api/drills/starter', auth(...EDIT), (req, res) => {
    const byKey = new Map(list().filter(x => x.key).map(x => [x.key, x]));
    const untouched = dr => dr.starter === true || (dr.starter === undefined && !dr.updatedByName);
    const pick = x => ({ title: x.title, goal: x.goal, level: x.level, mins: x.mins, steps: x.steps, check: x.check });
    let added = 0, updated = 0;
    for (const x of starter()) {
      const dr = byKey.get(x.key);
      if (!dr) { list().push({ id: id('dr'), ...x, starter: true, updatedAt: now(), updatedByName: req.user.name }); added++; continue; }
      if (!untouched(dr) || JSON.stringify(pick(dr)) === JSON.stringify(pick(x))) continue;
      Object.assign(dr, pick(x), { updatedAt: now() }); updated++;
    }
    save(); res.json({ added, updated });
  });
};
module.exports.simStars = simStars;
