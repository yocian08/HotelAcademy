// "Ask a question": new starters (and everyone else) ask their buddy or the trainers, in their own words.
// The buddy is the contact person set under People → First day. Questions to a buddy are seen only by the two of
// them; questions to the trainers by everyone with people.view in that hotel. Replies show in the bell.
// A good answer can be copied into the first-shift cheat sheet with one tap.
module.exports = function asks(app, h) {
  const { db, save, id, now, auth, bad, str, can, homeOf, recordHere, userHere, extraNotes, sheet } = h;
  const store = () => { if (!Array.isArray(db().asks)) db().asks = []; return db().asks; };
  const user = uid => db().users.find(u => u.id === uid);
  const buddyOf = u => { const b = u.firstDay?.contactId && user(u.firstDay.contactId); return b && b.active !== false && b.id !== u.id ? b : null; };
  const trainer = u => can(u, 'people.view');
  /** may this person read (and answer) the question? */
  const mayRead = (u, a, hotel) => a.userId === u.id || (a.to === 'buddy' ? a.toUserId === u.id : trainer(u) && recordHere(hotel, a.hotelId));
  const last = a => a.msgs[a.msgs.length - 1];
  /** waiting = the last word is the asker's and it is not solved */
  const waiting = a => !a.solved && last(a).userId === a.userId;
  const out = (a, u) => ({
    id: a.id, to: a.to, toName: a.to === 'buddy' ? user(a.toUserId)?.name || '' : '', solved: !!a.solved, createdAt: a.createdAt, mine: a.userId === u.id,
    askerName: user(a.userId)?.name || 'Former staff', askerDept: user(a.userId)?.department || '',
    msgs: a.msgs.map(m => ({ name: user(m.userId)?.name || 'Former staff', fromAsker: m.userId === a.userId, me: m.userId === u.id, text: m.text, at: m.at })),
    waiting: waiting(a), unseen: a.userId === u.id ? a.msgs.filter(m => m.userId !== a.userId).length - (a.seen || 0) : 0, inSheet: !!a.inSheet,
  });

  app.get('/api/asks', auth(), (req, res) => {
    const u = req.user, all = store().filter(a => mayRead(u, a, req.hotel));
    const sorted = list => list.sort((a, b) => (waiting(b) - waiting(a)) || last(b).at.localeCompare(last(a).at)).map(a => out(a, u));
    const buddy = buddyOf(u);
    const buddyFor = db().users.filter(x => x.active !== false && x.firstDay?.contactId === u.id && x.id !== u.id).map(x => ({ id: x.id, name: x.name, startDate: x.startDate || '' }));
    res.json({
      buddy: buddy ? { id: buddy.id, name: buddy.name, department: buddy.department || '', phone: u.firstDay?.contactPhone || '' } : null,
      buddyFor, trainer: trainer(u), mayAddToSheet: can(u, 'info.manage', 'content.edit', 'content.central'),
      mine: sorted(all.filter(a => a.userId === u.id)), forMe: sorted(all.filter(a => a.userId !== u.id)),
    });
  });
  app.post('/api/asks', auth(), (req, res) => {
    const text = str(req.body?.text, 1000).trim(), to = req.body?.to === 'buddy' ? 'buddy' : 'trainers';
    if (text.length < 3) return bad(res, 'Please write your question');
    const buddy = buddyOf(req.user);
    if (to === 'buddy' && !buddy) return bad(res, 'You do not have a buddy yet – ask the trainers');
    if (store().filter(a => a.userId === req.user.id && waiting(a)).length >= 20) return bad(res, 'You have 20 questions waiting – please wait for answers first');
    const a = { id: id('aq'), hotelId: homeOf(req), userId: req.user.id, to, toUserId: to === 'buddy' ? buddy.id : '', msgs: [{ userId: req.user.id, text, at: now() }], seen: 0, solved: false, createdAt: now() };
    store().push(a); save(); res.json(out(a, req.user));
  });
  const find = (req, res) => {
    const a = store().find(x => x.id === req.params.id);
    if (!a || !mayRead(req.user, a, req.hotel)) { bad(res, 'Not found', 404); return null; }
    return a;
  };
  /** answer (buddy/trainer) or follow-up question (asker) */
  app.post('/api/asks/:id/reply', auth(), (req, res) => {
    const a = find(req, res); if (!a) return;
    const text = str(req.body?.text, 1500).trim();
    if (!text) return bad(res, 'Please write an answer');
    if (a.msgs.length >= 40) return bad(res, 'This conversation is long – please start a new question');
    a.msgs.push({ userId: req.user.id, text, at: now() });
    if (a.userId === req.user.id) a.solved = false;
    save(); res.json(out(a, req.user));
  });
  app.post('/api/asks/:id/solved', auth(), (req, res) => {
    const a = find(req, res); if (!a) return;
    if (a.userId !== req.user.id) return bad(res, 'Only the person who asked can mark it as solved', 403);
    a.solved = req.body?.on !== false; save(); res.json(out(a, req.user));
  });
  /** the asker has seen all replies (clears the bell) */
  app.post('/api/asks/seen', auth(), (req, res) => {
    for (const a of store().filter(x => x.userId === req.user.id)) a.seen = a.msgs.filter(m => m.userId !== a.userId).length;
    save(); res.json({ ok: true });
  });
  app.delete('/api/asks/:id', auth(), (req, res) => {
    const a = find(req, res); if (!a) return;
    if (a.userId !== req.user.id && !trainer(req.user)) return bad(res, 'Not allowed', 403);
    db().asks = store().filter(x => x.id !== a.id); save(); res.json({ ok: true });
  });
  /** editors: put the question and an answer into the first-shift cheat sheet, so the next new starter finds it */
  app.post('/api/asks/:id/to-sheet', auth('info.manage', 'content.edit', 'content.central'), (req, res) => {
    const a = find(req, res); if (!a) return;
    const q = str(req.body?.q, 300).trim() || a.msgs[0].text.slice(0, 300);
    const answer = str(req.body?.a, 1500).trim();
    if (!answer) return bad(res, 'Please write the answer for the cheat sheet');
    sheet.addQuestion(req, req.user, q, answer);
    a.inSheet = true; save(); res.json(out(a, req.user));
  });

  /* reminders in the bell */
  extraNotes.push((u, hotel, T) => {
    const res = [];
    const mine = store().filter(a => a.userId === u.id && a.msgs.filter(m => m.userId !== a.userId).length > (a.seen || 0));
    if (mine.length) res.push({ key: 'ask-ans', kind: 'ask', level: 'info', link: '#/ask', text: T(`Neue Antwort auf ${mine.length === 1 ? 'deine Frage' : mine.length + ' deiner Fragen'}`, `New answer to ${mine.length === 1 ? 'your question' : mine.length + ' of your questions'}`) });
    const open = store().filter(a => a.userId !== u.id && waiting(a) && mayRead(u, a, hotel) && (a.to === 'buddy' || userHere(hotel, user(a.userId) || {})));
    const buddyQ = open.filter(a => a.to === 'buddy'), trainerQ = open.filter(a => a.to !== 'buddy');
    if (buddyQ.length) res.push({ key: 'ask-buddy', kind: 'ask', level: 'warn', link: '#/ask', text: T(`${buddyQ.length} Frage${buddyQ.length === 1 ? '' : 'n'} an dich als Buddy`, `${buddyQ.length} question${buddyQ.length === 1 ? '' : 's'} for you as buddy`) });
    if (trainerQ.length) res.push({ key: 'ask-trainer', kind: 'ask', level: 'info', link: '#/ask', text: T(`${trainerQ.length} offene Frage${trainerQ.length === 1 ? '' : 'n'} an die Trainer`, `${trainerQ.length} open question${trainerQ.length === 1 ? '' : 's'} for the trainers`) });
    return res;
  });
};
