// Content from "JUFA Shiji Training" (standalone training page): 6 modules, final test with explanations,
// Shiji A–Z quick reference, night shift checklist, escalation rules and house rules (German + English).
const T = (de, en) => ({ de, en });
// question with explanation; type 'single' | 'truefalse'
const q = (de, en, oDe, oEn, a, exDe, exEn) => ({ text: T(de, en), type: 'single', options: oDe.map((o, i) => T(o, oEn[i])), answer: [a], explain: T(exDe, exEn) });
const tf = (de, en, isTrue, exDe, exEn) => ({ text: T(de, en), type: 'truefalse', options: [T('Richtig', 'True'), T('Falsch', 'False')], answer: [isTrue ? 0 : 1], explain: T(exDe, exEn) });
const lesson = (de, en, whyDe, whyEn, stepsDe, stepsEn, wikiDe, wikiEn) => ({
  title: T(de, en),
  body: T(`# ${de}\n\n**Warum das wichtig ist:** ${whyDe}\n\n## Schritte\n${stepsDe.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\nÜbe es im **Übungsbildschirm** und lies im Wiki: *${wikiDe}*.`,
    `# ${en}\n\n**Why it matters:** ${whyEn}\n\n## Steps\n${stepsEn.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\nPractise it in the **practice screen** and read the wiki: *${wikiEn}*.`),
});

function course() {
  return {
    key: 'shiji6', published: true, mandatory: true, validMonths: 0, departments: ['Rezeption', 'Nachtaudit', 'Reservierung'],
    title: T('Shiji Grundlagen – 6 Module', 'Shiji basics – 6 modules'),
    description: T('Der schnelle Einstieg: Navigation, Profile, Check-in, Check-out, Nachtdienst und Gruppen. Mit Hauptmenü-Lektion und 25 Praxisfragen. Die Rezeption-SOPs haben eigene Kurse, ein Kurs pro SOP. Abschlusstest mit 35 Fragen und Erklärungen, Bestehensgrenze 80 %.',
      'The quick start: navigation, profiles, check-in, check-out, night shift and groups. Includes a main menu lesson and 25 practice questions. The reception SOPs have their own courses, one per SOP. Final test with 35 questions and explanations, pass mark 80 %.'),
    lessons: [
      lesson('Modul 1: Zurechtfinden in Shiji', 'Module 1: Find your way in Shiji',
        'Wer weiß, wo was ist, spart bei jedem Gast Minuten.', 'Knowing where things are saves minutes on every guest.',
        ['Anmelden. Das Status-Dashboard des Hotels öffnet sich.', 'Mit **Strg + /** einen Namen eingeben, um jedes Dashboard zu finden. **G dann F** öffnet das Empfangs-Dashboard.', '**Kassenwesen → Kassiererstatus-Dashboard**: deine Kasse auf **Offen** stellen. Beim ersten Buchen fragt Shiji nach Kassierernummer, Kassierergeheimnis und Arbeitsstation → **Bestätigen**.', 'Mit der Glocke Benachrichtigungen und Aufgaben lesen, dann oben rechts Haus, Datum und Uhrzeit prüfen.'],
        ['Log in. The Hotel Status Dashboard opens.', 'Press **Ctrl + /** and type a name to find any dashboard. **G then F** opens the Reception Dashboard.', '**Kassenwesen → Kassiererstatus-Dashboard**: set your cashier to **Offen**. The first time you post, Shiji asks for cashier number, cashier secret and workstation → **Bestätigen**.', 'Open the bell to read notifications and tasks, then check property, date and time at the top right.'],
        'Shiji von A bis Z', 'Shiji from A to Z'),
      lesson('Modul 2: Profile und Reservierungen', 'Module 2: Profiles and reservations',
        'Doppelte Profile führen zu falscher Historie und falschen Rechnungen. Erst suchen.', 'Duplicate profiles cause wrong history and invoices. Search first.',
        ['Den Gast mit **zwei Angaben** suchen (Name plus E-Mail oder Geburtsdatum).', 'Nur ein Profil anlegen, wenn nichts passt. Den Match-Hinweis lesen.', 'Über die **Verfügbarkeitsabfrage** buchen: Daten, Gäste, Profil, Suchen, Tarif, Reservierung erstellen.', 'Kinder in **Details zum Aufenthalt** über **Fälligkeitsbereich der Kinder** erfassen: **Infant** 0–3 Jahre, **Kind** 4–14 Jahre. Auf **Max. Gesamtbelegung** achten.'],
        ['Search for the guest with **two details** (name plus email or date of birth).', 'Create a profile only if nothing matches. Read the match hint.', 'Book through the **availability query**: dates, guests, profile, Search, rate, Create reservation.', 'Record children in **Details zum Aufenthalt** via **Fälligkeitsbereich der Kinder**: **Infant** 0–3 years, **Kind** 4–14 years. Watch for **Max. Gesamtbelegung**.'],
        'Profile: suchen, anlegen, Präferenzen & Duplikate', 'Profiles: search, create, preferences & duplicates'),
      lesson('Modul 3: Check-in und Zimmer', 'Module 3: Check-in and rooms',
        'Ein Gast in einem schmutzigen Zimmer ist der schnellste Weg zu einer Beschwerde.', 'A guest in a dirty room is the fastest way to a complaint.',
        ['Empfangs-Dashboard, Kachel Ankünfte, Check-in-Pfeil oder ⋮ → **Einchecken** (I). Gästekarte, Gast-ID, Zimmer, Zahlungsmethode und Registrierungskarte prüfen.', 'Das Zimmer muss **Sauber** oder **Inspiziert** sein. Dann **Einchecken** klicken und mit **Schlüssel erstellen** (K) die Karte machen.', 'Zimmer nicht fertig? Gast und Zimmer zur **Warteschlange** hinzufügen, damit der Gast das erste fertige Zimmer bekommt.', 'Zimmerwechsel: In-House-Zeile ⋮ → **Zimmerwechsel**. Ist **Do Not Move** gesetzt, zuerst ausschalten. Danach neuen Schlüssel erstellen und Housekeeping sagen, dass das alte Zimmer schmutzig ist.'],
        ['Empfangs-Dashboard, Ankünfte tile, check-in arrow or ⋮ → **Einchecken** (I). Check guest card, Gast-ID, room, payment method and registration card.', 'The room must be **Sauber** (clean) or **Inspiziert** (inspected). Then click **Einchecken** and make the card with **Schlüssel erstellen** (K).', 'Room not ready? Add guest and room to the **queue** so the guest gets the first finished room.', 'Room move: In-House row ⋮ → **Zimmerwechsel**. If **Do Not Move** is set, switch it off first. Then make a new key and tell housekeeping the old room is dirty.'],
        'Empfangs-Dashboard, Check-in & Check-out', 'Front desk dashboard, check-in & check-out'),
      lesson('Modul 4: Check-out und Zahlungen', 'Module 4: Check-out and payments',
        'Korrekte Abrechnung schützt Gast und Hotel.', 'Correct billing protects the guest and the hotel.',
        ['Empfangs-Dashboard, Kachel **Abreisen**, Kassen-Symbol in der Zeile (oder ⋮ → Abrechnung anzeigen). Späte Leistungen mit **Wird verbucht** buchen, jedes Folio-Fenster mit dem Gast durchgehen.', 'Mit **Zahlung / Begleichung** kassieren, bis **Gesamtsaldo mit Steuern** 0,00 EUR zeigt. Karten gehen an das Terminal.', 'Rechnung drucken oder mailen, dann **Auschecken** und die Schlüsselkarte zurücknehmen. Das Zimmer wird schmutzig. Mit offenem Konto auschecken nur mit Freigabe.', 'Während einer Zahlung (bis zu **180 Sekunden**) nie aktualisieren, die Kasse schließen oder einen zweiten Tab öffnen.'],
        ['Empfangs-Dashboard, **Abreisen** tile, till icon on the row (or ⋮ → Abrechnung anzeigen). Post late charges with **Wird verbucht**, go through every folio window with the guest.', 'Take payment with **Zahlung / Begleichung** until **Gesamtsaldo mit Steuern** shows 0.00 EUR. Cards go to the terminal.', 'Print or email the invoice, then **Auschecken** and collect the key card. The room turns dirty. Check out with an open account only with approval.', 'During a payment (up to **180 seconds**) never refresh, close the cashier or open a second tab.'],
        'Kasse schließen, Drop & Lost Postings', 'Closing the cashier, drop & lost postings'),
      lesson('Modul 5: Nachtdienst und Tagesabschluss', 'Module 5: Night shift and end of day',
        'Der Tagesabschluss schaltet das Geschäftsdatum weiter. Nichts darf offen bleiben.', 'The end of day moves the business date forward. Nothing may stay open.',
        ['POS-Konten auf Saldo 0 schließen. Eine Differenz braucht zuerst ein Support-Ticket.', '**Tagesabschluss → Tagesabschluss-Dashboard**: **Bereitschaft prüfen**.', 'Jedes rote Problem lösen (Warnungen lesen), dann **Erneut prüfen** und **Tagesabschluss starten**.', 'Nicht eingecheckte Gäste werden No-Shows. Nie einen No-Show setzen, nur um eine Liste zu leeren.', 'Hausregel aus der Nacht-Checkliste: Tagesabschluss und Kartenterminal-Abschluss **nicht vor 04:35** (mit deinem Haus bestätigen). Sicherheitsrunden etwa um **02:00 und 05:00**.', 'Bricht der Tagesabschluss ab: **nicht erneut Start klicken** und das Datum nicht von Hand ändern. Den genauen Fehler festhalten und den Support kontaktieren.', 'Eine klare Übergabe für den Frühdienst schreiben.'],
        ['Close POS accounts at balance 0. A difference needs a support ticket first.', '**Tagesabschluss → Tagesabschluss-Dashboard**: **Bereitschaft prüfen** (check readiness).', 'Fix every red problem (read the warnings), then **Erneut prüfen** (check again) and **Tagesabschluss starten** (start day close).', 'Guests not checked in become no-shows. Never mark a no-show just to clear a list.', 'Hotel rule from the night checklist: day close and card terminal close **not before 04:35** (confirm with your hotel). Do security rounds around **02:00 and 05:00**.', 'If the end of day stops: **do not click Start again** or change the date by hand. Capture the exact error and contact support.', 'Write a clear handover for the early shift.'],
        'Nachtdienst: Ablauf, Hausregeln & Eskalation', 'Night shift: routine, house rules & escalation'),
      lesson('Modul 6: Gruppen, Events und Kinder', 'Module 6: Groups, events and children',
        'Gruppen und Schulklassen brauchen das richtige Setup, sonst stimmen Umsatz und Berichte nicht.', 'Groups and school classes need the right set-up, or revenue and reports go wrong.',
        ['Eine M&E-Buchung braucht ein Profil. Anfrage, Option und Vorläufig blockieren keine Räume, also **Nachverfolgungs- und Entscheidungsdatum** setzen.', 'Events müssen zwischen An- und Abreise liegen. Start- und Endzeit sind Pflicht.', 'Das BEO über das Aktionsmenü erzeugen: **Korrespondenz erzeugen**.', 'Altersregeln: **Infant 0–3** und **Kind 4–14** über den Fälligkeitsbereich der Kinder, ab 15 Erwachsene:r. Auf die max. Gesamtbelegung achten und ein Babybett als Purchase Element buchen (siehe Check-in-SOP).', 'Schulgruppen: Dummy-Profil Kids Only, **1 Dummy-Erwachsener**, passender Kids-only-Tarif, Abrechnung auf den Paymaster (siehe Checklisten). Das Shiji-SOP nutzt auch den **CHD-Status**: Berichte ignorieren dann die Erwachsenenzahl.'],
        ['An M&E booking needs a profile. Inquiry, option and tentative block no rooms, so set a **follow-up and a decision date**.', 'Events must lie inside arrival and departure. Start and end times are mandatory.', 'Generate the BEO from the action menu, **Generate correspondence**.', 'Age rules: **Infant 0–3** and **Kind 4–14** are set up as Fälligkeitsbereich der Kinder; 15+ counts as an adult. Check the max. total occupancy and book a baby cot as Purchase Element (see the check-in SOP).', 'School groups: Kids Only dummy profile, **1 dummy adult**, the matching Kids only rate plan, billed to the paymaster (see checklists). The Shiji SOP also uses **CHD status**: reports then ignore the adult count.'],
        'Schulbuchungen in Daylight', 'School bookings in Daylight'),
    ],
    exam: { passMark: 80, drawCount: 0, questions: [
      q('Welcher Shortcut öffnet das Empfangs-Dashboard?', 'Which shortcut opens the Reception Dashboard?', ['G dann F', 'Strg + E', 'Alt + R'], ['G then F', 'Ctrl + E', 'Alt + R'], 0, 'G dann F öffnet das Empfangs-Dashboard.', 'G then F opens the Reception Dashboard.'),
      tf('Eine Profilzusammenführung kann später rückgängig gemacht werden.', 'A profile merge can be undone later.', false, 'Eine Zusammenführung ist endgültig. Erst beide Profile prüfen.', 'A merge is final. Check both profiles first.'),
      q('Wie erfasst du ein 3-jähriges Kind?', 'How do you record a 3-year-old?', ['Als Kind (4–14)', 'Im Fälligkeitsbereich der Kinder als Infant (0–3)', 'Als Erwachsene:n'], ['As Kind (4–14)', 'Under Fälligkeitsbereich der Kinder as Infant (0–3)', 'As an adult'], 1, 'Babys und Kleinkinder von 0 bis 3 Jahren sind Infant, 4 bis 14 Jahre sind Kind.', 'Babies and toddlers aged 0 to 3 are Infant, 4 to 14 are Kind.'),
      q('Welcher Zimmerstatus ist für den Check-in nötig?', 'Which room status is required for check-in?', ['Sauber oder Inspiziert', 'Schmutzig', 'Außer Betrieb'], ['Sauber (clean) or Inspiziert (inspected)', 'Schmutzig (dirty)', 'Out of order'], 0, 'Laut SOP nur in ein sauberes oder inspiziertes Zimmer einchecken.', 'By the SOP only check in to a clean or inspected room.'),
      q('Markos Zimmer ist um 12:00 noch schmutzig. Was tust du?', 'Marko’s room is still dirty at 12:00. What do you do?', ['Einchecken und Housekeeping später informieren', 'Gast und Zimmer zur Warteschlange hinzufügen und Gepäckaufbewahrung anbieten', 'Irgendein freies Zimmer vergeben'], ['Check him in and tell housekeeping later', 'Add guest and room to the queue and offer luggage storage', 'Assign any free room'], 1, 'Warteschlange: Er bekommt das erste fertige Zimmer, und du kümmerst dich um ihn, während er wartet.', 'Queue the guest so he gets the first finished room, and look after him while he waits.'),
      q('Ein Zimmerwechsel ist blockiert. Warum?', 'A room change is blocked. Why?', ['„Do Not Move“ ist aktiv', 'Der Gast hat Late Check-out', 'Das Zimmer ist sauber'], ['“Do Not Move” is active', 'The guest has a late check-out', 'The room is clean'], 0, 'Do Not Move ausschalten, dann das Zimmer zuweisen.', 'Switch off Do Not Move, then assign the room.'),
      tf('Du darfst den Browser aktualisieren, während eine Zahlung läuft.', 'You may refresh the browser while a payment is processing.', false, 'Nie aktualisieren. Zahlungen können bis zu 180 Sekunden dauern.', 'Never refresh. Payments can take up to 180 seconds.'),
      q('Eine Kartenanzahlung gehört zu einer No-Show-Reservierung. Wie wird sie erstattet?', 'A card deposit belongs to a no-show reservation. How is it refunded?', ['Auf die Karte zurück', 'Folio-Korrektur', 'Per Überweisung'], ['Refund to the card', 'Folio correction', 'Bank transfer'], 2, 'Bei stornierten oder No-Show-Reservierungen wird die Anzahlung per Überweisung erstattet.', 'For cancelled or no-show reservations the deposit is refunded by bank transfer.'),
      q('Was passiert beim Tagesabschluss mit nicht eingecheckten Gästen?', 'What happens to guests not checked in at the end of day?', ['Sie werden No-Shows', 'Sie werden gelöscht', 'Sie werden eingecheckt'], ['They become no-shows', 'They are deleted', 'They are checked in'], 0, 'Sie werden zu No-Shows.', 'They become no-shows.'),
      q('Ein POS-Konto steht vor dem Tagesabschluss nicht auf 0.', 'A POS account does not balance to 0 before the end of day.', ['Auf 0 anpassen', 'Zuerst ein Support-Ticket anlegen und nichts anpassen', 'Ignorieren'], ['Adjust it to 0', 'Create a support ticket first and adjust nothing', 'Ignore it'], 1, 'Eine Differenz muss untersucht werden. Vor jeder Aktion ein Ticket anlegen.', 'A difference must be investigated. Create a ticket before any action.'),
      q('Was zeigt das Geschäftsdatum?', 'What does the business date show?', ['Immer das heutige Kalenderdatum', 'Das Betriebsdatum, das erst nach dem Tagesabschluss weiterspringt', 'Das Anreisedatum des Gastes'], ['Always today’s calendar date', 'The operating date, which moves on only after the end of day', 'The guest’s arrival date'], 1, 'Das Geschäftsdatum ändert sich erst, wenn der Tagesabschluss gelaufen ist.', 'The business date changes only when the end of day has run.'),
      q('Wo meldest du dich an der Kasse an?', 'Where do you log on to the cashier?', ['Kassenwesen → Kassiererstatus-Dashboard → Offen', 'Reservierungs-Dashboard', 'Berichte'], ['Kassenwesen → Kassiererstatus-Dashboard → Offen', 'Reservations Dashboard', 'Reports'], 0, 'Die Kasse im Kassiererstatus-Dashboard öffnen. Beim ersten Buchen fragt die Kassierer-Authentifizierung nach Nummer, Geheimnis und Arbeitsstation.', 'Open the cashier in the Kassiererstatus-Dashboard. The first time you post, the cashier login asks for number, secret and workstation.'),
      tf('In einer vollen Schicht darfst du dein Kassierer-Geheimnis mit einer Kollegin teilen.', 'On a busy shift you may share your cashier secret with a colleague.', false, 'Das Kassierer-Geheimnis ist persönlich. Nie weitergeben.', 'The cashier secret is personal. Never share it.'),
      q('Was ist KEINE Profil-Präferenz?', 'Which is not a profile preference?', ['Allergie gegen Federn', 'Zimmer mit Verbindungstür', 'Nussallergie'], ['Allergy to feathers', 'Room with a connecting door', 'Nut allergy'], 1, 'Eine Verbindungstür ist keine Präferenz, weil nicht jedes Hotel solche Zimmer hat.', 'A connecting door is not a preference because not every hotel has such rooms.'),
      q('Welcher Weg wird zum Anlegen einer Reservierung empfohlen?', 'What is the recommended way to create a reservation?', ['Verfügbarkeitsabfrage', 'Walk-in', 'Eine alte Buchung kopieren'], ['Availability query', 'Walk-in', 'Copy an old booking'], 0, 'Die Verfügbarkeitsabfrage zeigt zuerst die Bedürfnisse des Gastes und die Preise.', 'The availability query shows the guest’s needs and prices first.'),
      q('Ein Gast im Haus möchte das Zimmer wechseln. Was prüfst du zuerst?', 'A guest in the house asks to move rooms. What do you check first?', ['Ob „Do Not Move“ aktiv ist', 'Die Rechnungsadresse', 'Den Frühstückstarif'], ['Whether “Do Not Move” is active', 'The invoice address', 'The breakfast rate'], 0, 'Do Not Move vor dem Zuweisen ausschalten.', 'Switch Do Not Move off before you assign a new room.'),
      tf('Eine Anzahlungserstattung vor dem Check-in kann teilweise erfolgen.', 'A deposit refund before check-in can be partial.', false, 'Erstattungen sind immer der volle Betrag.', 'Refunds are always the full amount.'),
      q('Die Adresse auf einer ausgestellten Anzahlungsrechnung ist falsch. Was nutzt du?', 'The address on an issued deposit invoice is wrong. What do you use?', ['Rechnung löschen', 'Rechnungsempfänger ändern, mit Grund', 'Das PDF bearbeiten'], ['Delete the invoice', 'Change Invoice Recipient, with a reason', 'Edit the PDF'], 1, 'Rechnungsempfänger ändern braucht einen Grund und erzeugt eine korrigierte Rechnung und eine Gutschrift.', 'Change Invoice Recipient needs a reason and creates a corrected invoice and a credit note.'),
      q('Wann werden POS-Konten ausgecheckt?', 'When are POS accounts checked out?', ['Kurz vor dem Tagesabschluss', 'Nach dem Tagesabschluss', 'Nie'], ['Just before the end of day', 'After the end of day', 'Never'], 0, 'Kurz vor dem Tagesabschluss auschecken und neue Konten erstellen.', 'Check them out just before the end of day and create new accounts.'),
      q('Eine Sleep-Diskrepanz erscheint. Was änderst du?', 'A sleep discrepancy appears. What do you change?', ['Housekeeping-Status von belegt auf frei', 'Den Namen des Gastes', 'Die Rate'], ['Housekeeping status from occupied to vacant', 'The guest’s name', 'The rate'], 0, 'Sleep-Diskrepanz: Status von belegt auf frei ändern.', 'Sleep discrepancy: change the status from occupied to vacant.'),
      q('In welchen M&E-Status werden Räume nicht von der Verfügbarkeit abgezogen?', 'In which M&E statuses are rooms not deducted from availability?', ['Anfrage, Option, Vorläufig', 'Definitiv', 'Storniert'], ['Inquiry, option, tentative', 'Definite', 'Cancelled'], 0, 'Diese Status blockieren nichts, der Raum kann also noch verkauft werden.', 'Those statuses block nothing, so the room can still be sold.'),
      q('Du bekommst eine Konferenzanfrage. Warum ein Entscheidungsdatum eintragen?', 'You receive a conference inquiry. Why enter a decision date?', ['Diese Status blockieren keinen Raum und der Kunde braucht eine Frist', 'Es wird auf die Rechnung gedruckt', 'Das Gesetz verlangt es'], ['Those statuses block no room and the customer needs a deadline', 'It prints on the invoice', 'The law requires it'], 0, 'Ohne Frist kann eine Anfrage deine Planung aufhalten, ohne den Raum zu blockieren.', 'Without a deadline an inquiry can hold up your planning without blocking the room.'),
      q('Eine Schulgruppe nutzt den CHD-Status. Was ignorieren die Berichte?', 'A school group uses the CHD status. What do reports ignore?', ['Die Erwachsenenzahl', 'Die Kinderzahl', 'Die Zimmernummer'], ['The adult count', 'The child count', 'The room number'], 0, 'Mit CHD zählt nur die Kinderzahl. Der Erwachsene ist ein Dummy.', 'With CHD only the child count counts. The adult is a dummy.'),
      q('Ein 3-jähriges Kind kommt zu einer Online-Buchung dazu. Wie erfasst du es?', 'A 3-year-old joins an online booking. How do you record it?', ['Kinder + → Fälligkeitsbereich der Kinder → Infant', 'Als Erwachsene:n', 'Gar nicht'], ['Children + → Fälligkeitsbereich der Kinder → Infant', 'As an adult', 'Not at all'], 0, 'In Details zum Aufenthalt über Kinder + den Fälligkeitsbereich als Infant (0–3) erfassen, Belegung und neuen Preis prüfen.', 'In Details zum Aufenthalt use Children + and record the age range as Infant (0–3), then check occupancy and the new price.'),
      q('Der Tagesabschluss bricht mit einem Fehler ab. Was tust du?', 'The end of day stops with an error. What do you do?', ['Start klicken, bis es läuft', 'Den genauen Fehler festhalten und den Support kontaktieren', 'Das Geschäftsdatum von Hand ändern'], ['Click Start again until it runs', 'Capture the exact error and contact support', 'Change the business date by hand'], 1, 'Nie Start wiederholen oder das Datum von Hand ändern. Fehler festhalten und Support anrufen.', 'Never repeat Start or change the date by hand. Capture the error and call support.'),
      tf('Du darfst einen Gast als No-Show markieren, nur um die Anreiseliste zu leeren.', 'You may mark a guest as no-show just to clear the arrivals list.', false, 'Erst Reservierung, Garantie und Nachrichten prüfen. No-Show nie als Abkürzung nutzen.', 'Check the reservation, guarantee and messages first. Never use no-show as a shortcut.'),
      q('Wann wird ein Freiplatz gebucht?', 'When is a free place (Freiplatz) booked?', ['Im Angebot', 'Am Anreisetag', 'Beim Check-out'], ['In the offer', 'On the arrival day', 'At check-out'], 1, 'Der Freiplatz wird nur am Anreisetag gewährt und gebucht, nie im Angebot.', 'The free place is granted and booked on the arrival day only, never in the offer.'),
      q('Was trägst du bei einem Schülerzimmer mit Kids-only-Tarif ein?', 'What do you enter for a student room with the Kids only rate plan?', ['0 Erwachsene und die Kinder', '1 Dummy-Erwachsenen und die echte Kinderzahl', 'Nur Erwachsene'], ['0 adults and the children', '1 dummy adult and the real number of children', 'Only adults'], 1, 'Daylight kann noch keine 0 Erwachsenen speichern, also braucht jedes Schülerzimmer 1 Dummy-Erwachsenen. Kids only hat keinen Erwachsenenpreis.', 'Daylight cannot hold 0 adults yet, so every student room needs 1 dummy adult. Kids only has no adult price.'),
      q('Freiplatz: Das Paket kostet 52,30 € mit Frühstück und Abendessen. Wie hoch ist der Übernachtungsanteil?', 'Free place: the package costs €52.30 with breakfast and dinner. What is the accommodation share?', ['28,80 €', '42,80 €', '23,50 €'], ['€28.80', '€42.80', '€23.50'], 0, '52,30 minus 9,50 minus 14,00 ist 28,80. Als Minusbetrag buchen und die Verpflegung (23,50) getrennt buchen.', '52.30 minus 9.50 minus 14.00 is 28.80. Book it as a negative amount and book the meals (23.50) separately.'),
      tf('Du darfst die xySchüler-Dummy-Profile beim Zuweisen der Schülerzimmer ändern.', 'You may change the xySchüler dummy profiles when you assign student rooms.', false, 'Diese Profile müssen unverändert bleiben, damit Schülerzimmer richtig gemeldet werden.', 'These profiles must stay unchanged so student rooms are reported correctly.'),
    ] },
  };
}

/* ---------- Shiji A–Z quick reference (from the training page wiki) ---------- */
const AZ = [
  ['1 · Zurechtfinden', '1 · Finding your way', [
    ['Navigation und Shortcuts', 'Navigation and shortcuts', 'Mit Strg + / suchst du Dashboards und Shortcuts. G dann F öffnet das Empfangs-Dashboard. Die Glocke zeigt Benachrichtigungen und Aufgaben.', 'Search dashboards and shortcuts with Ctrl + /. G then F opens the Reception Dashboard. The bell shows notifications and tasks.'],
    ['Geschäftsdatum', 'Business date', 'Das Geschäftsdatum wechselt erst nach dem Tagesabschluss, nicht um Mitternacht. Prüfe es zu Schichtbeginn.', 'The business date moves on only after the end of day, not at midnight. Check it at the start of your shift.'],
    ['Kassa öffnen (Kassierer)', 'Open the cashier', 'Kassenwesen → Kassiererstatus-Dashboard → Offen. Beim ersten Buchen: Kassierernummer, Kassierergeheimnis und Arbeitsstation → Bestätigen. Das Geheimnis nie weitergeben.', 'Kassenwesen → Kassiererstatus-Dashboard → Offen. The first time you post: cashier number, cashier secret and workstation → Bestätigen. Never share the secret.'],
    ['Dashboards im Überblick', 'Dashboards overview', 'Empfangs-, Status-, Anfragen-, Reservierungs-, Kassenwesen- und Tagesabschluss-Dashboard. Die vier Kacheln im Empfangs-Dashboard: Ankünfte, In-House, Abreisen, Housekeeping.', 'Reception, status, inquiries, reservations, cashiering and end-of-day dashboards. The four tiles on the Empfangs-Dashboard: Ankünfte, In-House, Abreisen, Housekeeping.'],
  ]],
  ['2 · Profile und Reservierungen', '2 · Profiles and reservations', [
    ['Profil suchen und anlegen', 'Search and create a profile', 'Erst mit zwei Angaben suchen, dann neu anlegen. Pflichtfelder haben ein Sternchen. Der Match-Hinweis zeigt mögliche Dubletten.', 'Search with two details first, then create. Mandatory fields have an asterisk. The match hint shows possible duplicates.'],
    ['Profile zusammenführen', 'Merge profiles', 'Duplikate der Dienstleitung melden. Zusammengeführt wird unter Profile → Profil Duplikate: genau zwei Profile markieren, Vergleichen und Zusammenführen. Das Zusammenführen ist endgültig.', 'Report duplicates to the duty manager. They are merged in Profile → Profil Duplikate: tick exactly two profiles, Compare and Merge. A merge is final.'],
    ['Präferenzen und Beziehungen', 'Preferences and relationships', 'Präferenzen nur für Wünsche bei jedem Aufenthalt (z. B. Allergie), global oder nur hier. Zimmer mit Verbindungstür ist keine Präferenz. Zwischen zwei Profilen ist nur eine Beziehung möglich.', 'Preferences only for needs at every stay (e.g. allergy), global or only here. A connecting-door room is not a preference. Only one relationship is possible between two profiles.'],
    ['Reservierung anlegen', 'Create a reservation', 'Reservierungen → Verfügbarkeitsanfrage (Preise) oder Reservierung erstellen (N dann R): erst suchen, dann Gast-Details, Aufenthalt, Zimmer, Tarifplan und die vier Definitionen (Garantietyp, Marktsegment, Kanal, Quelle). Bestätigung über ⋮ → Bestätigungsschreiben.', 'Reservierungen → Verfügbarkeitsanfrage (prices) or Reservierung erstellen (N then R): search first, then guest details, stay, room, rate plan and the four Definitionen (guarantee type, market segment, channel, source). Confirmation via ⋮ → Bestätigungsschreiben.'],
    ['Stornieren und wiederherstellen', 'Cancel and restore', '⋮ → Reservierung stornieren (Strg + Rücktaste), Grund und wer storniert hat notieren, Stornogebühr laut Richtlinie buchen, Stornonummer in eine Notiz. Wiederherstellen setzt den Status auf Anreise zurück.', '⋮ → Reservierung stornieren (Ctrl + Backspace), note the reason and who asked, post the cancellation fee per the policy, write the cancellation number in a note. Restore sets the status back to Arrival.'],
    ['Abrechnungsanweisung (Routing)', 'Billing instruction (routing)', 'Leitet Leistungen auf ein anderes Folio-Fenster oder Konto, z. B. Firma zahlt Zimmer, Gast zahlt Extras. Löschen braucht einen Grund.', 'Sends charges to another folio window or account, e.g. company pays room, guest pays extras. Deleting needs a reason.'],
    ['Frühstück und Zusatzleistungen', 'Breakfast and add-ons', 'Frühstück, Hund, Late Check-out u. a. als Kaufelement buchen. Beim Frühstück zuerst prüfen, ob der Tarif es schon enthält.', 'Book breakfast, dog, late check-out etc. as a purchase element. For breakfast check first that the rate does not already include it.'],
    ['Warteliste', 'Waitlist', 'In den Shiji-Unterlagen nicht beschrieben – Vorgehen siehe Wiki *Reservierungen* (Abschnitt Warteliste). [Ergänzen: Vorgehen im Haus]', 'Not described in the Shiji documents – see wiki *Reservations* (waitlist section). [Add: house procedure]'],
  ]],
  ['3 · Check-in und Zimmer', '3 · Check-in and rooms', [
    ['Check-in', 'Check-in', 'Empfangs-Dashboard, Ankünfte, Einchecken (I), Fenster von oben nach unten prüfen, Zimmer muss Sauber oder Inspiziert sein, Einchecken, Schlüssel erstellen (K).', 'Empfangs-Dashboard, Ankünfte, Einchecken (I), work through the screen top to bottom, room must be Sauber or Inspiziert, Einchecken, Schlüssel erstellen (K).'],
    ['Check-in rückgängig machen', 'Undo a check-in', 'In-House-Zeile ⋮ → Check-In der Reservierung rückgängig machen. Die Reservierung steht wieder unter Ankünfte. Die Dienstleitung informieren.', 'In-House row ⋮ → Check-In der Reservierung rückgängig machen. The reservation is back under Ankünfte. Tell the duty manager.'],
    ['Walk-in', 'Walk-in', 'Empfang → Walk In: gleiches Formular wie eine Reservierung, Anreise heute, Zimmer gleich zuweisen, vor dem Schlüssel Zahlungsart oder Anzahlung sichern, dann einchecken.', 'Empfang → Walk In: same form as a reservation, arrival today, assign the room now, secure a payment method or deposit before the key, then check in.'],
    ['Warteschlange', 'Queue', 'Zimmer nicht fertig: Gast und Zimmer zur Warteschlange hinzufügen, damit der Gast das erste fertige Zimmer bekommt. Nicht dasselbe wie eine Warteliste.', 'Room not ready: add guest and room to the queue so the guest gets the first finished room. Not the same as a waitlist.'],
    ['Zimmer zuweisen', 'Assign rooms', 'Einzeln, mehrfach oder mit Raum zuweisen. Gelbes Ausrufezeichen = Konflikt. Rangfolge: Gruppen, VIP, Einzelreservierungen.', 'Individually, in bulk or with Assign room. Yellow exclamation mark = conflict. Ranking: groups, VIP, individual reservations.'],
    ['Zimmerwechsel', 'Room change', 'In-House-Zeile ⋮ → Zimmerwechsel. Do Not Move vorher ausschalten. Danach neuen Schlüssel erstellen, alte Karten einsammeln und Housekeeping sagen, dass das alte Zimmer schmutzig ist.', 'In-House row ⋮ → Zimmerwechsel. Switch off Do Not Move first. Then make a new key, collect the old cards and tell housekeeping the old room is dirty.'],
    ['Zimmerplaner und außer Betrieb', 'Room planner and out of order', '7 bis 28 Tage. Zimmer außer Betrieb mit Datum und Grund setzen, vorher Prüfen aktivieren.', '7 to 28 days. Set a room out of order with dates and reason, switch on Check first.'],
    ['Housekeeping-Status', 'Housekeeping status', 'CL sauber, DI schmutzig, IN inspiziert, PU Pickup; HK-Status VA frei / OC belegt. Einchecken nur in Sauber oder Inspiziert. Status nur ändern, wenn Housekeeping es bestätigt. Diskrepanzen vor dem Tagesabschluss beheben.', 'CL clean, DI dirty, IN inspected, PU pickup; HK status VA vacant / OC occupied. Check in only to clean or inspected. Change the status only when housekeeping confirms. Fix discrepancies before end of day.'],
  ]],
  ['4 · Check-out und Zahlungen', '4 · Check-out and payments', [
    ['Check-out', 'Check-out', 'Empfangs-Dashboard, Abreisen, Kassen-Symbol, späte Leistungen mit Wird verbucht, jedes Folio-Fenster prüfen, Zahlung / Begleichung bis Gesamtsaldo mit Steuern 0,00 EUR, Rechnung drucken oder mailen, Auschecken.', 'Empfangs-Dashboard, Abreisen, till icon, post late charges with Wird verbucht, check every folio window, Zahlung / Begleichung until Gesamtsaldo mit Steuern is 0.00 EUR, print or email the invoice, Auschecken.'],
    ['Offenes Konto', 'Open account', 'Mit offenem Konto auschecken (Pfeil neben Auschecken) nur mit Freigabe, z. B. Firmenabrechnung über Debitoren; das Konto bleibt OP. „Zahlung / Begleichung“ = Gast zahlt jetzt, „Wird verbucht“ = Leistung buchen.', 'Mit offenem Konto auschecken (arrow next to Auschecken) only with approval, e.g. company billing via accounts receivable; the account stays OP. “Zahlung / Begleichung” = guest pays now, “Wird verbucht” = post a charge.'],
    ['Anzahlung', 'Deposit', 'Vor dem Check-in in Folio 1 Deposit, im Haus Payment. Mit MwSt-Ausweis: Internal Revenue – Deposit 10 %. Rechnung mit Signatur.', 'Before check-in use Deposit in folio 1, in house use Payment. With VAT shown: Internal Revenue – Deposit 10%. Invoice with signature.'],
    ['Rückerstattung', 'Refund', 'Immer der volle Betrag, Grund Pflicht. Online per Karte automatisch zurück, sonst manuell. Bei Storno oder No-Show per Überweisung.', 'Always the full amount, reason mandatory. Online card goes back automatically, otherwise manually. For cancelled or no-show by bank transfer.'],
    ['Lost Postings', 'Lost postings', 'Eine Zahlung dauert bis 180 Sekunden: nicht aktualisieren, kein zweiter Tab, Kassa nicht schließen. Am Schichtende das Konto prüfen und übertragen.', 'A payment takes up to 180 seconds: do not refresh, no second tab, do not close the cashier. At shift end check the account and transfer.'],
    ['Fundsachen', 'Lost property', 'Als Aufgabe mit Vorlage, Ort und Status erfassen. Standard-Aufbewahrung 3 Monate.', 'Record as a task with template, location and status. Default holding time 3 months.'],
  ]],
  ['5 · Nacht und Tagesabschluss', '5 · Night and end of day', [
    ['No-Show', 'No-show', 'Gebühr vor dem Tagesabschluss buchen. Am Folgetag wiederherstellbar. Nie nur benutzen, um die Anreiseliste zu leeren.', 'Post the fee before end of day. Restorable the next day. Never use it just to clear the arrivals list.'],
    ['Tagesabschluss (End of Day)', 'End of day (night audit)', 'POS-Konten auf 0 und kurz vorher auschecken, Tagesabschluss-Dashboard: Bereitschaft prüfen, Probleme lösen, Erneut prüfen, Tagesabschluss starten. Probleme (rot) blockieren, Warnungen nicht.', 'POS accounts at 0 and checked out just before, Tagesabschluss-Dashboard: Bereitschaft prüfen (check readiness), solve problems, Erneut prüfen (check again), Tagesabschluss starten (start). Problems (red) block, warnings do not.'],
    ['Diskrepanzen', 'Discrepancies', 'Sleep: belegt auf frei. Skip: frei auf belegt. Belegung: orange Box neben Gäste entfernen.', 'Sleep: occupied to vacant. Skip: vacant to occupied. Occupancy: remove the orange box next to Guests.'],
    ['Fiskalsignatur', 'Fiscal signature', 'Österreich: GlobalTrust, Deutschland: TSE. Fehlt sie: Retry, sonst Screenshot an den Support.', 'Austria: GlobalTrust, Germany: TSE. If missing: Retry, otherwise send a screenshot to support.'],
    ['Berichte', 'Reports', 'Datum und Filter prüfen. Anreise detailliert, In-House detailliert, Reservierungsbericht SYS_RES_031, Aufgabenbericht.', 'Check date and filters. Arrival detailed, in-house detailed, reservations report SYS_RES_031, task report.'],
    ['Nachtdienst und Frühdienst', 'Night and early shift', 'Runden etwa 02:00 und 05:00, Tagesabschluss nicht vor 04:35 (Hausregel prüfen), Übergabe 06:45 bis 07:00. Früh: Kassastand 300 €, VCC, Tasks, 11:00 Nullkonten auschecken.', 'Rounds at about 02:00 and 05:00, end of day not before 04:35 (confirm house rule), handover 06:45 to 07:00. Early: float €300, VCC, tasks, 11:00 check out zero accounts.'],
    ['Support und Ausfall', 'Support and outage', 'Ticket mit: was getan, erwartet, passiert, Zimmer, Uhrzeit, Screenshot. Ausfall: Papierformulare, Sicherungsliste, später nacherfassen.', 'Ticket with: what you did, expected, happened, room, time, screenshot. Outage: paper forms, backup list, re-enter later.'],
  ]],
  ['6 · Gruppen, Events und Kinder', '6 · Groups, events and children', [
    ['Kinder und Kleinkinder', 'Children and infants', 'Infant 0–3 Jahre, Kind 4–14 Jahre (Fälligkeitsbereich der Kinder), ab 15 Erwachsene:r. Babybett: ACCBBDI + Präferenz Baby cot + Aufgabe CRIB.', 'Infant 0–3 years, Kind 4–14 years (Fälligkeitsbereich der Kinder), 15 and over adult. Baby cot: ACCBBDI + preference Baby cot + task CRIB.'],
    ['Meetings und Events', 'Meetings and events', 'Profil nötig. Anfrage, Option und Vorläufig blockieren keine Räume: Nachverfolgungs- und Entscheidungsdatum setzen. BEO über Korrespondenz erzeugen.', 'Profile required. Inquiry, option and tentative block no rooms: set follow-up and decision dates. Generate the BEO through correspondence.'],
    ['Schulgruppen (Kids Only)', 'School groups (Kids Only)', 'Gruppenblock, Schultarif, Zimmer-Grid. Schülerzimmer: Kids Only, 1 Dummy-Erwachsener, Kids-only-Tarif, Abrechnung auf den Paymaster. Mit CHD-Status ignorieren Berichte die Erwachsenenzahl.', 'Group block, school rate plan, room grid. Student rooms: Kids Only, 1 dummy adult, Kids only rate plan, billed to the paymaster. With CHD status reports ignore the adult count.'],
    ['Freiplatz', 'Free place', 'Nur am Anreisetag buchen, Übernachtung und Verpflegung getrennt als Minusbetrag. Codes 100-111, 100-112, 200-119, 200-120. Rechner: Wiki *Freiplatz aufbuchen*.', 'Book on arrival day only, accommodation and meals separately as a negative amount. Codes 100-111, 100-112, 200-119, 200-120. Calculator: wiki *Posting a free place*.'],
    ['VIP, Babybett, Busparkplatz', 'VIP, baby cot, bus parking', 'VIP: im Profil unter Profildetails → VIP, Wünsche als PRFN- oder RESN-Notiz, Anlass mit Besonderen Anlass hinzufügen, ggf. Aufgabe (z. B. BDAY). Babybett: HSK-Notiz, Präferenz, Aufgabe am Anreisemorgen. Busparkplatz: Conference Diary prüfen, neue Buchung, 90 € pro Tag.', 'VIP: in the profile under Profildetails → VIP, wishes as a PRFN or RESN note, occasion with Besonderen Anlass hinzufügen, optional task (e.g. BDAY). Baby cot: HSK note, preference, task on arrival morning. Bus parking: check the Conference diary, new reservation, €90 per day.'],
    ['VCC (virtuelle Kreditkarten)', 'VCC (virtual credit cards)', 'VCC für Abreisen von morgen abbuchen (EVO Payments). Offene VCC am Morgen erledigen.', 'Charge VCCs for tomorrow’s departures (EVO Payments). Complete open VCCs in the morning.'],
  ]],
];

function wiki() {
  const az = lang => AZ.map(([gDe, gEn, items]) => `## ${lang === 'de' ? gDe : gEn}\n\n` + items.map(([tDe, tEn, bDe, bEn]) => `**${lang === 'de' ? tDe : tEn}** – ${lang === 'de' ? bDe : bEn}`).join('\n\n')).join('\n\n');
  return [
    { key: 'az', order: 3, category: 'Shiji / Daylight PMS', requireRead: false,
      title: T('Shiji von A bis Z (Kurzreferenz)', 'Shiji from A to Z (quick reference)'),
      body: T(`# Shiji von A bis Z\n\nAlle Shiji-Themen kurz an einem Ort. Ausführlich in den jeweiligen Wiki-Seiten und im Kurs *Shiji Grundlagen – 6 Module*. Tipp: Mit der Suche im Wiki findest du Begriffe auf Deutsch und Englisch.\n\n${az('de')}`,
        `# Shiji from A to Z\n\nEvery Shiji topic in short, in one place. Details in the individual wiki pages and the course *Shiji basics – 6 modules*. Tip: the wiki search finds terms in German and English.\n\n${az('en')}`) },
    { key: 'night-rules', order: 11, category: 'Tagesabschluss', requireRead: true,
      title: T('Nachtdienst: Ablauf, Hausregeln & Eskalation', 'Night shift: routine, house rules & escalation'),
      body: T(`# Nachtdienst: Ablauf, Hausregeln & Eskalation

## Zeitplan (Hausregeln – mit deinem Haus bestätigen)
| Zeit | Was |
|---|---|
| 22:30 – 22:55 | Schichtbeginn: Übergabe, Anmeldung, Kassenstand, Tagesberichte |
| ca. 02:00 | zweite Sicherheitsrunde |
| vor 04:35 | Kassa abstimmen, Cash Drop, Kartenterminal-Abschluss vorbereiten |
| **nicht vor 04:35** | Tagesabschluss und Kartenterminal-Abschluss |
| ca. 05:00 | dritte Sicherheitsrunde |
| bis 06:30 | VIP-Aufmerksamkeiten für Anreisen des Tages vorbereiten |
| 06:45 – 07:00 | persönliche Übergabe an den Frühdienst |

Die vollständige Liste steht in der Checkliste **Nachtdienst & Nachtaudit**.

## Eskalationsregeln
- **Sicherheit zuerst:** Bei Feuer, medizinischem Notfall oder Gewalt zuerst den Notfallplan befolgen, dann die Checkliste.
- **Kassen- oder Kartendifferenz:** anhalten, Belege aufbewahren, nachzählen, dokumentieren, Duty Manager informieren.
- **Nachtaudit schlägt fehl oder das Datum springt nicht weiter:** nicht wiederholt Start klicken und das Datum nicht von Hand ändern. Fehler festhalten und den Support kontaktieren.
- **Unsicher bei No-Show, Rückerstattung, VCC-Belastung oder Ratenänderung:** nicht raten – Freigabe einholen.
- Hausregeln in dieser Checkliste (z. B. 04:35) sind hausspezifisch. Mit der Führungskraft bestätigen.

## No-Show richtig behandeln
Jeden möglichen No-Show gegen **Garantie, Anzahlung und Nachrichten** prüfen und wo nötig Freigabe einholen. Nie einen No-Show setzen, nur um die Anreiseliste zu leeren. Anreisen nach Mitternacht: Verfügbarkeit prüfen, registrieren, das richtige Aufenthaltsdatum zuordnen.

## Übergabe
Für jeden offenen Punkt: **wer, was, was wurde getan, nächster Schritt, verantwortlich, Frist**. Checkliste unterschreiben, Audit-Zeit und Geschäftsdatum festhalten.

## Pause und Datenschutz
Vertretung für die Pause organisieren. Rezeption, Schlüssel und Bargeld nie unbeaufsichtigt lassen. Arbeitsplatz sperren, keine Kartennummern oder Prüfziffern notieren.`,
`# Night shift: routine, house rules & escalation

## Timetable (house rules – confirm with your hotel)
| Time | What |
|---|---|
| 22:30 – 22:55 | Start: handover, log in, cash float, daily reports |
| about 02:00 | second security round |
| before 04:35 | reconcile cashier, cash drop, prepare card terminal close |
| **not before 04:35** | end of day and card terminal batch close |
| about 05:00 | third security round |
| by 06:30 | prepare VIP treatments for the day's arrivals |
| 06:45 – 07:00 | face-to-face handover to the early shift |

The full list is in the checklist **Night shift & night audit**.

## Escalation rules
- **Safety first:** for fire, medical emergency or violence follow the emergency plan before the checklist.
- **Cash or card difference:** stop, keep receipts, recount, document, tell the duty manager.
- **Night audit fails or the date does not advance:** do not click Start repeatedly or change the date by hand. Capture the error and contact support.
- **Unsure about a no-show, refund, VCC charge or rate change:** do not guess – get approval.
- House rules in this checklist (for example 04:35) are property-specific. Confirm them with your manager.

## Handling no-shows correctly
Check every possible no-show against **guarantee, deposit and messages** and get approval where required. Never mark a no-show just to clear the arrivals list. Arrivals after midnight: check availability, register, attach the correct stay date.

## Handover
For each open item: **who, what, action taken, next action, owner, deadline**. Sign off the checklist, record the audit time and business date.

## Break and data protection
Arrange cover for your break. Never leave the front desk, keys or cash unsecured. Lock the workstation, never write down card numbers or security codes.`) },
  ];
}

/* ---------- night shift checklist (detailed version from the training page) ---------- */
const i = (de, en, required = false) => ({ text: T(de, en), required });
const sec = (de, en, items) => ({ title: T(de, en), items });
function checklists() {
  return [{ key: 'night', department: 'Nachtaudit', shift: 'Nachtdienst',
    title: T('Nachtdienst & Nachtaudit', 'Night shift & night audit'),
    description: T('Ablauf von 22:30 bis 07:00. Hausregeln (z. B. 04:35) mit deinem Haus bestätigen. Eskalationsregeln im Wiki „Nachtdienst: Ablauf, Hausregeln & Eskalation“.', 'Routine from 22:30 to 07:00. Confirm house rules (e.g. 04:35) with your hotel. Escalation rules in the wiki "Night shift: routine, house rules & escalation".'),
    sections: [
      sec('1. Schichtbeginn (22:30 bis 22:55)', '1. Start (22:30 to 22:55)', [
        i('Übergabebuch lesen und mit der Kollegin bzw. dem Kollegen sprechen', 'Read the handover log and talk to the outgoing colleague', true),
        i('Mit eigenem Benutzer anmelden. Haus, Geschäftsdatum und Kasse prüfen', 'Log in with your own user. Check property, business date and cashier', true),
        i('E-Mails und Nachrichten der Buchungskanäle prüfen', 'Check emails and booking channel messages'),
        i('Kassenstand zählen und mit dem Anfangsbestand vergleichen', 'Count the cash float and compare it with the opening float', true),
        i('Drucker, Formulare und Prospekte prüfen. Rezeption aufräumen', 'Check printers, forms and brochures. Tidy reception'),
        i('Tagesberichte öffnen: Anreisen, Abreisen, im Haus, Frühstücksliste, Gruppen, VIPs', 'Open the daily reports: arrivals, departures, in house, breakfast list, groups, VIPs'),
        i('Veranstaltungskalender und Gruppen-Checkliste prüfen', 'Check the events diary and the group checklist'),
      ]),
      sec('2. Vor dem Audit', '2. Before the audit', [
        i('Heutige Anreisen und erwartete Spätanreisen prüfen', 'Review tonight’s arrivals and expected late arrivals'),
        i('Nicht eingecheckte Anreisen klären. No-Show nie als Abkürzung', 'Resolve due-in guests who are not checked in. Never use no-show as a shortcut', true),
        i('Abreisen prüfen: offene Salden, Verlängerungen, Zimmerwechsel', 'Review departures: open balances, extensions, room moves'),
        i('Konten im Haus und Routing prüfen', 'Review in-house accounts and routing'),
        i('Reservierungskontrolle für die nächsten 3 Tage', 'Reservation control for the next 3 days'),
        i('Frühstücksliste für morgen prüfen', 'Check tomorrow’s breakfast list'),
        i('Jeden möglichen No-Show gegen Garantie, Anzahlung und Nachrichten prüfen; wo nötig Freigabe einholen', 'Check each possible no-show against guarantee, deposit and messages. Get approval where required', true),
        i('Walk-ins und Anreisen nach Mitternacht: Verfügbarkeit, Registrierung, richtiges Aufenthaltsdatum', 'Walk-ins and arrivals after midnight: check availability, register, attach the correct stay date'),
      ]),
      sec('3. Sicherheitsrunden', '3. Security rounds', [
        i('Runde 1: ganzes Gebäude, von oben bis Erdgeschoss und außen', 'Round 1: full building, upper floors to ground floor and outside', true),
        i('Zweite Runde etwa um 02:00', 'Second round at about 02:00', true),
        i('Dritte Runde etwa um 05:00', 'Third round at about 05:00', true),
        i('Tagungsbereiche, Eingang und Außentüren prüfen. Brandschutztüren nie aufkeilen', 'Check meeting areas, entrance and outside doors. Never wedge fire doors open', true),
      ]),
      sec('4. Back of House', '4. Back of house', [
        i('Küche, Bar und Restaurant nur im Rahmen der Berechtigung prüfen', 'Kitchen, bar and restaurant close-down checks only where you are authorised'),
        i('Abfall und Recycling. Backoffice aufgeräumt und gesichert', 'Waste and recycling. Keep the back office tidy and secured'),
      ]),
      sec('5. Kassa und Zahlungen (vor 04:35)', '5. Cashier and payments (before 04:35)', [
        i('Kassa mit Belegen und Terminalbelegen abstimmen', 'Reconcile the cashier against receipts and terminal records', true),
        i('Bargeld zählen und Cash Drop erfassen', 'Count cash and record the cash drop', true),
        i('Kasse erst schließen, wenn alle Buchungen erledigt sind', 'Close the cashier only after all postings are done'),
        i('Kartenterminal-Abschluss durchführen', 'Complete the card terminal batch close', true),
        i('VCC für morgige Abreisen vor dem Belasten prüfen', 'VCCs for tomorrow’s departures: verify before charging'),
        i('Rückerstattungen und manuelle Buchungen nur im eigenen Befugnisrahmen', 'Refunds and manual postings only within your authority'),
      ]),
      sec('6. Nachtaudit (nicht vor 04:35)', '6. Night audit (not before 04:35)', [
        i('Vorprüfung: Abreisen, Anreisen, No-Shows, Kassa und Zahlungen geklärt', 'Pre-check: departures, arrivals, no-shows, cashier and payments are resolved', true),
        i('POS, Zahlungsschnittstelle und Zimmerstatus-Ausnahmen prüfen', 'Check POS, payment interface and room-status exceptions'),
        i('End of Day nur mit Berechtigung starten, jeden Schritt befolgen', 'Start the End of Day only when authorised. Follow each step', true),
        i('Zimmer-, Steuer- und Paketbuchungen prüfen', 'Review room, tax and package postings'),
        i('Abstimmung und Audit-Trail prüfen', 'Check reconciliation and audit trail'),
        i('Abschluss und neues Geschäftsdatum bestätigen', 'Confirm completion and the new business date', true),
      ]),
      sec('7. Berichte und Vorbereitung für den Morgen', '7. Reports and morning preparation', [
        i('Nachtaudit-Berichtspaket und automatische Berichts-E-Mails prüfen', 'Check the night audit report pack and the automatic report emails'),
        i('Abteilungslisten senden – nur was jede Abteilung braucht', 'Send departmental lists. Only what each department needs'),
        i('Zimmerstatus-Diskrepanzen beheben', 'Fix room-status discrepancies'),
        i('VIP-Aufmerksamkeiten für Anreisen vorbereiten (bis 06:30)', 'Prepare VIP treatments for next-day arrivals (by 06:30)'),
        i('Kissen, Decken und Ausstattung prüfen', 'Check pillows, blankets and amenities'),
        i('Gruppenanreisen vorbereiten', 'Prepare group arrivals'),
        i('Weckrufe und frühe Abreisen prüfen', 'Check wake-up calls and early departures'),
        i('Lobby und Frühstück bereit', 'Lobby and breakfast readiness'),
      ]),
      sec('8. Übergabe (06:45 bis 07:00)', '8. Handover (06:45 to 07:00)', [
        i('Frühdienst persönlich informieren', 'Brief the early shift face to face', true),
        i('Jeder offene Punkt: wer, was, getan, nächster Schritt, verantwortlich, Frist', 'For each open item: who, what, action taken, next action, owner, deadline', true),
        i('Checkliste unterschreiben, Audit-Zeit und Geschäftsdatum notieren', 'Sign off the checklist. Record the audit time and business date', true),
      ]),
      sec('9. Pause und Datenschutz', '9. Break and data protection', [
        i('Vertretung für die Pause organisieren. Rezeption, Schlüssel und Bargeld nie ungesichert', 'Arrange cover for your break. Never leave front desk, keys or cash unsecured'),
        i('Arbeitsplatz sperren. Nie Kartennummern oder Prüfziffern notieren', 'Lock the workstation when unattended. Never write down card numbers or security codes'),
      ]),
    ] }];
}

/* ---------- practice screen tasks (fictional guests) ---------- */
const practice = [
  { id: 't1', title: T('Anna Berger einchecken', 'Check in Anna Berger'), brief: T('Anna Berger reist heute an. Checke sie ein und erstelle die Schlüsselkarte.', 'Anna Berger arrives today. Check her in and create her key card.'), hint: T('Reiter Anreisen, Anna wählen, Einchecken, dann Schlüssel erstellen.', 'Arrivals tab, select Anna, Check in, then Make key.') },
  { id: 't2', title: T('Ein Zimmer, das nicht fertig ist', 'Handle a room that is not ready'), brief: T('Marko Novak ist angereist, aber Zimmer 118 ist schmutzig. Sorge dafür, dass er das erste fertige Zimmer bekommt.', 'Marko Novak has arrived but room 118 is dirty. Make sure he gets the first finished room.'), hint: T('Nicht einchecken. Zur Warteschlange hinzufügen, dann Setzen.', 'Do not check him in. Use Add to queue, then Set.') },
  { id: 't3', title: T('Lena Weber in Zimmer 307 umziehen', 'Move Lena Weber to room 307'), brief: T('Lena (Zimmer 305) beschwert sich über Lärm. Zieh sie in Zimmer 307 um.', 'Lena (room 305) complains about noise. Move her to room 307.'), hint: T('Reiter Im Haus, Zimmerwechsel. Zuerst den Schalter „Do Not Move“ prüfen.', 'In house tab, Room change. Check the Do Not Move switch first.') },
  { id: 't4', title: T('Paul Horvat auschecken', 'Check out Paul Horvat'), brief: T('Paul reist heute ab. Rechne sein Folio mit Karte ab und schick die Rechnung per E-Mail.', 'Paul leaves today. Settle his folio by card and email the invoice.'), hint: T('Reiter Abreisen, Auschecken, Karte wählen, Rechnung per E-Mail anhaken, Begleichung und Auschecken.', 'Departures tab, Check out, choose Card, tick Email invoice, Settle and check out.') },
];

module.exports = { course, wiki, checklists, practice, SHIJI_UAT: 'https://eu1.web.uat.development.abovecloud.io/' };
