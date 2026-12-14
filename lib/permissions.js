// Permission groups. Every user belongs to one group; a group is just a list of permissions.
// Groups can be created and edited under Settings → Permission groups.
const T = (de, en) => ({ de, en });

// The full catalogue. Keys are used in code; labels are shown in the group editor.
const PERMISSIONS = [
  { section: T('Lernen & Informationen', 'Learning & information'), items: [
    { key: 'wiki.view', label: T('Wiki lesen', 'Read the wiki') },
    { key: 'training.view', label: T('Kurse und Prüfungen', 'Courses and exams') },
    { key: 'practice.use', label: T('Übungsbildschirm', 'Practice screen') },
    { key: 'progress.view', label: T('Eigenen Fortschritt sehen', 'See own progress') },
    { key: 'daily.view', label: T('Eigene Tagesaufgaben', 'Own daily tasks') },
  ] },
  { section: T('Tagesbetrieb', 'Daily operations'), items: [
    { key: 'checklists.use', label: T('Checklisten ausfüllen und abzeichnen', 'Fill in and sign checklists') },
    { key: 'history.view', label: T('Schichtverlauf (alle PDFs) sehen', 'See shift history (all PDFs)') },
    { key: 'threads.view', label: T('Forum lesen', 'Read threads') },
    { key: 'threads.post', label: T('Im Forum schreiben', 'Post in threads') },
    { key: 'handover.use', label: T('Schichtübergabe lesen und schreiben', 'Read and write shift handovers') },
    { key: 'contacts.view', label: T('Kontaktbuch (Telefonnummern im Unternehmen)', 'Contact book (phone numbers within the company)') },
    { key: 'feedback.add', label: T('Gästefeedback erfassen (Lob, Beschwerden, Hinweise)', 'Record guest feedback (compliments, complaints, comments)') },
  ] },
  { section: T('Schulung betreuen', 'Training others'), items: [
    { key: 'people.view', label: T('Mitarbeitende und deren Fortschritt sehen', 'See staff and their progress') },
    { key: 'daily.manage', label: T('Tagesaufgaben erstellen und freigeben', 'Create and approve daily tasks') },
    { key: 'competencies.signoff', label: T('Kompetenzen abzeichnen', 'Sign off competencies') },
    { key: 'dashboard.view', label: T('Schulungs-Dashboard', 'Training dashboard') },
    { key: 'reports.view', label: T('Berichte herunterladen', 'Download reports') },
    { key: 'files.upload', label: T('Fotos, Videos, PDFs hochladen', 'Upload photos, videos, PDFs') },
    { key: 'wiki.trainer', label: T('Trainer-Seiten im Wiki sehen', 'See trainer-only wiki pages') },
    { key: 'feedback.view', label: T('Gästefeedback und Gäste-Erlebnis-Auswertung sehen', 'See guest feedback and guest experience insights') },
  ] },
  { section: T('Verwaltung', 'Management'), items: [
    { key: 'content.edit', label: T('Inhalte bearbeiten (Wiki-Seiten und Checklisten des eigenen Hotels)', 'Edit content (wiki pages and checklists of own hotel)') },
    { key: 'content.central', label: T('Zentrale Inhalte für alle Hotels bearbeiten (Kurse, Pläne, Touren, Kompetenzen, gemeinsame Seiten)', 'Edit central content for all hotels (courses, plans, tours, competencies, shared pages)') },
    { key: 'hotels.all', label: T('Alle Hotels sehen und wechseln (Zentrale / Regionalleitung)', 'See and switch between all hotels (head office / regional)') },
    { key: 'people.manage', label: T('Mitarbeitende anlegen und bearbeiten', 'Add and edit staff') },
    { key: 'contacts.manage', label: T('Kontaktbuch pflegen', 'Keep the contact book up to date') },
    { key: 'feedback.manage', label: T('Gästefeedback bearbeiten, zuweisen, importieren und Maßnahmen planen', 'Edit, assign and import guest feedback and plan improvement actions') },
    { key: 'info.manage', label: T('Tagesinfo (WICHTIG / MUST READ) und Veranstaltungen pflegen', 'Manage daily information (IMPORTANT / MUST READ) and events') },
    { key: 'threads.moderate', label: T('Forum moderieren (anheften, sperren, löschen)', 'Moderate threads (pin, lock, delete)') },
    { key: 'qualification.approve', label: T('Qualifikationen freigeben', 'Approve qualifications') },
    { key: 'audit.view', label: T('Protokoll sehen', 'See the audit log') },
    { key: 'settings.manage', label: T('Einstellungen, Vorlagen, Website und Berechtigungsgruppen', 'Settings, templates, website and permission groups') },
  ] },
];
const PERM_KEYS = PERMISSIONS.flatMap(s => s.items.map(i => i.key));

// Receptionist = only what daily front office work needs. Admins can switch more on per group.
// (Own signed checklists stay visible without history.view.)
const RECEPTION = ['wiki.view', 'training.view', 'practice.use', 'progress.view', 'daily.view', 'checklists.use', 'threads.view', 'handover.use', 'contacts.view', 'feedback.add'];
// Extras the trainer group keeps on top of RECEPTION
const TRAINER_EXTRA = ['history.view', 'threads.post'];
// Receptionist defaults before permV 3 – used to trim groups nobody has customised
// (the old trainer extras still included 'live.view', the Live Shiji page that was removed later)
const OLD_TRAINER_EXTRA = [...TRAINER_EXTRA, 'live.view'];
const OLD_RECEPTION = [...RECEPTION.filter(k => k !== 'contacts.view' && k !== 'feedback.add'), ...OLD_TRAINER_EXTRA];
// Default groups. "admin" always keeps every permission so nobody can lock themselves out.
const DEFAULT_GROUPS = () => [
  { id: 'admin', name: T('Manager / Admin', 'Manager / Admin'), description: T('Volle Kontrolle', 'Full control'), perms: [...PERM_KEYS], locked: true },
  { id: 'trainer', name: T('Trainer:in', 'Trainer'), description: T('Rezeption plus Schulung betreuen', 'Front office plus training others'),
    perms: [...RECEPTION, ...TRAINER_EXTRA, 'people.view', 'daily.manage', 'competencies.signoff', 'dashboard.view', 'reports.view', 'files.upload', 'wiki.trainer', 'feedback.view'] },
  { id: 'receptionist', name: T('Rezeption', 'Receptionist'), description: T('Was im Rezeptionsalltag nötig ist', 'What is needed for daily front office work'), perms: [...RECEPTION] },
  { id: 'trainee', name: T('Trainee', 'Trainee'), description: T('Nur Lernen und Üben – so wenig wie möglich', 'Learning and practice only – as little as possible'),
    perms: ['wiki.view', 'training.view', 'practice.use', 'progress.view', 'daily.view', 'checklists.use', 'handover.use', 'contacts.view'] },
];
// Old fixed roles → groups (for data created before permission groups existed)
const LEGACY = { admin: 'admin', hotelmanager: 'admin', manager: 'admin', trainer: 'trainer', staff: 'receptionist' };

/** Make sure a store has groups and every user points to an existing group. */
function migrate(d) {
  if (!d.settings) return false;
  let changed = false;
  if (!Array.isArray(d.settings.groups) || !d.settings.groups.length) { d.settings.groups = DEFAULT_GROUPS(); changed = true; }
  const ids = new Set(d.settings.groups.map(g => g.id));
  for (const u of d.users) {
    if (!ids.has(u.role)) { u.role = ids.has(LEGACY[u.role]) ? LEGACY[u.role] : (ids.has('receptionist') ? 'receptionist' : d.settings.groups[0].id); changed = true; }
  }
  // several hotels: everyone belongs to at least one hotel; old records belong to the first hotel
  if (!Array.isArray(d.settings.hotels) || !d.settings.hotels.length) { d.settings.hotels = [{ id: 'h1', name: d.settings.hotelName || 'Hotel', city: '' }]; changed = true; }
  const first = d.settings.hotels[0].id, hids = new Set(d.settings.hotels.map(h => h.id));
  for (const u of d.users) {
    const hs = Array.isArray(u.hotels) ? u.hotels.filter(h => hids.has(h)) : [];
    if (!hs.length || hs.length !== (u.hotels || []).length) { u.hotels = hs.length ? hs : [first]; changed = true; }
  }
  for (const s of d.submissions || []) if (!s.hotelId) { s.hotelId = first; changed = true; }
  if (!Array.isArray(d.handovers)) { d.handovers = []; changed = true; }
  if ((d.settings.permV || 0) < 2) {
    // new permissions: keep today's behaviour for existing groups
    for (const g of d.settings.groups) {
      if (g.perms.includes('content.edit') && !g.perms.includes('content.central')) g.perms.push('content.central');
      if (g.perms.includes('checklists.use') && !g.perms.includes('handover.use')) g.perms.push('handover.use');
    }
    d.settings.permV = 2; changed = true;
  }
  if ((d.settings.permV || 0) < 3) {
    // slimmer receptionist defaults – only applied if the group still has exactly the old defaults (+ handover)
    const r = d.settings.groups.find(g => g.id === 'receptionist');
    const same = (a, b) => a.length === b.length && b.every(k => a.includes(k));
    if (r && same(r.perms, OLD_RECEPTION)) r.perms = r.perms.filter(k => !OLD_TRAINER_EXTRA.includes(k));
    d.settings.permV = 3; changed = true;
  }
  if ((d.settings.permV || 0) < 4) {
    // contact book: everyone can look up numbers; whoever manages staff or daily info keeps it up to date
    for (const g of d.settings.groups) {
      if (!g.perms.includes('contacts.view')) g.perms.push('contacts.view');
      if ((g.perms.includes('people.manage') || g.perms.includes('info.manage')) && !g.perms.includes('contacts.manage')) g.perms.push('contacts.manage');
    }
    d.settings.permV = 4; changed = true;
  }
  if ((d.settings.permV || 0) < 5) {
    // guest feedback: everyone may record it; people who see training dashboards see the insights; managers handle it
    for (const g of d.settings.groups) {
      const add = k => { if (!g.perms.includes(k)) g.perms.push(k); };
      if (g.id !== 'trainee') add('feedback.add');
      if (g.perms.includes('dashboard.view') || g.perms.includes('people.manage')) add('feedback.view');
      if (g.perms.includes('people.manage') || g.perms.includes('info.manage')) add('feedback.manage');
    }
    d.settings.permV = 5; changed = true;
  }
  const admin = d.settings.groups.find(g => g.id === 'admin');
  if (admin && admin.perms.length !== PERM_KEYS.length) { admin.perms = [...PERM_KEYS]; changed = true; }
  return changed;
}

module.exports = { PERMISSIONS, PERM_KEYS, DEFAULT_GROUPS, migrate };
