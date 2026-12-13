// House information of the JUFA Hotel Salzburg City, as given by the hotel (Dec 2026):
// times and prices, Salzburg Card, Salzburg Verkehr tickets (Feratel), and the document
// "Zimmerkategorien und Raten" (room types and rate plans, German; English is a translation).
// One wiki page per topic and one course with a short test.
const T = (de, en) => ({ de, en });
const CAT = 'Hotel-Infos, Zimmer & Raten';

const PAGES = [
  { key: 'house-glance', title: T('Hotel-Infos auf einen Blick', 'House info at a glance'), body: T(
`Die wichtigsten Zeiten und Preise für Gästefragen.

| Was | Info |
|---|---|
| Check-out | bis **11:00 Uhr** |
| Late Check-out | bis **13:00 Uhr**, **20 € extra** |
| Early Check-in | ab **13:00 Uhr**, **20 € extra** |
| Frühstück | **7:00 – 10:30 Uhr** |
| Restaurant | **12:00 – 21:00 Uhr**, letzte Bestellung **20:30 Uhr** |
| Bar | **24/7** geöffnet |
| Rezeption | **24/7** besetzt |
| Hund | **15 € pro Tag** |
| Parken | **18 €**, gültig bis **14:00 Uhr am nächsten Tag** |
| Zimmerreinigung | **nicht täglich** – Gäste sagen an der Rezeption Bescheid |
| Zahlung | **immer beim Check-in** kassieren |
| Salzburg Card | an der Rezeption erhältlich – siehe [So verkaufst du die Salzburg Card](wiki:house-salzburg-card) |`,
`The key times and prices for guest questions.

| What | Info |
|---|---|
| Check-out | by **11 am** |
| Late check-out | until **1 pm**, **€20 extra** |
| Early check-in | from **1 pm**, **€20 extra** |
| Breakfast | **7 am – 10:30 am** |
| Restaurant | **12 noon – 9 pm**, last order **8:30 pm** |
| Bar | open **24/7** |
| Reception | staffed **24/7** |
| Dog | **€15 per day** |
| Parking | **€18**, valid until **2 pm the next day** |
| Room cleaning | **not daily** – guests let reception know |
| Payment | **always take it at check-in** |
| Salzburg Card | sold at reception – see [How to sell the Salzburg Card](wiki:house-salzburg-card) |`) },

  { key: 'house-times', title: T('So beantwortest du Fragen zu Check-in, Check-out, Late Check-out und Early Check-in', 'How to answer questions about check-in, check-out, late check-out and early check-in'), body: T(
`- **Check-out:** bis 11:00 Uhr.
- **Late Check-out:** bis 13:00 Uhr, kostet **20 € extra**.
- **Early Check-in:** ab 13:00 Uhr, kostet **20 € extra**.
- Die Rezeption ist **24/7** besetzt – Gäste können jederzeit anreisen.

Den Aufpreis buchst du auf die Rechnung: [So buchst du eine Leistung auf die Rechnung](wiki:howto-a8-4). Den Wunsch notierst du als Notiz oder Aufgabe: [So schreibst du eine Notiz zur Reservierung](wiki:howto-b5-1).`,
`- **Check-out:** by 11 am.
- **Late check-out:** until 1 pm, costs **€20 extra**.
- **Early check-in:** from 1 pm, costs **€20 extra**.
- Reception is staffed **24/7** – guests can arrive at any time.

Post the extra charge to the bill: [How to add a charge to a bill](wiki:howto-a8-4). Record the request as a note or task: [How to add a note to a reservation](wiki:howto-b5-1).`) },

  { key: 'house-food', title: T('Frühstück, Restaurant und Bar – Öffnungszeiten', 'Breakfast, restaurant and bar – opening times'), body: T(
`| | Zeiten |
|---|---|
| Frühstück | 7:00 – 10:30 Uhr |
| Restaurant | 12:00 – 21:00 Uhr, letzte Bestellung 20:30 Uhr |
| Bar | 24/7 geöffnet |

Frühstück zu einer Reservierung hinzufügen: [So fügst du Frühstück oder ein anderes Extra hinzu](wiki:howto-b8-4).`,
`| | Times |
|---|---|
| Breakfast | 7 am – 10:30 am |
| Restaurant | 12 noon – 9 pm, last order 8:30 pm |
| Bar | open 24/7 |

Adding breakfast to a reservation: [How to add breakfast or another extra](wiki:howto-b8-4).`) },

  { key: 'house-parking-dog', title: T('Parken und Hunde – Preise', 'Parking and dogs – prices'), body: T(
`- **Parken:** 18 €. Das Ticket gilt bis **14:00 Uhr am nächsten Tag**.
- **Hund:** 15 € **pro Tag**.

Beides buchst du auf die Rechnung des Gastes: [So buchst du eine Leistung auf die Rechnung (z. B. Parken)](wiki:howto-a8-4).`,
`- **Parking:** €18. It is valid until **2 pm the next day**.
- **Dog:** €15 **per day**.

Post both to the guest's bill: [How to add a charge to a bill (e.g. parking)](wiki:howto-a8-4).`) },

  { key: 'house-cleaning', title: T('Zimmerreinigung – nicht täglich', 'Room cleaning – not daily'), body: T(
`Wir reinigen die Zimmer **nicht täglich**. Möchte ein Gast eine Reinigung, sagt er **an der Rezeption** Bescheid.

Sag es dem Gast beim Check-in und gib den Wunsch an das Housekeeping weiter: [So schreibst du eine Notiz für das Housekeeping](wiki:howto-b8-3) · [So arbeitest du mit dem Housekeeping zusammen](wiki:howto-a12-1).`,
`We do **not clean rooms daily**. A guest who wants their room cleaned lets **reception** know.

Tell the guest at check-in and pass the request to housekeeping: [How to write a note for housekeeping](wiki:howto-b8-3) · [How to work with housekeeping](wiki:howto-a12-1).`) },

  { key: 'house-payment', title: T('So nimmst du die Zahlung beim Check-in', 'How to take payment at check-in'), body: T(
`Die Zahlung **muss beim Check-in** genommen werden – immer, vor der Schlüsselübergabe.

1. Zahlungsart erfassen: [So erfasst du die Zahlungsart des Gastes](wiki:howto-b1-2).
2. Zahlung buchen: [So nimmst du eine Zahlung oder Anzahlung an](wiki:howto-a8-5).
3. Erst dann den Schlüssel erstellen: [So erstellst du einen Zimmerschlüssel](wiki:howto-b3-1).`,
`Payment **must be taken at check-in** – always, before you hand over the key.

1. Add the payment method: [How to add the guest's payment method](wiki:howto-b1-2).
2. Take the payment: [How to take a payment or deposit](wiki:howto-a8-5).
3. Only then make the key: [How to make a room key](wiki:howto-b3-1).`) },

  { key: 'house-salzburg-card', title: T('So verkaufst du die Salzburg Card', 'How to sell the Salzburg Card'), body: T(
`Wir verkaufen die **Salzburg Card** an der Rezeption. Alle Infos stehen in der **Broschüre an der Rezeption**.

Die offizielle Salzburg Card kostet **35,00 – 49,00 €** für Erwachsene (ab 16) und **17,50 – 24,50 €** für Kinder (6–15 Jahre), je nach Dauer und Saison.

## Preise 2026

| Dauer | Nebensaison (1.1.–31.3. und 1.11.–31.12.) | Hauptsaison (1.4.–31.10.) |
|---|---|---|
| 24 Stunden | Erwachsene 35,00 € · Kind 17,50 € | Erwachsene 38,00 € · Kind 19,00 € |
| 48 Stunden | Erwachsene 41,00 € · Kind 20,50 € | Erwachsene 45,00 € · Kind 22,50 € |
| 72 Stunden | Erwachsene 44,00 € · Kind 22,00 € | Erwachsene 49,00 € · Kind 24,50 € |

*Offizielle Preise von Visit Salzburg; Wiederverkäufer verlangen teils eine kleine Buchungsgebühr von ca. 0,50 €.*

## Gut zu wissen

- **Unter 6 Jahren:** Kinder unter 6 brauchen keine Karte, die meisten Museen sind für sie gratis (einige Attraktionen wie Zoo, Haus der Natur und Hellbrunn verlangen ab 4 Jahren einen kleinen Kinderpreis).
- **Übernachtungsgäste:** Wer in Salzburg übernachtet, bekommt automatisch das **Gäste-Mobilitäts-Ticket** für freie Öffis im ganzen Land. Die Salzburg Card kauft man dann nur für die Eintritte – siehe [So stellst du Salzburg-Verkehr-Tickets aus (Feratel)](wiki:house-verkehr).`,
`We sell the **Salzburg Card** at reception. All information is in the **brochure at the front desk**.

The official Salzburg Card costs **€35.00 to €49.00** for adults (16+) and **€17.50 to €24.50** for children (ages 6–15), depending on the duration and season.

## 2026 prices

| Duration | Low season (Jan 1–Mar 31 & Nov 1–Dec 31) | High season (Apr 1–Oct 31) |
|---|---|---|
| 24 hours | Adult €35.00 · Child €17.50 | Adult €38.00 · Child €19.00 |
| 48 hours | Adult €41.00 · Child €20.50 | Adult €45.00 · Child €22.50 |
| 72 hours | Adult €44.00 · Child €22.00 | Adult €49.00 · Child €24.50 |

*Official pricing from Visit Salzburg; third-party resellers may charge a small booking fee of around €0.50.*

## Good to know

- **Under 6:** children under 6 do not need a card, as most museums are free for them (a few attractions like the Zoo, Haus der Natur and Hellbrunn charge a small child rate starting at age 4).
- **Overnight guests:** guests staying overnight in Salzburg automatically receive the **Guest Mobility Ticket** for free public transport across the province, so they only buy the Salzburg Card for attraction admissions – see [How to issue Salzburg Verkehr tickets (Feratel)](wiki:house-verkehr).`) },

  { key: 'house-verkehr', title: T('So stellst du Salzburg-Verkehr-Tickets aus (Feratel)', 'How to issue Salzburg Verkehr tickets (Feratel)'), body: T(
`1. In Shiji die Gastdaten vollständig ausfüllen, auch die **Begleitperson** und die **Geburtsdaten**.
2. In **Feratel** auf **Gästemeldung → Gästekarten** gehen und den Namen der Person suchen.
3. Erscheint der Name nicht: prüfen, ob alle Daten stimmen, und den Gast einchecken.
4. Auf die **3 Punkte** rechts klicken und **Check-in rückgängig machen** wählen – damit wird der Check-in zurückgenommen.

Begleitpersonen in Shiji: [So änderst du etwas während des Aufenthalts](wiki:howto-a7-1) (*Begleitenden Gast hinzufügen*).`,
`1. Fill in the guest details in Shiji, including the **accompanying person (Begleitperson)** and the **dates of birth**.
2. In **Feratel**, go to **Gästemeldung → Gästekarten** to find the person's name.
3. If the name doesn't show, check that all details are correct and check the guest in.
4. Click the **3 dots** on the right and select **Check-in rückgängig machen**, which undoes the check-in.

Accompanying guests in Shiji: [How to change a stay](wiki:howto-a7-1) (*Begleitenden Gast hinzufügen*).`) },

  // ---- from the document "Zimmerkategorien und Raten" ----
  { key: 'rooms-choose', title: T('So wählst du Zimmertyp und Ratenplan bei der Reservierung', 'How to choose the room type and rate plan in a reservation'), body: T(
`Das JUFA Hotel Salzburg City hat 9 Zimmerkategorien. Bei jeder Reservierung im System (Shiji, Maske „Create Reservation“) wählst du zwei Dinge: den **Zimmertyp** (Room Type) und den **Ratenplan** (Rate Plan). Der Zimmertyp sagt, *welches* Zimmer der Gast bekommt. Der Ratenplan sagt, *zu welchem Preis und zu welchen Bedingungen* er bucht.

Im System findest du beides in der Reservierungsmaske:

1. **Room Details → Room Type** – Auswahl der Zimmerkategorie. Die Zahl in Klammern zeigt die freien Zimmer.
2. **Rate Plan Details → Rate Plan** – Auswahl des Preises. Daneben steht die **Policy** (Storno- und Zahlungsbedingungen).
3. **Definitions** – Garantieart (Guarantee Type), Marktsegment, Kanal (Channel) und Quelle (Source).

Die ganze Reservierung: [So legst du eine Reservierung an](wiki:howto-a3-2).`,
`The JUFA Hotel Salzburg City has 9 room categories. In every reservation in the system (Shiji, "Create Reservation" screen) you choose two things: the **room type** and the **rate plan**. The room type says *which* room the guest gets. The rate plan says *at what price and on what terms* they book.

You find both in the reservation screen:

1. **Room Details → Room Type** – choose the room category. The number in brackets shows the free rooms.
2. **Rate Plan Details → Rate Plan** – choose the price. Next to it is the **Policy** (cancellation and payment terms).
3. **Definitions** – guarantee type, market segment, channel and source.

The whole reservation: [How to create a reservation](wiki:howto-a3-2).`) },

  { key: 'rooms-types', title: T('Zimmerkategorien (Room Types)', 'Room types'), body: T(
`Das Hotel führt 9 Zimmertypen, von Classic über Superior und Familie bis zur Suite. Die Liste steht so im System unter **Room Type**.

| Code | Zimmer | Personen | Größe | Betten und Ausstattung | Besonderheit |
|---|---|---|---|---|---|
| SCL | Classic Einzelzimmer | 1 | | Einzelbett | |
| TCL | Classic Doppelzimmer mit 2 Einzelbetten | 2 | | 2 Einzelbetten | Nur 1 Zimmer im Haus |
| KCL | Classic Doppelzimmer | 2 | | Großes Doppelbett (King) | |
| TSU | Doppelzimmer Superior | 1–2 | Etwas größer als Classic | Doppelbett, Klima, Safe, TV, WLAN | **Festungsblick** |
| KSU | Doppelzimmer Superior, ruhige Seite | 1–2 | Wie TSU | Wie TSU | **Ruhige Lage**, kein Festungsblick |
| TRS | Doppelzimmer Superior mit Schlafcouch | 1–2 (laut Website) | 23 m² | Doppelbett, **Schlafcouch**, Klima, Safe, TV, WLAN | Wie TSU, plus Schlafcouch |
| FAM | Familienzimmer (Website: „Family & Friends Zimmer“) | 1–4 | 38 m² | Doppelbett, Stockbett, Schlafcouch, Klima, TV, WLAN | |
| FAM2 | Familienzimmer Superior | bis 5 | | 1 Doppelbett, 1 Stockbett, 1 Einzel-Zusatzbett | Größte Belegung im Haus |
| ZXSUI | Suite (Website: „Appartement“) | 1–4 | 36 m² | **Separates Schlafzimmer**, Doppelbett, Stockbett, Schlafcouch, Klima, Safe, TV, WLAN | Berg- oder Festungsblick |

> **Noch offen:** Größe der Classic-Zimmer und von FAM2. TRS heißt im System „Triple“, die Website nennt 1–2 Personen – klären, ob mit Schlafcouch 3 Personen möglich sind.`,
`The hotel has 9 room types, from Classic through Superior and family rooms to the suite. The list appears like this in the system under **Room Type**.

| Code | Room | Guests | Size | Beds and features | Special |
|---|---|---|---|---|---|
| SCL | Classic single room | 1 | | Single bed | |
| TCL | Classic double room with 2 single beds | 2 | | 2 single beds | Only 1 room in the house |
| KCL | Classic double room | 2 | | Large double bed (king) | |
| TSU | Superior double room | 1–2 | A little larger than Classic | Double bed, air conditioning, safe, TV, Wi-Fi | **Fortress view** |
| KSU | Superior double room, quiet side | 1–2 | Like TSU | Like TSU | **Quiet side**, no fortress view |
| TRS | Superior double room with sofa bed | 1–2 (per website) | 23 m² | Double bed, **sofa bed**, air conditioning, safe, TV, Wi-Fi | Like TSU, plus sofa bed |
| FAM | Family room (website: "Family & Friends room") | 1–4 | 38 m² | Double bed, bunk bed, sofa bed, air conditioning, TV, Wi-Fi | |
| FAM2 | Superior family room | up to 5 | | 1 double bed, 1 bunk bed, 1 extra single bed | Most guests per room in the house |
| ZXSUI | Suite (website: "Appartement") | 1–4 | 36 m² | **Separate bedroom**, double bed, bunk bed, sofa bed, air conditioning, safe, TV, Wi-Fi | Mountain or fortress view |

> **Still open:** size of the Classic rooms and of FAM2. TRS is called "Triple" in the system, the website says 1–2 guests – to be clarified whether 3 guests are possible with the sofa bed.`) },

  { key: 'rooms-codes', title: T('So merkst du dir die Zimmercodes', 'How to remember the room codes'), body: T(
`Die meisten Codes bestehen aus **Bettart + Kategorie**. Wer die Bausteine kennt, kann jeden Code lesen.

| Baustein | Bedeutung | Beispiel |
|---|---|---|
| S | Einzelbett | **S**CL |
| T | Zwei Einzelbetten (Twin) | **T**CL |
| K | Großes Doppelbett (King) | **K**CL, **K**SU |
| TR | Drei Betten (Triple) | **TR**S |
| CL | Classic, Standardkategorie | SCL, TCL, KCL |
| SU / S | Superior, gehobene Kategorie | TSU, KSU, TR**S** |
| FAM | Familienzimmer | FAM, FAM2 |
| SUI | Suite | ZX**SUI** |

Ausnahme: TSU ist ein Doppelzimmer Superior, das T steht hier nicht für zwei Einzelbetten.

Merksatz: **Classic < Superior < Suite.** Bei Superior entscheidet der Wunsch des Gastes: **Festungsblick → TSU**, **Ruhe → KSU**, **Schlafcouch → TRS**.`,
`Most codes are made of **bed type + category**. Once you know the building blocks you can read any code.

| Block | Meaning | Example |
|---|---|---|
| S | Single bed | **S**CL |
| T | Two single beds (twin) | **T**CL |
| K | Large double bed (king) | **K**CL, **K**SU |
| TR | Three beds (triple) | **TR**S |
| CL | Classic, standard category | SCL, TCL, KCL |
| SU / S | Superior, higher category | TSU, KSU, TR**S** |
| FAM | Family room | FAM, FAM2 |
| SUI | Suite | ZX**SUI** |

Exception: TSU is a Superior double room – here the T does not mean two single beds.

To remember: **Classic < Superior < Suite.** For Superior, the guest's wish decides: **fortress view → TSU**, **quiet → KSU**, **sofa bed → TRS**.`) },

  { key: 'rooms-rateplans', title: T('Ratenpläne im System (Rate Plans) und ihre Endungen', 'Rate plans in the system and their endings'), body: T(
`Für ein Classic King (KCL), 1 Erwachsener, 1 Nacht (10.–11.12.2026) bietet das System 5 Ratenpläne an. Sie unterscheiden sich vor allem durch die Verpflegung.

| Code | Ratenplan | Verpflegung (Purchase Elements) | Preis im Beispiel |
|---|---|---|---|
| BRFFRO | Flexible Rate, nur Übernachtung | keine | 195,00 EUR |
| BRFFBB | Flexible Rate mit Frühstück | BF_ARR | 215,00 EUR |
| BRFFHB | Flexible Rate mit Halbpension | BF_ARR, HB_ARR (+1) | 241,50 EUR |
| BRFFFB | Flexible Rate mit Vollpension | BF_ARR, HB_ARR (+2) | 268,00 EUR |
| EXPCFB | Expedia-Rate mit Frühstück, Expedia kassiert | BF_ARR | im System verborgen |

Die Preise sind Tagespreise für dieses Datum und ändern sich je nach Saison und Auslastung.

## Die Endungen lesen

- **RO** = Room Only = nur Übernachtung (ohne Verpflegung)
- **BB** = Bed & Breakfast = Übernachtung mit Frühstück
- **HB** = Half Board = Halbpension (Frühstück + Abendessen)
- **FB** = Full Board = Vollpension (Frühstück + Mittag- + Abendessen)

**Purchase Elements** sind die Leistungen, die in der Rate stecken. BF_ARR steht für Frühstück (Breakfast), HB_ARR für Halbpension. „(+1)“ bzw. „(+2)“ heißt: Es sind noch weitere Leistungen dabei, die du mit dem Pfeil links in der Zeile aufklappst.

**Price Type „Per Person“:** Der Preis wird pro Person berechnet, nicht pro Zimmer. **„Taxes incl., charges excl.“:** Steuern sind im Preis, Zusatzgebühren kommen noch dazu.

> **Offene Frage fürs Team:** Wofür steht das Präfix „BRF“, und welche Stornobedingung (Policy) gilt für jede Rate?`,
`For a Classic King (KCL), 1 adult, 1 night (10–11 Dec 2026) the system offers 5 rate plans. They differ mainly in the meals included.

| Code | Rate plan | Meals (Purchase Elements) | Price in the example |
|---|---|---|---|
| BRFFRO | Flexible rate, room only | none | 195.00 EUR |
| BRFFBB | Flexible rate with breakfast | BF_ARR | 215.00 EUR |
| BRFFHB | Flexible rate with half board | BF_ARR, HB_ARR (+1) | 241.50 EUR |
| BRFFFB | Flexible rate with full board | BF_ARR, HB_ARR (+2) | 268.00 EUR |
| EXPCFB | Expedia rate with breakfast, Expedia collects | BF_ARR | hidden in the system |

These are day prices for that date and change with season and occupancy.

## Reading the endings

- **RO** = Room Only (no meals)
- **BB** = Bed & Breakfast
- **HB** = Half Board (breakfast + dinner)
- **FB** = Full Board (breakfast + lunch + dinner)

**Purchase Elements** are the services included in the rate. BF_ARR means breakfast, HB_ARR half board. "(+1)" or "(+2)" means more services are included – open them with the arrow on the left of the row.

**Price type "Per Person":** the price is per person, not per room. **"Taxes incl., charges excl.":** taxes are in the price, extra charges come on top.

> **Open question for the team:** what does the prefix "BRF" stand for, and which cancellation policy applies to each rate?`) },

  { key: 'rooms-ratetypes', title: T('Arten von Raten', 'Types of rates'), body: T(
`Eine Rate unterscheidet sich in drei Punkten: Verpflegung, Bedingungen (Storno, Zahlung) und für wen sie gilt. Diese Ratenarten sind in der Hotellerie üblich. Im System dieses Hotels sind derzeit die Flexible Rates und eine Expedia-Rate sichtbar.

## Nach Verpflegung

| Art | Was enthalten ist |
|---|---|
| Nur Übernachtung (RO) | Nur das Zimmer |
| Übernachtung mit Frühstück (BB) | Zimmer + Frühstück |
| Halbpension (HB) | Zimmer + Frühstück + Abendessen |
| Vollpension (FB) | Zimmer + Frühstück + Mittag- + Abendessen |

## Nach Bedingungen

| Art | Was das heißt |
|---|---|
| Flexible Rate / Tagesrate (BAR) | Bis kurz vor Anreise kostenlos stornierbar, Preis je nach Tag |
| Nicht stornierbare Rate | Günstiger, aber bei Storno kein Geld zurück; meist Vorauszahlung |
| Frühbucherrate | Rabatt bei Buchung weit im Voraus |
| Last-Minute-Rate | Rabatt bei Buchung kurz vor Anreise |
| Langzeitrate | Rabatt ab einer bestimmten Anzahl Nächte |
| Pauschale / Paket | Zimmer + Extras (z. B. Eintritt, Wellness) zu einem Preis |

## Nach Gast oder Kanal

| Art | Was das heißt |
|---|---|
| Firmenrate | Vertragspreis für eine Firma |
| Gruppenrate | Sonderpreis für Gruppen, meist mit Kontingent |
| Reiseveranstalterrate | Nettopreis für Reiseveranstalter |
| Buchungsportal, Hotel kassiert | Gast bucht z. B. auf Booking.com und zahlt im Hotel |
| Buchungsportal, Portal kassiert | Gast zahlt an Expedia; das Hotel rechnet mit Expedia ab (z. B. EXPCFB) |
| Mitgliederrate | Preis für Mitglieder eines Treueprogramms |
| Kostenlos (Complimentary) | Zimmer gratis, z. B. für Partner oder als Ersatz |

Bei Expedia Collect zahlt der Gast im Hotel meist nur Extras. Deshalb ist der Preis im System verborgen (••••••).`,
`Rates differ in three ways: meals, terms (cancellation, payment) and who they are for. These rate types are common in hotels. In this hotel's system the Flexible Rates and one Expedia rate are visible at the moment.

## By meals

| Type | What is included |
|---|---|
| Room only (RO) | Just the room |
| Bed & breakfast (BB) | Room + breakfast |
| Half board (HB) | Room + breakfast + dinner |
| Full board (FB) | Room + breakfast + lunch + dinner |

## By terms

| Type | What it means |
|---|---|
| Flexible rate / best available rate (BAR) | Free cancellation until shortly before arrival, price depends on the day |
| Non-refundable rate | Cheaper, but no money back on cancellation; usually prepaid |
| Early-bird rate | Discount for booking well in advance |
| Last-minute rate | Discount for booking shortly before arrival |
| Long-stay rate | Discount from a certain number of nights |
| Package | Room + extras (e.g. admission, spa) for one price |

## By guest or channel

| Type | What it means |
|---|---|
| Corporate rate | Contract price for a company |
| Group rate | Special price for groups, usually with a room block |
| Tour operator rate | Net price for tour operators |
| Booking portal, hotel collects | Guest books e.g. on Booking.com and pays at the hotel |
| Booking portal, portal collects | Guest pays Expedia; the hotel settles with Expedia (e.g. EXPCFB) |
| Member rate | Price for members of a loyalty programme |
| Complimentary | Free room, e.g. for partners or as compensation |

With Expedia Collect the guest usually only pays for extras at the hotel. That is why the price is hidden in the system (••••••).`) },
];

const q = (de, en, opts, answer, exDe, exEn) => ({ text: T(de, en), type: 'single', options: opts.map(([a, b]) => T(a, b === undefined ? a : b)), answer: [answer], explain: T(exDe, exEn) });
const questions = () => [
  q('Bis wann ist der Check-out?', 'What time is check-out?', [['10:00 Uhr', '10 am'], ['11:00 Uhr', '11 am'], ['12:00 Uhr', '12 noon']], 1, 'Check-out ist bis 11:00 Uhr.', 'Check-out is by 11 am.'),
  q('Ein Gast möchte Late Check-out. Was sagst du?', 'A guest wants a late check-out. What do you say?', [['Bis 13:00 Uhr, 20 € extra', 'Until 1 pm, €20 extra'], ['Bis 14:00 Uhr, gratis', 'Until 2 pm, free'], ['Bis 18:00 Uhr, 50 € extra', 'Until 6 pm, €50 extra']], 0, 'Late Check-out geht bis 13:00 Uhr und kostet 20 € extra.', 'Late check-out is until 1 pm and costs €20 extra.'),
  q('Ab wann ist Early Check-in möglich und was kostet er?', 'From when is early check-in possible and what does it cost?', [['Ab 10:00 Uhr, gratis', 'From 10 am, free'], ['Ab 13:00 Uhr, 20 € extra', 'From 1 pm, €20 extra'], ['Ab 15:00 Uhr, 15 € extra', 'From 3 pm, €15 extra']], 1, 'Early Check-in ab 13:00 Uhr kostet 20 € extra.', 'Early check-in from 1 pm costs €20 extra.'),
  q('Wann gibt es Frühstück?', 'When is breakfast?', [['6:30 – 10:00 Uhr', '6:30 am – 10 am'], ['7:00 – 10:30 Uhr', '7 am – 10:30 am'], ['7:30 – 11:00 Uhr', '7:30 am – 11 am']], 1, 'Frühstück: 7:00 – 10:30 Uhr.', 'Breakfast: 7 am – 10:30 am.'),
  q('Bis wann kann ein Gast im Restaurant bestellen?', 'Until when can a guest order in the restaurant?', [['20:30 Uhr', '8:30 pm'], ['21:00 Uhr', '9 pm'], ['22:00 Uhr', '10 pm']], 0, 'Das Restaurant hat 12:00 – 21:00 Uhr offen, letzte Bestellung 20:30 Uhr.', 'The restaurant is open 12 noon – 9 pm, last order 8:30 pm.'),
  q('Was kostet Parken und wie lange gilt es?', 'What does parking cost and how long is it valid?', [['18 €, bis 14:00 Uhr am nächsten Tag', '€18, until 2 pm the next day'], ['15 €, 24 Stunden', '€15, 24 hours'], ['18 €, bis 11:00 Uhr am nächsten Tag', '€18, until 11 am the next day']], 0, 'Parken kostet 18 € und gilt bis 14:00 Uhr am nächsten Tag.', 'Parking costs €18 and is valid until 2 pm the next day.'),
  q('Ein Gast reist 3 Nächte mit Hund an. Was kostet der Hund?', 'A guest stays 3 nights with a dog. What does the dog cost?', [['15 €', '€15'], ['45 €', '€45'], ['60 €', '€60']], 1, 'Der Hund kostet 15 € pro Tag – 3 × 15 € = 45 €.', 'The dog costs €15 per day – 3 × €15 = €45.'),
  q('Ein Gast fragt, ob sein Zimmer heute gereinigt wird. Was stimmt?', 'A guest asks whether their room is cleaned today. What is right?', [['Ja, wir reinigen täglich', 'Yes, we clean daily'], ['Wir reinigen nicht täglich – er sagt an der Rezeption Bescheid, wenn er eine Reinigung möchte', 'We do not clean daily – the guest lets reception know if they want cleaning'], ['Nur bei Aufenthalten ab 7 Nächten', 'Only for stays of 7 nights or more']], 1, 'Wir reinigen nicht täglich; die Reinigung meldet der Gast an der Rezeption.', 'We do not clean daily; the guest asks reception for cleaning.'),
  q('Wann nimmst du die Zahlung?', 'When do you take payment?', [['Immer beim Check-in', 'Always at check-in'], ['Beim Check-out', 'At check-out'], ['Wenn der Gast es möchte', 'Whenever the guest likes']], 0, 'Die Zahlung muss beim Check-in genommen werden.', 'Payment must be taken at check-in.'),
  q('Ein 5-jähriges Kind will mit in die Museen. Braucht es eine Salzburg Card?', 'A 5-year-old wants to visit the museums. Do they need a Salzburg Card?', [['Ja, die Kinderkarte', 'Yes, the child card'], ['Nein, Kinder unter 6 brauchen keine Karte', 'No, children under 6 do not need a card'], ['Ja, die Erwachsenenkarte', 'Yes, the adult card']], 1, 'Kinder unter 6 brauchen keine Karte; die meisten Museen sind für sie gratis.', 'Children under 6 do not need a card; most museums are free for them.'),
  q('Was kostet die 24-Stunden-Salzburg-Card für Erwachsene im Juli 2026?', 'What does the 24-hour Salzburg Card cost for an adult in July 2026?', [['35,00 €', '€35.00'], ['38,00 €', '€38.00'], ['41,00 €', '€41.00']], 1, 'Juli ist Hauptsaison (1.4.–31.10.): 24 Stunden Erwachsene 38,00 €.', 'July is high season (Apr 1–Oct 31): 24 hours adult €38.00.'),
  q('Wo findest du in Feratel die Gästekarten?', 'Where do you find the guest cards in Feratel?', [['Gästemeldung → Gästekarten', 'Gästemeldung → Gästekarten'], ['Kassenwesen → Gästekarten', 'Kassenwesen → Gästekarten'], ['Empfang → Walk In', 'Empfang → Walk In']], 0, 'In Feratel: Gästemeldung → Gästekarten, dann den Namen suchen.', 'In Feratel: Gästemeldung → Gästekarten, then find the name.'),
  q('Was musst du in Shiji ausfüllen, damit die Salzburg-Verkehr-Tickets klappen?', 'What must you fill in in Shiji for the Salzburg Verkehr tickets to work?', [['Nur den Namen des Gastes', "Only the guest's name"], ['Gastdaten inkl. Begleitperson und Geburtsdaten', 'Guest details incl. accompanying person and dates of birth'], ['Nur die Zahlungsart', 'Only the payment method']], 1, 'Gastdaten vollständig, auch Begleitperson und Geburtsdaten.', 'Complete guest details, including the accompanying person and dates of birth.'),
  q('Ein Gast möchte Festungsblick in einem Superior-Zimmer. Welchen Zimmertyp wählst du?', 'A guest wants a fortress view in a Superior room. Which room type do you choose?', [['KSU'], ['TSU'], ['TRS']], 1, 'Festungsblick → TSU. Ruhe → KSU, Schlafcouch → TRS.', 'Fortress view → TSU. Quiet → KSU, sofa bed → TRS.'),
  q('Welcher Zimmertyp hat die größte Belegung im Haus (bis 5 Personen)?', 'Which room type takes the most guests in the house (up to 5)?', [['FAM'], ['FAM2'], ['ZXSUI']], 1, 'FAM2 – Familienzimmer Superior, bis 5 Personen.', 'FAM2 – Superior family room, up to 5 guests.'),
  q('Was bedeutet die Endung HB bei einem Ratenplan?', 'What does the ending HB on a rate plan mean?', [['Nur Übernachtung', 'Room only'], ['Halbpension (Frühstück + Abendessen)', 'Half board (breakfast + dinner)'], ['Vollpension', 'Full board']], 1, 'RO = nur Übernachtung, BB = mit Frühstück, HB = Halbpension, FB = Vollpension.', 'RO = room only, BB = breakfast, HB = half board, FB = full board.'),
  q('Warum ist der Preis der Rate EXPCFB im System verborgen?', 'Why is the price of the rate EXPCFB hidden in the system?', [['Weil sie gratis ist', 'Because it is free'], ['Weil der Gast an Expedia zahlt und im Hotel meist nur Extras zahlt', 'Because the guest pays Expedia and usually only pays for extras at the hotel'], ['Weil es ein Systemfehler ist', 'Because it is a system error']], 1, 'Bei Expedia Collect kassiert Expedia; der Gast zahlt im Hotel meist nur Extras.', 'With Expedia Collect, Expedia collects; the guest usually only pays for extras at the hotel.'),
];

const pageKey = k => k;
function wiki() {
  return PAGES.map((p, i) => ({ key: p.key, order: i + 1, category: CAT, requireRead: i === 0, departments: [], title: p.title, body: p.body }));
}
function course() {
  return {
    key: 'course-house', published: true, mandatory: true, validMonths: 0, departments: ['Rezeption', 'Nachtaudit', 'Reservierung'],
    title: T('Hotel-Infos, Zimmer & Raten', 'House info, room types & rates'),
    description: T(`Zeiten und Preise, Salzburg Card, Salzburg-Verkehr-Tickets, Zimmerkategorien und Ratenpläne. ${PAGES.length} Lektionen, Kurztest mit Erklärungen, Bestehensgrenze 80 %.`,
      `Times and prices, Salzburg Card, Salzburg Verkehr tickets, room types and rate plans. ${PAGES.length} lessons, short test with explanations, pass mark 80 %.`),
    lessons: PAGES.map(p => ({ title: p.title, body: T(`# ${p.title.de}\n\n${p.body.de}`, `# ${p.title.en}\n\n${p.body.en}`) })),
    exam: { passMark: 80, drawCount: 0, questions: questions() },
  };
}
const area = () => ({ name: CAT, desc: T('Zeiten, Preise, Salzburg Card, Salzburg-Verkehr-Tickets, Zimmerkategorien und Raten.', 'Times, prices, Salzburg Card, Salzburg Verkehr tickets, room types and rates.'), categories: [CAT] });

module.exports = { wiki, course, area, questions, CATEGORY: CAT, pageKey };
