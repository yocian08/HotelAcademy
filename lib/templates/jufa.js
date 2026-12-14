// JUFA Hotels template: settings, wiki, courses, checklists, onboarding plans and tours (German + English).
// The learning content comes only from the reception SOP documents and the Shiji exam:
//  - one wiki page per task ("How to cancel a reservation"), see jufa-howto.js
//  - one course per SOP document (a lesson per task and a short test)
//  - house info, Salzburg Card, Salzburg Verkehr tickets, room types and rates (jufa-house.js): pages + a course
//  - the Shiji exam (jufa-shiji-exam.js): course, practical trainer checklist and answer key for trainers
const { id, now } = require('../db');
const howto = require('./jufa-howto');
const house = require('./jufa-house');
const sop = require('./jufa-shiji-sop');
const shijiExam = require('./jufa-shiji-exam');
const T = (de, en) => ({ de, en });
const SHIJI_UAT = 'https://eu1.web.uat.development.abovecloud.io/';

module.exports = function jufa(adminId) {
  const t = now();
  const W = [...house.wiki(), ...howto.wiki(), shijiExam.keyPage()].map(p => ({ id: id('w'), departments: [], requireRead: false, managersOnly: false, updatedAt: t, updatedBy: adminId, ...p }));
  // the final exam keeps all its questions; a course never repeats one of them
  const qKey = q => String((q.text && q.text.de) || q.text).toLowerCase().replace(/\W+/g, ' ').trim();
  const examQs = new Set(shijiExam.questions().map(qKey));
  const rawC = [house.course(), ...howto.courses(), shijiExam.course()].map(c => c.key === shijiExam.course().key ? c
    : { ...c, exam: { ...c.exam, questions: c.exam.questions.filter(q => !examQs.has(qKey(q))) } });
  const C = rawC.map(c => ({ id: id('c'), createdAt: t, ...c,
    lessons: c.lessons.map(l => ({ id: id('l'), ...l })),
    exam: { ...c.exam, questions: c.exam.questions.map(q => ({ id: id('q'), ...q })) } }));
  const K = [sop.checklist(), shijiExam.checklist()].map(c => ({ id: id('k'), createdAt: t, trainer: false, ...c,
    sections: c.sections.map(s => ({ ...s, items: s.items.map(i => ({ id: id('i'), ...i })) })) }));
  const wid = k => { const p = W.find(x => x.key === k); if (!p) throw new Error('unknown wiki key ' + k); return p.id; };
  // links between pages and from lessons to them: (wiki:key) → (#/wiki/<id>)
  for (const p of W) p.body = { de: howto.linkWiki(p.body.de, wid), en: howto.linkWiki(p.body.en, wid) };
  for (const x of C) for (const l of x.lessons) l.body = { de: howto.linkWiki(l.body.de, wid), en: howto.linkWiki(l.body.en, wid) };
  const w = k => wid(howto.pageKey(k)), h = k => wid(k);
  const c = k => { const x = C.find(y => y.key === k); if (!x) throw new Error('unknown course ' + k); return x.id; };
  const k = key => { const x = K.find(y => y.key === key); if (!x) throw new Error('unknown checklist ' + key); return x.id; };
  const step = (day, type, ref, text) => ({ id: id('s'), day, type, refId: ref || '', text: text || '' });

  // onboarding plans: the task pages in a sensible order, then the course per SOP and the exam
  const paths = [
    { id: id('p'), department: 'Rezeption', name: T('Rezeption – Einarbeitung Shiji (3 Wochen)', 'Front desk – Shiji onboarding (3 weeks)'), steps: [
      step(1, 'task', '', T('Benutzer für Shiji und Kassierergeheimnis erhalten, Passwort ändern', 'Get your Shiji user and cashier PIN, change your password')),
      step(1, 'wiki', h('house-glance')), step(1, 'wiki', h('house-payment')),
      step(1, 'wiki', w('A1.1')), step(1, 'wiki', w('A1.2')), step(1, 'wiki', w('A2.1')),
      step(2, 'wiki', h('rooms-types')), step(2, 'wiki', h('rooms-codes')), step(2, 'wiki', h('rooms-rateplans')),
      step(4, 'wiki', h('proc-breakfast')), step(4, 'wiki', h('proc-full-stay')), step(4, 'wiki', h('proc-invoice-address')),
      step(3, 'wiki', h('proc-after-checkout')), step(3, 'wiki', h('proc-outage')), step(3, 'wiki', h('proc-report-error')),
      step(14, 'wiki', h('faq-eod-colours')), step(14, 'wiki', h('faq-sleep-discrepancy')), step(14, 'wiki', h('faq-folio-signing')),
      step(2, 'checklist', k('sop-shift')),
      step(2, 'wiki', w('A3.1')), step(2, 'wiki', w('A3.2')), step(2, 'wiki', w('B7.1')),
      step(3, 'wiki', w('A5.1')), step(3, 'wiki', w('A6.1')), step(3, 'wiki', w('B1.2')), step(3, 'wiki', w('B3.1')),
      step(4, 'wiki', w('A8.1')), step(4, 'wiki', w('A8.2')), step(4, 'wiki', w('A8.4')), step(4, 'wiki', w('A8.5')),
      step(5, 'wiki', w('A9.1')), step(5, 'wiki', w('A10.1')), step(5, 'wiki', w('A13.1')),
      step(5, 'course', c('course-pms')),
      step(6, 'wiki', h('house-salzburg-card')), step(6, 'wiki', h('house-verkehr')),
      step(6, 'course', c('course-house')),
      step(7, 'wiki', w('B4.1')), step(7, 'wiki', w('B5.1')), step(7, 'wiki', w('B8.4')),
      step(8, 'course', c('course-desk')),
      step(10, 'wiki', w('C1.1')), step(10, 'wiki', w('C4.4')), step(10, 'wiki', w('C9.2')),
      step(12, 'course', c('course-groups')),
      step(14, 'wiki', w('A13.2')),
      step(18, 'course', c('shiji-exam')),
      step(19, 'task', '', T('Shiji-Prüfung Praxisteil H1–H20 im Schulungsmodus mit Trainer:in', 'Shiji exam practical part H1–H20 in training mode with your trainer')),
      step(19, 'checklist', k('shiji-exam-practical')),
    ] },
    { id: id('p'), department: 'Reservierung', name: T('Reservierung – Einarbeitung', 'Reservations – onboarding'), steps: [
      step(1, 'wiki', h('house-glance')), step(1, 'wiki', h('rooms-choose')), step(1, 'wiki', h('rooms-types')), step(1, 'wiki', h('rooms-codes')), step(1, 'wiki', h('rooms-rateplans')), step(1, 'wiki', h('rooms-ratetypes')),
      step(1, 'wiki', w('A1.1')), step(1, 'wiki', w('A3.1')), step(1, 'wiki', w('A3.2')), step(1, 'wiki', w('B7.1')), step(1, 'wiki', w('B7.2')),
      step(2, 'wiki', w('A10.1')), step(2, 'wiki', w('A11.1')), step(2, 'wiki', w('B8.4')),
      step(2, 'course', c('course-pms')),
      step(2, 'course', c('course-house')),
      step(3, 'wiki', w('C2.1')), step(3, 'wiki', w('C4.2')), step(3, 'wiki', w('C10.1')),
      step(4, 'course', c('course-desk')),
      step(5, 'course', c('course-groups')),
      step(12, 'course', c('shiji-exam')),
    ] },
    { id: id('p'), department: 'Nachtaudit', name: T('Nachtaudit – Einarbeitung', 'Night audit – onboarding'), steps: [
      step(1, 'wiki', h('house-glance')), step(1, 'wiki', h('house-payment')),
      step(1, 'wiki', w('A1.1')), step(1, 'wiki', w('A1.2')), step(1, 'wiki', w('A2.1')),
      step(2, 'wiki', h('rooms-types')), step(2, 'wiki', h('rooms-codes')),
      step(2, 'wiki', w('A8.1')), step(2, 'wiki', w('A8.2')), step(2, 'wiki', w('A9.1')), step(2, 'wiki', w('A10.2')),
      step(3, 'wiki', w('A13.1')), step(3, 'wiki', w('A13.2')), step(3, 'wiki', w('A15.1')), step(3, 'wiki', w('A15.2')),
      step(4, 'checklist', k('sop-shift')),
      step(4, 'course', c('course-pms')),
      step(5, 'course', c('course-house')),
      step(6, 'task', '', T('Zwei Nachtdienste mit Trainer:in begleiten', 'Shadow two night shifts with your trainer')),
      step(10, 'course', c('shiji-exam')),
    ] },
  ];

  const tours = [
    { id: id('t'), name: T('Willkommens-Tour', 'Welcome tour'), route: 'home', audience: 'all', autoStart: true, steps: [
      { selector: '', title: T('Willkommen bei JUFA Hotels', 'Welcome to JUFA Hotels'), body: T('Diese kurze Tour zeigt dir die Plattform. Du kannst sie jederzeit über das ? oben rechts wiederholen. Mit DE/EN wechselst du die Sprache.', 'This short tour shows you the platform. You can repeat it any time with the ? at the top right. DE/EN switches the language.') },
      { selector: '[data-tour="nav-onboarding"]', title: T('Deine Einarbeitung', 'Your onboarding'), body: T('Tag für Tag, was zu lesen, zu lernen und zu üben ist. Die Schritte haken sich selbst ab.', 'Day by day what to read, learn and practise. Steps tick themselves off.') },
      { selector: '[data-tour="nav-wiki"]', title: T('Wiki: So geht’s in Shiji', 'Wiki: how to do it in Shiji'), body: T('Hotel-Infos, Zimmer und Raten – und eine Seite pro Aufgabe, mit Bildern – z. B. „So stornierst du eine Reservierung“ oder „So buchst du eine Leistung auf die Rechnung“.', 'House info, rooms and rates – and one page per task, with pictures – e.g. "How to cancel a reservation" or "How to add a charge to a bill".') },
      { selector: '[data-tour="nav-learning"]', title: T('Schulung & Prüfung', 'Training & exam'), body: T('Hotel-Infos & Zimmer, ein Kurs pro SOP und am Ende die Shiji-Prüfung. Bestehensgrenze: 80 %.', 'House info & rooms, one course per SOP and the Shiji exam at the end. Pass mark: 80 %.') },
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
      tagline: T('JUFA Academy – Rezeption & Shiji Daylight', 'JUFA Academy – reception & Shiji Daylight'),
      welcome: T('Willkommen im Team! Starte mit deinem Einarbeitungsplan – er zeigt Tag für Tag, was du lesen, lernen und üben sollst.', 'Welcome to the team! Start with your onboarding plan – it shows day by day what to read, learn and practise.'),
      logo: '/img/jufa-logo.png', accent: '#fbc71e', themeV: 2, defaultLang: 'de', shijiUrl: SHIJI_UAT, shijiTenant: 'JUFAUAT',
      departments: ['Rezeption', 'Reservierung', 'Nachtaudit', 'Housekeeping', 'Gastronomie', 'Technik', 'Hausleitung'],
      shifts: ['Frühdienst', 'Spätdienst', 'Nachtdienst'],
      wikiCategories: [house.CATEGORY, house.FAQ_CATEGORY, ...howto.CATEGORIES, 'Trainer'],
      threadCategories: ['Allgemein', 'Fragen', 'Schichtübergabe', 'Ideen'],
      // the wiki start page groups categories into these areas (editable in Settings)
      wikiAreas: [
        house.area(),
        house.faqArea(),
        ...howto.areas(),
        { name: 'Für Trainer:innen', desc: T('Prüfungsschlüssel und Bewertung der Shiji-Prüfung.', 'Answer key and marking of the Shiji exam.'), categories: ['Trainer'] },
      ],
      modules: { onboarding: true, wiki: true, learning: true, threads: true, checklists: true, tours: true },
    },
    wiki: strip(W), courses: strip(C), checklists: strip(K), paths, tours, threads,
    competencies: [],
  };
};
