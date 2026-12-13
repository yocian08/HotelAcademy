// Daily 2 minutes: three short questions a day, with a streak on Today.
// The questions come from what the hotel already has: the exam questions of the courses a person may see
// (single answer and true/false) and the Hotel ABC words ("What does … mean?").
// Spaced repetition (Leitner boxes): a right answer comes back later and later (2, 4, 8, 16, 32 days),
// a wrong one comes back tomorrow. The server marks the answer; the right option is only sent after answering.
const glossaryStarter = require('./templates/glossary');
const DAY = 864e5;
const PER_DAY = 3, MAX_EXTRA = 9;
const NEXT = [1, 2, 4, 8, 16, 32]; // days until the next time, by box (0 = wrong / new)
/** today's date in the hotels' time zone (a streak follows the local day, not UTC) */
const dayOf = (ms = Date.now()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Vienna', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ms));
const addDays = (day, n) => new Date(Date.parse(day + 'T12:00:00Z') + n * DAY).toISOString().slice(0, 10);
const P = (v, l) => (v && typeof v === 'object' ? (v[l] ?? v.de ?? v.en ?? '') : (v ?? ''));
const both = f => ({ de: f('de'), en: f('en') });
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** first sentence of a meaning, short enough for an answer button */
const short = s => { s = String(s || '').replace(/\s+/g, ' ').trim(); const m = s.match(/^.{20,160}?[.!?](\s|$)/); return (m ? m[0] : s.length > 160 ? s.slice(0, 157).replace(/\s+\S*$/, '') + ' …' : s).trim(); };

module.exports = function quiz(app, h) {
  const { db, save, id, now, auth, bad, can } = h;
  const cards = () => { if (!Array.isArray(db().quizCards)) db().quizCards = []; return db().quizCards; };
  /** the Hotel ABC words (a store that never opened the word list gets the starter words, as lib/glossary.js does) */
  const terms = () => { const d = db(); if (!Array.isArray(d.glossary)) { d.glossary = glossaryStarter().map(x => ({ id: id('g'), ...x, updatedAt: now(), updatedByName: '' })); save(); } return d.glossary; };

  /** every question this person can get, by key */
  function pool(u) {
    const out = new Map();
    if (can(u, 'training.view')) for (const c of db().courses) {
      // exam courses keep their questions out of the daily questions
      if (!c.published || c.noDaily || ((c.departments || []).length && !c.departments.includes(u.department))) continue;
      for (const q of c.exam?.questions || []) if ((q.type === 'single' || q.type === 'truefalse') && (q.answer || []).length === 1 && q.options.length >= 2)
        out.set(`c:${c.id}:${q.id}`, { course: c, q });
    }
    if (can(u, 'wiki.view')) { const all = terms().filter(g => P(g.meaning, 'de') || P(g.meaning, 'en')); if (all.length >= 3) for (const g of all) out.set('g:' + g.id, { term: g, all }); }
    return out;
  }
  /** the question as it is shown (and kept for the day, so it does not change half-way) */
  function build(key, it) {
    if (it.q) {
      const opts = it.q.options.map((o, i) => ({ o, right: it.q.answer[0] === i }));
      if (it.q.type !== 'truefalse') shuffle(opts);
      return { key, kind: 'course', text: it.q.text, options: opts.map(x => x.o), ci: opts.findIndex(x => x.right), explain: it.q.explain || '',
        source: { title: it.course.title, link: '#/learning/' + it.course.id } };
    }
    const g = it.term, same = it.all.filter(x => x !== g && x.category === g.category), other = it.all.filter(x => x !== g && x.category !== g.category);
    const wrong = [...shuffle(same), ...shuffle(other)].filter(x => short(P(x.meaning, 'de')) !== short(P(g.meaning, 'de'))).slice(0, 2);
    const opts = shuffle([g, ...wrong]);
    return { key, kind: 'word', text: both(l => l === 'de' ? `Was bedeutet „${P(g.term, l)}“?` : `What does "${P(g.term, l)}" mean?`),
      options: opts.map(x => both(l => short(P(x.meaning, l)))), ci: opts.indexOf(g), explain: both(l => [P(g.meaning, l), P(g.example, l) && (l === 'de' ? 'Beispiel: ' : 'Example: ') + P(g.example, l)].filter(Boolean).join('\n\n')),
      source: { title: g.term, link: '#/glossary?q=' + encodeURIComponent(P(g.term, 'de')) } };
  }
  /** choose n questions: due ones first (oldest first), then new ones, then the ones coming up soonest */
  function choose(u, n, skip) {
    const today = dayOf(), all = pool(u), mine = cards().filter(c => c.userId === u.id && all.has(c.key) && !skip.has(c.key));
    const known = new Set(cards().filter(c => c.userId === u.id).map(c => c.key));
    const due = mine.filter(c => c.due <= today).sort((a, b) => a.due.localeCompare(b.due) || a.box - b.box);
    const fresh = shuffle([...all.keys()].filter(k => !known.has(k) && !skip.has(k)));
    const later = mine.filter(c => c.due > today).sort((a, b) => a.due.localeCompare(b.due));
    const pick = [...due.slice(0, 2).map(c => c.key), ...fresh, ...due.slice(2).map(c => c.key), ...later.map(c => c.key)];
    return [...new Set(pick)].slice(0, n).map(k => build(k, all.get(k)));
  }
  /** today's set for this person (made on first open of the day) */
  function session(u) {
    const today = dayOf();
    const q = u.quiz || (u.quiz = { streak: 0, best: 0, lastDone: '' });
    if (q.day !== today) { q.day = today; q.items = choose(u, PER_DAY, new Set()).map(x => ({ ...x, pick: null })); q.main = q.items.length; save(); }
    return q;
  }
  const streakNow = q => q.lastDone && q.lastDone >= addDays(dayOf(), -1) ? q.streak : 0;
  /** what the person sees: never the right answer of a question not answered yet */
  const view = (u, q) => {
    const mine = cards().filter(c => c.userId === u.id);
    return { day: q.day, main: q.main, items: q.items.map((x, n) => ({ n, kind: x.kind, text: x.text, options: x.options, source: x.source, extra: n >= q.main,
        ...(x.pick === null ? {} : { pick: x.pick, ok: x.pick === x.ci, correct: x.ci, explain: x.explain }) })),
      doneToday: q.lastDone === q.day, streak: streakNow(q), best: q.best || 0,
      learned: mine.filter(c => c.box >= 3).length, seen: mine.length, mayMore: q.lastDone === q.day && q.items.length < q.main + MAX_EXTRA };
  };

  app.get('/api/quiz', auth(), (req, res) => { const q = session(req.user); res.json(view(req.user, q)); });
  /** small summary for the Today card – does not start a set */
  app.get('/api/quiz/summary', auth(), (req, res) => {
    const q = req.user.quiz || {}, today = dayOf();
    const answered = q.day === today ? (q.items || []).filter(x => x.pick !== null).length : 0;
    res.json({ streak: streakNow(q), best: q.best || 0, doneToday: q.lastDone === today, answered, of: q.day === today ? q.main : PER_DAY, available: pool(req.user).size > 0 });
  });

  app.locals.quizToday = u => ({ doneToday: (u.quiz || {}).lastDone === dayOf(), available: pool(u).size > 0 });

  app.post('/api/quiz/answer', auth(), (req, res) => {
    const q = session(req.user), n = Number(req.body?.n), pick = Number(req.body?.pick);
    const x = Number.isInteger(n) ? q.items[n] : null;
    if (!x) return bad(res, 'Question not found', 404);
    if (x.pick !== null) return bad(res, 'Already answered');
    if (!Number.isInteger(pick) || pick < 0 || pick >= x.options.length) return bad(res, 'Please choose an answer');
    x.pick = pick;
    const ok = pick === x.ci, today = dayOf();
    let c = cards().find(y => y.userId === req.user.id && y.key === x.key);
    if (!c) cards().push(c = { userId: req.user.id, key: x.key, box: 0, due: today, right: 0, wrong: 0, last: '' });
    c.box = ok ? Math.min(NEXT.length - 1, c.box + 1) : 0; c.due = addDays(today, NEXT[c.box]); c.last = new Date().toISOString();
    ok ? c.right++ : c.wrong++;
    // the day's set is finished: streak goes on (or starts again)
    let finished = false;
    if (q.lastDone !== today && q.items.slice(0, q.main).every(y => y.pick !== null)) {
      q.streak = q.lastDone === addDays(today, -1) ? (q.streak || 0) + 1 : 1;
      q.best = Math.max(q.best || 0, q.streak); q.lastDone = today; finished = true;
    }
    save();
    res.json({ ok, correct: x.ci, explain: x.explain, source: x.source, finished, ...view(req.user, q) });
  });
  /** three more after the daily set (practice; does not change the streak) */
  app.post('/api/quiz/more', auth(), (req, res) => {
    const q = session(req.user);
    if (q.lastDone !== q.day) return bad(res, 'Finish today\'s questions first');
    if (q.items.length >= q.main + MAX_EXTRA) return bad(res, 'That is enough for today – see you tomorrow!');
    const add = choose(req.user, PER_DAY, new Set(q.items.map(x => x.key)));
    if (!add.length) return bad(res, 'No more questions right now');
    q.items.push(...add.map(x => ({ ...x, pick: null }))); save();
    res.json(view(req.user, q));
  });
};
module.exports.dayOf = dayOf;
