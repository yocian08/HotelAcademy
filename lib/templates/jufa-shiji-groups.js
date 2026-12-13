// Reception SOP – Groups, Meetings & Events and Room Planner (Shiji Daylight PMS, Dec 2026).
// English follows the SOP document; German is a translation of it. Menu names are the German interface names.
const T = (de, en) => ({ de, en });

const EN = `# Reception SOP – Groups, Meetings & Events and Room Planner (Shiji)

This SOP covers group bookings, room blocks and rooming lists, group billing, meetings & events, the function room planner, group check-out and the documents Shiji creates. For single guests see *Reception SOP: Shiji Daylight PMS*.

## 1. Groups dashboard: finding a group

Every group in Shiji is a **Gruppenbuchung** (group booking) with its own code, account and room block, and they are all listed in **Gruppen → Gruppen-Dashboard**.

### Find a group
1. Open **Gruppen → Gruppen-Dashboard**.
2. Search by group name, group code or profile (company / contact) name.
3. Set the date range with *Von / Bis*. Choose *Start* or *Ende* to filter by arrival or departure date. Switch on **In-House einbeziehen** to include groups already in the hotel.
4. *Filter* for more options; *Filter leeren* resets.

### Reading the list

| Column | Meaning |
|---|---|
| Code | Group code, e.g. ANNAB250826 (name + arrival date) |
| Name | Group name |
| Start / Ende | Arrival / departure of the group |
| Status | DEF = Definitiv (confirmed), OPT = Option, TEN = Tentative, INQ = Inquiry |
| Abschluss | Cut-off date (Stichtag): unused rooms go back to general sale after this |
| Entscheidung | Decision date for options / tentative groups |
| Zimmer Nächte | Room nights: Org (original), C (contracted), P (picked up = real reservations made) |
| Aktuelle Einnahmen | Current revenue |
| Anmerkungen / Aufgaben | Notes and tasks |

### Row ⋮ menu
- **Gruppenbuchung anzeigen** – open the group
- **Gruppenbuchung kopieren** – copy the group (e.g. same school next year)
- **Schlüssel erstellen** – make keys for the group
- **Manueller Abschluss** – release unused rooms now (manual cut-off)
- **Korrespondenz erzeugen** – create letters (confirmation, contract)
- **Abrechnung anzeigen** – open the group's bill (master account)
- **Änderungsprotokoll der Gruppe anzeigen** – change log

Inside a group the header shows status, dates, account number (*Konto GRK-…*), code and company. Below it:
- **Zusätzliche Details:** cut-off date, rate plan, nights, *Reservierungsabrufung* (rooms picked up / total, e.g. 12/12).
- **Einnahmen:** current net/gross revenue and average room rate.
- **Tabs:** *Details zur Gruppe*, *Zimmer Grid* (room block per night), *Zimmerliste* (rooming list), *Vertriebsaktivitäten* (sales activities).

## 2. Creating a group booking

A group is created in three steps: the group details (who, when, which rate), the room block (Zimmer Grid), and later the rooming list (section 4).

**Before you start:** check availability for the dates in **Gruppen → Gruppenverfügbarkeits-Dashboard** (section 5) and make sure the company or organiser has a profile.

### Step 1 – Group details
1. Open **Gruppen → Buchung erstellen** (or *+ Buchung erstellen* on the Gruppen-Dashboard).
2. **Buchungstyp:** *Gruppenbuchung* for rooms only. *Integrierte Buchung* (integrated booking) when the group also has meeting rooms or events.
3. **Verknüpfungen und Kontaktprofile:** search and link the profile – *Individuell* (person), *Unternehmen* (company) or *Reisebüro* (travel agent). Mark the **Primäres Kontaktprofil** (main contact) and, if different, the **Kontakt vor Ort** (on-site contact, e.g. tour leader). *+ Hinzufügen* links more profiles.
4. **Details zur Gruppe:**
   - *Gruppenstatus* – see the table below
   - *Gruppenname* and *Gruppencode* (house convention: short name + arrival date, e.g. ANNAB250826)
   - *Startdatum / Enddatum* (nights update automatically)
   - *Tarifplan* – the group rate (e.g. SGUDRH – Schulgruppe)
   - Optional: *Shoulder-Startdatum / -Enddatum* (extra nights before/after), *Entscheidung* (decision date), *Fälligkeitsdatum der Zimmerliste* (date the rooming list is due)
   - **Stichtag / Stichtage** – cut-off date(s): after this, rooms not picked up are released
   - Options: *Das Inventar erhöhen* (increase inventory), *Dehnbare Gruppe* (elastic group), alternative group name, follow-up date, external reference number
5. **Details zur Gruppenreservierung** (all required): *Marktsegment* (e.g. STU – Schulen oder Studentengruppen), *Kanal* (e.g. PMSE), *Quelle* (e.g. DIRECT), *Abrufungsmethode* (pick-up method, e.g. CALLIN – Anruf), *Unternehmenstyp*, *Garantietyp* (e.g. DEP – Anzahlung / Vorauszahlung). Optional: payment terms, industry code, purpose of stay, ETA/ETD.
6. Optional: *Provisionen* (commission for an agency), *Anhänge* (contract PDF), *Richtlinien* (cancellation and deposit policies), *Gruppeneigentümer* (sales person responsible).
7. Add a note with **+ Anmerkung hinzufügen** (top right), e.g. meal plan, arrival by bus.
8. Click **Buchung erstellen**.

| Status | Meaning | Rooms blocked? |
|---|---|---|
| INQ – Anfrage | Inquiry, nothing agreed | Usually not |
| OPT – Option | Option until the decision date | Held until decision date |
| TEN – Vorläufig | Tentative | Held, not yet confirmed |
| DEF – Definitiv | Confirmed / contract signed | Yes |
| WAI – Warteliste | Waiting list | No |
| ALO – Kontingent | Allotment (e.g. tour operator contingent) | Yes, up to cut-off |

Whether a status deducts rooms from inventory depends on your hotel's set-up – check with revenue management.

### Step 2 – Room block (Zimmer Grid)
1. Open the tab **Zimmer Grid**.
2. Use **Raster verwalten** to add the room types the group needs.
3. Enter the number of rooms per night and room type, and check the rate (*Tarifbetrag*).
4. Check **Hotelver.** (hotel availability) so you do not block more than is free.
5. Click **Speichern**.

### Step 3 – Confirm to the organiser
Group ⋮ → **Korrespondenz erzeugen** to create the confirmation or contract. Record the deposit due date as a task.

**Copy an existing group** (e.g. same school next year): Gruppen-Dashboard row ⋮ → **Gruppenbuchung kopieren**, then change dates and status.

## 3. Quick group booking

**Gruppen → Schnellbuchung erstellen** opens *Schnelle Gruppenbuchung*: the same form as section 2, but faster for walk-in or short-notice groups.

What is different:
- You can type the contact's surname and first name and click **Profil erstellen und verknüpfen** to create and link the profile in one step.
- *Gruppenstatus* starts as **INQ – Anfrage**. Change it to **DEF** when the group is confirmed.
- *Details zur Gruppenreservierung* come pre-filled (e.g. CRG – Firmengruppen, BOOK – Zentrales Booking Center, GROUP – Gruppen, DIRECT, CRPG – Firmengruppe, DEP – Anzahlung). **Check every pre-filled value** and correct it for your group (e.g. a school group is STU, booked by phone is PMSE).

Then fill name, code, dates, rate plan and cut-off, click **Buchung erstellen**, and continue with the Zimmer Grid and Zimmerliste as in sections 2 and 4.

## 4. Room block, rooming list and group check-in

The room block (**Zimmer Grid**) says how many rooms the group holds each night; the rooming list (**Zimmerliste**) turns those rooms into real reservations with guest names, which you can then assign, key and check in together.

### Room block (Zimmer Grid tab)
- One row per night, one column group per room type (e.g. SCL single, TTR triple, FAM family).
- Per room type: **Orig.** (originally requested), **Aktuell** (current block), **ABGER.** (abgerufen = picked up as reservations), **Nicht PU.** (not yet picked up), **Hotelver.** (rooms still free in the hotel), **Tarifbetrag** (rate).
- Change numbers in the *Aktuell* cells, then **Speichern**. *Raster verwalten* adds or removes room types; *Einstellungen anzeigen* shows grid settings.
- Watch *Nicht PU.*: rooms not picked up by the cut-off date (Stichtag) are released.

### Pick up rooms (Zimmerliste tab)
1. Open the group → tab **Zimmerliste**.
2. Switch **Abgerufen** off to see the pick-up view.
3. Either:
   - **+ Gast hinzufügen** – add guests one by one (name, room type), or
   - **Schnellabrufung** (quick pick-up) – create many reservations at once: number of reservations, arrival/departure, room type, then either *Profil erstellen oder suchen* (all under one name, e.g. the tour leader) or *Profilen basierend auf dem Gruppennamen erstellen* (named after the group). Click **Bestätigen**.
4. Click **Reservierungen erstellen** (bottom right) to create the reservations.
5. Switch **Abgerufen** back on to see the created reservations. The summary bar shows assigned rooms per type (e.g. *Zugewiesen: 12/12 – FAM 6/6, SCL 2/2, TTR 4/4*).
6. When the real rooming list arrives from the organiser, replace placeholder names with **Gastprofil aktualisieren** (bulk action) or by opening each reservation.

### Bulk actions on the rooming list
Tick one or more reservations (or the top box for all) → **Aktionen**:
- **Automatische Raumzuweisung** – assign rooms automatically
- **Registrierungskarte ausdrucken** – print registration cards
- **Schlüssel erstellen** – make keys for all selected rooms
- **Ausgewählte Reservierungen bearbeiten** – change dates, rate etc. for all selected
- **Gastprofil aktualisieren / In individuelles Profil umwandeln** – update names / turn into individual guest profiles
- **„Nicht verbuchen“ festlegen** (No Post) and **„Nicht verschieben“ festlegen** (Do Not Move), and their *aufheben* (remove) versions
- **Alarmsignal / Abrechnungsanweisung / Aufgabe hinzufügen** – add alert, billing instruction or task to all
- **Feste Gebühren hinzufügen, Rabatt hinzufügen, Tarifpreis aktualisieren** – fixed charges, discount, refresh rate
- **Reservierung stornieren** – cancel selected rooms

The ⋮ next to the summary bar also offers *Automatische Raumzuweisung* and *Registrierungskarten ausdrucken* for the whole list.

### Group arrival day – step by step
1. **The day before:** rooming list complete, rooms assigned (*Automatische Raumzuweisung*), billing instructions in place (section 6).
2. **In the morning:** check room status in the rooming list (*Zimmerstatus* CL / IN). Add unready rooms to the queue.
3. Pre-print registration cards and make keys in bulk (*Schlüssel erstellen*), packed in envelopes per room.
4. **When the group arrives:** check names against the list, collect ID details where required, hand out envelopes.
5. Check each guest in from the **Empfangs-Dashboard** (*Ankünfte* tile, search by group name) using the check-in arrow, or via each reservation's *Einchecken*.
6. Tell the tour leader the meal times, meeting rooms and who to call.

The legend under the list explains statuses: **IH** In-House, **RS** Reserviert, **DI** Anreise, **CX** Storniert, **NS** Nichterscheinung (no-show), **DO** Abreise, **CO** Ausgecheckt.

## 5. Group availability dashboard

**Gruppen → Gruppenverfügbarkeits-Dashboard** shows, day by day, how many rooms are free and how many are held by groups – use it before quoting or extending a group.

- **Verfügbarkeit % / Verfügbare Zimmer:** share and number of rooms still free per day.
- **Gesamte Zimmer:** total rooms, *Real* (physical) and *OOO*.
- **Belegte Zimmer:** rooms occupied, split into *Individuell* and *Gruppe*. Expand *Gruppe* (arrow) to see the *Zuweisung* (allocation) per day, with *Gesamte Abzüge* (total rooms deducted by groups) and *Gesamte Vorläufige* (tentative), each split into three short columns per day (Wä…, ABG. = abgerufen/picked up, Ver…); hover a column header to read its full name.
- The chips at the top control what is counted (*OOO abziehen*, *Vorläufigen Betrag abziehen*, *Physische(r) anzeigen*, *Vorläufige(r) anzeigen*, *Aktuelle(r) anzeigen* …). *Filter leeren* resets them.
- Dropdown *Physisch verfügbar* switches the count basis. Use the date picker and ‹ › to move; *Aktualisieren* refreshes.

**Rule of thumb:** before confirming a group, make sure *Verfügbare Zimmer* covers the block on **every** night – including shoulder nights.

## 6. Group billing

Every group has its own group account (**Gruppenkonto**, number *GRK-…*), addressed to the company or organiser. Billing instructions decide which charges from the group members' rooms go to that account and which stay with each guest.

### Agree who pays what – before arrival
Ask the organiser and note it as a **CASH – Kassennotiz** on the group. Typical set-ups:

| Set-up | Room & breakfast | Extras (bar, minibar) |
|---|---|---|
| Company pays everything | Group account | Group account |
| Company pays room, guests pay extras | Group account | Each guest's own bill |
| Everyone pays own bill | Each guest | Each guest |

### Route charges to the group account (for the whole group)
1. Open the group (**Gruppen → Gruppen-Dashboard → Gruppenbuchung anzeigen**).
2. Tab *Details zur Gruppe* → left menu **Abrechnungsanweisungen → + Hinzufügen**.
3. **Zu routierende Transaktionen:** click **+** and choose a preset, e.g. *Nur Logis* (room only), *Übernachtung & Frühstück* (room and breakfast), *Logis, F&B und Minibar* or *Alle Leistungen* (everything). Or pick single transaction codes. Save.
4. **Ziel auswählen** (target):
   - **Gruppenkonto** – tick the group's account (e.g. *Annaberg – Kontonr. GRK-00000194-239*). This is the normal choice.
   - *Neues Folio-Fenster* – a separate window on each guest's own bill, addressed to a related profile (*Verwandte Profile*) or another profile you search.
   - *Anderes Konto* – any other account.
5. **Datumsbereich:** limit to certain dates if needed (e.g. company pays only the first two nights). *Nächste(n) hinzufügen* adds another range.
6. Click **Hinzufügen**.

**Only for some rooms:** in the Zimmerliste, tick the rooms → *Aktionen* → *Abrechnungsanweisung hinzufügen*.

### Open the group account
- Group ⋮ → **Abrechnung anzeigen**, or from the Gruppen-Dashboard row ⋮ → *Abrechnung anzeigen*, or search the *GRK-* number in the **Kassenwesen-Dashboard**.
- The header shows the company, its tax ID (*Steuer-ID*), validity dates, account status, group code and account number.
- It works like a guest bill: folio windows, **Wird verbucht** (post a charge, e.g. a group dinner or meeting room), payment method, invoice layout.
- **Anzahlung** takes a deposit or prepayment from the organiser before arrival. Check the group's *Garantietyp* (e.g. DEP – Anzahlung / Firmen- & Reisebüro-Vorauszahlung) and the deposit policy under *Richtlinien*.
- You need your cashier login (*Kassierer-Authentifizierung*) for postings and payments.

### Check during the stay
- Open a few member bills: room charges should **not** appear there if they are routed to the group account.
- Check the group account each morning after the night audit: one room charge per room per night.
- Wrong charge on the wrong bill: tick it and use **Übertragen** (transfer) to the right account.

**Pay on account (Debitor):** if the company will be invoiced later, use payment type *Debitor* on the group account at check-out – only when accounts receivable (*Debitorenverwaltung*) has approved it.

## 7. Meetings & Events (M&E)

An M&E booking holds the events (meetings, meals, parties) with their rooms, times and food; when the guests also stay overnight it is an **integrated booking** that has two accounts: an **M&E account (MEK-…)** for the events and a **group account (GRK-…)** for the rooms.

### Find an M&E booking
1. **Meetings und Events → Buchungen**.
2. Search by M&E code, confirmation number (*BCN-…*) or profile name. Choose *Start* or *Beenden* and the date range. Switch on *Aufenthaltsdaten einbeziehen* to include stay dates.
3. Each card shows name, code, confirmation number, status (e.g. TEN, DEF, INH = im Haus), dates, decision and follow-up dates, business type, market segment, linked profiles (blue = primary profile, yellow = on-site contact) and current revenue.
4. Card ⋮: *M&E-Buchung anzeigen*, *Eventliste anzeigen*, *M&E-Buchung kopieren*, *Korrespondenz erzeugen*, *M&E-Änderungsprotokoll anzeigen*.

### Inside an M&E booking – tabs

| Tab | What it holds |
|---|---|
| Buchungsdetails | Name, code, market segment, booking channel, group channel, source, business type (e.g. LEGR – Freizeitgruppe), guarantee, payment terms |
| M&E-Details | Status, dates, attendees (Teilnehmer), guaranteed minimum, current attendees, signage text, follow-up and decision dates, M&E owner |
| Pakete | Packages sold (e.g. Lunchpaket Schule) |
| Eventliste | All events: date, day, start/end time, status, event type, name, attendees (Raumpfl.), meeting room, layout, package, revenue |
| Eventdetails | One event in detail (see below) |
| Wird verbucht | Posting the event revenue to the bill |
| Gruppendetails / Zimmer Grid / Zimmerbelegungsliste | The rooms part of an integrated booking (works like sections 2 and 4) |
| Einnahmen | Revenue overview |

### Create an M&E booking
1. **Meetings und Events → Buchung erstellen** (or *+ Buchung erstellen* on Buchungen, or *Erstellen* in the Raumplaner). For rooms plus events, use **Integrierte Buchung** in *Gruppen → Buchung erstellen*, or add M&E to an existing group via group ⋮ → *Add New Meetings and Events / Link Existing Meetings and Events*.
2. Link the company and on-site contact, fill the booking details and the M&E details (dates, attendees, guaranteed minimum, signage).
3. Save, then add events in **Eventliste → + Event erstellen**. If the booking has a package, Shiji asks whether the new event is *Als separates Event* (separate) or *Als Teil des Pakets* (part of a package).

### Event details (Eventdetails)
- *Eventstatus*, *Eventtyp* (e.g. LNCH – Mittagessen, CONF – Konferenz, FAMEV – Familienfeier), *Name des Events*
- Start/end date and time, *Teilnehmer*, *Min. Gar.* (guaranteed minimum), current attendees, signage text, *Lärmintensiv* (noisy) flag
- **Tagungsraum:** meeting room, layout with capacity (e.g. *Block (0 – 28)*), set-up and tear-down time in minutes, rate type (e.g. Seminarraummiete) and amount
- *Speisen und Getränke* (food and drinks), *Inventarartikel* (equipment such as beamer, flipchart), *Anhänge*, *Überblick über die Einnahmen*
- **+ Event-Anmerkung hinzufügen** for notes to kitchen, technicians or set-up staff

### Posting event revenue (Wird verbucht tab)
1. Choose the date; filter *Alle / Events / Pakete*.
2. Select the event or package on the left. The right side shows expected and actual attendees, price type (gross/net), currency and charge type (e.g. per person).
3. Check *Angebotspreis* (quoted) vs *Tatsächlicher Preis* (actual) and correct the attendee number if needed.
4. *Zu verbuchende Einnahmen* shows what is still to post. Click **Verbuchen** to post it to the M&E account. *Den ganzen Tag verbuchen* posts the whole day.

**Function sheets** for kitchen and technicians: **Meetings und Events → Datumsbereich Function Sheets**. Also see *Events* (all events), *Tagungsraum Raten* (meeting room rates) and *Pakete* (packages) in the same menu.

## 8. Function room planner (Raumplaner)

The **Raumplaner** is the room plan for meeting and function rooms: one row per room (e.g. *Dock 1 Seminarraum*, combinable rooms like *Dock 1 und 2*), one column per day, with each booking shown as a block with its status.

**Open it:** **Meetings und Events → Raumplaner**.

### Reading it
- *Datum*, ‹ › and *7 Tage* (range) move the view; *Woche* and *Tag* arrows jump.
- Top row *Belegung / Verfügbare Zimmer* shows hotel occupancy and free bedrooms per day – useful when an event also needs rooms.
- Blocks show the booking status (e.g. DEF in green; paler blocks are other statuses or linked rooms). Some rows are **combined rooms** (e.g. *Dock 1 und 2*, marked with an icon); a booking there normally also blocks the single rooms it includes – check before selling them separately.
- Filter by *Buchungsstatus*; *Einstellungen anzeigen* changes the display.

Click a block to open **Buchung bearbeiten**: booking name, M&E status, dates, M&E account and code, with tabs *M&E-Details, Pakete, Eventliste, Eventdetails, Einnahmen*. From here: *+ Neues Event erstellen*, *+ Anmerkung hinzufügen*, or the open-in-new-tab icon for the full booking.

### Other buttons
- **Erstellen** → *Buchung erstellen* (full M&E booking) or *Schnellbuchung erstellen* (quick booking).
- **OOO hinzufügen** – block a meeting room (renovation, private use). Agree it with the events manager first.

### Typical reception uses
1. A guest asks "Where is the meeting?" – find today's column, read room and booking name; click for times.
2. Signage and set-up: open the event, read *Infos zur Beschilderung*, layout and set-up time.
3. Late request for a room: check the row is free for the times needed, then pass it to the events team or create a quick booking if you are allowed to.

**Meeting room rates and packages:** *Meetings und Events → Tagungsraum Raten* and *Pakete* list the prices and packages to quote. Reception normally only reads these; changes are made by the events or revenue team.

## 9. Group check-out and closing the group

Check out the members first (settling their own extras), then settle and close the group account, and finally the M&E account if there is one.

### The evening before departure
1. Open the group → **Zimmerliste**: check all departing rooms and their balances.
2. Print proforma invoices for the organiser: group ⋮ → *Abrechnung anzeigen* → bill ⋮ → **Proforma-Rechnung erzeugen**.
3. Remind guests with open extras to settle in the morning.

### Departure day
1. **Members with a 0,00 balance** (everything routed to the group): **Kassenwesen → Kassenwesen-Dashboard**, search the group name, tick the rooms → *Aktionen* → **Null-Saldo auschecken** (zero-balance check-out).
2. **Members with their own extras:** open each bill, take payment, **Auschecken** (see the main SOP, section 9).
3. Collect key cards.
4. **Group account (GRK-…):** open it (group ⋮ → *Abrechnung anzeigen*), check one room charge per room per night plus any group extras, deduct the deposit (*Anzahlung*) already taken, then settle with the agreed payment method (card, cash, or *Debitor* for invoice).
5. **M&E account (MEK-…):** make sure all events are posted (*Wird verbucht* tab), then settle the same way.
6. Send the final invoice to the organiser's billing contact.

### Cut-off and release
- Rooms not picked up by the **Stichtag** are released automatically. To release them earlier, Gruppen-Dashboard row ⋮ → **Manueller Abschluss**.
- After departure, check in the Gruppen-Dashboard that the group shows no open rooms and the accounts show 0,00 before night audit.

**Night audit check:** the readiness check (*Bereitschaft prüfen*) lists any group member still due out – clear them before starting the day close.

## 10. Documents: invoices, proforma invoices, contracts and correspondence

Shiji makes four kinds of documents: letters such as offers, confirmations and contracts (**Korrespondenz erzeugen**), **proforma invoices** (a preview bill before check-out), the real **invoice** (*Rechnung*) printed from the bill, and **deposit invoices**. Use this table to pick the right one.

| You need | Where in Shiji | Template examples |
|---|---|---|
| Offer to a group (Angebot) | Group ⋮ → Korrespondenz erzeugen → role Angebotsschreiben | Group Offer Letter |
| Booking confirmation | Group ⋮ → Korrespondenz erzeugen → Bestätigungsschreiben; single guest: reservation ⋮ → Bestätigungsschreiben | Group Confirmation Letter / DE / EN |
| Contract (Vertrag) | Group ⋮ → Korrespondenz erzeugen → Vertragsschreiben | Group Contract Letter, Group Contract DE, Group Contract EN |
| Proforma invoice for a group | Korrespondenz erzeugen → Vertragsschreiben → Proforma Invoice Group, or from the group bill (below) | Proforma Invoice Group |
| Proforma invoice for one guest | Bill ⋮ → Proforma-Rechnung erzeugen | STND_PROF_001 – Proforma Invoice |
| Final invoice (Rechnung) | Bill → choose layout → printer icon, or at check-out | Standard Invoice, Jufa Invoice, TC PER STAY |
| Deposit invoice | Bill → layout Deposit Invoice → printer icon | Deposit Invoice |
| Daily overview for a group | Group bill → layout Daily Summary for Groups | Daily Summary for Groups |

### Letters: offer, confirmation, contract (Korrespondenz erzeugen)
1. Open the group (or M&E booking) → ⋮ → **Korrespondenz erzeugen**. The same option is on the Gruppen-Dashboard row ⋮ and the M&E Buchungen card ⋮.
2. **Korrespondenzrolle** (type of letter): *Bestätigungsschreiben* (confirmation), *Angebotsschreiben* (offer) or *Vertragsschreiben* (contract).
3. **Definition** (template): pick the template and language, e.g. *Group Contract DE* for German, *Group Contract EN* for English.
4. Choose at least one method:
   - **Herunterladen** – download as a file (to print, sign or attach yourself)
   - **E-Mail** – send from Shiji. Under *Empfänger* tick the recipient(s) and pick their email address in the dropdown; the pencil edits it and + adds one.
5. **Profil:** choose which profile the letter is addressed to (e.g. the company) and the contact person (e.g. the primary contact).
6. Click **Erzeugen**. *Abbrechen* closes without creating anything.
7. Check the *Korrespondenz* section of the group afterwards to see what was created.

### Contract workflow for a group
1. Status OPT or TEN: send the offer (*Angebotsschreiben*) with a decision date.
2. Customer accepts: send the contract (*Vertragsschreiben*, right language) and set a task for the signed copy.
3. Signed contract back: upload it under the group's *Anhänge*, set status **DEF**, send the confirmation.
4. Deposit due: send the proforma or deposit invoice, then take the deposit with **Anzahlung** on the group account.

### Proforma invoice (Proforma-Rechnung erzeugen)
A proforma shows what the guest or group will pay; it is **not** a tax invoice and does not close the bill.
1. Open the bill (guest or group account) → ⋮ top right → **Proforma-Rechnung erzeugen**.
2. **Rechnungsdetails:** *Vorlage* (template, e.g. STND_PROF_001 – Proforma Invoice), optional *Fälligkeitsdatum* (payment due date) and *Zusätzlicher Kommentar* (comment on the document).
3. **Details zu den Gebühren:** *Gebührentypen* – tick *Tarifplan* (room rate), *Purchase Elements* (extras/packages), *Feste Gebühren* (fixed charges) or *Alle auswählen*. *Gebühren (Von – Bis)* limits the dates.
4. **Verbuchungsoptionen:** *Vorgenommene Verbuchungen* includes charges already posted; *Rechnungsangaben angeben* adds invoice details. Hover the ⓘ for the exact meaning.
5. **Abrechnungsprofil:** who the proforma is addressed to.
6. Click **Erzeugen**.

### Final invoice (Rechnung)
1. Open the bill and settle it to 0,00 (*Begleichung / Zahlung*).
2. Choose the invoice layout in the dropdown: *Standard Invoice, Jufa Invoice, TC PER STAY, Deposit Invoice* or *Daily Summary for Groups*.
3. Check the addressee: folio ⋮ → *Folio-Profil anzeigen/bearbeiten* (e.g. company instead of guest; check company name, address and VAT/tax ID).
4. Click the printer icon next to the layout. Shiji asks for your cashier login (*Kassierer-Authentifizierung*: cashier number, PIN, workstation) first.
5. Print or e-mail the invoice, then check the guest out.
6. Each folio window is its own invoice: print each window that has charges (e.g. window 1 guest, window 2 company).

### Good practice
- Always check name, address and tax ID before printing a final invoice; corrections afterwards need a credit note via the duty manager.
- Send contracts and invoices to the billing contact named in the group, not to the tour leader, unless agreed.
- Never put card numbers or personal data in the comment field.

## 11. Name lists, adding many names at once, and how the grid works with groups

The grid (**Zimmer Grid**) is the promise: how many rooms of each type the group holds per night. The name list (**Zimmerliste**; in an M&E/integrated booking the tab is called **Zimmerbelegungsliste**) is the reality: one reservation per room with real guest names. Picking up names uses up the grid.

### How grid and name list work together
1. You set the block in the grid, e.g. FAM 6, SCL 2, TTR 4 on the first night → 12 rooms.
2. Each reservation created in the name list is *abgerufen* (picked up) and counts against the grid: the grid's **ABGER.** goes up and **Nicht PU.** goes down.
3. The bar above the name list shows the score: *Zugewiesen: 12/12 – FAM 6/6, SCL 2/2, TTR 4/4*. It turns **red** (e.g. 15/12) when you are about to create more reservations than the block holds – increase the grid first or remove rows.
4. At the cut-off date (**Stichtag**) rooms still *Nicht PU.* go back to general sale; *Manueller Abschluss* does it early.
5. The header *Reservierungsabrufung* (e.g. 12/12) and the Gruppen-Dashboard column *Zimmer Nächte* (Org / C / P) show the same picture at a glance.

### Change the grid for many nights at once (Raster verwalten)
1. Group → **Zimmer Grid → Raster verwalten**.
2. Tab **Zuweisung** (allocation); the other tabs handle rates and further options.
3. Set *Datum von / bis* and the *Wochentage* (days of the week the change applies to).
4. Enter values per room type. Use **+** or **−** to raise or lower the current number, and **%** for a percentage – e.g. **+50%** raises the current block by 50 %.
5. **Speichern**. Check *Hotelver.* afterwards so you have not blocked more than the hotel has free.

For a single night, just type in the *Aktuell* cell of the grid and **Speichern**.

### Check a name list (groups and meetings)
1. Open the group (Gruppen-Dashboard) or the M&E booking (*Meetings und Events → Buchungen → M&E-Buchung anzeigen*).
2. Tab **Zimmerliste** (group) or **Zimmerbelegungsliste** (M&E/integrated booking).
3. Keep **Abgerufen** on to see the reservations already created. Each row: name, reservation status, room number and type, room and housekeeping status, email/phone, guests, confirmation number, VIP / membership, arrival and departure.
4. Search a name in *Suchen nach…*, filter by *Zimmertyp*, or open *Erweiterte Suche* for *Res.-Status* and arrival/departure date ranges.
5. Placeholder names (e.g. "t, t" or the group name) mean the organiser has not sent the real names yet – chase them before the *Fälligkeitsdatum der Zimmerliste* (rooming list due date).
6. For event attendees (not overnight), check *Teilnehmer / Aktuelle Teilnehmende* in M&E-Details and on each event in the Eventliste.

### Add many names at once
Switch **Abgerufen** off (pick-up view). Then choose the fastest way:
- **Import a list** (best for 10+ names): ⋮ on the right of the summary bar → **Vorlage exportieren** to download the template, fill in one row per guest (or send it to the organiser to fill in), then ⋮ → **Vorlage importieren**. Check the rows, then **Reservierungen erstellen**.
- **Type them in a table:** **+ Gast hinzufügen** adds a row; click again for each guest. Per row: Titel, Nachname, Vorname, Geburtsdatum, VIP, Staatsangehörigkeit, E-Mail, Telefon, bevorzugte Sprache, Adresse, Land, PLZ, then Zimmertyp, Erwachsene, Kinder, Ankunft, Abreise and *Begleitende Gäste* (+). The row ⋮ offers *Reservierung erstellen* (just this row) or *Reservierung entfernen* (delete the row).
- **Create the rows automatically:** ⋮ → *Regenerieren basierend auf der Anzahl der Zimmer* (one row per room in the grid) or *… basierend auf der Belegung* (based on occupancy). Then fill in the names.
- **Placeholders first, names later:** **Schnellabrufung** creates many reservations under one name (section 4); replace names later with *Gastprofil aktualisieren*.
- ⋮ → **Leeren** clears all unsaved rows.

Finish with **Reservierungen erstellen** (bottom right). *Abbrechen* discards the unsaved rows. Then switch **Abgerufen** on and check the count is e.g. 12/12 and **not red**.`;

const DE = `# Rezeption-SOP – Gruppen, Meetings & Events und Raumplaner (Shiji)

Diese SOP behandelt Gruppenbuchungen, Zimmerkontingente und Zimmerlisten, Gruppenabrechnung, Meetings & Events, den Raumplaner für Tagungsräume, den Gruppen-Check-out und die Dokumente, die Shiji erstellt. Für Einzelgäste siehe *Rezeption-SOP: Shiji Daylight PMS*.

## 1. Gruppen-Dashboard: eine Gruppe finden

Jede Gruppe ist in Shiji eine **Gruppenbuchung** mit eigenem Code, eigenem Konto und eigenem Zimmerkontingent. Alle stehen unter **Gruppen → Gruppen-Dashboard**.

### Eine Gruppe finden
1. **Gruppen → Gruppen-Dashboard** öffnen.
2. Nach Gruppenname, Gruppencode oder Profilname (Firma / Kontakt) suchen.
3. Zeitraum mit *Von / Bis* setzen. *Start* oder *Ende* wählen, um nach Anreise- oder Abreisedatum zu filtern. **In-House einbeziehen** einschalten, um Gruppen einzubeziehen, die schon im Haus sind.
4. *Filter* für weitere Optionen; *Filter leeren* setzt zurück.

### Die Liste lesen

| Spalte | Bedeutung |
|---|---|
| Code | Gruppencode, z. B. ANNAB250826 (Name + Anreisedatum) |
| Name | Gruppenname |
| Start / Ende | Anreise / Abreise der Gruppe |
| Status | DEF = Definitiv (bestätigt), OPT = Option, TEN = Vorläufig, INQ = Anfrage |
| Abschluss | Stichtag: danach gehen nicht genutzte Zimmer in den freien Verkauf zurück |
| Entscheidung | Entscheidungsdatum für Optionen / vorläufige Gruppen |
| Zimmer Nächte | Zimmernächte: Org (ursprünglich), C (vertraglich), P (abgerufen = echte Reservierungen angelegt) |
| Aktuelle Einnahmen | Aktueller Umsatz |
| Anmerkungen / Aufgaben | Notizen und Aufgaben |

### Menü ⋮ in der Zeile
- **Gruppenbuchung anzeigen** – Gruppe öffnen
- **Gruppenbuchung kopieren** – Gruppe kopieren (z. B. dieselbe Schule im nächsten Jahr)
- **Schlüssel erstellen** – Schlüssel für die Gruppe erstellen
- **Manueller Abschluss** – nicht genutzte Zimmer sofort freigeben (manueller Stichtag)
- **Korrespondenz erzeugen** – Schreiben erstellen (Bestätigung, Vertrag)
- **Abrechnung anzeigen** – Rechnung der Gruppe öffnen (Hauptkonto)
- **Änderungsprotokoll der Gruppe anzeigen** – Änderungsprotokoll

In der Gruppe zeigt der Kopf Status, Daten, Kontonummer (*Konto GRK-…*), Code und Firma. Darunter:
- **Zusätzliche Details:** Stichtag, Tarifplan, Nächte, *Reservierungsabrufung* (abgerufene Zimmer / gesamt, z. B. 12/12).
- **Einnahmen:** aktueller Netto-/Bruttoumsatz und durchschnittlicher Zimmerpreis.
- **Reiter:** *Details zur Gruppe*, *Zimmer Grid* (Kontingent pro Nacht), *Zimmerliste* (Rooming-Liste), *Vertriebsaktivitäten*.

## 2. Eine Gruppenbuchung anlegen

Eine Gruppe entsteht in drei Schritten: die Gruppendetails (wer, wann, welche Rate), das Zimmerkontingent (Zimmer Grid) und später die Zimmerliste (Abschnitt 4).

**Bevor du anfängst:** die Verfügbarkeit für die Daten unter **Gruppen → Gruppenverfügbarkeits-Dashboard** prüfen (Abschnitt 5) und sicherstellen, dass die Firma oder die organisierende Person ein Profil hat.

### Schritt 1 – Gruppendetails
1. **Gruppen → Buchung erstellen** öffnen (oder *+ Buchung erstellen* im Gruppen-Dashboard).
2. **Buchungstyp:** *Gruppenbuchung* nur für Zimmer. *Integrierte Buchung*, wenn die Gruppe auch Tagungsräume oder Events hat.
3. **Verknüpfungen und Kontaktprofile:** Profil suchen und verknüpfen – *Individuell* (Person), *Unternehmen* (Firma) oder *Reisebüro*. Das **Primäre Kontaktprofil** markieren und, falls anders, den **Kontakt vor Ort** (z. B. Reiseleitung). *+ Hinzufügen* verknüpft weitere Profile.
4. **Details zur Gruppe:**
   - *Gruppenstatus* – siehe Tabelle unten
   - *Gruppenname* und *Gruppencode* (Hausregel: Kurzname + Anreisedatum, z. B. ANNAB250826)
   - *Startdatum / Enddatum* (die Nächte rechnen sich automatisch)
   - *Tarifplan* – die Gruppenrate (z. B. SGUDRH – Schulgruppe)
   - Optional: *Shoulder-Startdatum / -Enddatum* (Zusatznächte davor/danach), *Entscheidung* (Entscheidungsdatum), *Fälligkeitsdatum der Zimmerliste*
   - **Stichtag / Stichtage** – danach werden nicht abgerufene Zimmer freigegeben
   - Optionen: *Das Inventar erhöhen*, *Dehnbare Gruppe*, alternativer Gruppenname, Nachfassdatum, externe Referenznummer
5. **Details zur Gruppenreservierung** (alle Pflicht): *Marktsegment* (z. B. STU – Schulen oder Studentengruppen), *Kanal* (z. B. PMSE), *Quelle* (z. B. DIRECT), *Abrufungsmethode* (z. B. CALLIN – Anruf), *Unternehmenstyp*, *Garantietyp* (z. B. DEP – Anzahlung / Vorauszahlung). Optional: Zahlungsbedingungen, Branchencode, Aufenthaltsgrund, ETA/ETD.
6. Optional: *Provisionen* (Provision für ein Reisebüro), *Anhänge* (Vertrag als PDF), *Richtlinien* (Storno- und Anzahlungsregeln), *Gruppeneigentümer* (zuständige Person im Verkauf).
7. Mit **+ Anmerkung hinzufügen** (oben rechts) eine Notiz anlegen, z. B. Verpflegung, Anreise mit dem Bus.
8. Auf **Buchung erstellen** klicken.

| Status | Bedeutung | Zimmer geblockt? |
|---|---|---|
| INQ – Anfrage | Anfrage, nichts vereinbart | Meist nicht |
| OPT – Option | Option bis zum Entscheidungsdatum | Bis zum Entscheidungsdatum gehalten |
| TEN – Vorläufig | Vorläufig | Gehalten, noch nicht bestätigt |
| DEF – Definitiv | Bestätigt / Vertrag unterschrieben | Ja |
| WAI – Warteliste | Warteliste | Nein |
| ALO – Kontingent | Kontingent (z. B. Reiseveranstalter) | Ja, bis zum Stichtag |

Ob ein Status Zimmer vom Bestand abzieht, hängt von der Einrichtung deines Hauses ab – im Zweifel beim Revenue Management nachfragen.

### Schritt 2 – Zimmerkontingent (Zimmer Grid)
1. Den Reiter **Zimmer Grid** öffnen.
2. Mit **Raster verwalten** die Zimmertypen hinzufügen, die die Gruppe braucht.
3. Anzahl Zimmer pro Nacht und Zimmertyp eintragen und die Rate prüfen (*Tarifbetrag*).
4. **Hotelver.** (Verfügbarkeit im Hotel) prüfen, damit du nicht mehr blockst, als frei ist.
5. Auf **Speichern** klicken.

### Schritt 3 – Der organisierenden Person bestätigen
Gruppe ⋮ → **Korrespondenz erzeugen**, um Bestätigung oder Vertrag zu erstellen. Das Fälligkeitsdatum der Anzahlung als Aufgabe festhalten.

**Bestehende Gruppe kopieren** (z. B. dieselbe Schule im nächsten Jahr): Gruppen-Dashboard, Zeile ⋮ → **Gruppenbuchung kopieren**, dann Daten und Status ändern.

## 3. Schnelle Gruppenbuchung

**Gruppen → Schnellbuchung erstellen** öffnet *Schnelle Gruppenbuchung*: dasselbe Formular wie in Abschnitt 2, aber schneller für spontane oder kurzfristige Gruppen.

Was anders ist:
- Du kannst Nachname und Vorname des Kontakts eintippen und mit **Profil erstellen und verknüpfen** das Profil in einem Schritt anlegen und verknüpfen.
- Der *Gruppenstatus* beginnt mit **INQ – Anfrage**. Auf **DEF** ändern, sobald die Gruppe bestätigt ist.
- *Details zur Gruppenreservierung* sind vorausgefüllt (z. B. CRG – Firmengruppen, BOOK – Zentrales Booking Center, GROUP – Gruppen, DIRECT, CRPG – Firmengruppe, DEP – Anzahlung). **Jeden vorausgefüllten Wert prüfen** und für deine Gruppe korrigieren (z. B. eine Schulgruppe ist STU, telefonisch gebucht ist PMSE).

Dann Name, Code, Daten, Tarifplan und Stichtag ausfüllen, auf **Buchung erstellen** klicken und mit Zimmer Grid und Zimmerliste wie in Abschnitt 2 und 4 weitermachen.

## 4. Zimmerkontingent, Zimmerliste und Gruppen-Check-in

Das Kontingent (**Zimmer Grid**) sagt, wie viele Zimmer die Gruppe pro Nacht hält; die Zimmerliste (**Zimmerliste**) macht aus diesen Zimmern echte Reservierungen mit Gästenamen, die du dann gemeinsam zuweisen, mit Schlüsseln versehen und einchecken kannst.

### Kontingent (Reiter Zimmer Grid)
- Eine Zeile pro Nacht, eine Spaltengruppe pro Zimmertyp (z. B. SCL Einzel, TTR Dreibett, FAM Familie).
- Pro Zimmertyp: **Orig.** (ursprünglich angefragt), **Aktuell** (aktuelles Kontingent), **ABGER.** (abgerufen = als Reservierung angelegt), **Nicht PU.** (noch nicht abgerufen), **Hotelver.** (noch freie Zimmer im Haus), **Tarifbetrag** (Rate).
- Zahlen in den Zellen *Aktuell* ändern, dann **Speichern**. *Raster verwalten* fügt Zimmertypen hinzu oder entfernt sie; *Einstellungen anzeigen* zeigt die Einstellungen des Rasters.
- Auf *Nicht PU.* achten: Zimmer, die bis zum Stichtag nicht abgerufen sind, werden freigegeben.

### Zimmer abrufen (Reiter Zimmerliste)
1. Gruppe öffnen → Reiter **Zimmerliste**.
2. **Abgerufen** ausschalten, um die Abrufansicht zu sehen.
3. Entweder:
   - **+ Gast hinzufügen** – Gäste einzeln anlegen (Name, Zimmertyp), oder
   - **Schnellabrufung** – viele Reservierungen auf einmal: Anzahl, Anreise/Abreise, Zimmertyp, dann entweder *Profil erstellen oder suchen* (alle unter einem Namen, z. B. der Reiseleitung) oder *Profilen basierend auf dem Gruppennamen erstellen* (nach der Gruppe benannt). Auf **Bestätigen** klicken.
4. Auf **Reservierungen erstellen** (unten rechts) klicken, um die Reservierungen anzulegen.
5. **Abgerufen** wieder einschalten, um die angelegten Reservierungen zu sehen. Die Übersichtsleiste zeigt die zugewiesenen Zimmer je Typ (z. B. *Zugewiesen: 12/12 – FAM 6/6, SCL 2/2, TTR 4/4*).
6. Wenn die echte Zimmerliste von der organisierenden Person kommt, Platzhalternamen mit **Gastprofil aktualisieren** (Sammelaktion) oder in jeder Reservierung ersetzen.

### Sammelaktionen in der Zimmerliste
Eine oder mehrere Reservierungen anhaken (oder das oberste Kästchen für alle) → **Aktionen**:
- **Automatische Raumzuweisung** – Zimmer automatisch zuweisen
- **Registrierungskarte ausdrucken** – Meldescheine drucken
- **Schlüssel erstellen** – Schlüssel für alle ausgewählten Zimmer
- **Ausgewählte Reservierungen bearbeiten** – Daten, Rate usw. für alle ausgewählten ändern
- **Gastprofil aktualisieren / In individuelles Profil umwandeln** – Namen aktualisieren / in eigene Gästeprofile umwandeln
- **„Nicht verbuchen“ festlegen** (No Post) und **„Nicht verschieben“ festlegen** (Do Not Move) sowie die Varianten *aufheben*
- **Alarmsignal / Abrechnungsanweisung / Aufgabe hinzufügen** – für alle ausgewählten
- **Feste Gebühren hinzufügen, Rabatt hinzufügen, Tarifpreis aktualisieren**
- **Reservierung stornieren** – ausgewählte Zimmer stornieren

Das ⋮ neben der Übersichtsleiste bietet *Automatische Raumzuweisung* und *Registrierungskarten ausdrucken* auch für die ganze Liste.

### Anreisetag einer Gruppe – Schritt für Schritt
1. **Am Vortag:** Zimmerliste vollständig, Zimmer zugewiesen (*Automatische Raumzuweisung*), Abrechnungsanweisungen eingerichtet (Abschnitt 6).
2. **Am Morgen:** Zimmerstatus in der Zimmerliste prüfen (*Zimmerstatus* CL / IN). Nicht fertige Zimmer in die Warteschlange setzen.
3. Meldescheine vorab drucken und Schlüssel gesammelt erstellen (*Schlüssel erstellen*), pro Zimmer in ein Kuvert.
4. **Wenn die Gruppe ankommt:** Namen mit der Liste abgleichen, Ausweisdaten erfassen, wo nötig, Kuverts ausgeben.
5. Jeden Gast über das **Empfangs-Dashboard** einchecken (Kachel *Ankünfte*, nach Gruppenname suchen) mit dem Check-in-Pfeil oder über *Einchecken* in der jeweiligen Reservierung.
6. Der Reiseleitung Essenszeiten, Tagungsräume und Ansprechpersonen nennen.

Die Legende unter der Liste erklärt die Status: **IH** In-House, **RS** Reserviert, **DI** Anreise, **CX** Storniert, **NS** Nichterscheinung (No-Show), **DO** Abreise, **CO** Ausgecheckt.

## 5. Gruppenverfügbarkeits-Dashboard

**Gruppen → Gruppenverfügbarkeits-Dashboard** zeigt Tag für Tag, wie viele Zimmer frei sind und wie viele Gruppen halten – vor jedem Angebot oder jeder Verlängerung einer Gruppe nutzen.

- **Verfügbarkeit % / Verfügbare Zimmer:** Anteil und Anzahl der noch freien Zimmer pro Tag.
- **Gesamte Zimmer:** alle Zimmer, *Real* (physisch) und *OOO*.
- **Belegte Zimmer:** belegte Zimmer, aufgeteilt in *Individuell* und *Gruppe*. *Gruppe* aufklappen (Pfeil), um die *Zuweisung* pro Tag zu sehen, mit *Gesamte Abzüge* (von Gruppen abgezogene Zimmer) und *Gesamte Vorläufige*, je in drei kurze Spalten pro Tag geteilt (Wä…, ABG. = abgerufen, Ver…); mit der Maus über den Spaltenkopf fahren, um den vollen Namen zu lesen.
- Die Chips oben steuern, was gezählt wird (*OOO abziehen*, *Vorläufigen Betrag abziehen*, *Physische(r) anzeigen*, *Vorläufige(r) anzeigen*, *Aktuelle(r) anzeigen* …). *Filter leeren* setzt sie zurück.
- Das Auswahlfeld *Physisch verfügbar* wechselt die Zählbasis. Mit Datumsauswahl und ‹ › blättern; *Aktualisieren* lädt neu.

**Faustregel:** Bevor du eine Gruppe bestätigst, muss *Verfügbare Zimmer* das Kontingent in **jeder** Nacht abdecken – auch in den Shoulder-Nächten.

## 6. Gruppenabrechnung

Jede Gruppe hat ein eigenes Gruppenkonto (**Gruppenkonto**, Nummer *GRK-…*), adressiert an die Firma oder die organisierende Person. Abrechnungsanweisungen legen fest, welche Leistungen aus den Zimmern der Gruppenmitglieder auf dieses Konto gehen und welche beim einzelnen Gast bleiben.

### Vor der Anreise klären, wer was zahlt
Bei der organisierenden Person nachfragen und als **CASH – Kassennotiz** an der Gruppe festhalten. Typische Fälle:

| Fall | Zimmer & Frühstück | Extras (Bar, Minibar) |
|---|---|---|
| Firma zahlt alles | Gruppenkonto | Gruppenkonto |
| Firma zahlt Zimmer, Gäste zahlen Extras | Gruppenkonto | Eigene Rechnung jedes Gastes |
| Jede Person zahlt selbst | Jeder Gast | Jeder Gast |

### Leistungen auf das Gruppenkonto leiten (für die ganze Gruppe)
1. Gruppe öffnen (**Gruppen → Gruppen-Dashboard → Gruppenbuchung anzeigen**).
2. Reiter *Details zur Gruppe* → links **Abrechnungsanweisungen → + Hinzufügen**.
3. **Zu routierende Transaktionen:** auf **+** klicken und eine Voreinstellung wählen, z. B. *Nur Logis*, *Übernachtung & Frühstück*, *Logis, F&B und Minibar* oder *Alle Leistungen*. Oder einzelne Transaktionscodes wählen. Speichern.
4. **Ziel auswählen:**
   - **Gruppenkonto** – das Konto der Gruppe anhaken (z. B. *Annaberg – Kontonr. GRK-00000194-239*). Das ist der Normalfall.
   - *Neues Folio-Fenster* – ein eigenes Fenster auf der Rechnung jedes Gastes, adressiert an ein verknüpftes Profil (*Verwandte Profile*) oder ein anderes gesuchtes Profil.
   - *Anderes Konto* – irgendein anderes Konto.
5. **Datumsbereich:** bei Bedarf auf bestimmte Tage beschränken (z. B. Firma zahlt nur die ersten zwei Nächte). *Nächste(n) hinzufügen* fügt einen weiteren Zeitraum hinzu.
6. Auf **Hinzufügen** klicken.

**Nur für einzelne Zimmer:** in der Zimmerliste die Zimmer anhaken → *Aktionen* → *Abrechnungsanweisung hinzufügen*.

### Das Gruppenkonto öffnen
- Gruppe ⋮ → **Abrechnung anzeigen**, oder im Gruppen-Dashboard Zeile ⋮ → *Abrechnung anzeigen*, oder die *GRK*-Nummer im **Kassenwesen-Dashboard** suchen.
- Der Kopf zeigt die Firma, ihre *Steuer-ID*, Gültigkeitsdaten, Kontostatus, Gruppencode und Kontonummer.
- Es funktioniert wie eine Gästerechnung: Folio-Fenster, **Wird verbucht** (Leistung buchen, z. B. Gruppenabendessen oder Tagungsraum), Zahlungsart, Rechnungslayout.
- **Anzahlung** nimmt vor der Anreise eine Anzahlung oder Vorauszahlung der organisierenden Person an. Den *Garantietyp* der Gruppe (z. B. DEP – Anzahlung / Firmen- & Reisebüro-Vorauszahlung) und die Anzahlungsregel unter *Richtlinien* prüfen.
- Für Buchungen und Zahlungen brauchst du deinen Kassierer-Login (*Kassierer-Authentifizierung*).

### Während des Aufenthalts prüfen
- Ein paar Rechnungen von Gruppenmitgliedern öffnen: Zimmerbelastungen dürfen dort **nicht** stehen, wenn sie auf das Gruppenkonto geleitet sind.
- Das Gruppenkonto jeden Morgen nach dem Tagesabschluss prüfen: eine Zimmerbelastung pro Zimmer und Nacht.
- Falsche Buchung auf der falschen Rechnung: anhaken und mit **Übertragen** auf das richtige Konto verschieben.

**Auf Rechnung (Debitor):** Bekommt die Firma später eine Rechnung, beim Check-out auf dem Gruppenkonto die Zahlungsart *Debitor* nutzen – nur wenn die Debitorenverwaltung zugestimmt hat.

## 7. Meetings & Events (M&E)

Eine M&E-Buchung enthält die Events (Tagungen, Essen, Feiern) mit Räumen, Zeiten und Verpflegung; übernachten die Gäste auch, ist es eine **integrierte Buchung** mit zwei Konten: einem **M&E-Konto (MEK-…)** für die Events und einem **Gruppenkonto (GRK-…)** für die Zimmer.

### Eine M&E-Buchung finden
1. **Meetings und Events → Buchungen**.
2. Nach M&E-Code, Bestätigungsnummer (*BCN-…*) oder Profilname suchen. *Start* oder *Beenden* und den Zeitraum wählen. *Aufenthaltsdaten einbeziehen* einschalten, um Aufenthaltsdaten einzubeziehen.
3. Jede Karte zeigt Name, Code, Bestätigungsnummer, Status (z. B. TEN, DEF, INH = im Haus), Daten, Entscheidungs- und Nachfassdatum, Geschäftsart, Marktsegment, verknüpfte Profile (blau = primäres Profil, gelb = Kontakt vor Ort) und aktuellen Umsatz.
4. Karte ⋮: *M&E-Buchung anzeigen*, *Eventliste anzeigen*, *M&E-Buchung kopieren*, *Korrespondenz erzeugen*, *M&E-Änderungsprotokoll anzeigen*.

### In einer M&E-Buchung – Reiter

| Reiter | Inhalt |
|---|---|
| Buchungsdetails | Name, Code, Marktsegment, Buchungskanal, Gruppenkanal, Quelle, Geschäftsart (z. B. LEGR – Freizeitgruppe), Garantie, Zahlungsbedingungen |
| M&E-Details | Status, Daten, Teilnehmer, garantiertes Minimum, aktuelle Teilnehmende, Beschilderungstext, Nachfass- und Entscheidungsdatum, M&E-Verantwortliche |
| Pakete | Verkaufte Pakete (z. B. Lunchpaket Schule) |
| Eventliste | Alle Events: Datum, Tag, Beginn/Ende, Status, Eventtyp, Name, Teilnehmende (Raumpfl.), Tagungsraum, Bestuhlung, Paket, Umsatz |
| Eventdetails | Ein Event im Detail (siehe unten) |
| Wird verbucht | Event-Umsatz auf die Rechnung buchen |
| Gruppendetails / Zimmer Grid / Zimmerbelegungsliste | Der Zimmerteil einer integrierten Buchung (funktioniert wie Abschnitt 2 und 4) |
| Einnahmen | Umsatzübersicht |

### Eine M&E-Buchung anlegen
1. **Meetings und Events → Buchung erstellen** (oder *+ Buchung erstellen* unter Buchungen, oder *Erstellen* im Raumplaner). Für Zimmer plus Events **Integrierte Buchung** unter *Gruppen → Buchung erstellen* nutzen, oder M&E über Gruppe ⋮ → *Add New Meetings and Events / Link Existing Meetings and Events* zu einer bestehenden Gruppe hinzufügen.
2. Firma und Kontakt vor Ort verknüpfen, Buchungsdetails und M&E-Details ausfüllen (Daten, Teilnehmende, garantiertes Minimum, Beschilderung).
3. Speichern, dann unter **Eventliste → + Event erstellen** Events anlegen. Hat die Buchung ein Paket, fragt Shiji, ob das neue Event *Als separates Event* oder *Als Teil des Pakets* angelegt wird.

### Eventdetails
- *Eventstatus*, *Eventtyp* (z. B. LNCH – Mittagessen, CONF – Konferenz, FAMEV – Familienfeier), *Name des Events*
- Beginn/Ende mit Datum und Uhrzeit, *Teilnehmer*, *Min. Gar.* (garantiertes Minimum), aktuelle Teilnehmende, Beschilderungstext, Markierung *Lärmintensiv*
- **Tagungsraum:** Raum, Bestuhlung mit Kapazität (z. B. *Block (0 – 28)*), Auf- und Abbauzeit in Minuten, Ratentyp (z. B. Seminarraummiete) und Betrag
- *Speisen und Getränke*, *Inventarartikel* (Technik wie Beamer, Flipchart), *Anhänge*, *Überblick über die Einnahmen*
- **+ Event-Anmerkung hinzufügen** für Hinweise an Küche, Technik oder Aufbau

### Event-Umsatz buchen (Reiter Wird verbucht)
1. Datum wählen; Filter *Alle / Events / Pakete*.
2. Links das Event oder Paket auswählen. Rechts stehen erwartete und tatsächliche Teilnehmende, Preisart (brutto/netto), Währung und Berechnungsart (z. B. pro Person).
3. *Angebotspreis* mit *Tatsächlicher Preis* vergleichen und bei Bedarf die Teilnehmerzahl korrigieren.
4. *Zu verbuchende Einnahmen* zeigt, was noch zu buchen ist. Mit **Verbuchen** auf das M&E-Konto buchen. *Den ganzen Tag verbuchen* bucht den ganzen Tag.

**Function Sheets** für Küche und Technik: **Meetings und Events → Datumsbereich Function Sheets**. Im selben Menü auch *Events* (alle Events), *Tagungsraum Raten* und *Pakete*.

## 8. Raumplaner für Tagungsräume

Der **Raumplaner** ist der Belegungsplan für Tagungs- und Veranstaltungsräume: eine Zeile pro Raum (z. B. *Dock 1 Seminarraum*, kombinierbare Räume wie *Dock 1 und 2*), eine Spalte pro Tag, jede Buchung als Block mit ihrem Status.

**Öffnen:** **Meetings und Events → Raumplaner**.

### Lesen
- *Datum*, ‹ › und *7 Tage* (Zeitraum) verschieben die Ansicht; die Pfeile *Woche* und *Tag* springen.
- Die oberste Zeile *Belegung / Verfügbare Zimmer* zeigt Hotelbelegung und freie Gästezimmer pro Tag – hilfreich, wenn ein Event auch Zimmer braucht.
- Blöcke zeigen den Buchungsstatus (z. B. DEF in Grün; blassere Blöcke sind andere Status oder verknüpfte Räume). Manche Zeilen sind **kombinierte Räume** (z. B. *Dock 1 und 2*, mit Symbol markiert); eine Buchung dort blockt normalerweise auch die enthaltenen Einzelräume – prüfen, bevor du sie einzeln verkaufst.
- Nach *Buchungsstatus* filtern; *Einstellungen anzeigen* ändert die Darstellung.

Ein Klick auf einen Block öffnet **Buchung bearbeiten**: Buchungsname, M&E-Status, Daten, M&E-Konto und Code, mit den Reitern *M&E-Details, Pakete, Eventliste, Eventdetails, Einnahmen*. Von hier: *+ Neues Event erstellen*, *+ Anmerkung hinzufügen* oder das Symbol „in neuem Tab öffnen“ für die ganze Buchung.

### Weitere Schaltflächen
- **Erstellen** → *Buchung erstellen* (vollständige M&E-Buchung) oder *Schnellbuchung erstellen*.
- **OOO hinzufügen** – einen Tagungsraum sperren (Renovierung, Eigennutzung). Vorher mit der Event-Leitung abstimmen.

### Typische Fälle an der Rezeption
1. Ein Gast fragt „Wo ist die Tagung?“ – die heutige Spalte suchen, Raum und Buchungsname ablesen; für die Zeiten draufklicken.
2. Beschilderung und Aufbau: Event öffnen, *Infos zur Beschilderung*, Bestuhlung und Aufbauzeit lesen.
3. Kurzfristige Raumanfrage: prüfen, ob die Zeile zur gewünschten Zeit frei ist, dann an das Event-Team weitergeben oder eine Schnellbuchung anlegen, wenn du das darfst.

**Raumpreise und Pakete:** *Meetings und Events → Tagungsraum Raten* und *Pakete* listen die Preise und Pakete für Angebote. Die Rezeption liest sie normalerweise nur; Änderungen macht das Event- oder Revenue-Team.

## 9. Gruppen-Check-out und Gruppe abschließen

Zuerst die Mitglieder auschecken (ihre eigenen Extras kassieren), dann das Gruppenkonto begleichen und schließen, zuletzt das M&E-Konto, falls es eines gibt.

### Am Abend vor der Abreise
1. Gruppe öffnen → **Zimmerliste**: alle abreisenden Zimmer und ihre Salden prüfen.
2. Proforma-Rechnungen für die organisierende Person drucken: Gruppe ⋮ → *Abrechnung anzeigen* → Rechnung ⋮ → **Proforma-Rechnung erzeugen**.
3. Gäste mit offenen Extras daran erinnern, am Morgen zu bezahlen.

### Am Abreisetag
1. **Mitglieder mit Saldo 0,00** (alles auf die Gruppe geleitet): **Kassenwesen → Kassenwesen-Dashboard**, Gruppenname suchen, Zimmer anhaken → *Aktionen* → **Null-Saldo auschecken**.
2. **Mitglieder mit eigenen Extras:** jede Rechnung öffnen, kassieren, **Auschecken** (siehe Haupt-SOP, Abschnitt 9).
3. Schlüsselkarten einsammeln.
4. **Gruppenkonto (GRK-…):** öffnen (Gruppe ⋮ → *Abrechnung anzeigen*), eine Zimmerbelastung pro Zimmer und Nacht plus Gruppen-Extras prüfen, die bereits erhaltene *Anzahlung* abziehen, dann mit der vereinbarten Zahlungsart begleichen (Karte, bar oder *Debitor* für Rechnung).
5. **M&E-Konto (MEK-…):** sicherstellen, dass alle Events gebucht sind (Reiter *Wird verbucht*), dann genauso begleichen.
6. Die Endrechnung an den Rechnungskontakt der organisierenden Stelle senden.

### Stichtag und Freigabe
- Zimmer, die bis zum **Stichtag** nicht abgerufen sind, werden automatisch freigegeben. Früher freigeben: Gruppen-Dashboard, Zeile ⋮ → **Manueller Abschluss**.
- Nach der Abreise im Gruppen-Dashboard prüfen, dass die Gruppe keine offenen Zimmer hat und die Konten 0,00 zeigen – vor dem Tagesabschluss.

**Prüfung beim Tagesabschluss:** *Bereitschaft prüfen* listet jedes Gruppenmitglied, das noch abreisen muss – vor dem Start des Tagesabschlusses erledigen.

## 10. Dokumente: Rechnungen, Proforma-Rechnungen, Verträge und Korrespondenz

Shiji erstellt vier Arten von Dokumenten: Schreiben wie Angebote, Bestätigungen und Verträge (**Korrespondenz erzeugen**), **Proforma-Rechnungen** (Vorschau der Rechnung vor dem Check-out), die echte **Rechnung** aus der Abrechnung und **Anzahlungsrechnungen**. Mit dieser Tabelle wählst du das richtige.

| Du brauchst | Wo in Shiji | Vorlagen (Beispiele) |
|---|---|---|
| Angebot an eine Gruppe | Gruppe ⋮ → Korrespondenz erzeugen → Rolle Angebotsschreiben | Group Offer Letter |
| Buchungsbestätigung | Gruppe ⋮ → Korrespondenz erzeugen → Bestätigungsschreiben; Einzelgast: Reservierung ⋮ → Bestätigungsschreiben | Group Confirmation Letter / DE / EN |
| Vertrag | Gruppe ⋮ → Korrespondenz erzeugen → Vertragsschreiben | Group Contract Letter, Group Contract DE, Group Contract EN |
| Proforma-Rechnung für eine Gruppe | Korrespondenz erzeugen → Vertragsschreiben → Proforma Invoice Group, oder aus der Gruppenrechnung (unten) | Proforma Invoice Group |
| Proforma-Rechnung für einen Gast | Rechnung ⋮ → Proforma-Rechnung erzeugen | STND_PROF_001 – Proforma Invoice |
| Endrechnung | Rechnung → Layout wählen → Drucker-Symbol, oder beim Check-out | Standard Invoice, Jufa Invoice, TC PER STAY |
| Anzahlungsrechnung | Rechnung → Layout Deposit Invoice → Drucker-Symbol | Deposit Invoice |
| Tagesübersicht für eine Gruppe | Gruppenrechnung → Layout Daily Summary for Groups | Daily Summary for Groups |

### Schreiben: Angebot, Bestätigung, Vertrag (Korrespondenz erzeugen)
1. Gruppe (oder M&E-Buchung) öffnen → ⋮ → **Korrespondenz erzeugen**. Dieselbe Option gibt es im Gruppen-Dashboard (Zeile ⋮) und auf der Karte unter M&E-Buchungen (⋮).
2. **Korrespondenzrolle** (Art des Schreibens): *Bestätigungsschreiben*, *Angebotsschreiben* oder *Vertragsschreiben*.
3. **Definition** (Vorlage): Vorlage und Sprache wählen, z. B. *Group Contract DE* für Deutsch, *Group Contract EN* für Englisch.
4. Mindestens eine Methode wählen:
   - **Herunterladen** – als Datei (zum Drucken, Unterschreiben oder selbst Anhängen)
   - **E-Mail** – aus Shiji senden. Unter *Empfänger* die Empfänger anhaken und ihre E-Mail-Adresse im Auswahlfeld wählen; der Stift bearbeitet sie, + fügt eine hinzu.
5. **Profil:** wählen, an welches Profil das Schreiben geht (z. B. die Firma) und an welche Kontaktperson (z. B. den primären Kontakt).
6. Auf **Erzeugen** klicken. *Abbrechen* schließt, ohne etwas zu erstellen.
7. Danach im Bereich *Korrespondenz* der Gruppe prüfen, was erstellt wurde.

### Vertragsablauf für eine Gruppe
1. Status OPT oder TEN: Angebot (*Angebotsschreiben*) mit Entscheidungsdatum senden.
2. Kundschaft sagt zu: Vertrag (*Vertragsschreiben*, richtige Sprache) senden und eine Aufgabe für das unterschriebene Exemplar anlegen.
3. Unterschriebener Vertrag zurück: unter *Anhänge* der Gruppe hochladen, Status **DEF** setzen, Bestätigung senden.
4. Anzahlung fällig: Proforma- oder Anzahlungsrechnung senden, dann die Anzahlung mit **Anzahlung** auf dem Gruppenkonto buchen.

### Proforma-Rechnung (Proforma-Rechnung erzeugen)
Eine Proforma zeigt, was Gast oder Gruppe zahlen werden; sie ist **keine** Steuerrechnung und schließt die Rechnung nicht.
1. Rechnung öffnen (Gast- oder Gruppenkonto) → ⋮ oben rechts → **Proforma-Rechnung erzeugen**.
2. **Rechnungsdetails:** *Vorlage* (z. B. STND_PROF_001 – Proforma Invoice), optional *Fälligkeitsdatum* und *Zusätzlicher Kommentar* (Kommentar auf dem Dokument).
3. **Details zu den Gebühren:** *Gebührentypen* – *Tarifplan* (Zimmerrate), *Purchase Elements* (Extras/Pakete), *Feste Gebühren* oder *Alle auswählen* anhaken. *Gebühren (Von – Bis)* begrenzt die Daten.
4. **Verbuchungsoptionen:** *Vorgenommene Verbuchungen* nimmt bereits gebuchte Leistungen auf; *Rechnungsangaben angeben* fügt Rechnungsangaben hinzu. Für die genaue Bedeutung über das ⓘ fahren.
5. **Abrechnungsprofil:** an wen die Proforma adressiert ist.
6. Auf **Erzeugen** klicken.

### Endrechnung
1. Rechnung öffnen und auf 0,00 begleichen (*Begleichung / Zahlung*).
2. Im Auswahlfeld das Rechnungslayout wählen: *Standard Invoice, Jufa Invoice, TC PER STAY, Deposit Invoice* oder *Daily Summary for Groups*.
3. Empfänger prüfen: Folio ⋮ → *Folio-Profil anzeigen/bearbeiten* (z. B. Firma statt Gast; Firmenname, Adresse und UID/Steuernummer prüfen).
4. Auf das Drucker-Symbol neben dem Layout klicken. Shiji fragt zuerst nach deinem Kassierer-Login (*Kassierer-Authentifizierung*: Kassierernummer, PIN, Arbeitsstation).
5. Rechnung drucken oder mailen, dann den Gast auschecken.
6. Jedes Folio-Fenster ist eine eigene Rechnung: jedes Fenster mit Buchungen drucken (z. B. Fenster 1 Gast, Fenster 2 Firma).

### Gute Praxis
- Vor dem Drucken einer Endrechnung immer Name, Adresse und Steuernummer prüfen; Korrekturen danach brauchen eine Gutschrift über die Dienstleitung.
- Verträge und Rechnungen an den Rechnungskontakt der Gruppe senden, nicht an die Reiseleitung – außer es ist so vereinbart.
- Nie Kartennummern oder personenbezogene Daten in das Kommentarfeld schreiben.

## 11. Namenslisten, viele Namen auf einmal und wie das Grid mit Gruppen zusammenspielt

Das Grid (**Zimmer Grid**) ist das Versprechen: wie viele Zimmer jedes Typs die Gruppe pro Nacht hält. Die Namensliste (**Zimmerliste**; in einer M&E- oder integrierten Buchung heißt der Reiter **Zimmerbelegungsliste**) ist die Wirklichkeit: eine Reservierung pro Zimmer mit echten Gästenamen. Jeder abgerufene Name verbraucht das Grid.

### Wie Grid und Namensliste zusammenspielen
1. Du setzt das Kontingent im Grid, z. B. FAM 6, SCL 2, TTR 4 in der ersten Nacht → 12 Zimmer.
2. Jede in der Namensliste angelegte Reservierung ist *abgerufen* und zählt gegen das Grid: **ABGER.** steigt, **Nicht PU.** sinkt.
3. Die Leiste über der Namensliste zeigt den Stand: *Zugewiesen: 12/12 – FAM 6/6, SCL 2/2, TTR 4/4*. Sie wird **rot** (z. B. 15/12), wenn du mehr Reservierungen anlegen würdest, als das Kontingent hält – zuerst das Grid erhöhen oder Zeilen entfernen.
4. Am **Stichtag** gehen Zimmer, die noch *Nicht PU.* sind, in den freien Verkauf zurück; *Manueller Abschluss* macht das früher.
5. Der Kopf *Reservierungsabrufung* (z. B. 12/12) und die Spalte *Zimmer Nächte* im Gruppen-Dashboard (Org / C / P) zeigen dasselbe auf einen Blick.

### Das Grid für viele Nächte auf einmal ändern (Raster verwalten)
1. Gruppe → **Zimmer Grid → Raster verwalten**.
2. Reiter **Zuweisung**; die anderen Reiter regeln Raten und weitere Optionen.
3. *Datum von / bis* und die *Wochentage* setzen, für die die Änderung gilt.
4. Werte pro Zimmertyp eingeben. Mit **+** oder **−** die aktuelle Zahl erhöhen oder senken, mit **%** prozentual – z. B. **+50%** erhöht das aktuelle Kontingent um 50 %.
5. **Speichern**. Danach *Hotelver.* prüfen, damit du nicht mehr blockst, als im Haus frei ist.

Für eine einzelne Nacht einfach in die Zelle *Aktuell* des Grids tippen und **Speichern**.

### Eine Namensliste prüfen (Gruppen und Tagungen)
1. Die Gruppe (Gruppen-Dashboard) oder die M&E-Buchung (*Meetings und Events → Buchungen → M&E-Buchung anzeigen*) öffnen.
2. Reiter **Zimmerliste** (Gruppe) oder **Zimmerbelegungsliste** (M&E/integrierte Buchung).
3. **Abgerufen** eingeschaltet lassen, um die schon angelegten Reservierungen zu sehen. Jede Zeile: Name, Reservierungsstatus, Zimmernummer und -typ, Zimmer- und Housekeeping-Status, E-Mail/Telefon, Gäste, Bestätigungsnummer, VIP / Mitgliedschaft, Anreise und Abreise.
4. Einen Namen unter *Suchen nach…* suchen, nach *Zimmertyp* filtern oder *Erweiterte Suche* für *Res.-Status* und Anreise-/Abreisezeiträume öffnen.
5. Platzhalternamen (z. B. „t, t“ oder der Gruppenname) heißen, dass die echten Namen noch fehlen – vor dem *Fälligkeitsdatum der Zimmerliste* nachfassen.
6. Für Event-Teilnehmende ohne Übernachtung *Teilnehmer / Aktuelle Teilnehmende* in den M&E-Details und bei jedem Event in der Eventliste prüfen.

### Viele Namen auf einmal eintragen
**Abgerufen** ausschalten (Abrufansicht). Dann den schnellsten Weg wählen:
- **Liste importieren** (am besten ab 10 Namen): ⋮ rechts neben der Übersichtsleiste → **Vorlage exportieren**, die Vorlage ausfüllen (eine Zeile pro Gast, oder an die organisierende Person zum Ausfüllen schicken), dann ⋮ → **Vorlage importieren**. Zeilen prüfen, dann **Reservierungen erstellen**.
- **In eine Tabelle tippen:** **+ Gast hinzufügen** fügt eine Zeile hinzu; für jeden Gast erneut klicken. Pro Zeile: Titel, Nachname, Vorname, Geburtsdatum, VIP, Staatsangehörigkeit, E-Mail, Telefon, bevorzugte Sprache, Adresse, Land, PLZ, dann Zimmertyp, Erwachsene, Kinder, Ankunft, Abreise und *Begleitende Gäste* (+). Das ⋮ der Zeile bietet *Reservierung erstellen* (nur diese Zeile) oder *Reservierung entfernen* (Zeile löschen).
- **Zeilen automatisch anlegen:** ⋮ → *Regenerieren basierend auf der Anzahl der Zimmer* (eine Zeile pro Zimmer im Grid) oder *… basierend auf der Belegung*. Dann die Namen eintragen.
- **Erst Platzhalter, Namen später:** **Schnellabrufung** legt viele Reservierungen unter einem Namen an (Abschnitt 4); die Namen später mit *Gastprofil aktualisieren* ersetzen.
- ⋮ → **Leeren** löscht alle nicht gespeicherten Zeilen.

Zum Schluss **Reservierungen erstellen** (unten rechts). *Abbrechen* verwirft die nicht gespeicherten Zeilen. Dann **Abgerufen** einschalten und prüfen, dass der Stand z. B. 12/12 ist und **nicht rot**.`;

const PAGE = { key: 'sop-shiji-groups', order: 3, category: 'Shiji / Daylight PMS', requireRead: true, departments: [],
  title: T('Rezeption-SOP: Gruppen, Meetings & Events und Raumplaner', 'Reception SOP: groups, meetings & events and room planner'), body: T(DE, EN) };
const REF = [PAGE.title.de, PAGE.title.en];

/* ---------- lesson for the Shiji course ---------- */
const lesson = () => ({
  title: T('Modul 9: Gruppen, Meetings & Events und Dokumente', 'Module 9: Groups, meetings & events and documents'),
  body: T(`# Modul 9: Gruppen, Meetings & Events und Dokumente

**Warum das wichtig ist:** Eine Gruppe bringt viele Zimmer auf einmal. Ein Fehler im Kontingent, in der Abrechnungsanweisung oder im Vertrag trifft gleich alle Gäste – und das Gruppenkonto.

## Schritte
1. **Finden:** *Gruppen → Gruppen-Dashboard* – Status lesen: **DEF** bestätigt, OPT Option, TEN vorläufig, INQ Anfrage. *Abschluss* = **Stichtag**: danach gehen nicht abgerufene Zimmer in den freien Verkauf.
2. **Anlegen:** *Gruppen → Buchung erstellen* (Gruppenbuchung oder **Integrierte Buchung** mit Tagung), Profil verknüpfen, Status, Name, Code, Daten, Tarifplan, Stichtag und alle *Details zur Gruppenreservierung*. Vorher das *Gruppenverfügbarkeits-Dashboard* prüfen – jede Nacht.
3. **Kontingent:** Reiter **Zimmer Grid** – *Aktuell* pro Nacht und Zimmertyp, **ABGER.** = abgerufen, *Nicht PU.* = noch nicht abgerufen, *Hotelver.* = noch frei. Viele Nächte auf einmal mit **Raster verwalten** (+, −, %).
4. **Namen:** Reiter **Zimmerliste**, *Abgerufen* aus → *+ Gast hinzufügen*, *Schnellabrufung* oder ab 10 Namen **Vorlage exportieren / Vorlage importieren** → **Reservierungen erstellen**. Der Zähler (z. B. 12/12) darf **nicht rot** sein.
5. **Anreisetag:** Zimmer automatisch zuweisen, Zimmerstatus CL/IN prüfen, Meldescheine und Schlüssel gesammelt vorbereiten, Kuverts pro Zimmer.
6. **Abrechnung:** an der Gruppe *Abrechnungsanweisungen* → Voreinstellung (z. B. *Übernachtung & Frühstück*) → Ziel **Gruppenkonto** (GRK-…). Wer was zahlt, als *CASH*-Notiz festhalten. *Anzahlung* auf dem Gruppenkonto.
7. **Meetings & Events:** integrierte Buchung = **M&E-Konto (MEK-…)** + **Gruppenkonto (GRK-…)**. Raum, Bestuhlung, Auf-/Abbau unter *Eventdetails → Tagungsraum*; Umsatz im Reiter **Wird verbucht → Verbuchen**. Der **Raumplaner** zeigt die Tagungsräume.
8. **Check-out:** Mitglieder mit 0,00 im *Kassenwesen-Dashboard* gesammelt mit **Null-Saldo auschecken**, dann Gruppenkonto (Anzahlung abziehen) und M&E-Konto begleichen.
9. **Dokumente:** *Korrespondenz erzeugen* → Angebots-, Bestätigungs- oder Vertragsschreiben in der richtigen Sprache; Proforma über Rechnung ⋮ → *Proforma-Rechnung erzeugen*; Anzahlungsrechnung mit dem Layout *Deposit Invoice*.

Alles im Detail im Wiki: *${REF[0]}*.`,
  `# Module 9: Groups, meetings & events and documents

**Why it matters:** A group brings many rooms at once. A mistake in the block, the billing instruction or the contract hits every guest – and the group account.

## Steps
1. **Find:** *Gruppen → Gruppen-Dashboard* – read the status: **DEF** confirmed, OPT option, TEN tentative, INQ inquiry. *Abschluss* = **Stichtag** (cut-off): after it, rooms not picked up go back to general sale.
2. **Create:** *Gruppen → Buchung erstellen* (Gruppenbuchung, or **Integrierte Buchung** with meetings), link the profile, status, name, code, dates, rate plan, cut-off and all *Details zur Gruppenreservierung*. Check the *Gruppenverfügbarkeits-Dashboard* first – every night.
3. **Block:** tab **Zimmer Grid** – *Aktuell* per night and room type, **ABGER.** = picked up, *Nicht PU.* = not yet picked up, *Hotelver.* = still free. Many nights at once with **Raster verwalten** (+, −, %).
4. **Names:** tab **Zimmerliste**, *Abgerufen* off → *+ Gast hinzufügen*, *Schnellabrufung* or, from 10 names, **Vorlage exportieren / Vorlage importieren** → **Reservierungen erstellen**. The counter (e.g. 12/12) must **not be red**.
5. **Arrival day:** assign rooms automatically, check room status CL/IN, prepare registration cards and keys in bulk, envelopes per room.
6. **Billing:** on the group *Abrechnungsanweisungen* → preset (e.g. *Übernachtung & Frühstück*) → target **Gruppenkonto** (GRK-…). Note who pays what as a *CASH* note. *Anzahlung* on the group account.
7. **Meetings & events:** integrated booking = **M&E account (MEK-…)** + **group account (GRK-…)**. Room, layout, set-up/tear-down under *Eventdetails → Tagungsraum*; revenue in the **Wird verbucht** tab → **Verbuchen**. The **Raumplaner** shows the meeting rooms.
8. **Check-out:** members with 0.00 in bulk in the *Kassenwesen-Dashboard* with **Null-Saldo auschecken**, then settle the group account (deduct the deposit) and the M&E account.
9. **Documents:** *Korrespondenz erzeugen* → offer, confirmation or contract letter in the right language; proforma via bill ⋮ → *Proforma-Rechnung erzeugen*; deposit invoice with the layout *Deposit Invoice*.

All the details in the wiki: *${REF[1]}*.`),
});

/* ---------- questions for the Shiji course and the daily questions ---------- */
const q = (de, en, oDe, oEn, a, exDe, exEn) => ({ text: T(de, en), type: 'single', options: oDe.map((o, i) => T(o, oEn[i])), answer: [a], explain: T(exDe, exEn) });
const tf = (de, en, isTrue, exDe, exEn) => ({ text: T(de, en), type: 'truefalse', options: [T('Richtig', 'True'), T('Falsch', 'False')], answer: [isTrue ? 0 : 1], explain: T(exDe, exEn) });
const questions = () => [
  q('Welcher Gruppenstatus bedeutet „bestätigt, Vertrag unterschrieben“?', 'Which group status means "confirmed, contract signed"?', ['DEF – Definitiv', 'OPT – Option', 'INQ – Anfrage'], ['DEF – Definitiv', 'OPT – Option', 'INQ – Anfrage'], 0, 'DEF = definitiv. OPT gilt bis zum Entscheidungsdatum, INQ ist nur eine Anfrage.', 'DEF = confirmed. OPT holds until the decision date, INQ is only an inquiry.'),
  q('Was passiert am Stichtag einer Gruppe?', 'What happens on a group\'s cut-off date (Stichtag)?', ['Nicht abgerufene Zimmer gehen in den freien Verkauf zurück', 'Die Gruppe reist an', 'Die Rechnung wird gedruckt'], ['Rooms not picked up go back to general sale', 'The group arrives', 'The invoice is printed'], 0, 'Am Stichtag werden Zimmer, die noch „Nicht PU.“ sind, freigegeben. Manueller Abschluss macht das früher.', 'On the cut-off date rooms still "Nicht PU." are released. Manueller Abschluss does it earlier.'),
  q('Im Zimmer Grid steht die Spalte „ABGER.“. Was zeigt sie?', 'The Zimmer Grid has a column "ABGER.". What does it show?', ['Zimmer, die schon als Reservierung abgerufen sind', 'Stornierte Zimmer', 'Zimmer außer Betrieb'], ['Rooms already picked up as reservations', 'Cancelled rooms', 'Rooms out of order'], 0, 'ABGER. = abgerufen. Nicht PU. = noch nicht abgerufen, Hotelver. = noch frei im Haus.', 'ABGER. = picked up. Nicht PU. = not yet picked up, Hotelver. = still free in the hotel.'),
  q('Die Zimmerliste zeigt „Zugewiesen: 15/12“ in Rot. Was heißt das?', 'The rooming list shows "Zugewiesen: 15/12" in red. What does it mean?', ['Du würdest mehr Reservierungen anlegen, als das Kontingent hält', '15 Gäste sind angereist', '3 Zimmer sind schmutzig'], ['You are about to create more reservations than the block holds', '15 guests have arrived', '3 rooms are dirty'], 0, 'Zuerst das Grid erhöhen oder Zeilen entfernen, dann Reservierungen erstellen.', 'Increase the grid first or remove rows, then create the reservations.'),
  q('Die organisierende Person schickt 40 Namen. Was ist der schnellste richtige Weg?', 'The organiser sends 40 names. What is the fastest correct way?', ['Zimmerliste → ⋮ → Vorlage exportieren, ausfüllen, Vorlage importieren, Reservierungen erstellen', '40 einzelne Reservierungen anlegen', 'Alle Namen in eine Notiz schreiben'], ['Zimmerliste → ⋮ → Vorlage exportieren, fill in, Vorlage importieren, Reservierungen erstellen', 'Create 40 single reservations', 'Write all names into one note'], 0, 'Ab etwa 10 Namen ist der Import der schnellste Weg.', 'From about 10 names the import is the fastest way.'),
  q('Alle Zimmerbelastungen der Gruppe sollen an die organisierende Stelle gehen. Was richtest du ein?', 'All room charges of the group should go to the organiser. What do you set up?', ['Abrechnungsanweisung an der Gruppe mit Ziel Gruppenkonto', 'No Post bei jeder Reservierung', 'Nur eine CASH-Notiz'], ['A billing instruction on the group with target Gruppenkonto', 'No Post on every reservation', 'Only a CASH note'], 0, 'Die Abrechnungsanweisung leitet die Leistungen auf das Gruppenkonto (GRK-…). Die CASH-Notiz hält nur fest, was vereinbart ist.', 'The billing instruction routes the charges to the group account (GRK-…). The CASH note only records what was agreed.'),
  q('Welche zwei Konten hat eine integrierte Buchung (Zimmer und Tagung)?', 'Which two accounts does an integrated booking (rooms and meetings) have?', ['M&E-Konto (MEK-…) und Gruppenkonto (GRK-…)', 'Nur ein Konto', 'Debitor und Kasse'], ['M&E account (MEK-…) and group account (GRK-…)', 'Only one account', 'Debitor and cash'], 0, 'Events laufen über das M&E-Konto, Zimmer über das Gruppenkonto.', 'Events go to the M&E account, rooms to the group account.'),
  q('Was ist der Raumplaner?', 'What is the Raumplaner?', ['Der Plan der Tagungs- und Veranstaltungsräume', 'Der Zimmerplaner für Gästezimmer', 'Der Plan des Housekeepings'], ['The plan of meeting and function rooms', 'The room planner for bedrooms', 'The housekeeping plan'], 0, 'Raumplaner = Tagungsräume (Meetings und Events → Raumplaner). Zimmerplaner = Gästezimmer.', 'Raumplaner = meeting rooms (Meetings und Events → Raumplaner). Zimmerplaner = bedrooms.'),
  q('Du sollst einer Gruppe einen englischen Vertrag schicken. Was wählst du?', 'You must send an English contract to a group. What do you choose?', ['Korrespondenz erzeugen → Vertragsschreiben → Group Contract EN', 'Proforma-Rechnung erzeugen', 'Bestätigungsschreiben → Group Confirmation DE'], ['Korrespondenz erzeugen → Vertragsschreiben → Group Contract EN', 'Proforma-Rechnung erzeugen', 'Bestätigungsschreiben → Group Confirmation DE'], 0, 'Rolle Vertragsschreiben, Definition in der richtigen Sprache.', 'Role Vertragsschreiben, definition in the right language.'),
  tf('Eine Proforma-Rechnung ist eine Steuerrechnung und schließt die Rechnung ab.', 'A proforma invoice is a tax invoice and closes the bill.', false, 'Eine Proforma ist nur eine Vorschau – keine Steuerrechnung, die Rechnung bleibt offen.', 'A proforma is only a preview – not a tax invoice, the bill stays open.'),
  q('Wie checkst du am Abreisetag viele Gruppenmitglieder mit Saldo 0,00 aus?', 'How do you check out many group members with a 0.00 balance on departure day?', ['Kassenwesen-Dashboard → Gruppenname suchen → Zimmer anhaken → Aktionen → Null-Saldo auschecken', 'Jedes Zimmer einzeln mit Frühes Auschecken', 'Über das Gruppen-Dashboard → Manueller Abschluss'], ['Kassenwesen-Dashboard → search the group name → tick the rooms → Aktionen → Null-Saldo auschecken', 'Each room one by one with Frühes Auschecken', 'Through the Gruppen-Dashboard → Manueller Abschluss'], 0, 'Null-Saldo auschecken geht gesammelt im Kassenwesen-Dashboard. Manueller Abschluss gibt nur Zimmer frei.', 'Null-Saldo auschecken works in bulk in the Kassenwesen-Dashboard. Manueller Abschluss only releases rooms.'),
  q('Ein Baby (0–3 Jahre) kommt mit. Welche Altersgruppe wählst du?', 'A baby (0–3 years) is coming too. Which age range do you choose?', ['Infant – 0 bis 3 Jahre', 'Kind – 4 bis 14 Jahre', 'Erwachsene'], ['Infant – 0 to 3 years', 'Kind – 4 to 14 years', 'Adults'], 0, 'Kinder über Details zum Aufenthalt → Kinder → Fälligkeitsbereich der Kinder: Infant 0–3, Kind 4–14.', 'Children via Details zum Aufenthalt → Kinder → Fälligkeitsbereich der Kinder: Infant 0–3, Kind 4–14.'),
  q('Wie reservierst du ein Babybett aus dem Lager?', 'How do you reserve a baby cot from stock?', ['Purchase Element ACCBBDI – Babybett-Inventar', 'Nur eine Notiz ans Housekeeping', 'Den Zimmertyp ändern'], ['Purchase Element ACCBBDI – Babybett-Inventar', 'Only a note to housekeeping', 'Change the room type'], 0, 'ACCBBDI reserviert das Bett aus dem Bestand; dazu die Präferenz Baby cot und die Aufgabe CRIB.', 'ACCBBDI reserves the cot from stock; add the Baby cot preference and the CRIB task too.'),
  q('Der Gast möchte Frühstück nur am Morgen nach der Anreise. Welches „Verbuchen auf“?', 'The guest wants breakfast only on the morning of arrival. Which "Verbuchen auf"?', ['Ankunft', 'Jeden Tag', 'Abreise'], ['Ankunft', 'Jeden Tag', 'Abreise'], 0, 'Ankunft = nur am Anreisetag. Und an beide Codes denken: BFPRE_FOO und BFPRE_BEV.', 'Ankunft = arrival day only. And remember both codes: BFPRE_FOO and BFPRE_BEV.'),
  q('Wo findest du die Berichte, z. B. den Arrivals Report?', 'Where do you find reports such as the Arrivals Report?', ['Berichte → Bericht-Dashboard', 'Empfang → Walk In', 'Kassenwesen → Kassiererstatus-Dashboard'], ['Berichte → Bericht-Dashboard', 'Empfang → Walk In', 'Kassenwesen → Kassiererstatus-Dashboard'], 0, 'Alle Berichte stehen im Bericht-Dashboard, suchbar nach Name oder Code.', 'All reports are in the Bericht-Dashboard, searchable by name or code.'),
  q('Welcher Bericht ist die Liste für Notfall oder Feueralarm?', 'Which report is the list for an emergency or fire alarm?', ['In-House Guest Report (SYS_RES_012)', 'Breakfast Report', 'Manager Report Summary'], ['In-House Guest Report (SYS_RES_012)', 'Breakfast Report', 'Manager Report Summary'], 0, 'Der In-House Guest Report zeigt alle Gäste im Haus nach Zimmer.', 'The In-House Guest Report shows everyone in the house by room.'),
];

module.exports = { page: () => ({ ...PAGE, body: { ...PAGE.body } }), lesson, questions, KEY: PAGE.key, TITLE: PAGE.title, TEXTS: { de: DE, en: EN } };
