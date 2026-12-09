// JUFA Academy master manual – course with question bank, checklists and forms (German + English).
const T = (de, en) => ({ de, en });
const lesson = (title, de, en) => ({ title, body: T(de, en) });
const q = (de, en, optsDe, optsEn, answer, type = 'single') => ({ text: T(de, en), type, options: optsDe.map((o, i) => T(o, optsEn[i])), answer });
const tf = (de, en, isTrue) => ({ text: T(de, en), type: 'truefalse', options: [T('Richtig', 'True'), T('Falsch', 'False')], answer: [isTrue ? 0 : 1] });
const i = (de, en, required = false) => ({ text: T(de, en), required });
const sec = (de, en, items) => ({ title: T(de, en), items });

function course() {
  const mod = (n, de, en, deBody, enBody) => lesson(T(`Modul ${n}: ${de}`, `Module ${n}: ${en}`), deBody, enBody);
  return {
    key: 'academy', published: true, mandatory: true, validMonths: 0, departments: ['Rezeption', 'Nachtaudit', 'Reservierung'],
    title: T('JUFA Academy – Hotelbetrieb & SOPs', 'JUFA Academy – hotel operations & SOPs'),
    description: T('Die 12 Module des Master-Handbuchs. Schriftliche Prüfung: 15 Zufallsfragen aus dem Fragenpool, Bestehensgrenze 85 %.', 'The 12 modules of the master manual. Written exam: 15 random questions from the question bank, pass mark 85 %.'),
    lessons: [
      mod('01', 'Hoteleinführung', 'Hotel introduction',
        '# Hoteleinführung\n\nJUFA-Hotelkonzept, Abteilungen, Verantwortung, Gästebetreuung, professionelles Auftreten, interne Kommunikation, Notfallabläufe.\n\nWiki: *JUFA Academy: Grundlagen & die 15 wichtigsten Regeln*\n\n**Bewertung:** Abteilungen erklären und für typische Probleme die richtige Ansprechperson nennen.',
        '# Hotel introduction\n\nJUFA hotel concept, departments, responsibilities, guest service, professional appearance, internal communication, emergency procedures.\n\nWiki: *JUFA Academy: fundamentals & the 15 key rules*\n\n**Assessment:** explain the departments and name the right contact for common problems.'),
      mod('02', 'Rezeption Grundlagen', 'Reception fundamentals',
        '# Rezeption Grundlagen\n\nRezeption öffnen und schließen, Begrüßung, Telefon, E-Mail, Schichtübergabe, Gästewünsche, Fundsachen.\n\nWiki: *SOPs Rezeption FO-001 bis FO-010*\n\n**Bewertung:** simulierte Rezeptionsschicht.',
        '# Reception fundamentals\n\nOpening and closing reception, greeting, telephone, email, handover, guest requests, lost property.\n\nWiki: *Front office SOPs FO-001 to FO-010*\n\n**Assessment:** simulated reception shift.'),
      mod('03', 'Shiji Daylight Navigation', 'Shiji Daylight navigation',
        '# Shiji Daylight Navigation\n\nLogin, Dashboard, Suche, Reservierungen, Profile, An- und Abreisen, Zimmerstatus, Aufgaben, Berichte.\n\nWiki: *Shiji: Überblick & Navigation*, *Shiji Daylight: Arbeitsweise & Kontrollen*\n\n**Bewertung:** Infos zu einer fiktiven Reservierung finden und erklären.',
        '# Shiji Daylight navigation\n\nLogin, dashboard, search, reservations, profiles, arrivals and departures, room status, tasks, reports.\n\nWiki: *Shiji: overview & navigation*, *Shiji Daylight: ways of working & controls*\n\n**Assessment:** find and explain the information for a fictional reservation.'),
      mod('04', 'Reservierungen', 'Reservations',
        '# Reservierungen\n\nNeubuchung, Änderung, Storno, Wiederherstellung, Tarife, Kategorien, OTA- und Direktbuchungen, Sonderwünsche.\n\n- Vor Änderungen **Bedingungen prüfen**.\n- Nie aufgrund einer unklaren Anfrage Dritter ändern.\n- OTA-Buchungen sind nicht automatisch vorausbezahlt.\n\n**Bewertung:** fiktive Reservierung anlegen und ändern.',
        '# Reservations\n\nNew bookings, modifications, cancellations, reinstatements, rate plans, room types, OTA and direct bookings, special requests.\n\n- **Check conditions** before changes.\n- Never change based on an unclear third-party request.\n- OTA bookings are not automatically prepaid.\n\n**Assessment:** create and modify a fictional reservation.'),
      mod('05', 'Check-in', 'Check-in',
        '# Check-in\n\nReservierung prüfen, **Gästeregistrierung (Meldegesetz, spätestens 24 h)**, Zimmerzuteilung, Zahlung, Gästeinformation, Schlüssel, Check-in abschließen.\n\n> Nie ein Zimmer ausgeben, das nicht freigegeben ist.\n\n**Bewertung:** simulierter Check-in.',
        '# Check-in\n\nVerify the reservation, **guest registration (Meldegesetz, within 24 h)**, room allocation, payment, guest information, keys, complete check-in.\n\n> Never issue a room that is not released.\n\n**Assessment:** simulated check-in.'),
      mod('06', 'Check-out & Rechnung', 'Check-out & invoicing',
        '# Check-out & Rechnung\n\nFolios, Logis, Zusatzleistungen, Zahlungen, Rückerstattungen, Firmenabrechnung, **PM-Konten**, Rechnungskontrolle.\n\n**Bewertung:** Check-out mit gemischter Zahlung (Firma zahlt Logis, Gast zahlt Extras).',
        '# Check-out & invoicing\n\nFolios, room charges, extras, payments, refunds, company billing, **PM accounts**, invoice checks.\n\n**Assessment:** check-out with a mixed payment (company pays accommodation, guest pays extras).'),
      mod('07', 'Zahlungen & Kassa', 'Payments & cashiering',
        '# Zahlungen & Kassa\n\nKarte, Bar, **VCC**, Vorauszahlung, Anzahlung, Rückerstattung (nur mit Genehmigung), Abstimmung, Abweichungen.\n\n- Keine ungeklärten Doppelzahlungen.\n- Keine Kartenprüfnummern notieren.\n- Differenzen nie durch Anpassungen verstecken.\n\n**Bewertung:** Zahlungsfälle – nur mit fiktiven Daten.',
        '# Payments & cashiering\n\nCard, cash, **VCC**, prepayments, deposits, refunds (only with authorisation), reconciliation, discrepancies.\n\n- No unexplained duplicate payments.\n- Never write down card security codes.\n- Never hide differences with adjustments.\n\n**Assessment:** payment cases – fictional data only.'),
      mod('08', 'Housekeeping & Zimmer', 'Housekeeping & rooms',
        '# Housekeeping & Zimmermanagement\n\nZimmerstatus, Zuteilung, Zimmerwechsel, **Do-Not-Move**, Warteschlange, Aufgaben, Inspektion, Wartungsmeldungen.\n\nWiki: *Housekeeping HK-001 bis HK-007*\n\n**Bewertung:** ein fiktives Zimmerbereitschafts-Problem lösen.',
        '# Housekeeping & room management\n\nRoom statuses, assignments, room moves, **Do Not Move**, the queue (Warteschlange), tasks, inspections, maintenance reporting.\n\nWiki: *Housekeeping HK-001 to HK-007*\n\n**Assessment:** resolve a fictional room-readiness problem.'),
      mod('09', 'Gruppen & Events', 'Groups & events',
        '# Gruppen & Events\n\nGruppenreservierungen, Rooming-Listen, **Master-PM-Konten**, Routing, Meldescheine, Firmenabrechnung, Gruppenan- und -abreisen.\n\n> JUFA-Regel: Zahlt die Firma alle Zimmer, alle Reservierungen **vor dem Check-in** auf das Master-PM-Konto routen.\n\n**Bewertung:** fiktive Gruppe mit 40 Gästen vorbereiten (Formular *Gruppenvorbereitung*).',
        '# Groups & events\n\nGroup reservations, rooming lists, **master PM accounts**, routing, registration cards, company billing, group arrivals and departures.\n\n> JUFA rule: if the company pays all rooms, route all reservations to the master PM account **before check-in**.\n\n**Assessment:** prepare a fictional group of 40 guests (form *Group preparation*).'),
      mod('10', 'Service & Beschwerden', 'Service & complaints',
        '# Gästeservice & Beschwerden\n\nDie 7 Schritte: zuhören, ernst nehmen, entschuldigen, prüfen, Lösung anbieten, nachfassen, dokumentieren. Service Recovery, Zimmerwechsel, Eskalation, Online-Bewertungen.\n\n**Bewertung:** drei fiktive Beschwerden lösen (Wiki *Übungsszenarien*).',
        '# Guest service & complaints\n\nThe 7 steps: listen, acknowledge, apologise, investigate, offer a solution, follow up, document. Service recovery, room changes, escalation, online reviews.\n\n**Assessment:** handle three fictional complaints (wiki *Training scenarios*).'),
      mod('11', 'Nachtaudit', 'Night audit',
        '# Nachtaudit\n\nNachtübergabe, An-/Abreisen abstimmen, VCC, Kassenabstimmung, offene Salden, Tagesabschluss, Sicherheitsrundgang, Morgenübergabe.\n\nWiki: *Nachtaudit NA-001 bis NA-008*, *Tagesabschluss (End of Day)*\n\n**Bewertung:** simuliertes Nachtaudit.',
        '# Night audit\n\nNight handover, arrival/departure reconciliation, VCC, cashier reconciliation, balances, end of day, security walk, morning handover.\n\nWiki: *Night audit NA-001 to NA-008*, *End of day (EOD)*\n\n**Assessment:** simulated night audit.'),
      mod('12', 'Selbstständiger Betrieb & Qualifikation', 'Independent operations & qualification',
        '# Selbstständiger Betrieb & Qualifikation\n\nTagesbetrieb, Prioritäten, Problemlösung, Kommunikation, Eskalation, Notfälle (112), Finanzgenauigkeit.\n\nDanach: **schriftliche Prüfung** (15 Zufallsfragen, 85 %) und die **10 Praxisbewertungen**. Selbstständiger Einsatz erst nach Freigabe durch Trainer:in.',
        '# Independent operations & qualification\n\nDaily operations, prioritisation, problem-solving, communication, escalation, emergencies (112), financial accuracy.\n\nNext: the **written exam** (15 random questions, 85 %) and the **10 practical assessments**. Independent work only after trainer approval.'),
    ],
    exam: { passMark: 85, drawCount: 15, questions: [
      q('Was musst du tun, bevor du ein neues Gästeprofil anlegst?', 'What must you do before creating a new guest profile?',
        ['Sofort ein Profil anlegen', 'Nach einem bestehenden Profil suchen', 'Eine Kollegin bzw. einen Kollegen bitten, es anzulegen', 'Das Profil ignorieren'],
        ['Create a profile immediately', 'Search for an existing profile', 'Ask another employee to create it', 'Ignore the profile'], [1]),
      q('Eine Firma zahlt die gesamte Unterkunft einer Gruppe. Was musst du prüfen?', 'A company pays for all accommodation of a group. What must you verify?',
        ['Nur die Reservierung der Gruppenleitung', 'Nur das erste Zimmer', 'Abrechnungsanweisungen und Routing bei allen betroffenen Reservierungen', 'Nichts bis zur Abreise'],
        ["Only the group leader's reservation", 'Only the first room', 'Billing instructions and routing across all relevant reservations', 'Nothing until departure'], [2]),
      q('Ein Zimmer ist als schmutzig markiert. Darfst du es vergeben?', 'A room is marked dirty. Can you allocate it?',
        ['Ja, wenn der Gast wartet', 'Ja, wenn die Rezeption zustimmt', 'Nein, es muss laut Zimmerfreigabeverfahren freigegeben werden', 'Ja, wenn es ein VIP ist'],
        ['Yes, if the guest is waiting', 'Yes, if the receptionist approves', "No, it must be released under the hotel's room-readiness procedure", 'Yes, if it is a VIP'], [2]),
      q('Was tust du, wenn eine VCC-Zahlung fehlschlägt?', 'What should you do when a VCC payment fails?',
        ['Beliebig oft erneut versuchen', 'Den Betrag ohne Genehmigung ändern', 'Zahlungsbedingungen prüfen und den Fehlschlag dokumentieren/eskalieren', 'Ignorieren'],
        ['Attempt unlimited transactions', 'Change the amount without approval', 'Check the payment conditions and document/escalate the failure', 'Ignore it'], [2]),
      q('Was muss bei der Schichtübergabe passieren?', 'What must happen during shift handover?',
        ['Nur mündliche Kommunikation', 'Wichtige offene Punkte werden dokumentiert und weitergegeben', 'Nichts, wenn es ruhig ist', 'Nur Kassensummen werden weitergegeben'],
        ['Only verbal communication', 'Important outstanding matters are documented and communicated', 'Nothing if the hotel is quiet', 'Only cash totals are communicated'], [1]),
      q('Innerhalb welcher Frist müssen sich Gäste laut Meldegesetz anmelden?', 'Within what time must guests register under the Austrian Meldegesetz?',
        ['Innerhalb von 3 Tagen', 'Unverzüglich, spätestens innerhalb von 24 Stunden', 'Erst bei der Abreise', 'Nur bei Aufenthalten über eine Woche'],
        ['Within 3 days', 'Without delay, no later than 24 hours after arrival', 'Only at departure', 'Only for stays over one week'], [1]),
      q('Wie wird die Auslastung berechnet?', 'How is occupancy calculated?',
        ['Logisumsatz ÷ verkaufte Zimmer', 'Verkaufte Zimmer ÷ verfügbare Zimmer × 100', 'Logisumsatz ÷ verfügbare Zimmer', 'Gäste ÷ Betten'],
        ['Room revenue ÷ rooms sold', 'Rooms sold ÷ available rooms × 100', 'Room revenue ÷ available rooms', 'Guests ÷ beds'], [1]),
      q('80 Zimmer, 60 verkauft, Logisumsatz 6.000 €. Wie hoch ist der RevPAR?', '80 rooms, 60 sold, room revenue €6,000. What is the RevPAR?',
        ['75 €', '100 €', '60 €', '80 €'], ['€75', '€100', '€60', '€80'], [0]),
      q('Was bedeutet ADR?', 'What does ADR mean?',
        ['Durchschnittlicher Zimmerpreis pro verkauftem Zimmer', 'Umsatz pro verfügbarem Zimmer', 'Anteil stornierter Reservierungen', 'Anzahl der Abreisen'],
        ['Average daily rate per room sold', 'Revenue per available room', 'Share of cancelled reservations', 'Number of departures'], [0]),
      tf('Eine Buchung über Booking.com oder Expedia ist immer vorausbezahlt.', 'A reservation through Booking.com or Expedia is always prepaid.', false),
      tf('Im Nachtaudit darf eine kleine ungeklärte Kassendifferenz mit einer manuellen Anpassung ausgeglichen werden.', 'In night audit, a small unexplained cash difference may be balanced with a manual adjustment.', false),
      q('Was gilt für Notausgänge beim nächtlichen Sicherheitsrundgang?', 'What applies to emergency exits during the night security walk?',
        ['Sie werden nachts abgesperrt', 'Sie bleiben frei und werden nie abgesperrt', 'Sie werden mit Möbeln gesichert', 'Nur die Hauptausgänge bleiben offen'],
        ['They are locked at night', 'They stay unobstructed and are never locked', 'They are secured with furniture', 'Only the main exits stay open'], [1]),
      q('Welche Notrufnummer rufst du bei einem medizinischen Notfall?', 'Which emergency number do you call in a medical emergency?',
        ['110', '112', '144 ist verboten', '0800'], ['110', '112', '144 is forbidden', '0800'], [1]),
      tf('Während einer Evakuierung bei Feueralarm sollen Gäste die Aufzüge benutzen.', 'During a fire evacuation, guests should use the lifts.', false),
      q('Ein Gast hat eine bestätigte Reservierung, aber das Hotel ist voll. Was tust du ZUERST?', 'A guest has a confirmed reservation but the hotel is full. What do you do FIRST?',
        ['Den Gast wegschicken', 'Reservierung, Zuteilung und Zimmerstatus prüfen und die Führungskraft kontaktieren', 'Ein schmutziges Zimmer vergeben', 'Eine Verfügbarkeit erfinden'],
        ['Send the guest away', 'Verify reservation, allocation and room status and contact the manager', 'Give a dirty room', 'Invent availability'], [1]),
      q('Ein Gast findet Insekten im Zimmer und bekommt ein Gratisfrühstück. Ist die Beschwerde damit erledigt?', 'A guest finds insects in the room and gets a free breakfast. Is the complaint settled?',
        ['Ja, immer', 'Nein – Entschädigung und Preisanpassung laut freigegebener Richtlinie mit dem Management klären', 'Ja, wenn der Gast nichts mehr sagt', 'Nur bei VIPs nicht'],
        ['Yes, always', 'No – compensation and price adjustment follow the approved policy with management', 'Yes, if the guest says nothing more', 'Only not for VIPs'], [1]),
      q('Welche dieser Notizen ist für ein Gästeprofil geeignet? (alle zutreffenden)', 'Which of these notes are appropriate for a guest profile? (select all)',
        ['Gast bevorzugt ein ruhiges Zimmer', 'Gast wirkt unfreundlich', 'Gast wünscht ein zusätzliches Kissen', 'Vollständige Kreditkartennummer'],
        ['Guest prefers a quiet room', 'Guest seems unfriendly', 'Guest requested an additional pillow', 'Full credit card number'], [0, 2], 'multi'),
      q('Was ist bei einer Rückerstattung NICHT erforderlich?', 'What is NOT required for a refund?',
        ['Prüfung der Originaltransaktion', 'Genehmigung', 'Dokumentation', 'Zustimmung eines anderen Gastes'],
        ['Verification of the original transaction', 'Authorisation', 'Documentation', "Another guest's agreement"], [3]),
      q('Eine Reservierung hat eine Do-Not-Move-Sperre. Der Gast soll trotzdem umziehen. Was tust du?', 'A reservation has a Do Not Move restriction. The guest still needs to move. What do you do?',
        ['Sperre einfach entfernen', 'Nur mit der erforderlichen Genehmigung umgehen', 'Den Gast ohne Systemeintrag umziehen lassen', 'Die Reservierung löschen'],
        ['Simply remove the restriction', 'Bypass it only with the required authorisation', 'Move the guest without a system entry', 'Delete the reservation'], [1]),
      q('Wann darf ein Zimmer von Housekeeping als sauber gemeldet werden?', 'When may housekeeping report a room as clean?',
        ['Sobald die Reinigung begonnen hat', 'Erst wenn Reinigung und Kontrolle abgeschlossen sind', 'Wenn die Rezeption drängt', 'Am Ende der Schicht für alle Zimmer'],
        ['As soon as cleaning has started', 'Only when cleaning and checking are complete', 'When reception is pushing', 'At the end of the shift for all rooms'], [1]),
      q('Was darfst du mit Fundsachen NICHT tun?', 'What must you NOT do with lost property?',
        ['Fundort und -zeit erfassen', 'Im sicheren Lager aufbewahren', 'Mit nach Hause nehmen oder selbst entsorgen', 'Anspruchsteller:in prüfen'],
        ['Record where and when it was found', 'Store it securely', 'Take it home or dispose of it yourself', 'Verify the claimant'], [2]),
      tf('Eine abgeschlossene Online-Lektion bedeutet automatisch, dass du die Aufgabe selbstständig ausführen darfst.', 'A completed online lesson automatically means you may perform the task independently.', false),
      q('Wie viele der zehn Praxisbewertungen müssen bestanden sein?', 'How many of the ten practical assessments must be passed?',
        ['6', '8', 'Alle 10', 'Keine – nur die schriftliche Prüfung zählt'], ['6', '8', 'All 10', 'None – only the written exam counts'], [2]),
      q('Wer darf Gästeausweise fotografieren?', 'Who may photograph guest documents?',
        ['Jede:r mit dem privaten Handy', 'Niemand mit privaten Handys – nur über freigegebene Abläufe', 'Nur Nachtaudit', 'Nur bei Gruppen'],
        ['Anyone with their personal phone', 'Nobody on personal phones – only via approved processes', 'Only night audit', 'Only for groups'], [1]),
      q('Ein Kollege fragt nach deinem Shiji-Passwort, weil seins gesperrt ist. Was tust du?', "A colleague asks for your Shiji password because theirs is locked. What do you do?",
        ['Es ausnahmsweise geben', 'Nicht weitergeben und auf den freigegebenen Weg (Führungskraft/Support) verweisen', 'Selbst für ihn arbeiten, ohne es zu melden', 'Das Passwort aufschreiben'],
        ['Give it this once', 'Not share it and point to the approved route (manager/support)', 'Work for them without reporting it', 'Write the password down'], [1]),
      q('Ein Gast möchte einen Late Check-out. Was prüfst du? (alle zutreffenden)', 'A guest wants a late check-out. What do you check? (select all)',
        ['Verfügbarkeit', 'Housekeeping-Bedarf', 'Preis und Richtlinie', 'Die Kreditkartennummer notieren'],
        ['Availability', 'Housekeeping requirements', 'Rate and policy', 'Write down the card number'], [0, 1, 2], 'multi'),
      q('Shiji fällt beim Check-in aus. Was ist FALSCH?', 'Shiji goes down during check-in. What is WRONG?',
        ['Führungskraft informieren', 'Ausfallverfahren befolgen', 'Eine Zimmerverfügbarkeit erfinden', 'Manuelle Schritte sicher festhalten'],
        ['Inform the manager', 'Follow the downtime procedure', 'Invent room availability', 'Record manual actions securely'], [2]),
      q('Was gehört in eine Wartungsmeldung? (alle zutreffenden)', 'What belongs in a maintenance report? (select all)',
        ['Zimmernummer', 'Beschreibung und Dringlichkeit', 'Zeitpunkt der Entdeckung', 'Name des Gastes im Zimmer'],
        ['Room number', 'Description and severity', 'Time discovered', 'Name of the guest in the room'], [0, 1, 2], 'multi'),
      q('Wie oft soll das Master-Handbuch überprüft werden?', 'How often should the master manual be reviewed?',
        ['Einmal im Jahr', 'Alle 6 Monate und nach wesentlichen Prozessänderungen', 'Nur bei neuen Mitarbeitenden', 'Nie'],
        ['Once a year', 'Every 6 months and after significant process changes', 'Only for new employees', 'Never'], [1]),
      tf('Werte wie Kassenbestand oder Late-Check-out-Preis dürfen ungeprüft aus einem anderen JUFA-Haus übernommen werden.', 'Values such as cash float or late check-out price may be copied unchecked from another JUFA property.', false),
    ] },
  };
}

function checklists() {
  return [
    { key: 'ac-reception', department: 'Rezeption', shift: '', title: T('Rezeption – tägliche Aufgabenliste (9.1)', 'Reception daily checklist (9.1)'),
      description: T('Trainer:in bzw. Vorgesetzte:r und Anmerkungen der Leitung in die Schichtnotizen.', 'Trainer/supervisor and manager comments in the shift notes.'),
      sections: [
        sec('Schichtbeginn', 'Opening', [i('Schichtübergabe gelesen', 'Read shift handover', true), i('In Shiji angemeldet', 'Logged in to Shiji', true), i('Anreisen geprüft', 'Checked arrivals'), i('Abreisen geprüft', 'Checked departures'), i('Auslastung geprüft', 'Checked occupancy'), i('VIPs und Sonderwünsche geprüft', 'Reviewed VIPs and special requests'), i('Gruppenbuchungen geprüft', 'Reviewed group bookings'), i('Offene Aufgaben geprüft', 'Checked outstanding tasks'), i('Zimmerbereitschaft geprüft', 'Checked room readiness'), i('Zahlungsprobleme geprüft', 'Checked payment issues')]),
        sec('Während der Schicht', 'During shift', [i('Anreisen bearbeitet', 'Processed arrivals'), i('Abreisen bearbeitet', 'Processed departures'), i('Gästeanfragen beantwortet', 'Answered guest enquiries'), i('Neue Reservierungen geprüft', 'Checked new reservations'), i('Abweichungen Buchungskanäle geprüft', 'Reviewed booking-channel discrepancies'), i('Gästewünsche bearbeitet', 'Handled guest requests'), i('Mit Housekeeping abgestimmt', 'Communicated with housekeeping'), i('Beschwerden erfasst', 'Recorded complaints'), i('Offene Aufgaben nachverfolgt', 'Followed up open tasks')]),
        sec('Schichtende / Übergabe', 'Closing / handover', [i('Offene Aufgaben aktualisiert', 'Updated outstanding tasks', true), i('Zahlungsabweichungen dokumentiert', 'Recorded payment discrepancies', true), i('Ungelöste Beschwerden weitergegeben', 'Communicated unresolved complaints'), i('Kassenablauf abgeschlossen', 'Completed cashier procedure', true), i('Schichtübergabe vorbereitet', 'Prepared shift handover', true), i('Dokumente gesichert', 'Secured documents'), i('Abgemeldet', 'Logged out', true)]),
      ] },
    { key: 'ac-night', department: 'Nachtaudit', shift: 'Nachtdienst', title: T('Nachtaudit – Aufgabenliste & Sicherheitsrundgang (9.2)', 'Night audit checklist & security walk (9.2)'),
      description: T('NA-001 bis NA-008. Ergebnis Tagesabschluss und Auffälligkeiten in die Notizen.', 'NA-001 to NA-008. End-of-day result and anything unusual in the notes.'),
      sections: [
        sec('Kontrollen', 'Controls', [i('Schicht übernommen', 'Took over the shift', true), i('Anreisen geprüft', 'Checked arrivals'), i('Abreisen geprüft', 'Checked departures'), i('No-Shows geprüft (Status und Bedingungen)', 'Reviewed no-shows (status and conditions)'), i('VCC-Transaktionen geprüft', 'Checked VCC transactions'), i('Offene Konten geprüft', 'Reviewed unpaid accounts'), i('Firmenkonten geprüft', 'Checked company accounts'), i('Gruppenkonten geprüft', 'Reviewed group accounts'), i('Kassa abgestimmt', 'Reconciled cashier', true), i('Zimmerstatus geprüft', 'Reviewed room status'), i('Freigegebene Finanzkontrollen erledigt', 'Completed approved financial checks', true), i('Daylight-Tagesabschluss durchgeführt', 'Completed Daylight end-of-day workflow', true), i('Abschluss geprüft', 'Verified completion', true), i('Berichte vorbereitet', 'Prepared reports')]),
        sec('Sicherheitsrundgang', 'Security walk', [i('Herde und vorgesehene Geräte geprüft', 'Checked cookers and designated equipment'), i('Beleuchtung geprüft', 'Checked lighting'), i('Hintereingang gesichert', 'Secured the back entrance', true), i('Notausgänge frei zugänglich (nicht abgesperrt)', 'Emergency exits accessible (not locked)', true), i('Sicherheitsrundgang abgeschlossen', 'Completed security walk', true)]),
        sec('Übergabe', 'Handover', [i('Morgenübergabe vorbereitet', 'Prepared morning handover', true)]),
      ] },
    { key: 'ac-hk', department: 'Housekeeping', shift: '', title: T('Housekeeping – tägliche Aufgabenliste (9.3)', 'Housekeeping daily checklist (9.3)'),
      description: T('HK-001 bis HK-007. Offene Zimmer und Defekte in die Notizen.', 'HK-001 to HK-007. Outstanding rooms and defects in the notes.'),
      sections: [sec('', '', [i('Briefing besucht', 'Attended briefing', true), i('Zimmerliste erhalten', 'Received room allocation', true), i('Prioritätszimmer geprüft', 'Reviewed priority rooms'), i('Bleibezimmer geprüft', 'Reviewed stayovers'), i('Abreisezimmer geprüft', 'Reviewed departure rooms'), i('Material geprüft', 'Checked supplies'), i('Zimmerreinigung abgeschlossen', 'Completed room cleaning', true), i('Bäder kontrolliert', 'Inspected bathrooms'), i('Schlafzimmer kontrolliert', 'Inspected bedrooms'), i('Gästeartikel aufgefüllt', 'Replenished amenities'), i('Defekte gemeldet', 'Reported defects'), i('Zimmerstatus aktualisiert', 'Updated room status', true), i('Fundsachen erfasst', 'Recorded lost property'), i('Offene Zimmer gemeldet', 'Reported outstanding rooms')])] },
    { key: 'ac-fom', department: 'Hausleitung', shift: '', title: T('Front Office Manager – Aufgabenliste (9.4)', 'Front Office Manager checklist (9.4)'),
      description: T('FOM-001 bis FOM-006. Entscheidungen in die Notizen.', 'FOM-001 to FOM-006. Decisions in the notes.'),
      sections: [sec('', '', [i('Vorige Nacht geprüft', 'Reviewed previous night'), i('Auslastung geprüft', 'Reviewed occupancy'), i('Personal geprüft', 'Checked staffing'), i('Zimmerzuteilung geprüft', 'Reviewed room allocation'), i('Anreisen und Gruppen geprüft', 'Reviewed arrivals and groups'), i('Finanzielle Abweichungen geprüft', 'Reviewed financial discrepancies'), i('Offene Beschwerden geprüft', 'Checked open complaints'), i('Briefing durchgeführt', 'Conducted staff briefing'), i('Fortschritt der Auszubildenden geprüft', 'Reviewed trainee progress'), i('Abstimmung mit Housekeeping geprüft', 'Checked housekeeping coordination'), i('Rezeptionsservice beobachtet', 'Monitored reception service'), i('Nächste Schicht geprüft', 'Reviewed next shift'), i('Management-Übergabe abgeschlossen', 'Completed management handover', true)])] },
    { key: 'ac-mgmt', department: 'Hausleitung', shift: '', title: T('Hotelmanagement – Aufgabenliste (9.5)', 'Hotel management checklist (9.5)'),
      description: T('MGT-001 bis MGT-004.', 'MGT-001 to MGT-004.'),
      sections: [sec('', '', [i('Tagesleistung geprüft', 'Reviewed daily performance'), i('Umsatz und Auslastung geprüft (ADR, RevPAR)', 'Reviewed revenue and occupancy (ADR, RevPAR)'), i('Gästezufriedenheit geprüft', 'Reviewed guest satisfaction'), i('Schwere Vorfälle geprüft', 'Reviewed serious incidents'), i('Personalrisiken geprüft', 'Reviewed staffing risks'), i('Wartungsprioritäten geprüft', 'Reviewed maintenance priorities'), i('Rechtliche Pflichten geprüft', 'Reviewed legal compliance tasks'), i('Abteilungsleistung geprüft', 'Reviewed department performance'), i('Finanzkontrollen geprüft', 'Reviewed financial controls'), i('Schulungsabschlüsse geprüft', 'Reviewed training completion'), i('Eskalierte Entscheidungen freigegeben', 'Approved escalated decisions')])] },
    { key: 'ac-handover', department: 'Rezeption', shift: '', title: T('Schichtübergabe (FO-004)', 'Shift handover (FO-004)'),
      description: T('Zu jedem Punkt eine Notiz schreiben (oder „nichts offen“). Ausgehende:r unterschreibt, eingehende Person im Notizfeld.', 'Write a note for each point (or "nothing open"). The outgoing employee signs; incoming employee in the notes box.'),
      sections: [sec('', '', [i('Offene Anreisen', 'Outstanding arrivals'), i('Offene Abreisen', 'Outstanding departures'), i('VIP-Gäste', 'VIP guests'), i('Gruppen', 'Groups'), i('Zimmerwechsel', 'Room moves'), i('Gästebeschwerden', 'Guest complaints'), i('Technische Probleme / Wartung', 'Technical / maintenance issues'), i('Zahlungsprobleme', 'Payment issues'), i('Offene Rechnungen', 'Outstanding invoices'), i('Sonderwünsche', 'Special requests'), i('Sicherheitsvorfälle', 'Security incidents'), i('Aufgaben mit Nachverfolgung / Fristen', 'Tasks requiring follow-up / deadlines'), i('Führungskraft informiert', 'Manager notified')])] },
    { key: 'ac-practical', department: 'Rezeption', shift: '', trainer: true, title: T('JUFA Academy – Praxisbewertung 1–10', 'JUFA Academy – practical assessment 1–10'),
      description: T('Alle zehn Aufgaben müssen bestanden sein. Name, Prüfungsergebnis und Entscheidung in die Notizen.', 'All ten tasks must be passed. Name, exam score and decision in the notes.'),
      sections: [sec('', '', [i('1 Reservierung finden und prüfen', '1 Find and review a reservation', true), i('2 Neue Reservierung anlegen', '2 Create a new reservation', true), i('3 Bestehende Reservierung ändern', '3 Modify an existing reservation', true), i('4 Check-in durchführen', '4 Complete a guest check-in', true), i('5 Check-out durchführen', '5 Complete a guest check-out', true), i('6 Simulierte Zahlung abwickeln', '6 Process a simulated payment', true), i('7 Zimmer zuteilen und umziehen', '7 Allocate and move a room', true), i('8 Gruppenabrechnung und Routing vorbereiten', '8 Prepare group billing and routing', true), i('9 Gästebeschwerde lösen', '9 Resolve a guest complaint', true), i('10 Autorisiertes simuliertes Nachtaudit durchführen', '10 Complete an authorised simulated night-audit workflow', true)])] },
    { key: 'ac-qualification', department: '', shift: '', trainer: true, title: T('Qualifikationsnachweis (11.3)', 'Qualification record (11.3)'),
      description: T('Zu jedem Punkt den Wert als Notiz eintragen. Trainer:in unterschreibt; Freigabe des Managements in den Notizen.', 'Enter the value for each point as a note. The trainer signs; management approval in the notes.'),
      sections: [sec('', '', [i('Name der/des Mitarbeitenden', 'Employee name', true), i('Abteilung', 'Department', true), i('Startdatum', 'Start date'), i('Trainer:in', 'Trainer', true), i('Ergebnis schriftliche Prüfung (mind. 85 %)', 'Written exam score (min. 85 %)', true), i('Praxisaufgaben bestanden: 10/10', 'Practical tasks passed: 10/10', true), i('Offene Schulungen', 'Outstanding training'), i('Entscheidung: freigegeben / Nachschulung', 'Final decision: approved / retraining', true), i('Freigabe Management eingeholt', 'Manager approval obtained', true)])] },
    { key: 'ac-ack', department: '', shift: '', title: T('Schulungsbestätigung (Formular 4)', 'Training acknowledgement (form 4)'),
      description: T('Ich bestätige, dass ich die Schulungsunterlagen erhalten und verstanden habe und Fragen stellen konnte.', 'I confirm that I have received and understood the training material and have had the opportunity to ask questions.'),
      sections: [sec('', '', [i('SOP / Modul (als Notiz)', 'SOP / module (as note)', true), i('Trainer:in (als Notiz)', 'Trainer (as note)', true), i('Ich habe die Unterlagen erhalten und verstanden', 'I have received and understood the material', true), i('Ich konnte Fragen stellen', 'I had the opportunity to ask questions', true)])] },
    { key: 'ac-incident', department: '', shift: '', title: T('Vorfallbericht (Formular 1)', 'Incident report (form 1)'),
      description: T('Zu jedem Punkt eine Notiz. Nur fiktive bzw. notwendige Daten – keine Kartendaten.', 'A note for each point. Only necessary data – no card data.'),
      sections: [sec('', '', [i('Uhrzeit und Ort', 'Time and location', true), i('Kategorie', 'Incident category', true), i('Beschreibung', 'Description', true), i('Beteiligte Gäste', 'Guests involved'), i('Sofortmaßnahmen', 'Immediate action', true), i('Führungskraft informiert', 'Manager notified', true), i('Nachverfolgung', 'Follow-up'), i('Ergebnis', 'Final outcome')])] },
    { key: 'ac-maintenance', department: '', shift: '', title: T('Wartungsmeldung (Formular 2)', 'Maintenance report (form 2)'),
      description: T('HK-005. Zu jedem Punkt eine Notiz.', 'HK-005. A note for each point.'),
      sections: [sec('', '', [i('Zimmer / Ort', 'Room / location', true), i('Defekt', 'Defect', true), i('Dringlichkeit', 'Severity', true), i('Unmittelbares Sicherheitsrisiko?', 'Immediate safety risk?', true), i('Zimmersperre nötig?', 'Room restriction required?'), i('Technik-Kontakt informiert', 'Maintenance contact informed'), i('Erledigt am', 'Completion date'), i('Kontrolle nach Reparatur', 'Verification after repair')])] },
    { key: 'ac-group', department: 'Rezeption', shift: '', title: T('Gruppenvorbereitung (Formular 3)', 'Group preparation (form 3)'),
      description: T('FOM-005 / Szenario 3. Gruppenname, Daten und Anzahl als Notizen.', 'FOM-005 / scenario 3. Group name, dates and numbers as notes.'),
      sections: [sec('', '', [i('Gruppenname, An- und Abreise', 'Group name, arrival and departure', true), i('Anzahl Gäste und Zimmer', 'Number of guests and rooms', true), i('Rooming-Liste erhalten', 'Rooming list received', true), i('Firmenabrechnung geklärt', 'Company billing agreed', true), i('Master-PM-Konto angelegt', 'Master PM account set up', true), i('Routing bei allen Reservierungen geprüft (vor Check-in)', 'Routing checked on all reservations (before check-in)', true), i('Individuelle Extras festgelegt', 'Individual extras defined', true), i('Registrierung / Meldescheine vorbereitet', 'Registration arrangements prepared'), i('Housekeeping informiert', 'Housekeeping informed'), i('Verantwortliche:r benannt', 'Responsible employee named')])] },
  ];
}

// Yearly mandatory briefing for everyone – expires after 12 months so it shows up as "expiring" for renewal.
function annualCourse() {
  const all = course().exam.questions;
  const pickQ = res => all.filter(x => res.some(r => r.test(x.text.de)));
  return {
    key: 'annual', published: true, mandatory: true, validMonths: 12, departments: [],
    title: T('Jährliche Unterweisung: Sicherheit, Brandschutz & Datenschutz', 'Annual briefing: safety, fire protection & data protection'),
    description: T('Pflicht für alle Mitarbeitenden, jedes Jahr zu wiederholen.', 'Mandatory for all employees, to be repeated every year.'),
    lessons: [lesson(T('Sicherheit & Datenschutz', 'Safety & data protection'),
      `# Sicherheit & Datenschutz

Lies im Wiki *Österreich: Meldegesetz, Ortstaxe, DSGVO, PCI, Arbeitsschutz* und *Nachtaudit* (NA-006, NA-007).

- Notausgänge **nie absperren**
- Feueralarm: **keine Aufzüge**, Sammelplatz
- Medizinischer Notfall: **112**
- Keine Ausweise mit privaten Handys fotografieren, keine Kartenprüfnummern notieren
- Passwörter nie weitergeben

[Ergänzen: Sammelplatz, Erste-Hilfe-Kontakte, Feuerlöscher]`,
      `# Safety & data protection

Read in the wiki *Austria: registration, tourist tax, GDPR, PCI, health & safety* and *Night audit* (NA-006, NA-007).

- **Never lock** emergency exits
- Fire alarm: **no lifts**, assembly point
- Medical emergency: **112**
- Never photograph guest documents on personal phones, never write down card security codes
- Never share passwords

[Add: assembly point, first-aid contacts, fire extinguishers]`)],
    exam: { passMark: 85, drawCount: 0, questions: pickQ([/Notausgänge/, /Notrufnummer/, /Aufzüge/, /Gästeausweise/, /Shiji-Passwort/, /Meldegesetz/, /Fundsachen NICHT/]) },
  };
}

const C = (de, en, departments = [], validMonths = 0) => ({ title: T(de, en), departments, validMonths });
const FO = ['Rezeption', 'Nachtaudit'];
function competencies() {
  return [
    C('01 Hoteleinführung', '01 Hotel introduction'),
    C('02 Rezeption Grundlagen', '02 Reception fundamentals', FO),
    C('03 Shiji Daylight Navigation', '03 Shiji Daylight navigation', [...FO, 'Reservierung']),
    C('04 Reservierungen', '04 Reservations', [...FO, 'Reservierung']),
    C('05 Check-in', '05 Check-in', FO),
    C('06 Check-out & Rechnung', '06 Check-out & invoicing', FO),
    C('07 Zahlungen & Kassa', '07 Payments & cashiering', FO),
    C('08 Housekeeping & Zimmermanagement', '08 Housekeeping & room management', [...FO, 'Housekeeping']),
    C('09 Gruppen & Events (Master-PM, Routing)', '09 Groups & events (master PM, routing)', ['Rezeption', 'Reservierung']),
    C('10 Gästeservice & Beschwerden', '10 Guest service & complaints'),
    C('11 Nachtaudit', '11 Night audit', ['Nachtaudit']),
    C('12 Selbstständiger Betrieb', '12 Independent operations', FO),
    C('Zimmerreinigung nach Standard (HK-002/003)', 'Room cleaning to standard (HK-002/003)', ['Housekeeping']),
    C('Zimmerstatus & Wartungsmeldung (HK-004/005)', 'Room status & maintenance reporting (HK-004/005)', ['Housekeeping']),
    C('Brandschutz & Notfälle', 'Fire safety & emergencies', [], 12),
    C('Datenschutz & Kartensicherheit (DSGVO, PCI)', 'Data protection & card security (GDPR, PCI)', [], 12),
  ].map((c, k) => ({ ...c, order: k }));
}

module.exports = { course, annualCourse, checklists, competencies };
