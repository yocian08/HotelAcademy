// "Today" – the page staff open at the start of every shift:
// updates from management, the team's daily Morning/Evening checklist (shared, resets every day)
// and the team board (notes and requests between teams). Plus a manager overview.
const T = (de, en) => ({ de, en });
const SHIFTS = ['morning', 'evening'];

// Starter tasks, matched to the hotel's own department names.
const DEFAULTS = [
  { match: /rezeption|front|reception|empfang/i, morning: [
    T('Übergabe der Nacht lesen, Kasse übernehmen und zählen', 'Read the night handover, take over and count the cash drawer'),
    T('Anreiseliste prüfen: VIPs, Sonderwünsche, Zimmer zuweisen', 'Check arrivals: VIPs, special requests, assign rooms'),
    T('Abreisen vorbereiten: Rechnungen, offene Posten, Late Check-outs', 'Prepare departures: invoices, open items, late check-outs'),
    T('Housekeeping über Prioritätszimmer informieren', 'Tell housekeeping which rooms are priority'),
    T('Lobby und Empfang ordentlich, Prospekte aufgefüllt', 'Lobby and desk tidy, brochures restocked'),
  ], evening: [
    T('Offene Anreisen und No-Shows prüfen', 'Check open arrivals and no-shows'),
    T('Weckrufe und Taxis für morgen notieren', 'Note wake-up calls and taxis for tomorrow'),
    T('Kasse abschließen und abstimmen', 'Close and reconcile the cash drawer'),
    T('Übergabe für den Nachtdienst schreiben', 'Write the handover for the night shift'),
  ] },
  { match: /housekeeping|etage|hauswirtschaft/i, morning: [
    T('Zimmerliste und Prioritäten von der Rezeption holen', 'Get the room list and priorities from the front desk'),
    T('Zimmerwagen auffüllen (Wäsche, Amenities, Chemie)', 'Restock the trolley (linen, amenities, chemicals)'),
    T('Abreisezimmer zuerst, Prioritätszimmer bis 11:00', 'Departure rooms first, priority rooms by 11:00'),
    T('Öffentliche Bereiche und Lift kontrollieren', 'Check public areas and the lift'),
  ], evening: [
    T('Alle Zimmerstatus an die Rezeption gemeldet', 'All room statuses reported to the front desk'),
    T('Fundsachen erfasst und abgegeben', 'Lost property recorded and handed in'),
    T('Wäschekammer aufgeräumt, Schmutzwäsche abgegeben', 'Linen room tidy, dirty linen handed in'),
    T('Mängel an die Technik gemeldet', 'Defects reported to maintenance'),
  ] },
  { match: /gastro|f\s*&\s*b|food|restaurant|service|küche|kitchen/i, morning: [
    T('Kühlschrank-Temperaturen messen und eintragen', 'Measure and record fridge temperatures'),
    T('Frühstücksbuffet aufbauen, Allergenschilder prüfen', 'Set up the breakfast buffet, check allergen labels'),
    T('Kaffeemaschine starten und Probe ziehen', 'Start the coffee machine and test a cup'),
    T('Reservierungen und Allergien des Tages lesen', "Read today's reservations and allergies"),
  ], evening: [
    T('Tische für morgen eingedeckt', 'Tables laid for tomorrow'),
    T('Kaffeemaschine gereinigt und abgezeichnet', 'Coffee machine cleaned and signed off'),
    T('Offene Rechnungen aufs Zimmer gebucht', 'Open bills charged to the rooms'),
    T('Kühlräume geschlossen, Temperaturen eingetragen', 'Cold rooms closed, temperatures recorded'),
  ] },
  { match: /technik|maintenance|haustechnik/i, morning: [
    T('Störungsmeldungen der Nacht prüfen', 'Check overnight fault reports'),
    T('Heizung/Lüftung/Pool-Werte kontrollieren', 'Check heating/ventilation/pool readings'),
  ], evening: [
    T('Offene Aufträge an die Übergabe schreiben', 'Write open jobs into the handover'),
  ] },
];

module.exports = function today(app, h) {
  const { db, save, id, now, auth, bad, str, can, homeOf, recordHere, userHere } = h;
  const store = k => { if (!Array.isArray(db()[k])) db()[k] = []; return db()[k]; };
  const day = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
  const teams = () => (db().settings?.departments || []).filter(Boolean);
  const isMgr = u => can(u, 'info.manage', 'people.manage');
  const teamOf = (req, v) => { const t = str(v, 80); return teams().includes(t) ? t : (teams().includes(req.user.department) ? req.user.department : teams()[0] || ''); };
  const staff = hotel => db().users.filter(u => u.active !== false && u.username !== '__system' && userHere(hotel, u));
  const name = u => u.name;
  const shown = v => (v && typeof v === 'object') ? [v.de, v.en] : [v];

  /** first visit of a hotel: starter tasks for the teams we recognise */
  function seed(hid) {
    const list = store('teamTasks');
    if (list.some(x => x.hotelId === hid) || store('teamTasksSeeded').includes(hid || '-')) return;
    for (const dep of teams()) {
      const d = DEFAULTS.find(x => x.match.test(dep));
      if (!d) continue;
      for (const sh of SHIFTS) d[sh].forEach((text, i) => list.push({ id: id('tt'), hotelId: hid, department: dep, shift: sh, text, order: i }));
    }
    store('teamTasksSeeded').push(hid || '-');
    save();
  }
  const tasksOf = (hotel, dep) => store('teamTasks').filter(x => x.department === dep && recordHere(hotel, x.hotelId)).sort((a, b) => a.order - b.order);
  const ticksOf = (hotel, date) => store('teamTicks').filter(x => x.date === date && recordHere(hotel, x.hotelId));

  function checklist(hotel, dep, date) {
    const ticks = ticksOf(hotel, date);
    const out = {};
    for (const sh of SHIFTS) out[sh] = tasksOf(hotel, dep).filter(x => x.shift === sh).map(x => {
      const tk = ticks.find(y => y.taskId === x.id);
      return { id: x.id, text: x.text, done: tk ? { name: tk.name, at: tk.at } : null };
    });
    return out;
  }
  const postOut = (p, u) => ({ ...p, mine: p.authorId === u.id, mayDelete: p.authorId === u.id || isMgr(u) });
  // Updates (notices) that apply to a team, with who hasn't read them yet for managers
  function updates(req, dep, withUnread) {
    const t = day();
    return store('notices').filter(x => recordHere(req.hotel, x.hotelId) && x.from <= t && t <= x.to && (!(x.departments || []).length || x.departments.includes(dep)))
      .sort((a, b) => (a.level === 'update') - (b.level === 'update') || b.createdAt.localeCompare(a.createdAt))
      .map(x => {
        const mine = x.reads.find(r => r.userId === req.user.id);
        const o = { id: x.id, level: x.level, title: x.title, body: x.body, files: x.files, printRequired: x.printRequired, from: x.from, to: x.to, departments: x.departments || [],
          createdByName: x.createdByName, createdAt: x.createdAt, readByMe: !!mine, readAt: mine?.at || null, printedByMe: !!mine?.printed };
        if (withUnread) {
          const who = staff(req.hotel).filter(u => !(x.departments || []).length || x.departments.includes(u.department));
          o.readCount = who.filter(u => x.reads.some(r => r.userId === u.id)).length;
          o.audience = who.length;
          o.unread = who.filter(u => !x.reads.some(r => r.userId === u.id)).map(name);
        }
        return o;
      });
  }

  /* ---------- staff: the Today page ---------- */
  app.get('/api/today', auth(), (req, res) => {
    const hid = homeOf(req); seed(hid);
    const dep = teamOf(req, req.query.team), date = day();
    const posts = store('boardPosts').filter(p => recordHere(req.hotel, p.hotelId));
    const recent = p => !p.doneAt || p.doneAt.slice(0, 10) >= date || Date.now() - new Date(p.createdAt) < 2 * 864e5;
    // people: who is on duty right now (on-call plan) and which colleagues of this team are already at it today
    const onDuty = (app.locals.oncallNow ? app.locals.oncallNow(req) : []).slice(0, 4)
      .map(x => ({ duty: x.duty, name: x.name, phone: can(req.user, 'contacts.view', 'contacts.manage') ? (x.mobile || x.phone || '') : '' }));
    const depTasks = new Set(tasksOf(req.hotel, dep).map(x => x.id));
    const here = [...new Set([
      ...ticksOf(req.hotel, date).filter(x => depTasks.has(x.taskId) && x.userId !== req.user.id).map(x => x.name),
      ...posts.filter(p => p.team === dep && p.authorId !== req.user.id && p.createdAt.slice(0, 10) === date).map(p => p.authorName),
    ].filter(Boolean))].slice(0, 8);
    res.json({
      date, team: dep, teams: teams(), manager: isMgr(req.user), onDuty, here,
      updates: updates(req, dep, false),
      checklist: checklist(req.hotel, dep, date),
      requestsIn: posts.filter(p => p.type === 'request' && p.toTeam === dep && recent(p)).sort((a, b) => !!a.doneAt - !!b.doneAt || b.createdAt.localeCompare(a.createdAt)).map(p => postOut(p, req.user)),
      requestsOut: posts.filter(p => p.type === 'request' && p.team === dep && recent(p)).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 20).map(p => postOut(p, req.user)),
      notes: posts.filter(p => p.type === 'note' && p.team === dep && Date.now() - new Date(p.createdAt) < 3 * 864e5).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 30).map(p => postOut(p, req.user)),
      handovers: store('handovers').filter(x => recordHere(req.hotel, x.hotelId) && (!x.department || x.department === dep) && Date.now() - new Date(x.createdAt) < 2 * 864e5)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5)
        .map(x => ({ id: x.id, shift: x.shift, text: Object.values(x.sections || {}).filter(Boolean).join(' · '), date: x.date, important: !!x.important, authorName: x.authorName, createdAt: x.createdAt })),
    });
  });
  app.post('/api/today/tick', auth(), (req, res) => {
    const b = req.body || {};
    const task = store('teamTasks').find(x => x.id === b.taskId && recordHere(req.hotel, x.hotelId));
    if (!task) return bad(res, 'Not found', 404);
    const date = day();
    const ticks = store('teamTicks');
    const i = ticks.findIndex(x => x.taskId === task.id && x.date === date);
    if (b.done && i < 0) ticks.push({ taskId: task.id, date, hotelId: task.hotelId, userId: req.user.id, name: req.user.name, at: now() });
    if (!b.done && i >= 0) {
      if (ticks[i].userId !== req.user.id && !isMgr(req.user)) return bad(res, 'Only the person who ticked it or a manager can undo this', 403);
      ticks.splice(i, 1);
    }
    // keep 90 days of history
    const cut = new Date(Date.now() - 90 * 864e5).toISOString().slice(0, 10);
    db().teamTicks = ticks.filter(x => x.date >= cut);
    save(); res.json(checklist(req.hotel, task.department, date));
  });

  /* ---------- team board: notes and requests ---------- */
  app.post('/api/board', auth(), (req, res) => {
    const b = req.body || {};
    const type = b.type === 'request' ? 'request' : 'note';
    const team = teamOf(req, b.team);
    const text = str(b.text, 2000).trim();
    if (!text) return bad(res, 'Write something first');
    const p = { id: id('bp'), hotelId: homeOf(req), type, team, text, room: str(b.room, 20).trim(), by: /^\d{2}:\d{2}$/.test(b.by || '') ? b.by : '',
      urgent: !!b.urgent, authorId: req.user.id, authorName: req.user.name, createdAt: now() };
    if (type === 'request') {
      p.toTeam = str(b.toTeam, 80);
      if (!teams().includes(p.toTeam)) return bad(res, 'Choose the team the request is for');
      if (p.toTeam === team) return bad(res, 'Choose another team – for your own team write a note');
    }
    store('boardPosts').push(p);
    // keep the board small: drop finished posts after 30 days
    const cut = new Date(Date.now() - 30 * 864e5).toISOString();
    db().boardPosts = store('boardPosts').filter(x => x.createdAt >= cut || (x.type === 'request' && !x.doneAt));
    save(); res.json(postOut(p, req.user));
  });
  app.put('/api/board/:id/done', auth(), (req, res) => {
    const p = store('boardPosts').find(x => x.id === req.params.id && x.type === 'request' && recordHere(req.hotel, x.hotelId));
    if (!p) return bad(res, 'Not found', 404);
    if (req.body?.done) Object.assign(p, { doneAt: now(), doneBy: req.user.name, doneNote: str(req.body?.note, 300) });
    else { delete p.doneAt; delete p.doneBy; delete p.doneNote; }
    save(); res.json(postOut(p, req.user));
  });
  app.delete('/api/board/:id', auth(), (req, res) => {
    const p = store('boardPosts').find(x => x.id === req.params.id && recordHere(req.hotel, x.hotelId));
    if (!p) return bad(res, 'Not found', 404);
    if (p.authorId !== req.user.id && !isMgr(req.user)) return bad(res, 'You can only delete your own posts', 403);
    db().boardPosts = store('boardPosts').filter(x => x !== p); save(); res.json({ ok: true });
  });

  /* ---------- managers ---------- */
  app.get('/api/today/overview', auth('info.manage', 'people.manage'), (req, res) => {
    const hid = homeOf(req); seed(hid);
    const date = day();
    const posts = store('boardPosts').filter(p => recordHere(req.hotel, p.hotelId));
    const reqs = posts.filter(p => p.type === 'request');
    res.json({
      date,
      teams: teams().map(dep => {
        const c = checklist(req.hotel, dep, date);
        const n = sh => ({ done: c[sh].filter(x => x.done).length, total: c[sh].length });
        return { team: dep, morning: n('morning'), evening: n('evening'), openIn: reqs.filter(p => p.toTeam === dep && !p.doneAt).length, openOut: reqs.filter(p => p.team === dep && !p.doneAt).length };
      }),
      updates: updatesAll(req),
      requests: reqs.filter(p => !p.doneAt || Date.now() - new Date(p.doneAt) < 2 * 864e5).sort((a, b) => !!a.doneAt - !!b.doneAt || b.createdAt.localeCompare(a.createdAt)).map(p => postOut(p, req.user)),
    });
  });
  function updatesAll(req) {
    const t = day();
    const seen = new Set();
    return [...teams(), ''].flatMap(dep => updates(req, dep, true)).filter(x => !seen.has(x.id) && seen.add(x.id)).filter(x => x.from <= t);
  }
  app.get('/api/team-tasks', auth('info.manage', 'people.manage'), (req, res) => {
    seed(homeOf(req));
    const dep = teamOf(req, req.query.team);
    const list = tasksOf(req.hotel, dep);
    res.json({ team: dep, morning: list.filter(x => x.shift === 'morning'), evening: list.filter(x => x.shift === 'evening') });
  });
  // Replace a team's list. Items keep their id (and today's ticks) when sent back with it.
  app.put('/api/team-tasks', auth('info.manage', 'people.manage'), (req, res) => {
    const b = req.body || {};
    const dep = str(b.team, 80);
    if (!teams().includes(dep)) return bad(res, 'Unknown team');
    const hid = homeOf(req);
    const old = tasksOf(req.hotel, dep);
    const next = [];
    for (const sh of SHIFTS) (Array.isArray(b[sh]) ? b[sh] : []).slice(0, 60).forEach((it, i) => {
      const prev = it && it.id ? old.find(x => x.id === it.id) : null;
      const s = str(typeof it === 'string' ? it : it?.text, 300).trim();
      if (!s) return;
      // unchanged starter tasks keep both languages
      const text = prev && shown(prev.text).includes(s) ? prev.text : s;
      next.push(prev ? { ...prev, shift: sh, order: i, text } : { id: id('tt'), hotelId: hid, department: dep, shift: sh, text, order: i });
    });
    db().teamTasks = store('teamTasks').filter(x => !(x.department === dep && recordHere(req.hotel, x.hotelId))).concat(next);
    const keep = new Set(db().teamTasks.map(x => x.id));
    db().teamTicks = store('teamTicks').filter(x => keep.has(x.taskId));
    if (!store('teamTasksSeeded').includes(hid || '-')) store('teamTasksSeeded').push(hid || '-');
    save();
    res.json({ team: dep, morning: next.filter(x => x.shift === 'morning'), evening: next.filter(x => x.shift === 'evening') });
  });
};
