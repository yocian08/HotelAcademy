// General SOPs for 4/5-star hotels, by department (German + English).
// System-neutral: they describe good practice, not a specific PMS.
// Entry format: [code, categoryKey, titleDe, titleEn, goalDe, goalEn, stepsDe[], stepsEn[], tipsDe[], tipsEn[]]
const T = (de, en) => ({ de, en });

const CATS = {
  fo: ['SOP Rezeption', 'SOP Front office'],
  res: ['SOP Reservierung & Telefon', 'SOP Reservations & phone'],
  guest: ['SOP Gästeumgang', 'SOP Dealing with guests'],
  con: ['SOP Concierge & Gästeservice', 'SOP Concierge & guest services'],
  hk: ['SOP Housekeeping', 'SOP Housekeeping'],
  fb: ['SOP Restaurant, Frühstück & Bar', 'SOP Restaurant, breakfast & bar'],
  kit: ['SOP Küche & Hygiene', 'SOP Kitchen & hygiene'],
  tech: ['SOP Technik', 'SOP Maintenance'],
  sec: ['SOP Sicherheit & Notfälle', 'SOP Safety & emergencies'],
  spa: ['SOP Spa & Freizeit', 'SOP Spa & leisure'],
  ev: ['SOP Veranstaltungen & Gruppen', 'SOP Events & groups'],
  mgmt: ['SOP Führung & Qualität', 'SOP Leadership & quality'],
};

// Where the same task is done in Shiji: section of the reception SOPs (M = main SOP, D = check-in SOP).
const SHIJI = {
  'FO-102': ['M6', 'D1', 'D2', 'D3'], 'FO-103': ['M9'], 'FO-104': ['M4'], 'FO-105': ['M6', 'M12'], 'FO-106': ['D7'], 'FO-107': ['M7', 'D3'],
  'FO-108': ['D3'], 'FO-109': ['M8', 'M13'], 'FO-110': ['D1', 'M8'], 'FO-111': ['M2', 'M13'], 'FO-112': ['D4'], 'FO-113': ['M6', 'M11'],
  'FO-115': ['D5'], 'FO-117': ['M13'], 'FO-118': ['D6', 'M9'],
  'RES-101': ['M3', 'D7'], 'RES-102': ['M3'], 'RES-103': ['M7'], 'RES-104': ['M10'], 'RES-109': ['D7'], 'RES-111': ['D1', 'D2'], 'RES-112': ['D7'],
  'GU-107': ['M11', 'D5'], 'GU-110': ['D4', 'D5'], 'HK-105': ['M12'],
};
let titles;
const sopTitles = () => titles || (titles = Object.fromEntries(require('./jufa-shiji-sections').wiki().map(p => [p.key, p.title])));
const shijiRef = (code, de) => {
  const refs = SHIJI[code];
  if (!refs) return '';
  // M = Rezeption-SOP A (Shiji Daylight PMS), D = Rezeption-SOP B (check-in, keys, VIP, room plan); (wiki:key) becomes a link in jufa.js.
  const link = r => { const key = `${r[0] === 'M' ? 'sop-pms' : 'sop-desk'}-${r.slice(1)}`; return `[SOP ${sopTitles()[key][de ? 'de' : 'en']}](wiki:${key})`; };
  return `\n## ${de ? 'So geht es in Shiji' : 'How to do it in Shiji'}\n${refs.map(r => `- ${link(r)}`).join('\n')}\n`;
};

function page([code, cat, tDe, tEn, gDe, gEn, sDe, sEn, xDe = [], xEn = []], k) {
  const body = (title, goal, steps, tips, de) => `# ${code} · ${title}

**${de ? 'Ziel' : 'Goal'}:** ${goal}

## ${de ? 'Ablauf' : 'Procedure'}
${steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}
${tips.length ? `\n## ${de ? 'Gut zu wissen' : 'Good to know'}\n${tips.map(x => `- ${x}`).join('\n')}\n` : ''}${shijiRef(code, de)}
> ${de ? 'Allgemeiner Standard für 4- und 5-Sterne-Häuser. Hausspezifische Regeln (Zeiten, Preise, Zuständigkeiten) gehen vor – im Zweifel die Führungskraft fragen.' : 'General standard for 4- and 5-star hotels. House-specific rules (times, prices, responsibilities) take priority – if in doubt ask your manager.'}`;
  return {
    key: 'sop-' + code.toLowerCase(), order: 200 + k, category: CATS[cat][0], departments: [],
    title: T(`${code} ${tDe}`, `${code} ${tEn}`),
    body: T(body(tDe, gDe, sDe, xDe, true), body(tEn, gEn, sEn, xEn, false)),
  };
}

function wiki() {
  const all = [...require('./jufa-sops-1'), ...require('./jufa-sops-2'), ...require('./jufa-sops-3'), ...require('./jufa-sops-4'), ...require('./jufa-sops-5')];
  const pages = all.map(page);
  // overview page with links by department
  const byCat = Object.keys(CATS).map(c => [c, all.filter(e => e[1] === c)]).filter(([, l]) => l.length);
  const idx = de => `# ${de ? `SOP-Übersicht: ${all.length} Standards für 4- und 5-Sterne-Hotels` : `SOP overview: ${all.length} standards for 4- and 5-star hotels`}

${de ? 'Allgemeine Standardarbeitsanweisungen für alle Abteilungen – vom Telefonat bis zum Feueralarm. Sie gelten unabhängig vom verwendeten System. Suche im Wiki nach einem Stichwort (z. B. „Telefon“, „Beschwerde“, „Allergie“), um die passende SOP zu finden.' : 'General standard operating procedures for every department – from the phone call to the fire alarm. They apply whatever system you use. Search the wiki for a keyword (e.g. “phone”, “complaint”, “allergy”) to find the right SOP.'}

${byCat.map(([c, l]) => `## ${CATS[c][de ? 0 : 1]} (${l.length})\n${l.map(e => `- **${e[0]}** ${de ? e[2] : e[3]}`).join('\n')}`).join('\n\n')}`;
  return [{ key: 'sop-index', order: 199, category: 'SOPs', requireRead: false, title: T('SOP-Übersicht: Standards nach Abteilung', 'SOP overview: standards by department'), body: T(idx(true), idx(false)) }, ...pages];
}

module.exports = { wiki, CATS };
