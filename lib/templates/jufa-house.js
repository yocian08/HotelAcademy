// House information of the JUFA Hotel Salzburg City, as given by the hotel (Dec 2026):
// times and prices, Salzburg Card, Salzburg Verkehr tickets (Feratel), and the document
// "Zimmerkategorien und Raten" (room types and rate plans, German; English is a translation).
// One wiki page per topic and one course with a short test.
const T = (de, en) => ({ de, en });
const CAT = 'Hotel-Infos, Zimmer & Raten';
const CAT_FAQ = 'Fragen aus der Praxis';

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
| Salzburg Card | an der Rezeption erhältlich – siehe [So verkaufst du die Salzburg Card](wiki:house-salzburg-card) |
| Ortstaxe (Stadt Salzburg) | **3,55 €** pro Person und Nacht · ab 1.1.2027 **4,00 €** · ab 1.5.2027 **4,60 €** – siehe [Ortstaxe](wiki:house-city-tax) |`,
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
| Salzburg Card | sold at reception – see [How to sell the Salzburg Card](wiki:house-salzburg-card) |
| City tax (City of Salzburg) | **€3.55** per person per night · from 1 Jan 2027 **€4.00** · from 1 May 2027 **€4.60** – see [City tax](wiki:house-city-tax) |`) },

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

  { key: 'house-city-tax', title: T('Ortstaxe (Nächtigungsabgabe) Salzburg – Beträge 2026 und 2027', 'City tax (Ortstaxe) Salzburg – amounts 2026 and 2027'), body: T(
`Die Ortstaxe (Nächtigungsabgabe) ist eine Abgabe der **Stadt Salzburg**, nicht des Hotels. Sie gilt **pro Person und Nacht**.

| Zeitraum | Pro Person und Nacht |
|---|---|
| bis 31.12.2026 | **3,55 €** |
| ab 1.1.2027 | **4,00 €** (3,50 € Ortstaxe + 0,50 € Mobilitätsbeitrag) |
| ab 1.5.2027 | **4,60 €** (3,50 € Ortstaxe + 1,10 € Mobilitätsbeitrag) |

**Beispiel:** 2 Personen, 3 Nächte im Februar 2027 → 2 × 3 × 4,00 € = **24,00 €**.

- Bei einer VCC (virtuelle Kreditkarte) ist die Ortstaxe meist **nicht** enthalten – der Gast zahlt sie vor Ort. Siehe Notiz in der Reservierung.
- Befreiungen und Aufenthalte über den Jahreswechsel oder den 1. Mai: im Zweifel die Führungskraft fragen.`,
`The city tax (Ortstaxe / Nächtigungsabgabe) is a charge of the **City of Salzburg**, not of the hotel. It applies **per person per night**.

| Period | Per person per night |
|---|---|
| until 31 Dec 2026 | **€3.55** |
| from 1 Jan 2027 | **€4.00** (€3.50 city tax + €0.50 mobility contribution) |
| from 1 May 2027 | **€4.60** (€3.50 city tax + €1.10 mobility contribution) |

**Example:** 2 people, 3 nights in February 2027 → 2 × 3 × €4.00 = **€24.00**.

- With a VCC (virtual credit card) the city tax is usually **not** included – the guest pays it on site. Check the note in the reservation.
- Exemptions, and stays over New Year or 1 May: if in doubt, ask your manager.`) },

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
4. Gästekarte ausgeben: In **Gästemeldung → Gästekarten** den Namen suchen, **rechts** in der Zeile des Gastes klicken und **Drucken** oder **per E-Mail senden** wählen.

Begleitpersonen in Shiji: [So änderst du etwas während des Aufenthalts](wiki:howto-a7-1) (*Begleitenden Gast hinzufügen*).`,
`1. Fill in the guest details in Shiji, including the **accompanying person (Begleitperson)** and the **dates of birth**.
2. In **Feratel**, go to **Gästemeldung → Gästekarten** to find the person's name.
3. If the name doesn't show, check that all details are correct and check the guest in.
4. Hand out the guest card: in **Gästemeldung → Gästekarten** search for the name, click on the **right** of the guest's row and choose **print** or **send by email**.

Accompanying guests in Shiji: [How to change a stay](wiki:howto-a7-1) (*Begleitenden Gast hinzufügen*).`) },


  // ---- hotel procedures (given by the hotel, Dec 2026) ----
  { key: 'proc-breakfast', title: T('So buchst du Frühstück als Extra dazu', 'How to add breakfast as an add-on'), body: T(
`1. **Zuerst den Ratencode prüfen!** Ist Frühstück schon in der Rate (Endung **BB**, z. B. BRFFBB), nicht noch einmal hinzufügen – siehe [Ratenpläne im System](wiki:rooms-rateplans).
2. Die Reservierung öffnen.
3. **Purchase Elements** öffnen und **Frühstück** hinzufügen.

> Extras immer zuerst in den **Purchase Elements** buchen – **bevor** du die Tagesgebühren verbuchst ([So buchst du den ganzen Aufenthalt auf die Rechnung](wiki:proc-full-stay)).

Alle Einstellungen (Menge, Verbuchen auf, Tage): [So fügst du Frühstück oder ein anderes Extra hinzu](wiki:howto-b8-4).`,
`1. **Check the rate code first!** If breakfast is already in the rate (ending **BB**, e.g. BRFFBB), do not add it again – see [Rate plans in the system](wiki:rooms-rateplans).
2. Open the reservation.
3. Go to **Purchase Elements** and add **breakfast**.

> Always post extras in **Purchase Elements** first – **before** you post the daily charges ([How to post the full stay to the bill](wiki:proc-full-stay)).

All settings (quantity, when to post, days): [How to add breakfast or another extra](wiki:howto-b8-4).`) },

  { key: 'proc-full-stay', title: T('So buchst du den ganzen Aufenthalt auf die Rechnung (Tagesgebühren)', 'How to post the full stay to the bill (Tagesgebühren)'), body: T(
`> **Zuerst:** alle Extras in den **Purchase Elements** buchen, **bevor** du die Tagesgebühren verbuchst.

1. Die Reservierung öffnen.
2. Zur **Abrechnung** gehen.
3. Oben rechts auf die **3 Punkte** klicken und **Tagesgebühren verbuchen** wählen.
4. Den **vollen Betrag** auswählen.

Mehr zur Rechnung: [So öffnest du die Rechnung eines Gastes](wiki:howto-a8-1) · [So nimmst du eine Zahlung oder Anzahlung an](wiki:howto-a8-5).`,
`> **First:** post all extras in **Purchase Elements** **before** you post the daily charges.

1. Open the reservation.
2. Go to **billing** (Abrechnung).
3. Click the **3 dots** in the top right corner and choose **Tagesgebühren verbuchen**.
4. Select the **full amount**.

More about the bill: [How to open a guest's bill](wiki:howto-a8-1) · [How to take a payment or deposit](wiki:howto-a8-5).`) },

  { key: 'proc-invoice-address', title: T('So änderst du die Adresse auf einer Rechnung (Firmenrechnung)', 'How to change the address on an invoice (Firmenrechnung)'), body: T(
`**Weg 1:** das **Profil korrigieren** (Adresse, Firma) – die Rechnung nimmt die Adresse aus dem Profil.

**Weg 2:** ein **neues Folio** anlegen:
1. Neues Folio erstellen und unter **Folio suchen** den **Firmennamen** suchen.
2. **Alles** vom alten Folio auf das neue Folio **übertragen**.

**Lässt sich nichts übertragen?** Auf die **3 Punkte über „Wird verbucht“** klicken → **Rechnung korrigieren** → dann auf das neue Folio mit den richtigen Daten übertragen.

Siehe auch: [So stornierst oder verschiebst du eine falsche Buchung](wiki:howto-a8-6) · [So teilst du die Rechnung auf](wiki:howto-b1-3).`,
`**Option 1:** **correct the profile** (address, company) – the invoice takes the address from the profile.

**Option 2:** create a **new folio**:
1. Create a new folio and search for the **company name** in **Folio suchen**.
2. **Transfer everything** from the old folio to the new one.

**Cannot transfer?** Click the **3 dots above "Wird verbucht"** → **Rechnung korrigieren** → then transfer to the new folio with the correct details.

See also: [How to void or move a wrong posting](wiki:howto-a8-6) · [How to split the bill](wiki:howto-b1-3).`) },

  { key: 'proc-after-checkout', title: T('Nach den Check-outs um 11 Uhr: VCCs eingelöst, alle Gäste bezahlt', 'After the 11 am check-outs: VCCs redeemed, all guests paid'), body: T(
`Wenn die Check-outs um 11:00 Uhr erledigt sind:

1. Prüfen, dass **alle VCCs eingelöst** sind.
2. Prüfen, dass **alle Gäste bezahlt** haben.
3. Hat ein Gast **nicht bezahlt**: das Konto **mit offenem Konto auschecken** (*Mit offenem Konto auschecken*).

> **Das ist Pflicht.** Wird es nicht gemacht, können die **nächsten Gäste nicht einchecken**.

Siehe: [Weitere Check-out-Arten (früh, mit offenem Konto, Null-Saldo)](wiki:howto-a9-2) · [So checkst du einen Gast aus](wiki:howto-a9-1).`,
`When the check-outs are done at 11 am:

1. Make sure **all VCCs are redeemed**.
2. Make sure **all guests have paid**.
3. If a guest **did not pay**: check the account out **with open account** (*Mit offenem Konto auschecken*).

> **This is a must.** If it is not done, the **next guests cannot check in**.

See: [Other ways to check out (early, open account, zero balance)](wiki:howto-a9-2) · [How to check out a guest](wiki:howto-a9-1).`) },

  { key: 'proc-outage', title: T('Shiji geht nicht: Notfall-Ablauf (Ausfall)', 'Shiji is down: the outage procedure'), body: T(
`Den **Ausfall-Ablauf** starten:

- **Papier-Meldescheine** für die Anreisen verwenden.
- Die **manuelle Liste** der Anreisen und der In-House-Gäste nutzen (**Backup-Liste** – liegt an der Rezeption, vom Nachtdienst).
- **Schlüssel manuell** ausgeben.
- **Zahlungen sorgfältig** notieren.
- **Alle Belege** aufbewahren.

Den Fehler melden: [So meldest du einen Fehler](wiki:proc-report-error).`,
`Start the **outage procedure**:

- Use **paper registration forms** for arrivals.
- Use the **manual list** of arrivals and in-house guests (the **backup list** – at reception, from the night shift).
- **Issue keys manually.**
- **Record payments carefully.**
- **Keep all receipts.**

Report the error: [How to report an error](wiki:proc-report-error).`) },

  { key: 'proc-report-error', title: T('So meldest du einen Fehler', 'How to report an error'), body: T(
`Schreib in die Meldung:

- **Was wurde gemacht?**
- **Was wurde erwartet?**
- **Was ist passiert?**
- **Reservierungs- oder Zimmernummer**, **Uhrzeit**, **Benutzer**, **Fehlermeldung**, **Screenshot**.

Senden an: **E-Mail: fom.salzburg@jufahotels.com**`,
`Put this in the report:

- **What was done?**
- **What was expected?**
- **What happened?**
- **Reservation or room number**, **time**, **user**, **error message**, **screenshot**.

Send it to: **e-mail: fom.salzburg@jufahotels.com**`) },

  { key: 'proc-report-shiji', managersOnly: true, title: T('Fehler an Shiji melden (nur Leitung)', 'Reporting an error to Shiji (managers only)'), body: T(
`**Nur für die Leitung (Manager und höher).**

Was in die Meldung gehört, steht in [So meldest du einen Fehler](wiki:proc-report-error). An Shiji senden:
- **Ticket-Portal:** support-intl-pms.shijigroup.com
- **E-Mail:** pms.support@shijigroup.com`,
`**Managers and above only.**

What goes into the report is on [How to report an error](wiki:proc-report-error). Send it to Shiji:
- **Ticket portal:** support-intl-pms.shijigroup.com
- **E-mail:** pms.support@shijigroup.com`) },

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


// ---- questions from practice (FAQ), reviewed by the hotel ----
const FAQ = [
  // ---------- common sense at the desk (asked by the front office manager) ----------
  { key: 'faq-no-mod', title: T('Es ist keine Leitung im Dienst. Wer entscheidet?', 'There is no manager on duty. Who decides?'), body: T(
`**Du.** Ist keine Leitung im Dienst, **bist du der Manager on Duty (MOD)** und übernimmst die Kontrolle.

1. **Entscheide selbst**, ruhig und freundlich. Warte nicht auf jemanden, der nicht da ist.
2. Halte dich an die SOPs. Steht dort nichts, entscheide mit **gesundem Menschenverstand**: Was ist sicher, fair für den Gast und gut für das Hotel?
3. **Kümmere dich bis zum Ende darum.** Gib nichts halb erledigt an die nächste Schicht weiter.
4. **Schreib alles in die Schichtübergabe:** was passiert ist, was du entschieden hast und warum.
5. **Informiere die Leitung danach**, bei der nächsten Gelegenheit.

Anrufen musst du die Leitung nur im **Notfall** (Feuer, Verletzung, Polizei, Gefahr für Gäste oder Mitarbeitende).`,
`**You.** When there is no manager on duty, **you are the manager on duty (MOD)** and you take control.

1. **Decide yourself**, calmly and friendly. Do not wait for someone who is not there.
2. Follow the SOPs. If they do not cover it, use **common sense**: what is safe, fair to the guest and good for the hotel?
3. **See it through.** Do not hand anything half-done to the next shift.
4. **Write everything in the shift handover:** what happened, what you decided and why.
5. **Tell the manager afterwards**, at the next opportunity.

Only call the manager in an **emergency** (fire, injury, police, danger to guests or staff).`) },
  { key: 'faq-room-move-no-mod', title: T('Du musst einen Zimmerwechsel machen und es ist keine Leitung im Dienst. Wie gehst du vor?', 'You must do a room move and there is no manager on duty. How do you do it?'), body: T(
`Du machst ihn **selbst**. Ohne Leitung im Dienst bist du der Manager on Duty.

1. Prüfe, ob bei der Reservierung **„Do not move“** steht.
2. Such ein **freies, sauberes Zimmer** derselben Kategorie aus (ein Upgrade nur, wenn nichts anderes frei ist).
3. In Shiji: In-House-Zeile ⋮ → **Zimmerwechsel**.
4. **Neuen Schlüssel erstellen** und die alten Karten einsammeln (die alten funktionieren nicht mehr).
5. **Housekeeping sagen**, dass das alte Zimmer schmutzig ist.
6. Ist der Gast nicht da: sein **Gepäck kommt in den Gepäckraum** (siehe „Gepäck beim Zimmerwechsel“).
7. Schreib den Wechsel und den Grund in die **Schichtübergabe** und informiere die Leitung danach.

So geht es in Shiji: [So änderst du etwas während des Aufenthalts](wiki:howto-a7-1).`,
`You do it **yourself**. With no manager on duty, you are the manager on duty.

1. Check whether the reservation says **"Do not move"**.
2. Pick a **vacant, clean room** of the same category (an upgrade only if nothing else is free).
3. In Shiji: in-house row ⋮ → **Zimmerwechsel** (room change).
4. **Make a new key** and collect the old cards (the old ones stop working).
5. **Tell housekeeping** the old room is dirty.
6. If the guest is out: their **luggage goes to the luggage room** (see "Luggage during a room move").
7. Write the move and the reason in the **shift handover** and tell the manager afterwards.

How to do it in Shiji: [How to change a stay](wiki:howto-a7-1).`) },
  { key: 'faq-room-move-luggage', title: T('Gepäck beim Zimmerwechsel: Der Gast ist erst abends wieder da. Bleibt das Gepäck im Zimmer?', 'Luggage during a room move: the guest is only back in the evening. Does the luggage stay in the room?'), body: T(
`Beispiel: Ein Gast muss das Zimmer wechseln. Er ist morgens kurz da und kommt erst gegen 21 Uhr zurück. Das Haus ist nicht ausgebucht, aber es sind nur noch 1–2 Zimmer frei. Darf der Gast sein Gepäck bis 21 Uhr im alten Zimmer lassen, oder lagerst du es hinten ein?

**Nein. Das Gepäck kommt immer in den Gepäckraum hinten.**

- Das alte Zimmer muss **gereinigt und wieder verkauft** werden können, gerade wenn nur noch wenige Zimmer frei sind.
- Im Gepäckraum ist das Gepäck **sicher**, und alle wissen, wo es ist.
- Sag dem Gast morgens, dass sein Gepäck hinten steht und er es bei der Rückkehr an der Rezeption bekommt.
- Notier es in der **Schichtübergabe**, damit die Abendschicht Bescheid weiß.`,
`Example: a guest must move rooms. They are here briefly in the morning and only come back around 9pm (21:00). The hotel is not full, but only 1–2 rooms are left. Can the guest leave their luggage in the old room until 9pm, or do you store it in the back?

**No. The luggage always goes to the luggage room in the back.**

- The old room must be **cleaned and sold again**, especially when only a few rooms are left.
- In the luggage room the luggage is **safe**, and everyone knows where it is.
- Tell the guest in the morning that their luggage is in the back and they get it at the desk when they return.
- Note it in the **shift handover** so the evening shift knows.`) },
  { key: 'faq-room-not-clean', title: T('Der Gast ist da, aber das Zimmer ist noch nicht sauber. Darfst du ihn trotzdem einchecken?', 'The guest is here but the room is not clean yet. Can you check them in anyway?'), body: T(
`**Nein.** Du checkst nur in ein **sauberes** Zimmer ein.

- Biete an, das **Gepäck im Gepäckraum** zu lassen.
- Setz den Gast auf die **Warteschlange** in Shiji und sag ihm ungefähr, wann das Zimmer fertig ist.
- Gib Housekeeping Bescheid, dass das Zimmer **dringend** ist.
- Ist ein anderes sauberes Zimmer derselben Kategorie frei, nimm das.`,
`**No.** You only check in to a **clean** room.

- Offer to keep the **luggage in the luggage room**.
- Add the guest to the **queue** in Shiji and tell them roughly when the room will be ready.
- Tell housekeeping the room is **urgent**.
- If another clean room of the same category is free, use that one.`) },
  { key: 'faq-guest-whereabouts', title: T('Jemand fragt, ob ein bestimmter Gast bei uns wohnt oder in welchem Zimmer. Was sagst du?', 'Someone asks whether a certain guest is staying with us, or in which room. What do you say?'), body: T(
`**Nichts davon.** Du sagst nie, ob jemand bei uns wohnt, und nie eine Zimmernummer (Datenschutz und Sicherheit).

- Sag freundlich: „Dazu kann ich leider keine Auskunft geben.“
- Biete an, eine **Nachricht** entgegenzunehmen. Ob der Gast da ist, entscheidet dann der Gast selbst.
- Am Telefon: Du kannst anbieten, den Anruf **zu verbinden**, ohne die Zimmernummer zu nennen.
- Sag auch Gästen ihre eigene Zimmernummer nicht laut vor anderen.`,
`**Neither.** You never say whether someone is staying with us, and never give a room number (data protection and safety).

- Say friendly: "I'm sorry, I can't give out that information."
- Offer to take a **message**. Whether the guest is here is then up to the guest.
- On the phone: you can offer to **put the call through**, without saying the room number.
- Do not say a guest's own room number out loud in front of others either.`) },
  { key: 'faq-key-without-id', title: T('Jemand sagt, er wohnt in Zimmer 214, und möchte einen neuen Schlüssel. Was tust du?', 'Someone says they are in room 214 and wants a new key. What do you do?'), body: T(
`**Erst prüfen, dann den Schlüssel machen.**

1. Lass dir den **Namen** sagen (nicht nur die Zimmernummer) und vergleiche ihn mit der Reservierung.
2. Lass dir einen **Ausweis** zeigen.
3. Nur wenn die Person **auf der Reservierung steht**, machst du einen Schlüssel.
4. Karte verloren: **Neuen Schlüssel erstellen** (die alten Karten funktionieren dann nicht mehr). Zweite Karte für denselben Gast: **Duplizieren**.

Steht die Person nicht auf der Reservierung: **keinen Schlüssel**, auch wenn sie freundlich ist oder es eilig hat.`,
`**Check first, then make the key.**

1. Ask for the **name** (not only the room number) and compare it with the reservation.
2. Ask to see an **ID**.
3. Only if the person **is on the reservation** do you make a key.
4. Lost card: **make a new key** (the old cards then stop working). Second card for the same guest: **duplicate**.

If the person is not on the reservation: **no key**, even if they are friendly or in a hurry.`) },
  { key: 'faq-dont-know', title: T('Ein Gast fragt etwas und du weißt die Antwort nicht. Was tust du?', 'A guest asks something and you do not know the answer. What do you do?'), body: T(
`**Nicht raten.** Eine falsche Auskunft ist schlimmer als ein kurzes Warten.

1. Sag ehrlich: „Das schaue ich gleich für Sie nach.“
2. Such im **Wiki** oder frag den **Assistenten** in der App.
3. Findest du es nicht: frag eine Kollegin oder einen Kollegen. Ist keine Leitung im Dienst, entscheidest du mit gesundem Menschenverstand (du bist MOD).
4. **Komm zum Gast zurück**, auch wenn du nur sagen kannst, bis wann du es weißt.`,
`**Do not guess.** A wrong answer is worse than a short wait.

1. Say honestly: "Let me check that for you right away."
2. Search the **wiki** or ask the **assistant** in the app.
3. If you cannot find it: ask a colleague. If there is no manager on duty, decide with common sense (you are the MOD).
4. **Go back to the guest**, even if you can only say by when you will know.`) },
  { key: 'faq-partial-refund', title: T('Ein Gast storniert und möchte nur einen Teil der Anzahlung zurück. Geht das?', 'A guest cancels and wants only part of the deposit back. Is that possible?'), body: T(
`**Nein.** Rückerstattungen sind **immer der volle Betrag**, der Grund ist Pflicht.

- Online-Kartenzahlungen gehen automatisch zurück, andere manuell.
- Ist die Reservierung schon In-House, storniert oder No-Show: nur per **Überweisung**.
- **Vorher die Leitung kontaktieren.**`,
`**No.** Refunds are **always the full amount**, the reason is mandatory.

- Online card payments go back automatically, others manually.
- If the reservation is already in-house, cancelled or no-show: only by **bank transfer**.
- **Contact the manager before.**`) },
  { key: 'faq-deposit-recipient', title: T('Auf der Anzahlungsrechnung steht der falsche Empfänger. Was mache ich?', 'The deposit invoice has the wrong recipient. What do I do?'), body: T(
`**Rechnung nicht löschen.**

1. Beim beglichenen Folio das Aktionsmenü öffnen: **Correct Advanced Deposit → Change Invoice Recipient**.
2. Das richtige Profil wählen.
3. Einen **Grund** eintragen.

Es entstehen eine korrigierte Rechnung, eine Gutschrift und die verbleibende Buchung.`,
`**Don't delete the invoice.**

1. On the settled folio open the action menu: **Correct Advanced Deposit → Change Invoice Recipient**.
2. Choose the right profile.
3. Enter a **reason**.

You get a corrected invoice, a credit note and the remaining posting.`) },
  { key: 'faq-eod-colours', title: T('Im End-of-Day-Dashboard sind rote und orange Meldungen. Was ist der Unterschied?', 'The End of Day dashboard shows red and orange items. What is the difference?'), body: T(
`- **Rot = Problem:** blockiert den Tagesabschluss und muss gelöst werden (z. B. Gast nicht ausgecheckt, Kasse offen mit Zahlungen).
- **Orange = Warnung:** blockiert nicht (z. B. Gast nicht eingecheckt → wird No-Show, offene Konten werden verlängert).

Der ganze Ablauf: [So machst du den Tagesabschluss](wiki:howto-a13-2).`,
`- **Red = problem:** blocks the end of day and must be fixed (e.g. guest not checked out, cashier open with payments).
- **Orange = warning:** does not block (e.g. guest not checked in → becomes no-show, open accounts are extended).

The whole procedure: [How to run the night audit](wiki:howto-a13-2).`) },
  { key: 'faq-sleep-discrepancy', title: T('Was ist eine „Sleep Discrepancy“ und wie löse ich sie?', 'What is a "sleep discrepancy" and how do I fix it?'), body: T(
`Das System sagt **belegt**, das Housekeeping meldet **frei**.

1. Im EOD-Dashboard **Housekeeping** aufklappen.
2. **Change status** → von belegt auf **frei**.

Eine **„Skip Discrepancy“** ist umgekehrt (frei → belegt). Differenzen an die **Leitung bzw. die nächste Schicht** melden.`,
`The system says **occupied**, housekeeping reports **vacant**.

1. In the EOD dashboard expand **housekeeping**.
2. **Change status** → from occupied to **vacant**.

A **"skip discrepancy"** is the reverse (vacant → occupied). Report discrepancies to the **manager or next shift**.`) },
  { key: 'faq-folio-signing', title: T('„Folio still requires signing“ (Folio muss noch signiert werden) – was tun?', '"Folio still requires signing" – what do I do?'), body: T(
`Die Meldung bedeutet: Bei diesem Folio **fehlt noch die Signatur** (Fiskal-Signatur).

Beispiel: *Folio number 3 with reservation guest name Volderauer, Barbara still requires folio signing. (Account number RSK-151-00008733)*

1. Öffne die Reservierung. Du kannst nach dem **Namen** des Gastes oder nach der **Kontonummer** aus der Meldung suchen (z. B. RSK-151-00008733).
2. Klicke auf **Abrechnung anzeigen**.
3. Geh zu dem Folio aus der Meldung (z. B. **Folio 3**).
4. Klicke auf **Retry**.
5. Prüfe: Steht jetzt eine **Rechnungsnummer** beim Folio, ist es signiert. Die Meldung verschwindet und du kannst mit dem Tagesabschluss weitermachen.

## Klappt Retry nicht?
- Mach einen **Screenshot** vom Folio und von der Meldung.
- Schick ihn an **pms.support@shijigroup.com** und **informiere die Leitung**.
- Mach das **vor** dem Tagesabschluss. Ein Folio ohne Signatur ist kein gültiger Beleg.

## Warum passiert das?
In Österreich muss jeder Beleg elektronisch signiert werden (RKSV, über GlobalTrust). War die Verbindung zum Signatur-Dienst beim Abschließen des Folios kurz weg, fehlt die Signatur. **Retry** holt sie nach.`,
`The message means: the **signature is still missing** on this folio (fiscal signature).

Example: *Folio number 3 with reservation guest name Volderauer, Barbara still requires folio signing. (Account number RSK-151-00008733)*

1. Open the reservation. You can search by the guest's **name** or by the **account number** in the message (e.g. RSK-151-00008733).
2. Click **View billing** (Abrechnung anzeigen).
3. Go to the folio named in the message (e.g. **folio 3**).
4. Click **Retry**.
5. Check: if an **invoice number** now shows on the folio, it is signed. The message disappears and you can carry on with the end of day.

## Retry does not work?
- Take a **screenshot** of the folio and the message.
- Send it to **pms.support@shijigroup.com** and **tell your manager**.
- Do this **before** the end of day. A folio without a signature is not a valid receipt.

## Why does this happen?
In Austria every receipt must be signed electronically (RKSV, through GlobalTrust). If the connection to the signing service dropped for a moment when the folio was closed, the signature is missing. **Retry** adds it.`) },
];

const q = (de, en, opts, answer, exDe, exEn) => ({ text: T(de, en), type: 'single', options: opts.map(([a, b]) => T(a, b === undefined ? a : b)), answer: [answer], explain: T(exDe, exEn) });
const questions = () => [
  q('Es ist keine Leitung im Dienst und ein Gast hat ein Problem. Was machst du?', 'There is no manager on duty and a guest has a problem. What do you do?', [['Den Gast bitten, morgen wiederzukommen', 'Ask the guest to come back tomorrow'], ['Du bist MOD: selbst entscheiden, lösen, in der Übergabe notieren, Leitung danach informieren', 'You are the MOD: decide yourself, solve it, note it in the handover, tell the manager afterwards'], ['Die Leitung zu Hause anrufen, egal worum es geht', 'Call the manager at home whatever it is']], 1, 'Ohne Leitung im Dienst bist du der Manager on Duty und übernimmst die Kontrolle. Anrufen nur im Notfall.', 'With no manager on duty you are the manager on duty and take control. Call only in an emergency.'),
  q('Ein Gast muss das Zimmer wechseln und kommt erst um 21 Uhr zurück. Es sind nur noch 1–2 Zimmer frei. Wohin kommt sein Gepäck?', 'A guest must move rooms and is only back at 9 pm. Only 1–2 rooms are left. Where does the luggage go?', [['Es bleibt bis 21 Uhr im alten Zimmer', 'It stays in the old room until 9 pm'], ['Immer in den Gepäckraum hinten', 'Always to the luggage room in the back'], ['Ins neue Zimmer, ohne den Gast zu fragen', 'Into the new room without asking the guest']], 1, 'Gepäck kommt immer in den Gepäckraum: Das alte Zimmer muss gereinigt und wieder verkauft werden, und das Gepäck ist dort sicher.', 'Luggage always goes to the luggage room: the old room must be cleaned and sold again, and the luggage is safe there.'),
  q('Du musst einen Zimmerwechsel machen, keine Leitung ist im Dienst. Was stimmt?', 'You must do a room move, no manager is on duty. What is right?', [['Warten, bis morgen eine Leitung da ist', 'Wait until a manager is in tomorrow'], ['Selbst machen: „Do not move“ prüfen, Zimmerwechsel, neuer Schlüssel, Housekeeping informieren, Übergabe', 'Do it yourself: check "Do not move", room change, new key, tell housekeeping, handover'], ['Den Gast selbst ein Zimmer aussuchen lassen', 'Let the guest choose a room themselves']], 1, 'Ohne Leitung bist du MOD und machst den Zimmerwechsel selbst, nach SOP.', 'With no manager you are the MOD and do the room move yourself, following the SOP.'),
  q('Jemand fragt an der Rezeption, in welchem Zimmer Herr Maier wohnt. Was sagst du?', 'Someone at the desk asks which room Mr Maier is in. What do you say?', [['Die Zimmernummer, wenn die Person nett ist', 'The room number if the person is nice'], ['Keine Auskunft, aber eine Nachricht annehmen', 'No information, but offer to take a message'], ['Nur ob er im Haus ist', 'Only whether he is in the hotel']], 1, 'Nie bestätigen, ob jemand bei uns wohnt, und nie eine Zimmernummer nennen. Eine Nachricht annehmen ist in Ordnung.', 'Never confirm whether someone is staying with us and never give a room number. Taking a message is fine.'),
  q('Das Zimmer ist noch nicht sauber, der Gast ist schon da. Was machst du?', 'The room is not clean yet and the guest is already here. What do you do?', [['Trotzdem einchecken, Housekeeping kommt später', 'Check in anyway, housekeeping comes later'], ['Gepäck einlagern, Gast auf die Warteschlange, Housekeeping Bescheid geben', 'Store the luggage, put the guest in the queue, tell housekeeping'], ['Den Gast wegschicken', 'Send the guest away']], 1, 'Nur in ein sauberes Zimmer einchecken. Bis dahin Gepäck einlagern und den Gast auf die Warteschlange setzen.', 'Only check in to a clean room. Until then store the luggage and put the guest in the queue.'),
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
  q('Wie viel Ortstaxe zahlen 2 Personen für 3 Nächte im Februar 2027?', 'How much city tax do 2 people pay for 3 nights in February 2027?', [['21,30 €', '€21.30'], ['24,00 €', '€24.00'], ['27,60 €', '€27.60']], 1, 'Ab 1.1.2027 sind es 4,00 € pro Person und Nacht (3,50 € Ortstaxe + 0,50 € Mobilitätsbeitrag): 2 × 3 × 4,00 € = 24,00 €.', 'From 1 Jan 2027 it is €4.00 per person per night (€3.50 city tax + €0.50 mobility contribution): 2 × 3 × €4.00 = €24.00.'),
  q('Wie gibst du in Feratel die Gästekarte aus?', 'How do you hand out the guest card in Feratel?', [['Gästekarten → Namen suchen → rechts in der Zeile → Drucken oder per E-Mail senden', "Gästekarten → search the name → click on the right of the row → print or send by email"], ['Check-in rückgängig machen', 'Undo the check-in'], ['In Shiji auf Schlüssel erstellen', 'Make key in Shiji']], 0, 'In Gästemeldung → Gästekarten den Namen suchen, rechts in der Zeile klicken und Drucken oder per E-Mail senden wählen.', "In Gästemeldung → Gästekarten search for the name, click on the right of the row and choose print or send by email."),
  q('Wo findest du in Feratel die Gästekarten?', 'Where do you find the guest cards in Feratel?', [['Gästemeldung → Gästekarten', 'Gästemeldung → Gästekarten'], ['Kassenwesen → Gästekarten', 'Kassenwesen → Gästekarten'], ['Empfang → Walk In', 'Empfang → Walk In']], 0, 'In Feratel: Gästemeldung → Gästekarten, dann den Namen suchen.', 'In Feratel: Gästemeldung → Gästekarten, then find the name.'),
  q('Was musst du in Shiji ausfüllen, damit die Salzburg-Verkehr-Tickets klappen?', 'What must you fill in in Shiji for the Salzburg Verkehr tickets to work?', [['Nur den Namen des Gastes', "Only the guest's name"], ['Gastdaten inkl. Begleitperson und Geburtsdaten', 'Guest details incl. accompanying person and dates of birth'], ['Nur die Zahlungsart', 'Only the payment method']], 1, 'Gastdaten vollständig, auch Begleitperson und Geburtsdaten.', 'Complete guest details, including the accompanying person and dates of birth.'),
  q('Ein Gast möchte Festungsblick in einem Superior-Zimmer. Welchen Zimmertyp wählst du?', 'A guest wants a fortress view in a Superior room. Which room type do you choose?', [['KSU'], ['TSU'], ['TRS']], 1, 'Festungsblick → TSU. Ruhe → KSU, Schlafcouch → TRS.', 'Fortress view → TSU. Quiet → KSU, sofa bed → TRS.'),
  q('Welcher Zimmertyp hat die größte Belegung im Haus (bis 5 Personen)?', 'Which room type takes the most guests in the house (up to 5)?', [['FAM'], ['FAM2'], ['ZXSUI']], 1, 'FAM2 – Familienzimmer Superior, bis 5 Personen.', 'FAM2 – Superior family room, up to 5 guests.'),
  q('Was bedeutet die Endung HB bei einem Ratenplan?', 'What does the ending HB on a rate plan mean?', [['Nur Übernachtung', 'Room only'], ['Halbpension (Frühstück + Abendessen)', 'Half board (breakfast + dinner)'], ['Vollpension', 'Full board']], 1, 'RO = nur Übernachtung, BB = mit Frühstück, HB = Halbpension, FB = Vollpension.', 'RO = room only, BB = breakfast, HB = half board, FB = full board.'),
  q('Ein Gast möchte Frühstück dazubuchen. Was prüfst du zuerst?', 'A guest wants to add breakfast. What do you check first?', [['Den Ratencode – ist Frühstück schon drin (BB)?', 'The rate code – is breakfast already included (BB)?'], ['Die Zimmernummer', 'The room number'], ['Die Kasse', 'The cashier']], 0, 'Erst den Ratencode prüfen, dann in den Purchase Elements Frühstück hinzufügen.', 'Check the rate code first, then add breakfast in Purchase Elements.'),
  q('Du willst den ganzen Aufenthalt auf die Rechnung buchen. Was machst du vorher?', 'You want to post the full stay to the bill. What do you do first?', [['Alle Extras in den Purchase Elements buchen', 'Post all extras in Purchase Elements'], ['Den Gast auschecken', 'Check the guest out'], ['Ein neues Folio anlegen', 'Create a new folio']], 0, 'Extras zuerst in den Purchase Elements buchen, dann Abrechnung → 3 Punkte → Tagesgebühren verbuchen → voller Betrag.', 'Post extras in Purchase Elements first, then billing → 3 dots → Tagesgebühren verbuchen → full amount.'),
  q('Die Rechnung soll an eine Firma gehen, aber die Posten lassen sich nicht übertragen. Was tust du?', 'The invoice must go to a company, but the postings cannot be transferred. What do you do?', [['Die Rechnung löschen', 'Delete the invoice'], ['3 Punkte über „Wird verbucht“ → Rechnung korrigieren, dann aufs neue Folio übertragen', '3 dots above "Wird verbucht" → Rechnung korrigieren, then transfer to the new folio'], ['Alles neu buchen', 'Post everything again']], 1, 'Über „Rechnung korrigieren“ und dann auf das neue Folio mit den richtigen Daten übertragen.', 'Use "Rechnung korrigieren" and then transfer to the new folio with the correct details.'),
  q('Ein Gast storniert und möchte nur einen Teil der Anzahlung zurück. Was stimmt?', 'A guest cancels and wants only part of the deposit back. What is right?', [['Das geht, du erstattest den gewünschten Teil', 'That is fine, refund the part they want'], ['Nein – Rückerstattungen sind immer der volle Betrag; vorher die Leitung kontaktieren', 'No – refunds are always the full amount; contact the manager before'], ['Nur in bar', 'Only in cash']], 1, 'Immer der volle Betrag, Grund ist Pflicht, vorher die Leitung kontaktieren.', 'Always the full amount, reason is mandatory, contact the manager before.'),
  q('Im End-of-Day-Dashboard steht eine orange Meldung. Was heißt das?', 'The End of Day dashboard shows an orange item. What does it mean?', [['Problem – blockiert den Tagesabschluss', 'Problem – blocks the end of day'], ['Warnung – blockiert nicht', 'Warning – does not block'], ['Systemfehler', 'System error']], 1, 'Rot = Problem (blockiert), Orange = Warnung (blockiert nicht).', 'Red = problem (blocks), orange = warning (does not block).'),
  q('Das System sagt „belegt“, das Housekeeping meldet „frei“. Wie heißt das?', 'The system says occupied, housekeeping reports vacant. What is this called?', [['Sleep Discrepancy'], ['Skip Discrepancy'], ['No-Show']], 0, 'Sleep Discrepancy: belegt laut System, frei laut Housekeeping. Skip ist umgekehrt.', 'Sleep discrepancy: occupied in the system, vacant per housekeeping. Skip is the reverse.'),
  q('Nach den Check-outs um 11 Uhr hat ein Gast nicht bezahlt. Was machst du?', 'After the 11 am check-outs a guest has not paid. What do you do?', [['Nichts, das macht der Nachtdienst', 'Nothing, the night shift does it'], ['Das Konto mit offenem Konto auschecken – sonst können die nächsten Gäste nicht einchecken', 'Check the account out with open account – otherwise the next guests cannot check in'], ['Die Reservierung stornieren', 'Cancel the reservation']], 1, 'Pflicht: VCCs eingelöst, alle bezahlt, sonst mit offenem Konto auschecken.', 'A must: VCCs redeemed, everyone paid, otherwise check out with open account.'),
  q('Shiji fällt aus. Was gehört zum Ausfall-Ablauf?', 'Shiji is down. What is part of the outage procedure?', [['Gäste warten lassen, bis Shiji wieder geht', 'Make guests wait until Shiji is back'], ['Papier-Meldescheine, Backup-Liste, Schlüssel manuell, Zahlungen notieren, Belege aufbewahren', 'Paper registration forms, backup list, keys manually, record payments, keep receipts'], ['Alle Anreisen stornieren', 'Cancel all arrivals']], 1, 'Papier-Meldescheine, manuelle Backup-Liste vom Nachtdienst, Schlüssel manuell, Zahlungen sorgfältig notieren, alle Belege aufbewahren.', 'Paper forms, the manual backup list from the night shift, keys manually, record payments carefully, keep all receipts.'),
  q('An wen meldest du als Rezeptionist:in einen Fehler?', 'Who do you report an error to as receptionist?', [['fom.salzburg@jufahotels.com'], ['pms.support@shijigroup.com'], ['Direkt an den Gast', 'Directly to the guest']], 0, 'Mitarbeitende melden an fom.salzburg@jufahotels.com; an Shiji meldet nur die Leitung.', 'Staff report to fom.salzburg@jufahotels.com; only managers report to Shiji.'),
  q('Warum ist der Preis der Rate EXPCFB im System verborgen?', 'Why is the price of the rate EXPCFB hidden in the system?', [['Weil sie gratis ist', 'Because it is free'], ['Weil der Gast an Expedia zahlt und im Hotel meist nur Extras zahlt', 'Because the guest pays Expedia and usually only pays for extras at the hotel'], ['Weil es ein Systemfehler ist', 'Because it is a system error']], 1, 'Bei Expedia Collect kassiert Expedia; der Gast zahlt im Hotel meist nur Extras.', 'With Expedia Collect, Expedia collects; the guest usually only pays for extras at the hotel.'),
];

const pageKey = k => k;
// Earlier texts of pages that were improved later. A page that still has an earlier text (nobody edited it)
// gets the new text when the app starts; edited pages are left alone.
const OLD_TEXTS = {
  'faq-folio-signing': [{
    title: { de: 'Beim Tagesabschluss steht „Folio still requires signing“. Was tun?', en: 'The end of day says "Folio still requires signing". What do I do?' },
    body: { de: '1. **Abrechnung anzeigen**.\n2. Beim betroffenen Folio auf **Retry** klicken.\n\nKlappt es nicht: **die Leitung kontaktieren**.',
      en: '1. **View billing** (Abrechnung anzeigen).\n2. Click **Retry** on the folio.\n\nIf that does not work: **contact the manager**.' },
  }],
};
const same = (a, b) => a && b && typeof a === 'object' && typeof b === 'object' && a.de === b.de && a.en === b.en;
/** bring unedited pages (and their lessons in the house course) up to the current text; returns how many changed */
function refreshPages(d, t) {
  let n = 0;
  const cur = new Map([...PAGES, ...FAQ].map(p => [p.key, p]));
  for (const [key, olds] of Object.entries(OLD_TEXTS)) {
    const now = cur.get(key); if (!now) continue;
    // saved pages carry no template key: a page is the old one when its title and text are still exactly the old ones
    for (const w of d.wiki || []) {
      if (!olds.some(o => same(o.body, w.body) && same(o.title, w.title))) continue;
      w.title = now.title; w.body = now.body; w.updatedAt = t; n++;
    }
    for (const c of d.courses || []) for (const l of c.lessons || []) {
      const o = olds.find(o => same(l.body, { de: `# ${o.title.de}\n\n${o.body.de}`, en: `# ${o.title.en}\n\n${o.body.en}` }));
      if (!o) continue;
      l.title = now.title; l.body = { de: `# ${now.title.de}\n\n${now.body.de}`, en: `# ${now.title.en}\n\n${now.body.en}` }; c.updatedAt = t; n++;
    }
  }
  return n;
}
function wiki() {
  return [...PAGES.map((p, i) => ({ key: p.key, order: i + 1, category: CAT, requireRead: i === 0, departments: [], managersOnly: !!p.managersOnly, title: p.title, body: p.body })),
    ...FAQ.map((p, i) => ({ key: p.key, order: i + 1, category: CAT_FAQ, requireRead: false, departments: [], title: p.title, body: p.body }))];
}
function course() {
  return {
    key: 'course-house', published: true, mandatory: true, validMonths: 0, departments: ['Rezeption', 'Nachtaudit', 'Reservierung'],
    title: T('Hotel-Infos, Zimmer & Raten', 'House info, room types & rates'),
    description: T(`Zeiten und Preise, Salzburg Card, Salzburg-Verkehr-Tickets, Abläufe an der Rezeption, Zimmerkategorien und Ratenpläne, Fragen aus der Praxis. ${PAGES.length + FAQ.length} Lektionen, Kurztest mit Erklärungen, Bestehensgrenze 80 %.`,
      `Times and prices, Salzburg Card, Salzburg Verkehr tickets, desk procedures, room types and rate plans, questions from practice. ${PAGES.length + FAQ.length} lessons, short test with explanations, pass mark 80 %.`),
    lessons: [...PAGES.filter(p => !p.managersOnly), ...FAQ].map(p => ({ title: p.title, body: T(`# ${p.title.de}\n\n${p.body.de}`, `# ${p.title.en}\n\n${p.body.en}`) })),
    exam: { passMark: 80, drawCount: 0, questions: questions() },
  };
}
const area = () => ({ name: CAT, desc: T('Zeiten, Preise, Salzburg Card, Salzburg-Verkehr-Tickets, Abläufe, Zimmerkategorien und Raten.', 'Times, prices, Salzburg Card, Salzburg Verkehr tickets, procedures, room types and rates.'), categories: [CAT] });

const faqArea = () => ({ name: CAT_FAQ, desc: T('Kurze Antworten auf Fragen, die an der Rezeption oft vorkommen.', 'Short answers to questions that come up at the desk.'), categories: [CAT_FAQ] });

// Pages added after a hotel was set up: hotels that use the JUFA help pages get the ones they are missing on start.
const ADDED = ['faq-no-mod', 'faq-room-move-no-mod', 'faq-room-move-luggage', 'faq-room-not-clean', 'faq-guest-whereabouts', 'faq-key-without-id', 'faq-dont-know'];
/** add missing new help pages; links to other template pages are pointed at the hotel's page with the same title */
function addPages(d, t, id, templatePages) {
  const wiki = d.wiki || [];
  if (!wiki.some(w => w.category === CAT_FAQ)) return 0; // not a JUFA install
  const titleDe = new Map(wiki.map(w => [w.title && w.title.de, w.id]));
  const keyId = k => { const p = templatePages.find(x => x.key === k); return p && titleDe.get(p.title.de); };
  const link = s => String(s).replace(/\[([^\]]*)\]\(wiki:([a-z0-9-]+)\)/g, (m, txt, k) => (keyId(k) ? `[${txt}](#/wiki/${keyId(k)})` : txt));
  let n = 0;
  for (const p of FAQ.filter(p => ADDED.includes(p.key))) {
    if (titleDe.has(p.title.de)) continue;
    const order = Math.max(0, ...wiki.filter(w => w.category === CAT_FAQ).map(w => w.order || 0)) + 1;
    wiki.push({ id: id('w'), category: CAT_FAQ, order, requireRead: false, managersOnly: false, departments: [], title: p.title,
      body: { de: link(p.body.de), en: link(p.body.en) }, updatedAt: t, updatedBy: '' });
    titleDe.set(p.title.de, true); n++;
  }
  return n;
}
module.exports = { wiki, course, area, faqArea, questions, CATEGORY: CAT, FAQ_CATEGORY: CAT_FAQ, pageKey, refreshPages, addPages };
