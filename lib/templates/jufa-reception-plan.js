// Full-time receptionist training plan (4-star hotel), Shiji system task list, GDPR course with quiz,
// trainer sign-off checklist and a 6-week onboarding plan. German + English.
const T = (de, en) => ({ de, en });

/* ------------------------------------------------------------------ */
/* 1. Training plan (wiki)                                             */
/* ------------------------------------------------------------------ */
const WEEKS = [
  { de: 'Woche 1 – Ankommen, Haus und Grundlagen', en: 'Week 1 – Settling in, the hotel and the basics',
    goalDe: 'Das Haus, das Team, die Sicherheitsregeln und die Grundlagen von Shiji kennen. Gäste professionell begrüßen und am Telefon melden.',
    goalEn: 'Know the hotel, the team, the safety rules and the basics of Shiji. Greet guests and answer the phone professionally.',
    learnDe: ['Hausrundgang: alle Zimmerkategorien, Restaurant, Tagungsräume, Spa, Fluchtwege, Sammelplatz', 'Abteilungen und Ansprechpersonen (Housekeeping, Technik, F&B, Leitung)', 'Erscheinungsbild, Uniform, Begrüßung in 10 Sekunden (SOP FO-101, GU-111)', 'Telefonknigge (SOP RES-106), Hausinformationen: Zeiten, WLAN, Parken, Frühstück', 'Datenschutz-Grundunterweisung (Kurs DSGVO, Lektion 1) und Brandschutz (SEC-101)', 'Die goldenen Regeln und die 15 wichtigsten Regeln (Wiki)'],
    learnEn: ['Tour: all room types, restaurant, meeting rooms, spa, escape routes, assembly point', 'Departments and contacts (housekeeping, maintenance, F&B, management)', 'Appearance, uniform, greeting within 10 seconds (SOP FO-101, GU-111)', 'Telephone etiquette (SOP RES-106), hotel information: times, Wi-Fi, parking, breakfast', 'Basic data protection briefing (GDPR course, lesson 1) and fire safety (SEC-101)', 'The golden rules and the 15 key rules (wiki)'],
    sysDe: ['Mit eigenem Benutzer anmelden, Passwort ändern, Arbeitsplatz sperren (Windows + L)', 'Hauptmenü, Suche (Strg + /), Empfangs-Dashboard (G dann F) finden', 'Geschäftsdatum und Haus prüfen', 'Anreise-, Abreise- und In-House-Liste öffnen, eine Reservierung lesen (nur lesen)', 'Übungsbildschirm: Aufgaben 1–4'],
    sysEn: ['Log in with your own user, change the password, lock the workstation (Windows + L)', 'Find the main menu, search (Ctrl + /), Front Desk Dashboard (G then F)', 'Check business date and property', 'Open arrivals, departures and in-house lists, read a reservation (read only)', 'Practice screen: tasks 1–4'],
    proofDe: 'Lesebestätigungen, Kurs „Shiji Grundlagen“ Modul 1–2, Gespräch mit Trainer:in am Freitag.', proofEn: 'Read confirmations, course “Shiji basics” modules 1–2, talk with the trainer on Friday.' },
  { de: 'Woche 2 – Reservierung, Telefon und Profile', en: 'Week 2 – Reservations, phone and profiles',
    goalDe: 'Reservierungen telefonisch und per E-Mail vollständig anlegen, ändern und stornieren. Profile richtig suchen und anlegen.',
    goalEn: 'Create, change and cancel reservations completely by phone and e-mail. Search and create profiles correctly.',
    learnDe: ['Zimmerkategorien, Raten, was inklusive ist, Stornobedingungen', 'Reservierung per Telefon (RES-101) und E-Mail (RES-102), Upselling (RES-107)', 'Ändern und stornieren (RES-103, RES-104), Warteliste (RES-109)', 'Buchungsportale und VCC (RES-108)', 'Kinder- und Altersregeln, Infant-Feld', 'DSGVO: welche Daten wir erfassen dürfen (Kurs DSGVO, Lektion 2)'],
    learnEn: ['Room types, rates, inclusions, cancellation terms', 'Reservation by phone (RES-101) and e-mail (RES-102), upselling (RES-107)', 'Change and cancel (RES-103, RES-104), waitlist (RES-109)', 'Booking portals and VCC (RES-108)', 'Children and age rules, the Infant field', 'GDPR: what data we may collect (GDPR course, lesson 2)'],
    sysDe: ['Profil mit zwei Angaben suchen, neues Profil anlegen, Dubletten erkennen', 'Verfügbarkeitsabfrage → Reservierung erstellen → Bestätigung senden', 'Reservierung ändern, Notiz und Präferenz anlegen', 'Stornieren mit Grund, wiederherstellen', 'Firmenprofil anlegen, Abrechnungsanweisung (Routing) lesen'],
    sysEn: ['Search a profile with two details, create a new profile, spot duplicates', 'Availability inquiry → create reservation → send confirmation', 'Change a reservation, add a note and a preference', 'Cancel with reason, reinstate', 'Create a company profile, read a billing instruction (routing)'],
    proofDe: 'Fünf Übungsreservierungen in der Schulungsumgebung, Kurs „Shiji Grundlagen“ Modul 2, Kompetenz 03 und 04 „unter Aufsicht geübt“.', proofEn: 'Five practice reservations in the training environment, course “Shiji basics” module 2, competencies 03 and 04 “practised under supervision”.' },
  { de: 'Woche 3 – Check-in, Check-out und Kassa', en: 'Week 3 – Check-in, check-out and cash',
    goalDe: 'Gäste unter Aufsicht ein- und auschecken, Zahlungen sicher abwickeln und die eigene Kasse abschließen.',
    goalEn: 'Check guests in and out under supervision, handle payments safely and close your own cash drawer.',
    learnDe: ['Check-in-Ablauf (FO-102) und Gästemeldung nach Meldegesetz (FO-113)', 'Zimmer nicht fertig, Warteschlange (FO-105), Zimmerwechsel (FO-107)', 'Check-out und Rechnung (FO-103), Firmenrechnung, UID', 'Kassa, Kartenzahlung, Vorautorisierung (FO-109, FO-110), Drop', 'Anzahlungen, Rückerstattung, „Wird verbucht“ vs. „Bezahlung“', 'Schlüsselkarten und Sicherheit (FO-108)'],
    learnEn: ['Check-in procedure (FO-102) and guest registration under the Meldegesetz (FO-113)', 'Room not ready, queue (FO-105), room move (FO-107)', 'Check-out and invoice (FO-103), company invoice, VAT number', 'Cash, card payment, pre-authorisation (FO-109, FO-110), drop', 'Deposits, refunds, “Wird verbucht” vs. “Bezahlung”', 'Key cards and security (FO-108)'],
    sysDe: ['Kasse im Kassiererstatus-Dashboard öffnen (Offen) und Kassierer-Authentifizierung', 'Einchecken (I), Zimmer zuweisen (L), Schlüssel erstellen (K); Check-In der Reservierung rückgängig machen', 'Gast zur Warteschlange hinzufügen; Zimmerwechsel mit „Do Not Move“', 'Leistung buchen, Folio aufteilen, Zahlung buchen, Rechnung drucken/mailen', 'Anzahlung (Deposit) buchen, Nullkonten um 11:00 auschecken', 'Kasse schließen und abstimmen, Lost-Postings-Konto prüfen'],
    sysEn: ['Open the cashier in the Kassiererstatus-Dashboard (Offen) and the cashier login', 'Check in (I), assign a room (L), make a key (K); undo a check-in', 'Add a guest to the queue; room move with “Do Not Move”', 'Post a charge, split a folio, post a payment, print/e-mail the invoice', 'Post a deposit, check out zero accounts at 11:00', 'Close and reconcile the cashier, check the lost postings account'],
    proofDe: 'Zehn Check-ins und zehn Check-outs unter Aufsicht, Kasse dreimal ohne Differenz, Kompetenzen 05–07 „Bewertung ausstehend“.', proofEn: 'Ten check-ins and ten check-outs under supervision, cash closed three times without difference, competencies 05–07 “assessment pending”.' },
  { de: 'Woche 4 – Gästeumgang, Spätdienst und Gruppen', en: 'Week 4 – Guest relations, late shift and groups',
    goalDe: 'Schwierige Situationen ruhig lösen, den Spätdienst begleiten und Gruppen vorbereiten.',
    goalEn: 'Resolve difficult situations calmly, shadow the late shift and prepare groups.',
    learnDe: ['Beschwerden mit LAST (GU-101), aufgebrachte und betrunkene Gäste (GU-102, GU-106)', 'Gäste mit Behinderung, Familien, andere Kulturen, Allergien (GU-103 bis GU-105, GU-109)', 'VIPs und Stammgäste (FO-112), besondere Anlässe (GU-110)', 'Gruppenanreise, Rooming-Liste, Master-Konto (EV-102), Schulgruppen (EV-103)', 'Schichtübergabe (FO-111), Weckrufe, Post, Fundsachen', 'DSGVO: Auskunft am Telefon, Datenpannen (Kurs DSGVO, Lektion 3)'],
    learnEn: ['Complaints with LAST (GU-101), angry and intoxicated guests (GU-102, GU-106)', 'Guests with disabilities, families, other cultures, allergies (GU-103 to GU-105, GU-109)', 'VIPs and repeat guests (FO-112), special occasions (GU-110)', 'Group arrival, rooming list, master account (EV-102), school groups (EV-103)', 'Shift handover (FO-111), wake-up calls, mail, lost and found', 'GDPR: information on the phone, data breaches (GDPR course, lesson 3)'],
    sysDe: ['Aufgabe (Task) anlegen und verfolgen: Babybett, VIP-Amenity, Technik', 'VIP-Status und Präferenzen im Profil pflegen', 'Gruppe finden, Rooming-Liste prüfen, Gruppenmitglied einchecken', 'Routing auf Master-PM-Konto vor Anreise prüfen', 'Fundsache als Aufgabe erfassen', 'Übergabe im Übergabebuch / Checkliste „Schichtübergabe“ schreiben'],
    sysEn: ['Create and follow a task: baby cot, VIP amenity, maintenance', 'Maintain VIP status and preferences in the profile', 'Find a group, check the rooming list, check in a group member', 'Check routing to the master PM account before arrival', 'Record lost property as a task', 'Write the handover in the log / “Shift handover” checklist'],
    proofDe: 'Drei Beschwerden selbst gelöst und dokumentiert, eine Gruppenanreise vorbereitet, zwei Spätdienste begleitet.', proofEn: 'Three complaints resolved and documented yourself, one group arrival prepared, two late shifts shadowed.' },
  { de: 'Woche 5 – Tagesabschluss, Nachtdienst und Notfälle', en: 'Week 5 – End of day, night shift and emergencies',
    goalDe: 'Den Tagesabschluss verstehen, eine Nacht begleiten und in Notfällen richtig handeln.',
    goalEn: 'Understand the end of day, shadow a night shift and act correctly in emergencies.',
    learnDe: ['Nachtdienst-Ablauf und Hausregeln (Wiki „Nachtdienst“)', 'Tagesabschluss: POS-Konten, Bereitschaft prüfen, Probleme/Warnungen, Diskrepanzen', 'No-Shows richtig behandeln, VCC für morgige Abreisen', 'Notfälle: Feuer, medizinisch, Systemausfall (SEC-101, SEC-102, SEC-108)', 'Sicherheitsrundgang (SEC-105), verdächtige Personen (SEC-103)'],
    learnEn: ['Night shift routine and house rules (wiki “Night shift”)', 'End of day: POS accounts, check for readiness, red/orange, discrepancies', 'Handling no-shows correctly, VCC for tomorrow’s departures', 'Emergencies: fire, medical, system outage (SEC-101, SEC-102, SEC-108)', 'Security round (SEC-105), suspicious people (SEC-103)'],
    sysDe: ['End-of-Day-Dashboard lesen, Probleme lösen (nur unter Aufsicht starten)', 'Sleep/Skip-Diskrepanz korrigieren', 'No-Show prüfen, Gebühr buchen, No-Show wiederherstellen', 'Berichte: Anreise detailliert, Tagesinformationsbericht, Housekeeping-Bericht', 'Notfallliste (Gäste im Haus) drucken'],
    sysEn: ['Read the End of Day dashboard, solve problems (start only under supervision)', 'Correct a sleep/skip discrepancy', 'Check a no-show, post the fee, reinstate a no-show', 'Reports: arrivals detailed, daily information report, housekeeping report', 'Print the emergency list (in-house guests)'],
    proofDe: 'Eine Nacht begleitet, Kurs „Tagesabschluss, Kasse & Zahlungen“ bestanden, Notfallablauf mündlich erklärt.', proofEn: 'One night shadowed, course “End of day, cashier & payments” passed, emergency procedure explained orally.' },
  { de: 'Woche 6 – Selbstständig arbeiten, Prüfung und Freigabe', en: 'Week 6 – Working independently, exam and approval',
    goalDe: 'Früh- und Spätdienst selbstständig (Trainer:in in Rufweite), Prüfung bestehen, Freigabe durch die Leitung.',
    goalEn: 'Run early and late shifts independently (trainer within reach), pass the exam, approval by management.',
    learnDe: ['Ganze Schichten mit Checkliste Frühdienst bzw. Tagesaufgabenliste', 'Prioritäten setzen, ruhig bleiben bei Andrang', 'Wiederholung: Schwächen aus dem Prüfungsfeedback'],
    learnEn: ['Whole shifts with the early shift checklist or daily task list', 'Set priorities, stay calm when busy', 'Revision: weak areas from the exam feedback'],
    sysDe: ['Alle Systemaufgaben aus der Liste selbstständig (Checkliste „Systemaufgaben Rezeption“)', 'Praxisprüfung P1–P11 in der Schulungsumgebung'],
    sysEn: ['All system tasks on the list independently (checklist “System tasks front office”)', 'Practical exam P1–P11 in the training environment'],
    proofDe: 'Kurse „Shiji Grundlagen“, „Grundausbildung“ (85 %), „Datenschutz an der Rezeption“ bestanden; Praxisprüfung bestanden; Kompetenzen freigegeben; Qualifikation durch Hotelmanagement freigegeben.', proofEn: 'Courses “Shiji basics”, “basic training” (85 %) and “Data protection at the front desk” passed; practical exam passed; competencies approved; qualification approved by management.' },
];

function planPage(de) {
  const L = (a, b) => (de ? a : b);
  return `# ${L('Ausbildungsplan Rezeption – Vollzeit (4-Sterne-Hotel)', 'Training plan: full-time receptionist (4-star hotel)')}

${L('Dieser Plan führt eine neue Rezeptionsmitarbeiterin bzw. einen neuen Rezeptionsmitarbeiter in **6 Wochen** (Vollzeit, ca. 40 Stunden pro Woche) zur selbstständigen Arbeit. Er folgt dem JUFA-Academy-Prinzip: **erklären → vorzeigen → begleitet üben → selbstständig üben → bewerten → freigeben**.', 'This plan takes a new receptionist to independent work in **6 weeks** (full time, about 40 hours a week). It follows the JUFA Academy principle: **explain → demonstrate → supervised practice → independent practice → assess → approve**.')}

> ${L('Der passende Einarbeitungsplan „Rezeption – Vollzeit (6 Wochen)“ wird neuen Mitarbeitenden der Rezeption automatisch zugewiesen. Die Systemaufgaben stehen gesammelt im Wiki „Systemaufgaben Rezeption (Shiji)“.', 'The matching onboarding plan “Front office – full time (6 weeks)” is assigned automatically to new front office staff. All system tasks are listed in the wiki “System tasks front office (Shiji)”.')}

## ${L('Die Rolle', 'The role')}
${L('Die Rezeption ist das Herz des Hotels: erster und letzter Eindruck, Drehscheibe zwischen Gast und allen Abteilungen, verantwortlich für korrekte Daten und korrektes Geld.', 'The front desk is the heart of the hotel: first and last impression, the hub between the guest and every department, responsible for correct data and correct money.')}

| ${L('Bereich', 'Area')} | ${L('Aufgaben', 'Duties')} |
|---|---|
| ${L('Gäste', 'Guests')} | ${L('Begrüßen, Check-in und Check-out, Auskünfte, Wünsche, Beschwerden, VIPs', 'Greeting, check-in and check-out, information, requests, complaints, VIPs')} |
| ${L('Reservierung', 'Reservations')} | ${L('Telefon, E-Mail, Walk-ins, Portale, Änderungen und Stornos', 'Phone, e-mail, walk-ins, portals, changes and cancellations')} |
| ${L('Geld', 'Money')} | ${L('Kassa, Kartenzahlung, Anzahlungen, Rechnungen, Kassenabschluss', 'Cash, card payments, deposits, invoices, closing the cash')} |
| ${L('Daten', 'Data')} | ${L('Gästemeldung, Profile, Notizen – korrekt und datenschutzkonform (DSGVO)', 'Guest registration, profiles, notes – correct and GDPR compliant')} |
| ${L('Koordination', 'Coordination')} | ${L('Housekeeping, Technik, F&B, Gruppen, Schichtübergabe', 'Housekeeping, maintenance, F&B, groups, shift handover')} |
| ${L('Sicherheit', 'Safety')} | ${L('Schlüssel, Notfälle, Brandschutz, Nachtrundgang', 'Keys, emergencies, fire safety, night round')} |

## ${L('Was eine Rezeptionsfachkraft können und verstehen muss', 'What a receptionist must know and understand')}
**${L('Wissen', 'Knowledge')}:** ${L('Haus und Angebote, Zimmerkategorien und Raten, Storno- und Zahlungsbedingungen, Meldegesetz und Ortstaxe, DSGVO, Shiji Daylight, Notfallabläufe, Ansprechpersonen.', 'the hotel and its offers, room types and rates, cancellation and payment terms, registration law and city tax, GDPR, Shiji Daylight, emergency procedures, contacts.')}

**${L('Können', 'Skills')}:** ${L('Reservieren, ein- und auschecken, kassieren und abstimmen, Beschwerden lösen, Gruppen vorbereiten, Übergaben schreiben, Berichte lesen, Prioritäten setzen.', 'booking, checking in and out, taking and reconciling payments, resolving complaints, preparing groups, writing handovers, reading reports, setting priorities.')}

**${L('Haltung', 'Attitude')}:** ${L('freundlich, ruhig, genau, verschwiegen, hilfsbereit, verantwortungsbewusst – „Der Gast steht im Mittelpunkt“.', 'friendly, calm, accurate, discreet, helpful, responsible – “guest first”.')}

## ${L('Wochenplan', 'Week-by-week plan')}
${WEEKS.map(w => `### ${de ? w.de : w.en}
**${L('Ziel', 'Goal')}:** ${de ? w.goalDe : w.goalEn}

**${L('Lernen und verstehen', 'Learn and understand')}**
${(de ? w.learnDe : w.learnEn).map(x => `- ${x}`).join('\n')}

**${L('Im System (Shiji) üben', 'Practise in the system (Shiji)')}**
${(de ? w.sysDe : w.sysEn).map(x => `- ${x}`).join('\n')}

**${L('Nachweis', 'Evidence')}:** ${de ? w.proofDe : w.proofEn}`).join('\n\n')}

## ${L('Datenschutz (DSGVO) – durch alle Wochen', 'Data protection (GDPR) – throughout all weeks')}
${L('Datenschutz ist kein eigenes Thema für einen Tag, sondern Teil jedes Handgriffs: beim Telefonieren, beim Check-in, im System und beim Wegwerfen von Papier. Pflichtkurs: **„Datenschutz an der Rezeption (DSGVO)“** mit Quiz, jährlich zu wiederholen.', 'Data protection is not a one-day topic but part of every task: on the phone, at check-in, in the system and when throwing away paper. Mandatory course: **“Data protection at the front desk (GDPR)”** with a quiz, repeated every year.')}

## ${L('Bewertung und Freigabe', 'Assessment and approval')}
| ${L('Wann', 'When')} | ${L('Was', 'What')} |
|---|---|
| ${L('Jeden Tag', 'Every day')} | ${L('Tagesaufgabenliste mit Reflexion, Feedback der Trainerin bzw. des Trainers', 'Daily task list with reflection, trainer feedback')} |
| ${L('Jeden Freitag', 'Every Friday')} | ${L('Wochengespräch (15 Minuten): Was lief gut, was üben wir nächste Woche?', 'Weekly talk (15 minutes): what went well, what do we practise next week?')} |
| ${L('Woche 3 und 6', 'Weeks 3 and 6')} | ${L('Kompetenzen in der Kompetenzmatrix abzeichnen', 'Sign off competencies in the competency matrix')} |
| ${L('Woche 6', 'Week 6')} | ${L('Schriftliche Prüfung (85 %), Praxisprüfung P1–P11, DSGVO-Quiz (80 %)', 'Written exam (85 %), practical exam P1–P11, GDPR quiz (80 %)')} |
| ${L('Ende Woche 6', 'End of week 6')} | ${L('Freigabe der Qualifikation durch das Hotelmanagement; danach selbstständiger Einsatz', 'Qualification approved by hotel management; independent work afterwards')} |

${L('Kein Nachtdienst und kein Tagesabschluss allein, bevor Kompetenz „11 Nachtaudit“ freigegeben ist.', 'No night shift and no end of day alone before competency “11 Night audit” is approved.')}`;
}

/* ------------------------------------------------------------------ */
/* 2. System tasks (wiki + sign-off checklist)                         */
/* ------------------------------------------------------------------ */
const SYS = [
  ['Schichtbeginn', 'Start of shift', [
    ['Mit eigenem Benutzer anmelden – nie mit fremdem Zugang arbeiten', 'Log in with your own user – never work with someone else’s login'],
    ['Haus, Geschäftsdatum und Arbeitsstation prüfen', 'Check property, business date and workstation'],
    ['Kassenwesen → Kassiererstatus-Dashboard: eigene Kasse auf Offen (eigenes Kassierergeheimnis)', 'Kassenwesen → Kassiererstatus-Dashboard: set your own cashier to Offen (your own cashier secret)'],
    ['Status-Dashboard des Hotels: verkaufte Zimmer, Belegung, OOO, Housekeeping-Aufteilung', 'Status-Dashboard des Hotels: rooms sold, occupancy, OOO, housekeeping split'],
    ['Glocke: Benachrichtigungen lesen; Task Manager nach „Reception“ filtern und offene Aufgaben abarbeiten', 'Bell: read notifications; filter the Task Manager for “Reception” and work through open tasks'],
    ['Empfangs-Dashboard: Kacheln Ankünfte, In-House, Abreisen, Housekeeping prüfen; Spalten Anmerkungen und Aufgaben lesen', 'Empfangs-Dashboard: check the tiles Ankünfte, In-House, Abreisen, Housekeeping; read the Anmerkungen and Aufgaben columns'],
    ['Ergebnis des Tagesabschlusses und Berichte der Nacht prüfen', 'Check the end-of-day result and the night reports'],
  ]],
  ['Reservierung', 'Reservations', [
    ['Profil mit zwei Angaben suchen, erst dann neu anlegen', 'Search the profile with two details, only then create a new one'],
    ['Reservierung über die Verfügbarkeitsabfrage anlegen: Daten, Personen, Kategorie, Rate, Garantie, Notizen', 'Create a reservation via the availability inquiry: dates, guests, room type, rate, guarantee, notes'],
    ['Bestätigung, Änderung oder Stornierung per E-Mail senden', 'Send the confirmation, change or cancellation by e-mail'],
    ['Stornieren mit Gebühr, Grund und Kommentar; bei Bedarf wiederherstellen', 'Cancel with fee, reason and comment; reinstate if needed'],
    ['Portalbuchungen prüfen: SZ oder VCC vermerken, Ortstaxe notieren', 'Check portal bookings: note SZ or VCC, note city tax'],
    ['Reservierungskontrolle für die nächsten 3 Tage (Zimmer, Zahlung, Notizen)', 'Reservation check for the next 3 days (rooms, payment, notes)'],
  ]],
  ['Anreise und Check-in', 'Arrival and check-in', [
    ['Zimmer vorab zuweisen (einzeln oder Raum zuweisen)', 'Pre-assign rooms (individually or with Assign room)'],
    ['Notizen, VIP, Präferenzen und Zahlung der Reservierung lesen', 'Read notes, VIP, preferences and payment of the reservation'],
    ['Meldedaten vollständig erfassen (Meldegesetz)', 'Record registration data completely (Meldegesetz)'],
    ['Einchecken nur in ein sauberes Zimmer, Schlüsselkarte erstellen', 'Check in only to a clean room, create the key card'],
    ['Zimmer nicht fertig: Gast zur Warteschlange hinzufügen', 'Room not ready: add the guest to the queue'],
    ['Walk-in: Verfügbarkeit, Reservierung, Vorauszahlung, Check-in', 'Walk-in: availability, reservation, prepayment, check-in'],
  ]],
  ['Gäste im Haus', 'Guests in house', [
    ['Zimmerwechsel: „Do not move“ prüfen, zuweisen, Schlüssel neu codieren', 'Room move: check “Do not move”, assign, re-encode the key'],
    ['Aufenthalt verlängern oder verkürzen (Verfügbarkeit und Rate prüfen)', 'Extend or shorten a stay (check availability and rate)'],
    ['Aufgaben anlegen: Babybett, VIP-Amenity, Technik, Fundsache', 'Create tasks: baby cot, VIP amenity, maintenance, lost property'],
    ['Leistungen (Minibar, Parken, Frühstück) auf das richtige Folio buchen', 'Post charges (minibar, parking, breakfast) to the right folio'],
    ['Abrechnungsanweisung (Routing) für Firma oder Gruppe einrichten und prüfen', 'Set up and check a billing instruction (routing) for a company or group'],
  ]],
  ['Abreise und Kassa', 'Departure and cash', [
    ['Abreisen vorbereiten: Folios prüfen, Firmenfolio anlegen', 'Prepare departures: check folios, create company folio'],
    ['Zahlung buchen (Karte am Terminal, Bar), Rechnung drucken oder mailen', 'Post the payment (card at the terminal, cash), print or e-mail the invoice'],
    ['Zahlung / Begleichung bis Gesamtsaldo mit Steuern 0,00 EUR, dann Auschecken – Zimmer wird schmutzig', 'Zahlung / Begleichung until Gesamtsaldo mit Steuern is 0.00 EUR, then Auschecken – room turns dirty'],
    ['Um 11:00 Nullkonten auschecken', 'Check out zero accounts at 11:00'],
    ['Anzahlung buchen; Korrektur und Rückerstattung nur nach Verfahren mit Grund', 'Post a deposit; corrections and refunds only by procedure with a reason'],
    ['Kasse schließen, Belege und Bargeld abstimmen, Drop, Lost-Postings-Konto prüfen', 'Close the cashier, reconcile receipts and cash, drop, check lost postings'],
  ]],
  ['Gruppen und Veranstaltungen', 'Groups and events', [
    ['Gruppe und Rooming-Liste prüfen, Zimmer zuweisen, Schlüssel vorbereiten', 'Check group and rooming list, assign rooms, prepare keys'],
    ['Routing auf das Master-PM-Konto vor dem Check-in prüfen', 'Check routing to the master PM account before check-in'],
    ['Busparkplatz im Conference Diary prüfen bzw. buchen', 'Check or book bus parking in the Conference Diary'],
    ['Freiplatz nur am Anreisetag als Minusbetrag buchen', 'Post free places only on the day of arrival as a negative amount'],
  ]],
  ['Schichtende und Nacht', 'End of shift and night', [
    ['Übergabe schreiben: offene Anreisen, Probleme, VIPs, Zahlungen', 'Write the handover: open arrivals, problems, VIPs, payments'],
    ['Berichte drucken: Anreise detailliert, Tagesinformationsbericht, Notfallliste', 'Print reports: arrivals detailed, daily information report, emergency list'],
    ['Schichtende: Bargeld mit dem Saldo im Kassiererstatus-Dashboard vergleichen, Kasse schließen', 'End of shift: compare cash with the Saldo in the Kassiererstatus-Dashboard, close your cashier'],
    ['Tagesabschluss nur mit Berechtigung: POS-Konten, Bereitschaft prüfen, Probleme lösen, Erneut prüfen, Tagesabschluss starten', 'End of day only with permission: POS accounts, Bereitschaft prüfen, solve problems, Erneut prüfen, Tagesabschluss starten'],
    ['Abmelden bzw. Arbeitsplatz sperren', 'Log out or lock the workstation'],
  ]],
  ['Datenschutz im System', 'Data protection in the system', [
    ['Keine Kartennummern, Prüfziffern oder Gesundheitsdetails in Notizen', 'No card numbers, security codes or health details in notes'],
    ['Nur notwendige, sachliche Notizen – nie abwertende Bemerkungen', 'Only necessary, factual notes – never disparaging remarks'],
    ['Dubletten der Dienstleitung melden; Zusammenführen über „Profil Duplikate“ (endgültig – vorher prüfen)', 'Report duplicates to the duty manager; merged via “Profil Duplikate” (final – check first)'],
    ['Auskunfts- und Löschanfragen nicht selbst bearbeiten, sondern weiterleiten', 'Do not handle access or deletion requests yourself – forward them'],
    ['Bildschirm abwenden, bei jedem Verlassen sperren, Ausdrucke vernichten', 'Turn the screen away, lock it whenever you leave, shred printouts'],
  ]],
];

function sysPage(de) {
  const L = (a, b) => (de ? a : b);
  return `# ${L('Systemaufgaben Rezeption (Shiji Daylight)', 'System tasks front office (Shiji Daylight)')}

${L('Alles, was eine Rezeptionsfachkraft im System können muss – nach Situation geordnet. Die Abzeichnung erfolgt mit der Checkliste **„Systemaufgaben Rezeption – Abzeichnung“** (Trainer:in hakt ab, wenn die Aufgabe selbstständig gezeigt wurde). Wie es genau geht, steht in den verlinkten Wiki-Seiten (Check-in, Reservierungen, Kasse, Tagesabschluss, Shiji-Hauptmenü).', 'Everything a receptionist must be able to do in the system – sorted by situation. Sign-off uses the checklist **“System tasks front office – sign-off”** (the trainer ticks once the task was shown independently). How exactly is explained in the wiki pages (check-in, reservations, cashier, end of day, Shiji main menu).')}

${SYS.map(([gDe, gEn, items]) => `## ${de ? gDe : gEn}\n${items.map(([a, b]) => `- [ ] ${de ? a : b}`).join('\n')}`).join('\n\n')}

> ${L('Menünamen können je nach Version abweichen. Unsicher? Erst fragen, dann buchen – besonders bei Geld, Stornos und Zimmerbestand.', 'Menu names can differ by version. Unsure? Ask first, then post – especially for money, cancellations and room inventory.')}`;
}

function checklist() {
  return {
    key: 'rec-system', department: 'Rezeption', shift: '', trainer: true,
    title: T('Systemaufgaben Rezeption – Abzeichnung', 'System tasks front office – sign-off'),
    description: T('Trainer:in hakt jede Aufgabe ab, sobald die/der Auszubildende sie selbstständig im System gezeigt hat. Name der/des Auszubildenden in die Notizen.', 'The trainer ticks each task once the trainee has shown it independently in the system. Trainee name in the notes.'),
    sections: SYS.map(([gDe, gEn, items]) => ({ title: T(gDe, gEn), items: items.map(([a, b]) => ({ text: T(a, b), required: true })) })),
  };
}

/* ------------------------------------------------------------------ */
/* 3. GDPR course with quiz                                            */
/* ------------------------------------------------------------------ */
const lesson = (de, en, bDe, bEn) => ({ title: T(de, en), body: T(bDe, bEn) });
const q = (de, en, oDe, oEn, a, exDe, exEn, type = 'single') => ({ text: T(de, en), type, options: oDe.map((o, i) => T(o, oEn[i])), answer: Array.isArray(a) ? a : [a], explain: T(exDe, exEn) });
const tf = (de, en, isTrue, exDe, exEn) => ({ text: T(de, en), type: 'truefalse', options: [T('Richtig', 'True'), T('Falsch', 'False')], answer: [isTrue ? 0 : 1], explain: T(exDe, exEn) });

function gdprCourse() {
  return {
    key: 'gdpr', published: true, mandatory: true, validMonths: 12, departments: [],
    title: T('Datenschutz an der Rezeption (DSGVO)', 'Data protection at the front desk (GDPR)'),
    description: T('Pflicht für alle mit Gästekontakt, jährlich zu wiederholen. 3 kurze Lektionen und ein Quiz mit 12 Fragen (Bestehensgrenze 80 %).', 'Mandatory for everyone with guest contact, repeated every year. 3 short lessons and a 12-question quiz (pass mark 80 %).'),
    lessons: [
      lesson('Lektion 1: Grundlagen der DSGVO', 'Lesson 1: GDPR basics',
`# Grundlagen der DSGVO

Die **Datenschutz-Grundverordnung (DSGVO)** gilt in der ganzen EU, in Österreich ergänzt durch das Datenschutzgesetz (DSG). Sie schützt **personenbezogene Daten** – alles, was eine Person identifiziert oder identifizierbar macht.

## Was sind personenbezogene Daten im Hotel?
- Name, Adresse, Geburtsdatum, Staatsangehörigkeit, Ausweisnummer
- Telefon, E-Mail, Zimmernummer, Aufenthaltsdaten, Autokennzeichen
- Zahlungsdaten, Rechnungen, Unterschriften
- **Besondere Kategorien** (besonders geschützt): Gesundheit (Allergien, Behinderung), Religion (z. B. aus Essenswünschen erkennbar)
- Videoaufnahmen, Fotos

## Die Grundsätze
1. **Rechtmäßig, fair, transparent** – der Gast weiß, was wir mit seinen Daten tun (Datenschutzerklärung).
2. **Zweckbindung** – nur für den Zweck, für den wir sie bekommen haben.
3. **Datenminimierung** – nur das Nötige erfassen.
4. **Richtigkeit** – Daten korrekt halten.
5. **Speicherbegrenzung** – nicht länger als nötig bzw. gesetzlich vorgeschrieben.
6. **Integrität und Vertraulichkeit** – sicher aufbewahren, Zugriff nur für Befugte.

## Warum dürfen wir Daten verarbeiten? (Rechtsgrundlagen)
- **Vertrag:** Reservierung und Aufenthalt
- **Gesetzliche Pflicht:** Gästemeldung nach Meldegesetz, Rechnungen (Steuerrecht)
- **Einwilligung:** z. B. Newsletter – nur mit aktiver Zustimmung (Opt-in)
- **Berechtigtes Interesse:** z. B. Videoüberwachung zur Sicherheit, mit Hinweisschild

> Wer gegen die DSGVO verstößt, riskiert hohe Strafen für das Hotel und das Vertrauen der Gäste.`,
`# GDPR basics

The **General Data Protection Regulation (GDPR)** applies throughout the EU, supplemented in Austria by the Data Protection Act (DSG). It protects **personal data** – anything that identifies a person or makes them identifiable.

## What is personal data in a hotel?
- Name, address, date of birth, nationality, ID number
- Phone, e-mail, room number, stay dates, car number plate
- Payment data, invoices, signatures
- **Special categories** (extra protection): health (allergies, disability), religion (e.g. visible from dietary wishes)
- Video recordings, photos

## The principles
1. **Lawful, fair, transparent** – the guest knows what we do with their data (privacy notice).
2. **Purpose limitation** – only for the purpose we received it for.
3. **Data minimisation** – collect only what is needed.
4. **Accuracy** – keep data correct.
5. **Storage limitation** – no longer than needed or required by law.
6. **Integrity and confidentiality** – store securely, access only for authorised people.

## Why may we process data? (legal bases)
- **Contract:** reservation and stay
- **Legal obligation:** guest registration under the Meldegesetz, invoices (tax law)
- **Consent:** e.g. newsletter – only with active opt-in
- **Legitimate interest:** e.g. CCTV for security, with a sign

> Breaking the GDPR risks heavy fines for the hotel and the guests' trust.`),
      lesson('Lektion 2: DSGVO im Alltag an der Rezeption', 'Lesson 2: GDPR in daily front desk work',
`# DSGVO im Alltag an der Rezeption

## Am Schalter
- Zimmernummern **nicht laut** nennen – auf der Schlüsselkartenhülle zeigen.
- Bildschirm von Gästen **abwenden**, beim Verlassen **sperren** (Windows + L).
- **Clean Desk:** keine Listen, Meldescheine oder Ausdrucke offen liegen lassen.
- Ausweise **ansehen**, aber **nicht mit dem privaten Handy fotografieren**.

## Am Telefon
- Nie bestätigen, **ob** jemand im Haus wohnt oder **in welchem Zimmer** – anbieten, eine Nachricht aufzunehmen oder durchzustellen.
- Bei Fragen zur eigenen Buchung die **Identität prüfen** (Buchungsnummer, Adresse, Ankunftsdatum).
- Auskünfte an Polizei oder Behörden nur nach Rücksprache mit der Leitung.

## Im System (Shiji) und per E-Mail
- **Notizen sachlich und nötig:** „wünscht ruhiges Zimmer“ – ja. „unfreundlich, betrunken“ – nein.
- **Nie Kartennummern oder Prüfziffern** in Notizen, E-Mails oder auf Zetteln (auch PCI-Regel).
- Gesundheitsdaten nur, wenn für den Aufenthalt nötig (z. B. Allergie fürs Frühstück) und neutral formuliert.
- E-Mails: **Empfänger prüfen**, bei mehreren Gästen **BCC** verwenden, keine Gästelisten an falsche Adressen.
- Keine Dubletten anlegen; Daten aktuell halten.

## Aufbewahren und vernichten
- Meldedaten nach gesetzlicher Frist aufbewahren (Gästeverzeichnis in Österreich: 7 Jahre) – danach löschen bzw. vernichten.
- Papier mit Gästedaten in den **Aktenvernichter**, nie in den normalen Müll.
- Kreditkartenbelege sicher verschlossen aufbewahren.

## Marketing
- Newsletter nur mit **aktiver Einwilligung** (nicht vorab angehakt).
- Fotos von Gästen (z. B. für Social Media) nur mit Einwilligung.`,
`# GDPR in daily front desk work

## At the desk
- Do **not** say room numbers out loud – show them on the key card holder.
- Turn the screen **away** from guests, **lock** it when you leave (Windows + L).
- **Clean desk:** no lists, registration forms or printouts lying around.
- **Look at** IDs, but **never photograph them on a private phone**.

## On the phone
- Never confirm **whether** someone is staying or **in which room** – offer to take a message or put the call through.
- For questions about their own booking, **check identity** (booking number, address, arrival date).
- Information for police or authorities only after consulting management.

## In the system (Shiji) and by e-mail
- **Notes factual and necessary:** “wants a quiet room” – yes. “rude, drunk” – no.
- **Never card numbers or security codes** in notes, e-mails or on paper (PCI rule too).
- Health data only if needed for the stay (e.g. allergy for breakfast) and worded neutrally.
- E-mails: **check recipients**, use **BCC** for several guests, never send guest lists to the wrong address.
- Do not create duplicates; keep data up to date.

## Storing and destroying
- Keep registration data for the legal period (guest register in Austria: 7 years) – then delete or destroy it.
- Paper with guest data goes into the **shredder**, never the normal bin.
- Keep card receipts locked away.

## Marketing
- Newsletter only with **active consent** (not pre-ticked).
- Photos of guests (e.g. for social media) only with consent.`),
      lesson('Lektion 3: Rechte der Gäste und Datenpannen', 'Lesson 3: Guests’ rights and data breaches',
`# Rechte der Gäste und Datenpannen

## Die Rechte der Gäste
| Recht | Was der Gast verlangen kann |
|---|---|
| Auskunft | welche Daten wir über ihn haben |
| Berichtigung | falsche Daten korrigieren |
| Löschung | Daten löschen, **außer** wir müssen sie gesetzlich aufbewahren (z. B. Meldedaten, Rechnungen) |
| Einschränkung, Widerspruch | z. B. gegen Werbung |
| Datenübertragbarkeit | Daten in gängigem Format erhalten |

**Was du tust:** Anfrage freundlich annehmen, **nicht selbst bearbeiten**, sondern mit Name, Kontakt und Datum an die Leitung bzw. die/den Datenschutzverantwortliche:n weiterleiten. Das Hotel muss **innerhalb eines Monats** antworten. Identität vor jeder Auskunft prüfen.

## Datenpanne – was ist das?
Jede Verletzung der Sicherheit von Daten, z. B.:
- E-Mail mit Gästedaten an den falschen Empfänger
- verlorene Liste, verlorener USB-Stick, gestohlenes Handy mit Gästedaten
- jemand Unbefugtes hat Zugriff auf das System oder sieht Meldescheine
- Daten einem Anrufer gegeben, der sich als jemand anderes ausgab

## Was du bei einer Datenpanne tust
1. **Sofort** der Leitung bzw. der/dem Datenschutzverantwortlichen melden – nicht vertuschen, auch nicht aus Scham.
2. Weiteren Schaden stoppen (E-Mail-Empfänger um Löschung bitten, Zugang sperren lassen).
3. Festhalten: was, wann, welche Daten, wer betroffen.
4. Die Meldung an die **Datenschutzbehörde** macht das Hotel – **innerhalb von 72 Stunden**.

> Fehler passieren. Gefährlich wird es, wenn sie verschwiegen werden.`,
`# Guests' rights and data breaches

## Guests' rights
| Right | What the guest can ask for |
|---|---|
| Access | which data we hold about them |
| Rectification | correct wrong data |
| Erasure | delete data, **unless** we must keep it by law (e.g. registration data, invoices) |
| Restriction, objection | e.g. to marketing |
| Portability | receive data in a common format |

**What you do:** accept the request politely, **do not handle it yourself**, forward it with name, contact and date to management or the data protection officer. The hotel must reply **within one month**. Check identity before giving any information.

## What is a data breach?
Any breach of data security, for example:
- e-mail with guest data sent to the wrong recipient
- lost list, lost USB stick, stolen phone with guest data
- someone unauthorised accesses the system or sees registration forms
- data given to a caller who pretended to be someone else

## What you do in a data breach
1. Report it **immediately** to management or the data protection officer – don't cover it up, even out of embarrassment.
2. Stop further damage (ask the e-mail recipient to delete it, have access blocked).
3. Record: what, when, which data, who is affected.
4. The hotel reports to the **data protection authority** – **within 72 hours**.

> Mistakes happen. They become dangerous when they are kept quiet.`),
    ],
    exam: { passMark: 80, drawCount: 0, questions: [
      q('Was sind personenbezogene Daten?', 'What is personal data?', ['Nur Name und Adresse', 'Alle Informationen, die eine Person identifizieren oder identifizierbar machen', 'Nur Daten auf dem Ausweis'], ['Only name and address', 'Any information that identifies a person or makes them identifiable', 'Only data on the ID'], 1, 'Auch Zimmernummer, Kennzeichen, E-Mail oder Aufenthaltsdaten sind personenbezogen.', 'Room number, plate number, e-mail or stay dates are personal data too.'),
      q('Ein Anrufer fragt: „Wohnt Herr Maier bei Ihnen? Welches Zimmer?“ Was antwortest du?', 'A caller asks: “Is Mr Maier staying with you? Which room?” What do you say?', ['Die Zimmernummer nennen', 'Weder bestätigen noch Zimmer nennen – anbieten, eine Nachricht aufzunehmen oder durchzustellen', 'Nur bestätigen, dass er da ist'], ['Give the room number', 'Neither confirm nor give the room – offer to take a message or put the call through', 'Only confirm he is staying'], 1, 'Schon die Bestätigung, dass jemand im Haus ist, ist eine Weitergabe personenbezogener Daten.', 'Even confirming that someone is staying discloses personal data.'),
      q('Welche Notiz gehört ins Gästeprofil?', 'Which note belongs in the guest profile?', ['„Gast war betrunken und unhöflich“', '„Wünscht ruhiges Zimmer, Allergie: Nüsse“', '„Kreditkarte 4111… Prüfziffer 123“'], ['“Guest was drunk and rude”', '“Wants a quiet room, allergy: nuts”', '“Credit card 4111… CVV 123”'], 1, 'Notizen nur sachlich und für den Aufenthalt nötig. Kartendaten nie in Notizen.', 'Notes only factual and needed for the stay. Never card data in notes.'),
      tf('Du darfst den Ausweis eines Gastes mit deinem privaten Handy fotografieren, um Zeit zu sparen.', 'You may photograph a guest’s ID with your private phone to save time.', false, 'Private Geräte sind nicht sicher und nicht erlaubt. Ausweis ansehen und Daten im System erfassen.', 'Private devices are not secure and not allowed. Look at the ID and record the data in the system.'),
      q('Ein Gast möchte, dass alle seine Daten gelöscht werden. Was tust du?', 'A guest wants all their data deleted. What do you do?', ['Sofort alles im System löschen', 'Die Anfrage aufnehmen und an Leitung/Datenschutzverantwortliche weiterleiten', 'Ablehnen, weil das nicht geht'], ['Delete everything in the system immediately', 'Take the request and forward it to management/data protection officer', 'Refuse because it is not possible'], 1, 'Manche Daten müssen gesetzlich aufbewahrt werden (Meldedaten, Rechnungen). Die Verantwortlichen prüfen und antworten innerhalb eines Monats.', 'Some data must be kept by law (registration, invoices). The responsible people check and reply within one month.'),
      q('Du hast eine E-Mail mit der Gästeliste einer Gruppe an die falsche Adresse geschickt. Was tust du zuerst?', 'You sent an e-mail with a group’s guest list to the wrong address. What do you do first?', ['Nichts sagen und hoffen, dass es keiner merkt', 'Sofort der Leitung bzw. Datenschutzverantwortlichen melden', 'Die E-Mail im Gesendet-Ordner löschen'], ['Say nothing and hope nobody notices', 'Report it immediately to management or the data protection officer', 'Delete the e-mail from the sent folder'], 1, 'Das ist eine Datenpanne. Das Hotel muss sie eventuell binnen 72 Stunden der Behörde melden – deshalb sofort melden.', 'This is a data breach. The hotel may have to report it to the authority within 72 hours – so report it immediately.'),
      q('Innerhalb welcher Frist muss eine meldepflichtige Datenpanne der Datenschutzbehörde gemeldet werden?', 'Within what time must a reportable data breach be reported to the authority?', ['24 Stunden', '72 Stunden', '30 Tage'], ['24 hours', '72 hours', '30 days'], 1, 'Die DSGVO sieht 72 Stunden ab Bekanntwerden vor. Die Meldung macht das Hotel, nicht du.', 'The GDPR sets 72 hours from becoming aware. The hotel reports it, not you.'),
      q('Wann darfst du einem Gast den Newsletter schicken?', 'When may you send a guest the newsletter?', ['Immer, wenn wir die E-Mail haben', 'Nur mit aktiver Einwilligung (Opt-in)', 'Wenn das Kästchen im Formular vorab angehakt war'], ['Always if we have the e-mail', 'Only with active consent (opt-in)', 'If the box in the form was pre-ticked'], 1, 'Werbung braucht eine freiwillige, aktive Einwilligung. Vorab angehakte Kästchen zählen nicht.', 'Marketing needs free, active consent. Pre-ticked boxes do not count.'),
      q('Was machst du mit einem ausgedruckten Anreisebericht am Schichtende?', 'What do you do with a printed arrivals report at the end of the shift?', ['In den Papiermüll', 'Liegen lassen für die nächste Schicht', 'In den Aktenvernichter bzw. sicher verwahren'], ['Into the paper bin', 'Leave it for the next shift', 'Shred it or keep it locked away'], 2, 'Ausdrucke mit Gästedaten gehören nie in den normalen Müll.', 'Printouts with guest data never go into the normal bin.'),
      q('Warum dürfen wir Meldedaten speichern, auch ohne Einwilligung?', 'Why may we store registration data even without consent?', ['Weil der Gast unterschrieben hat', 'Wegen einer gesetzlichen Pflicht (Meldegesetz)', 'Weil wir sie für Werbung brauchen'], ['Because the guest signed', 'Because of a legal obligation (Meldegesetz)', 'Because we need it for marketing'], 1, 'Die Gästemeldung ist gesetzlich vorgeschrieben – das ist die Rechtsgrundlage.', 'Guest registration is required by law – that is the legal basis.'),
      q('Welche dieser Handlungen schützen Gästedaten? (alle zutreffenden)', 'Which of these protect guest data? (select all)', ['Bildschirm sperren beim Verlassen', 'Zimmernummer laut nennen', 'E-Mails an mehrere Gäste in BCC', 'Meldescheine offen liegen lassen'], ['Lock the screen when leaving', 'Say the room number out loud', 'E-mails to several guests in BCC', 'Leave registration forms lying around'], [0, 2], 'Sperren und BCC schützen. Laut sagen und offen liegen lassen gefährden Daten.', 'Locking and BCC protect. Saying aloud and leaving forms out put data at risk.', 'multi'),
      tf('Allergien eines Gastes darfst du notieren, wenn sie für den Aufenthalt nötig sind, und solltest sie neutral formulieren.', 'You may note a guest’s allergies if needed for the stay and should word them neutrally.', true, 'Gesundheitsdaten sind besonders geschützt: nur wenn nötig, sachlich, nur für Befugte sichtbar.', 'Health data has extra protection: only if needed, factual, visible only to authorised staff.'),
    ] },
  };
}

/* ------------------------------------------------------------------ */
function wiki() {
  return [
    { key: 'rec-plan', order: 5, category: 'Erste Schritte', requireRead: true, departments: ['Rezeption'],
      title: T('Ausbildungsplan Rezeption – Vollzeit (6 Wochen)', 'Training plan: full-time receptionist (6 weeks)'), body: T(planPage(true), planPage(false)) },
    { key: 'rec-system', order: 6, category: 'Shiji / Daylight PMS', requireRead: false, departments: ['Rezeption'],
      title: T('Systemaufgaben Rezeption (Shiji)', 'System tasks front office (Shiji)'), body: T(sysPage(true), sysPage(false)) },
  ];
}

/** 6-week onboarding plan, ~5 working days per week. step(day, type, refId, text) */
function path({ id, step, w, c, k }) {
  const day = (week, d) => (week - 1) * 7 + d; // calendar days: Mon = 1, Tue = 2 …
  const task = (de, en) => T(de, en);
  return {
    id: id('p'), department: 'Rezeption', name: T('Rezeption – Vollzeit (6 Wochen)', 'Front office – full time (6 weeks)'), steps: [
      // week 1
      step(day(1, 1), 'wiki', w('rec-plan')), step(day(1, 1), 'wiki', w('welcome')), step(day(1, 1), 'wiki', w('ac-basics')),
      step(day(1, 1), 'task', '', task('Hausrundgang, Fluchtwege und Sammelplatz zeigen lassen', 'Get a tour incl. escape routes and assembly point')),
      step(day(1, 1), 'task', '', task('Eigenen Shiji-Benutzer und Kassierer-Geheimnis erhalten, Passwort ändern', 'Get your Shiji user and cashier secret, change your password')),
      step(day(1, 2), 'course', c('gdpr')), step(day(1, 2), 'wiki', w('sop-sec-101')), step(day(1, 2), 'wiki', w('ac-legal')),
      step(day(1, 3), 'wiki', w('menu')), step(day(1, 3), 'wiki', w('shiji-overview')), step(day(1, 3), 'course', c('sop-pms')), step(day(1, 3), 'wiki', w('sop-fo-101')), step(day(1, 3), 'wiki', w('sop-res-106')),
      step(day(1, 4), 'course', c('shiji6')), step(day(1, 5), 'task', '', task('Übungsbildschirm: Check-in, Zimmer nicht fertig und Zimmerwechsel im Shiji-Testsystem üben, jeweils mit Bestätigungsnummer', 'Practice screen: do check-in, room not ready and room move in the Shiji test system, each with the confirmation number')),
      step(day(1, 5), 'task', '', task('Wochengespräch mit Trainer:in', 'Weekly talk with your trainer')),
      // week 2
      step(day(2, 1), 'wiki', w('profiles')), step(day(2, 1), 'wiki', w('reservations')), step(day(2, 2), 'wiki', w('sop-res-101')), step(day(2, 2), 'wiki', w('sop-res-102')),
      step(day(2, 3), 'wiki', w('sop-res-103')), step(day(2, 3), 'wiki', w('sop-res-104')), step(day(2, 3), 'wiki', w('sop-res-108')), step(day(2, 4), 'wiki', w('sop-res-107')),
      step(day(2, 4), 'task', '', task('Fünf Übungsreservierungen (Telefon und E-Mail) in der Schulungsumgebung', 'Five practice reservations (phone and e-mail) in the training environment')),
      step(day(2, 5), 'wiki', w('faq')), step(day(2, 5), 'task', '', task('Wochengespräch mit Trainer:in', 'Weekly talk with your trainer')),
      // week 3
      step(day(3, 1), 'course', c('sop-desk')), step(day(3, 1), 'checklist', k('sop-shift')), step(day(3, 1), 'wiki', w('checkin')), step(day(3, 1), 'wiki', w('sop-fo-102')), step(day(3, 1), 'wiki', w('sop-fo-113')), step(day(3, 2), 'wiki', w('rooms')),
      step(day(3, 2), 'wiki', w('sop-fo-105')), step(day(3, 3), 'wiki', w('sop-fo-103')), step(day(3, 3), 'wiki', w('deposits')), step(day(3, 4), 'wiki', w('cashier')),
      step(day(3, 4), 'wiki', w('sop-fo-109')), step(day(3, 4), 'wiki', w('sop-fo-110')),
      step(day(3, 5), 'checklist', k('morning')), step(day(3, 5), 'task', '', task('Kompetenzen 05–07 zur Bewertung anmelden', 'Request assessment for competencies 05–07')),
      // week 4
      step(day(4, 1), 'wiki', w('sop-gu-101')), step(day(4, 1), 'wiki', w('sop-gu-102')), step(day(4, 2), 'wiki', w('sop-gu-103')), step(day(4, 2), 'wiki', w('sop-gu-109')),
      step(day(4, 2), 'wiki', w('sop-fo-112')), step(day(4, 3), 'wiki', w('small-tasks')), step(day(4, 3), 'wiki', w('sop-ev-102')), step(day(4, 3), 'wiki', w('schools')),
      step(day(4, 4), 'wiki', w('sop-fo-111')), step(day(4, 4), 'checklist', k('ac-handover')), step(day(4, 5), 'task', '', task('Zwei Spätdienste begleiten', 'Shadow two late shifts')),
      step(day(4, 5), 'course', c('sop-groups')),
      // week 5
      step(day(5, 1), 'wiki', w('night-rules')), step(day(5, 1), 'wiki', w('eod')), step(day(5, 2), 'wiki', w('outage')), step(day(5, 2), 'wiki', w('sop-sec-102')),
      step(day(5, 2), 'wiki', w('sop-sec-108')), step(day(5, 3), 'course', c('eod')), step(day(5, 4), 'task', '', task('Einen Nachtdienst mit Tagesabschluss begleiten', 'Shadow one night shift including the end of day')),
      // week 6
      step(day(6, 1), 'wiki', w('rec-system')), step(day(6, 1), 'course', c('basic')), step(day(6, 2), 'course', c('academy')), step(day(6, 3), 'course', c('shiji-exam')), step(day(6, 4), 'checklist', k('shiji-exam-practical')),
      step(day(6, 3), 'checklist', k('rec-system')), step(day(6, 4), 'checklist', k('practical')),
      step(day(6, 5), 'checklist', k('ac-ack')), step(day(6, 5), 'task', '', task('Abschlussgespräch und Freigabe der Qualifikation durch das Hotelmanagement', 'Final talk and qualification approval by hotel management')),
    ] };
}

module.exports = { wiki, gdprCourse, checklist, path };
