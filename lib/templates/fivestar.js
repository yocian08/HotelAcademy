// "Was it 5-star?" – the house standards for the moments that count most with guests.
// After a moment, staff tick honestly what they did. Each check has a short tip for next time.
// Trainers change the wording to the hotel's own standards; the key ties a starter moment to its
// starter text so missing ones can be added back.
const T = (de, en) => ({ de, en });
const C = (text, tip) => ({ text, tip });
const M = (key, icon, title, checks) => ({ key, icon, title, checks });

module.exports = () => [
  M('checkin', '🛎️', T('Check-in', 'Check-in'), [
    C(T('Innerhalb von 10 Sekunden begrüßt – mit Blickkontakt und Lächeln', 'Greeted within 10 seconds – with eye contact and a smile'),
      T('Auch wenn du telefonierst oder tippst: kurz aufschauen und nicken. Der Gast weiß dann, dass er gesehen wurde.', 'Even if you are on the phone or typing: look up and nod. The guest then knows they have been seen.')),
    C(T('Den Gast mindestens zweimal mit Namen angesprochen', 'Used the guest\'s name at least twice'),
      T('Den Namen siehst du in der Reservierung. „Herzlich willkommen, Frau Huber“ wirkt sofort persönlicher.', 'You see the name in the booking. "Welcome, Ms Huber" feels personal straight away.')),
    C(T('Zimmer, Frühstückszeiten und WLAN klar erklärt', 'Explained the room, breakfast times and Wi-Fi clearly'),
      T('Drei Dinge, kurz und in dieser Reihenfolge – nicht mehr. Den Rest findet der Gast auf der Zimmerkarte.', 'Three things, short and in this order – no more. The rest is on the room card.')),
    C(T('Etwas Persönliches angeboten (Tipp, Parken, Reservierung im Restaurant …)', 'Offered something personal (a tip, parking, a table in the restaurant …)'),
      T('Eine Frage reicht: „Darf ich Ihnen für heute Abend etwas empfehlen?“', 'One question is enough: "May I recommend something for this evening?"')),
    C(T('Den Weg zum Zimmer gezeigt oder erklärt', 'Showed or explained the way to the room'),
      T('Mit offener Hand zeigen, nicht mit dem Finger. Bei schwerem Gepäck den Lift zeigen.', 'Point with an open hand, not a finger. With heavy luggage, show the lift.')),
    C(T('Mit einem warmen Satz verabschiedet', 'Said goodbye with a warm sentence'),
      T('„Einen schönen Aufenthalt – wenn etwas fehlt, sind wir rund um die Uhr da.“', '"Enjoy your stay – if anything is missing, we are here around the clock."')),
  ]),
  M('phone', '📞', T('Telefonat', 'Phone call'), [
    C(T('Spätestens nach dem 3. Klingeln abgehoben', 'Answered by the third ring'),
      T('Wenn es nicht geht: kurz abheben, „Einen Moment bitte“ – und wirklich zurückkommen.', 'If you cannot: pick up, say "One moment please" – and really come back.')),
    C(T('Mit Hotelname, eigenem Namen und Gruß gemeldet', 'Answered with the hotel name, your name and a greeting'),
      T('„[Hotelname] [Ort], guten Tag, hier spricht Anna.“ Lächeln hört man am Telefon.', '"[hotel name] [town], good morning, this is Anna speaking." People can hear a smile.')),
    C(T('Wichtige Angaben wiederholt (Name, Datum, Nummer)', 'Repeated the key details (name, date, number)'),
      T('Wiederholen verhindert die meisten Fehler bei Reservierungen.', 'Repeating prevents most booking mistakes.')),
    C(T('Den Gast nicht länger als 30 Sekunden warten lassen, ohne nachzufragen', 'Never left the caller waiting over 30 seconds without checking back'),
      T('Zwischendurch melden: „Ich bin noch dran, einen Moment.“', 'Check back: "I am still here, just a moment."')),
    C(T('Gefragt, ob man noch helfen kann – und freundlich verabschiedet', 'Asked if there is anything else – and said a friendly goodbye'),
      T('Erst auflegen, wenn der Gast aufgelegt hat.', 'Only hang up after the caller has.')),
  ]),
  M('complaint', '🙁', T('Beschwerde', 'Complaint'), [
    C(T('Ausreden lassen, ohne zu unterbrechen', 'Let the guest finish without interrupting'),
      T('Notizen machen zeigt, dass du es ernst nimmst – und hilft dir später.', 'Taking notes shows you take it seriously – and helps you later.')),
    C(T('Bedankt und entschuldigt – ohne Ausreden oder Schuld bei Kollegen', 'Thanked and apologised – without excuses or blaming colleagues'),
      T('„Danke, dass Sie mir das sagen. Es tut mir leid, dass das passiert ist.“', '"Thank you for telling me. I am sorry this happened."')),
    C(T('Eine konkrete Lösung oder einen nächsten Schritt angeboten', 'Offered a concrete solution or next step'),
      T('Lieber zwei Möglichkeiten anbieten, als nur eine. Der Gast wählt – das gibt Kontrolle zurück.', 'Offer two options rather than one. The guest chooses – that gives back control.')),
    C(T('Gesagt, bis wann es erledigt ist – und es eingehalten', 'Said by when it will be done – and kept to it'),
      T('Eine realistische Zeit nennen. Wenn es länger dauert: vorher Bescheid geben.', 'Give a realistic time. If it takes longer, tell the guest before.')),
    C(T('Später nachgefragt, ob jetzt alles passt', 'Checked back later that everything is fine now'),
      T('Ein kurzer Anruf aufs Zimmer verwandelt viele Beschwerden in gute Bewertungen.', 'A short call to the room turns many complaints into good reviews.')),
    C(T('In der Schichtübergabe eingetragen', 'Wrote it in the shift handover'),
      T('Damit die nächste Schicht Bescheid weiß und der Gast es nicht zweimal erzählen muss.', 'So the next shift knows and the guest does not have to tell it twice.')),
  ]),
  M('checkout', '🧳', T('Check-out', 'Check-out'), [
    C(T('Gefragt, wie der Aufenthalt war – und zugehört', 'Asked how the stay was – and listened'),
      T('Offen fragen: „Was hat Ihnen am besten gefallen?“ statt „War alles in Ordnung?“', 'Ask openly: "What did you like most?" instead of "Was everything OK?"')),
    C(T('Rechnung gemeinsam durchgesehen, bevor bezahlt wurde', 'Went through the bill together before payment'),
      T('Minibar und Extras ansprechen – Fragen jetzt sind besser als eine Reklamation später.', 'Mention minibar and extras – questions now are better than a dispute later.')),
    C(T('Hilfe angeboten (Gepäck, Taxi, Weg, Abfahrtszeiten)', 'Offered help (luggage, taxi, directions, departure times)'),
      T('„Darf ich Ihnen ein Taxi rufen oder das Gepäck aufbewahren?“', '"May I call you a taxi or keep your luggage?"')),
    C(T('Mit Namen verabschiedet und zum Wiederkommen eingeladen', 'Said goodbye by name and invited them back'),
      T('„Gute Heimreise, Herr Novak – wir freuen uns, wenn Sie wiederkommen.“', '"Safe journey home, Mr Novak – we would love to see you again."')),
    C(T('Kritik aus dem Gespräch in der Übergabe festgehalten', 'Noted any criticism in the handover'),
      T('Was der Gast beim Check-out sagt, steht morgen oft in der Bewertung.', 'What a guest says at check-out is often tomorrow\'s review.')),
  ]),
  M('request', '🙋', T('Gästewunsch', 'Guest request'), [
    C(T('Den Wunsch wiederholt, um sicherzugehen', 'Repeated the request to be sure'),
      T('„Also ein zweites Kissen und ein Babybett auf Zimmer 214 – richtig?“', '"So a second pillow and a baby cot to room 214 – correct?"')),
    C(T('Gesagt, wer sich kümmert und bis wann', 'Said who will take care of it and by when'),
      T('„Housekeeping bringt es in 15 Minuten.“ Ein Zeitpunkt beruhigt mehr als „gleich“.', '"Housekeeping will bring it in 15 minutes." A time reassures more than "soon".')),
    C(T('Wenn es nicht geht: eine Alternative angeboten', 'If it was not possible: offered an alternative'),
      T('Nie nur „Nein“. „Das geht leider nicht – aber ich kann Ihnen … anbieten.“', 'Never just "no". "Unfortunately that is not possible – but I can offer you …"')),
    C(T('Den Wunsch eingetragen oder weitergegeben (Shiji, Übergabe, Kollege)', 'Recorded or passed it on (Shiji, handover, colleague)'),
      T('Was nicht aufgeschrieben ist, wird vergessen – besonders beim Schichtwechsel.', 'What is not written down gets forgotten – especially at shift change.')),
    C(T('Nachgeprüft, dass es erledigt wurde', 'Checked that it was done'),
      T('Kurz bei Housekeeping oder beim Gast nachfragen – das ist der Unterschied zwischen gut und 5 Sterne.', 'Quickly check with housekeeping or the guest – that is the difference between good and 5-star.')),
  ]),
];
