// First-shift cheat sheet: golden rules when unsure, who to call for what, and quick answers to what guests ask most.
// Text in [square brackets] is a gap the hotel fills in (Wi-Fi name, times, extensions); the app marks open gaps.
const T = (de, en) => ({ de, en });

module.exports = () => ({
  rules: [
    { title: T('Nie „Weiß ich nicht“ – sondern „Ich finde es für Sie heraus.“', 'Never "I don\'t know" – say "I\'ll find out for you."'),
      text: T('Notiere die Frage, sag dem Gast, bis wann du dich meldest, und frag eine Kollegin oder einen Kollegen. Dann melde dich wirklich.', 'Write the question down, tell the guest when you will get back to them and ask a colleague. Then really get back to them.') },
    { title: T('Keine Zimmernummern laut sagen, keine Gastdaten am Telefon.', 'Never say room numbers aloud, no guest data on the phone.'),
      text: T('Zimmernummer zeigen oder aufschreiben. Am Telefon nie bestätigen, ob jemand bei uns wohnt – Anrufe stattdessen durchstellen oder eine Nachricht aufnehmen.', 'Show or write down the room number. On the phone never confirm whether someone is staying with us – put the call through or take a message instead.') },
    { title: T('Geld, Rabatte, Gutschriften: erst fragen.', 'Money, discounts, refunds: ask first.'),
      text: T('Du musst nichts allein entscheiden. „Ich kläre das kurz mit meiner Kollegin“ ist eine gute Antwort.', 'You do not have to decide alone. "Let me quickly check with my colleague" is a good answer.') },
    { title: T('Beschwerde? Zuhören, entschuldigen, handeln.', 'Complaint? Listen, apologise, act.'),
      text: T('Nicht unterbrechen, nicht rechtfertigen. Sag, was du jetzt tust, und schreib es ins Übergabebuch.', 'Do not interrupt or justify. Say what you will do now and write it in the handover.') },
    { title: T('Notfall: zuerst 112 / 144, dann die diensthabende Leitung.', 'Emergency: first 112 / 144, then the duty manager.'),
      text: T('Bei Feueralarm folgst du dem Notfallplan. Ruhe bewahren, Gäste zu den Sammelpunkten schicken.', 'In a fire alarm follow the emergency plan. Stay calm and send guests to the assembly points.') },
    { title: T('Alles, was die nächste Schicht wissen muss, kommt in die Übergabe.', 'Everything the next shift needs to know goes in the handover.'),
      text: T('Offene Wünsche, Beschwerden, Rückrufe, Geld. Lieber einmal zu viel aufschreiben.', 'Open requests, complaints, call-backs, money. Better to write down once too often.') },
  ],
  calls: [
    { problem: T('Gast ist ausgesperrt / Karte geht nicht', 'Guest locked out / key card not working'), who: T('Rezeption: neue Karte – Ausweis prüfen!', 'Front desk: new card – check ID!'), phone: '' },
    { problem: T('Etwas ist kaputt (Licht, Heizung, WC, TV)', 'Something is broken (light, heating, toilet, TV)'), who: T('Haustechnik', 'Maintenance'), phone: '[Durchwahl]' },
    { problem: T('Zimmer nicht sauber / Handtücher fehlen', 'Room not clean / towels missing'), who: T('Housekeeping / Hausdame', 'Housekeeping / executive housekeeper'), phone: '[Durchwahl]' },
    { problem: T('Gast will Rabatt, Gutschrift oder Upgrade', 'Guest wants a discount, refund or upgrade'), who: T('Front-Office-Leitung oder Duty Manager', 'Front office manager or duty manager'), phone: '[Handy]' },
    { problem: T('Gast ist krank oder verletzt', 'Guest is ill or injured'), who: T('Rettung 144, dann Duty Manager', 'Ambulance 144, then duty manager'), phone: '144' },
    { problem: T('Feuer, Rauch, Gasgeruch', 'Fire, smoke, smell of gas'), who: T('Feuerwehr 122, Brandmelder auslösen, Duty Manager', 'Fire brigade 122, trigger the alarm, duty manager'), phone: '122' },
    { problem: T('Diebstahl, Bedrohung, aggressiver Gast', 'Theft, threat, aggressive guest'), who: T('Polizei 133, Duty Manager', 'Police 133, duty manager'), phone: '133' },
    { problem: T('Kasse stimmt nicht / Kartenterminal geht nicht', 'Cash does not balance / card terminal down'), who: T('Front-Office-Leitung', 'Front office manager'), phone: '[Handy]' },
    { problem: T('Shiji hängt oder du kommst nicht weiter', 'Shiji freezes or you are stuck'), who: T('Kollegin/Kollege, dann IT-Hotline', 'A colleague, then the IT hotline'), phone: '[IT-Hotline]' },
  ],
  questions: [
    { q: T('Wie heißt das WLAN und wie ist das Passwort?', 'What is the Wi-Fi name and password?'), a: T('WLAN „[Name]“, Passwort „[Passwort]“. Steht auch auf der Zimmerkarte.', 'Wi-Fi "[name]", password "[password]". It is also on the room card.') },
    { q: T('Wann gibt es Frühstück?', 'When is breakfast?'), a: T('Mo–Fr [7:00–10:00], Sa/So [7:30–10:30] im [Restaurant].', 'Mon–Fri [7:00–10:00], Sat/Sun [7:30–10:30] in the [restaurant].') },
    { q: T('Bis wann muss ich auschecken? Geht Late Check-out?', 'What time is check-out? Is late check-out possible?'), a: T('Check-out bis [10:00]. Late Check-out nach Verfügbarkeit, [Preis] – in Shiji prüfen und als Notiz eintragen.', 'Check-out by [10:00]. Late check-out on availability, [price] – check in Shiji and add a note.') },
    { q: T('Ab wann kann ich einchecken?', 'From what time can I check in?'), a: T('Ab [15:00]. Früher, wenn das Zimmer fertig ist – sonst Gepäck aufbewahren und Warteschlange setzen.', 'From [3 pm]. Earlier if the room is ready – otherwise store the luggage and use the queue.') },
    { q: T('Wo kann ich parken? Was kostet es?', 'Where can I park? How much is it?'), a: T('[Parkplatz/Garage], [Preis pro Tag]. Ladestation: [ja/nein].', '[Car park/garage], [price per day]. EV charging: [yes/no].') },
    { q: T('Kann ich mein Gepäck hier lassen?', 'Can I leave my luggage here?'), a: T('Ja, kostenlos im Gepäckraum [Ort]. Gepäckschein ausgeben.', 'Yes, free of charge in the luggage room [place]. Hand out a luggage tag.') },
    { q: T('Wie komme ich zum Bahnhof / in die Stadt?', 'How do I get to the station / into town?'), a: T('[Bus Linie … ab Haltestelle …], Taxi: [Nummer]. Zu Fuß ca. [x] Minuten.', '[Bus line … from stop …], taxi: [number]. About [x] minutes on foot.') },
    { q: T('Gibt es eine Apotheke oder einen Arzt in der Nähe?', 'Is there a pharmacy or a doctor nearby?'), a: T('Apotheke: [Name, Adresse]. Nachtdienst: 1455. Ärztenotdienst: 141.', 'Pharmacy: [name, address]. Night pharmacy line: 1455. Doctor on call: 141.') },
    { q: T('Kann ich Handtücher / ein Kissen / ein Babybett bekommen?', 'Can I get towels / a pillow / a baby cot?'), a: T('Ja – Housekeeping informieren (Team-Board oder [Durchwahl]) und dem Gast sagen, wann es kommt.', 'Yes – tell housekeeping (team board or [extension]) and tell the guest when it will come.') },
    { q: T('Wo ist der Wellnessbereich / Pool und wann ist offen?', 'Where is the spa / pool and when is it open?'), a: T('[Ort], täglich [Uhrzeit]. Bademäntel: [im Zimmer / an der Rezeption].', '[Place], daily [times]. Bathrobes: [in the room / at the front desk].') },
    { q: T('Kann ich mit Karte zahlen? Welche?', 'Can I pay by card? Which ones?'), a: T('Ja: [Maestro, Visa, Mastercard …]. Keine [American Express].', 'Yes: [Maestro, Visa, Mastercard …]. No [American Express].') },
    { q: T('Wann ist die Rezeption besetzt?', 'When is the front desk open?'), a: T('[Rund um die Uhr / 7:00–22:00]. Nachts: [Klingel / Nachtportier / Telefon].', '[24 hours / 7 am–10 pm]. At night: [bell / night porter / phone].') },
  ],
});
