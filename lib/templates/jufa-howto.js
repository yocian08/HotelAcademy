// The learning content of the JUFA template: only what is in the reception SOP documents.
//  A – Reception SOP – Shiji Daylight PMS (Word document, English + German): jufa-sop-pms.js, pictures sop-img/pms-*.jpg
//  B – Reception SOP – Check-in billing, keys, VIP, notes, room plan and availability (PDF): jufa-shiji-sop.js TEXTS.desk
//  C – Reception SOP – Groups, Meetings & Events and Room Planner (PDF): jufa-shiji-groups.js
// Every sub-heading of a document becomes its own wiki page with a task title ("How to cancel a reservation").
// When two documents describe the same task, the page shows both (the check-in SOP part under "At check-in").
// Pictures of B and C are placed after their paragraph (jufa-shiji-figs.js); A has them in the text already.
// Links between pages are written as (wiki:KEY) and turned into real links by jufa.js once ids exist.
const pms = require('./jufa-sop-pms');
const sop = require('./jufa-shiji-sop');
const grp = require('./jufa-shiji-groups');
const FIGS = require('./jufa-shiji-figs');
const T = (de, en) => ({ de, en });

const DOCS = [
  { code: 'A', key: 'pms', text: pms, figs: [],
    name: T('Rezeption-SOP – Shiji Daylight PMS', 'Reception SOP – Shiji Daylight PMS'),
    category: T('Shiji – Rezeption von A bis Z', 'Shiji – reception from A to Z'),
    why: T('Von Schichtbeginn, Reservierung und Check-in über Abrechnung und Check-out bis zum Tagesabschluss und den Berichten.',
      'From the start of the shift, booking and check-in through billing and check-out to the night audit and reports.') },
  { code: 'B', key: 'desk', text: sop.TEXTS.desk, figs: FIGS.desk,
    name: T('Rezeption-SOP – Check-in-Abrechnung, Schlüssel, VIP, Notizen, Zimmerplan und Verfügbarkeit', 'Reception SOP – Check-in billing, keys, VIP, notes, room plan and availability'),
    category: T('Check-in, Schlüssel, VIP & Zimmerplan', 'Check-in, keys, VIP & room plan'),
    why: T('Zahlungsart, Rechnung aufteilen, Schlüssel, VIP, Notizen, Zimmerplan, Verfügbarkeit, Kinder, Babybett und Frühstück.',
      'Payment method, splitting the bill, keys, VIP, notes, room plan, availability, children, baby cot and breakfast.') },
  { code: 'C', key: 'groups', text: grp.TEXTS, figs: FIGS.grp,
    name: T('Rezeption-SOP – Gruppen, Meetings & Events und Raumplaner', 'Reception SOP – Groups, Meetings & Events and Room Planner'),
    category: T('Gruppen, Tagungen & Raumplaner', 'Groups, meetings & room planner'),
    why: T('Gruppen anlegen, Kontingent und Zimmerliste, Gruppenabrechnung, Meetings & Events, Raumplaner, Gruppen-Check-out und Dokumente.',
      'Creating groups, room block and rooming list, group billing, meetings & events, room planner, group check-out and documents.') },
];

/* One line per page, in the order of the documents: part id(s) → title.
   Part id = document code + section number + "." + sub-heading number (1 = first sub-heading, or the whole
   section when it has none). The intro text of a section goes to its first part.
   join: further parts shown on the same page (their sub-heading stays as a heading on the page). */
const PAGES = [
  ['A1.1', 'So findest du dich in Shiji zurecht', 'How to find your way around Shiji'],
  ['A1.2', 'Was die Statuscodes bedeuten', 'What the status codes mean'],
  ['A2.1', 'So startest du deine Schicht', 'How to start your shift'],
  ['A3.1', 'So prüfst du die Verfügbarkeit', 'How to check availability'],
  ['A3.2', 'So legst du eine Reservierung an', 'How to create a reservation'],
  ['A4.1', 'So buchst du einen Walk-in-Gast und checkst ihn ein', 'How to book and check in a walk-in guest'],
  ['A5.1', 'So weist du den heutigen Anreisen Zimmer zu', "How to assign rooms to today's arrivals"],
  ['A5.2', 'So weist du ein Zimmer im Zimmerplaner zu', 'How to assign a room in the room planner'],
  ['A6.1', 'So checkst du einen Gast ein', 'How to check in a guest'],
  ['A6.2', 'So machst du einen Check-in rückgängig', 'How to undo a check-in'],
  ['A7.1', 'So änderst du etwas während des Aufenthalts (verlängern, Zimmerwechsel, mehr Gäste)', 'How to change a stay (extend, room move, more guests)'],
  ['A8.1', 'So öffnest du die Rechnung eines Gastes', "How to open a guest's bill", { join: ['B2.1'] }],
  ['A8.2', 'So meldest du dich an der Kasse an', 'How to log in as cashier', { join: ['B2.3'] }],
  ['A8.3', 'So liest und prüfst du die Rechnung', 'How to read and check the bill', { join: ['B2.2'] }],
  ['A8.4', 'So buchst du eine Leistung auf die Rechnung (z. B. Parken)', 'How to add a charge to a bill (e.g. parking)', { join: ['B2.5'] }],
  ['A8.5', 'So nimmst du eine Zahlung oder Anzahlung an', 'How to take a payment or deposit', { join: ['B2.4'] }],
  ['A8.6', 'So stornierst oder verschiebst du eine falsche Buchung', 'How to void or move a wrong posting', { join: ['B2.6'] }],
  ['A8.7', 'So druckst du eine Rechnung oder änderst den Rechnungsempfänger (Firmenrechnung)', 'How to print an invoice or update the invoice address (Firmenrechnung)', { join: ['B2.7'] }],
  ['A9.1', 'So checkst du einen Gast aus', 'How to check out a guest'],
  ['A9.2', 'Weitere Check-out-Arten (früh, mit offenem Konto, Null-Saldo)', 'Other ways to check out (early, open account, zero balance)'],
  ['A10.1', 'So stornierst du eine Reservierung', 'How to cancel a reservation'],
  ['A10.2', 'So gehst du mit No-Shows um', 'How to handle a no-show'],
  ['A11.1', 'So pflegst du Gastprofile und schützt Gastdaten (DSGVO)', 'How to look after guest profiles and protect guest data (GDPR)'],
  ['A12.1', 'So arbeitest du mit dem Housekeeping zusammen', 'How to work with housekeeping'],
  ['A13.1', 'So beendest du deine Schicht (Kasse schließen)', 'How to end your shift (close your cashier)'],
  ['A13.2', 'So machst du den Tagesabschluss (Night Audit)', 'How to run the night audit (Tagesabschluss)'],
  ['A14.1', 'Tastenkürzel in Shiji', 'Keyboard shortcuts in Shiji'],
  ['A14.2', 'Shiji-Begriffe Deutsch → Englisch', 'Shiji words German → English'],
  ['A15.1', 'So erzeugst und druckst du einen Bericht', 'How to run and print a report'],
  ['A15.2', 'Welche Berichte die Rezeption braucht', 'Which reports reception needs'],
  ['A15.3', 'So ermittelst du den F&B-Umsatz eines Monats', 'How to get the F&B revenue for a month'],

  ['B1.1', 'So öffnest du das Check-in-Fenster und prüfst den Preis', 'How to open the check-in screen and check the price'],
  ['B1.2', 'So erfasst du die Zahlungsart des Gastes', "How to add the guest's payment method"],
  ['B1.3', 'So teilst du die Rechnung auf (z. B. Zimmer an die Firma, Extras an den Gast)', 'How to split the bill (e.g. room to the company, extras to the guest)'],
  ['B3.1', 'So erstellst du einen Zimmerschlüssel', 'How to make a room key', { join: ['B3.2'] }],
  ['B4.1', 'So markierst du einen Gast als VIP', 'How to mark a guest as VIP', { join: ['B4.2'] }],
  ['B5.1', 'So schreibst du eine Notiz zur Reservierung', 'How to add a note to a reservation'],
  ['B5.2', 'So legst du einen Alarm an', 'How to add an alert'],
  ['B5.3', 'So legst du eine Aufgabe an (z. B. Geburtstag, Babybett)', 'How to add a task (e.g. birthday, baby cot)'],
  ['B6.1', 'So liest du den Zimmerplaner', 'How to read the room planner', { join: ['B6.2'] }],
  ['B6.3', 'So filterst du den Zimmerplaner', 'How to filter the room planner', { join: ['B6.4'] }],
  ['B6.5', 'So nutzt du den Zimmerplaner für Upgrades und Verlängerungen', 'How to use the room planner for upgrades and extensions'],
  ['B7.1', 'So bietest du einem Gast einen Aufenthalt an (Preise für Daten)', 'How to quote a stay (prices for dates)'],
  ['B7.2', 'So siehst du die Verfügbarkeit der nächsten Wochen', 'How to see availability for the weeks ahead'],
  ['B8.1', 'So fügst du ein Kind oder Baby hinzu', 'How to add a child or infant'],
  ['B8.2', 'So buchst du ein Babybett', 'How to book a baby cot'],
  ['B8.3', 'So schreibst du eine Notiz für das Housekeeping', 'How to write a note for housekeeping'],
  ['B8.4', 'So fügst du Frühstück oder ein anderes Extra hinzu', 'How to add breakfast or another extra'],

  ['C1.1', 'So findest du eine Gruppe', 'How to find a group'],
  ['C1.2', 'So liest du die Gruppenliste und ihr ⋮-Menü', 'How to read the group list and its ⋮ menu', { join: ['C1.3'] }],
  ['C2.1', 'So legst du eine Gruppenbuchung an', 'How to create a group booking'],
  ['C2.2', 'So legst du das Zimmerkontingent einer Gruppe an (Zimmer Grid)', "How to set up a group's room block (Zimmer Grid)"],
  ['C2.3', 'So bestätigst du eine Gruppe an die organisierende Person', 'How to confirm a group to the organiser'],
  ['C3.1', 'So machst du eine schnelle Gruppenbuchung', 'How to make a quick group booking'],
  ['C4.1', 'So änderst du das Kontingent einer Gruppe', "How to change a group's room block"],
  ['C4.2', 'So rufst du Zimmer für eine Gruppe ab (Zimmerliste)', 'How to pick up rooms for a group (rooming list)'],
  ['C4.3', 'So änderst du viele Gruppenzimmer auf einmal', 'How to change many group rooms at once'],
  ['C4.4', 'So checkst du eine Gruppe am Anreisetag ein', 'How to check in a group on arrival day'],
  ['C5.1', 'So prüfst du die Verfügbarkeit für Gruppen', 'How to check availability for groups'],
  ['C6.1', 'So klärst du vor der Anreise, wer was zahlt', 'How to agree who pays what before arrival'],
  ['C6.2', 'So leitest du Leistungen auf das Gruppenkonto', 'How to send charges to the group account'],
  ['C6.3', 'So öffnest du das Gruppenkonto', 'How to open the group account'],
  ['C6.4', 'So prüfst du Gruppenrechnungen während des Aufenthalts', 'How to check group bills during the stay'],
  ['C7.1', 'So findest du eine Meeting- oder Event-Buchung', 'How to find a meeting or event booking', { join: ['C7.2'] }],
  ['C7.3', 'So legst du eine Meeting- oder Event-Buchung an', 'How to create a meeting or event booking'],
  ['C7.4', 'So füllst du die Eventdetails aus', 'How to fill in the event details'],
  ['C7.5', 'So buchst du den Event-Umsatz', 'How to post event revenue'],
  ['C8.1', 'So liest du den Raumplaner für Tagungsräume', 'How to read the function room planner', { join: ['C8.2'] }],
  ['C8.3', 'So beantwortest du Fragen zu Tagungsräumen', 'How to answer questions about meeting rooms'],
  ['C9.1', 'So bereitest du den Gruppen-Check-out am Vorabend vor', 'How to prepare a group check-out the evening before'],
  ['C9.2', 'So checkst du eine Gruppe am Abreisetag aus', 'How to check out a group on departure day'],
  ['C9.3', 'So funktionieren Stichtag und Freigabe von Gruppenzimmern', 'How cut-off and release of group rooms work'],
  ['C10.1', 'So erstellst du ein Angebot, eine Bestätigung oder einen Vertrag', 'How to make an offer, confirmation or contract letter'],
  ['C10.2', 'So läuft ein Gruppenvertrag ab', 'How a group contract works step by step'],
  ['C10.3', 'So erstellst du eine Proforma-Rechnung', 'How to make a proforma invoice'],
  ['C10.4', 'So erstellst du die Endrechnung', 'How to make the final invoice', { join: ['C10.5'] }],
  ['C11.1', 'Wie Grid und Namensliste zusammenspielen', 'How the grid and the name list work together'],
  ['C11.2', 'So änderst du das Grid für viele Nächte auf einmal', 'How to change the grid for many nights at once'],
  ['C11.3', 'So prüfst du eine Namensliste', 'How to check a name list'],
  ['C11.4', 'So trägst du viele Namen auf einmal ein', 'How to add many names at once'],
];

/** "## 3. Title\n\nblock\n\nblock" → [{ n, title, blocks }] (heading = block 0) */
const splitSections = md => md.split(/\n(?=## \d+\. )/).filter(s => /^## \d+\. /.test(s.trim())).map(s => {
  const blocks = s.trim().split(/\n\s*\n/);
  const m = blocks[0].match(/^## (\d+)\. (.+)$/);
  return { n: Number(m[1]), title: m[2].trim(), blocks };
});

/** a sub-heading: "### Title", a line that is only bold, or a bold first line followed by a list */
function subHead(b) {
  const h = b.match(/^### (.+)/);
  if (h) return { title: h[1].trim(), rest: b.split('\n').slice(1).join('\n') };
  const lines = b.split('\n'), k = lines[0].match(/^\*\*([^*]+)\*\*(.*)$/);
  if (!k) return null;
  const tail = k[2].trim();
  if (!tail || (lines.length > 1 && !/[:.]$/.test(k[1]) && !tail.startsWith(':')))
    return { title: k[1].trim(), rest: [tail, lines.slice(1).join('\n')].filter(Boolean).join('\n\n') };
  return null;
}

/** all parts of one document in one language: id → { section, head, blocks } */
function parts(doc, lang) {
  const secs = splitSections(doc.text[lang]);
  const figs = {};
  for (const [file, n, after, en, de] of doc.figs) {
    const cap = (lang === 'de' ? de : en).replace(/[[\]]/g, '');
    ((figs[n] = figs[n] || {})[after] = figs[n][after] || []).push(`![${cap}](/api/sopimg/${file})\n*${cap}*`);
  }
  const out = {};
  for (const s of secs) {
    const list = [];
    let cur = { head: '', blocks: [] };
    s.blocks.forEach((b, i) => {
      if (i === 0) return;
      const h = subHead(b);
      if (h) {
        // a short intro goes with the first sub-heading; steps or pictures before it are a task of their own
        const own = cur.head || list.length || cur.blocks.some(x => /^\s*(\d+\.|-) |!\[/m.test(x));
        if (own) list.push(cur);
        cur = { head: h.title, blocks: own ? [] : cur.blocks };
        if (h.rest) cur.blocks.push(h.rest);
      } else cur.blocks.push(b);
      for (const f of (figs[s.n] || {})[i] || []) cur.blocks.push(f);
    });
    list.push(cur);
    list.forEach((p, i) => { out[`${doc.code}${s.n}.${i + 1}`] = { section: s, head: p.head, blocks: p.blocks }; });
  }
  return out;
}

const pageKey = id => 'howto-' + id.toLowerCase().replace('.', '-');
const docOf = id => DOCS.find(d => d.code === id[0]);

let cache;
/** the pages with title, body (both languages), document and source section */
function build() {
  if (cache) return cache;
  const P = { de: {}, en: {} };
  for (const d of DOCS) for (const lang of ['de', 'en']) Object.assign(P[lang], parts(d, lang));
  for (const id of Object.keys(P.en)) if (!P.de[id]) throw new Error('No German text for part ' + id);
  const used = new Set();
  const L = {
    de: { from: (doc, s) => `${doc.name.de}, Abschnitt ${s.n} „${s.title}“`, src: 'Quelle', checkin: 'Beim Check-in' },
    en: { from: (doc, s) => `${doc.name.en}, section ${s.n} "${s.title}"`, src: 'Source', checkin: 'At check-in' },
  };
  const pages = PAGES.map(([id, de, en, opt = {}], i) => {
    const ids = [id, ...(opt.join || [])];
    for (const x of ids) { if (!P.en[x]) throw new Error('Unknown SOP part ' + x); if (used.has(x)) throw new Error('SOP part used twice ' + x); used.add(x); }
    const doc = docOf(id);
    const body = lang => ids.map((x, j) => {
      const p = P[lang][x];
      const text = p.blocks.join('\n\n');
      if (!j) return text;
      // another document (the check-in SOP) gets its own heading; a further sub-heading of the same document keeps its own
      return x[0] !== id[0] ? `## ${L[lang].checkin}\n\n${text}` : `## ${p.head}\n\n${text}`;
    }).join('\n\n');
    const src = lang => ids.map(x => L[lang].from(docOf(x), P[lang][x].section)).filter((v, k, a) => a.indexOf(v) === k).join(' · ').replace(/^/, L[lang].src + ': ');
    return { id, key: pageKey(id), order: i + 1, doc, title: T(de, en), body: T(body('de'), body('en')), source: T(src('de'), src('en')) };
  });
  const missing = Object.keys(P.en).filter(x => !used.has(x));
  if (missing.length) throw new Error('SOP parts without a page: ' + missing.join(', '));
  return (cache = pages);
}

/** one wiki page per task, with "previous / next" inside its document */
function wiki() {
  const pages = build();
  return pages.map(p => {
    const same = pages.filter(x => x.doc === p.doc), i = same.indexOf(p), prev = same[i - 1], next = same[i + 1];
    const nav = lang => [prev ? `← [${prev.title[lang]}](wiki:${prev.key})` : '', next ? `[${next.title[lang]}](wiki:${next.key}) →` : ''].filter(Boolean).join(' · ');
    const body = lang => `${p.body[lang]}\n\n---\n\n*${p.source[lang]}*${nav(lang) ? '\n\n' + nav(lang) : ''}`;
    return { key: p.key, order: p.order, category: p.doc.category.de, requireRead: false, departments: [], title: p.title, body: T(body('de'), body('en')) };
  });
}

// short tests per document (questions written from the SOP texts); the Shiji exam has its own
const PICK = { A: { s: [0, 1, 2, 3, 4, 5, 14, 15, 18, 19, 20, 21], g: [14, 15] }, B: { s: [6, 7, 8, 9, 10, 11, 12, 13, 16, 17], g: [11, 12, 13] }, C: { s: [], g: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] } };

/** one course per document: a lesson per page and a short test */
function courses() {
  const sq = sop.questions(), gq = grp.questions(), pages = build();
  return DOCS.map(d => {
    const list = pages.filter(p => p.doc === d);
    return {
      key: 'course-' + d.key, published: true, mandatory: false, validMonths: 0, departments: ['Rezeption', 'Nachtaudit', 'Reservierung'],
      title: d.name,
      description: T(`${d.why.de} ${list.length} Lektionen – eine pro Aufgabe, mit Bildern aus Shiji. Kurztest mit Erklärungen, Bestehensgrenze 80 %.`,
        `${d.why.en} ${list.length} lessons – one per task, with pictures from Shiji. Short test with explanations, pass mark 80 %.`),
      lessons: list.map(p => ({
        title: p.title,
        body: T(`# ${p.title.de}\n\n${p.body.de}\n\n> Diese Lektion ist die Wiki-Seite [${p.title.de}](wiki:${p.key}) – dort findest du sie an der Rezeption schnell wieder.`,
          `# ${p.title.en}\n\n${p.body.en}\n\n> This lesson is the wiki page [${p.title.en}](wiki:${p.key}) – find it there quickly at the desk.`),
      })),
      exam: { passMark: 80, drawCount: 0, questions: [...PICK[d.code].s.map(i => sq[i]), ...PICK[d.code].g.map(i => gq[i])] },
    };
  });
}

/** wiki start page: one area per document */
const areas = () => DOCS.map(d => ({ name: d.category.de, desc: T(`${d.why.de} Eine Seite pro Aufgabe.`, `${d.why.en} One page per task.`), categories: [d.category.de] }));

/** (wiki:key) → (#/wiki/<id>) once the pages have ids */
const linkWiki = (text, w) => String(text || '').replace(/\(wiki:([a-z0-9-]+)\)/g, (m, k) => `(#/wiki/${w(k)})`);

module.exports = { wiki, courses, areas, linkWiki, build, pageKey, CATEGORIES: DOCS.map(d => d.category.de), DOCS };
