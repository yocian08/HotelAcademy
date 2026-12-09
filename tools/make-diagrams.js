// Generates the process diagrams used in the training lessons (German + English SVG).
// Run:  node tools/make-diagrams.js   → writes public/img/diagrams/<name>-de.svg and -en.svg
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, '..', 'public', 'img', 'diagrams');

// [title, detail] per step; de and en
const D = {
  reservation: {
    de: { title: 'Reservierung anlegen', sub: 'Telefon, E-Mail oder Walk-in', steps: [
      ['Anfrage aufnehmen', 'Daten, Personen (Kinder mit Alter), Kategorie, Wünsche'],
      ['Profil suchen', 'Mit zwei Angaben suchen – erst dann neu anlegen (keine Dubletten)'],
      ['Verfügbarkeit prüfen', 'Verfügbarkeitsabfrage: Kategorie, Rate, was inklusive ist'],
      ['Reservierung erstellen', 'Rate, Garantie/Zahlung, Notizen, Präferenzen, Quelle'],
      ['Bestätigung senden', 'Per E-Mail – Daten mit dem Gast noch einmal abgleichen'],
    ], note: 'Vor jeder Änderung oder Stornierung: Bedingungen prüfen. Nie auf unklare Anfrage Dritter ändern.' },
    en: { title: 'Creating a reservation', sub: 'Phone, e-mail or walk-in', steps: [
      ['Take the request', 'Dates, guests (children with age), room type, wishes'],
      ['Search the profile', 'Search with two details – only then create a new one (no duplicates)'],
      ['Check availability', 'Availability inquiry: room type, rate, inclusions'],
      ['Create the reservation', 'Rate, guarantee/payment, notes, preferences, source'],
      ['Send the confirmation', 'By e-mail – check the details with the guest once more'],
    ], note: 'Before any change or cancellation: check the terms. Never change on an unclear third-party request.' },
  },
  checkin: {
    de: { title: 'Check-in', sub: 'Vom Empfangs-Dashboard bis zur Schlüsselkarte', steps: [
      ['Gast begrüßen, Reservierung öffnen', 'Notizen, VIP, Präferenzen, Zahlung und Routing lesen'],
      ['Meldedaten erfassen', 'Meldegesetz: vollständig, spätestens 24 Stunden nach Ankunft'],
      ['Zimmer zuweisen', 'Nur Sauber (CL) oder Inspiziert (IN) – sonst Zur Warteschlange hinzufügen'],
      ['Zahlung bzw. Garantie sichern', 'Vorautorisierung oder Vorauszahlung laut Hausregel'],
      ['Einchecken und Neuen Schlüssel erstellen', 'Zimmernummer auf die Hülle, nie auf die Karte, nicht laut sagen'],
      ['Hausinformationen geben', 'Frühstück, WLAN, Check-out-Zeit, Parken, Wegbeschreibung'],
    ], note: 'Nie ein Zimmer ausgeben, das nicht freigegeben ist.' },
    en: { title: 'Check-in', sub: 'From the Front Desk Dashboard to the key card', steps: [
      ['Greet the guest, open the reservation', 'Read notes, VIP, preferences, payment and routing'],
      ['Record registration data', 'Meldegesetz: complete, at the latest 24 hours after arrival'],
      ['Assign a room', 'Only Sauber (CL) or Inspiziert (IN) – otherwise add to the queue'],
      ['Secure payment or guarantee', 'Pre-authorisation or prepayment as per house rule'],
      ['Check in and create a new key', 'Room number on the wallet, never on the card, don’t say it out loud'],
      ['Give hotel information', 'Breakfast, Wi-Fi, check-out time, parking, directions'],
    ], note: 'Never hand out a room that has not been released.' },
  },
  checkout: {
    de: { title: 'Check-out', sub: 'Saldo 0,00 – dann ist das Zimmer schmutzig', steps: [
      ['Abrechnung öffnen', 'Empfangs-Dashboard → Kachel Abreisen → Kassen-Symbol'],
      ['Späte Buchungen, alle Fenster prüfen', 'Minibar & Co. mit „Wird verbucht“, jedes Folio-Fenster mit dem Gast durchgehen'],
      ['Zahlung/Begleichung', 'Karte am Terminal oder bar – Zahlung kann bis zu 180 s dauern'],
      ['Gesamtsaldo mit Steuern: 0,00', 'Erst dann Rechnung erzeugen (fiskalische Signatur)'],
      ['Rechnung drucken oder mailen', 'Firmenrechnung: Firma und UID prüfen'],
      ['Auschecken', 'Zimmer wird Schmutzig – Housekeeping weiß Bescheid'],
    ], note: 'Null-Saldo auschecken um 11:00. Mit offenem Konto auschecken nur mit Freigabe. Gast ohne Bezahlung gegangen: sofort melden.' },
    en: { title: 'Check-out', sub: 'Balance 0.00 – then the room turns dirty', steps: [
      ['Open the billing', 'Empfangs-Dashboard → Abreisen (departures) tile → till icon'],
      ['Late charges, check every window', 'Post minibar etc. with “Wird verbucht”, go through every folio window with the guest'],
      ['Zahlung/Begleichung (payment)', 'Card at the terminal or cash – a payment can take up to 180 s'],
      ['Total balance with taxes: 0.00', 'Only then generate the invoice (fiscal signature)'],
      ['Print or e-mail the invoice', 'Company invoice: check company and VAT number'],
      ['Auschecken (check out)', 'Room turns Schmutzig – housekeeping is informed'],
    ], note: 'Check out zero balances at 11:00. Check out with an open balance only with approval. Guest left without paying: report it immediately.' },
  },
  roomstatus: {
    de: { title: 'Zimmerstatus', sub: 'Der Kreislauf eines Zimmers', steps: [
      ['Belegt', 'Gast wohnt im Zimmer'],
      ['Abreise → Schmutzig (DI)', 'Nach dem Check-out automatisch Schmutzig'],
      ['Sauber (CL)', 'Housekeeping hat gereinigt – Check-in erlaubt'],
      ['Inspiziert (IN)', 'Inspektion bestanden – Check-in erlaubt'],
      ['Frei und bereit', 'Darf zugewiesen und ausgegeben werden – dann wieder belegt'],
    ], note: 'Außer Betrieb (OOO): nicht verkaufbar. Außer Verkauf (OOS): vorübergehend nicht verfügbar. Sperren immer mit Grund und Datum.' },
    en: { title: 'Room status', sub: 'The life cycle of a room', steps: [
      ['Occupied', 'A guest is staying in the room'],
      ['Departure → Schmutzig (DI)', 'Turns dirty automatically after check-out'],
      ['Sauber (CL)', 'Housekeeping has cleaned it – check-in allowed'],
      ['Inspiziert (IN)', 'Inspection passed – check-in allowed'],
      ['Vacant and ready', 'May be assigned and handed out – then occupied again'],
    ], note: 'Out of order (OOO): cannot be sold. Out of service (OOS): temporarily unavailable. Always block with a reason and date.' },
  },
  eod: {
    de: { title: 'Tagesabschluss (End of Day)', sub: 'Bucht die Zimmerumsätze und schaltet das Geschäftsdatum weiter', steps: [
      ['Vorbereiten', 'Check-ins/-outs abschließen, offene Posten klären, Tagesinformationsbericht'],
      ['POS-Konten schließen', 'Alle auf 0 ohne Anpassung – bei Differenz erst Ticket beim Support'],
      ['Bereitschaft prüfen', 'Tagesabschluss → Tagesabschluss-Dashboard'],
      ['Probleme lösen', 'Rot muss gelöst werden, Orange verhindert ihn nicht → Erneut prüfen'],
      ['Tagesabschluss starten', 'Erst wenn keine roten Probleme mehr offen sind'],
      ['Protokolle und Berichte prüfen', 'Tagesabschlussprotokolle, Berichte → Bericht-Dashboard, Ergebnis übergeben'],
    ], note: 'Nie auf das falsche Geschäftsdatum buchen. Nie allein, bevor die Kompetenz Nachtaudit freigegeben ist.' },
    en: { title: 'End of day', sub: 'Posts room revenue and moves the business date forward', steps: [
      ['Prepare', 'Finish check-ins/-outs, clear open items, daily information report'],
      ['Close POS accounts', 'All at 0 without adjustment – if there is a difference, raise a support ticket first'],
      ['Bereitschaft prüfen (check readiness)', 'Tagesabschluss → Tagesabschluss-Dashboard'],
      ['Solve problems', 'Red must be solved, orange does not block it → Erneut prüfen (check again)'],
      ['Tagesabschluss starten (start day close)', 'Only when no red problems are left'],
      ['Check logs and reports', 'Tagesabschlussprotokolle, Berichte → Bericht-Dashboard, hand over the result'],
    ], note: 'Never post to the wrong business date. Never alone before the night audit competency is approved.' },
  },
  night: {
    de: { title: 'Nachtaudit NA-001 bis NA-008', sub: 'Der Ablauf einer Nacht', steps: [
      ['NA-001 Nachtschicht beginnen', 'Übergabe lesen, Kasse öffnen, offene Anreisen kennen'],
      ['NA-002 An- und Abreisen abstimmen', 'Wer kommt noch, wer ist abgereist, Status stimmt?'],
      ['NA-003 VCC prüfen', 'Virtuelle Kreditkarten für morgige Abreisen'],
      ['NA-004 Finanzabstimmung', 'Kasse, offene Salden, Lost Postings'],
      ['NA-005 Tagesabschluss', 'Bereitschaft prüfen, Probleme lösen, Tagesabschluss starten'],
      ['NA-006 Sicherheitsrundgang', 'Türen, Notausgänge, Technik, Auffälligkeiten'],
      ['NA-007 Notfälle', 'Ruhig bleiben, 112 bzw. 122/144/133, Leitung informieren'],
      ['NA-008 Morgenübergabe', 'Ergebnis, Probleme, VIPs und offene Punkte übergeben'],
    ] },
    en: { title: 'Night audit NA-001 to NA-008', sub: 'How a night runs', steps: [
      ['NA-001 Start the night shift', 'Read the handover, open the cashier, know open arrivals'],
      ['NA-002 Reconcile arrivals and departures', 'Who is still coming, who has left, is the status right?'],
      ['NA-003 Check VCC', 'Virtual credit cards for tomorrow’s departures'],
      ['NA-004 Financial reconciliation', 'Cash, open balances, lost postings'],
      ['NA-005 Day close', 'Bereitschaft prüfen, solve problems, Tagesabschluss starten'],
      ['NA-006 Security round', 'Doors, emergency exits, technical systems, anything unusual'],
      ['NA-007 Emergencies', 'Stay calm, 112 or 122/144/133, inform management'],
      ['NA-008 Morning handover', 'Hand over the result, problems, VIPs and open items'],
    ] },
  },
  complaint: {
    de: { title: 'Beschwerden lösen', sub: 'Die 7 Schritte', steps: [
      ['Zuhören', 'Ausreden lassen, nicht unterbrechen'],
      ['Ernst nehmen', 'Verständnis zeigen – auch wenn du anderer Meinung bist'],
      ['Entschuldigen', 'Für die Situation, ohne Schuld zuzuweisen'],
      ['Prüfen', 'Fakten im System und bei der Abteilung klären'],
      ['Lösung anbieten', 'Im eigenen Rahmen – sonst Führungskraft holen'],
      ['Nachfassen', 'Später nachfragen, ob alles passt'],
      ['Dokumentieren', 'Sachlich im Profil bzw. in der Übergabe'],
    ] },
    en: { title: 'Resolving complaints', sub: 'The 7 steps', steps: [
      ['Listen', 'Let the guest finish, don’t interrupt'],
      ['Take it seriously', 'Show understanding – even if you disagree'],
      ['Apologise', 'For the situation, without blaming anyone'],
      ['Check', 'Clarify the facts in the system and with the department'],
      ['Offer a solution', 'Within your authority – otherwise get your manager'],
      ['Follow up', 'Ask later whether everything is fine'],
      ['Document', 'Factually in the profile or the handover'],
    ] },
  },
  fire: {
    de: { title: 'Feueralarm und Evakuierung', sub: 'SEC-101', steps: [
      ['Alarm ernst nehmen', 'Brandmeldezentrale prüfen, Feuerwehr 122 bzw. 112 alarmieren'],
      ['Listen mitnehmen', 'Gästeliste und Notfallliste (Gäste mit Hilfebedarf)'],
      ['Gäste hinausleiten', 'Ruhig über die Fluchtwege – keine Aufzüge'],
      ['Zimmer nur kurz prüfen', 'Nur wenn es sicher ist'],
      ['Am Sammelplatz zählen', 'Gäste und Mitarbeitende'],
      ['Feuerwehr informieren', 'Wer fehlt? Erst nach Freigabe zurück ins Haus'],
    ], note: 'Feuerwehr 122 · Rettung 144 · Polizei 133 · Euro-Notruf 112. Notausgänge nie absperren.' },
    en: { title: 'Fire alarm and evacuation', sub: 'SEC-101', steps: [
      ['Take the alarm seriously', 'Check the fire alarm panel, call the fire brigade 122 or 112'],
      ['Take the lists', 'Guest list and emergency list (guests who need help)'],
      ['Lead guests out', 'Calmly via the escape routes – no lifts'],
      ['Check rooms only briefly', 'Only if it is safe'],
      ['Count at the assembly point', 'Guests and staff'],
      ['Inform the fire brigade', 'Who is missing? Go back in only when cleared'],
    ], note: 'Fire 122 · Ambulance 144 · Police 133 · Euro emergency 112. Never lock emergency exits.' },
  },
  breach: {
    de: { title: 'Datenpanne – was tun?', sub: 'Z. B. E-Mail mit Gästedaten an falschen Empfänger', steps: [
      ['Sofort melden', 'An Leitung bzw. Datenschutzverantwortliche – nicht vertuschen'],
      ['Schaden stoppen', 'Empfänger um Löschung bitten, Zugang sperren lassen'],
      ['Festhalten', 'Was, wann, welche Daten, wer ist betroffen'],
      ['Das Hotel meldet an die Behörde', 'Innerhalb von 72 Stunden – nicht du selbst'],
    ], note: 'Fehler passieren. Gefährlich wird es, wenn sie verschwiegen werden.' },
    en: { title: 'Data breach – what to do?', sub: 'E.g. e-mail with guest data sent to the wrong recipient', steps: [
      ['Report it immediately', 'To management or the data protection officer – don’t cover it up'],
      ['Stop the damage', 'Ask the recipient to delete it, have access blocked'],
      ['Record it', 'What, when, which data, who is affected'],
      ['The hotel reports to the authority', 'Within 72 hours – not you yourself'],
    ], note: 'Mistakes happen. They become dangerous when they are kept quiet.' },
  },
  cashier: {
    de: { title: 'Kasse in der Schicht', sub: 'Vom Öffnen bis zum Drop', steps: [
      ['Kassierer öffnen', 'Kassenwesen → Kassiererstatus-Dashboard → Offen; Nummer, Kassierergeheimnis, Arbeitsstation'],
      ['Zahlungen buchen', 'Bis zu 180 s warten – nicht aktualisieren, keine zweite Station'],
      ['Kassierer schließen', 'Im Kassiererstatus-Dashboard – ein offener Kassierer blockiert den Tagesabschluss'],
      ['Belege und Bargeld abstimmen', 'In die Kassen-Liste eintragen, Differenzen sofort melden'],
      ['Drop', 'Bargeld abschöpfen – jeden Tag'],
      ['Lost Postings prüfen', 'Hängende Zahlungen auf das richtige Konto übertragen'],
    ], note: 'Keine Kartenprüfnummern notieren. Differenzen nie durch Anpassungen verstecken.' },
    en: { title: 'Cashier during the shift', sub: 'From opening to the drop', steps: [
      ['Open the cashier', 'Kassenwesen → Kassiererstatus-Dashboard → Offen; number, cashier secret, workstation'],
      ['Post payments', 'Wait up to 180 s – don’t refresh, no second workstation'],
      ['Close the cashier', 'In the Kassiererstatus-Dashboard – an open cashier blocks the day close'],
      ['Reconcile receipts and cash', 'Enter them in the cash list, report differences at once'],
      ['Drop', 'Take out the cash – every day'],
      ['Check lost postings', 'Move stuck payments to the right account'],
    ], note: 'Never write down card security codes. Never hide differences with adjustments.' },
  },
  group: {
    de: { title: 'Gruppenanreise vorbereiten', sub: 'Gruppen, Schulen, Firmen', steps: [
      ['Gruppe finden', 'Block, Pickup und Cut-off-Datum prüfen'],
      ['Rooming-Liste prüfen', 'Namen den Zimmern zuordnen, Kinder und Lehrkräfte richtig'],
      ['Zimmer zuweisen, Schlüssel vorbereiten', 'Möglichst gleicher Stock'],
      ['Routing prüfen', 'Zahlt die Firma: alle Reservierungen vor dem Check-in auf das Master-PM-Konto'],
      ['Gruppenmitglieder einchecken', 'Meldedaten vollständig'],
      ['Abreise abrechnen', 'Master-Konto und Einzelkonten getrennt prüfen'],
    ], note: 'Zusatzverpflegung immer über Meeting & Event, Freiplatz nur am Anreisetag buchen.' },
    en: { title: 'Preparing a group arrival', sub: 'Groups, schools, companies', steps: [
      ['Find the group', 'Check block, pickup and cut-off date'],
      ['Check the rooming list', 'Match names to rooms, children and teachers correctly'],
      ['Assign rooms, prepare keys', 'Same floor if possible'],
      ['Check routing', 'If the company pays: route every reservation to the master PM account before check-in'],
      ['Check in group members', 'Registration data complete'],
      ['Settle the departure', 'Check the master account and individual accounts separately'],
    ], note: 'Extra meals always via Meeting & Event, post free places only on the day of arrival.' },
  },
  vcc: {
    de: { title: 'VCC abbuchen', sub: 'Expedia & Booking.com über EVO Payments', steps: [
      ['VCC oder Selbstzahler?', 'Expedia Collect / Payments by Booking.com = VCC – in Shiji notieren'],
      ['Aktivierungsdatum und Betrag prüfen', 'Im Portal – nie davor, nie mehr als die Karte hergibt'],
      ['Kartendaten im Portal öffnen', 'Partner Central bzw. Extranet – nichts notieren'],
      ['EVO: Vorgang anlegen', 'Betrag, Karte, RSK-Nummer bei Fremdbelegnummer und Bestellung'],
      ['Initiieren → Aktion ausführen', 'Grün = erfolgreich, Rot = prüfen, höchstens einmal neu'],
      ['In Shiji verbuchen', 'Bezahlung, gleicher Betrag, Referenz und Notiz'],
    ], note: 'Kartendaten nie aufschreiben, mailen oder fotografieren (PCI).' },
    en: { title: 'Charging a VCC', sub: 'Expedia & Booking.com via EVO Payments', steps: [
      ['VCC or guest pays?', 'Expedia Collect / Payments by Booking.com = VCC – note it in Shiji'],
      ['Check activation date and amount', 'In the portal – never earlier, never more than the card allows'],
      ['Open the card details in the portal', 'Partner Central or extranet – write nothing down'],
      ['EVO: Vorgang anlegen', 'Amount, card, RSK number in Fremdbelegnummer and Bestellung'],
      ['Initiieren → Aktion ausführen', 'Green = successful, red = check, retry at most once'],
      ['Post it in Shiji', 'Bezahlung, same amount, reference and note'],
    ], note: 'Never write down, e-mail or photograph card data (PCI).' },
  },
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function wrap(text, max) {
  const out = []; let line = '';
  for (const w of String(text).split(' ')) {
    if ((line + ' ' + w).trim().length > max) { if (line) out.push(line); line = w; } else line = (line + ' ' + w).trim();
  }
  if (line) out.push(line);
  return out;
}

function svg({ title, sub, steps, note }) {
  const W = 520, X = 16, BW = 488, ACC = '#2e7d4f';
  let y = 34, body = '';
  body += `<text x="${X}" y="${y}" font-size="22" font-weight="700" fill="#1d2420">${esc(title)}</text>`;
  if (sub) { y += 24; body += `<text x="${X}" y="${y}" font-size="14" fill="#5d6964">${esc(sub)}</text>`; }
  y += 22;
  steps.forEach(([h, d], i) => {
    const dl = wrap(d || '', 50);
    const bh = 32 + dl.length * 19 + 8;
    body += `<rect x="${X}" y="${y}" width="${BW}" height="${bh}" rx="10" fill="#f4f8f5" stroke="#cfe0d5"/>`;
    body += `<circle cx="${X + 26}" cy="${y + 24}" r="14" fill="${ACC}"/><text x="${X + 26}" y="${y + 29}" font-size="14" font-weight="700" fill="#fff" text-anchor="middle">${i + 1}</text>`;
    body += `<text x="${X + 52}" y="${y + 29}" font-size="16.5" font-weight="650" fill="#1d2420">${esc(h)}</text>`;
    dl.forEach((l, k) => { body += `<text x="${X + 52}" y="${y + 52 + k * 19}" font-size="14.5" fill="#46524d">${esc(l)}</text>`; });
    y += bh;
    if (i < steps.length - 1) { body += `<path d="M${X + 26} ${y + 3} v12" stroke="${ACC}" stroke-width="2.5"/><path d="M${X + 20} ${y + 12} l6 7 l6 -7" fill="none" stroke="${ACC}" stroke-width="2.5"/>`; y += 22; }
  });
  if (note) {
    const nl = wrap(note, 56); y += 16;
    const nh = 20 + nl.length * 18;
    body += `<rect x="${X}" y="${y}" width="${BW}" height="${nh}" rx="10" fill="#fff6e5" stroke="#f0c36b"/>`;
    nl.forEach((l, k) => { body += `<text x="${X + 16}" y="${y + 24 + k * 18}" font-size="13.5" fill="#6b4a00">${esc(l)}</text>`; });
    y += nh;
  }
  const H = y + 24;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Segoe UI, system-ui, -apple-system, Helvetica, Arial, sans-serif" role="img" aria-label="${esc(title)}"><rect width="${W}" height="${H}" rx="14" fill="#ffffff"/>${body}</svg>\n`;
}

fs.mkdirSync(OUT, { recursive: true });
for (const [name, v] of Object.entries(D)) for (const lang of ['de', 'en']) fs.writeFileSync(path.join(OUT, `${name}-${lang}.svg`), svg(v[lang]));
module.exports = { NAMES: Object.keys(D), TITLES: Object.fromEntries(Object.entries(D).map(([k, v]) => [k, { de: v.de.title, en: v.en.title }])) };
if (require.main === module) console.log('wrote', Object.keys(D).length * 2, 'diagrams to', OUT);
