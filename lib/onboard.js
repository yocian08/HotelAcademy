// Onboarding before and during the first week:
// - invite link: the manager adds a person without a password, the new hire opens the link and sets their own
// - "Your first day": when and where to report, who meets them, what to bring, dress code (hotel defaults + per person)
// - "My first week": day N of M, only today's steps, contact person, key phone numbers, "where is what" with photos
// - "Who we are" welcome module (course + wiki page), placed before day 1 in every onboarding plan
const crypto = require('crypto');
const pack = require('./templates/welcome');

const DAY = 864e5;
const INVITE_DAYS = 14;
const sha = s => crypto.createHash('sha256').update(String(s)).digest('hex');
const P = (v, lang) => (v && typeof v === 'object') ? (v[lang] ?? v.de ?? v.en ?? '') : (v ?? '');
const dayStr = d => d.toISOString().slice(0, 10);
/** Day 1 = start date. 0 = the day before, negative = earlier. */
const dayNumber = (startDate, today = dayStr(new Date())) => startDate ? Math.round((Date.parse(today) - Date.parse(startDate)) / DAY) + 1 : null;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

module.exports = function onboard(app, h) {
  const { db, save, id, now, auth, bad, str, can, langOf, publicUser, onboardingFor, hash, login, userHotels, hotelName, sec } = h;

  /* ---------- hotel defaults for the first day ---------- */
  const imgUrl = v => (typeof v === 'string' && /^\/(brand|img)\/[\w./-]{1,200}$/.test(v) && !v.includes('..')) ? v : '';
  const cleanCfg = b => ({
    time: str(b.time, 20), place: str(b.place, 300), meet: str(b.meet, 300), bring: str(b.bring, 1500), dress: str(b.dress, 600), notes: str(b.notes, 3000),
    videoId: str(b.videoId, 40),
    phones: (Array.isArray(b.phones) ? b.phones : []).slice(0, 20).map(p => ({ label: str(p.label, 80).trim(), number: str(p.number, 40).trim() })).filter(p => p.label && p.number),
    places: (Array.isArray(b.places) ? b.places : []).slice(0, 30).map(p => ({ title: str(p.title, 120).trim(), text: str(p.text, 600), photo: imgUrl(p.photo) })).filter(p => p.title),
  });
  // one set per hotel when several hotels share the platform; the shared set is the fallback
  const cfgFor = hid => {
    const s = db().settings || {}, base = s.firstDay || {}, own = (s.firstDayHotels || {})[hid];
    return cleanCfg(own ? { ...base, ...own } : base);
  };
  const homeHotel = u => (u.hotels || [])[0] || '';

  app.get('/api/first-day/settings', auth('people.manage', 'settings.manage'), (req, res) => {
    const hid = req.hotel && req.hotel !== '*' ? req.hotel : '';
    res.json({ ...cfgFor(hid), hotel: hid, videos: (db().videos || []).map(v => ({ id: v.id, title: v.title })) });
  });
  app.put('/api/first-day/settings', auth('people.manage', 'settings.manage'), (req, res) => {
    if (req.isDemo) return bad(res, 'Not allowed', 403);
    const s = db().settings, cfg = cleanCfg(req.body || {});
    if (req.hotel && req.hotel !== '*' && (s.hotels || []).length > 1) s.firstDayHotels = { ...(s.firstDayHotels || {}), [req.hotel]: cfg };
    else s.firstDay = cfg;
    save();
    res.json(cfg);
  });

  /* ---------- per person: first-day details and contact person ---------- */
  const mayManage = (actor, u) => can(actor, 'hotels.all') || (u.hotels || []).some(x => userHotels(actor).includes(x)) || !(u.hotels || []).length;
  app.get('/api/users/:id/first-day', auth('people.manage'), (req, res) => {
    const u = db().users.find(x => x.id === req.params.id);
    if (!u) return bad(res, 'Not found', 404);
    res.json({ ...(u.firstDay || {}), uniformSize: u.uniformSize || '', shoeSize: u.shoeSize || '', invited: !!(u.invite && u.invite.exp > Date.now()), inviteExpires: u.invite ? new Date(u.invite.exp).toISOString() : '', joinedAt: u.joinedAt || '' });
  });
  app.put('/api/users/:id/first-day', auth('people.manage'), (req, res) => {
    const u = db().users.find(x => x.id === req.params.id);
    if (!u) return bad(res, 'Not found', 404);
    if (!mayManage(req.user, u)) return bad(res, 'This person works in another hotel', 403);
    const b = req.body || {};
    const contact = b.contactId ? db().users.find(x => x.id === b.contactId && x.active !== false) : null;
    u.firstDay = { time: str(b.time, 20), place: str(b.place, 300), notes: str(b.notes, 2000), contactId: contact ? contact.id : '', contactPhone: str(b.contactPhone, 40).trim(), contactPhoto: imgUrl(b.contactPhoto) };
    save();
    res.json(u.firstDay);
  });
  app.put('/api/me/first-day', auth(), (req, res) => {
    const b = req.body || {};
    if ('uniformSize' in b) req.user.uniformSize = str(b.uniformSize, 40).trim();
    if ('shoeSize' in b) req.user.shoeSize = str(b.shoeSize, 10).trim();
    save();
    res.json({ uniformSize: req.user.uniformSize || '', shoeSize: req.user.shoeSize || '' });
  });

  function firstDayOf(u) {
    const cfg = cfgFor(homeHotel(u)), own = u.firstDay || {};
    const c = own.contactId ? db().users.find(x => x.id === own.contactId) : null;
    const video = cfg.videoId ? (db().videos || []).find(v => v.id === cfg.videoId) : null;
    return {
      date: u.startDate, time: own.time || cfg.time, place: own.place || cfg.place, meet: c ? c.name : cfg.meet, bring: cfg.bring, dress: cfg.dress,
      notes: [cfg.notes, own.notes].filter(Boolean).join('\n\n'),
      contact: c ? { name: c.name, department: c.department || '', phone: own.contactPhone || '', photo: own.contactPhoto || '' } : null,
      phones: cfg.phones, places: cfg.places, video: video ? { id: video.id, title: video.title } : null,
    };
  }

  /* ---------- invite links ---------- */
  const inviteFor = token => {
    const hs = sha(token);
    return db().users.find(u => u.invite && u.invite.hash === hs && u.active !== false);
  };
  async function mailInvite(u, url) {
    const s = db().settings, m = s.mail;
    if (!m || !m.host || !u.email) return false;
    const de = langOf(u) === 'de';
    const subject = de ? `Willkommen bei ${s.hotelName} – dein Zugang` : `Welcome to ${s.hotelName} – your access`;
    const text = de ? `Hallo ${u.name},\n\nwillkommen im Team! Öffne diesen Link, wähle dein Passwort und lies, was dich am ersten Tag erwartet:\n${url}\n\nDein Benutzername: ${u.username}\nDer Link gilt ${INVITE_DAYS} Tage.`
      : `Hello ${u.name},\n\nwelcome to the team! Open this link, choose your password and see what to expect on your first day:\n${url}\n\nYour username: ${u.username}\nThe link works for ${INVITE_DAYS} days.`;
    const html = `<div style="font-family:Arial,sans-serif;max-width:520px"><p>${esc(text.split('\n')[0])}</p><p>${esc(text.split('\n')[2])}</p>
      <p><a href="${esc(url)}" style="display:inline-block;background:#222;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none">${de ? 'Zugang einrichten' : 'Set up my access'}</a></p>
      <p style="color:#666;font-size:13px">${esc(text.split('\n').slice(-2).join(' · '))}</p></div>`;
    const tr = require('nodemailer').createTransport({ host: m.host, port: m.port || 587, secure: !!m.secure, auth: m.user ? { user: m.user, pass: m.pass } : undefined });
    await tr.sendMail({ from: m.from || m.user, to: u.email, subject, text, html });
    return true;
  }
  app.post('/api/users/:id/invite', auth('people.manage'), async (req, res) => {
    if (req.isDemo) return bad(res, 'Not allowed', 403);
    const u = db().users.find(x => x.id === req.params.id);
    if (!u) return bad(res, 'Not found', 404);
    if (!mayManage(req.user, u)) return bad(res, 'This person works in another hotel', 403);
    if (can(u, 'settings.manage') && !can(req.user, 'settings.manage')) return bad(res, 'Only an admin can edit an admin', 403);
    if (u.active === false) return bad(res, 'This person is deactivated');
    // purpose 'reset' = a manager's link to choose a new password (forgotten password, no email); valid 3 days
    const purpose = req.body?.purpose === 'reset' ? 'reset' : 'invite';
    const token = crypto.randomBytes(24).toString('base64url');
    u.invite = { hash: sha(token), exp: Date.now() + (purpose === 'reset' ? 3 : INVITE_DAYS) * DAY, createdAt: now(), by: req.user.id, purpose };
    save();
    const base = str(req.body?.base, 300).replace(/[#?].*$/, '').replace(/\/+$/, '') || (db().settings.mail?.appUrl || '').replace(/\/+$/, '');
    const url = `${base}/#/join/${token}`;
    let emailed = false, mailError = '';
    if (req.body?.send) {
      try { emailed = purpose === 'reset' ? await sec.mailReset(u, url) : await mailInvite(u, url); if (!emailed) mailError = u.email ? 'Email is not set up' : 'This person has no email address'; }
      catch (e) { mailError = e.message; }
    }
    res.json({ url, token, expiresAt: new Date(u.invite.exp).toISOString(), emailed, mailError });
  });
  app.delete('/api/users/:id/invite', auth('people.manage'), (req, res) => {
    const u = db().users.find(x => x.id === req.params.id);
    if (!u) return bad(res, 'Not found', 404);
    if (!mayManage(req.user, u)) return bad(res, 'This person works in another hotel', 403);
    delete u.invite; save(); res.json({ ok: true });
  });
  // public: what the new hire sees before they have a password
  app.get('/api/invite/:token', (req, res) => {
    const u = inviteFor(req.params.token);
    if (!u) return bad(res, 'This invite link is not valid. Please ask your manager for a new one.', 404);
    if (u.invite.exp < Date.now()) return bad(res, 'This invite link has expired. Please ask your manager for a new one.', 410);
    const fd = firstDayOf(u), s = db().settings;
    res.json({ purpose: u.invite.purpose || 'invite', twoFactor: sec.enabled(u), name: u.name, username: u.username, startDate: u.startDate, department: u.department || '', hotelName: hotelName(homeHotel(u)) || s.hotelName, logo: s.logo, accent: s.accent, lang: langOf(u),
      firstDay: { date: fd.date, time: fd.time, place: fd.place, meet: fd.meet } });
  });
  app.post('/api/invite/:token', (req, res) => {
    const u = inviteFor(req.params.token);
    if (!u) return bad(res, 'This invite link is not valid. Please ask your manager for a new one.', 404);
    if (u.invite.exp < Date.now()) return bad(res, 'This invite link has expired. Please ask your manager for a new one.', 410);
    const pw = str(req.body?.password, 200);
    if (pw.length < 8) return bad(res, 'Your password needs at least 8 characters');
    if (pw.toLowerCase().includes(u.username)) return bad(res, 'Your password must not contain your username');
    // a link alone must not get past two-step sign-in
    if (sec.enabled(u) && !sec.useCode(u, req.body?.code)) return bad(res, 'Please enter the code from your authenticator app (or a backup code)');
    const reset = u.invite.purpose === 'reset' || !!u.pass;
    u.pass = hash(pw);
    if (['de', 'en'].includes(req.body?.lang)) u.lang = req.body.lang;
    delete u.invite;
    if (reset) sec.notify(u, 'password'); else u.joinedAt = now();
    // a fresh password ends every older session of this account
    for (const [k, s] of Object.entries(db().sessions)) if (s.userId === u.id) delete db().sessions[k];
    req.user = u;
    res.json({ ok: true, token: login(req, res, u) });
  });

  /* ---------- "My first week" ---------- */
  const stepOut = s => ({ id: s.id, day: s.day, type: s.type, title: s.title, text: s.text, done: s.done, link: s.link, desc: s.desc, cover: s.cover, mins: s.mins, count: s.count });
  function firstWeek(u) {
    const ob = onboardingFor(u);
    const n = dayNumber(u.startDate);
    const steps = ob ? ob.steps : [];
    const planDays = Math.max(1, ...steps.map(s => s.day), 5);
    const welcome = db().courses.find(c => c.welcome && c.published);
    const wpage = db().wiki.find(w => w.welcomePage);
    const prog = welcome && db().progress.find(x => x.userId === u.id && x.courseId === welcome.id);
    return {
      user: { id: u.id, name: u.name, department: u.department || '', startDate: u.startDate, uniformSize: u.uniformSize || '', shoeSize: u.shoeSize || '' },
      hotelName: hotelName(homeHotel(u)) || db().settings.hotelName,
      day: n, planDays, before: n !== null && n < 1, daysToStart: n !== null && n < 1 ? 1 - n : 0,
      plan: ob ? { name: ob.name, done: ob.done, total: ob.total } : null,
      // before day 1: only the "before day 1" steps; afterwards the steps of today and any left over from earlier days
      today: steps.filter(s => n < 1 ? s.day === 0 : s.day === n).map(stepOut),
      overdue: n >= 1 ? steps.filter(s => s.day < n && !s.done).map(stepOut) : [],
      nextDay: (() => { const d = steps.filter(s => s.day > Math.max(n, 0)).map(s => s.day).sort((a, b) => a - b)[0]; return d ? { day: d, count: steps.filter(s => s.day === d).length } : null; })(),
      firstDay: firstDayOf(u),
      welcome: welcome ? { courseId: welcome.id, title: welcome.title, done: !!(prog && prog.attempts.some(a => a.passed)) } : null,
      welcomePage: wpage ? { id: wpage.id, title: wpage.title } : null,
    };
  }
  app.get('/api/first-week', auth(), (req, res) => {
    let u = req.user;
    if (req.query.userId && req.query.userId !== u.id) {
      if (!can(u, 'people.manage', 'people.view')) return bad(res, 'You do not have permission for this', 403);
      u = db().users.find(x => x.id === req.query.userId);
      if (!u) return bad(res, 'Not found', 404);
    }
    res.json(firstWeek(u));
  });

  /* ---------- "Who we are" welcome module ---------- */
  function install(adminId) {
    const d = db(), t = now(), added = { courses: 0, wiki: 0, steps: 0 };
    const same = (a, b) => String(P(a, 'de')).trim().toLowerCase() === String(P(b, 'de')).trim().toLowerCase();
    let c = d.courses.find(x => x.welcome || x.key === 'welcome-who' || same(x.title, pack.COURSE_TITLE));
    if (!c) {
      const src = pack.course();
      c = { id: id('c'), createdAt: t, ...src, lessons: src.lessons.map(l => ({ id: id('l'), ...l })), exam: { ...src.exam, questions: src.exam.questions.map(q => ({ id: id('q'), ...q })) } };
      d.courses.push(c); added.courses++;
    }
    c.welcome = true;
    let w = d.wiki.find(x => x.welcomePage || x.key === 'who-we-are' || same(x.title, pack.WIKI_TITLE));
    if (!w) { w = { id: id('w'), departments: [], managersOnly: false, updatedAt: t, updatedBy: adminId, ...pack.wiki()[0] }; d.wiki.push(w); added.wiki++; }
    w.welcomePage = true;
    added.steps = placeBeforeDay1(d.paths, c.id, gdprId(d.courses), id);
    return added;
  }
  app.post('/api/welcome/install', auth('settings.manage'), (req, res) => {
    if (req.isDemo) return bad(res, 'Not allowed', 403);
    const added = install(req.user.id);
    save();
    res.json(added);
  });
  app.get('/api/welcome/status', auth('settings.manage', 'people.manage'), (req, res) => {
    const c = db().courses.find(x => x.welcome);
    res.json({ installed: !!c, courseId: c?.id || '', inPlans: c ? db().paths.filter(p => p.steps.some(s => s.refId === c.id)).length : 0, plans: db().paths.length });
  });

  return { firstWeek, dayNumber };
};

/** GDPR course for "before day 1": the compliance one for everyone, else any GDPR course. */
function gdprId(courses) {
  const c = courses.find(x => x.key === 'cp-gdpr' || (x.compliance && x.compliance.area === 'gdpr')) || courses.find(x => /DSGVO|GDPR|Datenschutz/i.test(P(x.title, 'de') + P(x.title, 'en')));
  return c ? c.id : '';
}
/** Every plan gets the welcome course (and the GDPR course) as "before day 1" steps. Existing GDPR steps move there. */
function placeBeforeDay1(paths, welcomeId, gdpr, id) {
  let n = 0;
  for (const p of paths) {
    if (!p.steps.some(s => s.type === 'course' && s.refId === welcomeId)) { p.steps.unshift({ id: id('s'), day: 0, type: 'course', refId: welcomeId, text: '' }); n++; }
    if (gdpr) {
      const g = p.steps.find(s => s.type === 'course' && s.refId === gdpr);
      if (g) g.day = 0; else { p.steps.splice(1, 0, { id: id('s'), day: 0, type: 'course', refId: gdpr, text: '' }); n++; }
    }
    p.steps.sort((a, b) => a.day - b.day);
  }
  return n;
}
module.exports.placeBeforeDay1 = placeBeforeDay1;
module.exports.gdprId = gdprId;
module.exports.dayNumber = dayNumber;
