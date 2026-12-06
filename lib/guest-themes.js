// Guest experience themes: what guests talk about, which department it belongs to, whether it is
// usually a training topic or an operational one, and what to recommend.
// kw: lower-case word parts (DE + EN) that point to the theme. sop/course: words to look for in wiki
// page and course titles. cause: usual root cause when nothing else is known.
const T = (de, en) => ({ de, en });

const THEMES = [
  { key: 'checkin_speed', label: T('Langsamer Check-in / Check-out', 'Slow check-in / check-out'), dept: 'reception', area: T('Ankunft & Abreise', 'Arrival & departure'), cause: 'training',
    kw: ['wartezeit', 'warten mussten', 'lange gewartet', 'lange warten', 'lange wartezeit', 'schlange', 'langsam', 'lange gedauert', 'ewig gedauert', 'queue', 'waited', 'waiting time', 'slow check', 'took ages', 'took forever', 'took long', 'long wait'],
    sop: ['check-in', 'check in', 'anreise', 'arrival', 'check-out', 'abreise'], course: ['check-in', 'check in', 'rezeption', 'front office', 'anreise'],
    assessment: T('Simulierter Check-in am Übungsbildschirm, Trainer zeichnet ab', 'Simulated check-in on the practice screen, signed off by a trainer'),
    action: T('Auffrischung Rezeption: effizienter Check-in und Gästekommunikation', 'Reception refresher: efficient check-in and guest communication'), owner: T('Front Office Manager/in', 'Front Office Manager') },
  { key: 'communication', label: T('Schlechte Kommunikation', 'Poor communication'), dept: 'reception', area: T('Kommunikation', 'Communication'), cause: 'training',
    kw: ['nicht informiert', 'keine info', 'niemand hat uns', 'niemand sagte', 'unklar', 'missverständ', 'kommunikation', 'not informed', 'no one told', 'nobody told', 'unclear', 'miscommunic', 'communication', 'no information'],
    sop: ['kommunikation', 'communication', 'gäste', 'guest'], course: ['kommunikation', 'communication', 'gast', 'guest'],
    assessment: T('Rollenspiel: Gast informieren (z. B. Verspätung, Zimmerwechsel)', 'Role play: informing a guest (e.g. delay, room change)'),
    action: T('Team-Briefing: was Gäste wann erfahren müssen', 'Team briefing: what guests need to know and when'), owner: T('Abteilungsleitung', 'Head of department') },
  { key: 'billing', label: T('Falsche Rechnung / Abrechnung', 'Incorrect billing'), dept: 'reception', area: T('Rechnung & Zahlung', 'Billing & payment'), cause: 'training',
    kw: ['rechnung', 'abgebucht', 'doppelt bezahlt', 'doppelt belastet', 'falsch berechnet', 'zu viel bezahlt', 'kaution', 'invoice', 'charged twice', 'overcharg', 'wrong charge', 'refund', 'deposit', 'the bill', 'billing'],
    sop: ['rechnung', 'abrechnung', 'kasse', 'zahlung', 'billing', 'invoice', 'payment', 'check-out'], course: ['rechnung', 'kasse', 'zahlung', 'billing', 'payment', 'check-out'],
    assessment: T('Übung: Rechnung prüfen, splitten und korrigieren', 'Exercise: check, split and correct a bill'),
    action: T('Auffrischung Abrechnung und Rechnungsprüfung vor dem Check-out', 'Refresher on billing and checking the bill before check-out'), owner: T('Front Office Manager/in', 'Front Office Manager') },
  { key: 'cleanliness', label: T('Sauberkeit', 'Cleanliness'), dept: 'housekeeping', area: T('Zimmer & Housekeeping', 'Rooms & housekeeping'), cause: 'training',
    kw: ['schmutzig', 'dreckig', 'unsauber', 'nicht sauber', 'haare', 'staub', 'flecken', 'schimmel', 'dirty', 'not clean', 'unclean', 'hair in', 'hairs', 'dust', 'stain', 'mould', 'mold', 'stinkt', 'smelled', 'smelly'],
    sop: ['reinigung', 'zimmerreinigung', 'housekeeping', 'cleaning', 'sauber'], course: ['housekeeping', 'reinigung', 'cleaning', 'hygiene'],
    assessment: T('Zimmerkontrolle mit Checkliste durch die Hausdame', 'Room inspection with checklist by the executive housekeeper'),
    action: T('Housekeeping-Auffrischung Reinigungsstandard + Stichproben', 'Housekeeping refresher on cleaning standards + spot checks'), owner: T('Hausdame / Executive Housekeeper', 'Executive Housekeeper') },
  { key: 'room_ready', label: T('Zimmer nicht bezugsfertig', 'Room not ready'), dept: 'housekeeping', area: T('Zimmer & Housekeeping', 'Rooms & housekeeping'), cause: 'procedure',
    kw: ['zimmer nicht fertig', 'nicht fertig', 'nicht bezugsfertig', 'auf das zimmer warten', 'zimmer war noch nicht', 'auf das zimmer gewartet', 'auf unser zimmer', 'room not ready', "room wasn't ready", 'room was not ready', 'wait for our room', 'waited for the room'],
    sop: ['zimmerstatus', 'housekeeping', 'room status', 'anreise', 'arrival'], course: ['housekeeping', 'zimmerstatus', 'room'],
    assessment: T('Übung: Zimmerstatus zwischen Rezeption und Housekeeping abstimmen', 'Exercise: align room status between reception and housekeeping'),
    action: T('Ablauf Zimmerfreigabe Rezeption ↔ Housekeeping prüfen', 'Review the room release process between reception and housekeeping'), owner: T('Hausdame und Front Office Manager/in', 'Executive Housekeeper and Front Office Manager') },
  { key: 'breakfast', label: T('Frühstücksqualität', 'Breakfast quality'), dept: 'fb', area: T('Frühstück', 'Breakfast'), cause: 'procedure',
    kw: ['frühstück', 'fruehstueck', 'breakfast', 'buffet', 'kaffee', 'coffee', 'brötchen', 'nachgefüllt', 'refill'],
    sop: ['frühstück', 'breakfast', 'buffet'], course: ['frühstück', 'breakfast', 'service'],
    assessment: T('Buffet-Check mit Checkliste während des Frühstücks', 'Buffet check with checklist during breakfast'),
    action: T('Frühstücksablauf prüfen: Nachfüllen, Qualität, Besetzung', 'Review breakfast: refilling, quality, staffing'), owner: T('F&B Manager/in', 'F&B Manager') },
  { key: 'friendliness', label: T('Freundlichkeit des Personals', 'Staff friendliness'), dept: '', area: T('Service & Haltung', 'Service & attitude'), cause: 'training',
    kw: ['unfreundlich', 'unhöflich', 'genervt', 'arrogant', 'herablassend', 'rude', 'unfriendly', 'impolite', 'unhelpful', 'freundlich', 'hilfsbereit', 'herzlich', 'friendly', 'helpful', 'welcoming', 'nett', 'kind staff', 'lovely staff'],
    sop: ['service', 'gastfreundschaft', 'hospitality', 'standard', 'begrüßung', 'greeting'], course: ['service', 'gastfreundschaft', 'hospitality', 'kommunikation', 'communication'],
    assessment: T('Rollenspiel: schwierige Gastsituation freundlich lösen', 'Role play: resolving a difficult guest situation in a friendly way'),
    action: T('Service-Auffrischung: Begrüßung, Haltung, Ton', 'Service refresher: greeting, attitude, tone'), owner: T('Abteilungsleitung', 'Head of department') },
  { key: 'complaint_handling', label: T('Umgang mit Beschwerden', 'Handling of complaints'), dept: '', area: T('Service Recovery', 'Service recovery'), cause: 'training',
    kw: ['beschwerde', 'reklamation', 'niemand kümmerte', 'keine entschuldigung', 'nicht ernst genommen', 'ignoriert', 'complained', 'complaint', 'no apology', 'ignored', "didn't care", 'did not care', 'not taken seriously'],
    sop: ['beschwerde', 'reklamation', 'complaint', 'service recovery'], course: ['beschwerde', 'complaint', 'kommunikation', 'communication'],
    assessment: T('Rollenspiel Beschwerdemanagement (z. B. LEARN-Methode)', 'Role play complaint handling (e.g. LEARN method)'),
    action: T('Training Beschwerdemanagement für alle Gastkontakt-Teams', 'Complaint handling training for all guest-facing teams'), owner: T('Hoteldirektion', 'General Manager') },
  { key: 'product_knowledge', label: T('Fehlendes Produktwissen', 'Lack of product knowledge'), dept: '', area: T('Wissen über Haus & Umgebung', 'Knowledge of hotel & area'), cause: 'training',
    kw: ['wusste nicht', 'keine ahnung', 'konnte nicht sagen', 'konnte uns nicht', 'nicht beantworten', "didn't know", 'did not know', 'no idea', "couldn't tell", 'could not tell', 'could not answer', "couldn't answer"],
    sop: ['hotel', 'angebot', 'umgebung', 'faq', 'information', 'leistungen'], course: ['hotel', 'produkt', 'product', 'angebot', 'faq'],
    assessment: T('Kurzquiz: Haus, Leistungen, Umgebung', 'Short quiz: hotel, services, surroundings'),
    action: T('Produktschulung: Angebote, Öffnungszeiten, Umgebung', 'Product training: offers, opening hours, surroundings'), owner: T('Abteilungsleitung', 'Head of department') },
  { key: 'reservation', label: T('Probleme mit der Reservierung', 'Reservation problems'), dept: 'reservations', area: T('Reservierung', 'Reservations'), cause: 'training',
    kw: ['reservierung', 'buchung', 'gebucht', 'storniert', 'stornierung', 'überbucht', 'reservation', 'booking', 'booked', 'cancel', 'overbook'],
    sop: ['reservierung', 'buchung', 'reservation', 'booking', 'storno'], course: ['reservierung', 'reservation', 'buchung', 'booking', 'shiji'],
    assessment: T('Übung im System: Buchung anlegen, ändern, stornieren', 'System exercise: create, change and cancel a booking'),
    action: T('Auffrischung Reservierungsablauf und Bestätigungen', 'Refresher on the reservation process and confirmations'), owner: T('Leitung Reservierung', 'Reservations Manager') },
  { key: 'group_arrival', label: T('Gruppenanreise', 'Group arrivals'), dept: 'reception', area: T('Gruppen', 'Groups'), cause: 'procedure',
    kw: ['gruppe', 'schulklasse', 'klassenfahrt', 'reisebus', 'busgruppe', 'group arrival', 'our group', 'school trip', 'class trip', 'coach'],
    sop: ['gruppe', 'group', 'anreise', 'arrival'], course: ['gruppe', 'group'],
    assessment: T('Planspiel: Gruppenanreise vorbereiten (Rooming List, Schlüssel, Info)', 'Simulation: preparing a group arrival (rooming list, keys, information)'),
    action: T('Ablauf Gruppenanreise mit Checkliste festlegen', 'Set up a group arrival process with a checklist'), owner: T('Front Office Manager/in', 'Front Office Manager') },
  { key: 'wrong_info', label: T('Falsche Auskunft', 'Incorrect information given'), dept: '', area: T('Kommunikation', 'Communication'), cause: 'training',
    kw: ['falsche information', 'falsch informiert', 'falsche auskunft', 'falsch gesagt', 'wrong information', 'misinformed', 'incorrect information', 'told us wrong', 'were told wrong', 'given wrong'],
    sop: ['information', 'faq', 'auskunft'], course: ['faq', 'information', 'produkt', 'product'],
    assessment: T('Kurzquiz zu den häufigsten Gästefragen', 'Short quiz on the most common guest questions'),
    action: T('FAQ im Wiki aktualisieren und im Team durchgehen', 'Update the FAQ in the wiki and go through it with the team'), owner: T('Abteilungsleitung', 'Head of department') },
  { key: 'maintenance', label: T('Defekte / Instandhaltung', 'Defects / maintenance'), dept: 'maintenance', area: T('Technik', 'Maintenance'), cause: 'maintenance',
    kw: ['defekt', 'kaputt', 'funktioniert nicht', 'ging nicht', 'heizung', 'dusche', 'klimaanlage', 'lift', 'aufzug', 'tropft', 'broken', 'not working', "didn't work", 'heating', 'shower', 'air con', 'aircon', 'leak', 'elevator'],
    sop: ['technik', 'instandhaltung', 'maintenance', 'defekt'], course: ['technik', 'maintenance'],
    assessment: T('—', '—'), action: T('Mängel erfassen und Wartungsplan prüfen', 'Log defects and review the maintenance plan'), owner: T('Leitung Haustechnik', 'Chief Engineer') },
  { key: 'noise', label: T('Lärm', 'Noise'), dept: '', area: T('Zimmer & Umgebung', 'Rooms & surroundings'), cause: 'procedure',
    kw: ['laut', 'lärm', 'laerm', 'noise', 'noisy', 'loud'],
    sop: ['nachtruhe', 'lärm', 'noise', 'quiet'], course: [],
    assessment: T('—', '—'), action: T('Zimmerzuteilung und Nachtruhe-Regeln prüfen', 'Review room allocation and quiet-hours rules'), owner: T('Front Office Manager/in', 'Front Office Manager') },
  { key: 'wifi', label: T('WLAN / Internet', 'Wi-Fi / internet'), dept: 'it', area: T('Technik', 'Technology'), cause: 'equipment',
    kw: ['wlan', 'wifi', 'wi-fi', 'internet'],
    sop: ['wlan', 'wifi', 'internet'], course: [],
    assessment: T('—', '—'), action: T('WLAN-Abdeckung und -Leistung prüfen lassen', 'Have Wi-Fi coverage and performance checked'), owner: T('IT', 'IT') },
  { key: 'food_quality', label: T('Essen (Restaurant)', 'Food (restaurant)'), dept: 'fb', area: T('Restaurant', 'Restaurant'), cause: 'procedure',
    kw: ['abendessen', 'mittagessen', 'das essen', 'kalt serviert', 'dinner', 'lunch', 'the food', 'meal', 'served cold', 'restaurant'],
    sop: ['restaurant', 'service', 'küche', 'kitchen'], course: ['service', 'restaurant'],
    assessment: T('Service-Check im Restaurant mit Checkliste', 'Restaurant service check with checklist'),
    action: T('Abläufe Küche ↔ Service prüfen', 'Review kitchen and service processes'), owner: T('F&B Manager/in / Küchenchef/in', 'F&B Manager / Executive Chef') },
  { key: 'value', label: T('Preis-Leistung', 'Value for money'), dept: '', area: T('Preis', 'Price'), cause: 'procedure',
    kw: ['teuer', 'preis-leistung', 'preis leistung', 'überteuert', 'expensive', 'overpriced', 'value for money', 'price'],
    sop: [], course: [], assessment: T('—', '—'), action: T('Preis-Leistung mit der Direktion besprechen', 'Discuss value for money with management'), owner: T('Hoteldirektion', 'General Manager') },
];

// department keys → words that match the hotel's own department names
const DEPTS = {
  reception: ['rezeption', 'front', 'empfang', 'reception', 'concierge'],
  reservations: ['reserv', 'buchung', 'booking', 'sales', 'verkauf'],
  housekeeping: ['housekeeping', 'hauswirtschaft', 'etage', 'zimmer'],
  fb: ['f&b', 'service', 'restaurant', 'küche', 'kueche', 'kitchen', 'frühstück', 'bar', 'gastro'],
  maintenance: ['technik', 'haustechnik', 'maintenance', 'engineering'],
  it: ['it', 'edv'],
};
const DEPT_LABEL = { reception: T('Rezeption', 'Reception'), reservations: T('Reservierung', 'Reservations'), housekeeping: T('Housekeeping', 'Housekeeping'),
  fb: T('Service / F&B', 'Food & beverage'), maintenance: T('Haustechnik', 'Maintenance'), it: T('IT', 'IT') };

// root causes: only "training" leads to a training recommendation
const CAUSES = ['training', 'staffing', 'equipment', 'maintenance', 'system', 'procedure'];
const CAUSE_LABEL = { training: T('Schulung / Wissen', 'Training / knowledge'), staffing: T('Personalbesetzung', 'Staffing'), equipment: T('Ausstattung', 'Equipment'),
  maintenance: T('Instandhaltung', 'Maintenance'), system: T('System / Software', 'System / software'), procedure: T('Ablauf / Vorgabe', 'Process / procedure') };
const CAUSE_HINTS = {
  staffing: ['unterbesetzt', 'nur eine person', 'nur ein mitarbeiter', 'nur eine mitarbeiterin', 'zu wenig personal', 'allein an der', 'understaffed', 'short-staffed', 'short staffed', 'only one person', 'only one staff', 'only one receptionist', 'not enough staff'],
  maintenance: ['defekt', 'kaputt', 'funktioniert nicht', 'broken', 'not working', 'leak', 'tropft'],
  equipment: ['ausstattung', 'zu wenig handtücher', 'keine handtücher', 'kaffeemaschine', 'equipment', 'no towels', 'coffee machine'],
  system: ['system', 'computer', 'kartenterminal', 'kartenzahlung ging', 'terminal', 'absturz', 'abgestürzt', 'offline', 'kassensystem', 'card machine', 'crashed', 'software'],
  procedure: ['vorgabe', 'richtlinie', 'hausregel', 'laut regel', 'policy', 'procedure', 'the rule', 'not allowed'],
};

const POS = ['super', 'toll', 'freundlich', 'sauber', 'lecker', 'perfekt', 'wunderbar', 'empfehlen', 'danke', 'great', 'excellent', 'friendly', 'clean', 'lovely', 'perfect', 'amazing', 'recommend', 'thank', 'wonderful', 'helpful', 'hilfsbereit', 'herzlich'];
const NEG = ['schlecht', 'leider', 'enttäusch', 'unfreundlich', 'schmutzig', 'kaputt', 'nie wieder', 'beschwerde', 'ärgerlich', 'bad', 'poor', 'disappoint', 'rude', 'dirty', 'broken', 'never again', 'terrible', 'awful', 'complain', 'worst', 'not ', 'nicht ', 'kein', 'warten', 'gewartet', 'waited', 'langsam', 'slow', 'defekt', 'schmutz', 'falsch', 'wrong'];

const norm = s => String(s || '').toLowerCase();
const hits = (text, words) => words.filter(w => text.includes(w)).length;
/** themes that the text points to, best first */
function suggestThemes(text) {
  const t = norm(text);
  return THEMES.map(th => ({ key: th.key, n: hits(t, th.kw) })).filter(x => x.n).sort((a, b) => b.n - a.n).map(x => x.key).slice(0, 3);
}
function suggestCause(text, themeKey) {
  const t = norm(text);
  const best = Object.entries(CAUSE_HINTS).map(([k, w]) => [k, hits(t, w)]).filter(x => x[1]).sort((a, b) => b[1] - a[1])[0];
  if (best) return best[0];
  const th = THEMES.find(x => x.key === themeKey);
  return th ? th.cause : '';
}
function suggestSentiment({ rating, type, text }) {
  const r = Number(rating);
  if (r >= 1 && r <= 5) return r <= 2 ? 'negative' : r === 3 ? 'neutral' : 'positive';
  if (type === 'complaint') return 'negative';
  if (type === 'compliment') return 'positive';
  const t = norm(text), p = hits(t, POS), n = hits(t, NEG);
  return p > n ? 'positive' : n > p ? 'negative' : 'neutral';
}
// Recommended training and the SOP to look for (or to request when the library has none).
const NAMES = {
  checkin_speed: [T('Effizienter Check-in und Gästekommunikation', 'Efficient Check-in and Guest Communication'), T('Check-in-Ablauf', 'Guest Check-in Procedure')],
  communication: [T('Professionelle Gästekommunikation', 'Professional Guest Communication'), T('Gäste informieren (Standards)', 'Guest Information Standards')],
  billing: [T('Rechnung und Zahlungsabläufe', 'Billing and Payment Procedures'), T('Rechnungsprüfung und Zahlung', 'Billing and Payment Procedure')],
  cleanliness: [T('Standards der Zimmerkontrolle', 'Room Inspection Standards'), T('Zimmerreinigung und Zimmerkontrolle', 'Room Cleaning and Inspection')],
  room_ready: [T('Zimmerstatus und Abstimmung', 'Room Status and Coordination'), T('Zimmerstatus zwischen Rezeption und Housekeeping', 'Room Status between Front Office and Housekeeping')],
  breakfast: [T('Frühstücksservice und Buffetstandard', 'Breakfast Service and Buffet Standards'), T('Frühstücksbuffet: Aufbau und Nachfüllen', 'Breakfast Buffet Set-up and Replenishment')],
  friendliness: [T('Gastfreundschaft im Alltag', 'Everyday Hospitality'), T('Servicestandards: Begrüßung und Umgang mit Gästen', 'Service Standards: Greeting and Guest Interaction')],
  complaint_handling: [T('Service Recovery und Beschwerdemanagement', 'Guest Recovery and Complaint Management'), T('Umgang mit Beschwerden', 'Guest Complaint Procedure')],
  product_knowledge: [T('Hotel- und Produktwissen', 'Hotel and Product Knowledge'), T('Hotel-Infos für Gäste (Faktenblatt)', 'Hotel Fact Sheet for Guest Questions')],
  reservation: [T('Reservierungsmanagement', 'Reservation Management'), T('Reservierung anlegen und prüfen', 'Reservation Entry and Check')],
  group_arrival: [T('Abläufe bei Gruppenanreisen', 'Group Arrival Procedures'), T('Gruppenanreise vorbereiten', 'Group Arrival Procedure')],
  wrong_info: [T('Richtige Auskunft geben', 'Giving Correct Information'), T('Aktuelle Infos für den Gästekontakt', 'Current Information for Guest Contact')],
  maintenance: [T('Defekte melden und nachverfolgen', 'Reporting and Following up Defects'), T('Defektmeldung', 'Maintenance Reporting Procedure')],
  noise: [T('Umgang mit Lärmbeschwerden', 'Handling Noise Complaints'), T('Lärmbeschwerden und Nachtruhe', 'Noise Complaints and Quiet Hours')],
  wifi: [T('Erste Hilfe bei WLAN-Problemen', 'First-line Wi-Fi Support'), T('WLAN-Störung: was tun', 'Wi-Fi Fault Procedure')],
  food_quality: [T('Speisenqualität und Pass-Kontrolle', 'Food Quality and Pass Checks'), T('Qualitätskontrolle am Pass', 'Kitchen Pass Quality Check')],
  value: [T('Leistungen des Hotels erklären', 'Explaining the Hotel’s Value'), T('Leistungen und Preise erklären', 'Explaining Services and Prices')],
};
for (const t of THEMES) { const n = NAMES[t.key]; if (n) { t.training = n[0]; t.sopName = n[1]; } }
const theme = key => THEMES.find(t => t.key === key);
module.exports = { THEMES, DEPTS, DEPT_LABEL, CAUSES, CAUSE_LABEL, suggestThemes, suggestCause, suggestSentiment, theme };
