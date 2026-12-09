// Puts the full wiki content, diagrams and photos into the training lessons of the JUFA template,
// so trainees don't have to look things up in the wiki.
//
// Photos: save a file as public/img/photos/<id>.png (or .jpg/.jpeg/.webp) and load the template again –
// it then appears in every lesson that lists it. Missing photos are simply left out.
// The trainer-only wiki page "Fotos für die Schulung" lists what is still missing.
const fs = require('fs');
const path = require('path');
const IMG = path.join(__dirname, '..', '..', 'public', 'img');
const T = (de, en) => ({ de, en });

/* ---------- photo catalogue (what to photograph / screenshot) ---------- */
// id: [German description, English description, hint]
const PHOTOS = {
  // Shiji screenshots – from the training environment (UAT), never with real guest data
  'shiji-dashboard': ['Empfangs-Dashboard mit Anreisen, Abreisen und In-House', 'Front Desk Dashboard with arrivals, departures and in-house', 'Shiji'],
  'shiji-profile-search': ['Profilsuche mit Ergebnisliste', 'Profile search with result list', 'Shiji'],
  'shiji-availability': ['Verfügbarkeitsabfrage mit Kategorien und Raten', 'Availability inquiry with room types and rates', 'Shiji'],
  'shiji-reservation': ['Reservierung: Detailansicht mit Notizen und Garantie', 'Reservation details with notes and guarantee', 'Shiji'],
  'shiji-checkin': ['Check-in-Dialog mit Meldedaten', 'Check-in dialog with registration data', 'Shiji'],
  'shiji-room-assign': ['Zimmer zuweisen bzw. Zimmerplaner', 'Assign room / room planner', 'Shiji'],
  'shiji-queue': ['Gast in der Warteschlange', 'Guest in the queue', 'Shiji'],
  'shiji-task': ['Aufgabe anlegen im Task Manager', 'Creating a task in the Task Manager', 'Shiji'],
  'shiji-folio': ['Konto/Folio mit Buchungen', 'Account/folio with postings', 'Shiji'],
  'shiji-payment': ['Zahlung buchen (Kartenterminal)', 'Posting a payment (card terminal)', 'Shiji'],
  'shiji-invoice': ['Zahlung/Begleichung – Rechnung (Gesamtsaldo mit Steuern 0,00)', 'Zahlung/Begleichung (settle) – invoice (total balance with taxes 0.00)', 'Shiji'],
  'shiji-deposit': ['Anzahlung buchen', 'Posting a deposit', 'Shiji'],
  'shiji-cashier-close': ['Kasse schließen', 'Closing the cashier', 'Shiji'],
  'shiji-lost-postings': ['Lost-Postings-Konto', 'Lost postings account', 'Shiji'],
  'shiji-hk-status': ['Housekeeping-Ansicht mit Zimmerstatus', 'Housekeeping view with room status', 'Shiji'],
  'shiji-group': ['Gruppenbuchung mit Zimmer Grid', 'Group booking with room grid', 'Shiji'],
  'shiji-routing': ['Abrechnungsanweisung (Routing) auf Master-PM-Konto', 'Billing instruction (routing) to the master PM account', 'Shiji'],
  'shiji-me': ['Meeting & Event-Buchung mit Schulraten', 'Meeting & Event booking with school rates', 'Shiji'],
  'shiji-freiplatz': ['Freiplatz als Minusbetrag gebucht', 'Free place posted as a negative amount', 'Shiji'],
  'shiji-eod-dashboard': ['Tagesabschluss-Dashboard: Bereitschaft prüfen (rot/orange)', 'Tagesabschluss-Dashboard: Bereitschaft prüfen (check readiness; red/orange)', 'Shiji'],
  'shiji-eod-pos': ['POS-Konten im Kassenwesen-Dashboard', 'POS accounts in the cashiering dashboard', 'Shiji'],
  'evo-vorgang': ['EVO Payments: Vorgang anlegen (ohne echte Kartendaten)', 'EVO Payments: create transaction (no real card data)', 'Shiji'],
  'evo-result': ['EVO Payments: Ergebnis grün/rot', 'EVO Payments: result green/red', 'Shiji'],
  'shiji-reports': ['Berichte: Anreise detailliert, Tagesinformationsbericht', 'Reports: arrivals detailed, daily information report', 'Shiji'],
  // photos of the hotel
  'hotel-reception': ['Rezeptionsarbeitsplatz aufgeräumt (Clean Desk)', 'Tidy front desk workstation (clean desk)', 'Hotel'],
  'hotel-terminal': ['Kartenterminal an der Rezeption', 'Card terminal at the front desk', 'Hotel'],
  'hotel-keycard': ['Schlüsselkarten-Codierer', 'Key card encoder', 'Hotel'],
  'hotel-safe': ['Tresor bzw. Drop-Safe', 'Safe / drop safe', 'Hotel'],
  'hotel-shredder': ['Aktenvernichter bzw. Datenschutzbox', 'Shredder / confidential waste box', 'Hotel'],
  'hotel-fire-panel': ['Brandmeldezentrale', 'Fire alarm panel', 'Hotel'],
  'hotel-escape-plan': ['Flucht- und Rettungsplan', 'Escape and rescue plan', 'Hotel'],
  'hotel-assembly': ['Sammelplatz', 'Assembly point', 'Hotel'],
  'hotel-extinguisher': ['Feuerlöscher und Erste-Hilfe-Kasten (Standort)', 'Fire extinguisher and first-aid kit (location)', 'Hotel'],
};
const photoFile = id => ['png', 'jpg', 'jpeg', 'webp'].map(x => `${id}.${x}`).find(f => fs.existsSync(path.join(IMG, 'photos', f)));

const DIAGRAMS = {
  reservation: T('Reservierung anlegen', 'Creating a reservation'), checkin: T('Check-in', 'Check-in'), checkout: T('Check-out', 'Check-out'),
  roomstatus: T('Zimmerstatus', 'Room status'), eod: T('Tagesabschluss', 'End of day'), night: T('Nachtaudit NA-001 bis NA-008', 'Night audit NA-001 to NA-008'),
  complaint: T('Beschwerden lösen – 7 Schritte', 'Resolving complaints – 7 steps'), fire: T('Feueralarm und Evakuierung', 'Fire alarm and evacuation'),
  breach: T('Datenpanne – was tun?', 'Data breach – what to do?'), vcc: T('VCC abbuchen', 'Charging a VCC'), cashier: T('Kasse in der Schicht', 'Cashier during the shift'), group: T('Gruppenanreise vorbereiten', 'Preparing a group arrival'),
};

/* ---------- what goes into which lesson ---------- */
// course key → lesson title (German, start of title) → { wiki: [key | [key, [section prefixes]]], dia: [...], photos: [...], menu: true }
const PLAN = {
  shiji6: {
    'Modul 1': { wiki: ['shiji-overview'], photos: ['shiji-dashboard'] },
    'Modul 2': { wiki: ['profiles', 'reservations'], dia: ['reservation'], photos: ['shiji-profile-search', 'shiji-availability', 'shiji-reservation'] },
    'Modul 3': { wiki: ['checkin', 'rooms'], dia: ['checkin'], photos: ['shiji-checkin', 'shiji-room-assign', 'shiji-queue'] },
    'Modul 4': { wiki: ['deposits', 'cashier'], dia: ['checkout', 'cashier'], photos: ['shiji-folio', 'shiji-payment', 'shiji-invoice', 'shiji-cashier-close'] },
    'Modul 5': { wiki: ['night-rules', 'eod'], dia: ['night', 'eod'], photos: ['shiji-eod-dashboard', 'shiji-eod-pos'] },
    'Modul 6': { wiki: ['schools', 'freiplatz', 'me'], dia: ['group'], photos: ['shiji-group', 'shiji-me', 'shiji-freiplatz'] },
  },
  basic: {
    'Modul 1:': { wiki: ['shiji-overview'], menu: true, photos: ['shiji-dashboard'] },
    'Modul 2:': { wiki: ['profiles'], photos: ['shiji-profile-search'] },
    'Modul 3:': { wiki: ['reservations'], dia: ['reservation'], photos: ['shiji-availability', 'shiji-reservation'] },
    'Modul 4:': { wiki: ['checkin'], dia: ['checkin'], photos: ['shiji-checkin', 'hotel-keycard'] },
    'Modul 5:': { wiki: ['rooms', 'small-tasks'], photos: ['shiji-room-assign', 'shiji-task'] },
    'Modul 6:': { wiki: ['deposits', 'vcc'], dia: ['cashier', 'vcc'], photos: ['shiji-folio', 'shiji-deposit', 'hotel-terminal', 'evo-vorgang', 'evo-result'] },
    'Modul 7:': { wiki: ['cashier', 'sop-fo-103'], dia: ['checkout'], photos: ['shiji-payment', 'shiji-invoice'] },
    'Modul 8:': { wiki: ['hk-logic'], dia: ['roomstatus'], photos: ['shiji-hk-status'] },
    'Modul 9:': { wiki: ['me', 'sop-ev-102'], dia: ['group'], photos: ['shiji-group', 'shiji-routing'] },
    'Modul 10:': { wiki: ['eod', 'sop-fo-111'], dia: ['eod'], photos: ['shiji-eod-dashboard', 'shiji-reports'] },
    'Modul 11:': { wiki: [] },
    'Modul 12:': { wiki: ['outage'] },
  },
  schools: {
    'Gruppenblock': { wiki: [['schools', ['1.', '2.', '3.', '4.', '8.']]], dia: ['group'], photos: ['shiji-group', 'shiji-routing'] },
    'Zusatzverpflegung': { wiki: [['schools', ['5.']], 'me'], photos: ['shiji-me'] },
    'Kids-Only': { wiki: [['schools', ['6.', '7.']]] },
    'Freiplatz': { wiki: ['freiplatz'], photos: ['shiji-freiplatz'] },
  },
  eod: {
    'End of Day': { wiki: ['eod'], dia: ['eod'], photos: ['shiji-eod-dashboard', 'shiji-eod-pos'] },
    'Kasse': { wiki: ['cashier', 'deposits'], dia: ['cashier'], photos: ['shiji-cashier-close', 'shiji-lost-postings', 'shiji-deposit', 'hotel-safe'] },
  },
  academy: {
    'Modul 01': { wiki: ['ac-basics'], dia: ['fire'], photos: ['hotel-escape-plan', 'hotel-assembly'] },
    'Modul 02': { wiki: ['ac-fo', 'sop-fo-101', 'sop-res-106'], photos: ['hotel-reception'] },
    'Modul 03': { wiki: ['shiji-overview', 'ac-shiji'], menu: true, photos: ['shiji-dashboard'] },
    'Modul 04': { wiki: ['sop-res-101', 'sop-res-103', 'sop-res-104', 'sop-res-108'], dia: ['reservation'], photos: ['shiji-availability', 'shiji-reservation'] },
    'Modul 05': { wiki: ['sop-fo-102', 'sop-fo-113'], dia: ['checkin'], photos: ['shiji-checkin', 'hotel-keycard'] },
    'Modul 06': { wiki: ['sop-fo-103'], dia: ['checkout'], photos: ['shiji-folio', 'shiji-invoice'] },
    'Modul 07': { wiki: ['sop-fo-109', 'sop-fo-110', 'cashier', 'vcc'], dia: ['cashier', 'vcc'], photos: ['shiji-payment', 'hotel-terminal', 'hotel-safe'] },
    'Modul 08': { wiki: ['ac-hk', 'hk-logic'], dia: ['roomstatus'], photos: ['shiji-hk-status', 'shiji-task'] },
    'Modul 09': { wiki: ['sop-ev-102'], dia: ['group'], photos: ['shiji-group', 'shiji-routing'] },
    'Modul 10': { wiki: ['sop-gu-101', 'ac-scenarios'], dia: ['complaint'] },
    'Modul 11': { wiki: ['ac-night', 'eod'], dia: ['night', 'eod'], photos: ['shiji-eod-dashboard'] },
    'Modul 12': { wiki: ['ac-programme', 'outage'] },
  },
  annual: {
    'Sicherheit': { wiki: ['ac-legal', ['ac-night', ['NA-006', 'NA-007']], 'sop-sec-101'], dia: ['fire', 'breach'], photos: ['hotel-fire-panel', 'hotel-escape-plan', 'hotel-assembly', 'hotel-extinguisher', 'hotel-shredder'] },
  },
  gdpr: {
    'Lektion 2': { photos: ['hotel-reception', 'hotel-shredder'] },
    'Lektion 3': { dia: ['breach'] },
  },
};

/* ---------- helpers ---------- */
const strip = s => String(s || '').trim();
/** Wiki body without its H1, headings one level deeper; optionally only the ## sections starting with given prefixes. */
function wikiPart(body, sections) {
  let lines = String(body || '').split('\n');
  if (/^#\s/.test(lines[0] || '')) lines = lines.slice(1);
  if (sections) {
    const keep = []; let on = false;
    for (const l of lines) {
      const h2 = l.match(/^##\s+(.*)/);
      if (h2) on = sections.some(p => h2[1].trim().startsWith(p));
      if (on) keep.push(l);
    }
    lines = keep;
  }
  return lines.map(l => l.replace(/^(#{1,5})(\s)/, '#$1$2')).join('\n').trim();
}
const LABEL = { de: { wiki: 'Aus dem Wiki', note: 'Die Inhalte der passenden Wiki-Seiten stehen unten in dieser Lektion.', photos: 'So sieht es aus' },
  en: { wiki: 'From the wiki', note: 'The content of the matching wiki pages is below in this lesson.', photos: 'What it looks like' } };
// sentences that only pointed to the wiki
const POINTERS = {
  de: [/^Wiki:.*$/gm, /^Lies im Wiki .*$/gm, /\s*und lies im Wiki: \*[^*]+\*\./g, /\s*\(Wiki \*[^*]+\*\)/g],
  en: [/^Wiki:.*$/gm, /^Read in the wiki .*$/gm, /\s*and read (?:in )?the wiki(?: page)?: \*[^*]+\*\./gi, /\s*\((?:see )?wiki \*[^*]+\*\)/gi],
};

/**
 * @param courses template courses (with key, lessons with title/body {de,en})
 * @param W wiki pages (with key)
 * @returns { courses, used } – used = Map(photoId → [lesson titles]) for the photo list
 */
function enrich(courses, W) {
  const used = new Map();
  const page = k => { const p = W.find(w => w.key === k); if (!p) throw new Error('lesson extras: unknown wiki key ' + k); return p; };
  for (const c of courses) {
    const plan = PLAN[c.key]; if (!plan) continue;
    for (const l of c.lessons) {
      const entry = Object.entries(plan).find(([prefix]) => strip(l.title.de).startsWith(prefix) || strip(l.title.de).includes(prefix));
      if (!entry) continue;
      const cfg = entry[1];
      for (const id of cfg.photos || []) { if (!PHOTOS[id]) throw new Error('unknown photo ' + id); used.set(id, [...(used.get(id) || []), `${c.title.de} → ${l.title.de}`]); }
      const body = {};
      for (const lang of ['de', 'en']) {
        let b = String(l.body[lang] || l.body.de || '');
        const refs = (cfg.wiki || []).map(r => (Array.isArray(r) ? { p: page(r[0]), s: r[1] } : { p: page(r) }));
        if (refs.length) {
          const before = b;
          for (const re of POINTERS[lang]) b = b.replace(re, '');
          if (b !== before) b = b.trim() + `\n\n> ${LABEL[lang].note}`;
        }
        const parts = [b.trim()];
        if (cfg.menu) parts.push(`![${lang === 'de' ? 'Shiji-Hauptmenü' : 'Shiji main menu'}](/img/shiji-hauptmenu.png)`);
        for (const d of cfg.dia || []) parts.push(`![${DIAGRAMS[d][lang]}](/img/diagrams/${d}-${lang}.svg)`);
        const pics = (cfg.photos || []).map(id => [id, photoFile(id)]).filter(([, f]) => f);
        if (pics.length) parts.push(`### ${LABEL[lang].photos}\n\n` + pics.map(([id, f]) => `![${PHOTOS[id][lang === 'de' ? 0 : 1]}](/img/photos/${f})\n*${PHOTOS[id][lang === 'de' ? 0 : 1]}*`).join('\n\n'));
        for (const { p, s } of refs) {
          const title = p.title[lang] || p.title.de;
          const content = wikiPart(p.body[lang] || p.body.de, s);
          if (content) parts.push(`---\n\n## ${LABEL[lang].wiki}: ${title}\n\n${content}`);
        }
        body[lang] = parts.filter(Boolean).join('\n\n');
      }
      l.body = body;
    }
  }
  return { courses, used };
}

/** Trainer-only wiki page: which photos exist and which are still needed. */
function photoPage(used) {
  const rows = lang => Object.entries(PHOTOS).map(([id, [de, en, kind]]) => {
    const f = photoFile(id);
    const where = (used.get(id) || []).length;
    return `| ${f ? (lang === 'de' ? 'vorhanden' : 'present') : (lang === 'de' ? '**fehlt**' : '**missing**')} | ${kind} | ${lang === 'de' ? de : en} | \`public/img/photos/${id}.png\` | ${where} |`;
  }).join('\n');
  const de = `# Fotos für die Schulung

Die Schulungslektionen zeigen Diagramme (bereits enthalten) und – sobald vorhanden – **Screenshots aus Shiji** und **Fotos aus dem Haus**. Fehlende Bilder werden einfach nicht angezeigt.

## So fügst du ein Bild hinzu
1. Screenshot bzw. Foto machen. **Shiji nur in der Schulungsumgebung (UAT)** – nie mit echten Gästedaten, Kartennummern oder Namen.
2. Datei genau so benennen wie in der Tabelle (\`.png\` oder \`.jpg\`) und in den Ordner \`public/img/photos\` der Plattform legen.
3. **Einstellungen → Vorlagen → JUFA Hotels → Vorlage laden.** Das Bild erscheint in allen Lektionen, die es verwenden.

## Liste
| Status | Art | Was zeigen | Dateiname | Lektionen |
|---|---|---|---|---|
${rows('de')}`;
  const en = `# Photos for the training

The training lessons show diagrams (already included) and – once available – **screenshots from Shiji** and **photos of the hotel**. Missing pictures are simply not shown.

## How to add a picture
1. Take the screenshot or photo. **Shiji only in the training environment (UAT)** – never with real guest data, card numbers or names.
2. Name the file exactly as in the table (\`.png\` or \`.jpg\`) and put it into the platform folder \`public/img/photos\`.
3. **Settings → Templates → JUFA Hotels → Load template.** The picture appears in every lesson that uses it.

## List
| Status | Type | What to show | File name | Lessons |
|---|---|---|---|---|
${rows('en')}`;
  return { key: 'photos-needed', order: 99, category: 'Trainer', managersOnly: true, requireRead: false, departments: [],
    title: T('Fotos für die Schulung (was noch fehlt)', 'Photos for the training (what is missing)'), body: T(de, en) };
}

module.exports = { enrich, photoPage, PHOTOS };
