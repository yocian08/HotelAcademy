// Situation training: short choose-your-path stories from the front desk. Each step has choices rated
// 2 = best, 1 = okay, 0 = better not, with feedback. A weak choice can lead to a harder follow-up step.
// "next" is the id of the following step; '' ends the story. "sop" is a wiki search for the matching SOP.
const T = (de, en) => ({ de, en });
const C = (text, q, feedback, next = '') => ({ text, q, feedback, next });
const N = (text, choices) => ({ text, choices });
const S = (key, category, level, mins, title, intro, sop, nodes) => ({ key, category, level, mins, title, intro, sop, start: 'a', nodes });

module.exports = () => [
  S('room-not-ready', 'arrival', 1, 3, T('Zimmer nicht fertig – Gast ist müde', 'Room not ready – the guest is tired'),
    T('13:10 Uhr. Familie Berger kommt nach 6 Stunden Autofahrt an. Check-in ist ab 15 Uhr, ihr Zimmer steht noch auf „schmutzig“. Die Kinder sind quengelig.', '1:10 pm. The Berger family arrives after a 6-hour drive. Check-in is from 3 pm and their room is still "dirty". The children are grumpy.'),
    'Zimmer noch nicht fertig',
    {
      a: N(T('Herr Berger: „Wir sind völlig fertig. Können wir jetzt ins Zimmer?“', 'Mr Berger: "We are exhausted. Can we go to the room now?"'), [
        C(T('„Check-in ist erst ab 15 Uhr, tut mir leid.“', '"Check-in is only from 3 pm, sorry."'), 0, T('Stimmt zwar, hilft aber nicht. Der Gast fühlt sich abgewiesen – und du hast keine Lösung angeboten.', 'True, but not helpful. The guest feels turned away – and you offered no solution.'), 'a2'),
        C(T('„Herzlich willkommen! Ihr Zimmer wird gerade vorbereitet. Ich frage sofort beim Housekeeping nach, wie lange es noch dauert.“', '"Welcome! Your room is being prepared. I\'ll ask housekeeping right away how long it will take."'), 2, T('Sehr gut: freundlich, ehrlich und du handelst sofort. So fühlt sich der Gast ernst genommen.', 'Very good: friendly, honest and you act at once. The guest feels taken seriously.'), 'b'),
        C(T('„Ich gebe Ihnen einfach ein anderes Zimmer, das fertig ist.“ (ohne nachzusehen, ob es passt)', '"I\'ll just give you another room that is ready." (without checking it fits)'), 1, T('Die Idee ist gut, aber erst prüfen: gleiche Kategorie? Familienbetten? Sonst gibt es gleich das nächste Problem.', 'Good idea, but check first: same room type? Beds for the family? Otherwise the next problem is coming.'), 'b'),
      ]),
      a2: N(T('Herr Berger wird lauter: „Das ist ja wohl ein Witz! Wir sind 6 Stunden gefahren!“ Andere Gäste schauen her.', 'Mr Berger gets louder: "You must be joking! We drove for 6 hours!" Other guests are looking.'), [
        C(T('„Ich verstehe Sie gut – nach so einer Fahrt will man ankommen. Ich kümmere mich jetzt sofort darum.“', '"I understand – after a drive like that you want to arrive. I\'ll take care of it right now."'), 2, T('Genau: erst Verständnis zeigen, dann handeln. Das nimmt den Druck raus.', 'Exactly: show understanding first, then act. That takes the pressure off.'), 'b'),
        C(T('„Bitte werden Sie nicht laut, sonst muss ich den Manager holen.“', '"Please don\'t raise your voice, or I\'ll have to call the manager."'), 0, T('Drohen macht es schlimmer. Ruhig bleiben und auf das Gefühl eingehen.', 'Threatening makes it worse. Stay calm and respond to the feeling.'), 'b'),
      ]),
      b: N(T('Housekeeping sagt: Das Zimmer ist in ca. 40 Minuten fertig. Was bietest du der Familie an?', 'Housekeeping says the room will be ready in about 40 minutes. What do you offer the family?'), [
        C(T('Gepäck aufbewahren, ein Getränk in der Bar anbieten, Zimmer in die Warteschlange setzen und versprechen anzurufen, sobald es fertig ist.', 'Store the luggage, offer a drink in the bar, put the room in the queue and promise to call as soon as it\'s ready.'), 2, T('Perfekt. Warteschlange = Housekeeping priorisiert das Zimmer. Und die Familie kann sich schon entspannen.', 'Perfect. Queue = housekeeping prioritises the room. And the family can already relax.'), 'c'),
        C(T('„Setzen Sie sich bitte in die Lobby, ich sage Bescheid.“', '"Please take a seat in the lobby, I\'ll let you know."'), 1, T('Okay, aber da geht mehr: Gepäck abnehmen, Getränk, Uhrzeit nennen, Telefonnummer notieren.', 'Okay, but you can do more: take the luggage, offer a drink, give a time, note their phone number.'), 'c'),
        C(T('„In 10 Minuten ist alles fertig!“', '"Everything will be ready in 10 minutes!"'), 0, T('Nie eine Zeit versprechen, die nicht stimmt. Nach 10 Minuten ist der Ärger doppelt so groß.', 'Never promise a time that isn\'t true. After 10 minutes the anger is twice as big.'), 'c'),
      ]),
      c: N(T('Das Zimmer ist fertig. Was jetzt?', 'The room is ready. What now?'), [
        C(T('Familie persönlich holen, kurz entschuldigen und den Weg zum Zimmer zeigen.', 'Fetch the family personally, apologise briefly and show them the way to the room.'), 2, T('Ein schöner Abschluss – der Ärger ist vergessen, der Service bleibt in Erinnerung.', 'A great finish – the annoyance is forgotten, the service is remembered.')),
        C(T('Schlüsselkarten auf den Tresen legen und winken.', 'Put the key cards on the counter and wave.'), 0, T('Zu wenig. Nach einer Wartezeit zählt die persönliche Geste.', 'Not enough. After a wait, the personal gesture counts.')),
      ]),
    }),

  S('noise-night', 'complaint', 2, 4, T('Beschwerde: Lärm um 23 Uhr', 'Complaint: noise at 11 pm'),
    T('23:05 Uhr, du bist allein im Spätdienst. Frau Lindner aus Zimmer 214 ruft an: Im Nachbarzimmer 216 wird laut gefeiert.', '11:05 pm, you are alone on the late shift. Ms Lindner in room 214 calls: there is a loud party in room 216 next door.'),
    'Beschwerde',
    {
      a: N(T('Frau Lindner: „Ich muss um 5 Uhr aufstehen! Machen Sie was!“', 'Ms Lindner: "I have to get up at 5! Do something!"'), [
        C(T('„Das tut mir sehr leid, Frau Lindner. Ich kümmere mich sofort darum und rufe Sie in 10 Minuten zurück.“', '"I\'m very sorry, Ms Lindner. I\'ll deal with it right away and call you back in 10 minutes."'), 2, T('Sehr gut: entschuldigen, handeln, Rückmeldung versprechen.', 'Very good: apologise, act, promise to get back.'), 'b'),
        C(T('„Da kann ich leider nichts machen, die Gäste dürfen im Zimmer machen, was sie wollen.“', '"I\'m afraid I can\'t do anything, guests can do what they like in their room."'), 0, T('Falsch – Nachtruhe gilt für alle. Du bist für die Ruhe im Haus zuständig.', 'Wrong – quiet hours apply to everyone. You are responsible for peace in the house.'), 'a2'),
      ]),
      a2: N(T('Frau Lindner: „Dann schreibe ich das morgen in jede Bewertung!“ Sie legt auf.', 'Ms Lindner: "Then I\'ll put this in every review tomorrow!" She hangs up.'), [
        C(T('Sofort zurückrufen, entschuldigen und doch handeln.', 'Call back right away, apologise and act after all.'), 2, T('Gut gerettet. Fehler passieren – wichtig ist, dass du sie gleich korrigierst.', 'Well saved. Mistakes happen – what matters is fixing them straight away.'), 'b'),
        C(T('Nichts tun – sie hat ja aufgelegt.', 'Do nothing – she hung up after all.'), 0, T('Das Problem bleibt, und morgen hast du eine schlechte Bewertung.', 'The problem remains, and tomorrow you have a bad review.'), 'b'),
      ]),
      b: N(T('Wie sprichst du die Gäste in Zimmer 216 an?', 'How do you approach the guests in room 216?'), [
        C(T('Anrufen: „Guten Abend, hier ist die Rezeption. Es ist bereits Nachtruhe – darf ich Sie bitten, etwas leiser zu sein? Vielen Dank!“', 'Call: "Good evening, this is reception. It is already quiet time – may I ask you to keep it down a little? Thank you!"'), 2, T('Freundlich, klar, ohne Vorwurf. Und du nennst die Nachbarin nicht.', 'Friendly, clear, no blame. And you don\'t name the neighbour.'), 'c'),
        C(T('Anrufen: „Ihre Nachbarin in 214 hat sich über Sie beschwert!“', 'Call: "Your neighbour in 214 has complained about you!"'), 0, T('Nie verraten, wer sich beschwert hat – das kann Streit zwischen Gästen auslösen.', 'Never reveal who complained – it can start a fight between guests.'), 'c'),
        C(T('Allein hingehen und an die Tür klopfen.', 'Go up alone and knock on the door.'), 1, T('Kann okay sein, aber nachts allein zu einer Feier gehen ist riskant. Erst anrufen; wenn nötig, nur mit Duty Manager oder Security.', 'Can be okay, but going alone to a party at night is risky. Call first; if needed, go only with the duty manager or security.'), 'c'),
      ]),
      c: N(T('Es wird leiser. Was fehlt noch?', 'It gets quieter. What is still missing?'), [
        C(T('Frau Lindner wie versprochen zurückrufen und den Vorfall in der Übergabe notieren.', 'Call Ms Lindner back as promised and note it in the handover.'), 2, T('Genau – Versprechen halten und dokumentieren, damit der Frühdienst Bescheid weiß.', 'Exactly – keep your promise and document it so the morning shift knows.')),
        C(T('Nichts, das Problem ist ja gelöst.', 'Nothing, the problem is solved.'), 1, T('Fast. Aber du hattest einen Rückruf versprochen – und der Frühdienst sollte es wissen.', 'Almost. But you promised a call back – and the morning shift should know.')),
      ]),
    }),

  S('privacy-call', 'phone', 1, 2, T('Anrufer fragt nach einem Gast', 'A caller asks about a guest'),
    T('Ein Mann ruft an: „Guten Tag, ist meine Frau, Anna Huber, bei Ihnen eingecheckt? Welche Zimmernummer hat sie?“', 'A man calls: "Hello, has my wife, Anna Huber, checked in with you? What is her room number?"'),
    'Datenschutz',
    {
      a: N(T('Was antwortest du?', 'What do you answer?'), [
        C(T('„Ja, Frau Huber ist in Zimmer 312.“', '"Yes, Ms Huber is in room 312."'), 0, T('Datenschutzverstoß! Du weißt nicht, wer anruft – im schlimmsten Fall bringst du die Frau in Gefahr.', 'Data protection breach! You don\'t know who is calling – at worst you put the woman in danger.'), 'b'),
        C(T('„Aus Datenschutzgründen darf ich keine Auskunft über Gäste geben. Ich kann aber gerne eine Nachricht aufnehmen.“', '"For data protection reasons I can\'t give information about guests. But I\'m happy to take a message."'), 2, T('Richtig – keine Bestätigung, aber trotzdem hilfsbereit.', 'Right – no confirmation, but still helpful.'), 'b'),
        C(T('„Nein, eine Frau Huber haben wir nicht.“', '"No, we don\'t have a Ms Huber."'), 0, T('Auch ein Nein ist eine Auskunft – und vielleicht ist es sogar gelogen.', 'A no is information too – and it may even be a lie.'), 'b'),
      ]),
      b: N(T('Der Anrufer wird ungeduldig: „Ich bin ihr Mann! Ich habe ein Recht darauf!“', 'The caller gets impatient: "I\'m her husband! I have a right to know!"'), [
        C(T('Freundlich bei der Regel bleiben und anbieten, eine Nachricht weiterzugeben oder zu verbinden, wenn die Person im Haus ist.', 'Stay friendly with the rule and offer to pass on a message or connect the call if the person is in the house.'), 2, T('Perfekt. Wenn sie im Haus ist, entscheidet sie selbst, ob sie zurückruft.', 'Perfect. If she is staying here, she decides herself whether to call back.')),
        C(T('Nachgeben, weil er so sicher klingt.', 'Give in because he sounds so sure.'), 0, T('Gerade bei Druck: Regel einhalten. Das schützt Gast und Hotel.', 'Especially under pressure: stick to the rule. It protects the guest and the hotel.')),
      ]),
    }),

  S('card-declined', 'money', 2, 3, T('Karte abgelehnt beim Check-out', 'Card declined at check-out'),
    T('08:20 Uhr, Hochbetrieb. Herr Novak möchte auschecken (380 €). Hinter ihm warten drei Gäste. Das Terminal zeigt: „Abgelehnt“.', '8:20 am, rush hour. Mr Novak wants to check out (€380). Three guests are waiting behind him. The terminal says: "Declined".'),
    'Rechnung',
    {
      a: N(T('Was sagst du?', 'What do you say?'), [
        C(T('„Ihre Karte ist abgelehnt worden.“', '"Your card has been declined."'), 0, T('Laut vor anderen ist das peinlich. Lass das Terminal „schuld“ sein.', 'Saying it loudly in front of others is embarrassing. Let the terminal be "at fault".'), 'b'),
        C(T('„Das Terminal hat die Zahlung leider nicht angenommen – das passiert manchmal. Möchten Sie es noch einmal versuchen oder eine andere Karte nehmen?“', '"The terminal didn\'t accept the payment – that happens sometimes. Would you like to try again or use another card?"'), 2, T('Diskret und lösungsorientiert.', 'Discreet and solution-focused.'), 'b'),
      ]),
      b: N(T('Auch die zweite Karte geht nicht. Herr Novak: „Das verstehe ich nicht, ich habe genug Geld.“', 'The second card fails too. Mr Novak: "I don\'t understand, I have enough money."'), [
        C(T('Andere Zahlungsarten anbieten (bar, Überweisung nach Rücksprache) und ihn bitten, kurz zur Seite zu kommen, damit die Wartenden drankommen.', 'Offer other ways to pay (cash, bank transfer after checking) and ask him to step aside briefly so the waiting guests can be served.'), 2, T('Gut: Lösung anbieten und die Schlange nicht vergessen.', 'Good: offer a solution and don\'t forget the queue.'), 'c'),
        C(T('Ihn ohne Zahlung gehen lassen – er wirkt ehrlich.', 'Let him go without paying – he seems honest.'), 0, T('Nie ohne Zahlung oder Freigabe. Bei Unsicherheit: Duty Manager.', 'Never without payment or approval. If unsure: duty manager.'), 'c'),
        C(T('Weiter probieren, bis es klappt, während die Schlange wächst.', 'Keep trying until it works while the queue grows.'), 1, T('Der Gast ist geschützt, aber die Wartenden werden ungeduldig. Kollegin holen oder Gast kurz zur Seite bitten.', 'The guest is spared, but the others get impatient. Get a colleague or ask the guest to step aside briefly.'), 'c'),
      ]),
      c: N(T('Herr Novak zahlt bar. Was ist dir zum Schluss wichtig?', 'Mr Novak pays in cash. What matters to you at the end?'), [
        C(T('Beleg mit Signatur ausgeben, freundlich verabschieden und den wartenden Gästen für die Geduld danken.', 'Hand over a signed receipt, say a friendly goodbye and thank the waiting guests for their patience.'), 2, T('Rundum professionell.', 'Professional all round.')),
        C(T('Schnell den nächsten Gast aufrufen.', 'Quickly call the next guest.'), 1, T('Okay, aber ein „Danke für Ihre Geduld“ an die Wartenden wirkt Wunder.', 'Okay, but a "thank you for your patience" to those waiting works wonders.')),
      ]),
    }),

  S('cold-breakfast', 'complaint', 2, 3, T('Gast verlangt Rabatt', 'A guest wants a discount'),
    T('Frau Gruber kommt nach dem Frühstück an die Rezeption: „Der Kaffee war kalt, das Rührei auch. Ich will dafür nichts bezahlen.“', 'Ms Gruber comes to the desk after breakfast: "The coffee was cold and so were the scrambled eggs. I don\'t want to pay for it."'),
    'Beschwerde',
    {
      a: N(T('Wie reagierst du zuerst?', 'How do you react first?'), [
        C(T('Zuhören, ausreden lassen, sich bedanken und entschuldigen.', 'Listen, let her finish, thank her and apologise.'), 2, T('Der wichtigste Schritt. Viele Gäste wollen vor allem gehört werden.', 'The most important step. Many guests mostly want to be heard.'), 'b'),
        C(T('„Bei uns ist der Kaffee immer heiß.“', '"Our coffee is always hot."'), 0, T('Widersprechen macht es schlimmer – du warst nicht dabei.', 'Contradicting makes it worse – you weren\'t there.'), 'b'),
      ]),
      b: N(T('Darfst du das Frühstück einfach gutschreiben?', 'Can you simply refund the breakfast?'), [
        C(T('Nur, wenn es in deinem Rahmen liegt – sonst Duty Manager fragen. Dem Gast sagen, wann du dich meldest.', 'Only if it is within your limit – otherwise ask the duty manager. Tell the guest when you will get back to her.'), 2, T('Richtig. Gutschriften haben Grenzen; im Zweifel die Führungskraft.', 'Right. Refunds have limits; if in doubt, the manager.'), 'c'),
        C(T('Ja, sofort alles gutschreiben – Hauptsache, sie ist zufrieden.', 'Yes, refund everything straight away – as long as she is happy.'), 1, T('Gut gemeint, aber nicht deine Entscheidung, wenn es über deinen Rahmen geht.', 'Well meant, but not your decision if it goes beyond your limit.'), 'c'),
        C(T('„Rabatte gibt es bei uns nicht.“', '"We don\'t give discounts."'), 0, T('Zu hart. Es gibt fast immer eine Geste: Getränk, Gutschein, Entschuldigung vom Manager.', 'Too harsh. There is almost always a gesture: a drink, a voucher, an apology from the manager.'), 'c'),
      ]),
      c: N(T('Und danach?', 'And afterwards?'), [
        C(T('Im Gästefeedback erfassen und dem Restaurant Bescheid geben, damit es nicht wieder passiert.', 'Record it in guest feedback and tell the restaurant so it doesn\'t happen again.'), 2, T('So wird aus einer Beschwerde eine Verbesserung.', 'That\'s how a complaint becomes an improvement.')),
        C(T('Nichts weiter, die Sache ist erledigt.', 'Nothing more, it\'s settled.'), 0, T('Dann passiert es morgen wieder. Feedback erfassen!', 'Then it happens again tomorrow. Record the feedback!')),
      ]),
    }),
];

module.exports.CATS = [
  ['arrival', T('Anreise', 'Arrival')],
  ['complaint', T('Beschwerden', 'Complaints')],
  ['phone', T('Telefon & Datenschutz', 'Phone & privacy')],
  ['money', T('Geld & Zahlung', 'Money & payment')],
];
