// JUFA Hotels – courses and exams (German + English).
const T = (de, en) => ({ de, en });
const lesson = (title, de, en) => ({ title, body: T(de, en) });
const q = (de, en, optsDe, optsEn, answer, type = 'single') => ({ text: T(de, en), type, options: optsDe.map((o, i) => T(o, optsEn[i])), answer });
const tf = (de, en, isTrue) => ({ text: T(de, en), type: 'truefalse', options: [T('Richtig', 'True'), T('Falsch', 'False')], answer: [isTrue ? 0 : 1] });

module.exports = function courses() {
  const basic = {
    key: 'basic', published: true, mandatory: true, departments: ['Rezeption', 'Reservierung', 'Nachtaudit'],
    title: T('Shiji Rezeption – Grundausbildung (Module 1–12)', 'Shiji front desk – basic training (modules 1–12)'),
    description: T('Alle Module der Schulungs-Checkliste mit Wissens- und Praxisteil. Abschluss: Prüfung Teil A (20 Fragen, Bestehensgrenze 85 %).',
      'All modules of the training checklist with knowledge and practice parts. Final: exam part A (20 questions, pass mark 85 %).'),
    lessons: [
      lesson(T('Modul 1: Einstieg und Navigation', 'Module 1: Getting started and navigation'),
`# Modul 1: Einstieg und Navigation
## Wissen
- **Shiji** ist das PMS: Reservierungen, Gästeprofile, Zimmerstatus, Abrechnung und Berichte.
- Das **Geschäftsdatum** kann vom Kalenderdatum abweichen – es wechselt erst nach dem Tagesabschluss / Nachtaudit.
- Das **Dashboard** ist die Schaltzentrale: Zimmer des aktuellen Geschäftstages mit Rezeptions-, Housekeeping-, Zimmer- und Servicestatus, Gästedaten, Notizen und Aufgaben.
- **Rezeptionsstatus** (Anreise, im Haus, abgereist) – **Housekeeping-Status** (schmutzig, sauber, kontrolliert) – **Zimmerstatus** (belegt, frei, außer Betrieb).
## Praxis
- Mit dem eigenen Benutzer an- und abmelden.
- Dashboard, Anreise-, Abreise- und In-House-Liste finden.
- Dashboard nach Status, Stockwerk und Zimmerkategorie filtern.
- Ein Zimmer öffnen und Notizen, Aufgaben, Gästedaten lesen.
- Zu Schichtbeginn **Geschäftsdatum und Haus** prüfen.
- Hilfefunktion finden und wissen, wie ein Systemproblem gemeldet wird.

Wiki: *Shiji: Überblick & Navigation*`,
`# Module 1: Getting started and navigation
## Knowledge
- **Shiji** is the PMS: reservations, guest profiles, room status, billing and reports.
- The **business date** can differ from the calendar date – it only changes after the end of day / night audit.
- The **dashboard** is the control centre: rooms of the current business day with front desk, housekeeping, room and service status, guest data, notes and tasks.
- **Front desk status** (arrival, in house, departed) – **housekeeping status** (dirty, clean, inspected) – **room status** (occupied, vacant, out of order).
## Practice
- Log in and out with your own user.
- Find the dashboard, arrivals, departures and in-house lists.
- Filter the dashboard by status, floor and room type.
- Open a room and read notes, tasks and guest data.
- At the start of the shift check the **business date and property**.
- Find the help function and know how to report a system problem.

Wiki: *Shiji: overview & navigation*`),
      lesson(T('Modul 2: Gäste- und Firmenprofile', 'Module 2: Guest and company profiles'),
`# Modul 2: Gäste- und Firmenprofile
## Wissen
- **Profil** = dauerhafter Datensatz (Gast, Firma, Reisebüro). **Reservierung** = einzelner Aufenthalt, mit Profil verknüpft.
- **Dubletten** schaden: zerrissene Gästehistorie, falsche Stammgastdaten, übersehene VIPs.
- **DSGVO:** nur das Nötige speichern, richtig halten, nie ohne Rechtsgrundlage weitergeben.
- Gästehistorie und Umsatzübersicht helfen, Stammgäste und wichtige Gäste zu erkennen.
## Praxis
- Profil mit **mindestens zwei Kriterien** suchen.
- Neues Profil mit korrekter Schreibweise, Anrede, Nationalität, Sprache, E-Mail, Telefon anlegen.
- Doppeltes Profil zusammenführen oder markieren (oder der Schichtleitung melden).
- Vorlieben (Kissen, Stockwerk, Allergien, Ernährung), VIP- und Sonderkennzeichen erfassen.
- Gast mit Firmen- oder Reisebüroprofil verknüpfen.
- Datenschutzanfrage laut Hausregel weiterleiten.

Wiki: *Profile: suchen, anlegen, Präferenzen & Duplikate*`,
`# Module 2: Guest and company profiles
## Knowledge
- **Profile** = permanent record (guest, company, travel agent). **Reservation** = a single stay, linked to a profile.
- **Duplicates** cause harm: split guest history, wrong repeat-guest data, missed VIPs.
- **GDPR:** store only what is needed, keep it correct, never share without a legal basis.
- Guest history and revenue overview help recognise repeat and important guests.
## Practice
- Search a profile with **at least two criteria**.
- Create a new profile with correct spelling, salutation, nationality, language, e-mail, phone.
- Merge or flag a duplicate profile (or report it to the shift lead).
- Record preferences (pillow, floor, allergies, diet), VIP and special flags.
- Link a guest to a company or travel agent profile.
- Forward a data protection request according to house rules.

Wiki: *Profiles: search, create, preferences & duplicates*`),
      lesson(T('Modul 3: Reservierungen', 'Module 3: Reservations'),
`# Modul 3: Reservierungen
## Wissen
- Wichtige Felder: An-/Abreise, Nächte, Zimmerkategorie, Ratencode, Erwachsene/Kinder, Garantie, Zahlungsart, Quelle, Notizen.
- **Zimmerkategorie** (gebucht) ≠ **Zimmernummer** (zugewiesen).
- Ratencodes und Pauschalen – was ist enthalten (Frühstück, Parkplatz …)?
- **Garantiearten:** Kreditkarte, Anzahlung, Firmenverrechnung, keine.
- **Status:** bestätigt, Warteliste, eingecheckt, ausgecheckt, storniert, No-Show.
- Verfügbarkeit, Restriktionen (Mindestaufenthalt, Anreise gesperrt), Überbuchung.
## Praxis
- Reservierung nach Name, Bestätigungsnummer, Zimmernummer und Datum suchen.
- Verfügbarkeit prüfen und den richtigen Preis nennen.
- Neue Reservierung vollständig anlegen; ändern; Sonderwunsch/Notiz hinzufügen.
- Stornieren (Grund und Gebühr festhalten); No-Show laut Hausregel.
- Gast auf die **Warteliste** setzen (als Warteliste kennzeichnen – sonst blockiert sie ein Zimmer!).
- Reservierungshistorie lesen. Portalbuchungen: Gast zahlt (SZ) oder virtuelle Karte (VCC)?

Wiki: *Reservierungen: von der Anfrage bis zum No-Show*`,
`# Module 3: Reservations
## Knowledge
- Key fields: arrival/departure, nights, room type, rate code, adults/children, guarantee, payment method, source, notes.
- **Room type** (booked) ≠ **room number** (assigned).
- Rate codes and packages – what is included (breakfast, parking …)?
- **Guarantee types:** credit card, deposit, company billing, none.
- **Statuses:** confirmed, waitlist, checked in, checked out, cancelled, no-show.
- Availability, restrictions (minimum stay, closed to arrival), overbooking.
## Practice
- Search a reservation by name, confirmation number, room number and date.
- Check availability and quote the correct price.
- Create a complete new reservation; change it; add a special request/note.
- Cancel (record reason and fee); handle a no-show per house rule.
- Put a guest on the **waitlist** (mark it as waitlist – otherwise it blocks a room!).
- Read the reservation history. Portal bookings: guest pays (SZ) or virtual card (VCC)?

Wiki: *Reservations: from inquiry to no-show*`),
      lesson(T('Modul 4: Anreise und Check-in', 'Module 4: Arrival and check-in'),
`# Modul 4: Anreise und Check-in
## Wissen
- Standardablauf: Reservierung finden, Ausweis prüfen, Daten bestätigen, Zimmer zuweisen, Zahlung sichern, Schlüssel ausgeben, Gast informieren.
- Gesetzliche Vorgaben zur **Gästemeldung** (Ausweis, Meldezettel, Ortstaxe).
- Für eine sofortige Anreise nur **freie, saubere bzw. kontrollierte** Zimmer vergeben.
## Praxis
- Heutige Anreisen vorbereiten: Notizen, VIP, Wünsche, Vorauszahlung lesen; Zimmer vorab zuweisen.
- Ausweis prüfen, Meldedaten erfassen, Unterschrift einholen.
- Zahlungsautorisierung oder Anzahlung einholen.
- Check-in abschließen → Status **im Haus**. Schlüsselkarte codieren; Frühstückszeiten, WLAN, Abreisezeit erklären.
- **Walk-in** behandeln. Noch nicht fertiges Zimmer: Alternativen anbieten, Warteschlange, Housekeeping informieren.

Wiki: *Empfangs-Dashboard, Check-in & Check-out* und *Zimmer*`,
`# Module 4: Arrival and check-in
## Knowledge
- Standard flow: find the reservation, check ID, confirm details, assign a room, secure payment, hand over key, inform the guest.
- Legal requirements for **guest registration** (ID, registration form, city tax).
- For an immediate arrival only give **vacant, clean or inspected** rooms.
## Practice
- Prepare today's arrivals: read notes, VIP, requests, prepayment; pre-assign rooms.
- Check ID, record registration data, get the signature.
- Get a payment authorisation or deposit.
- Complete the check-in → status **in house**. Encode the key card; explain breakfast times, Wi-Fi, check-out time.
- Handle a **walk-in**. Room not ready: offer alternatives, queue, inform housekeeping.

Wiki: *Front desk dashboard, check-in & check-out* and *Rooms*`),
      lesson(T('Modul 5: Gäste im Haus', 'Module 5: Guests in house'),
`# Modul 5: Gäste im Haus
## Wissen
- **Notiz** hält Information fest. **Aufgabe** weist einer Person/Abteilung eine Handlung mit Termin zu.
- Welche Abteilung übernimmt was (Housekeeping, Technik, Concierge, Service)?
## Praxis
- **Zimmerwechsel**: Grund, neues Zimmer, Housekeeping informieren, Schlüssel neu codieren, Abrechnung unverändert.
- Aufenthalt verlängern/verkürzen – vorher Verfügbarkeit und Preis prüfen.
- Aufgabe für Housekeeping/Technik anlegen und bis zur Erledigung verfolgen.
- **Beschwerde:** zuhören, entschuldigen, lösen oder weitergeben, notieren, nachfragen.
- Anrufern oder Besuchern **keine Zimmernummer** nennen.
- Bewertungsdaten (z. B. ReviewPro) nutzen, um unzufriedene oder wichtige Gäste zu erkennen.`,
`# Module 5: Guests in house
## Knowledge
- A **note** records information. A **task** assigns an action with a due date to a person/department.
- Which department handles what (housekeeping, maintenance, concierge, service)?
## Practice
- **Room move**: reason, new room, inform housekeeping, re-encode key, billing unchanged.
- Extend/shorten a stay – check availability and price first.
- Create a task for housekeeping/maintenance and follow it up until done.
- **Complaint:** listen, apologise, solve or pass on, note it, follow up.
- Never give **room numbers** to callers or visitors.
- Use review data (e.g. ReviewPro) to spot unhappy or important guests.`),
      lesson(T('Modul 6: Abrechnung, Zahlungen und Folios', 'Module 6: Billing, payments and folios'),
`# Modul 6: Abrechnung, Zahlungen und Folios
## Wissen
- **Folio** = Gästerechnung; mehrere Folios/Fenster möglich (Gast und Firma).
- **Buchungs-/Umsatzcodes** bestimmen, wo eine Leistung erscheint.
- **Routing** leitet Leistungen automatisch auf ein anderes Folio (z. B. Zimmer + Steuer an die Firma).
- **Korrektur** (Fehler am selben Tag) ≠ **Anpassung** ≠ **Rückerstattung**.
## Praxis
- Folio öffnen und jede Zeile lesen. Leistung auf das richtige Folio mit dem richtigen Code buchen.
- Anzahlung verbuchen (Signatur: **GlobalTrust** in AT, **TSE** in DE).
- Rechnung aufteilen; Routing für Firma oder Master-Konto einrichten.
- Falsche Buchung nach freigegebenem Verfahren korrigieren.
- Korrigierte Rechnung mit **UID** ausstellen; Rückerstattung mit Grund.
- **Wird verbucht** (anderes Konto) vs. **Bezahlung** (Gast zahlt jetzt).

Wiki: *Anzahlungen, Zwischenzahlungen & Korrekturen*, *Kasse schließen, Drop & Lost Postings*`,
`# Module 6: Billing, payments and folios
## Knowledge
- **Folio** = guest bill; several folios/windows possible (guest and company).
- **Posting/revenue codes** decide where a charge appears.
- **Routing** sends charges automatically to another folio (e.g. room + tax to the company).
- **Correction** (error on the same day) ≠ **adjustment** ≠ **refund**.
## Practice
- Open a folio and read every line. Post a charge to the right folio with the right code.
- Post a deposit (signature: **GlobalTrust** in AT, **TSE** in DE).
- Split a bill; set up routing for a company or master account.
- Correct a wrong posting using the approved procedure.
- Issue a corrected invoice with **VAT number**; refund with reason.
- **Wird verbucht** (another account) vs. **Bezahlung** (guest pays now).

Wiki: *Deposits, interim payments & corrections*, *Closing the cashier, drop & lost postings*`),
      lesson(T('Modul 7: Abreise und Check-out', 'Module 7: Departure and check-out'),
`# Modul 7: Abreise und Check-out
## Praxis
- Heutige Abreisen öffnen und Folios vorab vorbereiten.
- Folio mit dem Gast Zeile für Zeile durchgehen, Unstimmigkeiten klären.
- **Saldo ausgeglichen**, bevor der Check-out abgeschlossen wird.
- Rechnung begleichen, Beleg ausstellen, mailen oder drucken.
- Check-out abschließen → Zimmer wird **schmutzig**, Housekeeping weiß Bescheid.
- Späte Abreise, Express-Check-out, Gepäckaufbewahrung, Fundsachen, Feedback.
- Gast ohne Bezahlung gegangen: **sofort Schichtleitung**, Konto nie ohne Freigabe schließen.
- Um 11:00 Uhr alle **Nullkonten** auschecken.`,
`# Module 7: Departure and check-out
## Practice
- Open today's departures and prepare folios in advance.
- Go through the folio line by line with the guest, clear up differences.
- **Balance zero** before completing check-out.
- Settle the bill, issue the receipt, e-mail or print.
- Complete check-out → room becomes **dirty**, housekeeping is informed.
- Late departure, express check-out, luggage storage, lost property, feedback.
- Guest left without paying: **shift lead immediately**, never close the account without approval.
- At 11:00 check out all **zero accounts**.`),
      lesson(T('Modul 8: Housekeeping und Zimmerstatus', 'Module 8: Housekeeping and room status'),
`# Modul 8: Housekeeping und Zimmerstatus
## Wissen
- Statusfluss: belegt → Abreise → schmutzig → sauber → kontrolliert → frei und bereit.
- **Außer Betrieb** (aus dem Bestand, nicht verkaufbar) vs. **außer Verkauf** (vorübergehend).
## Praxis
- Housekeeping-Status lesen und Widersprüche erkennen.
- Bevorzugte Reinigung für frühe Anreise anfordern.
- Technikproblem melden, Zimmer mit Grund und Datum sperren, nach Reparatur freigeben.
- Status mehrerer Zimmer ändern – **kein belegtes Zimmer** dabei!
- Housekeeping-Hinweise bei der Übergabe weitergeben.

Wiki: *Housekeeping: Status & automatische Zuweisung*`,
`# Module 8: Housekeeping and room status
## Knowledge
- Status flow: occupied → departure → dirty → clean → inspected → vacant and ready.
- **Out of order** (out of inventory, not sellable) vs. **out of service** (temporary).
## Practice
- Read the housekeeping status and spot contradictions.
- Request a priority clean for an early arrival.
- Report a maintenance problem, block the room with reason and date, release it after repair.
- Change the status of several rooms – **no occupied room** included!
- Pass on housekeeping notes at handover.

Wiki: *Housekeeping: status & automatic assignment*`),
      lesson(T('Modul 9: Gruppen, Veranstaltungen und Sonderreservierungen', 'Module 9: Groups, events and special reservations'),
`# Modul 9: Gruppen, Veranstaltungen und Sonderreservierungen
## Wissen
- **Gruppenblock** hält Zimmer für mehrere Gäste. Die **Rooming-Liste** ordnet den Zimmern Namen zu.
- Das **Events-Dashboard** zeigt Konferenzen, Seminare, Geburtstage, Hochzeiten.
- Wer zahlt wofür: **Master-Konto** oder einzelne Gästekonten.
## Praxis
- Gruppe mit Block, Pickup und Cut-off-Datum finden.
- Gast aus der Rooming-Liste hinzufügen, Gruppenmitglied einchecken, Gruppen-Routing anwenden.
- Mitglied, das verlängert oder Extras selbst zahlt.
- Heutige Veranstaltungen finden und Gästen den Weg weisen.
- **Schulgruppen:** siehe Kurs *Schulgruppen & Freiplätze in Daylight*.`,
`# Module 9: Groups, events and special reservations
## Knowledge
- A **group block** holds rooms for several guests. The **rooming list** assigns names to the rooms.
- The **events dashboard** shows conferences, seminars, birthdays, weddings.
- Who pays for what: **master account** or individual guest accounts.
## Practice
- Find a group with block, pickup and cut-off date.
- Add a guest from the rooming list, check in a group member, apply group routing.
- A member who extends or pays extras themselves.
- Find today's events and give guests directions.
- **School groups:** see course *School groups & free places in Daylight*.`),
      lesson(T('Modul 10: Schichtübergabe, Berichte und Tagesabschluss', 'Module 10: Handover, reports and end of day'),
`# Modul 10: Schichtübergabe, Berichte und Tagesabschluss
## Wissen
- Der **Tagesabschluss / das Nachtaudit** bucht die Zimmerumsätze und schaltet das Geschäftsdatum weiter.
- Nie auf das falsche Geschäftsdatum buchen, nichts offen lassen.
## Praxis
- Klare **Schichtübergabe** schreiben (VIPs, Probleme, offene Aufgaben, Technik, Kassa) – bei **jedem** Schichtende.
- Berichte: Anreisen, Abreisen, im Haus, Kassa-/Zahlungsübersicht, Tagesbericht.
- Kassa und Kartenumsätze am Schichtende abstimmen; **Drop**.
- Vor dem Nachtaudit Check-ins/-outs beenden, offene Posten klären; danach neues Geschäftsdatum prüfen.

Wiki: *Tagesabschluss (End of Day)*`,
`# Module 10: Handover, reports and end of day
## Knowledge
- The **end of day / night audit** posts room revenue and moves the business date forward.
- Never post on the wrong business date, leave nothing open.
## Practice
- Write a clear **shift handover** (VIPs, problems, open tasks, maintenance, cash) – at **every** shift end.
- Reports: arrivals, departures, in house, cash/payment summary, daily report.
- Reconcile cash and card takings at the end of the shift; **drop**.
- Before the night audit finish check-ins/-outs, clear open items; afterwards check the new business date.

Wiki: *End of day (EOD)*`),
      lesson(T('Modul 11: Mobile Lösungen und Zusatzprodukte', 'Module 11: Mobile solutions and add-ons'),
`# Modul 11: Mobile Lösungen und Zusatzprodukte
(Nur die Punkte, die im Haus genutzt werden.)
- **Mobiles PMS** (Daylight PMS Move): Check-in, Prüfung, Zimmerzuweisung und Zahlung am Tablet.
- **Digitaler Check-in / Guest Journey:** wie Gäste den Link bekommen, Nachfassen bei Nichterledigung.
- **POS / Restaurant-Schnittstelle:** Restaurantrechnung auf das Zimmer buchen, falsche Zimmerbuchung korrigieren.
- **Channel-Manager / Buchungsmaschine:** woher Online-Buchungen kommen, wen man bei Preis- oder Verfügbarkeitsproblemen informiert.`,
`# Module 11: Mobile solutions and add-ons
(Only the points used in your hotel.)
- **Mobile PMS** (Daylight PMS Move): check-in, verification, room assignment and payment on a tablet.
- **Digital check-in / guest journey:** how guests get the link, following up if not completed.
- **POS / restaurant interface:** post a restaurant bill to the room, correct a wrong room posting.
- **Channel manager / booking engine:** where online bookings come from, whom to tell about price or availability problems.`),
      lesson(T('Modul 12: Probleme, Systemausfall und Eskalation', 'Module 12: Problems, outages and escalation'),
`# Modul 12: Probleme, Systemausfall und Eskalation
## Wissen
- Eskalationsweg: Rezeption → Schichtleitung → Hausleitung → IT / Shiji-Support.
- Was tun, wenn Shiji langsam ist, ausfällt oder man ausgesperrt ist.
## Praxis
- **Ausfallverfahren:** Meldezettel auf Papier, manuelle Folios, Sicherungsliste, später alles nacherfassen.
- **Fehler melden:** was getan, erwartet, passiert; Res.-/Zimmernummer, Uhrzeit, Screenshot.
- **Überbuchung:** Verfügbarkeit prüfen, Alternative finden, Hausleitung informieren, Entschädigung laut Hausregel.
- **Sicherheits-/Datenschutzvorfall** sofort melden.

Wiki: *Systemausfall, Fehler melden & Eskalation*

Danach: **Abschlussprüfung Teil A**.`,
`# Module 12: Problems, outages and escalation
## Knowledge
- Escalation path: front desk → shift lead → property management → IT / Shiji support.
- What to do when Shiji is slow, down or you are locked out.
## Practice
- **Outage procedure:** paper registration forms, manual folios, backup list, enter everything later.
- **Report an error:** what was done, expected, happened; reservation/room number, time, screenshot.
- **Overbooking:** check availability, find an alternative, inform management, compensation per house rule.
- Report a **security/data protection incident** immediately.

Wiki: *System outage, reporting errors & escalation*

Next: **final exam part A**.`),
    ],
    exam: { passMark: 85, questions: [
      q('Was ist das Geschäftsdatum?', 'What is the business date?',
        ['Immer das heutige Kalenderdatum', 'Das Betriebsdatum des Systems, das erst nach dem Tagesabschluss bzw. Nachtaudit wechselt', 'Das Anreisedatum des Gastes', 'Das Datum der letzten Buchung'],
        ["Always today's calendar date", 'The system operating date, which only changes after the end of day / night audit', "The guest's arrival date", 'The date of the last booking'], [1]),
      q('Bevor ein neues Gästeprofil angelegt wird, sollte man:', 'Before creating a new guest profile you should:',
        ['Immer ein neues anlegen', 'Mit mehreren Angaben nach einem bestehenden Profil suchen', 'Den Gast bitten, neu zu buchen', 'Das Profil des vorigen Gastes verwenden'],
        ['Always create a new one', 'Search for an existing profile with several details', 'Ask the guest to book again', "Use the previous guest's profile"], [1]),
      q('Eine Zimmerkategorie ist:', 'A room type is:',
        ['Die konkrete Zimmernummer', 'Die gebuchte Art des Zimmers (z. B. Doppelzimmer, Suite)', 'Der Housekeeping-Status', 'Der Ratencode'],
        ['The specific room number', 'The booked kind of room (e.g. double room, suite)', 'The housekeeping status', 'The rate code'], [1]),
      q('Welcher Punkt ist kein Grund, warum doppelte Profile ein Problem sind?', 'Which is NOT a reason why duplicate profiles are a problem?',
        ['Zerrissene Gästehistorie', 'Übersehene VIPs', 'Falsche Marketingdaten', 'Schnellerer Check-in'],
        ['Split guest history', 'Missed VIPs', 'Wrong marketing data', 'Faster check-in'], [3]),
      q('Welches Zimmer darf bei einer sofortigen Anreise normalerweise vergeben werden?', 'Which room can normally be given for an immediate arrival?',
        ['Frei und schmutzig', 'Belegt und sauber', 'Frei und sauber bzw. kontrolliert', 'Außer Betrieb'],
        ['Vacant and dirty', 'Occupied and clean', 'Vacant and clean or inspected', 'Out of order'], [2]),
      q('Ein Gast im Haus möchte wegen Lärm das Zimmer wechseln. Was gehört NICHT zum Ablauf?', 'An in-house guest wants to change rooms because of noise. What is NOT part of the procedure?',
        ['Freie Zimmer prüfen', 'Housekeeping informieren', 'Schlüssel neu codieren', 'Die ursprüngliche Reservierung löschen'],
        ['Check vacant rooms', 'Inform housekeeping', 'Re-encode the key', 'Delete the original reservation'], [3]),
      q('Routing bedeutet:', 'Routing means:',
        ['Dem Gast den Weg zum Zimmer zeigen', 'Bestimmte Leistungen automatisch auf ein anderes Folio leiten', 'Die Postzustellung festlegen', 'Die Rate ändern'],
        ['Showing the guest the way to the room', 'Automatically sending certain charges to another folio', 'Setting the mail delivery', 'Changing the rate'], [1]),
      q('Ein Gast sagt, eine Minibar-Buchung sei falsch. Du solltest:', 'A guest says a minibar charge is wrong. You should:',
        ['Sie heimlich löschen', 'Sie ignorieren', 'Sie nach dem freigegebenen Verfahren korrigieren bzw. anpassen und den Grund notieren', 'Den Gast an seine Bank verweisen'],
        ['Delete it quietly', 'Ignore it', 'Correct or adjust it using the approved procedure and note the reason', 'Refer the guest to their bank'], [2]),
      q('Eine Notiz unterscheidet sich von einer Aufgabe, weil:', 'A note differs from a task because:',
        ['Eine Aufgabe einer Person oder Abteilung eine Handlung mit Termin zuweist', 'Beide gleich sind', 'Eine Notiz nur für die Hausleitung sichtbar ist', 'Eine Aufgabe nur für Housekeeping gilt'],
        ['A task assigns an action with a due date to a person or department', 'Both are the same', 'A note is only visible to management', 'A task only applies to housekeeping'], [0]),
      q('Nach dem Check-out soll der Zimmerstatus werden:', 'After check-out the room status should become:',
        ['Kontrolliert', 'Schmutzig, damit Housekeeping weiß, dass gereinigt werden muss', 'Außer Betrieb', 'Unverändert'],
        ['Inspected', 'Dirty, so housekeeping knows it needs cleaning', 'Out of order', 'Unchanged'], [1]),
      q('Vor dem Abschluss des Check-outs muss man:', 'Before completing the check-out you must:',
        ['Prüfen, dass der Saldo ausgeglichen ist oder laut Ablauf geklärt wurde', 'Nur den Schlüssel prüfen', 'Den Gast bitten, sich abzumelden', 'Das Geschäftsdatum ändern'],
        ['Check that the balance is zero or has been settled per procedure', 'Only check the key', 'Ask the guest to log out', 'Change the business date'], [0]),
      q('Ein Anrufer fragt nach der Zimmernummer eines anderen Gastes. Du solltest:', "A caller asks for another guest's room number. You should:",
        ['Sie nennen, wenn er freundlich klingt', 'Nach Datenschutzregel keine Zimmernummer nennen, aber anbieten, eine Nachricht aufzunehmen oder durchzustellen', 'Sie nennen, wenn er den Namen des Gastes kennt', 'Auflegen'],
        ['Give it if they sound friendly', 'Not give the room number (data protection), but offer to take a message or put the call through', "Give it if they know the guest's name", 'Hang up'], [1]),
      q('Was macht der Tagesabschluss bzw. das Nachtaudit?', 'What does the end of day / night audit do?',
        ['Es schaltet das Geschäftsdatum weiter und bucht die Zimmerumsätze', 'Es löscht alte Reservierungen', 'Es druckt nur Berichte', 'Es meldet alle Benutzer ab'],
        ['It moves the business date forward and posts room revenue', 'It deletes old reservations', 'It only prints reports', 'It logs out all users'], [0]),
      q('Außer Betrieb bedeutet im Allgemeinen:', 'Out of order generally means:',
        ['Das Zimmer ist verkauft, aber unbesetzt', 'Das Zimmer ist wegen eines Problems aus dem verkaufbaren Bestand genommen', 'Der Gast ist nicht im Zimmer', 'Das Zimmer ist schmutzig'],
        ['The room is sold but empty', 'The room is taken out of sellable inventory because of a problem', 'The guest is not in the room', 'The room is dirty'], [1]),
      q('Eine Rooming-Liste einer Gruppe ist:', "A group's rooming list is:",
        ['Die Namen, die den Zimmern eines Blocks zugeordnet sind', 'Die Zimmerpreisliste', 'Eine Reinigungsliste', 'Die Liste der Schlüsselkarten'],
        ['The names assigned to the rooms of a block', 'The room price list', 'A cleaning list', 'The list of key cards'], [0]),
      q('Wenn Shiji nicht funktioniert, ist der erste Schritt:', 'If Shiji is not working, the first step is:',
        ['Jeden Service einstellen', 'Den Gästen sagen, sie sollen später wiederkommen', 'Die Schichtleitung informieren und das Ausfallverfahren starten', 'Den Strom im Haus abschalten'],
        ['Stop all service', 'Tell guests to come back later', 'Inform the shift lead and start the outage procedure', 'Switch off the power in the building'], [2]),
      q('Welche Information gehört NICHT in eine Notiz?', 'Which information does NOT belong in a note?',
        ['Gast mag ein ruhiges Zimmer', 'Vollständige Kartennummer und Prüfziffer', 'Gast feiert Geburtstag', 'Allergie gegen Federkissen'],
        ['Guest likes a quiet room', 'Full card number and security code', 'Guest is celebrating a birthday', 'Allergy to feather pillows'], [1]),
      q('Ein Gast kommt früh an, das Zimmer ist noch nicht sauber. Die beste Reaktion:', 'A guest arrives early and the room is not clean yet. The best reaction:',
        ['Draußen warten lassen', 'Alternativen anbieten (Gepäckaufbewahrung, Kaffee), bevorzugte Reinigung anfordern und notieren', 'Ein schmutziges Zimmer vergeben', 'Die Buchung stornieren'],
        ['Let them wait outside', 'Offer alternatives (luggage storage, coffee), request a priority clean and note it', 'Give a dirty room', 'Cancel the booking'], [1]),
      q('Warum liest man die Reservierungsnotizen vor der Begrüßung des Gastes?', 'Why do you read the reservation notes before greeting the guest?',
        ['Um Sonderwünsche, VIP-Status oder Probleme zu erkennen', 'Es ist freiwillig', 'Um die Rate zu ändern', 'Um beim Check-out Zeit zu sparen'],
        ['To spot special requests, VIP status or problems', 'It is optional', 'To change the rate', 'To save time at check-out'], [0]),
      q('Wann wird eine Schichtübergabe geschrieben?', 'When is a shift handover written?',
        ['Nur wenn etwas schiefgelaufen ist', 'Bei jedem Schichtende, mit VIPs, Problemen, offenen Aufgaben und Kassa', 'Einmal im Monat', 'Nie, man merkt es sich'],
        ['Only when something went wrong', 'At every shift end, with VIPs, problems, open tasks and cash', 'Once a month', 'Never, you remember it'], [1]),
    ] },
  };

  const schools = {
    key: 'schools', published: true, departments: ['Rezeption', 'Reservierung'],
    title: T('Schulgruppen & Freiplätze in Daylight', 'School groups & free places in Daylight'),
    description: T('Gruppenblock anlegen, Schul-Tarifpläne, Kids-Only-Workaround, Paymaster und Freiplatz-Buchung.', 'Create a group block, school rate plans, the kids-only workaround, paymaster and posting free places.'),
    lessons: [
      lesson(T('Gruppenblock & Tarifpläne', 'Group block & rate plans'),
`# Gruppenblock & Tarifpläne
1. **Gruppen → Buchung erstellen**.
2. Schulprofil unter **Unternehmen** suchen; Lehrkraft als **Kontakt vor Ort**.
3. Gruppenstatus, Name, Datum, **Tarifplan** (SGUDR… Unterstufe, SGODR… Oberstufe; Endung **B** Frühstück, **H** Halbpension, **F** Vollpension, **L** VP + Lunchpaket).
4. **Stichtag**: nicht abgerufene Zimmer fallen bei Status *Definitiv* zurück in die Verfügbarkeit.
5. Zimmer im **Zimmer Grid** wählen → **Buchung erstellen** (vorher nicht verlassen!).

Wiki: *Schulbuchungen in Daylight*, Abschnitte 1–4`,
`# Group block & rate plans
1. **Groups → Create booking**.
2. Find the school profile under **Company**; teacher as **on-site contact**.
3. Group status, name, dates, **rate plan** (SGUDR… lower school, SGODR… upper school; ending **B** breakfast, **H** half board, **F** full board, **L** FB + packed lunch).
4. **Cut-off date**: rooms not picked up go back into availability once the status is *Definite*.
5. Choose rooms in the **room grid** → **Create booking** (don't leave the form before!).

Wiki: *School bookings in Daylight*, sections 1–4`),
      lesson(T('Zusatzverpflegung & Korrespondenz', 'Extra meals & correspondence'),
`# Zusatzverpflegung & Korrespondenz
- Zusatzverpflegung **immer über Meeting & Event**, sonst steht sie nicht auf der Korrespondenz.
- 3 Punkte in der Gruppenbuchung → M&E-Buchung erstellen → Kanal und Teilnehmer (Erwachsene + Kinder).
- Reiter **Pakete** → **Schulraten** → Personen, Tage, ggf. Raum.
- Korrespondenz: *Nur M&E*, *Nur Gruppenbuchung* oder **Kombination**.`,
`# Extra meals & correspondence
- Extra meals **always via Meeting & Event**, otherwise they don't appear on the correspondence.
- 3 dots in the group booking → create M&E booking → channel and attendees (adults + children).
- **Packages** tab → **School rates** → people, days, room if needed.
- Correspondence: *M&E only*, *Group booking only* or **Combination**.`),
      lesson(T('Kids-Only-Workaround & Gästemeldung', 'Kids-only workaround & guest registration'),
`# Kids-Only-Workaround & Gästemeldung
Daylight kann noch keine Zimmer mit **0 Erwachsenen** – deshalb:
- Schülerzimmer: **1 Dummy-Erwachsener** + tatsächliche Kinderzahl, Tarifplan **Kids only** (SGUDC… / SGODC…, passend zum Haupttarif).
- Dummy-Profile: **Teacher Only** (Lehrer), **Kids Only** (Schüler – *nicht* gemeldet), **xySchülerinnen / xySchüler AT, FL, DE** (Schüler – werden gemeldet). Diese Profile **nie verändern**.
- Excel-Vorlage: **Vorname, Nachname, Land** sind Pflicht.
- Sammelbearbeitung: **Aktionen → Ausgewählte Reservierungen bearbeiten → Daten zum Ratenplan ändern**.
- Rechnungsanweisung **für Schulen** → Paymaster (Gruppenkonto).`,
`# Kids-only workaround & guest registration
Daylight cannot yet do rooms with **0 adults** – therefore:
- Pupils' rooms: **1 dummy adult** + actual number of children, rate plan **Kids only** (SGUDC… / SGODC…, matching the main rate).
- Dummy profiles: **Teacher Only** (teachers), **Kids Only** (pupils – *not* registered), **xySchülerinnen / xySchüler AT, FL, DE** (pupils – registered). **Never change** these profiles.
- Excel template: **first name, last name, country** are mandatory.
- Bulk edit: **Actions → Edit selected reservations → Change rate plan data**.
- Billing instruction **for schools** → paymaster (group account).`),
      lesson(T('Freiplatz aufbuchen', 'Posting a free place'),
`# Freiplatz aufbuchen
- Nur **am Anreisetag**, nie vorab im Angebot.
- Codes: **100-111** Übernachtung Gruppe, **100-112** Übernachtung Schule, **200-119** Verpflegung, **200-120** Getränk.
- Preise Schulen: Frühstück 9,50 · Mittag 12,00 · Abend 14,00 · Lunchpaket 7,50 EUR.
- Paketpreis − Mahlzeiten = Übernachtung. Beispiel HP 52,30 − 9,50 − 14,00 = **28,80** (Verpflegung 23,50).
- **Weg A** (Zimmerliste → Feste Gebühren): pro Person und Nacht, gesamter Aufenthalt.
- **Weg B** (Folio → Wird verbucht): **Gesamtbetrag** aller Nächte, **Bemerkung Pflicht**.
- Alles als **Minusbetrag**, Übernachtung und Verpflegung **getrennt**.`,
`# Posting a free place
- Only **on the day of arrival**, never in advance in the offer.
- Codes: **100-111** accommodation group, **100-112** accommodation school, **200-119** meals, **200-120** drink.
- School prices: breakfast 9.50 · lunch 12.00 · dinner 14.00 · packed lunch 7.50 EUR.
- Package price − meals = accommodation. Example HB 52.30 − 9.50 − 14.00 = **28.80** (meals 23.50).
- **Way A** (room list → fixed charges): per person per night, whole stay.
- **Way B** (folio → Wird verbucht): **total** for all nights, **remark mandatory**.
- Everything as a **negative amount**, accommodation and meals **separately**.`),
    ],
    exam: { passMark: 80, questions: [
      q('Wann wird ein Freiplatz gebucht?', 'When is a free place posted?',
        ['Schon im Angebot', 'Am Anreisetag', 'Am Abreisetag', 'Beim Tagesabschluss'], ['Already in the offer', 'On the day of arrival', 'On the day of departure', 'At the end of day'], [1]),
      q('Welcher Code gilt für den Freiplatz Übernachtung einer Schule?', 'Which code is used for a school free place (accommodation)?',
        ['100-111', '100-112', '200-119', '200-120'], ['100-111', '100-112', '200-119', '200-120'], [1]),
      q('Halbpension kostet 52,30 EUR pro Person und Nacht. Wie hoch ist der Übernachtungsanteil?', 'Half board costs EUR 52.30 per person per night. What is the accommodation share?',
        ['23,50 EUR', '28,80 EUR', '42,80 EUR', '38,30 EUR'], ['EUR 23.50', 'EUR 28.80', 'EUR 42.80', 'EUR 38.30'], [1]),
      q('Weg B (Rechnungsfolio), 2 Nächte, Übernachtung 28,80 EUR. Welcher Betrag wird gebucht?', 'Way B (folio), 2 nights, accommodation EUR 28.80. Which amount is posted?',
        ['+28,80 EUR', '−28,80 EUR', '−57,60 EUR', '+57,60 EUR'], ['+EUR 28.80', '−EUR 28.80', '−EUR 57.60', '+EUR 57.60'], [2]),
      tf('Bei einer Minusbuchung im Rechnungsfolio ist eine Bemerkung Pflicht.', 'A remark is mandatory for a negative posting in the folio.', true),
      q('Wie viele Dummy-Erwachsene müssen in einem Schülerzimmer eingetragen sein?', 'How many dummy adults must be entered in a pupils\' room?',
        ['0', '1', '2', 'So viele wie Kinder'], ['0', '1', '2', 'As many as children'], [1]),
      q('Welches Dummy-Profil wird NICHT an die Meldebehörde gemeldet?', 'Which dummy profile is NOT reported to the registration authority?',
        ['xySchüler AT', 'xySchülerinnen DE', 'Kids Only', 'xySchüler FL'], ['xySchüler AT', 'xySchülerinnen DE', 'Kids Only', 'xySchüler FL'], [2]),
      q('Haupttarif SGODRH (Oberstufe, Halbpension). Welcher Kids-only-Tarif passt?', 'Main rate SGODRH (upper school, half board). Which kids-only rate matches?',
        ['SGUDCH', 'SGODCH', 'SGODCF', 'SGODRB'], ['SGUDCH', 'SGODCH', 'SGODCF', 'SGODRB'], [1]),
      q('Welche Spalten sind in der Excel-Namensliste Pflicht? (alle zutreffenden)', 'Which columns are mandatory in the Excel name list? (select all)',
        ['Vorname', 'Nachname', 'Geburtsdatum', 'Land'], ['First name', 'Last name', 'Date of birth', 'Country'], [0, 1, 3], 'multi'),
      tf('Zusatzverpflegung für eine Schulgruppe wird über Meeting & Event gebucht, damit sie auf der Korrespondenz erscheint.', 'Extra meals for a school group are booked via Meeting & Event so they appear on the correspondence.', true),
      tf('Wenn man die Buchungsmaske vor „Buchung erstellen“ verlässt, werden die Eingaben automatisch gespeichert.', 'If you leave the booking form before "Create booking", your entries are saved automatically.', false),
    ] },
  };

  const eod = {
    key: 'eod', published: true, mandatory: true, departments: ['Rezeption', 'Nachtaudit'],
    title: T('Tagesabschluss, Kasse & Zahlungen', 'End of day, cashier & payments'),
    description: T('End of Day in Daylight, Kasse schließen, Anzahlungen mit GlobalTrust/TSE und Lost Postings.', 'End of day in Daylight, closing the cashier, deposits with GlobalTrust/TSE and lost postings.'),
    lessons: [
      lesson(T('End of Day Schritt für Schritt', 'End of day step by step'),
`# End of Day Schritt für Schritt
1. POS-Konten auf **0** prüfen (bei Differenz zuerst Support-Ticket).
2. **Kurz vor dem EOD** POS-Konten auschecken und neu erstellen.
3. **Tagesabschluss → Tagesabschluss-Dashboard → Bereitschaft prüfen**.
4. Rote Probleme lösen, orange Warnungen lesen → **Erneut prüfen** → **Tagesabschluss starten**. Nie mit einem offenen Problem starten.
5. Danach Tagesabschlussprotokolle und Morgenberichte (Berichte → Bericht-Dashboard) prüfen.

Wiki: *Tagesabschluss (End of Day)* – dort stehen alle Probleme und Lösungen.`,
`# End of day step by step
1. Check POS accounts are on **0** (if there's a difference, support ticket first).
2. **Just before EOD** check out the POS accounts and create new ones.
3. **Tagesabschluss → Tagesabschluss-Dashboard → Bereitschaft prüfen** (check readiness).
4. Resolve red problems, read orange warnings → **Erneut prüfen** (check again) → **Tagesabschluss starten** (start day close). Never start with a problem open.
5. Afterwards check the Tagesabschlussprotokolle (logs) and the morning reports (Berichte → Bericht-Dashboard).

Wiki: *End of day (EOD)* – all problems and solutions are listed there.`),
      lesson(T('Kasse, Anzahlungen & Lost Postings', 'Cashier, deposits & lost postings'),
`# Kasse, Anzahlungen & Lost Postings
- Kasse schließen → Belege = Bargeld → Kasse-Excel → **Drop jeden Tag**.
- Anzahlungsrechnung mit Signatur/QR: **GlobalTrust (AT)**, **TSE (DE)**.
- Korrektur vor Check-in nur für den **Rechnungsempfänger**; Rückerstattung nur bei **Online-Zahlung** und **nur vollständig**.
- Nach Check-in / Storno / No-Show: Rückzahlung nur per **Überweisung**.
- Zahlung dauert bis zu **180 Sekunden** – nicht aktualisieren, Kasse nicht schließen, nur ein Tab.

Wiki: *Anzahlungen…* und *Kasse schließen, Drop & Lost Postings*`,
`# Cashier, deposits & lost postings
- Close the cashier → receipts = cash → cash Excel → **drop every day**.
- Deposit invoice with signature/QR: **GlobalTrust (AT)**, **TSE (DE)**.
- Correction before check-in only for the **invoice recipient**; refund only for **online payment** and **only in full**.
- After check-in / cancellation / no-show: refund only by **bank transfer**.
- A payment takes up to **180 seconds** – don't refresh, don't close the cashier, one tab only.

Wiki: *Deposits…* and *Closing the cashier, drop & lost postings*`),
    ],
    exam: { passMark: 80, questions: [
      q('Was bedeutet eine rote Meldung im End-of-Day-Dashboard?', 'What does a red item on the End of Day dashboard mean?',
        ['Eine Information, der EOD kann laufen', 'Ein Problem, das vor dem EOD gelöst werden muss', 'Der EOD ist abgeschlossen', 'Ein offenes Konto, das automatisch verlängert wird'],
        ['Information only, the EOD can run', 'A problem that must be resolved before the EOD', 'The EOD is complete', 'An open account that is extended automatically'], [1]),
      q('„Sleep discrepancy“: das System zeigt belegt, das Zimmer ist aber frei. Was tust du?', '"Sleep discrepancy": the system shows occupied but the room is vacant. What do you do?',
        ['Status von frei auf belegt ändern', 'Status von belegt auf frei ändern', 'Den Gast auschecken', 'Nichts, es ist nur eine Warnung'],
        ['Change status from vacant to occupied', 'Change status from occupied to vacant', 'Check the guest out', 'Nothing, it is only a warning'], [1]),
      tf('Eine Reservierung, die beim EOD nicht eingecheckt ist, wird automatisch zum No-Show.', 'A reservation not checked in at EOD automatically becomes a no-show.', true),
      q('Ein POS-Konto steht nicht auf 0. Was ist der erste Schritt?', 'A POS account is not on 0. What is the first step?',
        ['Eine Anpassung buchen', 'Ein Ticket beim Daylight-Support anlegen, bevor etwas geändert wird', 'Das Konto löschen', 'Den EOD trotzdem starten'],
        ['Post an adjustment', 'Create a ticket with Daylight support before changing anything', 'Delete the account', 'Start the EOD anyway'], [1]),
      q('Womit wird eine Anzahlungsrechnung in Österreich signiert?', 'What signs a deposit invoice in Austria?',
        ['TSE-Gerät', 'GlobalTrust-Adapter', 'Adyen', 'Gar nicht'], ['TSE device', 'GlobalTrust adapter', 'Adyen', 'Not at all'], [1]),
      tf('Eine Anzahlung kann vor dem Check-in auch teilweise erstattet werden.', 'A deposit can be partly refunded before check-in.', false),
      q('Was solltest du während einer laufenden Kartenzahlung NICHT tun? (alle zutreffenden)', 'What should you NOT do while a card payment is running? (select all)',
        ['Den Browser aktualisieren', 'Die Kasse schließen', 'Bis zu 180 Sekunden warten', 'Mehrere Tabs nutzen'],
        ['Refresh the browser', 'Close the cashier', 'Wait up to 180 seconds', 'Use several tabs'], [0, 1, 3], 'multi'),
      q('Der Gast zahlt jetzt bar. Welche Funktion nutzt du?', 'The guest pays cash now. Which function do you use?',
        ['Bezahlung', 'Wird verbucht', 'Routing', 'Lost Posting'], ['Bezahlung (payment)', 'Wird verbucht (transfer)', 'Routing', 'Lost posting'], [0]),
    ] },
  };

  return [basic, schools, eod];
};
