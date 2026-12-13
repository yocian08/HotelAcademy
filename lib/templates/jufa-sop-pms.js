// Reception SOP – Shiji Daylight PMS, English and German as in the SOP document (Word, Dec 2026).
// Generated from the document; pictures are in sop-img/pms-*.jpg.
module.exports = {
  en: `## 1. Purpose and how to find your way in Shiji

This SOP tells reception staff exactly where to click in Shiji Daylight PMS for every front-desk task, from booking to night audit. Menu names are written as they appear in the German interface, with the English meaning in brackets.

**Getting around**

- **Main menu (Hauptmenü):** the ☰ icon top left. Reception work lives mainly under *Empfang*, *Reservierungen*, *Kassenwesen*, *Profile*, *Housekeeping* and *Tagesabschluss*.
- **Favourites:** pin your most used pages with *Favoriten → Verwalten* so they show at the top of the menu.
- **Global search (Suchen):** top bar, or press **Ctrl + /**. Search by guest name, room number or confirmation number (RS-…).
- **Hotel and business date:** shown top right (e.g. *239 · 19 Aug.*). Always check you are in the right hotel and on the right business date.
- **Back arrow (←)** next to the logo returns to the previous screen. Leaving a form you have not saved shows *Nicht gespeicherte Änderungen*: choose *Hinzufügen fortsetzen* to stay or *Verlassen* to discard.
- **Training mode (Schulungsmodus):** an orange bar reading "Dies ist der Schulungsmodus…" means nothing you do affects live data. Practise new procedures here first.

![Main menu: ① ☰ opens and closes the menu · ② Empfang (front desk) · ③ Kassenwesen (cashiering) · ④ Reservierungen. Scroll down for Housekeeping, Gruppen, Berichte and Tagesabschluss.](/api/sopimg/pms-01.jpg)
*Main menu: ① ☰ opens and closes the menu · ② Empfang (front desk) · ③ Kassenwesen (cashiering) · ④ Reservierungen. Scroll down for Housekeeping, Gruppen, Berichte and Tagesabschluss.*

**Status codes you will see everywhere**

| Code      | German                        | Meaning                                                                   |
|-----------|-------------------------------|---------------------------------------------------------------------------|
| DI        | Anreise                       | Due in – arriving today, not yet checked in                               |
| IH        | In-House                      | Checked in, staying                                                       |
| DO        | Abreise                       | Due out – departing today                                                 |
| CO        | Ausgecheckt                   | Checked out                                                               |
| OP        | Offen                         | Account still open (balance or not closed)                                |
| CL        | Sauber                        | Room clean                                                                |
| DI (room) | Schmutzig                     | Room dirty                                                                |
| IN        | Inspiziert                    | Room inspected – best status for check-in                                 |
| PU        | Pickup                        | Room needs a quick touch-up                                               |
| VA / OC   | Frei / Belegt                 | Housekeeping view: vacant / occupied                                      |
| OOO / OOS | Außer Betrieb / Außer Service | Out of order (not sellable) / out of service (sellable but with an issue) |

## 2. Start of shift

Every shift starts with your own cashier open and a five-minute look at today's numbers, so you know arrivals, departures and room readiness before the first guest walks in.

1. Log in with your own user. Never work under a colleague's login.
2. Open **Kassenwesen → Kassiererstatus-Dashboard** (cashier status). Find your cashier number. If its status is *Nicht belegt* (not in use), click **Offen** to open it. Anything you post or collect is booked to this cashier.
3. Open **Empfang → Status-Dashboard des Hotels** (house status). Note: rooms sold, occupancy %, expected arrivals and departures, OOO rooms, and the housekeeping split (clean / dirty / inspected).
4. Open **Empfang → Empfangs-Dashboard** (front desk dashboard). The four tiles at the top switch the list below:
   - *Ankünfte* – expected arrivals today
   - *In-House* – guests in the hotel
   - *Abreisen* – expected departures today
   - *Housekeeping* – room status summary
5. Read the handover: check the **Anmerkungen** (notes) and **Aufgaben** (tasks) columns, and the bell icon in the top bar for notifications.
6. Check VIPs (VIP badge) and members (e.g. JFCLUB badge) arriving today and their **Präferenzen** (preferences) so rooms can be prepared.

![Step 2 – Kassiererstatus: ① status of each cashier (Offen = open, Nicht belegt = not in use) · ② current balance (Saldo) · ③ Offen button to open your cashier.](/api/sopimg/pms-02.jpg)
*Step 2 – Kassiererstatus: ① status of each cashier (Offen = open, Nicht belegt = not in use) · ② current balance (Saldo) · ③ Offen button to open your cashier.*

![Step 3 – House status: ① business date (arrows change the day) · ② room statistics: sold, in-house, expected arrivals and departures · ③ rooms sold and occupancy % · ④ hotel number and current business date.](/api/sopimg/pms-03.jpg)
*Step 3 – House status: ① business date (arrows change the day) · ② room statistics: sold, in-house, expected arrivals and departures · ③ rooms sold and occupancy % · ④ hotel number and current business date.*

![Step 4 – Front desk dashboard: ① the four tiles switch the list (arrivals, in-house, departures, housekeeping) · ② search by name or confirmation number · ③ check-in arrow · ④ ⋮ menu with all actions for this guest.](/api/sopimg/pms-04.jpg)
*Step 4 – Front desk dashboard: ① the four tiles switch the list (arrivals, in-house, departures, housekeeping) · ② search by name or confirmation number · ③ check-in arrow · ④ ⋮ menu with all actions for this guest.*

## 3. Checking availability and creating a reservation

Always check availability first, then search for an existing profile before creating a new one, so the hotel never ends up with duplicate guests.

**Check availability**

1. Go to **Reservierungen → Verfügbarkeitsanfrage** (availability request) or **Zimmertyp Verfügbarkeit** (availability by room type).
2. For a quick view, the top of **Reservierungen → Reservierungs-Dashboard** shows rooms left to sell and occupancy for each day. Click *Detaillierte Statistiken* for more.

![Reservierungs-Dashboard: ① rooms left to sell and occupancy per day · ② search reservations · ③ + Reservierung erstellen.](/api/sopimg/pms-05.jpg)
*Reservierungs-Dashboard: ① rooms left to sell and occupancy per day · ② search reservations · ③ + Reservierung erstellen.*

**Create the reservation**

1. Open **Reservierungen → Reservierung erstellen** (shortcut: press **N**, then **R**).
2. **Search first.** Type the guest's surname (plus first name, email, phone, membership no. or document no. if you have them). Switch on *Inaktive einbeziehen* or *Gruppengäste einbeziehen* to widen the search.
3. If the guest appears, select the profile. If not ("Keine Profile gefunden"), click **Reservierung mit neuem Profil erstellen**.
4. **Gast-Details (guest details):** title, surname\\*, first name\\*, salutation, preferred language, VIP level, email, mobile, phone. Use *Adresse hinzufügen* for the address.
5. **Reservierung:** choose *Einzelreservierung* (one room) or *Mehrzimmer-Reservierung* (several rooms).
6. **Details zum Aufenthalt (stay):** arrival\\*, departure\\* (nights update automatically), adults, children, ETA and ETD.
7. **Zimmer Details (room):** room type\\*. Click *Verfügbarkeit aktualisieren* to refresh availability. Add a room number only if the guest needs a specific room; tick *Do Not Move* if the room must not be changed.
8. **Details zum Tarifplan (rate):** room type to charge\\*, rate plan\\*. Check the price shown under *Ratenpreis*.
9. **Definitionen** (all required):
   - *Garantietyp* – guarantee type (e.g. NON = not guaranteed)
   - *Marktsegment* – market segment
   - *Kanal* – channel (e.g. PMSE = manual entry by phone/mail)
   - *Quelle* – source (e.g. DIRECT)
   - *Aufenthaltsgrund* – reason for stay (optional)
10. Use the left-hand menu for extras as needed: *Purchase Elements* (packages/extras), *Begleitende Gäste* (accompanying guests), *Präferenzen*, *Mitgliedschaften* (memberships), *Gast-IDs*, *Abrechnungsanweisungen* (billing instructions), *Zahlungsart* (payment method), *Transport*, *Anhänge* (attachments).
11. Add any special request with **Anmerkung hinzufügen** (add note), top right.
12. Check *Prognostizierte Gesamtkosten der Reservierung* (forecast total) at the bottom, then click **Reservierung erstellen**. The arrow next to it also offers *Itinerary erstellen* to build a trip with activities.
13. Send the confirmation: open the reservation, ⋮ menu → **Bestätigungsschreiben** (confirmation letter).

![Step 2–3 – Search first: ① name, email, phone, membership and document fields · ② switches to include inactive profiles and group guests · ③ Reservierung mit neuem Profil erstellen (only active after you searched).](/api/sopimg/pms-06.jpg)
*Step 2–3 – Search first: ① name, email, phone, membership and document fields · ② switches to include inactive profiles and group guests · ③ Reservierung mit neuem Profil erstellen (only active after you searched).*

![Steps 4–12 – Booking form: ① Gast-Details · ② Reservierung (single/multi-room, dates, adults, children, room, rate, Definitionen) · ③ left menu to jump to extras, payment, preferences … · ④ Reservierung erstellen (arrow: Itinerary erstellen).](/api/sopimg/pms-07.jpg)
*Steps 4–12 – Booking form: ① Gast-Details · ② Reservierung (single/multi-room, dates, adults, children, room, rate, Definitionen) · ③ left menu to jump to extras, payment, preferences … · ④ Reservierung erstellen (arrow: Itinerary erstellen).*

**Copy a reservation** (same guest, new dates or a second room): reservation ⋮ → **Reservierung kopieren** (shortcut C).

## 4. Walk-in guests

A walk-in uses the same booking form as a normal reservation, opened from **Empfang → Walk In**, and is checked in straight away.

1. Check there is a clean or inspected room of the wanted type (**Empfang → Zimmerplaner** or the Housekeeping tile on the Empfangs-Dashboard).
2. Open **Empfang → Walk In**. Arrival is today.
3. Fill in guest details, stay, room type, rate plan and the four *Definitionen* exactly as in section 3. Assign the room number now.
4. Take a payment method or deposit before handing over a key (*Zahlungsart* in the left menu). Walk-ins are usually prepaid or guaranteed by card.
5. Click **Reservierung erstellen**, then continue with the check-in steps in section 6.

## 5. Before arrival: assigning rooms

Assign rooms to today's arrivals early in the shift, best first for VIPs, members and guests with preferences.

**Room assignment list (Zimmerzuweisung)**

1. Open **Empfang → Zimmerzuweisung**.
2. Keep *Nicht zugewiesen* (not assigned) selected and set the arrival date.
3. Tick the guests to assign and click **Zimmervorschläge** (room suggestions). Use *OOS ausschließen* and *Abreise ausschließen* to hide out-of-service rooms and rooms still waiting for a departure.
4. Or type a room straight into the *Zimmernr.* column for each guest.
5. Switch to *Zugewiesen* to check what is already assigned.

![Zimmerzuweisung: ① Nicht zugewiesen / Zugewiesen · ② Zimmervorschläge for the ticked guests · ③ type a room number per guest · ④ hide out-of-service rooms and rooms still waiting for a departure.](/api/sopimg/pms-08.jpg)
*Zimmerzuweisung: ① Nicht zugewiesen / Zugewiesen · ② Zimmervorschläge for the ticked guests · ③ type a room number per guest · ④ hide out-of-service rooms and rooms still waiting for a departure.*

**Room planner (Zimmerplaner)**

- **Empfang → Zimmerplaner** shows every room as a row and every day as a column, with each stay as a coloured bar (IH, DI, CO, OOO).
- Search by name, room or confirmation number at the top. *Nicht zugewiesene Reservierungen* lists bookings without a room.
- Each day shows occupancy (*Bel.*) and rooms available (*Verf*).
- Use *+ OOO/OOS hinzufügen* to block a room (only with the duty manager's or housekeeping's agreement).

**From a single reservation:** ⋮ → **Zimmer zuweisen** (shortcut L), or the *Zimmer zuweisen* link in the room section of the reservation.

Rule: give guests with a pre-assigned room and *Do Not Move* ticked exactly that room.

## 6. Check-in

Check a guest in from the Empfangs-Dashboard: confirm identity, room, payment and registration card on the *Einchecken* screen, then cut the key.

1. Open **Empfang → Empfangs-Dashboard** with the *Ankünfte* tile selected.
2. Find the guest with *Suchen* (name or confirmation no.), *Zimmernr.* or *Mitgliedschaftsnummer*.
3. Click the check-in arrow (→\\]) on the guest's row, or ⋮ → **Einchecken** (shortcut I). From inside a reservation, click **Einchecken** at the top.
4. Work through the *Einchecken* screen from top to bottom:
   - **Guest card (left):** check name, contact details and address; correct them with the pencil icon. Check VIP / membership badges.
   - **Gast-ID:** open it and record the guest's ID or passport document (*Dokumente*).
   - **Room:** confirm the room and its status. Only check in to a *Sauber* (clean) or *Inspiziert* room. If the room is not ready, click **Zur Warteschlange hinzufügen** (add to queue) so housekeeping prioritises it, or **Neu zuweisen** to choose another room. Read any warning such as *Fehlende Attribute* (room lacks preferences the guest asked for).
   - **Zahlungsmethode hinzufügen:** add the payment method (card, cash, company billing).
   - **Abrechnungsanweisung hinzufügen:** add billing instructions if charges are split (e.g. room to company, extras to guest).
   - **Registrierungskarte hinzufügen:** create the registration card for the guest to sign.
   - **Begleitenden Gast hinzufügen / Kaufelement hinzufügen:** add accompanying guests or extras if needed.
   - **Alarmsignal / Aufgabe / Anmerkung hinzufügen:** add an alert, task or note (e.g. wake-up call, late checkout request).
5. Check rate, balance (*Saldo*) and total price (*Gesamtpreis*) on the left and confirm them with the guest.
6. Click **Einchecken** (bottom right). *Abbrechen* leaves without checking in.
7. Make the room key: reservation ⋮ → **Schlüssel erstellen** (shortcut K).
8. Give the guest the key, breakfast times, Wi-Fi details and the checkout time.

![Check-in screen: ① assigned room with status (Sauber, HK Frei), warnings, Zur Warteschlange hinzufügen and Neu zuweisen · ② Zahlungsmethode hinzufügen · ③ Abrechnungsanweisung hinzufügen · ④ Registrierungskarte hinzufügen · ⑤ alert, task and note buttons · ⑥ Einchecken to finish.](/api/sopimg/pms-09.jpg)
*Check-in screen: ① assigned room with status (Sauber, HK Frei), warnings, Zur Warteschlange hinzufügen and Neu zuweisen · ② Zahlungsmethode hinzufügen · ③ Abrechnungsanweisung hinzufügen · ④ Registrierungskarte hinzufügen · ⑤ alert, task and note buttons · ⑥ Einchecken to finish.*

**Guest arrived but the room is not ready:** add the reservation to the queue, store luggage, note the guest's mobile number, and check **Empfang → Dashboard der Zimmer in der Warteschlange** (queue dashboard) until the room is clean.

**Undo a check-in (Check-In der Reservierung rückgängig machen)**

Use this when a guest was checked in by mistake (wrong guest, wrong reservation, wrong day) or a guest checked in but leaves again straight away without using the room. Do it at once, on the same business date, before the night audit.

1. **Check the bill first.** Open the bill (O, then B). If anything is posted or paid, void it with *Aufheben* or move it with *Übertragen*, and refund or transfer any payment, so the balance is 0,00. If Shiji will not undo the check-in, a posting or payment is usually the reason.
2. **Open the list:** **Empfang → Empfangs-Dashboard**, tile *In-House* (or **Reservierungen → Reservierungs-Dashboard**), and find the guest.
3. On the guest's row click **⋮ → Check-In der Reservierung rückgängig machen**. Confirm if Shiji asks.
4. **Check the result:** the reservation status goes back from *IH* (in-house) to *DI* (Anreise / due in). The room stays assigned unless you change it.
5. **Keys:** collect the key cards. When the guest checks in again later, make a **new** key (*Neuen Schlüssel erstellen*), not a duplicate.
6. **Housekeeping:** if the guest entered the room, tell housekeeping so the room is checked and its status set correctly.
7. **Document it:** add a *RESN* note ("Check-in undone at 14:20 – wrong reservation", your name) and tell the duty manager.

If the guest has already stayed a night (the night audit has run), do **not** undo the check-in: treat it as an early departure or a room move instead and ask the duty manager.

## 7. During the stay

Most in-stay changes start from the guest's row on the dashboard (⋮ menu) or from the ⋮ menu at the top of the open reservation.

| Task                               | Where to click                                                                                                                      |
|------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------|
| Open / edit the reservation        | Row ⋮ → *Reservierung anzeigen/bearbeiten* (Enter)                                                                                  |
| Open / edit the guest profile      | ⋮ → *Profil anzeigen/bearbeiten* (O then P)                                                                                         |
| Extend or shorten the stay         | Open the reservation → change *Abreise* (departure) in *Details zum Aufenthalt* → save. Check availability and the new total first. |
| Change number of guests            | Reservation → *Erwachsene* / *Kinder*; add names via *Begleitenden Gast hinzufügen* (A)                                             |
| Room move                          | In-House row ⋮ → **Zimmmerwechsel** (room change). Then make a new key and tell housekeeping the old room is dirty.                 |
| New or extra key                   | ⋮ → *Schlüssel erstellen* (K)                                                                                                       |
| Add a note, task or alert          | Icons at the top of the reservation (note, clipboard, warning triangle), or *+ Aufgabe hinzufügen* on the dashboard                 |
| Print registration card            | ⋮ → *Registrierungskarte* (R)                                                                                                       |
| Show the bill                      | ⋮ → *Abrechnung anzeigen* (O then B)                                                                                                |
| Proforma invoice (before checkout) | ⋮ → *Proforma-Rechnung erzeugen*                                                                                                    |
| See who changed what               | ⋮ → *Änderungsprotokoll anzeigen* (change log)                                                                                      |
| Link to / unlink from a group      | ⋮ → *Reservierung mit Gruppe verknüpfen* / *Verknüpfung … aufheben*                                                                 |
| Add an activity or itinerary       | ⋮ → *Aktivität hinzufügen und Reiseplan erstellen*                                                                                  |
| Stop charges being posted          | Toggle **No Post** (top of the reservation or bill)                                                                                 |
| Recalculate the rate after changes | ⋮ → *Tarifpreise aktualisieren*                                                                                                     |

![① The ⋮ menu on a guest row: open reservation or profile, assign room, make key, check in, cancel, copy, add to queue, show bill. The keyboard shortcut is shown on the right of each item.](/api/sopimg/pms-10.jpg)
*① The ⋮ menu on a guest row: open reservation or profile, assign room, make key, check in, cancel, copy, add to queue, show bill. The keyboard shortcut is shown on the right of each item.*

Write every guest request or complaint as an *Anmerkung* (note) or *Aufgabe* (task) so the next shift sees it.

## 8. Billing (Abrechnung)

All charges and payments go through the guest's bill (*Abrechnung*), and every posting needs your cashier login first.

**Open a bill**

- **Kassenwesen → Kassenwesen-Dashboard**: search by room, guest, account or invoice. Row ⋮ → *Abrechnung anzeigen* (Enter). The *Status* filter shows IH (in-house), DO (due out) and OP (open accounts).
- Or from the reservation: ⋮ → *Abrechnung anzeigen* (O then B), or the till icon on the dashboard row.

![Kassenwesen-Dashboard: ① search by room, name, account or invoice · ② status filter (IH in-house, DO due out, OP open) · ③ Konto erstellen · ④ Aktionen (e.g. Null-Saldo auschecken).](/api/sopimg/pms-11.jpg)
*Kassenwesen-Dashboard: ① search by room, name, account or invoice · ② status filter (IH in-house, DO due out, OP open) · ③ Konto erstellen · ④ Aktionen (e.g. Null-Saldo auschecken).*

**Cashier login (Kassierer-Authentifizierung)**

The first time you post or take payment, Shiji asks for *Kassierernummer* (your cashier number), *Kassierergeheimnis* (your cashier PIN) and *Arbeitsstation* (workstation). Never share your PIN.

![Cashier login: ① Kassierernummer and Kassierergeheimnis (your PIN) · ② Arbeitsstation · ③ Bestätigen.](/api/sopimg/pms-12.jpg)
*Cashier login: ① Kassierernummer and Kassierergeheimnis (your PIN) · ② Arbeitsstation · ③ Bestätigen.*

**Reading the bill**

- The header shows room, status, confirmation no., dates, linked profiles (guest and company), rate plan and total stay price.
- **Folio windows** are the numbered tabs (1, 2, 3 …). Use them to split charges, e.g. window 1 = guest extras, window 2 = company. *+* adds a window.
- A yellow message "Für dieses Konto sind Gebühren ausstehend" means room charges are pending; they post automatically at checkout or night audit.
- *Gesamtsaldo mit Steuern* (bottom) is the balance including tax.

![The bill: ① folio window tabs (+ adds a window) · ② Wird verbucht (post) and Begleichung/Zahlung (payment) · ③ payment type of this window · ④ invoice layout and printer icon · ⑤ balance incl. tax · ⑥ check-out button (here Frühes Auschecken because the guest leaves before the booked date).](/api/sopimg/pms-13.jpg)
*The bill: ① folio window tabs (+ adds a window) · ② Wird verbucht (post) and Begleichung/Zahlung (payment) · ③ payment type of this window · ④ invoice layout and printer icon · ⑤ balance incl. tax · ⑥ check-out button (here Frühes Auschecken because the guest leaves before the booked date).*

**Post a charge**

1. Click **Wird verbucht** (post).
2. Search the article by code or description, enter quantity and price, confirm.
3. For several items without a bill open, use **Kassenwesen → Schnellbuchung** (quick posting).

**Take a payment**

1. Click **Zahlung** (payment) – shown as **Begleichung** (settlement) when there is a balance.
2. Choose the payment method, enter the amount, confirm.
3. *Nur Zahlung* (Y) in the folio ⋮ menu posts a payment only.
4. Foreign cash: **Kassenwesen → Währungsumtausch** (currency exchange).

**Correct a posting**

1. Tick the posting line(s).
2. **Aufheben** = void / reverse the selected posting. **Übertragen** = transfer it to another folio window or another guest/room.
3. Corrections after the day is closed need the duty manager.

![Correcting a posting: ① tick the line · ② Aufheben (void) or Übertragen (transfer) appear in place of the post/payment buttons.](/api/sopimg/pms-14.jpg)
*Correcting a posting: ① tick the line · ② Aufheben (void) or Übertragen (transfer) appear in place of the post/payment buttons.*

**Invoices**

- Choose the invoice layout in the dropdown (e.g. *Standard Invoice*) and print with the printer icon.
- Folio ⋮ menu: *Folio-Einrichtung bearbeiten* (edit folio setup), *Folio-Profil anzeigen/bearbeiten* (change who the invoice is addressed to), *Änderungsprotokoll*.
- Bill ⋮ menu (top right): *Proforma-Rechnung erzeugen*, *Abrechnungsanweisungen* (B), *Tagesgebühren verbuchen* (post today's room charge now, e.g. for an early departure), *Online-Zahlung erstatten* (refund online payment).
- Accounts without a room (e.g. a company or outside guest): **Kassenwesen → Konto erstellen**.

## 9. Check-out

A guest can only be checked out when the bill balance is 0,00 EUR, unless a manager approves checking out with an open account.

**Standard check-out**

1. Open **Empfang → Empfangs-Dashboard** and select the *Abreisen* tile (expected departures).
2. Click the till icon on the guest's row (or ⋮ → *Abrechnung anzeigen*).
3. Ask about late charges (minibar, bar, parking) and post them with **Wird verbucht**.
4. Go through every folio window with the guest and check the room charges for each night.
5. Take payment with **Zahlung / Begleichung** until *Gesamtsaldo mit Steuern* shows 0,00 EUR.
6. Print or email the invoice (printer icon; layout in the invoice dropdown).
7. Click **Auschecken** (check out). Collect the key card.

![Departures: ① Abreisen tile · ② till icon opens the bill · ③ ⋮ for more actions.](/api/sopimg/pms-15.jpg)
*Departures: ① Abreisen tile · ② till icon opens the bill · ③ ⋮ for more actions.*

![Check-out: ① folio windows – check every one · ② post or take payment if the window is empty · ③ Auschecken; the arrow next to it offers Mit offenem Konto auschecken.](/api/sopimg/pms-16.jpg)
*Check-out: ① folio windows – check every one · ② post or take payment if the window is empty · ③ Auschecken; the arrow next to it offers Mit offenem Konto auschecken.*

**Other check-out options**

- **Frühes Auschecken** (early check-out): appears instead of *Auschecken* when the guest leaves before the booked departure date. Settle any remaining room charges according to the rate's cancellation policy (use \\*Tagesgebühren verbuchen\\* to post today's room charge if needed).
- **Mit offenem Konto auschecken** (check out with open account): the arrow next to *Auschecken*. Only with manager approval, e.g. company billing via accounts receivable (*Debitorenverwaltung*). The account stays *OP* (open).
- **Null-Saldo auschecken** (zero-balance batch check-out): **Kassenwesen-Dashboard → Aktionen**. Checks out all selected departures whose balance is already 0.

After check-out the room goes to *Schmutzig* (dirty) for housekeeping.

## 10. Cancellations and no-shows

Cancel only on the guest's or booker's request, and always note who asked and when.

**Cancel a reservation**

1. Find the reservation (**Reservierungen → Reservierungs-Dashboard** or global search).
2. ⋮ → **Reservierung stornieren** (shortcut Ctrl + Backspace).
3. Fill in whatever the cancellation dialog asks for (e.g. reason) and add a note saying who requested it.
4. Check the rate's policy (*Richtlinie* field / *Richtlinien* section of the reservation) for cancellation fees and post them if they apply.
5. Send the cancellation confirmation to the guest and write the cancellation number in a note.

**No-shows**

- Guests still *DI* (due in) at night audit are flagged as warnings ("Gast nicht eingecheckt"). Call or email them before the audit if possible.
- Follow the house rule for no-show charges (guaranteed bookings) and leave a note on the reservation.
- A no-show that turns up later can be reinstated; the house status dashboard counts these as *Wiederhergestellte nicht erschienene Reservierung*.

## 11. Guest profiles and data protection

One guest = one profile: search before you create, and keep profiles accurate because they feed history, memberships and invoices.

- **Find a profile:** **Profile → Profil-Dashboard**, or global search (Ctrl + /).
- **New profiles:** *Individuelles Profil erstellen* (person), *Unternehmensprofil erstellen* (company), *Reisebüro-Profil erstellen* (travel agent).
- **Duplicates:** report them to the duty manager; they are merged in **Profile → Profil Duplikate**.
- **Attach to the right reservation:** reservation ⋮ → *Profil ändern* swaps the profile; *Verknüpfungen und Kontaktprofile* links a company or travel agent.
- **What to keep up to date:** address, email, phone, language, memberships (*Mitgliedschaften*), ID documents (*Gast-IDs*), preferences (*Präferenzen*).
- **Data protection (GDPR):** requests to see, export or delete data go through **Profile → Profilaktivität und Datenschutz** and are handled by the duty manager. Never read guest data aloud at the desk or give it out by phone.

## 12. Working with housekeeping

Reception reads room status from Shiji and tells housekeeping about priorities; housekeeping updates the status as rooms are cleaned.

- **Housekeeping → Housekeeping-Dashboard** lists all rooms with *Zimmerstatus* (CL / DI / PU / IN), *HK-Status* (OC / VA), service status, who is in the room, VIP, preferences, reservation status and next use.
- Change a room's status only when housekeeping confirms it: use the status dropdown on the row, or tick rooms and click **Zimmerstatus ändern**.
- **Priority rooms:** add early arrivals to the queue (*Zur Warteschlange hinzufügen*). The banner "Zimmer in der Warteschlange" links to the queue dashboard.
- **Broken rooms:** **Housekeeping → OOO/OOS Dashboard**, or *+ OOO/OOS hinzufügen* in the room planner. OOO = cannot be sold; OOS = can be sold but has a minor issue.
- **Room history:** **Housekeeping → Zimmerverlauf** shows who stayed and what was done in a room.
- **Print room lists:** **Drucken** on the Housekeeping-Dashboard.

![Housekeeping-Dashboard: ① rooms in the priority queue (link to the queue dashboard) · ② room status (CL/DI/PU/IN) and HK status (OC/VA) per room · ③ Zimmerstatus ändern for several rooms.](/api/sopimg/pms-17.jpg)
*Housekeeping-Dashboard: ① rooms in the priority queue (link to the queue dashboard) · ② room status (CL/DI/PU/IN) and HK status (OC/VA) per room · ③ Zimmerstatus ändern for several rooms.*

## 13. End of shift and night audit

Every shift ends by closing your cashier; the night shift then clears every problem the audit check finds before starting the day close (*Tagesabschluss*).

**End of every shift**

1. Count your cash and compare it with your cashier balance in **Kassenwesen → Kassiererstatus-Dashboard** (*Saldo* column).
2. Click **Schließen** (close) on your cashier, then hand over the cash and any cashier report per house rules.
3. Hand over open tasks, notes and VIP arrivals to the next shift.

**Night audit (Tagesabschluss)**

1. Open **Tagesabschluss → Tagesabschluss-Dashboard**. Check *Gewünschter Schließungstag* (business date to close).
2. Click **Bereitschaft prüfen** (check readiness). Shiji checks four areas: *Reservierungen*, *Reservierungen der Aktivität*, *Housekeeping*, *Kassenwesen*.
3. Open each area with a red ⊗. **Probleme** (problems) block the audit; **Warnungen** (warnings) must be read but do not block it. Typical items:
   - "Gast nicht ausgecheckt" (problem): a due-out guest still in house. Check them out or extend the stay – there is an *Auschecken* button on the line.
   - "Gast nicht eingecheckt" (warning): an arrival that has not checked in. Check in, cancel or mark as no-show per house rules.
   - "Cashier is open with payments" (problem): a cashier with payments must be closed manually – the owner counts and closes it (*Schließen*).
   - "Cashier is open, but no payments" (warning): closed automatically.
4. Click **Erneut prüfen** (check again) until the status shows no problems.
5. Click **Tagesabschluss starten** (start day close). The business date moves forward and room charges post.
6. Afterwards check **Tagesabschluss → Tagesabschlussprotokolle** (logs) and **Berichte → Bericht-Dashboard** / *Batch-Berichte* for the morning reports.

![Night audit: ① overall status (problems, warnings, Kann nicht gestartet werden) · ② Reservierungen with problems · ③ Kassenwesen with problems · ④ Erneut prüfen · ⑤ Tagesabschluss starten (grey until no problems are left).](/api/sopimg/pms-18.jpg)
*Night audit: ① overall status (problems, warnings, Kann nicht gestartet werden) · ② Reservierungen with problems · ③ Kassenwesen with problems · ④ Erneut prüfen · ⑤ Tagesabschluss starten (grey until no problems are left).*

![Fixing problems: ① reason per guest · ② Auschecken for guests not checked out (problem) · ③ Einchecken for arrivals not checked in (warning).](/api/sopimg/pms-19.jpg)
*Fixing problems: ① reason per guest · ② Auschecken for guests not checked out (problem) · ③ Einchecken for arrivals not checked in (warning).*

Never start the day close while any problem is left unsolved.

## 14. Quick reference

**Keyboard shortcuts**

| Shortcut         | Action                           |
|------------------|----------------------------------|
| Ctrl + /         | Global search                    |
| N then R         | Create reservation               |
| Enter            | Open selected reservation        |
| O then P         | Open profile                     |
| O then B         | Open bill (Abrechnung)           |
| O then R         | Open reservation (from the bill) |
| I                | Check in                         |
| K                | Make key                         |
| L                | Assign room                      |
| A                | Add accompanying guest           |
| C                | Copy reservation                 |
| R                | Registration card                |
| B                | Billing instructions             |
| Y                | Payment only (folio menu)        |
| Ctrl + Backspace | Cancel reservation               |

**German → English glossary**

| Shiji (German)                    | English                           |
|-----------------------------------|-----------------------------------|
| Empfang                           | Front desk / reception            |
| Empfangs-Dashboard                | Front desk dashboard              |
| Ankunft / Abreise                 | Arrival / departure               |
| Einchecken / Auschecken           | Check in / check out              |
| Frühes Auschecken                 | Early check-out                   |
| Zimmerzuweisung / Zimmer zuweisen | Room assignment / assign room     |
| Zimmerplaner                      | Room planner (tape chart)         |
| Zimmmerwechsel                    | Room move                         |
| Warteschlange                     | Room queue (priority cleaning)    |
| Reservierung stornieren           | Cancel reservation                |
| Tarifplan / Ratenpreis            | Rate plan / rate amount           |
| Garantietyp                       | Guarantee type                    |
| Marktsegment / Kanal / Quelle     | Market segment / channel / source |
| Begleitende Gäste                 | Accompanying guests               |
| Präferenzen                       | Preferences                       |
| Anmerkung / Aufgabe / Alarmsignal | Note / task / alert               |
| Abrechnung                        | Bill / folio                      |
| Kassenwesen                       | Cashiering                        |
| Kassierer                         | Cashier                           |
| Wird verbucht                     | Post (a charge)                   |
| Zahlung / Begleichung             | Payment / settlement              |
| Aufheben                          | Void / reverse                    |
| Übertragen                        | Transfer                          |
| Saldo                             | Balance                           |
| Schnellbuchung                    | Quick posting                     |
| Währungsumtausch                  | Currency exchange                 |
| Proforma-Rechnung                 | Proforma invoice                  |
| Abrechnungsanweisungen            | Billing instructions / routing    |
| Registrierungskarte               | Registration card                 |
| Bestätigungsschreiben             | Confirmation letter               |
| Schlüssel erstellen               | Make key                          |
| Änderungsprotokoll                | Change log                        |
| Tagesabschluss                    | Night audit / day close           |
| Bereitschaft prüfen               | Check readiness                   |
| Schulungsmodus                    | Training mode                     |

## 15. Reports (Berichte)

All reports are in **Berichte → Bericht-Dashboard**: 216 reports, sorted into folders on the left and searchable by name or code (e.g. *SYS_RES_002*). Reception needs about fifteen of them; the rest are for finance, revenue and sales.

**Run and print a report**

1. **Berichte → Bericht-Dashboard**.
2. Find the report: type its name or code in the search bar, or open a folder on the left (*Arrival Reports, In-House Reports, Departure Reports, Group Reports, Housekeeping Reports, Financial Reports, End of Day Reports, Forecasts & Statistics, Meeting & Events …*).
3. Click the **eye** (*Vorschau*) to set the parameters and see it on screen, or the **lightning bolt** (*Erzeugen*) to create the file.
4. In *Bericht erzeugen*:
   - **Dateityp:** *Pdf* to print, *Xls* or *Csv* for Excel, also *Docx, Html, Txt*
   - **Parameter:** date or date range, gross/net, filters (room type, group code, transaction group …)
   - Output: switch on **Drucken** (print), **Herunterladen** (download) and/or **E-Mail**
5. Click **Erzeugen**. The list shows who ran it last, when, and whether it worked (*Letzter Status: Erfolg*). Problems: **Berichte → Protokoll der Berichtsausführung**.
6. Reports you need every day can be bundled in **Batch-Berichte** or set to run automatically in the **Berichtsplaner** (ask your manager to set these up).

![Bericht-Dashboard: ① search by name, description or code · ② report folders · ③ lightning bolt = Erzeugen (create the file) · ④ eye = Vorschau (preview).](/api/sopimg/pms-20.jpg)
*Bericht-Dashboard: ① search by name, description or code · ② report folders · ③ lightning bolt = Erzeugen (create the file) · ④ eye = Vorschau (preview).*

![Creating a report: ① Dateityp (Pdf, Csv, Docx, Html, Txt, Xls) · ② parameters (date, filters) · ③ Erzeugen.](/api/sopimg/pms-21.jpg)
*Creating a report: ① Dateityp (Pdf, Csv, Docx, Html, Txt, Xls) · ② parameters (date, filters) · ③ Erzeugen.*

**The most important reports for reception**

| When                  | Report                                      | Code                      | Why                                                                             |
|-----------------------|---------------------------------------------|---------------------------|---------------------------------------------------------------------------------|
| Start of shift        | House Status                                | SYS_RES_050               | Occupancy, arrivals, departures, rooms to sell                                  |
| Start of shift        | Arrivals Report / Detailed                  | SYS_RES_002 / 001         | Today's arrivals with room, rate, notes                                         |
| Start of shift        | Departures Report / Detailed                | SYS_RES_022 / 021         | Today's departures                                                              |
| Start of shift        | In-House VIP Report                         | SYS_RES_013               | VIPs in the house                                                               |
| Start of shift        | Special Needs Guests / Preferences Report   | SYS_RES_003 / 006         | Baby cots, accessibility, wishes                                                |
| Morning               | Breakfast Report                            | SYS_RES_038               | Breakfast numbers for the kitchen                                               |
| Morning               | Housekeeping Room Status                    | SYS_HSK_200               | Room status for housekeeping                                                    |
| Emergency / fire list | In-House Guest Report                       | SYS_RES_012               | Everyone in the house, by room                                                  |
| Groups                | Group Rooming List                          | SYS_GRP_006               | Names and rooms of a group                                                      |
| Meetings              | Event List Report / Daily Operations Report | SYS_MEV_001 / 019         | Today's events, rooms, times                                                    |
| End of shift          | Daily Cashier Summary Report                | SYS_FIN_113               | Your takings per payment type                                                   |
| End of shift          | Cashier Audit                               | SYS_FIN_116               | Check of cashier postings                                                       |
| Night                 | Open Balance Report                         | SYS_FIN_101               | Guests with open balances                                                       |
| Night                 | No Show Reservations Report                 | SYS_RES_037               | No-shows to charge or follow up                                                 |
| Daily for management  | Manager Report Summary                      | SYS_MGR_001               | Occupancy, ADR, RevPAR, revenue for the day (with last year and 7-day forecast) |
| Monthly / city tax    | City Tax Report / Hamburg City Tax          | SYS_FIN_114 / CUS_GER_001 | City tax owed                                                                   |

**Food & beverage revenue for a month**

Use **Journal by Transaction Code per Day** (*SYS_FIN_111*):

1. Search "Journal by Transaction Code" → *Erzeugen*.
2. *From Date* = first day of the month, *To Date* = last day of the month.
3. *Transaction Group* = **FAB – Food & Beverage** (add *MAE – Meeting & Events* if conference catering should count).
4. Choose *Gross* or *Net*; switch on **Show Totals Only** for one total per code instead of every posting.
5. *Dateityp* *Xls* if you want to compare months in Excel, *Pdf* to print.

![F&B filter: ① Transaction Group field · ② tick FAB – Food & Beverage.](/api/sopimg/pms-22.jpg)
*F&B filter: ① Transaction Group field · ② tick FAB – Food & Beverage.*

Run it once per month, or once for a whole year and compare in Excel. **Summary by Transaction Code** (*SYS_FIN_112*, one date, filter *FAB*) gives a quick summary for a single date; *Include Last Year* adds the previous year for comparison. The *Manager Report Summary* also shows revenue for management, but use the journal for exact F&B figures.`,
  de: `## 1. Zweck und Orientierung in Shiji

Diese SOP zeigt den Mitarbeitenden an der Rezeption genau, wo sie in Shiji Daylight PMS für jede Aufgabe klicken müssen – von der Buchung bis zum Tagesabschluss.

**Navigation**

- **Hauptmenü:** das Symbol ☰ oben links. Die Rezeptionsarbeit liegt vor allem unter *Empfang*, *Reservierungen*, *Kassenwesen*, *Profile*, *Housekeeping* und *Tagesabschluss*.
- **Favoriten:** häufig genutzte Seiten mit *Favoriten → Verwalten* anheften, dann stehen sie oben im Menü.
- **Globale Suche (Suchen):** in der oberen Leiste oder mit **Strg + /**. Suche nach Gastname, Zimmernummer oder Bestätigungsnummer (RS-…).
- **Hotel und Geschäftsdatum:** oben rechts (z. B. *239 · 19 Aug.*). Immer prüfen, ob das richtige Hotel und das richtige Geschäftsdatum eingestellt sind.
- **Zurück-Pfeil (←)** neben dem Logo führt zur vorherigen Seite. Wer ein ungespeichertes Formular verlässt, sieht *Nicht gespeicherte Änderungen*: *Hinzufügen fortsetzen* bleibt auf der Seite, *Verlassen* verwirft die Änderungen.
- **Schulungsmodus:** Ein oranger Balken „Dies ist der Schulungsmodus…“ bedeutet, dass nichts die Live-Daten verändert. Neue Abläufe zuerst hier üben.

![Hauptmenü: ① ☰ öffnet und schließt das Menü · ② Empfang · ③ Kassenwesen · ④ Reservierungen. Weiter unten: Housekeeping, Gruppen, Berichte und Tagesabschluss.](/api/sopimg/pms-01.jpg)
*Hauptmenü: ① ☰ öffnet und schließt das Menü · ② Empfang · ③ Kassenwesen · ④ Reservierungen. Weiter unten: Housekeeping, Gruppen, Berichte und Tagesabschluss.*

**Statuscodes, die überall vorkommen**

| Code        | Shiji                         | Bedeutung                                              |
|-------------|-------------------------------|--------------------------------------------------------|
| DI          | Anreise                       | Anreise heute, noch nicht eingecheckt                  |
| IH          | In-House                      | Eingecheckt, Gast im Haus                              |
| DO          | Abreise                       | Abreise heute                                          |
| CO          | Ausgecheckt                   | Ausgecheckt                                            |
| OP          | Offen                         | Konto noch offen (Saldo oder nicht abgeschlossen)      |
| CL          | Sauber                        | Zimmer sauber                                          |
| DI (Zimmer) | Schmutzig                     | Zimmer schmutzig                                       |
| IN          | Inspiziert                    | Zimmer kontrolliert – bester Status für den Check-in   |
| PU          | Pickup                        | Zimmer braucht eine kurze Nachreinigung                |
| VA / OC     | Frei / Belegt                 | Housekeeping-Sicht: frei / belegt                      |
| OOO / OOS   | Außer Betrieb / Außer Service | Nicht verkaufbar / verkaufbar, aber mit kleinem Mangel |

## 2. Schichtbeginn

Jede Schicht beginnt mit der eigenen geöffneten Kasse und einem fünfminütigen Blick auf die Zahlen des Tages. So sind Anreisen, Abreisen und Zimmerstatus bekannt, bevor der erste Gast kommt.

1. Mit dem eigenen Benutzer anmelden. Nie unter dem Login einer Kollegin oder eines Kollegen arbeiten.
2. **Kassenwesen → Kassiererstatus-Dashboard** öffnen. Die eigene Kassierernummer suchen. Steht der Status auf *Nicht belegt*, auf **Offen** klicken. Alles, was gebucht oder kassiert wird, läuft auf diese Kasse.
3. **Empfang → Status-Dashboard des Hotels** öffnen. Notieren: verkaufte Zimmer, Belegung in %, erwartete Anreisen und Abreisen, OOO-Zimmer und die Housekeeping-Verteilung (sauber / schmutzig / inspiziert).
4. **Empfang → Empfangs-Dashboard** öffnen. Die vier Kacheln oben schalten die Liste darunter um:
   - *Ankünfte* – erwartete Anreisen heute
   - *In-House* – Gäste im Haus
   - *Abreisen* – erwartete Abreisen heute
   - *Housekeeping* – Übersicht Zimmerstatus
5. Übergabe lesen: Spalten **Anmerkungen** und **Aufgaben** prüfen, dazu die Glocke oben für Benachrichtigungen.
6. VIPs (VIP-Abzeichen) und Mitglieder (z. B. JFCLUB-Abzeichen) unter den heutigen Anreisen und deren **Präferenzen** prüfen, damit die Zimmer vorbereitet werden können.

![Schritt 2 – Kassiererstatus: ① Status jeder Kasse (Offen / Nicht belegt) · ② aktueller Saldo · ③ Schaltfläche Offen, um die eigene Kasse zu öffnen.](/api/sopimg/pms-02.jpg)
*Schritt 2 – Kassiererstatus: ① Status jeder Kasse (Offen / Nicht belegt) · ② aktueller Saldo · ③ Schaltfläche Offen, um die eigene Kasse zu öffnen.*

![Schritt 3 – Hausstatus: ① Geschäftsdatum (Pfeile wechseln den Tag) · ② Zimmerstatistik: verkauft, im Haus, erwartete Anreisen und Abreisen · ③ verkaufte Zimmer und Belegung in % · ④ Hotelnummer und aktuelles Geschäftsdatum.](/api/sopimg/pms-03.jpg)
*Schritt 3 – Hausstatus: ① Geschäftsdatum (Pfeile wechseln den Tag) · ② Zimmerstatistik: verkauft, im Haus, erwartete Anreisen und Abreisen · ③ verkaufte Zimmer und Belegung in % · ④ Hotelnummer und aktuelles Geschäftsdatum.*

![Schritt 4 – Empfangs-Dashboard: ① die vier Kacheln schalten die Liste um (Ankünfte, In-House, Abreisen, Housekeeping) · ② Suche nach Name oder Bestätigungsnummer · ③ Check-in-Pfeil · ④ ⋮-Menü mit allen Aktionen für diesen Gast.](/api/sopimg/pms-04.jpg)
*Schritt 4 – Empfangs-Dashboard: ① die vier Kacheln schalten die Liste um (Ankünfte, In-House, Abreisen, Housekeeping) · ② Suche nach Name oder Bestätigungsnummer · ③ Check-in-Pfeil · ④ ⋮-Menü mit allen Aktionen für diesen Gast.*

## 3. Verfügbarkeit prüfen und Reservierung anlegen

Immer zuerst die Verfügbarkeit prüfen und dann nach einem vorhandenen Profil suchen, bevor ein neues angelegt wird. So entstehen keine doppelten Gäste.

**Verfügbarkeit prüfen**

1. **Reservierungen → Verfügbarkeitsanfrage** oder **Zimmertyp Verfügbarkeit** öffnen.
2. Für einen schnellen Überblick zeigt der obere Bereich von **Reservierungen → Reservierungs-Dashboard** die noch verkaufbaren Zimmer und die Belegung pro Tag. *Detaillierte Statistiken* zeigt mehr.

![Reservierungs-Dashboard: ① verkaufbare Zimmer und Belegung pro Tag · ② Reservierungen suchen · ③ + Reservierung erstellen.](/api/sopimg/pms-05.jpg)
*Reservierungs-Dashboard: ① verkaufbare Zimmer und Belegung pro Tag · ② Reservierungen suchen · ③ + Reservierung erstellen.*

**Reservierung anlegen**

1. **Reservierungen → Reservierung erstellen** öffnen (Tastenkürzel: **N**, dann **R**).
2. **Zuerst suchen.** Nachnamen eingeben (dazu Vorname, E-Mail, Telefon, Mitglieds- oder Ausweisnummer, falls vorhanden). Mit *Inaktive einbeziehen* oder *Gruppengäste einbeziehen* die Suche erweitern.
3. Erscheint der Gast, das Profil auswählen. Wenn nicht („Keine Profile gefunden“), auf **Reservierung mit neuem Profil erstellen** klicken.
4. **Gast-Details:** Titel, Nachname\\*, Vorname\\*, Anrede, bevorzugte Sprache, VIP-Stufe, E-Mail, Mobilnummer, Telefon. Adresse über *Adresse hinzufügen*.
5. **Reservierung:** *Einzelreservierung* (ein Zimmer) oder *Mehrzimmer-Reservierung* (mehrere Zimmer) wählen.
6. **Details zum Aufenthalt:** Anreise\\*, Abreise\\* (Nächte werden automatisch berechnet), Erwachsene, Kinder, ETA und ETD.
7. **Zimmer Details:** Zimmertyp\\*. *Verfügbarkeit aktualisieren* lädt die Verfügbarkeit neu. Eine Zimmernummer nur eintragen, wenn der Gast ein bestimmtes Zimmer braucht; *Do Not Move* anhaken, wenn das Zimmer nicht geändert werden darf.
8. **Details zum Tarifplan:** abzurechnender Zimmertyp\\*, Tarifplan\\*. Preis unter *Ratenpreis* prüfen.
9. **Definitionen** (alle Pflicht):
   - *Garantietyp* (z. B. NON = nicht garantiert)
   - *Marktsegment*
   - *Kanal* (z. B. PMSE = manuelle Eingabe per Telefon/Mail)
   - *Quelle* (z. B. DIRECT)
   - *Aufenthaltsgrund* (optional)
10. Über das linke Menü bei Bedarf Extras ergänzen: *Purchase Elements* (Pakete/Extras), *Begleitende Gäste*, *Präferenzen*, *Mitgliedschaften*, *Gast-IDs*, *Abrechnungsanweisungen*, *Zahlungsart*, *Transport*, *Anhänge*.
11. Sonderwünsche oben rechts mit **Anmerkung hinzufügen** eintragen.
12. Unten *Prognostizierte Gesamtkosten der Reservierung* prüfen, dann **Reservierung erstellen** klicken. Der Pfeil daneben bietet auch *Itinerary erstellen* für eine Reise mit Aktivitäten.
13. Bestätigung senden: Reservierung öffnen, ⋮-Menü → **Bestätigungsschreiben**.

![Schritt 2–3 – Zuerst suchen: ① Felder für Name, E-Mail, Telefon, Mitgliedschaft und Ausweis · ② Schalter für inaktive Profile und Gruppengäste · ③ Reservierung mit neuem Profil erstellen (erst nach der Suche aktiv).](/api/sopimg/pms-06.jpg)
*Schritt 2–3 – Zuerst suchen: ① Felder für Name, E-Mail, Telefon, Mitgliedschaft und Ausweis · ② Schalter für inaktive Profile und Gruppengäste · ③ Reservierung mit neuem Profil erstellen (erst nach der Suche aktiv).*

![Schritte 4–12 – Buchungsformular: ① Gast-Details · ② Reservierung (Einzel/Mehrzimmer, Daten, Erwachsene, Kinder, Zimmer, Tarif, Definitionen) · ③ linkes Menü für Extras, Zahlung, Präferenzen … · ④ Reservierung erstellen (Pfeil: Itinerary erstellen).](/api/sopimg/pms-07.jpg)
*Schritte 4–12 – Buchungsformular: ① Gast-Details · ② Reservierung (Einzel/Mehrzimmer, Daten, Erwachsene, Kinder, Zimmer, Tarif, Definitionen) · ③ linkes Menü für Extras, Zahlung, Präferenzen … · ④ Reservierung erstellen (Pfeil: Itinerary erstellen).*

**Reservierung kopieren** (gleicher Gast, neue Daten oder ein zweites Zimmer): Reservierung ⋮ → **Reservierung kopieren** (Kürzel C).

## 4. Walk-in-Gäste

Ein Walk-in nutzt dasselbe Buchungsformular wie eine normale Reservierung, geöffnet über **Empfang → Walk In**, und wird sofort eingecheckt.

1. Prüfen, ob ein sauberes oder inspiziertes Zimmer des gewünschten Typs frei ist (**Empfang → Zimmerplaner** oder die Housekeeping-Kachel auf dem Empfangs-Dashboard).
2. **Empfang → Walk In** öffnen. Anreise ist heute.
3. Gastdaten, Aufenthalt, Zimmertyp, Tarifplan und die vier *Definitionen* wie in Abschnitt 3 ausfüllen. Die Zimmernummer gleich zuweisen.
4. Vor der Schlüsselübergabe eine Zahlungsart oder Anzahlung erfassen (*Zahlungsart* im linken Menü). Walk-ins sind meist vorausbezahlt oder per Karte garantiert.
5. **Reservierung erstellen** klicken und mit dem Check-in in Abschnitt 6 weitermachen.

## 5. Vor der Anreise: Zimmer zuweisen

Zimmer für die heutigen Anreisen früh in der Schicht zuweisen, zuerst für VIPs, Mitglieder und Gäste mit Präferenzen.

**Zimmerzuweisung**

1. **Empfang → Zimmerzuweisung** öffnen.
2. *Nicht zugewiesen* ausgewählt lassen und das Anreisedatum einstellen.
3. Gäste anhaken und **Zimmervorschläge** klicken. Mit *OOS ausschließen* und *Abreise ausschließen* Zimmer außer Service und Zimmer mit noch ausstehender Abreise ausblenden.
4. Oder für jeden Gast direkt eine Nummer in die Spalte *Zimmernr.* eintippen.
5. Auf *Zugewiesen* umschalten, um bereits zugewiesene Zimmer zu prüfen.

![Zimmerzuweisung: ① Nicht zugewiesen / Zugewiesen · ② Zimmervorschläge für die angehakten Gäste · ③ Zimmernummer pro Gast eintippen · ④ Zimmer außer Service und Zimmer mit ausstehender Abreise ausblenden.](/api/sopimg/pms-08.jpg)
*Zimmerzuweisung: ① Nicht zugewiesen / Zugewiesen · ② Zimmervorschläge für die angehakten Gäste · ③ Zimmernummer pro Gast eintippen · ④ Zimmer außer Service und Zimmer mit ausstehender Abreise ausblenden.*

**Zimmerplaner**

- **Empfang → Zimmerplaner** zeigt jedes Zimmer als Zeile und jeden Tag als Spalte, jeder Aufenthalt ist ein farbiger Balken (IH, DI, CO, OOO).
- Oben nach Name, Zimmer oder Bestätigungsnummer suchen. *Nicht zugewiesene Reservierungen* listet Buchungen ohne Zimmer.
- Für jeden Tag stehen Belegung (*Bel.*) und verfügbare Zimmer (*Verf*) da.
- Mit *+ OOO/OOS hinzufügen* ein Zimmer sperren (nur nach Absprache mit Duty Manager oder Housekeeping).

**Aus einer einzelnen Reservierung:** ⋮ → **Zimmer zuweisen** (Kürzel L) oder der Link *Zimmer zuweisen* im Zimmerbereich der Reservierung.

Regel: Gäste mit vorab zugewiesenem Zimmer und *Do Not Move* bekommen genau dieses Zimmer.

## 6. Check-in

Gäste werden über das Empfangs-Dashboard eingecheckt: Identität, Zimmer, Zahlung und Meldeschein auf der Seite *Einchecken* bestätigen, dann den Schlüssel erstellen.

1. **Empfang → Empfangs-Dashboard** mit der Kachel *Ankünfte* öffnen.
2. Gast über *Suchen* (Name oder Bestätigungsnummer), *Zimmernr.* oder *Mitgliedschaftsnummer* finden.
3. Auf den Check-in-Pfeil (→\\]) in der Zeile des Gastes klicken oder ⋮ → **Einchecken** (Kürzel I). In einer geöffneten Reservierung oben auf **Einchecken** klicken.
4. Die Seite *Einchecken* von oben nach unten abarbeiten:
   - **Gastkarte (links):** Name, Kontaktdaten und Adresse prüfen und mit dem Stift korrigieren. VIP- und Mitgliedschafts-Abzeichen prüfen.
   - **Gast-ID:** öffnen und Ausweis oder Reisepass des Gastes erfassen (*Dokumente*).
   - **Zimmer:** Zimmer und Status bestätigen. Nur in ein *Sauber* oder *Inspiziert* Zimmer einchecken. Ist das Zimmer nicht fertig, **Zur Warteschlange hinzufügen** klicken, damit Housekeeping es vorzieht, oder mit **Neu zuweisen** ein anderes Zimmer wählen. Warnungen wie *Fehlende Attribute* lesen (dem Zimmer fehlen gewünschte Präferenzen).
   - **Zahlungsmethode hinzufügen:** Zahlungsart erfassen (Karte, bar, Firmenrechnung).
   - **Abrechnungsanweisung hinzufügen:** wenn Kosten aufgeteilt werden (z. B. Zimmer an die Firma, Extras an den Gast).
   - **Registrierungskarte hinzufügen:** Meldeschein zum Unterschreiben erstellen.
   - **Begleitenden Gast hinzufügen / Kaufelement hinzufügen:** Mitreisende oder Extras ergänzen.
   - **Alarmsignal / Aufgabe / Anmerkung hinzufügen:** z. B. Weckruf, Wunsch nach Late Check-out.
5. Tarif, *Saldo* und *Gesamtpreis* links prüfen und mit dem Gast bestätigen.
6. Unten rechts **Einchecken** klicken. *Abbrechen* verlässt die Seite ohne Check-in.
7. Zimmerschlüssel erstellen: Reservierung ⋮ → **Schlüssel erstellen** (Kürzel K).
8. Dem Gast Schlüssel, Frühstückszeiten, WLAN-Daten und Check-out-Zeit geben.

![Seite Einchecken: ① zugewiesenes Zimmer mit Status (Sauber, HK Frei), Warnungen, Zur Warteschlange hinzufügen und Neu zuweisen · ② Zahlungsmethode hinzufügen · ③ Abrechnungsanweisung hinzufügen · ④ Registrierungskarte hinzufügen · ⑤ Alarmsignal, Aufgabe, Anmerkung · ⑥ Einchecken zum Abschließen.](/api/sopimg/pms-09.jpg)
*Seite Einchecken: ① zugewiesenes Zimmer mit Status (Sauber, HK Frei), Warnungen, Zur Warteschlange hinzufügen und Neu zuweisen · ② Zahlungsmethode hinzufügen · ③ Abrechnungsanweisung hinzufügen · ④ Registrierungskarte hinzufügen · ⑤ Alarmsignal, Aufgabe, Anmerkung · ⑥ Einchecken zum Abschließen.*

**Gast ist da, aber das Zimmer ist nicht fertig:** Reservierung zur Warteschlange hinzufügen, Gepäck einlagern, Mobilnummer notieren und **Empfang → Dashboard der Zimmer in der Warteschlange** prüfen, bis das Zimmer sauber ist.

**Check-in rückgängig machen (Check-In der Reservierung rückgängig machen)**

Für Fälle, in denen ein Gast versehentlich eingecheckt wurde (falscher Gast, falsche Reservierung, falscher Tag) oder ein Gast eingecheckt hat und sofort wieder geht, ohne das Zimmer zu nutzen. Sofort erledigen, am selben Geschäftsdatum, vor dem Tagesabschluss.

1. **Zuerst die Rechnung prüfen.** Rechnung öffnen (O, dann B). Ist etwas gebucht oder bezahlt, mit *Aufheben* stornieren oder mit *Übertragen* verschieben und Zahlungen erstatten oder übertragen, bis der Saldo 0,00 ist. Lässt Shiji das Rückgängigmachen nicht zu, liegt es meist an einer Buchung oder Zahlung.
2. **Liste öffnen:** **Empfang → Empfangs-Dashboard**, Kachel *In-House* (oder **Reservierungen → Reservierungs-Dashboard**), und den Gast suchen.
3. In der Zeile des Gastes **⋮ → Check-In der Reservierung rückgängig machen** klicken. Falls Shiji nachfragt, bestätigen.
4. **Ergebnis prüfen:** Der Status springt von *IH* (In-House) zurück auf *DI* (Anreise). Das Zimmer bleibt zugewiesen, wenn es nicht geändert wird.
5. **Schlüssel:** Schlüsselkarten einsammeln. Checkt der Gast später wieder ein, einen **neuen** Schlüssel erstellen (*Neuen Schlüssel erstellen*), kein Duplikat.
6. **Housekeeping:** Wenn der Gast im Zimmer war, Housekeeping informieren, damit das Zimmer kontrolliert und der Status richtig gesetzt wird.
7. **Dokumentieren:** eine *RESN*-Anmerkung anlegen („Check-in rückgängig gemacht um 14:20 – falsche Reservierung“, eigener Name) und den Duty Manager informieren.

Hat der Gast schon eine Nacht verbracht (der Tagesabschluss ist gelaufen), den Check-in **nicht** rückgängig machen: stattdessen als vorzeitige Abreise oder Zimmerwechsel behandeln und den Duty Manager fragen.

## 7. Während des Aufenthalts

Die meisten Änderungen während des Aufenthalts beginnen in der Zeile des Gastes auf dem Dashboard (⋮-Menü) oder im ⋮-Menü oben in der geöffneten Reservierung.

| Aufgabe                                   | Wo klicken                                                                                                                          |
|-------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------|
| Reservierung öffnen / bearbeiten          | Zeile ⋮ → *Reservierung anzeigen/bearbeiten* (Enter)                                                                                |
| Gastprofil öffnen / bearbeiten            | ⋮ → *Profil anzeigen/bearbeiten* (O, dann P)                                                                                        |
| Aufenthalt verlängern oder verkürzen      | Reservierung öffnen → *Abreise* in *Details zum Aufenthalt* ändern → speichern. Vorher Verfügbarkeit und neuen Gesamtpreis prüfen.  |
| Personenzahl ändern                       | Reservierung → *Erwachsene* / *Kinder*; Namen über *Begleitenden Gast hinzufügen* (A)                                               |
| Zimmerwechsel                             | In-House-Zeile ⋮ → **Zimmmerwechsel**. Danach neuen Schlüssel erstellen und Housekeeping sagen, dass das alte Zimmer schmutzig ist. |
| Neuer oder zusätzlicher Schlüssel         | ⋮ → *Schlüssel erstellen* (K)                                                                                                       |
| Anmerkung, Aufgabe oder Alarmsignal       | Symbole oben in der Reservierung (Notiz, Klemmbrett, Warndreieck) oder *+ Aufgabe hinzufügen* auf dem Dashboard                     |
| Meldeschein drucken                       | ⋮ → *Registrierungskarte* (R)                                                                                                       |
| Rechnung anzeigen                         | ⋮ → *Abrechnung anzeigen* (O, dann B)                                                                                               |
| Proforma-Rechnung (vor dem Check-out)     | ⋮ → *Proforma-Rechnung erzeugen*                                                                                                    |
| Sehen, wer was geändert hat               | ⋮ → *Änderungsprotokoll anzeigen*                                                                                                   |
| Mit Gruppe verknüpfen / Verknüpfung lösen | ⋮ → *Reservierung mit Gruppe verknüpfen* / *Verknüpfung … aufheben*                                                                 |
| Aktivität oder Reiseplan hinzufügen       | ⋮ → *Aktivität hinzufügen und Reiseplan erstellen*                                                                                  |
| Buchungen auf das Zimmer sperren          | Schalter **No Post** (oben in Reservierung oder Rechnung)                                                                           |
| Tarif nach Änderungen neu berechnen       | ⋮ → *Tarifpreise aktualisieren*                                                                                                     |

![① Das ⋮-Menü in einer Gastzeile: Reservierung oder Profil öffnen, Zimmer zuweisen, Schlüssel erstellen, einchecken, stornieren, kopieren, zur Warteschlange hinzufügen, Rechnung anzeigen. Das Tastenkürzel steht rechts neben jedem Eintrag.](/api/sopimg/pms-10.jpg)
*① Das ⋮-Menü in einer Gastzeile: Reservierung oder Profil öffnen, Zimmer zuweisen, Schlüssel erstellen, einchecken, stornieren, kopieren, zur Warteschlange hinzufügen, Rechnung anzeigen. Das Tastenkürzel steht rechts neben jedem Eintrag.*

Jeden Gastwunsch und jede Beschwerde als *Anmerkung* oder *Aufgabe* erfassen, damit die nächste Schicht sie sieht.

## 8. Abrechnung

Alle Buchungen und Zahlungen laufen über die Rechnung des Gastes (*Abrechnung*). Vor jeder Buchung ist die Kassierer-Anmeldung nötig.

**Rechnung öffnen**

- **Kassenwesen → Kassenwesen-Dashboard**: nach Zimmer, Gast, Konto oder Rechnung suchen. Zeile ⋮ → *Abrechnung anzeigen* (Enter). Der Filter *Status* zeigt IH (im Haus), DO (Abreise heute) und OP (offene Konten).
- Oder aus der Reservierung: ⋮ → *Abrechnung anzeigen* (O, dann B) oder das Kassensymbol in der Dashboard-Zeile.

![Kassenwesen-Dashboard: ① Suche nach Zimmer, Name, Konto oder Rechnung · ② Statusfilter (IH, DO, OP) · ③ Konto erstellen · ④ Aktionen (z. B. Null-Saldo auschecken).](/api/sopimg/pms-11.jpg)
*Kassenwesen-Dashboard: ① Suche nach Zimmer, Name, Konto oder Rechnung · ② Statusfilter (IH, DO, OP) · ③ Konto erstellen · ④ Aktionen (z. B. Null-Saldo auschecken).*

**Kassierer-Anmeldung (Kassierer-Authentifizierung)**

Beim ersten Buchen oder Kassieren fragt Shiji nach *Kassierernummer*, *Kassierergeheimnis* (persönliche PIN) und *Arbeitsstation*. Die PIN niemals weitergeben.

![Kassierer-Anmeldung: ① Kassierernummer und Kassierergeheimnis (PIN) · ② Arbeitsstation · ③ Bestätigen.](/api/sopimg/pms-12.jpg)
*Kassierer-Anmeldung: ① Kassierernummer und Kassierergeheimnis (PIN) · ② Arbeitsstation · ③ Bestätigen.*

**Die Rechnung lesen**

- Der Kopf zeigt Zimmer, Status, Bestätigungsnummer, Daten, verknüpfte Profile (Gast und Firma), Tarifplan und Gesamtpreis des Aufenthalts.
- **Folio-Fenster** sind die nummerierten Reiter (1, 2, 3 …). Damit werden Kosten getrennt, z. B. Fenster 1 = Extras des Gastes, Fenster 2 = Firma. *+* fügt ein Fenster hinzu.
- Die gelbe Meldung „Für dieses Konto sind Gebühren ausstehend“ bedeutet: Zimmerkosten sind noch offen und werden beim Check-out oder Tagesabschluss automatisch gebucht.
- *Gesamtsaldo mit Steuern* (unten) ist der Saldo inklusive Steuer.

![Die Rechnung: ① Folio-Reiter (+ fügt ein Fenster hinzu) · ② Wird verbucht (buchen) und Begleichung/Zahlung · ③ Zahlungsart dieses Fensters · ④ Rechnungslayout und Drucker-Symbol · ⑤ Saldo inkl. Steuer · ⑥ Check-out-Schaltfläche (hier Frühes Auschecken, weil der Gast vor dem gebuchten Datum abreist).](/api/sopimg/pms-13.jpg)
*Die Rechnung: ① Folio-Reiter (+ fügt ein Fenster hinzu) · ② Wird verbucht (buchen) und Begleichung/Zahlung · ③ Zahlungsart dieses Fensters · ④ Rechnungslayout und Drucker-Symbol · ⑤ Saldo inkl. Steuer · ⑥ Check-out-Schaltfläche (hier Frühes Auschecken, weil der Gast vor dem gebuchten Datum abreist).*

**Eine Leistung buchen**

1. **Wird verbucht** klicken.
2. Artikel nach Code oder Bezeichnung suchen, Menge und Preis eingeben, bestätigen.
3. Für mehrere Artikel ohne geöffnete Rechnung **Kassenwesen → Schnellbuchung** nutzen.

**Zahlung annehmen**

1. **Zahlung** klicken – bei offenem Saldo heißt die Schaltfläche **Begleichung**.
2. Zahlungsart wählen, Betrag eingeben, bestätigen.
3. *Nur Zahlung* (Y) im ⋮-Menü des Folios bucht nur eine Zahlung.
4. Fremdwährung bar: **Kassenwesen → Währungsumtausch**.

**Buchung korrigieren**

1. Buchungszeile(n) anhaken.
2. **Aufheben** = gewählte Buchung stornieren. **Übertragen** = auf ein anderes Folio-Fenster oder einen anderen Gast / ein anderes Zimmer verschieben.
3. Korrekturen nach Tagesabschluss nur mit dem Duty Manager.

![Buchung korrigieren: ① Zeile anhaken · ② Aufheben oder Übertragen erscheinen anstelle der Buchungs-/Zahlungsschaltflächen.](/api/sopimg/pms-14.jpg)
*Buchung korrigieren: ① Zeile anhaken · ② Aufheben oder Übertragen erscheinen anstelle der Buchungs-/Zahlungsschaltflächen.*

**Rechnungen**

- Rechnungslayout im Auswahlfeld wählen (z. B. *Standard Invoice*) und mit dem Drucker-Symbol drucken.
- ⋮-Menü des Folios: *Folio-Einrichtung bearbeiten*, *Folio-Profil anzeigen/bearbeiten* (Rechnungsempfänger ändern), *Änderungsprotokoll*.
- ⋮-Menü der Rechnung (oben rechts): *Proforma-Rechnung erzeugen*, *Abrechnungsanweisungen* (B), *Tagesgebühren verbuchen* (heutige Zimmerkosten sofort buchen, z. B. bei vorzeitiger Abreise), *Online-Zahlung erstatten*.
- Konten ohne Zimmer (z. B. Firma oder externer Gast): **Kassenwesen → Konto erstellen**.

## 9. Check-out

Ein Gast kann nur ausgecheckt werden, wenn der Saldo 0,00 EUR beträgt – außer ein Manager genehmigt den Check-out mit offenem Konto.

**Normaler Check-out**

1. **Empfang → Empfangs-Dashboard** öffnen und die Kachel *Abreisen* wählen.
2. Auf das Kassensymbol in der Zeile des Gastes klicken (oder ⋮ → *Abrechnung anzeigen*).
3. Nach späten Leistungen fragen (Minibar, Bar, Parken) und mit **Wird verbucht** buchen.
4. Jedes Folio-Fenster mit dem Gast durchgehen und die Zimmerkosten jeder Nacht prüfen.
5. Mit **Zahlung / Begleichung** kassieren, bis *Gesamtsaldo mit Steuern* 0,00 EUR zeigt.
6. Rechnung drucken oder mailen (Drucker-Symbol; Layout im Rechnungs-Auswahlfeld).
7. **Auschecken** klicken. Schlüsselkarte einsammeln.

![Abreisen: ① Kachel Abreisen · ② Kassensymbol öffnet die Rechnung · ③ ⋮ für weitere Aktionen.](/api/sopimg/pms-15.jpg)
*Abreisen: ① Kachel Abreisen · ② Kassensymbol öffnet die Rechnung · ③ ⋮ für weitere Aktionen.*

![Check-out: ① Folio-Fenster – jedes prüfen · ② buchen oder kassieren, falls das Fenster leer ist · ③ Auschecken; der Pfeil daneben bietet Mit offenem Konto auschecken.](/api/sopimg/pms-16.jpg)
*Check-out: ① Folio-Fenster – jedes prüfen · ② buchen oder kassieren, falls das Fenster leer ist · ③ Auschecken; der Pfeil daneben bietet Mit offenem Konto auschecken.*

**Weitere Check-out-Möglichkeiten**

- **Frühes Auschecken:** erscheint statt *Auschecken*, wenn der Gast vor dem gebuchten Abreisedatum geht. Restliche Zimmerkosten nach der Stornorichtlinie des Tarifs abrechnen (bei Bedarf *Tagesgebühren verbuchen* für die heutigen Zimmerkosten).
- **Mit offenem Konto auschecken:** über den Pfeil neben *Auschecken*. Nur mit Genehmigung eines Managers, z. B. Firmenrechnung über die *Debitorenverwaltung*. Das Konto bleibt *OP* (offen).
- **Null-Saldo auschecken** (Sammel-Check-out bei Saldo 0): **Kassenwesen-Dashboard → Aktionen**. Checkt alle gewählten Abreisen aus, deren Saldo bereits 0 ist.

Nach dem Check-out steht das Zimmer für Housekeeping auf *Schmutzig*.

## 10. Stornierungen und No-Shows

Nur auf Wunsch des Gastes oder Buchenden stornieren und immer notieren, wer wann storniert hat.

**Reservierung stornieren**

1. Reservierung suchen (**Reservierungen → Reservierungs-Dashboard** oder globale Suche).
2. ⋮ → **Reservierung stornieren** (Kürzel Strg + Rücktaste).
3. Alles ausfüllen, was der Stornodialog verlangt (z. B. Grund), und eine Anmerkung anlegen, wer storniert hat.
4. Die Richtlinie des Tarifs prüfen (Feld *Richtlinie* / Bereich *Richtlinien* der Reservierung) und Stornogebühren buchen, falls sie anfallen.
5. Stornobestätigung an den Gast senden und die Stornonummer in einer Anmerkung festhalten.

**No-Shows**

- Gäste, die beim Tagesabschluss noch auf *DI* stehen, erscheinen als Warnung („Gast nicht eingecheckt“). Wenn möglich vor dem Abschluss anrufen oder mailen.
- Die Hausregel für No-Show-Gebühren (garantierte Buchungen) befolgen und eine Anmerkung an der Reservierung hinterlassen.
- Ein No-Show, der später doch kommt, kann wiederhergestellt werden; das Status-Dashboard zählt diese als *Wiederhergestellte nicht erschienene Reservierung*.

## 11. Gastprofile und Datenschutz

Ein Gast = ein Profil: vor dem Anlegen suchen und Profile genau pflegen, denn sie speisen Historie, Mitgliedschaften und Rechnungen.

- **Profil finden:** **Profile → Profil-Dashboard** oder globale Suche (Strg + /).
- **Neue Profile:** *Individuelles Profil erstellen* (Person), *Unternehmensprofil erstellen* (Firma), *Reisebüro-Profil erstellen*.
- **Dubletten:** dem Duty Manager melden; sie werden unter **Profile → Profil Duplikate** zusammengeführt.
- **An die richtige Reservierung hängen:** Reservierung ⋮ → *Profil ändern* tauscht das Profil; *Verknüpfungen und Kontaktprofile* verknüpft eine Firma oder ein Reisebüro.
- **Aktuell halten:** Adresse, E-Mail, Telefon, Sprache, *Mitgliedschaften*, Ausweisdokumente (*Gast-IDs*), *Präferenzen*.
- **Datenschutz (DSGVO):** Anfragen auf Auskunft, Export oder Löschung laufen über **Profile → Profilaktivität und Datenschutz** und werden vom Duty Manager bearbeitet. Gastdaten nie laut am Empfang vorlesen oder telefonisch herausgeben.

## 12. Zusammenarbeit mit Housekeeping

Die Rezeption liest den Zimmerstatus in Shiji und gibt Housekeeping die Prioritäten durch; Housekeeping aktualisiert den Status, sobald Zimmer gereinigt sind.

- **Housekeeping → Housekeeping-Dashboard** listet alle Zimmer mit *Zimmerstatus* (CL / DI / PU / IN), *HK-Status* (OC / VA), Servicestatus, wer im Zimmer ist, VIP, Präferenzen, Reservierungsstatus und nächster Nutzung.
- Den Zimmerstatus nur ändern, wenn Housekeeping ihn bestätigt: Status-Auswahl in der Zeile nutzen oder Zimmer anhaken und **Zimmerstatus ändern** klicken.
- **Priorisierte Zimmer:** frühe Anreisen zur Warteschlange hinzufügen (*Zur Warteschlange hinzufügen*). Das Banner „Zimmer in der Warteschlange“ führt zum Warteschlangen-Dashboard.
- **Defekte Zimmer:** **Housekeeping → OOO/OOS Dashboard** oder *+ OOO/OOS hinzufügen* im Zimmerplaner. OOO = nicht verkaufbar; OOS = verkaufbar, aber mit kleinem Mangel.
- **Zimmerhistorie:** **Housekeeping → Zimmerverlauf** zeigt, wer im Zimmer war und was dort gemacht wurde.
- **Zimmerlisten drucken:** **Drucken** auf dem Housekeeping-Dashboard.

![Housekeeping-Dashboard: ① Zimmer in der Warteschlange (Link zum Warteschlangen-Dashboard) · ② Zimmerstatus (CL/DI/PU/IN) und HK-Status (OC/VA) je Zimmer · ③ Zimmerstatus ändern für mehrere Zimmer.](/api/sopimg/pms-17.jpg)
*Housekeeping-Dashboard: ① Zimmer in der Warteschlange (Link zum Warteschlangen-Dashboard) · ② Zimmerstatus (CL/DI/PU/IN) und HK-Status (OC/VA) je Zimmer · ③ Zimmerstatus ändern für mehrere Zimmer.*

## 13. Schichtende und Tagesabschluss

Jede Schicht endet mit dem Schließen der eigenen Kasse. Die Nachtschicht behebt danach jedes Problem, das die Prüfung findet, bevor sie den *Tagesabschluss* startet.

**Am Ende jeder Schicht**

1. Bargeld zählen und mit dem Kassensaldo in **Kassenwesen → Kassiererstatus-Dashboard** (Spalte *Saldo*) vergleichen.
2. Bei der eigenen Kasse **Schließen** klicken, dann Bargeld und Kassenbericht nach Hausregel übergeben.
3. Offene Aufgaben, Anmerkungen und VIP-Anreisen an die nächste Schicht übergeben.

**Tagesabschluss (Night Audit)**

1. **Tagesabschluss → Tagesabschluss-Dashboard** öffnen. *Gewünschter Schließungstag* prüfen.
2. **Bereitschaft prüfen** klicken. Shiji prüft vier Bereiche: *Reservierungen*, *Reservierungen der Aktivität*, *Housekeeping*, *Kassenwesen*.
3. Jeden Bereich mit rotem ⊗ öffnen. **Probleme** blockieren den Abschluss; **Warnungen** müssen gelesen werden, blockieren aber nicht. Typische Meldungen:
   - „Gast nicht ausgecheckt“ (Problem): ein Abreisegast ist noch im Haus. Auschecken oder Aufenthalt verlängern – in der Zeile gibt es eine Schaltfläche *Auschecken*.
   - „Gast nicht eingecheckt“ (Warnung): eine Anreise ist nicht eingecheckt. Einchecken, stornieren oder nach Hausregel als No-Show behandeln.
   - „Cashier is open with payments“ (Problem): Eine Kasse mit Zahlungen muss von Hand geschlossen werden – die Inhaberin bzw. der Inhaber zählt und schließt sie (*Schließen*).
   - „Cashier is open, but no payments“ (Warnung): wird automatisch geschlossen.
4. **Erneut prüfen** klicken, bis keine Probleme mehr angezeigt werden.
5. **Tagesabschluss starten** klicken. Das Geschäftsdatum springt weiter und die Zimmerkosten werden gebucht.
6. Danach **Tagesabschluss → Tagesabschlussprotokolle** und **Berichte → Bericht-Dashboard** / *Batch-Berichte* für die Morgenberichte prüfen.

![Tagesabschluss: ① Gesamtstatus (Probleme, Warnungen, Kann nicht gestartet werden) · ② Reservierungen mit Problemen · ③ Kassenwesen mit Problemen · ④ Erneut prüfen · ⑤ Tagesabschluss starten (grau, solange Probleme offen sind).](/api/sopimg/pms-18.jpg)
*Tagesabschluss: ① Gesamtstatus (Probleme, Warnungen, Kann nicht gestartet werden) · ② Reservierungen mit Problemen · ③ Kassenwesen mit Problemen · ④ Erneut prüfen · ⑤ Tagesabschluss starten (grau, solange Probleme offen sind).*

![Probleme beheben: ① Grund pro Gast · ② Auschecken für nicht ausgecheckte Gäste (Problem) · ③ Einchecken für nicht eingecheckte Anreisen (Warnung).](/api/sopimg/pms-19.jpg)
*Probleme beheben: ① Grund pro Gast · ② Auschecken für nicht ausgecheckte Gäste (Problem) · ③ Einchecken für nicht eingecheckte Anreisen (Warnung).*

Den Tagesabschluss nie starten, solange ein Problem ungelöst ist.

## 14. Kurzübersicht

**Tastenkürzel**

| Kürzel           | Aktion                                 |
|------------------|----------------------------------------|
| Strg + /         | Globale Suche                          |
| N, dann R        | Reservierung erstellen                 |
| Enter            | Ausgewählte Reservierung öffnen        |
| O, dann P        | Profil öffnen                          |
| O, dann B        | Rechnung (Abrechnung) öffnen           |
| O, dann R        | Reservierung öffnen (aus der Rechnung) |
| I                | Einchecken                             |
| K                | Schlüssel erstellen                    |
| L                | Zimmer zuweisen                        |
| A                | Begleitenden Gast hinzufügen           |
| C                | Reservierung kopieren                  |
| R                | Registrierungskarte                    |
| B                | Abrechnungsanweisungen                 |
| Y                | Nur Zahlung (Folio-Menü)               |
| Strg + Rücktaste | Reservierung stornieren                |

**Glossar Shiji (Deutsch) → Englisch**

Für Kolleginnen und Kollegen, die Shiji auf Englisch kennen.

| Shiji (Deutsch)                   | Englisch                          |
|-----------------------------------|-----------------------------------|
| Empfang                           | Front desk / reception            |
| Empfangs-Dashboard                | Front desk dashboard              |
| Ankunft / Abreise                 | Arrival / departure               |
| Einchecken / Auschecken           | Check in / check out              |
| Frühes Auschecken                 | Early check-out                   |
| Zimmerzuweisung / Zimmer zuweisen | Room assignment / assign room     |
| Zimmerplaner                      | Room planner (tape chart)         |
| Zimmmerwechsel                    | Room move                         |
| Warteschlange                     | Room queue                        |
| Reservierung stornieren           | Cancel reservation                |
| Tarifplan / Ratenpreis            | Rate plan / rate amount           |
| Garantietyp                       | Guarantee type                    |
| Marktsegment / Kanal / Quelle     | Market segment / channel / source |
| Begleitende Gäste                 | Accompanying guests               |
| Präferenzen                       | Preferences                       |
| Anmerkung / Aufgabe / Alarmsignal | Note / task / alert               |
| Abrechnung                        | Bill / folio                      |
| Kassenwesen                       | Cashiering                        |
| Kassierer                         | Cashier                           |
| Wird verbucht                     | Post (a charge)                   |
| Zahlung / Begleichung             | Payment / settlement              |
| Aufheben                          | Void                              |
| Übertragen                        | Transfer                          |
| Saldo                             | Balance                           |
| Schnellbuchung                    | Quick posting                     |
| Währungsumtausch                  | Currency exchange                 |
| Proforma-Rechnung                 | Proforma invoice                  |
| Abrechnungsanweisungen            | Billing instructions / routing    |
| Registrierungskarte               | Registration card                 |
| Bestätigungsschreiben             | Confirmation letter               |
| Schlüssel erstellen               | Make key                          |
| Änderungsprotokoll                | Change log                        |
| Tagesabschluss                    | Night audit                       |
| Bereitschaft prüfen               | Check readiness                   |
| Schulungsmodus                    | Training mode                     |

## 15. Berichte

Alle Berichte liegen unter **Berichte → Bericht-Dashboard**: 216 Berichte, links in Ordnern sortiert und nach Name oder Code durchsuchbar (z. B. *SYS_RES_002*). Die Rezeption braucht etwa fünfzehn davon; der Rest ist für Finanzen, Revenue und Vertrieb.

**Bericht erzeugen und drucken**

1. **Berichte → Bericht-Dashboard**.
2. Bericht finden: Name oder Code in die Suche eingeben oder links einen Ordner öffnen (*Arrival Reports, In-House Reports, Departure Reports, Group Reports, Housekeeping Reports, Financial Reports, End of Day Reports, Forecasts & Statistics, Meeting & Events …*).
3. Auf das **Auge** (*Vorschau*) klicken, um Parameter zu setzen und den Bericht am Bildschirm zu sehen, oder auf den **Blitz** (*Erzeugen*), um die Datei zu erstellen.
4. In *Bericht erzeugen*:
   - **Dateityp:** *Pdf* zum Drucken, *Xls* oder *Csv* für Excel, außerdem *Docx, Html, Txt*
   - **Parameter:** Datum oder Zeitraum, brutto/netto, Filter (Zimmertyp, Gruppencode, Transaktionsgruppe …)
   - Ausgabe: **Drucken**, **Herunterladen** und/oder **E-Mail** einschalten
5. **Erzeugen** klicken. Die Liste zeigt, wer den Bericht zuletzt wann erzeugt hat und ob es geklappt hat (*Letzter Status: Erfolg*). Bei Problemen: **Berichte → Protokoll der Berichtsausführung**.
6. Täglich benötigte Berichte lassen sich in **Batch-Berichte** bündeln oder im **Berichtsplaner** automatisch erzeugen (vom Manager einrichten lassen).

![Bericht-Dashboard: ① Suche nach Name, Beschreibung oder Code · ② Berichtsordner · ③ Blitz = Erzeugen (Datei erstellen) · ④ Auge = Vorschau.](/api/sopimg/pms-20.jpg)
*Bericht-Dashboard: ① Suche nach Name, Beschreibung oder Code · ② Berichtsordner · ③ Blitz = Erzeugen (Datei erstellen) · ④ Auge = Vorschau.*

![Bericht erzeugen: ① Dateityp (Pdf, Csv, Docx, Html, Txt, Xls) · ② Parameter (Datum, Filter) · ③ Erzeugen.](/api/sopimg/pms-21.jpg)
*Bericht erzeugen: ① Dateityp (Pdf, Csv, Docx, Html, Txt, Xls) · ② Parameter (Datum, Filter) · ③ Erzeugen.*

**Die wichtigsten Berichte für die Rezeption**

| Wann                    | Bericht                                     | Code                      | Wozu                                                                      |
|-------------------------|---------------------------------------------|---------------------------|---------------------------------------------------------------------------|
| Schichtbeginn           | House Status                                | SYS_RES_050               | Belegung, Anreisen, Abreisen, verkaufbare Zimmer                          |
| Schichtbeginn           | Arrivals Report / Detailed                  | SYS_RES_002 / 001         | Heutige Anreisen mit Zimmer, Tarif, Anmerkungen                           |
| Schichtbeginn           | Departures Report / Detailed                | SYS_RES_022 / 021         | Heutige Abreisen                                                          |
| Schichtbeginn           | In-House VIP Report                         | SYS_RES_013               | VIPs im Haus                                                              |
| Schichtbeginn           | Special Needs Guests / Preferences Report   | SYS_RES_003 / 006         | Babybetten, Barrierefreiheit, Wünsche                                     |
| Morgens                 | Breakfast Report                            | SYS_RES_038               | Frühstückszahlen für die Küche                                            |
| Morgens                 | Housekeeping Room Status                    | SYS_HSK_200               | Zimmerstatus für Housekeeping                                             |
| Notfall- / Brandliste   | In-House Guest Report                       | SYS_RES_012               | Alle Personen im Haus, nach Zimmer                                        |
| Gruppen                 | Group Rooming List                          | SYS_GRP_006               | Namen und Zimmer einer Gruppe                                             |
| Tagungen                | Event List Report / Daily Operations Report | SYS_MEV_001 / 019         | Heutige Veranstaltungen, Räume, Zeiten                                    |
| Schichtende             | Daily Cashier Summary Report                | SYS_FIN_113               | Eigene Einnahmen je Zahlungsart                                           |
| Schichtende             | Cashier Audit                               | SYS_FIN_116               | Kontrolle der Kassenbuchungen                                             |
| Nacht                   | Open Balance Report                         | SYS_FIN_101               | Gäste mit offenem Saldo                                                   |
| Nacht                   | No Show Reservations Report                 | SYS_RES_037               | No-Shows zum Belasten oder Nachfassen                                     |
| Täglich für die Leitung | Manager Report Summary                      | SYS_MGR_001               | Belegung, ADR, RevPAR, Umsatz des Tages (mit Vorjahr und 7-Tage-Prognose) |
| Monatlich / Kulturtaxe  | City Tax Report / Hamburg City Tax          | SYS_FIN_114 / CUS_GER_001 | Fällige Kulturtaxe                                                        |

**F&B-Umsatz für einen Monat**

Dazu **Journal by Transaction Code per Day** (*SYS_FIN_111*) nutzen:

1. Nach „Journal by Transaction Code“ suchen → *Erzeugen*.
2. *From Date* = erster Tag des Monats, *To Date* = letzter Tag des Monats.
3. *Transaction Group* = **FAB – Food & Beverage** (zusätzlich *MAE – Meeting & Events*, wenn Tagungsverpflegung mitzählen soll).
4. *Gross* oder *Net* wählen; **Show Totals Only** einschalten, um eine Summe pro Code statt jeder einzelnen Buchung zu erhalten.
5. *Dateityp* *Xls*, um Monate in Excel zu vergleichen, *Pdf* zum Drucken.

![F&B-Filter: ① Feld Transaction Group · ② FAB – Food & Beverage anhaken.](/api/sopimg/pms-22.jpg)
*F&B-Filter: ① Feld Transaction Group · ② FAB – Food & Beverage anhaken.*

Einmal pro Monat erzeugen oder einmal für das ganze Jahr und in Excel vergleichen. **Summary by Transaction Code** (*SYS_FIN_112*, ein Datum, Filter *FAB*) liefert eine schnelle Übersicht für einen einzelnen Tag; *Include Last Year* ergänzt das Vorjahr zum Vergleich. Der *Manager Report Summary* zeigt den Umsatz ebenfalls für die Leitung, für genaue F&B-Zahlen aber das Journal nutzen.`,
};
