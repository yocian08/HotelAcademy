// The three Shiji reception SOPs, one wiki page per section ("one SOP per task"), with the screenshots
// from the SOP documents placed where they belong, plus one course per SOP (one lesson per section).
// Texts: jufa-shiji-sop.js (Daylight PMS, check-in) and jufa-shiji-groups.js (groups); pictures: jufa-shiji-figs.js.
// Links between pages are written as (wiki:KEY) and turned into real links by jufa.js once ids exist.
const sop = require('./jufa-shiji-sop');
const grp = require('./jufa-shiji-groups');
const FIGS = require('./jufa-shiji-figs');
const T = (de, en) => ({ de, en });

// short names: SOP A, B, C – used in titles so "Check-in" in SOP A is not mixed up with check-in billing in SOP B
const SOPS = [
  { id: 'main', code: 'A', key: 'sop-pms', text: sop.TEXTS.main, figs: FIGS.main,
    name: T('Rezeption-SOP A: Shiji Daylight PMS', 'Reception SOP A: Shiji Daylight PMS'),
    category: T('SOP A – Shiji Daylight PMS', 'SOP A – Shiji Daylight PMS'),
    why: T('Wo du in Shiji klickst – vom Schichtbeginn über Reservierung, Check-in, Abrechnung und Check-out bis zum Tagesabschluss und den Berichten.',
      'Where you click in Shiji – from the start of the shift through booking, check-in, billing and check-out to the day close and reports.') },
  { id: 'desk', code: 'B', key: 'sop-desk', text: sop.TEXTS.desk, figs: FIGS.desk,
    name: T('Rezeption-SOP B: Check-in-Abrechnung, Schlüssel, VIP, Notizen, Zimmerplan & Verfügbarkeit', 'Reception SOP B: check-in billing, keys, VIP, notes, room plan & availability'),
    category: T('SOP B – Check-in, Schlüssel, VIP & Zimmerplan', 'SOP B – Check-in, keys, VIP & room plan'),
    why: T('Alles rund um den Check-in-Schalter: Zahlungsart, Rechnung splitten, Schlüssel, VIP, Notizen, Zimmerplan, Verfügbarkeit, Kinder, Babybett und Frühstück.',
      'Everything at the check-in desk: payment method, splitting the bill, keys, VIP, notes, room plan, availability, children, baby cot and breakfast.') },
  { id: 'grp', code: 'C', key: 'sop-groups', text: grp.TEXTS, figs: FIGS.grp,
    name: T('Rezeption-SOP C: Gruppen, Meetings & Events und Raumplaner', 'Reception SOP C: groups, meetings & events and room planner'),
    category: T('SOP C – Gruppen, M&E & Raumplaner', 'SOP C – Groups, M&E & room planner'),
    why: T('Gruppen anlegen, Kontingent und Zimmerliste, Gruppenabrechnung, Meetings & Events, Raumplaner, Gruppen-Check-out und Dokumente.',
      'Creating groups, room block and rooming list, group billing, meetings & events, room planner, group check-out and documents.') },
];

/** "## 3. Title\n\nblock\n\nblock" → [{ n, title, blocks }] (heading = block 0) */
const splitSections = md => md.split(/\n(?=## \d+\. )/).slice(1).map(s => {
  const blocks = s.trim().split(/\n\s*\n/);
  const m = blocks[0].match(/^## (\d+)\. (.+)$/);
  return { n: Number(m[1]), title: m[2].trim(), blocks };
});
const imgUrl = f => '/api/sopimg/' + f;

/** sections of one SOP in one language, with the pictures after their paragraph */
function sections(s, lang) {
  const secs = splitSections(s.text[lang]);
  for (const [file, n, after, en, de] of s.figs) {
    const sec = secs.find(x => x.n === n);
    if (!sec || after >= sec.blocks.length) throw new Error(`SOP figure ${file}: no section ${n} paragraph ${after}`);
    const cap = lang === 'de' ? de : en;
    sec.figs = sec.figs || {};
    (sec.figs[after] = sec.figs[after] || []).push(`![${cap.replace(/[[\]]/g, '')}](${imgUrl(file)})\n*${cap}*`);
  }
  return secs.map(sec => ({ n: sec.n, title: sec.title,
    // the section heading becomes the page title; ### sub-headings move up one level
    body: sec.blocks.slice(1).map((b, i) => [b.replace(/^### /gm, '## '), ...((sec.figs || {})[i + 1] || [])].join('\n\n')).join('\n\n') }));
}

const pageKey = (s, n) => `${s.key}-${n}`;
/** everything per SOP: section list in both languages */
function build() {
  return SOPS.map(s => {
    const de = sections(s, 'de'), en = sections(s, 'en');
    if (de.length !== en.length) throw new Error('SOP ' + s.code + ': German and English have different sections');
    return { s, secs: de.map((d, i) => ({ n: d.n, title: T(d.title, en[i].title), body: T(d.body, en[i].body) })) };
  });
}

/** one wiki page per section (+ an overview page per SOP) */
function wiki() {
  const pages = [];
  for (const { s, secs } of build()) {
    const total = secs.length;
    const list = lang => secs.map(x => `${x.n}. [${x.title[lang]}](wiki:${pageKey(s, x.n)})`).join('\n');
    pages.push({ key: s.key, order: 0, category: s.category.de, requireRead: false, departments: [],
      title: T(`${s.name.de} – Übersicht`, `${s.name.en} – overview`),
      body: T(`# ${s.name.de}\n\n${s.why.de}\n\nJeder Abschnitt ist eine eigene SOP-Seite mit Bildern aus Shiji. Die Zahlen ①②③ im Bild erklärt der Text darunter.\n\n## Abschnitte\n\n${list('de')}\n\nZum Lernen mit Fragen: Kurs **${s.name.de}** unter *Schulung*.`,
        `# ${s.name.en}\n\n${s.why.en}\n\nEach section is its own SOP page with pictures from Shiji. The text under each picture explains the numbers ①②③.\n\n## Sections\n\n${list('en')}\n\nTo learn it with questions: the course **${s.name.en}** under *Training*.`) });
    secs.forEach((x, i) => {
      const prev = secs[i - 1], next = secs[i + 1];
      const nav = (lang, L) => [
        prev ? `← [${prev.n}. ${prev.title[lang]}](wiki:${pageKey(s, prev.n)})` : '',
        `[${L.all}](wiki:${s.key})`,
        next ? `[${next.n}. ${next.title[lang]}](wiki:${pageKey(s, next.n)}) →` : '',
      ].filter(Boolean).join(' · ');
      const head = (lang, L) => `*${L.part(x.n, total)} · ${s.name[lang]}*`;
      const DE = { all: 'Alle Abschnitte', part: (n, t) => `SOP ${s.code}${n} – Abschnitt ${n} von ${t}` };
      const EN = { all: 'All sections', part: (n, t) => `SOP ${s.code}${n} – section ${n} of ${t}` };
      pages.push({ key: pageKey(s, x.n), order: x.n, category: s.category.de, requireRead: false, departments: [],
        title: T(`${s.code}${x.n} · ${x.title.de}`, `${s.code}${x.n} · ${x.title.en}`),
        body: T(`${head('de', DE)}\n\n${x.body.de}\n\n---\n\n${nav('de', DE)}`, `${head('en', EN)}\n\n${x.body.en}\n\n---\n\n${nav('en', EN)}`) });
    });
  }
  return pages;
}

// questions per SOP (taken from the SOP question sets; the exam course keeps its own)
const PICK = { main: { s: [0, 1, 2, 3, 4, 5, 14, 15, 18, 19, 20, 21], g: [14, 15] }, desk: { s: [6, 7, 8, 9, 10, 11, 12, 13, 16, 17], g: [11, 12, 13] }, grp: { s: [], g: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] } };

/** one course per SOP: a lesson per section (the full section with pictures) and a short test */
function courses() {
  const sq = sop.questions(), gq = grp.questions();
  return build().map(({ s, secs }) => ({
    key: s.key, published: true, mandatory: false, validMonths: 0, departments: ['Rezeption', 'Nachtaudit', 'Reservierung'],
    title: s.name,
    description: T(`${s.why.de} ${secs.length} Lektionen, eine pro SOP-Abschnitt, mit Bildern aus Shiji. Kurztest mit Erklärungen, Bestehensgrenze 80 %.`,
      `${s.why.en} ${secs.length} lessons, one per SOP section, with pictures from Shiji. Short test with explanations, pass mark 80 %.`),
    lessons: secs.map(x => ({
      title: T(`${s.code}${x.n} · ${x.title.de}`, `${s.code}${x.n} · ${x.title.en}`),
      body: T(`# ${x.title.de}\n\n${x.body.de}\n\n> Diese Lektion ist die SOP-Seite [${s.code}${x.n} · ${x.title.de}](wiki:${pageKey(s, x.n)}) im Wiki – dort kannst du sie an der Rezeption schnell nachschlagen.`,
        `# ${x.title.en}\n\n${x.body.en}\n\n> This lesson is the SOP page [${s.code}${x.n} · ${x.title.en}](wiki:${pageKey(s, x.n)}) in the wiki – look it up there quickly at the desk.`),
    })),
    exam: { passMark: 80, drawCount: 0, questions: [...PICK[s.id].s.map(i => sq[i]), ...PICK[s.id].g.map(i => gq[i])] },
  }));
}

/** wiki areas entry for the start page of the wiki */
const area = () => ({ name: 'Rezeption-SOPs (Shiji)', desc: T('Eine Seite pro Aufgabe, mit Bildern aus Shiji: SOP A Daylight PMS, SOP B Check-in & Zimmerplan, SOP C Gruppen & M&E.',
  'One page per task, with pictures from Shiji: SOP A Daylight PMS, SOP B check-in & room plan, SOP C groups & M&E.'), categories: SOPS.map(s => s.category.de) });

/** (wiki:key) → (#/wiki/<id>) once the pages have ids */
const linkWiki = (text, w) => String(text || '').replace(/\(wiki:([a-z0-9-]+)\)/g, (m, k) => `(#/wiki/${w(k)})`);

module.exports = { wiki, courses, area, linkWiki, KEYS: SOPS.map(s => s.key), pageKey: (code, n) => `${SOPS.find(s => s.code === code).key}-${n}` };
