// Daily check-in for trainees ("How are you today? How are you getting on with Shiji?") and, for trainers and
// managers, when each person was last seen and what they last did. Trainees are told who sees their answers.
// Answers are seen by the person's buddy (People → First day), trainers and managers of their hotel.
const DAY = 864e5;
const LEVELS = [1, 2, 3, 4, 5];

module.exports = function checkin(app, h) {
  const { db, save, id, now, auth, bad, str, can, homeOf, userHere, recordHere, pick } = h;
  const store = () => { if (!Array.isArray(db().checkins)) db().checkins = []; return db().checkins; };
  const user = uid => db().users.find(u => u.id === uid);
  const isTrainee = u => u && u.role === 'trainee';
  const level = v => (LEVELS.includes(Number(v)) ? Number(v) : 0);
  // the local day of the person (their phone sends it); a day more or less than the server is fine (time zones)
  const dayOf = v => {
    const s = String(v || '');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return now().slice(0, 10);
    return Math.abs(Date.parse(s + 'T12:00:00Z') - Date.now()) <= 1.6 * DAY ? s : now().slice(0, 10);
  };
  /** who may see a trainee's check-ins: their buddy, trainers and managers working in that hotel */
  const maySee = (viewer, u, hotel) => !!u && (viewer.id === u.id || u.firstDay?.contactId === viewer.id
    || (can(viewer, 'people.view', 'daily.manage', 'dashboard.view') && userHere(hotel, u)));
  const low = c => c.mood <= 2 || c.shiji <= 2;
  const out = c => ({ id: c.id, date: c.date, at: c.at, mood: c.mood, shiji: c.shiji, note: c.note || '', low: low(c) });

  /* ---------- the trainee ---------- */
  app.get('/api/checkin/today', auth(), (req, res) => {
    const u = req.user, date = dayOf(req.query.date);
    const done = store().find(c => c.userId === u.id && c.date === date);
    res.json({ ask: isTrainee(u) && !done, done: done ? out(done) : null });
  });
  app.post('/api/checkin', auth(), (req, res) => {
    const u = req.user, b = req.body || {};
    if (!isTrainee(u)) return bad(res, 'The daily check-in is for trainees', 403);
    const mood = level(b.mood), shiji = level(b.shiji);
    if (!mood || !shiji) return bad(res, 'Please answer both questions');
    const date = dayOf(b.date);
    const list = store();
    // one answer per day: answering again the same day replaces it
    const old = list.findIndex(c => c.userId === u.id && c.date === date);
    const c = { id: old >= 0 ? list[old].id : id('ci'), userId: u.id, hotelId: homeOf(req), date, at: now(), mood, shiji, note: str(b.note, 500).trim() };
    if (old >= 0) list[old] = c; else list.push(c);
    // keep one year
    const cut = new Date(Date.now() - 365 * DAY).toISOString().slice(0, 10);
    if (list.length > 5000 || (list[0] && list[0].date < cut)) db().checkins = list.filter(x => x.date >= cut);
    save(); res.json(out(c));
  });

  /* ---------- trainers and managers ---------- */
  // one person's last 30 check-ins
  app.get('/api/checkins', auth(), (req, res) => {
    const u = user(String(req.query.userId || ''));
    if (!maySee(req.user, u, req.hotel)) return bad(res, 'Not found', 404);
    res.json({ name: u.name, list: store().filter(c => c.userId === u.id).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 30).map(out) });
  });
  // latest check-in of every trainee this person may see (training dashboard)
  app.get('/api/checkins/team', auth('people.view', 'daily.manage', 'dashboard.view'), (req, res) => {
    const since = new Date(Date.now() - 14 * DAY).toISOString().slice(0, 10);
    const trainees = db().users.filter(u => u.active !== false && isTrainee(u) && maySee(req.user, u, req.hotel));
    const rows = trainees.map(u => {
      const mine = store().filter(c => c.userId === u.id && c.date >= since).sort((a, b) => b.date.localeCompare(a.date));
      return { userId: u.id, name: u.name, department: u.department || '', last: mine[0] ? out(mine[0]) : null,
        days: mine.length, trend: mine.slice(0, 7).reverse().map(c => ({ date: c.date, mood: c.mood, shiji: c.shiji })) };
    });
    // the ones who need a talk first, then the ones who have not answered for a while
    rows.sort((a, b) => ((b.last?.low ? 2 : 0) - (a.last?.low ? 2 : 0)) || ((a.last ? 0 : 1) - (b.last ? 0 : 1)) || a.name.localeCompare(b.name));
    res.json({ rows });
  });

};

/* ---------- last seen and last activity ----------
   Registered before all routes (it only listens for the end of each request). */
module.exports.activity = function activity(h) {
  const { db, save, pick } = h;
  const title = (list, xid) => { const x = (db()[list] || []).find(y => y.id === xid); return x ? x.title : null; };
  const both = (de, en, t) => ({ de: t ? `${de}: ${pick(t, 'de')}` : de, en: t ? `${en}: ${pick(t, 'en')}` : en });
  // what a request was, in words a manager understands; null = not worth showing
  const ACTIVITY = [
    [/^GET \/api\/wiki\/([^/]+)$/, m => both('Liest', 'Reading', title('wiki', m[1]))],
    [/^POST \/api\/wiki\/([^/]+)\/read$/, m => both('Gelesen und bestätigt', 'Read and confirmed', title('wiki', m[1]))],
    [/^GET \/api\/courses\/([^/]+)$/, m => both('Schulung geöffnet', 'Opened course', title('courses', m[1]))],
    [/^POST \/api\/courses\/([^/]+)\/lessons\/[^/]+$/, m => both('Lektion in', 'Lesson in', title('courses', m[1]))],
    [/^POST \/api\/courses\/([^/]+)\/exam$/, m => both('Prüfung', 'Exam', title('courses', m[1]))],
    [/^POST \/api\/submissions$/, (m, req) => both('Checkliste abgezeichnet', 'Signed a checklist', title('checklists', req.body?.checklistId))],
    [/^PUT \/api\/submissions\/([^/]+)$/, m => both('Abgezeichnete Checkliste bearbeitet', 'Edited a signed checklist', title('submissions', m[1]))],
    [/^POST \/api\/handovers$/, () => both('Schichtübergabe geschrieben', 'Wrote a shift handover')],
    [/^POST \/api\/handovers\/[^/]+\/read$/, () => both('Schichtübergabe gelesen', 'Read a shift handover')],
    [/^POST \/api\/assistant\/ask$/, () => both('Hat den Assistenten gefragt', 'Asked the assistant')],
    [/^POST \/api\/quiz\/answer$/, () => both('Tägliche Frage beantwortet', 'Answered the daily question')],
    [/^POST \/api\/scenarios\/[^/]+\/run$/, () => both('Situationstraining', 'Situation training')],
    [/^POST \/api\/phrases\/[^/]+\/practised$/, () => both('Sätze geübt', 'Practised phrases')],
    [/^POST \/api\/videos\/([^/]+)\/watched$/, m => both('Video angesehen', 'Watched a video', title('videos', m[1]))],
    [/^POST \/api\/drills\/[^/]+\/finish$/, () => both('Shiji-Übung abgeschlossen', 'Finished a Shiji practice task')],
    [/^POST \/api\/fivestar$/, () => both('5-Sterne-Check gemacht', 'Did a 5-star check')],
    [/^POST \/api\/asks$/, () => both('Eine Frage gestellt', 'Asked a question')],
    [/^POST \/api\/threads(\/[^/]+\/posts)?$/, () => both('Im Forum geschrieben', 'Posted in threads')],
    [/^POST \/api\/checkin$/, () => both('Tages-Check-in ausgefüllt', 'Filled in the daily check-in')],
    [/^POST \/api\/daily(\/[^/]+)?$|^PUT \/api\/daily\/[^/]+$/, () => both('Tagesaufgaben bearbeitet', 'Worked on daily tasks')],
  ];
  return (req, res, next) => {
    res.on('finish', () => {
      const u = req.user;
      if (!u || res.statusCode >= 400) return;
      const t = Date.now();
      let changed = false;
      // last seen: at most once a minute, so reading pages does not write the database all the time
      if (!u.lastSeen || t - Date.parse(u.lastSeen) > 60e3) { u.lastSeen = new Date(t).toISOString(); changed = true; }
      // the full path: inside app.use('/api') req.path depends on when it is read
      const key = req.method + ' ' + String(req.originalUrl || '').split('?')[0];
      for (const [re, f] of ACTIVITY) {
        const m = re.exec(key);
        if (!m) continue;
        const what = f(m, req);
        // the same thing again within a minute (e.g. reopening a page) does not count as new
        if (what && !(u.lastActivity && u.lastActivity.de === what.de && t - Date.parse(u.lastActivity.at) < 60e3)) { u.lastActivity = { at: new Date(t).toISOString(), ...what }; changed = true; }
        break;
      }
      if (changed) save();
    });
    next();
  };
};
