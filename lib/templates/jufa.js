// JUFA Hotels template: settings, wiki, courses, checklists, onboarding plan and tours (German + English).
const { id, now } = require('../db');
const wiki = require('./jufa-wiki');
const courses = require('./jufa-courses');
const checklists = require('./jufa-checklists');
const academyWiki = require('./jufa-academy-wiki');
const academy = require('./jufa-academy');
const shiji6 = require('./jufa-shiji6');
const faq = require('./jufa-shiji-faq');
const sop = require('./jufa-shiji-sop');
const sopSections = require('./jufa-shiji-sections');
const shijiExam = require('./jufa-shiji-exam');
const sops = require('./jufa-sops');
const recPlan = require('./jufa-reception-plan');
const extras = require('./jufa-lesson-extras');
const vcc = require('./jufa-vcc');
const compliance = require('./compliance');
const welcome = require('./welcome');
const { placeBeforeDay1, gdprId } = require('../onboard');
const T = (de, en) => ({ de, en });

module.exports = function jufa(adminId) {
  const t = now();
  const W = [...sopSections.wiki(), shijiExam.keyPage(), ...wiki(), ...academyWiki(), ...shiji6.wiki(), ...faq.wiki(), ...sops.wiki(), ...recPlan.wiki(), ...vcc.wiki(), ...compliance.wiki(), ...welcome.wiki().map(p => ({ ...p, welcomePage: true }))].map(p => ({ id: id('w'), departments: [], requireRead: false, managersOnly: false, updatedAt: t, updatedBy: adminId, ...p }));
  const s6 = shiji6.course();
  const [menuLesson, faqLesson] = faq.lessons();
  s6.lessons.splice(1, 0, menuLesson);
  // the reception SOPs have their own courses (one lesson per section), see jufa-shiji-sections.js
  s6.lessons.push(faqLesson);
  s6.exam.questions.push(...faq.questions());
  // lessons get the full wiki content, diagrams and photos (see jufa-lesson-extras.js)
  const rawC = [s6, ...sopSections.courses(), shijiExam.course(), ...courses(), academy.course(), academy.annualCourse(), recPlan.gdprCourse(), ...compliance.courses(), welcome.course()];
  const { used } = extras.enrich(rawC, W);
  W.push({ id: id('w'), updatedAt: t, updatedBy: adminId, ...extras.photoPage(used) });
  const C = rawC.map(c => ({ id: id('c'), createdAt: t, ...c,
    lessons: c.lessons.map(l => ({ id: id('l'), ...l })),
    exam: { ...c.exam, questions: c.exam.questions.map(q => ({ id: id('q'), ...q })) } }));
  const K = [...checklists(), ...shiji6.checklists(), ...academy.checklists(), recPlan.checklist(), sop.checklist(), shijiExam.checklist()].map(c => ({ id: id('k'), createdAt: t, trainer: false, ...c,
    sections: c.sections.map(s => ({ ...s, items: s.items.map(i => ({ id: id('i'), ...i })) })) }));
  const wid = k => { const p = W.find(x => x.key === k); if (!p) throw new Error('unknown wiki key ' + k); return p.id; };
  // links between SOP pages and from lessons to them: (wiki:key) → (#/wiki/<id>)
  for (const p of W) p.body = { de: sopSections.linkWiki(p.body.de, wid), en: sopSections.linkWiki(p.body.en, wid) };
  for (const x of C) for (const l of x.lessons) l.body = { de: sopSections.linkWiki(l.body.de, wid), en: sopSections.linkWiki(l.body.en, wid) };
  const w = k => W.find(x => x.key === k).id, c = k => C.find(x => x.key === k).id, k = key => K.find(x => x.key === key).id;
  const step = (day, type, ref, text) => ({ id: id('s'), day, type, refId: ref || '', text: text || '' });

  const paths = [
    recPlan.path({ id, step, w, c, k }),
    // housekeeping, F&B and seasonal tracks; the housekeeping track also gets the JUFA academy pages
    ...compliance.paths({ id, step, c: key => C.find(x => x.key === key)?.id || '' }).map(p => p.track !== 'housekeeping' ? p : { ...p, steps: [...p.steps,
      step(1, 'wiki', w('ac-basics')), step(1, 'wiki', w('ac-legal')), step(1, 'wiki', w('ac-hk')), step(2, 'wiki', w('hk-logic')),
      step(2, 'task', '', T('Morgenbesprechung besuchen und Zimmerliste erhalten', 'Attend the morning briefing and receive the room list')),
      step(3, 'checklist', k('ac-hk')), step(4, 'checklist', k('ac-maintenance')), step(5, 'checklist', k('ac-ack')),
    ].sort((a, b) => a.day - b.day) }),
    { id: id('p'), department: '', name: T('Rezeption – Einarbeitung Shiji/Daylight (3 Wochen)', 'Front desk – Shiji/Daylight onboarding (3 weeks)'), steps: [
      step(1, 'wiki', w('welcome')),
      step(1, 'wiki', w('ac-basics')),
      step(1, 'wiki', w('ac-legal')),
      step(2, 'course', c('annual')),
      step(1, 'task', '', T('Benutzer für Shiji und Kassierer-Geheimnis erhalten, Passwort ändern', 'Get your Shiji user and cashier secret, change your password')),
      step(1, 'wiki', w('shiji-overview')),
      step(1, 'course', c('sop-pms')),
      step(1, 'wiki', w('outage')),
      step(2, 'course', c('shiji6')),
      step(2, 'wiki', w('menu')),
      step(2, 'wiki', w('az')),
      step(4, 'wiki', w('faq')),
      step(3, 'task', '', T('Alle 4 Aufgaben im Übungsbildschirm lösen', 'Complete all 4 tasks in the practice screen')),
      step(2, 'course', c('sop-desk')),
      step(2, 'checklist', k('sop-shift')),
      step(8, 'course', c('sop-groups')),
      step(2, 'wiki', w('checkin')),
      step(2, 'wiki', w('rooms')),
      step(3, 'wiki', w('profiles')),
      step(3, 'wiki', w('reservations')),
      step(4, 'task', '', T('Frühdienst mit Trainer:in begleiten', 'Shadow a morning shift with your trainer')),
      step(5, 'wiki', w('small-tasks')),
      step(5, 'checklist', k('morning')),
      step(6, 'wiki', w('deposits')),
      step(6, 'wiki', w('cashier')),
      step(7, 'wiki', w('how-to')),
      step(8, 'wiki', w('me')),
      step(8, 'wiki', w('schools')),
      step(9, 'wiki', w('freiplatz')),
      step(10, 'course', c('schools')),
      step(11, 'wiki', w('hk-logic')),
      step(12, 'wiki', w('eod')),
      step(12, 'task', '', T('Einen Nachtdienst mit Tagesabschluss begleiten', 'Shadow a night shift including the end of day')),
      step(13, 'course', c('eod')),
      step(15, 'course', c('basic')),
      step(14, 'wiki', w('ac-shiji')),
      step(14, 'wiki', w('ac-fo')),
      step(16, 'wiki', w('ac-scenarios')),
      step(17, 'course', c('academy')),
      step(18, 'course', c('shiji-exam')),
      step(19, 'task', '', T('Shiji-Prüfung Praxisteil H1–H10 im Schulungsmodus mit Trainer:in', 'Shiji exam practical part H1–H10 in training mode with your trainer')),
      step(18, 'task', '', T('Prüfung Teil B & C mit Trainer:in (mündlich/schriftlich)', 'Exam parts B & C with your trainer (oral/written)')),
      step(20, 'task', '', T('Praxisprüfung P1–P11 bestanden (Trainer:in zeichnet ab)', 'Practical exam P1–P11 passed (trainer signs off)')),
      step(21, 'checklist', k('ac-practical')),
      step(21, 'checklist', k('ac-ack')),
    ] },
    { id: id('p'), department: 'Reservierung', name: T('Reservierung – Einarbeitung', 'Reservations – onboarding'), steps: [
      step(1, 'wiki', w('welcome')),
      step(1, 'wiki', w('shiji-overview')),
      step(1, 'course', c('sop-pms')),
      step(2, 'wiki', w('profiles')),
      step(2, 'wiki', w('reservations')),
      step(2, 'course', c('sop-desk')),
      step(3, 'course', c('sop-groups')),
      step(3, 'wiki', w('me')),
      step(4, 'wiki', w('schools')),
      step(4, 'wiki', w('freiplatz')),
      step(5, 'course', c('schools')),
      step(6, 'checklist', k('school')),
      step(10, 'course', c('basic')),
      step(12, 'course', c('shiji-exam')),
    ] },
  ];

  paths.push(
    { id: id('p'), department: 'Nachtaudit', name: T('Nachtaudit – Einarbeitung', 'Night audit – onboarding'), steps: [
      step(1, 'wiki', w('welcome')), step(1, 'wiki', w('ac-basics')), step(1, 'wiki', w('ac-legal')), step(1, 'wiki', w('outage')),
      step(2, 'wiki', w('shiji-overview')), step(2, 'course', c('sop-pms')), step(2, 'wiki', w('ac-shiji')), step(2, 'course', c('shiji6')), step(3, 'wiki', w('ac-fo')), step(4, 'wiki', w('ac-night')), step(4, 'wiki', w('night-rules')), step(7, 'checklist', k('night')),
      step(4, 'wiki', w('eod')), step(5, 'wiki', w('deposits')), step(5, 'wiki', w('cashier')),
      step(6, 'task', '', T('Zwei Nachtdienste mit Trainer:in begleiten', 'Shadow two night shifts with your trainer')),
      step(8, 'checklist', k('ac-night')), step(9, 'course', c('eod')), step(10, 'course', c('academy')),
      step(12, 'checklist', k('ac-practical')), step(12, 'checklist', k('ac-qualification')),
    ] },
  );

  placeBeforeDay1(paths, c('welcome-who'), gdprId(C), id);

  const tours = [
    { id: id('t'), name: T('Willkommens-Tour', 'Welcome tour'), route: 'home', audience: 'all', autoStart: true, steps: [
      { selector: '', title: T('Willkommen bei JUFA Hotels', 'Welcome to JUFA Hotels'), body: T('Diese kurze Tour zeigt dir die Plattform. Du kannst sie jederzeit über das ? oben rechts wiederholen. Mit DE/EN wechselst du die Sprache.', 'This short tour shows you around. Replay it any time with the ? at the top right. Use DE/EN to switch language.') },
      { selector: '[data-tour="nav-onboarding"]', title: T('Deine Einarbeitung', 'Your onboarding'), body: T('Tag für Tag, was zu lesen, zu lernen und zu üben ist. Die Schritte haken sich selbst ab.', 'Day by day what to read, learn and practise. Steps tick themselves off.') },
      { selector: '[data-tour="nav-wiki"]', title: T('Wiki: Shiji & Abläufe', 'Wiki: Shiji & procedures'), body: T('Alle Anleitungen: Check-in, Reservierungen, Schulbuchungen, Freiplatz, Tagesabschluss und mehr.', 'All guides: check-in, reservations, school bookings, free places, end of day and more.') },
      { selector: '[data-tour="nav-learning"]', title: T('Schulung & Prüfung', 'Training & exam'), body: T('Kurse mit Abschlussprüfung. Bestehensgrenze der Grundausbildung: 85 %.', 'Courses with a final exam. Pass mark for basic training: 85 %.') },
      { selector: '[data-tour="nav-checklists"]', title: T('Checklisten', 'Checklists'), body: T('Online abhaken oder ausdrucken und von Hand ausfüllen. Am Ende Datum, Schichtnotizen und Unterschrift – daraus wird ein PDF im Verlauf.', 'Tick off online or print and fill in by hand. At the end: date, shift notes and signature – this becomes a PDF in the history.') },
    ] },
  ];

  const threads = [
    { id: id('h'), title: 'Willkommen! / Welcome!', category: 'Allgemein', authorId: adminId, createdAt: t, pinned: true, locked: false,
      posts: [{ id: id('r'), authorId: adminId, createdAt: t, body: 'Neu im Team? Stell dich kurz vor und schreib Fragen zu Shiji hier hinein.\n\nNew to the team? Introduce yourself and post your Shiji questions here.' }] },
  ];

  const strip = arr => arr.map(({ key, ...rest }) => rest);
  return {
    settings: {
      hotelName: 'JUFA Hotels',
      tagline: T('JUFA Academy – Hotelbetrieb, SOPs & Shiji Daylight', 'JUFA Academy – hotel operations, SOPs & Shiji Daylight'),
      welcome: T('Willkommen im Team! Starte mit deinem Einarbeitungsplan – er zeigt Tag für Tag, was du lesen, lernen und üben sollst.', 'Welcome to the team! Start with your onboarding plan – it shows day by day what to read, learn and practise.'),
      logo: '/img/jufa-logo.png', accent: '#fbc71e', themeV: 2, defaultLang: 'de', shijiUrl: shiji6.SHIJI_UAT,
      departments: ['Rezeption', 'Reservierung', 'Nachtaudit', 'Housekeeping', 'Gastronomie', 'Technik', 'Hausleitung'],
      shifts: ['Frühdienst', 'Spätdienst', 'Nachtdienst'],
      wikiCategories: ['Erste Schritte', 'JUFA Academy', 'SOPs', 'Shiji / Daylight PMS', 'Rezeption', 'Gruppen & Schulen', 'Abrechnung & Kasse', 'Tagesabschluss', 'Recht & Compliance', 'Management', 'Trainer', ...Object.values(sops.CATS).map(c => c[0])],
      threadCategories: ['Allgemein', 'Shiji-FAQ', 'Fragen', 'Schichtübergabe', 'Ideen'],
      // the wiki start page groups categories into these areas (editable in Settings)
      wikiAreas: [
        { name: 'Erste Schritte & Einarbeitung', desc: T('Willkommen, Ausbildungsplan, die wichtigsten Regeln.', 'Welcome, training plan, the key rules.'), categories: ['Erste Schritte'] },
        { name: 'Shiji / Daylight – Anleitungen', desc: T('Schritt für Schritt im System: Reservierung, Check-in, Kasse, Tagesabschluss, Gruppen.', 'Step by step in the system: reservations, check-in, cashier, end of day, groups.'), categories: ['Shiji / Daylight PMS', 'Rezeption', 'Abrechnung & Kasse', 'Tagesabschluss', 'Gruppen & Schulen'] },
        sopSections.area(),
        { name: 'SOPs nach Abteilung', desc: T('Standards für 4- und 5-Sterne-Häuser – Rezeption, Housekeeping, F&B, Sicherheit und mehr.', 'Standards for 4- and 5-star hotels – front office, housekeeping, F&B, security and more.'), categories: ['SOPs', ...Object.values(sops.CATS).map(c => c[0])] },
        { name: 'JUFA Academy, Recht & Leitung', desc: T('Academy-Handbuch, Recht und Compliance, Hotelmanagement.', 'Academy manual, law and compliance, hotel management.'), categories: ['JUFA Academy', 'Recht & Compliance', 'Hausleitung', 'Management'] },
        { name: 'Für Trainer:innen', desc: T('Prüfungsschlüssel, Vorbereitung, Fotos für die Schulung.', 'Answer keys, preparation, photos for the training.'), categories: ['Trainer'] },
      ],
      modules: { onboarding: true, wiki: true, learning: true, threads: true, checklists: true, tours: true },
    },
    wiki: strip(W), courses: strip(C), checklists: strip(K), paths, tours, threads: [...threads, vcc.thread(adminId, id, t, w('vcc')), ...faq.threads(adminId, id, now)],
    competencies: academy.competencies().map(x => ({ id: id('m'), ...x })),
  };
};
