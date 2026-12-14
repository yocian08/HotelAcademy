// Shiji practice in the hotel's real Shiji test system: one step at a time, hints, and a check question
// that the server marks, so the right answer is never sent to the person before they answer.
// At the end the person gives the number of what they worked on (confirmation number, account number or
// room number), so a trainer can open it in the test system and check that everything is right.
// Trainers (people.view) see who has done what and mark each result as correct or not; editors write the exercises.
// (The older simulated practice screen is gone; its results are kept for the record but no longer shown.)
const starter = require('./templates/drills');
const drillStars = (right, stuck) => !right ? 0 : stuck === 0 ? 3 : stuck <= 2 ? 2 : 1;
// what number an exercise asks for at the end
const REFS = ['confirmation', 'account', 'room', 'none'];
const refOf = dr => (REFS.includes(dr.ref) ? dr.ref : (starter.REF[dr.key] || 'confirmation'));
const REF_RE = /^[A-Za-z0-9][A-Za-z0-9 ./-]{0,39}$/;
/** the latest run of a person for each exercise, for the record and the team view */
const latestRuns = (d, uid) => {
  const out = {};
  for (const r of (d.drillRuns || []).filter(x => x.userId === uid)) if (!out[r.drillId] || r.at > out[r.drillId].at) out[r.drillId] = r;
  return out;
};
const runOut = r => r && { id: r.id, at: r.at, right: r.right, stars: r.stars, ref: r.ref || '', review: r.review ? { status: r.review.status, note: r.review.note || '', byName: r.review.byName || '', at: r.review.at } : null };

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
      done: m.some(r => r.right), stars: m.length ? Math.max(...m.map(r => r.stars)) : null, tries: m.length, ref: refOf(dr),
      last: runOut(m.slice().sort((a, b) => (a.at < b.at ? 1 : -1))[0]) };
  };
  /** what a learner may see: no right answer, no explanation until they answered */
  const forLearner = (dr, u) => ({ ...summary(dr, u), steps: dr.steps, check: { q: dr.check.q, options: dr.check.options } });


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
    const kind = refOf(dr), ref = str(req.body.ref, 40).trim();
    if (kind !== 'none' && !REF_RE.test(ref)) return bad(res, kind === 'account' ? 'Please enter the account number' : kind === 'room' ? 'Please enter the room number' : 'Please enter the confirmation number');
    const stuck = Math.min(dr.steps.length, count(req.body.stuck)), right = a === dr.check.right;
    const run = { id: id('dx'), drillId: dr.id, userId: req.user.id, right, stuck, answer: a, stars: drillStars(right, stuck), ref: kind === 'none' ? '' : ref, refKind: kind, at: now() };
    arr('drillRuns').push(run);
    keepLast('drillRuns', x => x.drillId === dr.id && x.userId === req.user.id);
    save();
    res.json({ right, right_answer: dr.check.right, explain: dr.check.explain, stars: run.stars, best: Math.max(...mine(dr, req.user.id).map(r => r.stars)) });
  });

  /** Trainers: who has done which exercise, with the number to check in the test system, for people of this hotel. */
  app.get('/api/practice/team', auth('people.view'), (req, res) => {
    const people = db().users.filter(u => u.active !== false && u.username !== '__system' && userHere(req.hotel, u) && can(u, 'practice.use'));
    const drs = list();
    const rows = people.map(u => {
      const last = latestRuns(db(), u.id), ex = {};
      for (const dr of drs) { const rs = mine(dr, u.id); ex[dr.id] = { best: rs.length ? Math.max(...rs.map(r => r.stars)) : null, last: runOut(last[dr.id]) }; }
      const done = Object.values(ex).filter(v => v.best > 0).length;
      const toCheck = Object.values(ex).filter(v => v.last && v.last.ref && !v.last.review).length;
      return { id: u.id, name: u.name, department: u.department || '', drills: ex, done, toCheck };
    }).sort((a, b) => b.toCheck - a.toCheck || a.done - b.done || a.name.localeCompare(b.name));
    res.json({ drills: drs.map(d => ({ id: d.id, title: d.title, ref: refOf(d) })), rows });
  });
  /** Trainers: after opening the number in the test system, mark the result as correct or not (with a note). */
  app.post('/api/drills/runs/:rid/review', auth('people.view'), (req, res) => {
    const run = arr('drillRuns').find(r => r.id === req.params.rid);
    const who = run && db().users.find(u => u.id === run.userId);
    if (!run || !who || !userHere(req.hotel, who)) return bad(res, 'Not found', 404);
    if (who.id === req.user.id) return bad(res, 'You cannot check your own exercise');
    const status = req.body?.status;
    if (!['ok', 'fix'].includes(status)) return bad(res, 'Please choose correct or not correct');
    const note = str(req.body.note, 500).trim();
    if (status === 'fix' && !note) return bad(res, 'Please write what needs to be fixed');
    run.review = { status, note, by: req.user.id, byName: req.user.name, at: now() };
    save(); res.json(runOut(run));
  });

  /* ---------- editors ---------- */
  const bi = (v, max) => tx(v, max);
  const has = hasText;
  function input(b) {
    const c = b.check || {};
    const options = (Array.isArray(c.options) ? c.options : []).slice(0, 5).map(o => bi(o, 300)).filter(has);
    return {
      title: tx(b.title, 160), goal: tx(b.goal, 1000), ref: REFS.includes(b.ref) ? b.ref : 'confirmation',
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
    const pick = x => ({ title: x.title, goal: x.goal, level: x.level, mins: x.mins, steps: x.steps, check: x.check, ref: refOf(x) });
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
module.exports.latestRuns = latestRuns;
module.exports.runOut = runOut;
module.exports.refOf = refOf;
