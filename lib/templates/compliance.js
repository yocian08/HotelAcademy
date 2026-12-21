// Compliance pack (Austria): mandatory/recommended trainings with dated certificates,
// short phone-friendly lessons for housekeeping and F&B, and onboarding tracks for
// housekeeping, F&B and seasonal staff. German + English.
//
// Legal notes are a starting point, not legal advice. Confirm with your WKO chamber,
// labour inspectorate (Arbeitsinspektorat) and food inspection (Lebensmittelaufsicht).
const T = (de, en) => ({ de, en });
const lesson = (de, en, bodyDe, bodyEn) => ({ title: T(de, en), body: T(bodyDe, bodyEn) });
const q = (de, en, optsDe, optsEn, answer, explainDe = '', explainEn = '') => ({ text: T(de, en), type: answer.length > 1 ? 'multi' : 'single', options: optsDe.map((o, i) => T(o, optsEn[i])), answer, explain: T(explainDe, explainEn) });
const tf = (de, en, isTrue, explainDe = '', explainEn = '') => ({ text: T(de, en), type: 'truefalse', options: [T('Richtig', 'True'), T('Falsch', 'False')], answer: [isTrue ? 0 : 1], explain: T(explainDe, explainEn) });

const FB = ['Gastronomie'];
const ALL = [];

/* ------------------------------------------------------------------ */
/* Compliance courses                                                  */
/* ------------------------------------------------------------------ */
const hygiene = {
  key: 'cp-hygiene', published: true, mandatory: true, validMonths: 12, departments: FB,
  compliance: { area: 'hygiene', law: T('VO (EG) 852/2004 Anhang II Kap. XII, LMSVG, Leitlinie Personalschulung', 'Regulation (EC) 852/2004 Annex II ch. XII, LMSVG, guideline on staff training'), interval: T('jährlich empfohlen', 'recommended every year') },
  title: T('Lebensmittelhygiene (Pflichtschulung)', 'Food hygiene (mandatory training)'),
  description: T('Persönliche Hygiene, Meldepflicht bei Krankheit, Temperaturen, Kreuzkontamination und Reinigung. 3 kurze Lektionen und 8 Prüfungsfragen.', 'Personal hygiene, reporting illness, temperatures, cross-contamination and cleaning. 3 short lessons and 8 exam questions.'),
  lessons: [
    lesson('1. Persönliche Hygiene & Gesundheit', '1. Personal hygiene & health',
`# Persönliche Hygiene & Gesundheit
⏱ ca. 4 Minuten

## Hände sind das größte Risiko
Händewaschen mit Seife, mind. **20–30 Sekunden**, Einmalhandtuch:
- vor Arbeitsbeginn und nach jeder Pause
- nach dem WC, nach Husten/Niesen/Naseputzen
- nach rohem Fleisch, Fisch, Eiern, Gemüse mit Erde
- nach Müll, Geschirr abräumen, Geld, Handy

## Kleidung und Schmuck
- Saubere Arbeitskleidung, nur im Betrieb tragen. Haare zusammenbinden, Haarnetz/Kappe in der Küche.
- **Kein Schmuck** an Händen und Unterarmen (Ausnahme: glatter Ehering, wenn Hausregel erlaubt). Keine langen oder lackierten Nägel.
- Wunden an den Händen: **blaues Pflaster + Einweghandschuh**.

## Meldepflicht – sofort der Leitung melden
- Durchfall, Erbrechen, Fieber, Gelbsucht
- eitrige oder infizierte Wunden, Hautausschlag an den Händen
- Erkrankung im Haushalt (z. B. Norovirus)

> Wer krank ist, arbeitet **nicht** mit Lebensmitteln. Das schützt Gäste und Team – und ist gesetzlich vorgeschrieben.`,
`# Personal hygiene & health
⏱ about 4 minutes

## Hands are the biggest risk
Wash hands with soap for at least **20–30 seconds**, single-use towel:
- before starting work and after every break
- after the toilet, after coughing/sneezing/blowing your nose
- after raw meat, fish, eggs, vegetables with soil
- after rubbish, clearing dishes, money, your phone

## Clothing and jewellery
- Clean work clothes, only worn at work. Tie hair back, hairnet/cap in the kitchen.
- **No jewellery** on hands and forearms (exception: a plain wedding ring if house rules allow). No long or painted nails.
- Wounds on the hands: **blue plaster + disposable glove**.

## Duty to report – tell your manager immediately
- diarrhoea, vomiting, fever, jaundice
- infected or weeping wounds, skin rash on the hands
- illness at home (e.g. norovirus)

> If you are ill you do **not** work with food. This protects guests and the team – and it is a legal requirement.`),
    lesson('2. Temperaturen & Lagerung', '2. Temperatures & storage',
`# Temperaturen & Lagerung
⏱ ca. 4 Minuten

| Was | Temperatur |
|---|---|
| Kühlschrank allgemein | **max. +4 °C** (Hausregel; gesetzlich je nach Produkt bis +7 °C) |
| Frischfisch, Faschiertes | **0 bis +2 °C** |
| Tiefkühl | **–18 °C** oder kälter |
| Warmhalten (Buffet, Bain-Marie) | **mind. +65 °C** |
| Durcherhitzen | Kerntemperatur **mind. +72 °C** für 2 Minuten |

## Gefahrenzone +5 °C bis +65 °C
Hier vermehren sich Keime am schnellsten. Speisen nie länger als nötig darin lassen. Warmes rasch abkühlen (unter +10 °C in max. 2 Stunden), dann in den Kühlschrank.

## Lagerung
- **FIFO**: First in – first out. Ältestes nach vorne.
- Alles **beschriften**: Inhalt, Datum geöffnet/hergestellt, Name.
- Roh **unten**, verzehrfertig **oben**. Immer abgedeckt.
- Temperaturen laut Plan **messen und dokumentieren** (Temperaturliste). Abweichung → Leitung informieren, Ware sperren.`,
`# Temperatures & storage
⏱ about 4 minutes

| What | Temperature |
|---|---|
| Fridge in general | **max. +4 °C** (house rule; by law up to +7 °C depending on product) |
| Fresh fish, minced meat | **0 to +2 °C** |
| Frozen | **–18 °C** or colder |
| Hot holding (buffet, bain-marie) | **at least +65 °C** |
| Cooking through | core temperature **at least +72 °C** for 2 minutes |

## Danger zone +5 °C to +65 °C
Germs multiply fastest here. Never leave food in it longer than needed. Cool hot food quickly (below +10 °C within 2 hours max.), then into the fridge.

## Storage
- **FIFO**: first in – first out. Oldest to the front.
- **Label** everything: content, date opened/made, name.
- Raw at the **bottom**, ready-to-eat at the **top**. Always covered.
- **Measure and record** temperatures as planned (temperature log). Deviation → tell your manager, block the goods.`),
    lesson('3. Kreuzkontamination & Reinigung', '3. Cross-contamination & cleaning',
`# Kreuzkontamination & Reinigung
⏱ ca. 4 Minuten

## Kreuzkontamination vermeiden
- Getrennte Bretter und Messer (Farbcode): rot = rohes Fleisch, blau = Fisch, grün = Gemüse/Obst, gelb = Geflügel, weiß = Brot/Milchprodukte.
- Nach rohem Fleisch: Hände waschen, Brett und Messer reinigen.
- Gebrauchte Tücher nicht für saubere Flächen verwenden. Einwegtücher oder täglich frische Tücher.

## Reinigen und Desinfizieren
1. Grobschmutz entfernen
2. Reinigen (Reinigungsmittel, warmes Wasser)
3. Klarspülen
4. Desinfizieren (Einwirkzeit laut Etikett!)
5. Trocknen lassen

Reinigungsplan befolgen und abzeichnen. Reinigungsmittel nie in Lebensmittelbehälter umfüllen.

## Schädlinge
Spuren (Kot, angefressene Packungen, Insekten) **sofort melden**. Türen und Fenster mit Gitter geschlossen halten.`,
`# Cross-contamination & cleaning
⏱ about 4 minutes

## Avoid cross-contamination
- Separate boards and knives (colour code): red = raw meat, blue = fish, green = vegetables/fruit, yellow = poultry, white = bread/dairy.
- After raw meat: wash hands, clean board and knife.
- Never use dirty cloths on clean surfaces. Single-use cloths or fresh cloths every day.

## Clean and disinfect
1. Remove coarse dirt
2. Clean (detergent, warm water)
3. Rinse
4. Disinfect (contact time as on the label!)
5. Let dry

Follow and sign the cleaning plan. Never decant cleaning products into food containers.

## Pests
Report signs (droppings, gnawed packaging, insects) **immediately**. Keep doors and screened windows closed.`),
  ],
  exam: { passMark: 75, questions: [
    q('Wie lange sollen Hände mindestens gewaschen werden?', 'How long should you wash your hands at least?', ['5 Sekunden', '20–30 Sekunden', '2 Minuten'], ['5 seconds', '20–30 seconds', '2 minutes'], [1]),
    q('Was müssen Sie sofort der Leitung melden? (mehrere richtig)', 'What must you report to your manager immediately? (several correct)', ['Durchfall oder Erbrechen', 'Eitrige Wunde an der Hand', 'Müdigkeit nach Nachtdienst', 'Norovirus im eigenen Haushalt'], ['Diarrhoea or vomiting', 'Infected wound on your hand', 'Tiredness after a night shift', 'Norovirus at home'], [0, 1, 3]),
    q('Ab welcher Temperatur dürfen warme Speisen am Buffet gehalten werden?', 'At what temperature may hot food be held on the buffet?', ['mind. +45 °C', 'mind. +65 °C', 'mind. +100 °C'], ['at least +45 °C', 'at least +65 °C', 'at least +100 °C'], [1]),
    tf('Tiefkühlware muss bei –18 °C oder kälter gelagert werden.', 'Frozen goods must be stored at –18 °C or colder.', true),
    q('Wo lagern Sie rohes Fleisch im Kühlschrank?', 'Where do you store raw meat in the fridge?', ['Ganz oben', 'Unten, abgedeckt', 'Neben dem Salat'], ['At the top', 'At the bottom, covered', 'Next to the salad'], [1], 'Roh unten, damit nichts auf verzehrfertige Speisen tropft.', 'Raw at the bottom so nothing drips onto ready-to-eat food.'),
    q('Was bedeutet FIFO?', 'What does FIFO mean?', ['Zuerst geliefert, zuerst verbraucht', 'Frisch ist immer frisch', 'Nur Tiefkühlware verwenden'], ['First in, first out', 'Fresh is always fresh', 'Only use frozen goods'], [0]),
    tf('Ein Schneidebrett für rohes Geflügel darf ohne Reinigung für Salat verwendet werden, wenn es trocken aussieht.', 'A board used for raw poultry may be used for salad without cleaning if it looks dry.', false),
    q('Was ist beim Desinfizieren besonders wichtig?', 'What is especially important when disinfecting?', ['Die Einwirkzeit einhalten', 'Möglichst viel Mittel', 'Sofort abwischen'], ['Keep to the contact time', 'Use as much product as possible', 'Wipe off immediately'], [0]),
  ] },
};

const allergens = {
  key: 'cp-allergens', published: true, mandatory: true, validMonths: 36, departments: ['Gastronomie', 'Rezeption'],
  compliance: { area: 'allergens', law: T('Allergeninformationsverordnung BGBl. II Nr. 175/2014, VO (EU) 1169/2011', 'Allergen Information Regulation BGBl. II No. 175/2014, Regulation (EU) 1169/2011'), interval: T('alle 3 Jahre, Nachweis im Betrieb aufbewahren', 'every 3 years, keep proof on site') },
  title: T('Allergenschulung (Pflichtschulung)', 'Allergen training (mandatory training)'),
  description: T('Die 14 Hauptallergene mit Buchstabencodes, richtige Auskunft an Gäste, Kreuzkontakt und was im Notfall zu tun ist. Gilt 3 Jahre.', 'The 14 major allergens with letter codes, correct information for guests, cross-contact and what to do in an emergency. Valid for 3 years.'),
  lessons: [
    lesson('1. Die 14 Allergene (A–R)', '1. The 14 allergens (A–R)',
`# Die 14 Hauptallergene
⏱ ca. 4 Minuten

| Code | Allergen | Typische Quellen |
|---|---|---|
| **A** | Glutenhaltiges Getreide | Brot, Panier, Saucen, Bier |
| **B** | Krebstiere | Garnelen, Scampi |
| **C** | Eier | Mayonnaise, Teig, Panier |
| **D** | Fisch | Fischsauce, Worcestersauce |
| **E** | Erdnüsse | Satay, Müsli, Öl |
| **F** | Soja | Sojasauce, Tofu, Schokolade |
| **G** | Milch/Laktose | Butter, Sahne, Käse |
| **H** | Schalenfrüchte (Nüsse) | Pesto, Kuchen, Müsli |
| **L** | Sellerie | Suppen, Fonds, Gewürzmischungen |
| **M** | Senf | Dressings, Marinaden |
| **N** | Sesam | Brötchen, Hummus |
| **O** | Sulfite (>10 mg/kg) | Wein, Trockenobst |
| **P** | Lupinen | Lupinenmehl, Gebäck |
| **R** | Weichtiere | Muscheln, Tintenfisch |

Die Codes stehen auf Speisekarte, Buffetschildern und in der Allergenmappe.`,
`# The 14 major allergens
⏱ about 4 minutes

| Code | Allergen | Typical sources |
|---|---|---|
| **A** | Cereals containing gluten | bread, breadcrumbs, sauces, beer |
| **B** | Crustaceans | prawns, scampi |
| **C** | Eggs | mayonnaise, dough, breadcrumbs |
| **D** | Fish | fish sauce, Worcestershire sauce |
| **E** | Peanuts | satay, muesli, oil |
| **F** | Soy | soy sauce, tofu, chocolate |
| **G** | Milk/lactose | butter, cream, cheese |
| **H** | Tree nuts | pesto, cakes, muesli |
| **L** | Celery | soups, stocks, spice mixes |
| **M** | Mustard | dressings, marinades |
| **N** | Sesame | rolls, hummus |
| **O** | Sulphites (>10 mg/kg) | wine, dried fruit |
| **P** | Lupin | lupin flour, pastries |
| **R** | Molluscs | mussels, squid |

The codes are on the menu, buffet labels and in the allergen folder.`),
    lesson('2. Richtig Auskunft geben', '2. Giving correct information',
`# Richtig Auskunft geben
⏱ ca. 3 Minuten

Gäste dürfen **mündlich** informiert werden – dann muss eine **geschulte Person** im Dienst sein und die schriftliche Dokumentation (Allergenmappe/Rezepturen) muss vorliegen. Darauf muss die Karte hinweisen („Fragen Sie unser Personal").

## So antworten Sie
1. Zuhören und Allergie wiederholen: „Sie vertragen keine Nüsse – auch keine Spuren?"
2. In der **Allergenmappe** oder beim Küchenchef nachsehen. **Niemals raten.**
3. Klare Antwort: „Dieses Gericht enthält H (Schalenfrüchte)." oder „Ich bin nicht sicher – ich frage in der Küche."
4. Bestellung **deutlich markieren** und mündlich an die Küche weitergeben.
5. Das Gericht **separat** servieren, nicht mit anderen Tellern tragen.

> „Ich weiß es nicht, ich frage nach" ist immer richtig. „Da ist sicher nichts drin" ist nie richtig.`,
`# Giving correct information
⏱ about 3 minutes

Guests may be informed **orally** – then a **trained person** must be on duty and the written documentation (allergen folder/recipes) must exist. The menu must say so ("Please ask our staff").

## How to answer
1. Listen and repeat the allergy: "You can't have nuts – not even traces?"
2. Check the **allergen folder** or ask the head chef. **Never guess.**
3. Clear answer: "This dish contains H (tree nuts)." or "I'm not sure – I'll ask the kitchen."
4. **Mark the order clearly** and tell the kitchen as well.
5. Serve the dish **separately**, don't carry it with other plates.

> "I don't know, I'll check" is always right. "There's definitely nothing in it" is never right.`),
    lesson('3. Kreuzkontakt & Notfall', '3. Cross-contact & emergency',
`# Kreuzkontakt & Notfall
⏱ ca. 3 Minuten

## Kreuzkontakt am Buffet und in der Küche
- Eigene Zange/Löffel pro Schüssel. Schilder mit Codes neben jeder Speise.
- Nussige oder glutenhaltige Speisen nicht über andere Speisen reichen.
- Frittieröl wird geteilt? → Panierte Speisen = Gluten in allen frittierten Speisen.
- Bei Änderung der Rezeptur oder des Lieferanten: Allergenmappe **sofort** aktualisieren.

## Allergischer Schock – Anzeichen
Schwellung von Lippen/Zunge, Atemnot, Ausschlag, Schwindel, Übelkeit.

## Notfall
1. **Notruf 144** wählen.
2. Gast nicht allein lassen. Hat der Gast einen **Adrenalin-Autoinjektor**, beim Anwenden helfen.
3. Liegend lagern (bei Atemnot sitzend).
4. Leitung/Rezeption informieren, Rettung einweisen.`,
`# Cross-contact & emergency
⏱ about 3 minutes

## Cross-contact on the buffet and in the kitchen
- Own tongs/spoon per bowl. Labels with codes next to every dish.
- Don't pass nutty or gluten-containing food over other dishes.
- Shared frying oil? → breaded food = gluten in everything fried in it.
- When a recipe or supplier changes: update the allergen folder **immediately**.

## Anaphylaxis – signs
Swelling of lips/tongue, difficulty breathing, rash, dizziness, nausea.

## Emergency
1. Call **144** (Austrian ambulance).
2. Don't leave the guest alone. If the guest has an **adrenaline auto-injector**, help them use it.
3. Lay them down (sitting up if they struggle to breathe).
4. Inform the manager/front desk, guide the ambulance in.`),
  ],
  exam: { passMark: 75, questions: [
    q('Wie viele Hauptallergene müssen gekennzeichnet werden?', 'How many major allergens must be declared?', ['7', '14', '21'], ['7', '14', '21'], [1]),
    q('Wofür steht der Code „G"?', 'What does code "G" stand for?', ['Gluten', 'Milch/Laktose', 'Senf'], ['Gluten', 'Milk/lactose', 'Mustard'], [1]),
    q('Wofür steht der Code „A"?', 'What does code "A" stand for?', ['Glutenhaltiges Getreide', 'Erdnüsse', 'Sellerie'], ['Cereals containing gluten', 'Peanuts', 'Celery'], [0]),
    q('Ein Gast fragt, ob das Dessert Nüsse enthält. Sie sind nicht sicher. Was tun Sie?', 'A guest asks if the dessert contains nuts. You are not sure. What do you do?', ['„Nein, sicher nicht."', 'In der Allergenmappe nachsehen oder die Küche fragen', 'Dem Gast ein anderes Dessert empfehlen, ohne nachzusehen'], ['"No, definitely not."', 'Check the allergen folder or ask the kitchen', 'Recommend another dessert without checking'], [1]),
    tf('Bei mündlicher Allergeninformation muss eine geschulte Person im Dienst sein.', 'When allergen information is given orally, a trained person must be on duty.', true),
    q('Wie oft muss die Allergenschulung laut WKO-Merkblättern wiederholt werden?', 'How often must allergen training be repeated according to WKO guidance?', ['Jedes Jahr', 'Alle 3 Jahre', 'Nie'], ['Every year', 'Every 3 years', 'Never'], [1]),
    q('Welche Anzeichen deuten auf einen allergischen Schock? (mehrere richtig)', 'Which signs point to anaphylaxis? (several correct)', ['Schwellung der Lippen', 'Atemnot', 'Großer Hunger', 'Ausschlag'], ['Swollen lips', 'Difficulty breathing', 'Feeling very hungry', 'Rash'], [0, 1, 3]),
    q('Welche Notrufnummer wählen Sie für die Rettung in Österreich?', 'Which number do you call for an ambulance in Austria?', ['122', '133', '144'], ['122', '133', '144'], [2], '122 Feuerwehr, 133 Polizei, 144 Rettung, 112 Euro-Notruf.', '122 fire brigade, 133 police, 144 ambulance, 112 European emergency number.'),
  ] },
};

const fire = {
  key: 'cp-fire', published: true, mandatory: true, validMonths: 12, departments: ALL,
  compliance: { area: 'fire', law: T('ASchG §25, AStV, TRVB O 119 / Brandschutzordnung des Hauses', 'ASchG §25, AStV, TRVB O 119 / house fire safety rules'), interval: T('jährlich, plus Übung laut Bescheid', 'every year, plus drills as required by the permit') },
  title: T('Brandschutz-Unterweisung', 'Fire safety briefing'),
  description: T('Brände verhindern, Alarm schlagen, Gäste evakuieren und den Feuerlöscher richtig einsetzen. Für alle Mitarbeitenden.', 'Prevent fires, raise the alarm, evacuate guests and use an extinguisher correctly. For all staff.'),
  lessons: [
    lesson('1. Brände verhindern', '1. Preventing fires',
`# Brände verhindern
⏱ ca. 3 Minuten

- **Fluchtwege und Notausgänge immer frei** – keine Wäschewagen, Kartons, Room-Service-Tabletts.
- **Brandschutztüren nie verkeilen.** Sie müssen von selbst schließen.
- Defekte Geräte und Kabel sofort melden, nicht weiterverwenden.
- Fettfilter in der Küche nach Plan reinigen. Fritteuse nie unbeaufsichtigt.
- Rauchen nur in markierten Bereichen. Kerzen nur mit Freigabe und Aufsicht.
- Wissen, wo **Feuerlöscher, Brandmelder (Druckknopf) und Sammelplatz** sind.`,
`# Preventing fires
⏱ about 3 minutes

- **Escape routes and emergency exits always clear** – no linen trolleys, boxes or room-service trays.
- **Never wedge fire doors open.** They must close by themselves.
- Report faulty appliances and cables immediately, stop using them.
- Clean kitchen grease filters as scheduled. Never leave a fryer unattended.
- Smoking only in marked areas. Candles only with approval and supervision.
- Know where the **extinguishers, manual call points and assembly point** are.`),
    lesson('2. Im Brandfall: Alarmieren – Retten – Löschen', '2. In a fire: alarm – rescue – extinguish',
`# Im Brandfall
⏱ ca. 4 Minuten

## 1. Alarmieren
Druckknopfmelder betätigen, **Feuerwehr 122** anrufen (Rezeption übernimmt laut Alarmplan). Ruhig sprechen: *Wo? Was brennt? Personen in Gefahr?*

## 2. Retten
- Gäste und Kolleg:innen warnen, zum **Sammelplatz** führen. **Keine Aufzüge.**
- Rezeption druckt/nimmt die **Liste der Gäste im Haus** mit und meldet der Feuerwehr, wer fehlt.
- Gäste mit eingeschränkter Mobilität: zum geschützten Treppenhaus begleiten, Feuerwehr informieren.
- Türen hinter sich schließen (nicht absperren).

## 3. Löschen – nur wenn es sicher ist
Nur Entstehungsbrände, mit freiem Rückweg. Fettbrand **nie mit Wasser** – Deckel drauf oder Fettbrandlöscher (Klasse F).`,
`# In a fire
⏱ about 4 minutes

## 1. Raise the alarm
Press the manual call point, call the **fire brigade on 122** (front desk does this according to the alarm plan). Speak calmly: *Where? What is burning? Anyone in danger?*

## 2. Rescue
- Warn guests and colleagues, lead them to the **assembly point**. **No lifts.**
- Front desk prints/takes the **in-house guest list** and tells the fire brigade who is missing.
- Guests with limited mobility: take them to the protected staircase, tell the fire brigade.
- Close doors behind you (don't lock them).

## 3. Extinguish – only if it is safe
Only small, starting fires, with a clear way back. Never use **water on a fat fire** – put a lid on it or use a class F extinguisher.`),
    lesson('3. Feuerlöscher richtig benutzen', '3. Using an extinguisher',
`# Feuerlöscher richtig benutzen
⏱ ca. 3 Minuten

1. Sicherung ziehen, kurz Probe-Spritzen.
2. **Mit dem Wind** und von vorne nach hinten löschen.
3. **Stoßweise** löschen, auf die Glut zielen, nicht in die Flammen.
4. Mehrere Löscher **gleichzeitig** einsetzen, nicht nacheinander.
5. Nach dem Löschen: Brandstelle beobachten, Rückzündung möglich. Benutzten Löscher melden.

| Brandklasse | Was brennt | Löscher |
|---|---|---|
| A | Holz, Papier, Textilien | Wasser, Schaum, Pulver |
| B | Flüssigkeiten (Benzin, Lacke) | Schaum, Pulver, CO₂ |
| F | Speiseöl/-fett | Fettbrandlöscher |
| Elektro | Geräte | CO₂ |`,
`# Using an extinguisher
⏱ about 3 minutes

1. Pull the pin, give a short test spray.
2. Fight the fire **with the wind** behind you, from front to back.
3. Use **short bursts**, aim at the base, not the flames.
4. Use several extinguishers **at the same time**, not one after another.
5. Afterwards: watch the spot, it can reignite. Report the used extinguisher.

| Class | What burns | Extinguisher |
|---|---|---|
| A | wood, paper, textiles | water, foam, powder |
| B | liquids (petrol, paint) | foam, powder, CO₂ |
| F | cooking oil/fat | fat fire extinguisher |
| Electrical | appliances | CO₂ |`),
  ],
  exam: { passMark: 75, questions: [
    q('Welche Nummer hat die Feuerwehr in Österreich?', 'What is the fire brigade number in Austria?', ['122', '133', '144'], ['122', '133', '144'], [0]),
    q('Richtige Reihenfolge im Brandfall?', 'Correct order in a fire?', ['Löschen – Retten – Alarmieren', 'Alarmieren – Retten – Löschen', 'Retten – Löschen – Alarmieren'], ['Extinguish – rescue – alarm', 'Alarm – rescue – extinguish', 'Rescue – extinguish – alarm'], [1]),
    tf('Brandschutztüren dürfen mit einem Keil offen gehalten werden, wenn viel los ist.', 'Fire doors may be wedged open when it is busy.', false),
    q('Womit löschen Sie einen Fettbrand in der Pfanne?', 'How do you put out a fat fire in a pan?', ['Mit Wasser', 'Deckel drauf oder Fettbrandlöscher', 'Mit einem nassen Handtuch wedeln'], ['With water', 'Put a lid on it or use a fat fire extinguisher', 'Wave a wet towel at it'], [1]),
    tf('Bei Feueralarm benutzen Gäste den Aufzug, damit es schneller geht.', 'During a fire alarm guests use the lift to be faster.', false),
    q('Was nimmt die Rezeption bei einer Evakuierung mit?', 'What does the front desk take during an evacuation?', ['Die Liste der Gäste im Haus', 'Die Kasse', 'Die Schlüsselkarten-Maschine'], ['The in-house guest list', 'The cash drawer', 'The key card machine'], [0]),
    q('Wie setzen Sie einen Feuerlöscher ein? (mehrere richtig)', 'How do you use an extinguisher? (several correct)', ['Stoßweise löschen', 'Mit dem Wind im Rücken', 'Direkt in die Flammenspitzen zielen', 'Mehrere Löscher gleichzeitig'], ['In short bursts', 'With the wind behind you', 'Aim at the tips of the flames', 'Several extinguishers at once'], [0, 1, 3]),
  ] },
};

const safety = {
  key: 'cp-safety', published: true, mandatory: true, validMonths: 12, departments: ALL,
  compliance: { area: 'safety', law: T('ArbeitnehmerInnenschutzgesetz (ASchG) §14 Unterweisung', 'Austrian Employee Protection Act (ASchG) §14 instruction'), interval: T('bei Eintritt, bei Änderungen und regelmäßig (meist jährlich)', 'on hiring, after changes and regularly (usually every year)') },
  title: T('Arbeitssicherheit – Unterweisung nach ASchG', 'Workplace safety – instruction under ASchG'),
  description: T('Pflicht-Unterweisung bei Eintritt: Rutschen und Stolpern, Heben und Tragen, Chemikalien, Messer und Maschinen, Erste Hilfe und Unfallmeldung.', 'Mandatory instruction when you start: slips and trips, lifting and carrying, chemicals, knives and machines, first aid and accident reporting.'),
  lessons: [
    lesson('1. Rutschen, Stolpern, Heben', '1. Slips, trips, lifting',
`# Rutschen, Stolpern, Heben
⏱ ca. 4 Minuten

**Stürze sind der häufigste Arbeitsunfall in Hotels.**
- Rutschfeste, geschlossene Schuhe tragen.
- Nasse Böden sofort aufwischen und mit **Warnschild** kennzeichnen.
- Kabel, Wäsche, Kartons nicht auf Wegen liegen lassen. Licht einschalten.
- Auf Treppen den Handlauf benutzen, nichts tragen, das die Sicht verdeckt.

## Heben und Tragen
- Last nah am Körper, **aus den Beinen** heben, Rücken gerade, nicht verdrehen.
- Schwere oder sperrige Lasten (Matratzen, Getränkekisten) **zu zweit** oder mit Rollwagen.
- Wäschewagen schieben statt ziehen.`,
`# Slips, trips, lifting
⏱ about 4 minutes

**Falls are the most common accident in hotels.**
- Wear closed, non-slip shoes.
- Mop wet floors immediately and put up a **warning sign**.
- Don't leave cables, linen or boxes on walkways. Switch the light on.
- Use the handrail on stairs, don't carry things that block your view.

## Lifting and carrying
- Keep the load close, **lift with your legs**, back straight, don't twist.
- Heavy or bulky loads (mattresses, crates of drinks) **with two people** or a trolley.
- Push linen trolleys, don't pull them.`),
    lesson('2. Chemikalien, Messer, Maschinen', '2. Chemicals, knives, machines',
`# Chemikalien, Messer, Maschinen
⏱ ca. 4 Minuten

## Reinigungschemikalien
- **Sicherheitsdatenblatt** und Etikett beachten (Gefahrensymbole). Dosierung laut Plan.
- **Niemals mischen** – Chlor + Säure (z. B. WC-Reiniger) bildet giftiges Gas.
- Handschuhe und bei Bedarf Schutzbrille tragen. Nur in Originalbehältern aufbewahren.
- Spritzer ins Auge: **15 Minuten mit Wasser spülen**, dann Arzt.

## Messer und Maschinen
- Scharfe Messer sind sicherer. Messer nie ins Spülwasser legen.
- Aufschnittmaschine nur nach Einschulung, Restehalter benutzen, zum Reinigen **Stecker ziehen**.
- Schutzeinrichtungen nie entfernen oder überbrücken.`,
`# Chemicals, knives, machines
⏱ about 4 minutes

## Cleaning chemicals
- Follow the **safety data sheet** and label (hazard symbols). Dose as planned.
- **Never mix** – chlorine + acid (e.g. toilet cleaner) creates toxic gas.
- Wear gloves and goggles where needed. Keep only in original containers.
- Splash in the eye: **rinse with water for 15 minutes**, then see a doctor.

## Knives and machines
- Sharp knives are safer. Never put knives in the washing-up water.
- Slicer only after training, use the food holder, **unplug** to clean.
- Never remove or bypass safety guards.`),
    lesson('3. Erste Hilfe & Unfälle melden', '3. First aid & reporting accidents',
`# Erste Hilfe & Unfälle melden
⏱ ca. 3 Minuten

- Wissen, **wo der Erste-Hilfe-Kasten** ist und wer die **Ersthelfer:innen** im Dienst sind (Aushang).
- Notruf **144**, Euro-Notruf **112**.
- **Jeden Unfall melden** – auch kleine Schnitte. Eintrag ins Verbandbuch.
- Unfälle mit mehr als 3 Tagen Arbeitsunfähigkeit meldet der Betrieb an die **AUVA**.
- Beinahe-Unfälle melden hilft, den nächsten Unfall zu verhindern.

## Ihre Rechte und Pflichten
- Sie müssen Schutzausrüstung benutzen und Gefahren melden.
- Bei unmittelbarer, erheblicher Gefahr dürfen Sie den Gefahrenbereich verlassen.
- Fragen zur Sicherheit: Sicherheitsvertrauensperson oder Leitung.`,
`# First aid & reporting accidents
⏱ about 3 minutes

- Know **where the first-aid kit is** and who the **first aiders** on duty are (notice board).
- Ambulance **144**, European emergency number **112**.
- **Report every accident** – even small cuts. Write it in the first-aid log.
- Accidents with more than 3 days off work are reported by the hotel to the **AUVA**.
- Reporting near misses helps prevent the next accident.

## Your rights and duties
- You must use protective equipment and report hazards.
- In immediate, serious danger you may leave the danger area.
- Safety questions: the safety representative or your manager.`),
  ],
  exam: { passMark: 75, questions: [
    q('Was ist der häufigste Arbeitsunfall im Hotel?', 'What is the most common accident in hotels?', ['Verbrennungen', 'Stürze durch Rutschen und Stolpern', 'Stromschläge'], ['Burns', 'Falls from slips and trips', 'Electric shocks'], [1]),
    tf('Chlorreiniger und saurer WC-Reiniger dürfen gemischt werden, um besser zu reinigen.', 'Chlorine cleaner and acidic toilet cleaner may be mixed to clean better.', false, 'Dabei entsteht giftiges Chlorgas.', 'This creates toxic chlorine gas.'),
    q('Wie heben Sie eine schwere Kiste richtig?', 'How do you lift a heavy box correctly?', ['Aus dem Rücken mit gestreckten Beinen', 'Aus den Beinen, Last nah am Körper', 'Mit verdrehtem Oberkörper'], ['From the back with straight legs', 'With the legs, load close to the body', 'Twisting your upper body'], [1]),
    q('Chemikalie ins Auge gespritzt – was zuerst?', 'Chemical splashed in the eye – what first?', ['Auge reiben', '15 Minuten mit Wasser spülen', 'Abwarten'], ['Rub the eye', 'Rinse with water for 15 minutes', 'Wait and see'], [1]),
    tf('Auch kleine Schnittverletzungen werden gemeldet und eingetragen.', 'Even small cuts are reported and recorded.', true),
    q('Was tun Sie vor dem Reinigen der Aufschnittmaschine?', 'What do you do before cleaning the slicer?', ['Stecker ziehen', 'Auf langsamste Stufe stellen', 'Nichts Besonderes'], ['Unplug it', 'Set it to the slowest speed', 'Nothing special'], [0]),
    q('Wann muss nach ASchG §14 unterwiesen werden? (mehrere richtig)', 'When must instruction take place under ASchG §14? (several correct)', ['Bei Arbeitsbeginn', 'Bei neuen Geräten oder Aufgaben', 'Nach einem Unfall', 'Nur wenn der Gast es verlangt'], ['When starting work', 'With new equipment or tasks', 'After an accident', 'Only if a guest asks'], [0, 1, 2]),
  ] },
};

const gdpr = {
  key: 'cp-gdpr', published: true, mandatory: true, validMonths: 24, departments: ALL,
  compliance: { area: 'gdpr', law: T('DSGVO Art. 29 & 32, DSG §6 Datengeheimnis', 'GDPR Art. 29 & 32, Austrian DSG §6 data secrecy'), interval: T('bei Eintritt, Auffrischung alle 2 Jahre empfohlen', 'on hiring, refresher every 2 years recommended') },
  title: T('Datenschutz & Datengeheimnis (alle Mitarbeitenden)', 'Data protection & confidentiality (all staff)'),
  description: T('Was sind personenbezogene Daten, Datengeheimnis nach §6 DSG, sichere Arbeitsweise und was bei einer Datenpanne zu tun ist.', 'What personal data is, data secrecy under §6 DSG, working securely and what to do in a data breach.'),
  lessons: [
    lesson('1. Personenbezogene Daten & Datengeheimnis', '1. Personal data & confidentiality',
`# Personenbezogene Daten & Datengeheimnis
⏱ ca. 3 Minuten

**Personenbezogen** ist alles, was auf eine Person schließen lässt: Name, Zimmernummer, Anreisedatum, Kfz-Kennzeichen, Ausweis, Kreditkarte, Allergien, Fotos, Videos.

**Besonders schützenswert:** Gesundheit (Allergien, Behinderung), Religion, Herkunft.

## Datengeheimnis (§6 DSG)
- Sie dürfen Daten nur für Ihre Aufgabe verwenden und an niemanden weitergeben, der sie nicht braucht – **auch nicht nach Ende des Dienstverhältnisses**.
- Keine Gästedaten an Freund:innen, Presse, Social Media. Keine Fotos von Gästen oder Bildschirmen.
- Promis im Haus? Kein Wort nach außen.`,
`# Personal data & confidentiality
⏱ about 3 minutes

**Personal data** is anything that identifies a person: name, room number, arrival date, number plate, ID, credit card, allergies, photos, videos.

**Especially sensitive:** health (allergies, disability), religion, ethnic origin.

## Data secrecy (§6 DSG)
- You may only use data for your job and pass it on to no one who doesn't need it – **even after you leave the company**.
- No guest data to friends, the press or social media. No photos of guests or screens.
- A celebrity in the house? Not a word outside.`),
    lesson('2. Sicher arbeiten', '2. Working securely',
`# Sicher arbeiten
⏱ ca. 3 Minuten

- **Bildschirm sperren** (Windows + L), wenn Sie den Platz verlassen.
- Eigene Passwörter, nie teilen, nicht auf Zettel kleben.
- Zimmernummer **nie laut** sagen, sondern zeigen oder aufschreiben.
- Telefon: keine Auskunft, ob ein Gast im Haus ist – Anruf ins Zimmer verbinden oder Nachricht aufnehmen.
- Ausdrucke mit Gästedaten in den **Datenschutz-Container**, nicht in den Papierkorb.
- Gefundene USB-Sticks nicht anstecken. Verdächtige E-Mails (Phishing) nicht öffnen, sondern melden.
- Housekeeping: Dokumente im Zimmer nicht lesen oder fotografieren.`,
`# Working securely
⏱ about 3 minutes

- **Lock the screen** (Windows + L) when you leave your desk.
- Own passwords, never share them, never stick them on a note.
- **Never say room numbers out loud** – show or write them down.
- Phone: don't confirm whether a guest is staying – put the call through or take a message.
- Printouts with guest data go in the **confidential waste bin**, not the normal bin.
- Don't plug in USB sticks you find. Don't open suspicious e-mails (phishing) – report them.
- Housekeeping: don't read or photograph documents in guest rooms.`),
    lesson('3. Datenpanne – sofort melden', '3. Data breach – report immediately',
`# Datenpanne – sofort melden
⏱ ca. 2 Minuten

Beispiele: E-Mail an falschen Gast, verlorener Ausdruck der Anreiseliste, gestohlenes Handy mit Dienst-E-Mails, Phishing-Link angeklickt.

1. **Sofort** der Leitung / Datenschutzkoordination melden – nicht vertuschen.
2. Nichts löschen, Beweise sichern.
3. Das Hotel muss schwere Pannen binnen **72 Stunden** der Datenschutzbehörde melden – darum zählt jede Minute.

> Fehler passieren. Wer sie sofort meldet, hilft – wer sie verschweigt, macht sie groß.`,
`# Data breach – report immediately
⏱ about 2 minutes

Examples: e-mail sent to the wrong guest, lost printout of the arrivals list, stolen phone with work e-mail, clicked a phishing link.

1. Report it **immediately** to your manager / data protection contact – don't cover it up.
2. Don't delete anything, keep the evidence.
3. The hotel must report serious breaches to the data protection authority within **72 hours** – so every minute counts.

> Mistakes happen. Reporting them straight away helps – hiding them makes them bigger.`),
  ],
  exam: { passMark: 75, questions: [
    q('Was ist ein personenbezogenes Datum? (mehrere richtig)', 'Which of these is personal data? (several correct)', ['Zimmernummer eines Gastes', 'Kfz-Kennzeichen', 'Öffnungszeiten des Restaurants', 'Allergie eines Gastes'], ['A guest\'s room number', 'A number plate', 'Restaurant opening hours', 'A guest\'s allergy'], [0, 1, 3]),
    tf('Das Datengeheimnis gilt auch nach Ende des Dienstverhältnisses.', 'Data secrecy still applies after you leave the company.', true),
    q('Ein Anrufer fragt, ob Herr Müller bei Ihnen wohnt. Was tun Sie?', 'A caller asks whether Mr Müller is staying with you. What do you do?', ['„Ja, Zimmer 214."', 'Weder bestätigen noch verneinen, anbieten zu verbinden oder eine Nachricht aufzunehmen', '„Ja, aber er ist gerade nicht da."'], ['"Yes, room 214."', 'Neither confirm nor deny, offer to put the call through or take a message', '"Yes, but he\'s out right now."'], [1]),
    q('Sie haben eine Rechnung an den falschen Gast gemailt. Was tun Sie?', 'You e-mailed an invoice to the wrong guest. What do you do?', ['Nichts, merkt keiner', 'Sofort der Leitung melden', 'Die E-Mail im Postausgang löschen'], ['Nothing, nobody will notice', 'Report it to your manager immediately', 'Delete the e-mail from the sent folder'], [1]),
    q('Binnen welcher Frist muss das Hotel eine schwere Datenpanne der Behörde melden?', 'Within what time must the hotel report a serious data breach to the authority?', ['24 Stunden', '72 Stunden', '30 Tage'], ['24 hours', '72 hours', '30 days'], [1]),
    tf('Ausdrucke mit Gästedaten dürfen in den normalen Papierkorb.', 'Printouts with guest data may go in the normal bin.', false),
  ] },
};

/* ------------------------------------------------------------------ */
/* Micro-lessons (3–5 minutes, phone-friendly, QR code at workstation) */
/* ------------------------------------------------------------------ */
const micro = (key, dep, tDe, tEn, dDe, dEn, bodyDe, bodyEn, questions) => ({
  key, micro: true, published: true, mandatory: false, validMonths: 0, departments: [dep],
  title: T(tDe, tEn), description: T(dDe, dEn), lessons: [lesson(tDe, tEn, bodyDe, bodyEn)], exam: { passMark: 67, questions },
});

const MICRO = [
  micro('mi-buffet', 'Gastronomie', 'Frühstücksbuffet aufbauen', 'Setting up the breakfast buffet', 'Reihenfolge, Temperaturen und Allergenschilder – in 5 Minuten.', 'Order, temperatures and allergen labels – in 5 minutes.',
`# Frühstücksbuffet aufbauen
⏱ 5 Minuten · 📍 am Buffet

## Reihenfolge (Gastfluss)
1. **Teller & Besteck** am Anfang, Tassen bei der Kaffeestation.
2. **Brot & Gebäck** mit Schneidebrett, Messer und Brotkorb-Zange.
3. **Kalte Seite**: Wurst, Käse, Lachs (auf Eis/Kühlplatte, **max. +7 °C**), Butter, Aufstriche.
4. **Müsli, Joghurt, Obst** – Milch gekühlt.
5. **Warme Seite**: Eier, Speck, Würstel in Chafing Dishes, **mind. +65 °C**.
6. **Säfte & Kaffeestation** am Ende, damit sich niemand staut.

## Checkliste vor Öffnung
- [ ] Jede Speise hat ein **Schild mit Allergencodes** (A–R)
- [ ] Jede Schüssel hat **eigene Zange/Löffel**
- [ ] Temperatur kalt und warm gemessen und eingetragen
- [ ] Spuckschutz sauber, Tücher frisch
- [ ] Nachschub vorbereitet, leere Platten nie stehen lassen

**Tipp:** Kleine Platten öfter nachfüllen statt großer Platten – frischer und weniger Abfall.`,
`# Setting up the breakfast buffet
⏱ 5 minutes · 📍 at the buffet

## Order (guest flow)
1. **Plates & cutlery** at the start, cups at the coffee station.
2. **Bread & pastries** with board, knife and tongs.
3. **Cold side**: cold cuts, cheese, salmon (on ice/cold plate, **max. +7 °C**), butter, spreads.
4. **Cereal, yoghurt, fruit** – milk chilled.
5. **Hot side**: eggs, bacon, sausages in chafing dishes, **at least +65 °C**.
6. **Juices & coffee station** at the end so nobody queues.

## Checklist before opening
- [ ] Every dish has a **label with allergen codes** (A–R)
- [ ] Every bowl has its **own tongs/spoon**
- [ ] Cold and hot temperatures measured and recorded
- [ ] Sneeze guard clean, fresh cloths
- [ ] Refills ready, never leave empty platters out

**Tip:** refill small platters more often instead of big ones – fresher and less waste.`,
    [q('Wie warm müssen warme Speisen am Buffet mindestens sein?', 'How hot must hot food on the buffet be at least?', ['+45 °C', '+65 °C', '+90 °C'], ['+45 °C', '+65 °C', '+90 °C'], [1]),
     tf('Jede Speise am Buffet braucht ein Schild mit Allergencodes.', 'Every dish on the buffet needs a label with allergen codes.', true),
     q('Wohin kommt die Kaffeestation?', 'Where does the coffee station go?', ['Ganz an den Anfang', 'Ans Ende, damit es keinen Stau gibt', 'Mitten zwischen kalt und warm'], ['At the very start', 'At the end so there is no queue', 'Between cold and hot'], [1])]),
  micro('mi-table', 'Gastronomie', 'Tisch eindecken (Frühstück & Abend)', 'Laying a table (breakfast & dinner)', 'Grundgedeck, Gläser und Abstände nach Hotelstandard.', 'Basic cover, glasses and spacing to hotel standard.',
`# Tisch eindecken
⏱ 4 Minuten · 📍 im Restaurant

## Grundgedeck
- Teller/Platzteller **2 cm** von der Tischkante, Logo oben.
- **Gabel links, Messer rechts** (Schneide zum Teller), Löffel rechts neben dem Messer.
- Dessertbesteck **oberhalb** des Tellers: Löffel Griff nach rechts, Gabel Griff nach links.
- Brotteller links, Buttermesser rechts auf dem Brotteller.
- **Wasserglas** über der Messerspitze, Weinglas rechts daneben.
- Serviette mittig oder links, sauber gefaltet.

## Frühstück
Frühstücksteller, Messer + Gabel, Kaffeetasse mit Untertasse und Löffel rechts, Henkel auf 4 Uhr.

## Vor dem Service prüfen
- [ ] Gläser und Besteck **polieren**, gegen das Licht halten
- [ ] Tisch wackelt nicht, Stühle gerade
- [ ] Salz, Pfeffer, Zucker voll
- [ ] Gedecke in einer Linie zum Nachbartisch`,
`# Laying a table
⏱ 4 minutes · 📍 in the restaurant

## Basic cover
- Plate/charger **2 cm** from the table edge, logo at the top.
- **Fork left, knife right** (blade facing the plate), spoon right of the knife.
- Dessert cutlery **above** the plate: spoon handle to the right, fork handle to the left.
- Bread plate left, butter knife on the right side of the bread plate.
- **Water glass** above the knife tip, wine glass to its right.
- Napkin in the middle or on the left, neatly folded.

## Breakfast
Breakfast plate, knife + fork, coffee cup with saucer and spoon on the right, handle at 4 o'clock.

## Check before service
- [ ] **Polish** glasses and cutlery, hold them to the light
- [ ] Table doesn't wobble, chairs straight
- [ ] Salt, pepper, sugar full
- [ ] Covers in line with the next table`,
    [q('Wo liegt das Messer?', 'Where does the knife go?', ['Links, Schneide nach außen', 'Rechts, Schneide zum Teller', 'Über dem Teller'], ['Left, blade facing out', 'Right, blade facing the plate', 'Above the plate'], [1]),
     q('Wo steht das Wasserglas?', 'Where does the water glass go?', ['Über der Messerspitze', 'Links über der Gabel', 'Neben dem Brotteller'], ['Above the knife tip', 'Left above the fork', 'Next to the bread plate'], [0]),
     tf('Der Teller steht etwa 2 cm von der Tischkante entfernt.', 'The plate sits about 2 cm from the table edge.', true)]),
  micro('mi-coffee', 'Gastronomie', 'Kaffeemaschine abends reinigen', 'Cleaning the coffee machine at night', 'Brühgruppe, Milchsystem und Tropfschale – sicher und hygienisch.', 'Brew group, milk system and drip tray – safe and hygienic.',
`# Kaffeemaschine abends reinigen
⏱ 4 Minuten · 📍 an der Kaffeestation

1. **Milch** aus dem Kühlschrank-Behälter nehmen, Rest entsorgen (nicht zurückschütten!).
2. **Milchsystem-Reinigung** starten (Programm laut Gerät), Reiniger einsetzen. Nur das vorgesehene Mittel.
3. **Brühgruppe**: Reinigungstablette einlegen, Programm starten. Bei Siebträgern: Blindsieb und Rückspülen.
4. **Tropfschale, Satzbehälter** leeren, mit warmem Wasser reinigen, trocknen.
5. Außen und Dampflanze mit **eigenem Tuch** abwischen (Tuch nicht für andere Flächen!).
6. Reinigung in der **Liste abzeichnen**.

Achtung: Heißer Dampf – Hände weg von Auslauf und Dampflanze während des Programms. Handschuhe beim Reiniger.`,
`# Cleaning the coffee machine at night
⏱ 4 minutes · 📍 at the coffee station

1. Take the **milk** out of the fridge container, throw the rest away (never pour it back!).
2. Start the **milk system cleaning** (program as per machine), insert the cleaner. Only the intended product.
3. **Brew group**: insert a cleaning tablet, start the program. With portafilters: blind filter and backflush.
4. Empty the **drip tray and grounds container**, clean with warm water, dry.
5. Wipe the outside and steam wand with **its own cloth** (don't use it on other surfaces!).
6. **Sign off** the cleaning in the log.

Caution: hot steam – keep your hands away from the spout and steam wand while the program runs. Gloves for the cleaner.`,
    [tf('Milchreste aus dem Behälter dürfen zurück in die Packung.', 'Leftover milk from the container may go back into the carton.', false),
     q('Was machen Sie zum Schluss?', 'What do you do at the end?', ['Reinigung in der Liste abzeichnen', 'Maschine ausstecken und vergessen', 'Neue Milch einfüllen'], ['Sign off the cleaning in the log', 'Unplug and forget', 'Fill in new milk'], [0]),
     q('Womit wischen Sie die Dampflanze ab?', 'What do you wipe the steam wand with?', ['Mit dem Tuch für die Tische', 'Mit einem eigenen Tuch nur dafür', 'Mit der Schürze'], ['The table cloth', 'Its own cloth only for that', 'Your apron'], [1])]),
  micro('mi-allergen-order', 'Gastronomie', 'Allergie-Bestellung richtig aufnehmen', 'Taking an allergy order correctly', 'In 4 Schritten vom Gast über die Küche zurück an den Tisch.', 'In 4 steps from the guest to the kitchen and back to the table.',
`# Allergie-Bestellung richtig aufnehmen
⏱ 3 Minuten · 📍 im Service

1. **Nachfragen und wiederholen:** „Sie vertragen kein Gluten – auch keine Spuren?"
2. **Nachsehen**, nicht raten: Allergenmappe oder Küchenchef.
3. **Markieren**: Bon mit „ALLERGIE: A" (Code) und zusätzlich **mündlich** an die Küche.
4. **Separat servieren**: Teller einzeln tragen, beim Gast bestätigen: „Ihr Gericht ohne Gluten."

Wenn die Küche es nicht sicher zubereiten kann: **ehrlich sagen** und Alternative anbieten.`,
`# Taking an allergy order correctly
⏱ 3 minutes · 📍 in service

1. **Ask and repeat:** "You can't have gluten – not even traces?"
2. **Check**, don't guess: allergen folder or head chef.
3. **Mark it**: ticket with "ALLERGY: A" (code) and also tell the kitchen **in person**.
4. **Serve separately**: carry the plate on its own, confirm with the guest: "Your dish without gluten."

If the kitchen can't prepare it safely: **say so honestly** and offer an alternative.`,
    [q('Was tun Sie, wenn Sie nicht wissen, ob ein Gericht Nüsse enthält?', 'What do you do if you don\'t know whether a dish contains nuts?', ['Raten', 'In der Allergenmappe nachsehen oder Küche fragen', 'Dem Gast sagen, er soll es probieren'], ['Guess', 'Check the allergen folder or ask the kitchen', 'Tell the guest to try it'], [1]),
     tf('Eine Allergie-Bestellung wird auf dem Bon markiert und zusätzlich mündlich weitergegeben.', 'An allergy order is marked on the ticket and also passed on in person.', true),
     q('Wie servieren Sie das Allergie-Gericht?', 'How do you serve the allergy dish?', ['Zusammen mit allen anderen Tellern', 'Separat und mit Bestätigung beim Gast', 'Vom Kollegen, der gerade frei ist, ohne Info'], ['Together with all other plates', 'Separately and confirmed with the guest', 'By whoever is free, without info'], [1])]),
  micro('mi-room', 'Housekeeping', 'Abreisezimmer reinigen in 9 Schritten', 'Cleaning a departure room in 9 steps', 'Die feste Reihenfolge spart Zeit und vergisst nichts.', 'A fixed order saves time and forgets nothing.',
`# Abreisezimmer reinigen in 9 Schritten
⏱ 5 Minuten · 📍 am Zimmerwagen

1. **Anklopfen, „Housekeeping"** sagen, warten, nochmal klopfen. Tür offen lassen, Wagen vor die Tür.
2. **Lüften**, Licht und Vorhänge auf, Mängel ansehen (kaputt? Fundsache?).
3. **Müll und Geschirr** raus, Fundsachen sofort erfassen.
4. **Bett abziehen**, Wäsche in den Wäschesack, nie auf den Boden.
5. **Bad**: WC-Reiniger einwirken lassen, dann Dusche/Wanne, Waschbecken, Spiegel, WC zuletzt – **Farbcode-Tücher!**
6. **Bett machen** (siehe Lektion „Bett beziehen").
7. **Staub wischen** von oben nach unten, im Uhrzeigersinn ums Zimmer.
8. **Auffüllen**: Handtücher, Amenities, Minibar, Infomappe, Wasser.
9. **Boden saugen/wischen** von hinten zur Tür. Endkontrolle aus Gastsicht, dann Status „sauber" melden.`,
`# Cleaning a departure room in 9 steps
⏱ 5 minutes · 📍 at the room trolley

1. **Knock, say "Housekeeping"**, wait, knock again. Leave the door open, trolley in front of the door.
2. **Air the room**, lights and curtains open, look for defects (broken? lost property?).
3. **Rubbish and dishes** out, record lost property immediately.
4. **Strip the bed**, linen into the laundry bag, never on the floor.
5. **Bathroom**: let toilet cleaner work, then shower/bath, sink, mirror, toilet last – **colour-coded cloths!**
6. **Make the bed** (see lesson "Making the bed").
7. **Dust** from top to bottom, clockwise around the room.
8. **Restock**: towels, amenities, minibar, info folder, water.
9. **Vacuum/mop** from the back towards the door. Final check from the guest's view, then report status "clean".`,
    [q('Was reinigen Sie im Bad zuletzt?', 'What do you clean last in the bathroom?', ['Das WC', 'Den Spiegel', 'Das Waschbecken'], ['The toilet', 'The mirror', 'The sink'], [0]),
     tf('Schmutzige Wäsche darf kurz auf den Boden gelegt werden.', 'Dirty linen may be put on the floor for a moment.', false),
     q('In welche Richtung wird der Boden gereinigt?', 'In which direction do you clean the floor?', ['Von der Tür nach hinten', 'Von hinten zur Tür', 'Egal'], ['From the door to the back', 'From the back towards the door', 'Doesn\'t matter'], [1])]),
  micro('mi-bed', 'Housekeeping', 'Bett beziehen (Hotelstandard)', 'Making the bed (hotel standard)', 'Spannleintuch, Bettdecke und Kissen faltenfrei – Schritt für Schritt.', 'Fitted sheet, duvet and pillows without wrinkles – step by step.',
`# Bett beziehen
⏱ 4 Minuten · 📍 im Zimmer

1. Matratze prüfen: **Flecken, Haare, Bettwanzen-Spuren?** → melden, nicht beziehen.
2. Matratzenschoner glatt ziehen.
3. **Leintuch** mittig, Ecken straff (Krankenhaus-Ecke), keine Falten.
4. **Bettdecke** in den Bezug: Bezug auf links drehen, Ecken greifen, Decke hineinziehen, ausschütteln.
5. Decke oben **eine Handbreit umschlagen**, seitlich gerade hängen lassen.
6. **Kissen** aufschütteln, Öffnung zeigt **weg von der Tür**.
7. Bettschal/Deko laut Zimmerstandard, Foto in der Wiki-Seite vergleichen.

**Rücken schonen:** Bett vom Wand weg ziehen, in die Knie gehen statt bücken.`,
`# Making the bed
⏱ 4 minutes · 📍 in the room

1. Check the mattress: **stains, hairs, signs of bed bugs?** → report, don't make the bed.
2. Smooth the mattress protector.
3. **Sheet** centred, tight corners (hospital corners), no wrinkles.
4. **Duvet** into the cover: turn the cover inside out, grab the corners, pull the duvet in, shake out.
5. Fold the top **a hand's width** down, let the sides hang straight.
6. Plump the **pillows**, opening faces **away from the door**.
7. Bed runner/decoration as per room standard, compare with the photo in the wiki.

**Protect your back:** pull the bed away from the wall, bend your knees instead of your back.`,
    [q('Sie sehen kleine dunkle Punkte auf der Matratze. Was tun Sie?', 'You see small dark spots on the mattress. What do you do?', ['Schnell beziehen', 'Melden und nicht beziehen', 'Mit Wasser abwischen'], ['Make the bed quickly', 'Report it and don\'t make the bed', 'Wipe with water'], [1]),
     q('Wohin zeigt die Kissenöffnung?', 'Which way does the pillow opening face?', ['Zur Tür', 'Weg von der Tür', 'Nach oben'], ['Towards the door', 'Away from the door', 'Upwards'], [1]),
     tf('Zum Beziehen am besten in die Knie gehen statt sich zu bücken.', 'When making the bed, bend your knees rather than your back.', true)]),
  micro('mi-colour', 'Housekeeping', 'Farbcode-Tücher & Chemie', 'Colour-coded cloths & chemicals', 'Welches Tuch wohin, welches Mittel wofür – und was nie gemischt wird.', 'Which cloth where, which product for what – and what never gets mixed.',
`# Farbcode-Tücher & Chemie
⏱ 3 Minuten · 📍 am Zimmerwagen

| Farbe | Wofür |
|---|---|
| **Rot** | WC und Urinal – **nur** dafür |
| 🟡 **Gelb** | Waschbecken, Dusche, Fliesen im Bad |
| 🔵 **Blau** | Zimmer: Möbel, Türen, Schalter |
| 🟢 **Grün** | Gläser, Minibar, Küche/Lebensmittelbereich |

## Chemie
- Saurer Reiniger (Kalk): Bad, WC. **Nie mit Chlor mischen.**
- Neutralreiniger: Möbel, Böden. Glasreiniger: Spiegel, Fenster.
- Dosierung laut Plan, Handschuhe tragen, Flaschen immer beschriftet.
- Gläser im Zimmer **nie** im Waschbecken spülen – immer gegen saubere tauschen.`,
`# Colour-coded cloths & chemicals
⏱ 3 minutes · 📍 at the room trolley

| Colour | For |
|---|---|
| **Red** | toilet and urinal – **only** that |
| 🟡 **Yellow** | sink, shower, bathroom tiles |
| 🔵 **Blue** | room: furniture, doors, switches |
| 🟢 **Green** | glasses, minibar, kitchen/food areas |

## Chemicals
- Acid cleaner (limescale): bathroom, toilet. **Never mix with chlorine.**
- Neutral cleaner: furniture, floors. Glass cleaner: mirrors, windows.
- Dose as planned, wear gloves, bottles always labelled.
- **Never** wash glasses in the guest room sink – always swap for clean ones.`,
    [q('Welche Farbe hat das Tuch für das WC?', 'What colour is the cloth for the toilet?', ['Blau', 'Rot', 'Grün'], ['Blue', 'Red', 'Green'], [1]),
     tf('Gläser im Gästezimmer dürfen im Waschbecken gespült werden.', 'Glasses in the guest room may be washed in the sink.', false),
     q('Was darf nie gemischt werden?', 'What must never be mixed?', ['Saurer Reiniger und Chlor', 'Wasser und Neutralreiniger', 'Glasreiniger und Wasser'], ['Acid cleaner and chlorine', 'Water and neutral cleaner', 'Glass cleaner and water'], [0])]),
  micro('mi-lost', 'Housekeeping', 'Fundsachen & Gäste im Zimmer', 'Lost property & guests in the room', 'Was tun mit Fundstücken, „Bitte nicht stören" und wenn der Gast zurückkommt.', 'What to do with lost items, "Do not disturb" and when the guest comes back.',
`# Fundsachen & Gäste im Zimmer
⏱ 3 Minuten · 📍 auf der Etage

## Fundsachen
1. Nichts wegwerfen, was einem Gast gehören könnte.
2. Sofort erfassen: **Zimmer, Datum, Uhrzeit, Fundort, Beschreibung, Ihr Name**.
3. In Fundsachen-Sackerl, beschriften, an Housekeeping-Büro/Rezeption übergeben.
4. Wertsachen (Geld, Schmuck, Ausweis) **nur zu zweit** übergeben.

## „Bitte nicht stören"
Nicht eintreten. Ab der im Haus festgelegten Uhrzeit Rezeption informieren – sie kontaktiert den Gast.

## Gast kommt zurück
Freundlich grüßen, anbieten später wiederzukommen. **Nie** einem Gast ein Zimmer öffnen – Gast an die Rezeption verweisen (Ausweis prüfen).`,
`# Lost property & guests in the room
⏱ 3 minutes · 📍 on the floor

## Lost property
1. Don't throw away anything that could belong to a guest.
2. Record it immediately: **room, date, time, where found, description, your name**.
3. Put it in a lost-property bag, label it, hand it to the housekeeping office/front desk.
4. Valuables (money, jewellery, ID) are handed over **with two people**.

## "Do not disturb"
Don't enter. From the time set by the hotel, tell the front desk – they contact the guest.

## Guest comes back
Greet them kindly, offer to come back later. **Never** open a room for a guest – send them to the front desk (ID check).`,
    [q('Ein Gast bittet Sie, sein Zimmer zu öffnen, er habe die Karte vergessen. Was tun Sie?', 'A guest asks you to open their room because they forgot the card. What do you do?', ['Öffnen, er wirkt nett', 'An die Rezeption verweisen', 'Den Generalschlüssel leihen'], ['Open it, they seem nice', 'Send them to the front desk', 'Lend them the master key'], [1]),
     tf('Wertsachen werden zu zweit übergeben.', 'Valuables are handed over with two people.', true),
     q('Was erfassen Sie bei einer Fundsache? (mehrere richtig)', 'What do you record for lost property? (several correct)', ['Zimmer und Fundort', 'Datum und Uhrzeit', 'Ihren Namen', 'Den geschätzten Wert in Euro'], ['Room and where found', 'Date and time', 'Your name', 'The estimated value in euros'], [0, 1, 2])]),
];

/* ------------------------------------------------------------------ */
/* Overview wiki page                                                  */
/* ------------------------------------------------------------------ */
const overview = {
  key: 'cp-overview', category: 'Compliance', requireRead: false, managersOnly: true,
  title: T('Pflichtschulungen in Österreich – Überblick', 'Mandatory trainings in Austria – overview'),
  body: T(
`# Pflichtschulungen im Hotel (Österreich)

> **Wichtig:** Diese Übersicht ist eine Arbeitshilfe, keine Rechtsberatung. Bitte mit der **WKO-Fachgruppe Hotellerie** Ihres Bundeslands, dem **Arbeitsinspektorat** und der **Lebensmittelaufsicht** abstimmen. Bescheide (z. B. Betriebsanlagengenehmigung) können zusätzliche Pflichten enthalten.

| Schulung | Rechtsgrundlage | Wer | Intervall (Richtwert) | In der Plattform |
|---|---|---|---|---|
| Lebensmittelhygiene | VO (EG) 852/2004, LMSVG, Leitlinie Personalschulung | alle mit Lebensmittelkontakt | bei Eintritt, regelmäßig (jährlich empfohlen) | Kurs + Zertifikat |
| Allergeninformation | Allergeninformationsverordnung BGBl. II 175/2014 | Service, Küche, wer mündlich informiert | **alle 3 Jahre**, Nachweis im Betrieb | Kurs + Zertifikat |
| Unterweisung Arbeitssicherheit | ASchG §14 | alle | bei Eintritt, bei Änderungen, regelmäßig | Kurs + Zertifikat |
| Brandschutz | ASchG §25, AStV, Brandschutzordnung, ggf. TRVB O 119 | alle; Brandschutzbeauftragte:r laut Bescheid | jährlich + Übungen | Kurs + Zertifikat |
| Datenschutz / Datengeheimnis | DSGVO Art. 29/32, DSG §6 | alle mit Gästedaten | bei Eintritt, Auffrischung | Kurs + Zertifikat |
| Ersthelfer:innen | AStV §40 | laut Anzahl Mitarbeitende | 16 h, Auffrischung alle 4 Jahre (8 h) | extern – als Kompetenz erfassen |
| Brandschutzbeauftragte:r | TRVB O 119 / Bescheid | 1 Person + Stellvertretung | Kurs + Fortbildung | extern – als Kompetenz erfassen |

## Was die Behörde sehen will
- **Wer** wurde **wann** zu **was** geschult (Datum, Inhalte, Unterschrift/Bestätigung).
- Bei Allergenen: Nachweis **mind. 3 Jahre** aufbewahren.
- Die Plattform erzeugt dafür unter **Compliance → Prüfbericht (PDF)** einen Bericht mit allen Mitarbeitenden, Abschlussdatum und Gültigkeit.

## Unterweisung in verständlicher Sprache
Nach ASchG §14 muss die Unterweisung **verständlich** sein – für Mitarbeitende mit anderer Muttersprache in einer Sprache, die sie verstehen.
`,
`# Mandatory trainings in a hotel (Austria)

> **Important:** this overview is a working aid, not legal advice. Please confirm with the **WKO hotel trade group** of your federal state, the **labour inspectorate** and the **food inspection authority**. Permits (e.g. operating licence) can add further duties.

| Training | Legal basis | Who | Interval (guide) | In the platform |
|---|---|---|---|---|
| Food hygiene | Reg. (EC) 852/2004, LMSVG, staff training guideline | everyone handling food | on hiring, regularly (yearly recommended) | course + certificate |
| Allergen information | Allergen Information Regulation BGBl. II 175/2014 | service, kitchen, anyone informing orally | **every 3 years**, proof kept on site | course + certificate |
| Workplace safety instruction | ASchG §14 | everyone | on hiring, after changes, regularly | course + certificate |
| Fire safety | ASchG §25, AStV, fire safety rules, TRVB O 119 if required | everyone; fire safety officer as per permit | yearly + drills | course + certificate |
| Data protection / confidentiality | GDPR Art. 29/32, DSG §6 | everyone with guest data | on hiring, refresher | course + certificate |
| First aiders | AStV §40 | depending on staff numbers | 16 h, refresher every 4 years (8 h) | external – record as a competency |
| Fire safety officer | TRVB O 119 / permit | 1 person + deputy | course + further training | external – record as a competency |

## What inspectors want to see
- **Who** was trained **when** on **what** (date, content, signature/confirmation).
- For allergens: keep the proof for **at least 3 years**.
- The platform creates a report for this under **Compliance → Inspection report (PDF)** with all staff, completion date and validity.

## Instruction in an understandable language
Under ASchG §14 the instruction must be **understandable** – for staff with another mother tongue, in a language they understand.
`),
};

/* ------------------------------------------------------------------ */
/* Onboarding tracks                                                   */
/* ------------------------------------------------------------------ */
/** Build the role tracks. c(key) returns a course id (or '' if missing). */
function paths({ id, step, c }) {
  const S = (day, key, text) => (key ? (c(key) ? step(day, 'course', c(key)) : null) : step(day, 'task', '', text));
  const clean = arr => arr.filter(Boolean);
  return [
    { id: id('p'), department: 'Housekeeping', track: 'housekeeping', name: T('Housekeeping – Einarbeitung (5 Tage)', 'Housekeeping – onboarding (5 days)'), steps: clean([
      S(1, null, T('Hausrundgang: Etagen, Wäschekammer, Lager, Fluchtwege, Sammelplatz', 'Tour: floors, linen room, storage, escape routes, assembly point')),
      S(1, null, T('Arbeitskleidung, Schlüssel/Generalkarte und Zimmerwagen erhalten', 'Receive uniform, keys/master card and room trolley')),
      S(1, 'cp-safety'), S(1, 'cp-fire'),
      S(2, 'mi-colour'), S(2, 'mi-room'), S(2, null, T('Mit Pat:in 6 Abreisezimmer gemeinsam reinigen', 'Clean 6 departure rooms together with your buddy')),
      S(3, 'mi-bed'), S(3, 'mi-lost'), S(3, null, T('Bleibezimmer-Standard lernen (Handtücher, Nachfüllen, „Grün“-Option)', 'Learn the stay-over standard (towels, restocking, “green” option)')),
      S(4, 'cp-gdpr'), S(4, null, T('Zimmerstatus im System/Telefon melden üben', 'Practise reporting room status in the system/phone')),
      S(5, null, T('8 Zimmer selbstständig, Kontrolle durch Gouvernante', '8 rooms on your own, checked by the supervisor')),
      S(5, null, T('Feedbackgespräch mit der Hausdame', 'Feedback talk with the executive housekeeper')),
    ]) },
    { id: id('p'), department: 'Gastronomie', track: 'fnb', name: T('F&B / Service – Einarbeitung (5 Tage)', 'F&B / service – onboarding (5 days)'), steps: clean([
      S(1, null, T('Hausrundgang: Restaurant, Bar, Küche, Lager, Fluchtwege, Sammelplatz', 'Tour: restaurant, bar, kitchen, storage, escape routes, assembly point')),
      S(1, 'cp-hygiene'), S(1, 'cp-safety'), S(1, 'cp-fire'),
      S(2, 'cp-allergens'), S(2, 'mi-buffet'), S(2, null, T('Frühstücksdienst mit Pat:in begleiten', 'Shadow a breakfast shift with your buddy')),
      S(3, 'mi-table'), S(3, 'mi-allergen-order'), S(3, null, T('Kassensystem: Tisch öffnen, bonieren, aufs Zimmer buchen', 'POS: open a table, place an order, charge to the room')),
      S(4, 'mi-coffee'), S(4, 'cp-gdpr'), S(4, null, T('Abendservice begleiten, Getränkekarte und Weine kennenlernen', 'Shadow an evening service, learn the drinks and wine list')),
      S(5, null, T('Eigene Station unter Aufsicht, Feedbackgespräch mit der Restaurantleitung', 'Own station under supervision, feedback talk with the restaurant manager')),
    ]) },
    { id: id('p'), department: '', track: 'seasonal', name: T('Saisonkräfte – Schnellstart (3 Tage)', 'Seasonal staff – quick start (3 days)'), steps: clean([
      S(1, null, T('Begrüßung, Hausrundgang, Fluchtwege und Sammelplatz zeigen lassen', 'Welcome, tour, be shown escape routes and the assembly point')),
      S(1, 'cp-safety'), S(1, 'cp-fire'), S(1, 'cp-gdpr'),
      S(1, null, T('Pflichtschulungen für deine Abteilung abschließen (Hygiene/Allergene im F&B)', 'Finish the mandatory trainings for your department (hygiene/allergens in F&B)')),
      S(2, null, T('Die 3 wichtigsten Lern-Häppchen deiner Abteilung am Handy ansehen (QR-Codes am Arbeitsplatz)', 'Watch the 3 key quick lessons for your department on your phone (QR codes at the workstation)')),
      S(2, null, T('Ganze Schicht mit Pat:in', 'Full shift with your buddy')),
      S(3, null, T('Erste Schicht selbstständig, kurzes Feedback mit der Leitung', 'First shift on your own, short feedback with your manager')),
    ]) },
  ];
}

module.exports = {
  courses: () => [hygiene, allergens, fire, safety, gdpr, ...MICRO],
  wiki: () => [overview],
  paths,
};
