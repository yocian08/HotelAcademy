// Shiji exam – reception (Dec 2026): 50 multiple-choice questions (Parts A–G) as a course exam,
// 20 practical tasks in training mode (Part H, 5 points each) as a trainer checklist; 150 points, pass at 120; and the answer key and marking
// guide on a page only trainers see. Study material: the three reception SOPs.
const T = (de, en) => ({ de, en });
const REF = {
  main: T('Rezeption-SOP A: Shiji Daylight PMS', 'Reception SOP A: Shiji Daylight PMS'),
  desk: T('Rezeption-SOP B: Check-in-Abrechnung, Schlüssel, VIP, Notizen, Zimmerplan & Verfügbarkeit', 'Reception SOP B: check-in billing, keys, VIP, notes, room plan & availability'),
  groups: T('Rezeption-SOP C: Gruppen, Meetings & Events und Raumplaner', 'Reception SOP C: groups, meetings & events and room planner'),
};
const L4 = ['a', 'b', 'c', 'd'];

// q(part, de, en, optionsDe, optionsEn, right ('a'–'d'), whereDe, whereEn): the explanation names where to re-study
const q = (ref, de, en, oDe, oEn, right, whyDe, whyEn) => ({
  text: T(de, en), type: 'single', options: oDe.map((o, i) => T(o, oEn[i])), answer: [L4.indexOf(right)],
  explain: T(`${whyDe} Nachlesen: *${REF[ref].de}*.`, `${whyEn} Re-study: *${REF[ref].en}*.`),
});
const same = a => a; // options that are the same in both languages

const questions = () => [
  /* ---------- Part A – Navigation and basics ---------- */
  q('main', 'Ein orangefarbener Balken zeigt „Dies ist der Schulungsmodus. Ihre Aktionen haben keinen Einfluss auf die Live-Daten.“ Was bedeutet das?', 'An orange bar says "Dies ist der Schulungsmodus. Ihre Aktionen haben keinen Einfluss auf die Live-Daten." What does it mean?',
    ['Das System hat einen Fehler', 'Du bist im Schulungsmodus; nichts wirkt sich auf echte Daten aus', 'Der Tagesabschluss läuft', 'Dein Benutzer darf nur lesen, nicht bearbeiten'],
    ['The system has an error', 'You are in training mode; nothing affects live data', 'The night audit is running', 'Your user can only read, not edit'], 'b',
    'Im Schulungsmodus übst du gefahrlos.', 'In training mode you practise safely.'),
  q('main', 'Welche Tastenkombination öffnet die globale Suche?', 'Which keyboard shortcut opens the global search?',
    same(['Strg + F', 'Strg + /', 'Strg + S', 'F2']), ['Ctrl + F', 'Ctrl + /', 'Ctrl + S', 'F2'], 'b', 'Strg + / öffnet die Suche.', 'Ctrl + / opens the search.'),
  q('main', 'Eine Reservierung hat den Status DI. Was bedeutet das?', 'A reservation shows the status DI. What does it mean?',
    ['Anreise heute, noch nicht eingecheckt', 'Zimmer schmutzig', 'Rabattierte Rate', 'Abgereist'],
    ['Due in – arriving today, not yet checked in', 'Room dirty', 'Discounted rate', 'Departed'], 'a',
    'DI = Due in (Anreise). Bei Zimmern heißt DI dagegen Schmutzig.', 'DI = due in (arrival). For rooms DI means dirty instead.'),
  q('main', 'Ein Zimmer hat den Housekeeping-Status IN. Was bedeutet das?', 'A room shows the housekeeping status IN. What does it mean?',
    ['In-House', 'Inspiziert', 'Inaktiv', 'Rechnung offen'], ['In-house', 'Inspected', 'Inactive', 'Invoice open'], 'b',
    'IN = Inspiziert. Einchecken nur in Sauber (CL) oder Inspiziert (IN).', 'IN = inspected. Check in only into clean (CL) or inspected (IN).'),
  q('main', 'Was ist der Unterschied zwischen OOO und OOS?', 'What is the difference between OOO and OOS?',
    ['Es gibt keinen', 'OOO ist nicht verkaufbar; OOS ist verkaufbar, hat aber einen kleinen Mangel', 'OOS ist nicht verkaufbar; OOO ist verkaufbar', 'OOO heißt belegt, OOS heißt in Bereitschaft'],
    ['There is none', 'OOO cannot be sold; OOS can be sold but has a minor issue', 'OOS cannot be sold; OOO can be sold', 'OOO means occupied, OOS means on standby'], 'b',
    'Out of Order wird aus dem Bestand genommen, Out of Service bleibt verkaufbar.', 'Out of order is taken out of inventory, out of service stays sellable.'),
  q('main', 'Wo öffnest du zu Schichtbeginn deine eigene Kasse?', 'Where do you open your own cashier at the start of the shift?',
    same(['Empfangs-Dashboard', 'Kassiererstatus-Dashboard', 'Housekeeping-Dashboard', 'Tagesabschluss-Dashboard']), same(['Empfangs-Dashboard', 'Kassiererstatus-Dashboard', 'Housekeeping-Dashboard', 'Tagesabschluss-Dashboard']), 'b',
    'Kassenwesen → Kassiererstatus-Dashboard → Offen.', 'Kassenwesen → Kassiererstatus-Dashboard → Offen.'),
  q('main', 'Welche Tastenkombination öffnet „Reservierung erstellen“?', 'Which shortcut opens "Reservierung erstellen"?',
    ['Strg + N', 'N, dann R', 'R, dann N', 'Alt + R'], ['Ctrl + N', 'N, then R', 'R, then N', 'Alt + R'], 'b', 'N dann R = neue Reservierung.', 'N then R = new reservation.'),
  q('main', 'Welche vier Kacheln stehen oben im Empfangs-Dashboard?', 'Which four tiles are at the top of the Empfangs-Dashboard?',
    ['Ankünfte, In-House, Abreisen, Housekeeping', 'Reservierungen, Gruppen, Events, Berichte', 'Zimmer, Tarife, Profile, Kasse', 'Heute, Morgen, Woche, Monat'],
    same(['Ankünfte, In-House, Abreisen, Housekeeping', 'Reservierungen, Gruppen, Events, Berichte', 'Zimmer, Tarife, Profile, Kasse', 'Heute, Morgen, Woche, Monat']), 'a',
    'Ankünfte, In-House, Abreisen, Housekeeping.', 'Ankünfte, In-House, Abreisen, Housekeeping.'),

  /* ---------- Part B – Availability and reservations ---------- */
  q('main', 'Ein Gast ruft an, um zu buchen. Was musst du tun, bevor du auf „Reservierung mit neuem Profil erstellen“ klickst?', 'A guest calls to book. What must you do before clicking "Reservierung mit neuem Profil erstellen"?',
    ['Eine Anzahlung verlangen', 'Ein Zimmer zuweisen', 'Nach einem bestehenden Profil suchen, damit keine Dublette entsteht', 'Eine Registrierungskarte drucken'],
    ['Ask for a deposit', 'Assign a room', 'Search for an existing profile so no duplicate is created', 'Print a registration card'], 'c',
    'Immer zuerst suchen. Ein Gast = ein Profil.', 'Always search first. One guest = one profile.'),
  q('main', 'Welche vier Felder unter „Definitionen“ sind bei jeder Reservierung Pflicht?', 'Which four fields under "Definitionen" are required on every reservation?',
    ['Tarifplan, Zimmertyp, ETA, ETD', 'Präferenzen, VIP, Sprache, Land', 'Zahlungsart, Abrechnungsanweisung, Gast-ID, Anhang', 'Garantietyp, Marktsegment, Kanal, Quelle'],
    same(['Tarifplan, Zimmertyp, ETA, ETD', 'Präferenzen, VIP, Sprache, Land', 'Zahlungsart, Abrechnungsanweisung, Gast-ID, Anhang', 'Garantietyp, Marktsegment, Kanal, Quelle']), 'd',
    'Garantietyp, Marktsegment, Kanal, Quelle.', 'Guarantee type, market segment, channel, source.'),
  q('main', 'Ein Gast bucht telefonisch. Welcher Kanal ist richtig?', 'A guest books by phone. Which Kanal (channel) is correct?',
    same(['BOOK – Zentrales Booking Center', 'PMSE – Manuelle PMS-Eingabe (Telefon/Mail)', 'GROUP – Gruppen', 'EMAI – E-Mail']), same(['BOOK – Zentrales Booking Center', 'PMSE – Manuelle PMS-Eingabe (Telefon/Mail)', 'GROUP – Gruppen', 'EMAI – E-Mail']), 'b',
    'Telefon und Mail an der Rezeption = PMSE.', 'Phone and email at the desk = PMSE.'),
  q('desk', 'In „Zimmertyp Verfügbarkeit“ steht bei einem Zimmertyp an einem Tag −5. Was bedeutet das?', 'In "Zimmertyp Verfügbarkeit" a room type shows −5 on a day. What does it mean?',
    ['5 Zimmer sind außer Betrieb', '5 Zimmer sind schmutzig', 'Der Zimmertyp ist um 5 überbucht – nicht verkaufen', '5 Zimmer sind frei'],
    ['5 rooms are out of order', '5 rooms are dirty', 'The room type is overbooked by 5 – do not sell it', '5 rooms are free'], 'c',
    'Rote negative Zahl = überbucht; Dienstleitung informieren.', 'Red negative number = overbooked; tell the duty manager.'),
  q('desk', 'In der „Verfügbarkeitsanfrage“ zeigt eine Rate unter „Kaufelem.“ BFINC_FOO, BFINC_BEV. Was sagt dir das?', 'In "Verfügbarkeitsanfrage" a rate shows BFINC_FOO, BFINC_BEV under "Kaufelem.". What does that tell you?',
    ['Frühstück ist in der Rate enthalten', 'Frühstück kostet extra', 'Die Rate ist nicht erstattbar', 'Ein Fahrrad ist inklusive'],
    ['Breakfast is included in the rate', 'Breakfast costs extra', 'The rate is non-refundable', 'A bike is included'], 'a',
    'INC = inklusive: Frühstück (Speisen und Getränke) ist in der Rate.', 'INC = included: breakfast (food and drinks) is in the rate.'),
  q('main', 'Welche Taste kopiert eine Reservierung (z. B. gleicher Gast, zweites Zimmer)?', 'Which shortcut copies a reservation (e.g. same guest, second room)?',
    same(['K', 'L', 'C', 'R']), same(['K', 'L', 'C', 'R']), 'c', 'C = kopieren. K = Schlüssel, L = Zimmer zuweisen.', 'C = copy. K = key, L = assign room.'),
  q('main', 'Was bedeutet „Do Not Move“ an einer Reservierung?', 'What does "Do Not Move" on a reservation mean?',
    ['Der Gast darf nicht umziehen – genau dieses Zimmer behalten', 'Der Gast kann nicht verlängern', 'Es dürfen keine Leistungen gebucht werden', 'Die Reservierung kann nicht storniert werden'],
    ['The guest must not change rooms – keep exactly this room', 'The guest cannot extend', 'No charges may be posted', 'The reservation cannot be cancelled'], 'a',
    'Do Not Move hält das Zimmer fest; im Zimmerplaner zeigt ein Schloss das an.', 'Do Not Move keeps the room fixed; the room planner shows a lock.'),

  /* ---------- Part C – Check-in, billing and keys ---------- */
  q('desk', 'Der Gast zahlt mit Karte am Terminal, das mit Shiji verbunden ist. Welche Zahlungsart fügst du hinzu?', 'The guest pays by card on the card terminal connected to Shiji. Which payment type do you add?',
    same(['Credit Card Offline – …', 'Zahlungslink – …', 'Kreditkarte Online – IFC …', 'Debitor – Debitor']), same(['Credit Card Offline – …', 'Zahlungslink – …', 'Kreditkarte Online – IFC …', 'Debitor – Debitor']), 'c',
    'Das verbundene Terminal läuft über „Kreditkarte Online – IFC“.', 'The connected terminal runs as "Kreditkarte Online – IFC".'),
  q('desk', 'Die Firma zahlt Zimmer und Frühstück, der Gast die Bar. Wie richtest du das ein?', 'The company pays room and breakfast, the guest pays the bar. How do you set this up?',
    ['Abrechnungsanweisung, die Zimmer und Frühstück an die Firma leitet', 'Zwei getrennte Reservierungen', 'Eine Notiz für die Kasse', 'No Post einschalten'],
    ['Abrechnungsanweisung (billing instruction) sending room and breakfast to the company', 'Two separate reservations', 'A note for the cashier', 'Switch on No Post'], 'a',
    'Die Abrechnungsanweisung leitet die Leistungen in das Firmenfenster.', 'The billing instruction routes the charges to the company window.'),
  q('desk', 'Welche Voreinstellung einer Abrechnungsanweisung leitet nur Zimmer und Frühstück?', 'In a billing instruction, which preset sends room and breakfast only?',
    same(['Alle Leistungen', 'Übernachtung & Frühstück', 'Logis, F&B und Minibar', 'Nur Logis']), same(['Alle Leistungen', 'Übernachtung & Frühstück', 'Logis, F&B und Minibar', 'Nur Logis']), 'b',
    'Übernachtung & Frühstück = Zimmer und Frühstück.', 'Übernachtung & Frühstück = room and breakfast.'),
  q('desk', 'Du buchst die erste Leistung deiner Schicht. Wonach fragt Shiji?', 'You post your first charge of the shift. What does Shiji ask for?',
    ['Die Unterschrift des Gastes', 'Das Passwort der Führungskraft', 'Die Ausweisnummer des Gastes', 'Kassierernummer, Kassierergeheimnis und Arbeitsstation'],
    ["The guest's signature", "The manager's password", "The guest's ID number", 'Kassierernummer, Kassierergeheimnis and Arbeitsstation'], 'd',
    'Die Kassierer-Authentifizierung kommt vor der ersten Buchung.', 'The cashier authentication comes before the first posting.'),
  q('desk', 'Welche Taste öffnet in einer Reservierung das Schlüsselfenster (Schlüssel verwalten)?', 'Which key opens the key window (Schlüssel verwalten) inside a reservation?',
    ['K', 'S', 'I', 'Strg + K'], ['K', 'S', 'I', 'Ctrl + K'], 'a', 'K = Schlüssel.', 'K = key.'),
  q('desk', 'Ein Gast hat seinen Zimmerschlüssel verloren. Welche Schaltfläche nutzt du nach der Ausweisprüfung?', 'A guest has lost the room key. Which button do you use after checking ID?',
    same(['Schlüssel duplizieren', 'Neuen Schlüssel erstellen', 'Schlüssel lesen', 'Zimmerwechsel']), same(['Schlüssel duplizieren', 'Neuen Schlüssel erstellen', 'Schlüssel lesen', 'Zimmerwechsel']), 'b',
    'Ein neuer Schlüssel macht die verlorene Karte ungültig.', 'A new key makes the lost card stop working.'),
  q('main', 'Der Gast ist da, aber das Zimmer ist noch schmutzig. Was tust du in Shiji?', 'The guest arrives but the room is still dirty. What do you do in Shiji?',
    ['Trotzdem einchecken', 'Stornieren und neu buchen', 'Zur Warteschlange hinzufügen oder Neu zuweisen in ein sauberes Zimmer', 'Das Zimmer selbst auf Sauber setzen'],
    ['Check in anyway', 'Cancel and rebook', 'Zur Warteschlange hinzufügen (add to queue) or Neu zuweisen to a clean room', 'Set the room to Sauber yourself'], 'c',
    'Einchecken nur in Sauber oder Inspiziert; sonst Warteschlange.', 'Check in only into clean or inspected; otherwise the queue.'),

  /* ---------- Part D – VIP, notes, tasks, children, baby cot and extras ---------- */
  q('desk', 'Wo markierst du einen bestehenden Gast als VIP, damit es bei jedem Aufenthalt erscheint?', 'Where do you mark an existing guest as VIP so it shows on every stay?',
    ['In einer Reservierungsnotiz', 'Im Gastprofil (O, dann P) → Feld VIP → Speichern', 'Im Farbindikator', 'Im Zimmerplaner'],
    ['In a reservation note', 'In the guest profile (O, then P) → VIP field → Speichern', 'In the Farbindikator', 'In the room planner'], 'b',
    'VIP gehört ins Profil.', 'VIP belongs on the profile.'),
  q('desk', 'Welchen Notiztyp wählst du für eine Anweisung an das Housekeeping?', 'Which note type do you choose for an instruction to housekeeping?',
    same(['CASH – Kassennotizen', 'PRFN – Profilnotizen', 'GNRL – Allgemeine Notizen', 'HSKP – Housekeeping-Notizen']), same(['CASH – Kassennotizen', 'PRFN – Profilnotizen', 'GNRL – Allgemeine Notizen', 'HSKP – Housekeeping-Notizen']), 'd',
    'HSKP = Housekeeping.', 'HSKP = housekeeping.'),
  q('desk', 'Deine Kollegin oder dein Kollege soll beim Check-out vor dem Kassieren „Firma zahlt nur Zimmer“ sehen. Was legst du an?', 'Your colleague at check-out must see "Company pays room only" before taking payment. What do you create?',
    ['Ein Alarmsignal mit Fläche „Check-Out“', 'Eine Aufgabe für das Housekeeping', 'Eine Profilnotiz', 'Eine Präferenz'],
    ['An alert (Alarmsignal) with Fläche "Check-Out"', 'A task for housekeeping', 'A profile note', 'A preference'], 'a',
    'Ein Alarm erscheint genau beim Check-out.', 'An alert pops up exactly at check-out.'),
  q('desk', 'Welches Alter ist in den Shiji-Altersgruppen ein „Infant“?', 'In Shiji\'s children age ranges, which age is an "Infant"?',
    ['0–1 Jahre', '0–3 Jahre', '4–14 Jahre', '0–6 Jahre'], ['0–1 years', '0–3 years', '4–14 years', '0–6 years'], 'b',
    'Infant 0–3, Kind 4–14.', 'Infant 0–3, Kind 4–14.'),
  q('desk', 'Wie reservierst du ein Babybett aus dem Bestand des Hauses?', "How do you reserve a baby cot from the hotel's stock?",
    ['Purchase Element ACCBBDI – Babybett-Inventar', 'Nur eine Notiz an das Housekeeping', 'Den Zimmertyp ändern', 'Ein Kind hinzufügen'],
    ['Purchase Element ACCBBDI – Babybett-Inventar', 'Only a note to housekeeping', 'Change the room type', 'Add a child'], 'a',
    'ACCBBDI aus dem Lager, dazu Präferenz Baby cot und Aufgabe CRIB.', 'ACCBBDI from stock, plus the Baby cot preference and the CRIB task.'),
  q('desk', 'Ein Gast möchte Frühstück nur am Morgen nach der Anreise. Welches „Verbuchen auf“ wählst du?', 'A guest wants breakfast only on the morning of arrival. Which "Verbuchen auf" do you choose?',
    same(['Jeden Tag', 'Abreise', 'Ankunft', 'Beliebiger Tag']), same(['Jeden Tag', 'Abreise', 'Ankunft', 'Beliebiger Tag']), 'c', 'Ankunft = nur am Anreisetag.', 'Ankunft = arrival day only.'),
  q('desk', 'Du fügst ein Kind hinzu und siehst die rote Meldung „Max. Gesamtbelegung: 1“. Was ist richtig?', 'You add a child and see the red message "Max. Gesamtbelegung: 1". What is the right action?',
    ['Ignorieren und speichern', 'Vor dem Speichern auf einen größeren Zimmertyp wechseln', 'Den Erwachsenen entfernen', 'Das Kind als Notiz eintragen'],
    ['Ignore it and save', 'Change to a bigger room type before saving', 'Remove the adult', 'Add the child as a note'], 'b',
    'Der Zimmertyp ist voll – erst einen größeren wählen.', 'The room type is full – choose a bigger one first.'),

  /* ---------- Part E – Check-out, cancellations and night audit ---------- */
  q('main', 'Der Gast reist mit offenem Saldo ab, die Firma bekommt später eine Rechnung. Welche Option nutzt du mit Freigabe?', 'The guest leaves with an unpaid balance and the company will be invoiced later. With approval, which option do you use?',
    same(['Frühes Auschecken', 'Null-Saldo auschecken', 'Reservierung stornieren', 'Mit offenem Konto auschecken']), same(['Frühes Auschecken', 'Null-Saldo auschecken', 'Reservierung stornieren', 'Mit offenem Konto auschecken']), 'd',
    'Mit offenem Konto auschecken – nur mit Freigabe.', 'Mit offenem Konto auschecken – only with approval.'),
  q('main', 'Ein Gast reist zwei Tage früher ab als gebucht. Welche Schaltfläche erscheint statt „Auschecken“?', 'A guest leaves two days earlier than booked. Which button appears instead of "Auschecken"?',
    same(['Frühes Auschecken', 'Spätes Auschecken', 'Abreise verschieben', 'Zimmerwechsel']), same(['Frühes Auschecken', 'Spätes Auschecken', 'Abreise verschieben', 'Zimmerwechsel']), 'a',
    'Vor dem gebuchten Abreisedatum heißt es Frühes Auschecken.', 'Before the booked departure date it is Frühes Auschecken.'),
  q('main', 'Wo checkst du viele Abreisen mit Saldo 0,00 auf einmal aus?', 'Where do you check out many departures with a 0,00 balance at once?',
    ['Empfangs-Dashboard → Filter', 'Kassenwesen-Dashboard → Aktionen → Null-Saldo auschecken', 'Housekeeping-Dashboard', 'Tagesabschluss-Dashboard'],
    ['Empfangs-Dashboard → Filter', 'Kassenwesen-Dashboard → Aktionen → Null-Saldo auschecken', 'Housekeeping-Dashboard', 'Tagesabschluss-Dashboard'], 'b',
    'Null-Saldo auschecken im Kassenwesen-Dashboard.', 'Null-Saldo auschecken in the Kassenwesen-Dashboard.'),
  q('main', 'Welche Tastenkombination storniert eine Reservierung?', 'Which shortcut cancels a reservation?',
    ['Strg + Entf', 'Strg + X', 'Strg + Rücktaste', 'Esc'], ['Ctrl + Delete', 'Ctrl + X', 'Ctrl + Backspace', 'Esc'], 'c', 'Strg + Rücktaste = stornieren.', 'Ctrl + Backspace = cancel.'),
  q('main', 'Was ist der erste Schritt im Tagesabschluss-Dashboard?', 'What is the first step on the Tagesabschluss-Dashboard?',
    ['Tagesabschluss starten', 'Bereitschaft prüfen', 'Alle Kassen schließen', 'Berichte drucken'], ['Tagesabschluss starten', 'Bereitschaft prüfen', 'Close all cashiers', 'Print reports'], 'b',
    'Bereitschaft prüfen → Probleme lösen → Erneut prüfen → Tagesabschluss starten.', 'Bereitschaft prüfen → solve problems → Erneut prüfen → Tagesabschluss starten.'),
  q('main', 'Die Prüfung zeigt „Probleme“ und „Warnungen“. Was stimmt?', 'The readiness check shows "Probleme" and "Warnungen". Which is true?',
    ['Probleme blockieren den Tagesabschluss; Warnungen muss man lesen, sie blockieren aber nicht', 'Beides blockiert', 'Nichts blockiert', 'Warnungen blockieren, Probleme nicht'],
    ['Problems block the night audit; warnings must be read but do not block it', 'Both block the audit', 'Neither blocks the audit', 'Warnings block, problems do not'], 'a',
    'Rote Probleme zuerst lösen; Warnungen lesen.', 'Solve red problems first; read the warnings.'),
  q('main', 'Die Prüfung zeigt „Cashier is open with payments“. Was muss passieren?', 'The check shows "Cashier is open with payments". What must happen?',
    ['Nichts, sie schließt sich automatisch', 'Wer die Kasse führt, zählt das Bargeld und schließt die Kasse von Hand', 'Die Zahlungen löschen', 'Trotzdem starten'],
    ['Nothing, it closes automatically', 'The cashier owner counts the cash and closes the cashier manually', 'Delete the payments', 'Start the audit anyway'], 'b',
    'Eine Kasse mit Zahlungen wird von Hand gezählt und geschlossen.', 'A cashier with payments is counted and closed by hand.'),

  /* ---------- Part F – Groups, grid, name lists and group billing ---------- */
  q('groups', 'Welcher Gruppenstatus bedeutet, dass die Gruppe bestätigt ist?', 'Which group status means the group is confirmed?',
    same(['INQ – Anfrage', 'OPT – Option', 'TEN – Vorläufig', 'DEF – Definitiv']), same(['INQ – Anfrage', 'OPT – Option', 'TEN – Vorläufig', 'DEF – Definitiv']), 'd', 'DEF = definitiv.', 'DEF = confirmed.'),
  q('groups', 'Was ist der „Stichtag“ einer Gruppe?', 'What is the "Stichtag" of a group?',
    ['Der Stichtag: nicht abgerufene Zimmer gehen zurück in den freien Verkauf', 'Das Anreisedatum', 'Das Rechnungsdatum', 'Das Datum der Vertragsunterschrift'],
    ['The cut-off date: rooms not picked up go back to general sale', 'The arrival date', 'The invoice date', 'The date the contract was signed'], 'a',
    'Danach werden Zimmer mit „Nicht PU.“ freigegeben.', 'After it, rooms still "Nicht PU." are released.'),
  q('groups', 'Was zeigt im Zimmer Grid die Spalte „ABGER.“?', 'In the Zimmer Grid, what does the column "ABGER." show?',
    ['Stornierte Zimmer', 'Zimmer außer Betrieb', 'Als echte Reservierungen abgerufene Zimmer', 'Noch freie Zimmer im Hotel'],
    ['Rooms cancelled', 'Rooms out of order', 'Rooms picked up as real reservations', 'Rooms still free in the hotel'], 'c',
    'ABGER. = abgerufen; Hotelver. = noch frei.', 'ABGER. = picked up; Hotelver. = still free.'),
  q('groups', 'Die Namensliste zeigt „Zugewiesen: 15/12“ in Rot. Was bedeutet das?', 'The name list shows "Zugewiesen: 15/12" in red. What does it mean?',
    ['15 Gäste sind angereist', 'Du würdest mehr Reservierungen anlegen, als das Kontingent hält', '3 Zimmer sind schmutzig', 'Die Gruppe hat zu viel bezahlt'],
    ['15 guests have arrived', 'You are about to create more reservations than the block holds', '3 rooms are dirty', 'The group is overpaid'], 'b',
    'Erst das Grid erhöhen oder Zeilen entfernen.', 'Increase the grid first or remove rows.'),
  q('groups', 'Die organisierende Person schickt 40 Namen. Was ist der schnellste richtige Weg?', 'The organiser sends 40 names. What is the fastest correct way to enter them?',
    ['40 einzelne Reservierungen über Reservierung erstellen', 'Eine Notiz mit allen Namen', 'Zimmerliste → ⋮ → Vorlage exportieren, ausfüllen, Vorlage importieren, Reservierungen erstellen', 'Das Housekeeping fragen'],
    ['40 single reservations via Reservierung erstellen', 'One note with all names', 'Zimmerliste → ⋮ → Vorlage exportieren, fill in, Vorlage importieren, Reservierungen erstellen', 'Ask housekeeping'], 'c',
    'Ab etwa 10 Namen ist der Import am schnellsten.', 'From about 10 names the import is fastest.'),
  q('groups', 'Alle Zimmerbelastungen der Gruppenmitglieder sollen an die organisierende Stelle gehen. Was setzt du an der Gruppe?', 'All room charges of the group members must go to the organiser. What do you set on the group?',
    ['Abrechnungsanweisung mit Ziel „Gruppenkonto“', 'No Post bei jeder Reservierung', 'Zahlungsart Bar bei jedem Gast', 'Nur eine CASH-Notiz'],
    ['Billing instruction with target "Gruppenkonto"', 'No Post on every reservation', 'Payment type Cash on every guest', 'A CASH note only'], 'a',
    'Abrechnungsanweisung an der Gruppe → Ziel Gruppenkonto (GRK-…).', 'Billing instruction on the group → target Gruppenkonto (GRK-…).'),
  q('groups', 'In „Raster verwalten“ tippst du +50% für einen Zimmertyp. Was passiert?', 'In "Raster verwalten" you type +50% for a room type. What happens?',
    ['Die Rate steigt um 50 %', '50 Zimmer werden hinzugefügt', 'Das aktuelle Kontingent dieses Zimmertyps steigt um 50 %', '50 % der Zimmer werden freigegeben'],
    ['The rate rises by 50 %', '50 rooms are added', 'The current block for that room type rises by 50 %', '50 % of rooms are released'], 'c',
    '+ und − ändern die aktuelle Zahl, % prozentual.', '+ and − change the current number, % by a percentage.'),

  /* ---------- Part G – Meetings & Events, Raumplaner and documents ---------- */
  q('groups', 'Welche zwei Konten hat eine integrierte Buchung (Zimmer und Tagung)?', 'An integrated booking (rooms and meetings) has which two accounts?',
    ['RSK und DEB', 'MEK (M&E-Konto) und GRK (Gruppenkonto)', 'Nur ein Konto', 'GRK und CASH'], ['RSK and DEB', 'MEK (M&E account) and GRK (group account)', 'Only one account', 'GRK and CASH'], 'b',
    'Events auf MEK, Zimmer auf GRK.', 'Events on MEK, rooms on GRK.'),
  q('groups', 'Wo findest du Bestuhlung sowie Auf- und Abbauzeiten eines Events?', 'Where do you find the meeting room layout and set-up / tear-down times of an event?',
    ['Gruppendetails', 'Zimmer Grid', 'Eventdetails → Tagungsraum', 'Housekeeping-Dashboard'], same(['Gruppendetails', 'Zimmer Grid', 'Eventdetails → Tagungsraum', 'Housekeeping-Dashboard']), 'c',
    'Eventdetails → Tagungsraum.', 'Eventdetails → Tagungsraum.'),
  q('groups', 'Wie buchst du den Umsatz eines Events auf die Rechnung?', 'How do you post the revenue of an event to the bill?',
    ['Reiter „Wird verbucht“ → Event auswählen → Verbuchen', 'Der Tagesabschluss macht das ohne Prüfung', 'Eine Notiz an die Kasse schreiben', 'Die M&E-Buchung kopieren'],
    ['Tab "Wird verbucht" → select the event → Verbuchen', 'Night audit does it without checking', 'Write a note to the cashier', 'Copy the M&E booking'], 'a',
    'Wird verbucht → Event → Verbuchen.', 'Wird verbucht → event → Verbuchen.'),
  q('groups', 'Was ist der Raumplaner?', 'What is the Raumplaner?',
    ['Der Zimmerplaner für Gästezimmer', 'Der Plan der Zimmermädchen', 'Der Ratenplaner', 'Der Plan der Tagungs- und Veranstaltungsräume'],
    ['The bedroom room planner', 'The housekeeping attendant plan', 'The rate planner', 'The plan of meeting and function rooms'], 'd',
    'Raumplaner = Tagungsräume; Zimmerplaner = Gästezimmer.', 'Raumplaner = meeting rooms; Zimmerplaner = bedrooms.'),
  q('groups', 'Du sollst einer Gruppe einen englischen Vertrag schicken. Was wählst du?', 'You must send an English contract to a group. What do you choose?',
    ['Korrespondenz erzeugen → Vertragsschreiben → Group Contract EN', 'Proforma-Rechnung erzeugen', 'Bestätigungsschreiben → Group Confirmation DE', 'Die Rechnung drucken'],
    ['Korrespondenz erzeugen → Vertragsschreiben → Group Contract EN', 'Proforma-Rechnung erzeugen', 'Bestätigungsschreiben → Group Confirmation DE', 'Print the bill'], 'a',
    'Rolle Vertragsschreiben, Vorlage in der richtigen Sprache.', 'Role Vertragsschreiben, template in the right language.'),
  q('groups', 'Ein Einzelgast möchte vor dem Check-out die voraussichtliche Rechnung sehen. Was erstellst du?', 'A single guest wants to see the expected bill before check-out. What do you create?',
    ['Eine Endrechnung', 'Rechnung ⋮ → Proforma-Rechnung erzeugen', 'Einen Vertrag', 'Eine Registrierungskarte'],
    ['A final invoice', 'Bill ⋮ → Proforma-Rechnung erzeugen', 'A contract', 'A registration card'], 'b',
    'Die Proforma ist eine Vorschau und schließt die Rechnung nicht.', 'The proforma is a preview and does not close the bill.'),
  q('groups', 'Die Gruppe muss eine Anzahlung leisten. Welches Rechnungslayout druckst du aus dem Gruppenkonto?', 'The group must pay a deposit. Which invoice layout do you print from the group account?',
    same(['Standard Invoice', 'TC PER STAY', 'Daily Summary for Groups', 'Deposit Invoice']), same(['Standard Invoice', 'TC PER STAY', 'Daily Summary for Groups', 'Deposit Invoice']), 'd',
    'Deposit Invoice = Anzahlungsrechnung.', 'Deposit Invoice = deposit invoice.'),
];

/* ---------- Part H – practical tasks (what the candidate does) and the marking steps ---------- */
const H = [
  ['H1', T('Gast finden', 'Find a guest'),
    T('Mit der globalen Suche einen Gast finden, den die Trainerin oder der Trainer nennt. Bestätigungsnummer, Zimmernummer, Reservierungsstatus und VIP ja/nein nennen.', 'Use the global search to find a guest the trainer names. Tell the trainer the confirmation number, room number, reservation status and whether the guest is VIP.'),
    [T('Nutzt Strg + / oder die Suchleiste', 'Uses Ctrl + / or the search bar'), T('Öffnet den richtigen Gast', 'Opens the right guest'), T('Nennt die Bestätigungsnummer (RS-…)', 'Names the confirmation number (RS-…)'), T('Nennt Zimmer und Statuscode richtig', 'Names room and status code correctly'), T('Sagt VIP ja/nein anhand des Abzeichens', 'States VIP yes/no from the badge')]],
  ['H2', T('Neue Reservierung', 'New reservation'),
    T('Reservierung für einen neuen Gast: 2 Erwachsene und 1 Infant (0–3 Jahre), 2 Nächte ab morgen, ein Zimmertyp für 3 Personen, ein passender Tarifplan und alle vier Definitionen für eine telefonische Buchung.', 'Create a reservation for a new guest: 2 adults and 1 infant (0–3 years), 2 nights from tomorrow, a room type that fits 3 people, a suitable rate plan, and all four Definitionen for a booking by phone.'),
    [T('Sucht zuerst nach einem bestehenden Profil', 'Searches for an existing profile first'), T('Fügt 1 Kind über „Fälligkeitsbereich der Kinder“ als Infant hinzu', 'Adds 1 child via Fälligkeitsbereich der Kinder as Infant'), T('Wählt einen Zimmertyp für 3 (keine rote Max. Gesamtbelegung)', 'Picks a room type for 3 (no red Max. Gesamtbelegung)'), T('Kanal PMSE und Quelle DIRECT (oder Hausstandard) plus Garantietyp und Marktsegment', 'Kanal PMSE and Quelle DIRECT (or house standard) plus Garantietyp and Marktsegment'), T('Prüft die Gesamtkosten und speichert', 'Checks the forecast total and saves')]],
  ['H3', T('Extras', 'Extras'),
    T('An der Reservierung aus H2: Frühstück für 2 Personen jeden Tag (Speisen- und Getränke-Code), ein Babybett aus dem Lager reservieren, Präferenz „Baby cot“ anhaken und die Aufgabe CRIB – Setup baby crib vor der Anreise fällig anlegen.', 'On the reservation from H2, add breakfast for 2 people every day (food and drinks codes), reserve a baby cot from stock, tick the Baby cot preference and create the task CRIB – Setup baby crib due before arrival.'),
    [T('Purchase Element BFPRE_FOO, Menge 2, Jeden Tag', 'Purchase Element BFPRE_FOO, Menge 2, Jeden Tag'), T('BFPRE_BEV genauso', 'BFPRE_BEV the same'), T('ACCBBDI Babybett, Menge 1', 'ACCBBDI baby cot, Menge 1'), T('Präferenz „Baby cot“ angehakt', 'Ticks preference Baby cot'), T('Aufgabe CRIB mit Fälligkeit vor der Anreise', 'Task CRIB with due date/time before arrival')]],
  ['H4', T('Notizen und Alarme', 'Notes and alerts'),
    T('An derselben Reservierung eine Housekeeping-Notiz (HSKP) und ein Alarmsignal beim Check-in anlegen: „Gast hat vorausbezahlt – keine Karte nehmen“.', 'On the same reservation, add a housekeeping note (HSKP) and an alert shown at check-in saying "Guest prepaid – do not take card".'),
    [T('Notiztyp HSKP', 'Note type HSKP'), T('Klarer Notiztext ohne persönliche Daten oder Kartendaten', 'Clear note text without personal or card data'), T('Alarm mit Fläche Check-In', 'Alert with Fläche Check-In'), T('Titel und Inhalt eingetragen', 'Title and content entered'), T('Beides mit Hinzufügen gespeichert', 'Both saved with Hinzufügen')]],
  ['H5', T('VIP und Check-in', 'VIP and check-in'),
    T('Einen Gast aus den heutigen Anreisen im Profil als VIP markieren. Dann das Check-in-Fenster öffnen, eine Zahlungsmethode hinzufügen, die Registrierungskarte erstellen und einen Schlüssel an der richtigen Arbeitsstation erstellen. Den Gast einchecken.', "Mark a guest from today's arrivals as VIP in the profile. Then open the check-in screen, add a payment method, create the registration card and make one key at the right workstation. Check the guest in."),
    [T('VIP im Profil gesetzt und gespeichert', 'VIP set in the profile and Speichern'), T('Zahlungsmethode hinzugefügt', 'Payment method added'), T('Registrierungskarte erstellt', 'Registration card created'), T('Schlüssel an der richtigen Arbeitsstation (WS01/WS02)', 'Key made with the correct workstation (WS01/WS02)'), T('Checkt nur in ein sauberes oder inspiziertes Zimmer ein', 'Only checks in to a clean or inspected room')]],
  ['H6', T('Abrechnung', 'Billing'),
    T('Auf der Rechnung eines Gastes im Haus: als Kassierer anmelden, eine Leistung buchen, sie in ein zweites Folio-Fenster verschieben, eine Zahlung annehmen und den Saldo zeigen.', "On an in-house guest's bill: log in as cashier, post one charge, move it to a second folio window, take a payment and show the balance."),
    [T('Kassierer-Login, ohne die PIN weiterzugeben', 'Cashier login done without sharing the PIN'), T('Leistung mit Wird verbucht gebucht', 'Charge posted with Wird verbucht'), T('Neues Folio-Fenster angelegt und Leistung mit Übertragen verschoben', 'New folio window added and charge moved with Übertragen'), T('Zahlung mit Zahlung/Begleichung angenommen', 'Payment taken with Zahlung/Begleichung'), T('Liest den Gesamtsaldo mit Steuern richtig', 'Reads Gesamtsaldo mit Steuern correctly')]],
  ['H7', T('Check-out und Rechnung', 'Check-out and invoice'),
    T('Einen abreisenden Gast mit Saldo 0,00 und dem richtigen Rechnungslayout auschecken. Erklären, wann man Frühes Auschecken und Mit offenem Konto auschecken nutzt.', 'Check a due-out guest out with a 0,00 balance, choosing the correct invoice layout. Explain when you would use Frühes Auschecken and Mit offenem Konto auschecken.'),
    [T('Prüft späte Leistungen und jedes Folio-Fenster', 'Checks late charges and every folio window'), T('Saldo 0,00 vor dem Auschecken', 'Balance 0,00 before Auschecken'), T('Richtiges Rechnungslayout und richtiger Empfänger', 'Correct invoice layout and correct addressee'), T('Erklärt Frühes Auschecken (Abreise vor dem gebuchten Datum)', 'Explains Frühes Auschecken (leaves before booked date)'), T('Erklärt Mit offenem Konto (nur mit Freigabe, z. B. Rechnung an Firma)', 'Explains Mit offenem Konto (only with approval, e.g. invoice to company)')]],
  ['H8', T('Gruppe', 'Group'),
    T('Eine Gruppe mit Status DEF, 3 Nächten, Gruppenrate und Stichtag anlegen. Im Zimmer Grid 5 Doppelzimmer pro Nacht blocken. 5 Namen in der Zimmerliste eintragen (mit + Gast hinzufügen oder der Import-Vorlage) und die Reservierungen erstellen. Zeigen, dass der Stand 5/5 ist.', 'Create a group with status DEF, 3 nights, a group rate and cut-off date. Block 5 double rooms per night in the Zimmer Grid. Add 5 names in the Zimmerliste (with + Gast hinzufügen or the import template) and create the reservations. Show that the count is 5/5.'),
    [T('Status DEF, Daten, Tarifplan, Stichtag und alle Pflichtfelder unter Details zur Gruppenreservierung', 'Status DEF, dates, rate plan, Stichtag and required Details zur Gruppenreservierung'), T('Grid mit 5 Zimmern pro Nacht gespeichert', 'Grid 5 rooms per night saved'), T('5 Namen mit Zimmertyp und Daten eingetragen', '5 names entered with room type and dates'), T('Reservierungen erstellen', 'Reservierungen erstellen'), T('Zeigt 5/5 (nicht rot)', 'Shows 5/5 (not red)')]],
  ['H9', T('Gruppenabrechnung und Dokumente', 'Group billing and documents'),
    T('An der Gruppe aus H8 eine Abrechnungsanweisung anlegen, die Übernachtung & Frühstück auf das Gruppenkonto leitet. Dann eine deutsche Gruppenbestätigung (Group Confirmation DE) zum Herunterladen erstellen.', 'On the H8 group, create a billing instruction sending Übernachtung & Frühstück to the group account. Then create a German group confirmation (Group Confirmation DE) as a download.'),
    [T('Abrechnungsanweisung mit Voreinstellung Übernachtung & Frühstück', 'Billing instruction preset Übernachtung & Frühstück'), T('Ziel Gruppenkonto', 'Target Gruppenkonto'), T('Korrespondenz erzeugen → Bestätigungsschreiben', 'Korrespondenz erzeugen → Bestätigungsschreiben'), T('Definition Group Confirmation DE', 'Definition Group Confirmation DE'), T('Methode Herunterladen, richtiges Profil, Erzeugen', 'Method Herunterladen, correct profile, Erzeugen')]],
  ['H10', T('Raumpläne und Tagesabschluss', 'Room plans and night audit'),
    T('Im Zimmerplaner ein freies Doppelzimmer für 2 Nächte nächste Woche finden. Im Raumplaner sagen, welcher Tagungsraum heute für welches Event gebucht ist. Dann im Tagesabschluss-Dashboard Bereitschaft prüfen ausführen und jedes Problem und seine Lösung erklären.', 'In the Zimmerplaner, find a free double room for 2 nights next week. In the Raumplaner, say which meeting room is booked today and for which event. Then run Bereitschaft prüfen on the Tagesabschluss-Dashboard and explain each problem and how to fix it.'),
    [T('Findet im Zimmerplaner ein freies Doppelzimmer für beide Nächte', 'Finds a free double room for both nights in the Zimmerplaner'), T('Liest im Raumplaner die richtige Buchung und das richtige Event', 'Reads the right booking and event in the Raumplaner'), T('Führt Bereitschaft prüfen aus', 'Runs Bereitschaft prüfen'), T('Unterscheidet Probleme (blockieren) von Warnungen', 'Tells problems (blocking) apart from warnings'), T('Nennt für jedes Problem die Lösung (Gast auschecken, Kasse schließen usw.)', 'Names the fix for each problem (check out guest, close cashier, etc.)')]],
  ['H11', T('Check-in rückgängig machen', 'Undo a check-in'),
    T('Einen Gast aus den heutigen Anreisen einchecken. Dann den Check-in rückgängig machen (Check-In der Reservierung rückgängig machen). Zeigen, dass der Status wieder DI ist, und erklären, was du vorher an der Rechnung und bei den Schlüsseln prüfst.', "Check in a guest from today's arrivals. Then undo the check-in (Check-In der Reservierung rückgängig machen). Show that the status is back to DI and explain what you check on the bill and with the keys first."),
    [T('Prüft zuerst, dass die Rechnung 0,00 ist (Buchungen/Zahlungen aufheben oder übertragen)', 'Checks the bill is 0,00 first (voids or transfers postings/payments)'), T('Findet den Gast unter In-House', 'Finds the guest under In-House'), T('Zeile ⋮ → Check-In der Reservierung rückgängig machen', 'Row ⋮ → Check-In der Reservierung rückgängig machen'), T('Zeigt, dass der Status wieder DI ist', 'Shows status back to DI'), T('Nennt die Folgeschritte: Schlüssel einsammeln, später neuer Schlüssel, RESN-Notiz, Dienstleitung informieren', 'Names the follow-up: collect keys, new key later, RESN note, tell duty manager')]],
  ['H12', T('Walk-in und Zimmerwechsel', 'Walk-in and room move'),
    T('Einen Walk-in für 1 Nacht anlegen, den Gast einchecken und einen Schlüssel erstellen. Das Zimmer gefällt dem Gast nicht: mit Zimmerwechsel in ein anderes freies Zimmer desselben Typs umziehen und einen neuen Schlüssel erstellen.', 'Create a walk-in for 1 night, check the guest in and make a key. The guest dislikes the room: move them to another free room of the same type with Zimmerwechsel and make a new key.'),
    [T('Nutzt Empfang → Walk In mit allen Pflichtfeldern', 'Uses Empfang → Walk In with all required fields'), T('Zahlungsmethode vor dem Schlüssel', 'Payment method before the key'), T('Checkt in ein sauberes/inspiziertes Zimmer ein und erstellt einen Schlüssel', 'Checks in to a clean/inspected room and makes a key'), T('Zimmerwechsel in denselben Zimmertyp', 'Room move with Zimmerwechsel to the same room type'), T('Neuer Schlüssel für das neue Zimmer, Housekeeping erfährt, dass das alte Zimmer schmutzig ist', 'New key for the new room and tells housekeeping the old room is dirty')]],
  ['H13', T('Aufenthalt verlängern', 'Extend a stay'),
    T('Ein Gast möchte eine Nacht länger bleiben. Verfügbarkeit für die zusätzliche Nacht prüfen, das Abreisedatum ändern und der Trainerin oder dem Trainer den neuen Gesamtpreis nennen. Erklären, was du tust, wenn dasselbe Zimmer nicht frei ist.', 'A guest wants one more night. Check availability for the extra night, change the departure date, and tell the trainer the new total. Explain what you would do if the same room is not free.'),
    [T('Prüft die Verfügbarkeit für die zusätzliche Nacht (Zimmerplaner oder Verfügbarkeit)', 'Checks availability for the extra night (room planner or availability screen)'), T('Ändert die Abreise und speichert', 'Changes Abreise and saves'), T('Liest den neuen Gesamtpreis richtig', 'Reads the new total correctly'), T('Verlängert die Schlüsselgültigkeit oder erstellt einen neuen Schlüssel', 'Extends the key validity or makes a new key'), T('Erklärt einen Zimmerwechsel, falls das Zimmer nicht frei ist', 'Explains a room move if the room is not free')]],
  ['H14', T('Rechnung splitten', 'Split billing'),
    T('Bei einem Gast im Haus: eine Abrechnungsanweisung anlegen, die Zimmer und Frühstück in Folio-Fenster 2 (Firma) leitet, eine Minibar-Leistung buchen und zeigen, dass sie in Fenster 1 bleibt. Zeigen, welches Rechnungslayout du für jedes Fenster druckst.', 'On an in-house guest: create a billing instruction that sends room and breakfast to folio window 2 (company), post a minibar charge and show it stays in window 1. Show which invoice layout you would print for each window.'),
    [T('Abrechnungsanweisung mit Voreinstellung Übernachtung & Frühstück', 'Billing instruction with preset Übernachtung & Frühstück'), T('Ziel Folio-Fenster 2', 'Target folio window 2'), T('Fenster 2 an die Firma adressiert (Folio-Profil)', 'Window 2 addressed to the company (folio profile)'), T('Minibar-Buchung bleibt in Fenster 1', 'Minibar posting stays in window 1'), T('Nennt das Rechnungslayout für jedes Fenster', 'Names the invoice layout for each window')]],
  ['H15', T('Stornierung und No-Show', 'Cancellation and no-show'),
    T('Eine zukünftige Reservierung mit dem richtigen Shortcut stornieren, notieren, wer storniert hat und warum, und die Stornobedingungen der Rate prüfen. Dann den No Show Reservations Report finden und seine Einstellungen öffnen.', "Cancel a future reservation with the right shortcut, note who asked and why, and check the rate's cancellation policy. Then find the No Show Reservations Report and open its settings."),
    [T('Strg + Rücktaste oder ⋮ → Reservierung stornieren', 'Ctrl + Backspace or ⋮ → Reservierung stornieren'), T('Füllt den Dialog aus und schreibt eine Notiz, wer storniert hat', 'Fills in the dialog and adds a note with who asked'), T('Prüft die Richtlinien auf eine Stornogebühr', 'Checks Richtlinien for a cancellation fee'), T('Findet SYS_RES_037 No Show Reservations Report', 'Finds SYS_RES_037 No Show Reservations Report'), T('Öffnet die Einstellungen, ohne ungefragt herunterzuladen', 'Opens its settings without downloading unasked')]],
  ['H16', T('Kassenschicht', 'Cashier shift'),
    T('Deine Kasse im Kassiererstatus-Dashboard zeigen, eine Barzahlung auf einer Gastrechnung annehmen, den Daily Cashier Summary Report finden und erklären, wie du am Schichtende deine Kasse schließt.', 'Show your cashier in the Kassiererstatus-Dashboard, take a cash payment on a guest bill, find the Daily Cashier Summary Report and explain how you close your cashier at the end of the shift.'),
    [T('Findet die eigene Kasse und ihren Status im Kassiererstatus-Dashboard', 'Finds own cashier and status in Kassiererstatus-Dashboard'), T('Kassierer-Login, ohne die PIN weiterzugeben', 'Cashier login without sharing the PIN'), T('Barzahlung im richtigen Fenster gebucht', 'Cash payment posted to the right window'), T('Findet SYS_FIN_113 Daily Cashier Summary Report', 'Finds SYS_FIN_113 Daily Cashier Summary Report'), T('Erklärt: Bargeld zählen, mit dem Saldo vergleichen, Schließen', 'Explains count cash, compare with Saldo, Schließen')]],
  ['H17', T('Gruppenanreise', 'Group arrival'),
    T('An der Gruppe aus H8: alle Zimmer automatisch zuweisen, Registrierungskarten ausdrucken öffnen, für zwei Zimmer gesammelt Schlüssel erstellen und diese zwei Gäste einchecken.', 'On the H8 group: assign all rooms automatically, open Registrierungskarten ausdrucken, make keys in bulk for two rooms and check those two guests in.'),
    [T('Automatische Raumzuweisung für die ganze Liste', 'Automatische Raumzuweisung for the whole list'), T('Öffnet Registrierungskarten ausdrucken', 'Opens Registrierungskarten ausdrucken'), T('Zwei Zimmer anhaken → Aktionen → Schlüssel erstellen', 'Ticks two rooms → Aktionen → Schlüssel erstellen'), T('Prüft, dass die Zimmer sauber/inspiziert sind', 'Checks rooms are clean/inspected'), T('Checkt die zwei Gäste ein', 'Checks in the two guests')]],
  ['H18', T('Gruppenabreise', 'Group departure'),
    T('Die Mitglieder der Gruppe aus H8 mit Saldo 0,00 über Null-Saldo auschecken abreisen lassen. Das Gruppenkonto öffnen, die Anzahlungs-Schaltfläche zeigen und das Layout Daily Summary for Groups wählen.', 'Check out the H8 group members with a 0,00 balance using Null-Saldo auschecken. Open the group account, show the deposit button and pick the Daily Summary for Groups layout.'),
    [T('Kassenwesen-Dashboard, sucht die Gruppe', 'Kassenwesen-Dashboard, searches the group'), T('Aktionen → Null-Saldo auschecken für Zimmer mit 0,00', 'Aktionen → Null-Saldo auschecken for 0,00 rooms'), T('Öffnet das Gruppenkonto (GRK-…)', 'Opens the group account (GRK-…)'), T('Zeigt Anzahlung und erklärt das Abziehen der Anzahlung', 'Shows Anzahlung and explains deducting the deposit'), T('Wählt Daily Summary for Groups', 'Picks Daily Summary for Groups')]],
  ['H19', T('Meetings & Events', 'Meetings & Events'),
    T('Eine M&E-Buchung öffnen, ein Event mit Tagungsraum, Bestuhlung, Aufbauzeit und Teilnehmenden hinzufügen, es im Raumplaner finden und zeigen, wo sein Umsatz verbucht wird (Wird verbucht).', 'Open an M&E booking, add an event with meeting room, layout, set-up time and attendees, find it in the Raumplaner, and show where its revenue is posted (Wird verbucht).'),
    [T('Öffnet die M&E-Buchung und die Eventliste', 'Opens the M&E booking and the Eventliste'), T('+ Event erstellen (einzeln oder als Teil eines Pakets)', '+ Event erstellen (separate or part of package)'), T('Setzt Raum, Bestuhlung, Aufbauzeit und Teilnehmende', 'Sets room, layout, set-up time and attendees'), T('Findet das Event im Raumplaner', 'Finds the event in the Raumplaner'), T('Zeigt den Reiter Wird verbucht und Verbuchen', 'Shows the Wird verbucht tab and Verbuchen')]],
  ['H20', T('Dokumente und Berichte', 'Documents and reports'),
    T('Einen englischen Gruppenvertrag (Group Contract EN) zum Herunterladen erstellen, für einen Gast Proforma-Rechnung erzeugen öffnen und Journal by Transaction Code per Day für den letzten Monat mit FAB – Food & Beverage und Show Totals Only einstellen.', 'Create an English group contract (Group Contract EN) as a download, open Proforma-Rechnung erzeugen for a guest, and set up Journal by Transaction Code per Day for last month with FAB – Food & Beverage and Show Totals Only.'),
    [T('Korrespondenz erzeugen → Vertragsschreiben → Group Contract EN', 'Korrespondenz erzeugen → Vertragsschreiben → Group Contract EN'), T('Methode Herunterladen, richtiges Profil', 'Method Herunterladen, correct profile'), T('Öffnet Proforma-Rechnung erzeugen mit Vorlage und Gebührentypen', 'Opens Proforma-Rechnung erzeugen with template and charge types'), T('SYS_FIN_111 mit erstem und letztem Tag des letzten Monats', 'SYS_FIN_111 with first and last day of last month'), T('FAB und Show Totals Only, Dateityp Xls oder Pdf', 'FAB and Show Totals Only, file type Xls or Pdf')]],
];

const INTRO_DE = `# So läuft die Shiji-Prüfung

Die Prüfung zeigt, dass du jede Aufgabe am Empfang in Shiji Daylight PMS beherrschst.

| Teil | Inhalt | Punkte |
|---|---|---|
| Theorie (Teile A–G) | 50 Multiple-Choice-Fragen, je 1 Punkt | 50 |
| Praxis (Teil H) | 20 Aufgaben im Schulungsmodus, je 5 Punkte | 100 |
| **Gesamt** | | **150** – bestanden ab **120 Punkten (80 %)** |

- **Zeit:** 45 Minuten für die Theorie, etwa 2 Stunden für die Praxis (die Trainerin oder der Trainer darf sie auf zwei Termine aufteilen).
- **Theorie:** eine Antwort pro Frage. Keine Notizen, Shiji nicht geöffnet. In dieser App ist die Theorie die Prüfung am Ende dieses Kurses (Bestehensgrenze 80 %).
- **Praxis:** nur im Schulungsmodus (orangefarbener Balken „Dies ist der Schulungsmodus“). Deine Trainerin oder dein Trainer schaut zu und hakt jeden Schritt in der Trainer-Checkliste ab.

## Teile der Theorie
- **A** Navigation und Grundlagen · **B** Verfügbarkeit und Reservierungen · **C** Check-in, Abrechnung und Schlüssel · **D** VIP, Notizen, Aufgaben, Kinder, Babybett und Extras · **E** Check-out, Stornierungen und Tagesabschluss · **F** Gruppen, Grid, Namenslisten und Gruppenabrechnung · **G** Meetings & Events, Raumplaner und Dokumente

## Lernstoff
Die drei Rezeption-SOPs im Wiki, je Teil die passenden Abschnitte:
- **A** [A1 Orientierung](wiki:sop-pms-1) · [A2 Schichtbeginn](wiki:sop-pms-2)
- **B** [A3 Reservierung](wiki:sop-pms-3) · [B7 Verfügbarkeit](wiki:sop-desk-7)
- **C** [B1 Abrechnung beim Check-in](wiki:sop-desk-1) · [B2 Die Rechnung](wiki:sop-desk-2) · [B3 Schlüssel](wiki:sop-desk-3)
- **D** [B4 VIP](wiki:sop-desk-4) · [B5 Notizen, Alarme, Aufgaben](wiki:sop-desk-5) · [B8 Kinder, Babybett, Frühstück](wiki:sop-desk-8)
- **E** [A9 Check-out](wiki:sop-pms-9) · [A10 Stornierungen](wiki:sop-pms-10) · [A13 Tagesabschluss](wiki:sop-pms-13)
- **F** [C2 Gruppe anlegen](wiki:sop-groups-2) · [C4 Kontingent und Zimmerliste](wiki:sop-groups-4) · [C6 Gruppenabrechnung](wiki:sop-groups-6) · [C11 Namenslisten und Grid](wiki:sop-groups-11)
- **G** [C7 Meetings & Events](wiki:sop-groups-7) · [C8 Raumplaner](wiki:sop-groups-8) · [C10 Dokumente](wiki:sop-groups-10)
- **Praxis H** zusätzlich [A6 Check-in](wiki:sop-pms-6), [A8 Abrechnung](wiki:sop-pms-8), [A15 Berichte](wiki:sop-pms-15), [C9 Gruppen-Check-out](wiki:sop-groups-9)

Nicht bestanden? Die Teile mit den meisten Fehlern in der passenden SOP nachlesen und die Prüfung nach einer Woche wiederholen.`;

const INTRO_EN = `# How the Shiji exam works

This exam checks that you can do every front-desk task in Shiji Daylight PMS.

| Part | What | Points |
|---|---|---|
| Theory (Parts A–G) | 50 multiple-choice questions, 1 point each | 50 |
| Practical (Part H) | 20 tasks in training mode, 5 points each | 100 |
| **Total** | | **150** – pass mark **120 points (80 %)** |

- **Time:** 45 minutes for the theory, about 2 hours for the practical part (the trainer may split it over two sessions).
- **Theory:** one answer per question. No notes, no Shiji open. In this app the theory is the exam at the end of this course (pass mark 80 %).
- **Practical:** work only in training mode (orange bar "Dies ist der Schulungsmodus"). Your trainer watches and ticks each step in the trainer checklist.

## Parts of the theory
- **A** Navigation and basics · **B** Availability and reservations · **C** Check-in, billing and keys · **D** VIP, notes, tasks, children, baby cot and extras · **E** Check-out, cancellations and night audit · **F** Groups, grid, name lists and group billing · **G** Meetings & Events, Raumplaner and documents

## Study material
The three reception SOPs in the wiki, with the sections for each part:
- **A** [A1 Finding your way](wiki:sop-pms-1) · [A2 Start of shift](wiki:sop-pms-2)
- **B** [A3 Reservations](wiki:sop-pms-3) · [B7 Availability](wiki:sop-desk-7)
- **C** [B1 Billing at check-in](wiki:sop-desk-1) · [B2 The bill](wiki:sop-desk-2) · [B3 Keys](wiki:sop-desk-3)
- **D** [B4 VIP](wiki:sop-desk-4) · [B5 Notes, alerts, tasks](wiki:sop-desk-5) · [B8 Children, baby cot, breakfast](wiki:sop-desk-8)
- **E** [A9 Check-out](wiki:sop-pms-9) · [A10 Cancellations](wiki:sop-pms-10) · [A13 Night audit](wiki:sop-pms-13)
- **F** [C2 Creating a group](wiki:sop-groups-2) · [C4 Room block and rooming list](wiki:sop-groups-4) · [C6 Group billing](wiki:sop-groups-6) · [C11 Name lists and grid](wiki:sop-groups-11)
- **G** [C7 Meetings & Events](wiki:sop-groups-7) · [C8 Room planner](wiki:sop-groups-8) · [C10 Documents](wiki:sop-groups-10)
- **Practical H** also [A6 Check-in](wiki:sop-pms-6), [A8 Billing](wiki:sop-pms-8), [A15 Reports](wiki:sop-pms-15), [C9 Group check-out](wiki:sop-groups-9)

Not passed? Re-study the parts with the most mistakes in the matching SOP and repeat the exam after one week.`;

const tasksBody = lang => `# ${lang === 'de' ? 'Praxisteil H1–H20 (Schulungsmodus)' : 'Practical part H1–H20 (training mode)'}

${lang === 'de' ? 'Arbeite im Schulungsmodus von Shiji, während deine Trainerin oder dein Trainer zuschaut. Jede Aufgabe gibt 5 Punkte.' : "Work in Shiji's training mode while the trainer watches. Each task is worth 5 points."}

${H.map(([n, title, task]) => `## ${n}. ${title[lang]}\n${task[lang]}`).join('\n\n')}`;

const course = () => ({
  key: 'shiji-exam', published: true, mandatory: true, validMonths: 0, noDaily: true, departments: ['Rezeption', 'Nachtaudit', 'Reservierung'],
  title: T('Shiji-Prüfung – Rezeption', 'Shiji exam – reception'),
  description: T('Abschlussprüfung zu den drei Rezeption-SOPs: 50 Theoriefragen (hier) und 20 Praxisaufgaben im Schulungsmodus mit Trainer:in. 150 Punkte, bestanden ab 120 (80 %).', 'Final exam on the three reception SOPs: 50 theory questions (here) and 20 practical tasks in training mode with your trainer. 150 points, pass mark 120 (80 %).'),
  lessons: [
    { title: T('So läuft die Prüfung', 'How the exam works'), body: T(INTRO_DE, INTRO_EN) },
    { title: T('Praxisteil H1–H20', 'Practical part H1–H20'), body: T(tasksBody('de'), tasksBody('en')) },
  ],
  exam: { passMark: 80, drawCount: 0, retakeWaitMins: 10080, questions: questions() },
});

/* ---------- trainer checklist: practical part, 1 point per ticked step ---------- */
const checklist = () => ({
  key: 'shiji-exam-practical', department: 'Rezeption', shift: '', trainer: true,
  title: T('Shiji-Prüfung – Praxisteil H1–H20 (Trainer:in)', 'Shiji exam – practical part H1–H20 (trainer)'),
  description: T('Im Schulungsmodus. 1 Punkt pro abgehaktem Schritt, 5 pro Aufgabe, max. 100. Theorie (max. 50) + Praxis = Gesamt; bestanden ab 120 von 150. Name der/des Geprüften und die Punkte in die Schichtnotizen.', 'In training mode. 1 point per ticked step, 5 per task, max. 100. Theory (max. 50) + practical = total; pass at 120 of 150. Candidate name and points in the shift notes.'),
  sections: H.map(([n, title, , steps]) => ({ title: T(`${n} ${title.de}`, `${n} ${title.en}`), items: steps.map(text => ({ text })) })),
});

/* ---------- answer key and marking guide: trainers only ---------- */
const PARTS = [
  ['A', T('Navigation', 'Navigation'), 0, 8], ['B', T('Reservierungen', 'Reservations'), 8, 15], ['C', T('Check-in, Abrechnung, Schlüssel', 'Check-in, billing, keys'), 15, 22],
  ['D', T('VIP, Notizen, Extras', 'VIP, notes, extras'), 22, 29], ['E', T('Check-out, Tagesabschluss', 'Check-out, night audit'), 29, 36],
  ['F', T('Gruppen', 'Groups'), 36, 43], ['G', T('M&E und Dokumente', 'M&E and documents'), 43, 50],
];
const keyBody = lang => {
  const qs = questions(), de = lang === 'de';
  const row = ([p, name, a, b]) => `| ${p} – ${name[lang]} | ${qs.slice(a, b).map((x, i) => `${a + i + 1} ${L4[x.answer[0]]}`).join(' · ')} |`;
  return `# ${de ? 'Shiji-Prüfung – Lösungen und Bewertung (nur Trainer:innen)' : 'Shiji exam – answer key and marking (trainers only)'}

${de ? 'Diese Seite sehen nur Trainer:innen und Führungskräfte. Theorie: 1 Punkt pro richtiger Antwort (max. 50). Praxis: 1 Punkt pro abgehaktem Schritt (5 pro Aufgabe, max. 100). **Bestanden ab 120 von 150 Punkten (80 %).**' : 'Only trainers and managers see this page. Theory: 1 point per correct answer (max. 50). Practical: 1 point per ticked step (5 per task, max. 100). **Pass = 120 of 150 points or more (80 %).**'}

${de ? 'In der App wird die Theorie automatisch ausgewertet (Ergebnis in %, 2 % = 1 Punkt). Den Praxisteil hakst du in der Trainer-Checkliste *Shiji-Prüfung – Praxisteil H1–H20* ab.' : 'In the app the theory is marked automatically (result in %, 2 % = 1 point). Tick the practical part in the trainer checklist *Shiji exam – practical part H1–H20*.'}

## ${de ? 'Theorie – richtige Antworten' : 'Theory – correct answers'}

| ${de ? 'Teil' : 'Part'} | ${de ? 'Antworten' : 'Answers'} |
|---|---|
${PARTS.map(row).join('\n')}

${de ? 'Wo man eine falsche Antwort nachliest: Teile A, B, E →' : 'Where to re-study a wrong answer: Parts A, B, E →'} *${REF.main[lang]}*; ${de ? 'Teile C, D →' : 'Parts C, D →'} *${REF.desk[lang]}*; ${de ? 'Teile F, G →' : 'Parts F, G →'} *${REF.groups[lang]}*.

## ${de ? 'Praxis – Bewertung (jeden Schritt abhaken, je 1 Punkt)' : 'Practical – marking guide (tick each step, 1 point each)'}

${H.map(([n, title, , steps]) => `**${n} ${title[lang]}:** ${steps.map(s => '☐ ' + s[lang]).join(' · ')}`).join('\n\n')}

## ${de ? 'Ergebnis' : 'Result'}

| | ${de ? 'Punkte' : 'Points'} |
|---|---|
| ${de ? 'Theorie (A–G)' : 'Theory (A–G)'} | ___ / 50 |
| ${de ? 'Praxis (H1–H20)' : 'Practical (H1–H20)'} | ___ / 100 |
| ${de ? 'Gesamt' : 'Total'} | ___ / 150 |
| ${de ? 'Bestanden (ab 120)?' : 'Passed (120 or more)?'} | ${de ? 'Ja ☐ · Nein ☐' : 'Yes ☐ · No ☐'} |

${de ? 'Nicht bestanden: die Teile mit den meisten Fehlern notieren, die passenden SOP-Abschnitte zuweisen und die Prüfung nach einer Woche wiederholen.' : 'If not passed: list the parts with the most mistakes, assign the matching SOP sections, and repeat the exam after one week.'}`;
};
const keyPage = () => ({ key: 'shiji-exam-key', order: 4, category: 'Trainer', managersOnly: true, requireRead: false, departments: [],
  title: T('Shiji-Prüfung – Lösungen & Bewertung (Trainer:innen)', 'Shiji exam – answer key & marking (trainers)'), body: T(keyBody('de'), keyBody('en')) });

module.exports = { course, checklist, keyPage, questions };
