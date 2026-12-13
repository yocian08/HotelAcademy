// The reception SOPs for Shiji Daylight PMS (Dec 2026): the main SOP (start of shift to night audit, reports)
// and the check-in SOP (billing, keys, VIP, notes, room plan, availability, children and extras).
// The groups / M&E SOP is in jufa-shiji-groups.js. Menu names are the German
// interface names; the English text follows the SOP documents, the German text is a translation of them.
// These pages are the reference: the older Shiji pages, the course and the checklists follow them.
const T = (de, en) => ({ de, en });

/* ====================================================================== */
const MAIN_EN = `# Reception SOP – Shiji Daylight PMS

This SOP tells reception staff exactly where to click in Shiji Daylight PMS for every front-desk task, from booking to night audit. Menu names are written as they appear in the German interface, with the English meaning in brackets.

> The details of billing at check-in, keys, VIP, notes, the room plan and availability are in the second SOP: *Reception SOP – Check-in billing, keys, VIP, notes, room plan and availability*.

## 1. Purpose and how to find your way in Shiji

**Getting around**
- **Main menu (Hauptmenü):** the ☰ icon top left. Reception work lives mainly under *Empfang*, *Reservierungen*, *Kassenwesen*, *Profile*, *Housekeeping* and *Tagesabschluss*.
- **Favourites:** pin your most used pages with *Favoriten → Verwalten* so they show at the top of the menu.
- **Global search (Suchen):** top bar, or press **Ctrl + /**. Search by guest name, room number or confirmation number (RS-…).
- **Hotel and business date:** shown top right (e.g. *239 · 19 Aug.*). Always check you are in the right hotel and on the right business date.
- **Back arrow (←)** next to the logo returns to the previous screen. Leaving a form you have not saved shows *Nicht gespeicherte Änderungen*: choose *Hinzufügen fortsetzen* to stay or *Verlassen* to discard.
- **Training mode (Schulungsmodus):** an orange bar reading "Dies ist der Schulungsmodus…" means nothing you do affects live data. Practise new procedures here first.

**Status codes you will see everywhere**

| Code | German | Meaning |
|---|---|---|
| DI | Anreise | Due in – arriving today, not yet checked in |
| IH | In-House | Checked in, staying |
| DO | Abreise | Due out – departing today |
| CO | Ausgecheckt | Checked out |
| OP | Offen | Account still open (balance or not closed) |
| CL | Sauber | Room clean |
| DI (room) | Schmutzig | Room dirty |
| IN | Inspiziert | Room inspected – best status for check-in |
| PU | Pickup | Room needs a quick touch-up |
| VA / OC | Frei / Belegt | Housekeeping view: vacant / occupied |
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

## 3. Checking availability and creating a reservation

Always check availability first, then search for an existing profile before creating a new one, so the hotel never ends up with duplicate guests.

**Check availability**
1. Go to **Reservierungen → Verfügbarkeitsanfrage** (availability request) or **Zimmertyp Verfügbarkeit** (availability by room type).
2. For a quick view, the top of **Reservierungen → Reservierungs-Dashboard** shows rooms left to sell and occupancy for each day. Click *Detaillierte Statistiken* for more.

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
3. Click the check-in arrow (→]) on the guest's row, or ⋮ → **Einchecken** (shortcut I). From inside a reservation, click **Einchecken** at the top.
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

**Guest arrived but the room is not ready:** add the reservation to the queue, store luggage, note the guest's mobile number, and check **Empfang → Dashboard der Zimmer in der Warteschlange** (queue dashboard) until the room is clean.

**Checked in by mistake:** In-House guest row ⋮ → **Check-In der Reservierung rückgängig machen** (undo check-in). Tell the duty manager.

## 7. During the stay

Most in-stay changes start from the guest's row on the dashboard (⋮ menu) or from the ⋮ menu at the top of the open reservation.

| Task | Where to click |
|---|---|
| Open / edit the reservation | Row ⋮ → *Reservierung anzeigen/bearbeiten* (Enter) |
| Open / edit the guest profile | ⋮ → *Profil anzeigen/bearbeiten* (O then P) |
| Extend or shorten the stay | Open the reservation → change *Abreise* (departure) in *Details zum Aufenthalt* → save. Check availability and the new total first. |
| Change number of guests | Reservation → *Erwachsene / Kinder*; add names via *Begleitenden Gast hinzufügen* (A) |
| Room move | In-House row ⋮ → **Zimmerwechsel** (room change). Then make a new key and tell housekeeping the old room is dirty. |
| New or extra key | ⋮ → *Schlüssel erstellen* (K) |
| Add a note, task or alert | Icons at the top of the reservation (note, clipboard, warning triangle), or *+ Aufgabe hinzufügen* on the dashboard |
| Print registration card | ⋮ → *Registrierungskarte* (R) |
| Show the bill | ⋮ → *Abrechnung anzeigen* (O then B) |
| Proforma invoice (before checkout) | ⋮ → *Proforma-Rechnung erzeugen* |
| See who changed what | ⋮ → *Änderungsprotokoll anzeigen* (change log) |
| Link to / unlink from a group | ⋮ → *Reservierung mit Gruppe verknüpfen / Verknüpfung … aufheben* |
| Add an activity or itinerary | ⋮ → *Aktivität hinzufügen und Reiseplan erstellen* |
| Stop charges being posted | Toggle **No Post** (top of the reservation or bill) |
| Recalculate the rate after changes | ⋮ → *Tarifpreise aktualisieren* |

Write every guest request or complaint as an *Anmerkung* (note) or *Aufgabe* (task) so the next shift sees it.

## 8. Billing (Abrechnung)

All charges and payments go through the guest's bill (*Abrechnung*), and every posting needs your cashier login first.

**Open a bill**
- **Kassenwesen → Kassenwesen-Dashboard**: search by room, guest, account or invoice. Row ⋮ → *Abrechnung anzeigen* (Enter). The *Status* filter shows IH (in-house), DO (due out) and OP (open accounts).
- Or from the reservation: ⋮ → *Abrechnung anzeigen* (O then B), or the till icon on the dashboard row.

**Cashier login (Kassierer-Authentifizierung)**

The first time you post or take payment, Shiji asks for *Kassierernummer* (your cashier number), *Kassierergeheimnis* (your cashier PIN) and *Arbeitsstation* (workstation). Never share your PIN.

**Reading the bill**
- The header shows room, status, confirmation no., dates, linked profiles (guest and company), rate plan and total stay price.
- **Folio windows** are the numbered tabs (1, 2, 3 …). Use them to split charges, e.g. window 1 = guest extras, window 2 = company. + adds a window.
- A yellow message "Für dieses Konto sind Gebühren ausstehend" means room charges are pending; they post automatically at checkout or night audit.
- *Gesamtsaldo mit Steuern* (bottom) is the balance including tax.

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

**Other check-out options**
- **Frühes Auschecken** (early check-out): appears instead of *Auschecken* when the guest leaves before the booked departure date. Settle any remaining room charges according to the rate's cancellation policy (use *Tagesgebühren verbuchen* to post today's room charge if needed).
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

- **Find a profile: Profile → Profil-Dashboard**, or global search (Ctrl + /).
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
- **Broken rooms: Housekeeping → OOO/OOS Dashboard**, or *+ OOO/OOS hinzufügen* in the room planner. OOO = cannot be sold; OOS = can be sold but has a minor issue.
- **Room history: Housekeeping → Zimmerverlauf** shows who stayed and what was done in a room.
- **Print room lists: Drucken** on the Housekeeping-Dashboard.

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

Never start the day close while any problem is left unsolved.

## 14. Quick reference

**Keyboard shortcuts**

| Shortcut | Action |
|---|---|
| Ctrl + / | Global search |
| N then R | Create reservation |
| Enter | Open selected reservation |
| O then P | Open profile |
| O then B | Open bill (Abrechnung) |
| O then R | Open reservation (from the bill) |
| I | Check in |
| K | Make key |
| L | Assign room |
| A | Add accompanying guest |
| C | Copy reservation |
| R | Registration card |
| B | Billing instructions |
| Y | Payment only (folio menu) |
| Ctrl + Backspace | Cancel reservation |

**German → English glossary**

| Shiji (German) | English |
|---|---|
| Empfang | Front desk / reception |
| Empfangs-Dashboard | Front desk dashboard |
| Ankunft / Abreise | Arrival / departure |
| Einchecken / Auschecken | Check in / check out |
| Frühes Auschecken | Early check-out |
| Zimmerzuweisung / Zimmer zuweisen | Room assignment / assign room |
| Zimmerplaner | Room planner (tape chart) |
| Zimmerwechsel | Room move |
| Warteschlange | Room queue (priority cleaning) |
| Reservierung stornieren | Cancel reservation |
| Tarifplan / Ratenpreis | Rate plan / rate amount |
| Garantietyp | Guarantee type |
| Marktsegment / Kanal / Quelle | Market segment / channel / source |
| Begleitende Gäste | Accompanying guests |
| Präferenzen | Preferences |
| Anmerkung / Aufgabe / Alarmsignal | Note / task / alert |
| Abrechnung | Bill / folio |
| Kassenwesen | Cashiering |
| Kassierer | Cashier |
| Wird verbucht | Post (a charge) |
| Zahlung / Begleichung | Payment / settlement |
| Aufheben | Void / reverse |
| Übertragen | Transfer |
| Saldo | Balance |
| Schnellbuchung | Quick posting |
| Währungsumtausch | Currency exchange |
| Proforma-Rechnung | Proforma invoice |
| Abrechnungsanweisungen | Billing instructions / routing |
| Registrierungskarte | Registration card |
| Bestätigungsschreiben | Confirmation letter |
| Schlüssel erstellen | Make key |
| Änderungsprotokoll | Change log |
| Tagesabschluss | Night audit / day close |
| Bereitschaft prüfen | Check readiness |
| Schulungsmodus | Training mode |`;

/* ---------------------------------------------------------------------- */
const MAIN_DE = `# Rezeption-SOP – Shiji Daylight PMS

Diese SOP zeigt dem Rezeptionsteam genau, wo man in Shiji Daylight PMS für jede Aufgabe am Empfang klickt – von der Buchung bis zum Tagesabschluss. Menünamen stehen so da, wie sie in der deutschen Oberfläche erscheinen.

> Die Details zu Abrechnung beim Check-in, Schlüsseln, VIP, Notizen, Zimmerplaner und Verfügbarkeit stehen in der zweiten SOP: *Rezeption-SOP – Check-in-Abrechnung, Schlüssel, VIP, Notizen, Zimmerplan und Verfügbarkeit*.

## 1. Zweck und Orientierung in Shiji

**Zurechtfinden**
- **Hauptmenü:** das ☰-Symbol oben links. Die Arbeit der Rezeption liegt vor allem unter *Empfang*, *Reservierungen*, *Kassenwesen*, *Profile*, *Housekeeping* und *Tagesabschluss*.
- **Favoriten:** Häufig genutzte Seiten mit *Favoriten → Verwalten* anheften, dann stehen sie oben im Menü.
- **Globale Suche (Suchen):** obere Leiste oder **Strg + /**. Suche nach Gastname, Zimmernummer oder Bestätigungsnummer (RS-…).
- **Hotel und Geschäftsdatum:** oben rechts (z. B. *239 · 19 Aug.*). Immer prüfen, ob du im richtigen Hotel und auf dem richtigen Geschäftsdatum bist.
- **Zurück-Pfeil (←)** neben dem Logo führt zur vorigen Seite. Verlässt du ein ungespeichertes Formular, erscheint *Nicht gespeicherte Änderungen*: *Hinzufügen fortsetzen* bleibt, *Verlassen* verwirft.
- **Schulungsmodus:** Ein oranger Balken „Dies ist der Schulungsmodus…“ bedeutet, dass nichts die echten Daten verändert. Neue Abläufe zuerst hier üben.

**Statuscodes, die du überall siehst**

| Code | Deutsch | Bedeutung |
|---|---|---|
| DI | Anreise | Reist heute an, noch nicht eingecheckt |
| IH | In-House | Eingecheckt, wohnt im Haus |
| DO | Abreise | Reist heute ab |
| CO | Ausgecheckt | Ausgecheckt |
| OP | Offen | Konto noch offen (Saldo oder nicht abgeschlossen) |
| CL | Sauber | Zimmer sauber |
| DI (Zimmer) | Schmutzig | Zimmer schmutzig |
| IN | Inspiziert | Zimmer kontrolliert – bester Status für den Check-in |
| PU | Pickup | Zimmer braucht eine kurze Nachreinigung |
| VA / OC | Frei / Belegt | Housekeeping-Sicht: frei / belegt |
| OOO / OOS | Außer Betrieb / Außer Service | Außer Betrieb (nicht verkaufbar) / außer Service (verkaufbar, aber mit kleinem Mangel) |

## 2. Schichtbeginn

Jede Schicht beginnt mit der eigenen geöffneten Kasse und fünf Minuten Blick auf die Zahlen des Tages – so kennst du Anreisen, Abreisen und fertige Zimmer, bevor der erste Gast kommt.

1. Mit dem eigenen Benutzer anmelden. Nie unter dem Login einer Kollegin oder eines Kollegen arbeiten.
2. **Kassenwesen → Kassiererstatus-Dashboard** öffnen. Deine Kassierernummer suchen. Steht sie auf *Nicht belegt*, auf **Offen** klicken. Alles, was du buchst oder kassierst, läuft auf diese Kasse.
3. **Empfang → Status-Dashboard des Hotels** öffnen. Merken: verkaufte Zimmer, Belegung in %, erwartete Anreisen und Abreisen, OOO-Zimmer und die Housekeeping-Aufteilung (sauber / schmutzig / inspiziert).
4. **Empfang → Empfangs-Dashboard** öffnen. Die vier Kacheln oben schalten die Liste darunter um:
   - *Ankünfte* – erwartete Anreisen heute
   - *In-House* – Gäste im Haus
   - *Abreisen* – erwartete Abreisen heute
   - *Housekeeping* – Überblick Zimmerstatus
5. Übergabe lesen: Spalten **Anmerkungen** und **Aufgaben** prüfen, dazu die Glocke oben für Benachrichtigungen.
6. Heute anreisende VIPs (VIP-Abzeichen) und Mitglieder (z. B. JFCLUB-Abzeichen) und ihre **Präferenzen** prüfen, damit die Zimmer vorbereitet werden können.

## 3. Verfügbarkeit prüfen und Reservierung anlegen

Immer zuerst die Verfügbarkeit prüfen, dann nach einem bestehenden Profil suchen, bevor du ein neues anlegst – so entstehen keine doppelten Gäste.

**Verfügbarkeit prüfen**
1. **Reservierungen → Verfügbarkeitsanfrage** oder **Zimmertyp Verfügbarkeit** (Verfügbarkeit nach Zimmertyp).
2. Schneller Überblick: Oben im **Reservierungen → Reservierungs-Dashboard** stehen die noch verkaufbaren Zimmer und die Belegung pro Tag. *Detaillierte Statistiken* zeigt mehr.

**Reservierung anlegen**
1. **Reservierungen → Reservierung erstellen** öffnen (Shortcut: **N**, dann **R**).
2. **Zuerst suchen.** Nachname eingeben (dazu Vorname, E-Mail, Telefon, Mitglieds- oder Ausweisnummer, wenn vorhanden). *Inaktive einbeziehen* oder *Gruppengäste einbeziehen* erweitert die Suche.
3. Erscheint der Gast, das Profil wählen. Wenn nicht („Keine Profile gefunden“), **Reservierung mit neuem Profil erstellen** klicken.
4. **Gast-Details:** Titel, Nachname\\*, Vorname\\*, Anrede, bevorzugte Sprache, VIP-Stufe, E-Mail, Mobil, Telefon. Die Anschrift über *Adresse hinzufügen*.
5. **Reservierung:** *Einzelreservierung* (ein Zimmer) oder *Mehrzimmer-Reservierung* (mehrere Zimmer) wählen.
6. **Details zum Aufenthalt:** Anreise\\*, Abreise\\* (die Nächte passen sich an), Erwachsene, Kinder, ETA und ETD.
7. **Zimmer Details:** Zimmertyp\\*. *Verfügbarkeit aktualisieren* lädt die Verfügbarkeit neu. Eine Zimmernummer nur eintragen, wenn der Gast ein bestimmtes Zimmer braucht; *Do Not Move* ankreuzen, wenn das Zimmer nicht geändert werden darf.
8. **Details zum Tarifplan:** zu berechnender Zimmertyp\\*, Tarifplan\\*. Den Preis unter *Ratenpreis* prüfen.
9. **Definitionen** (alle Pflicht):
   - *Garantietyp* (z. B. NON = nicht garantiert)
   - *Marktsegment*
   - *Kanal* (z. B. PMSE = manuelle Eingabe per Telefon/Mail)
   - *Quelle* (z. B. DIRECT)
   - *Aufenthaltsgrund* (optional)
10. Über das Menü links bei Bedarf Extras ergänzen: *Purchase Elements* (Pakete/Extras), *Begleitende Gäste*, *Präferenzen*, *Mitgliedschaften*, *Gast-IDs*, *Abrechnungsanweisungen*, *Zahlungsart*, *Transport*, *Anhänge*.
11. Sonderwünsche mit **Anmerkung hinzufügen** (oben rechts) erfassen.
12. Unten *Prognostizierte Gesamtkosten der Reservierung* prüfen, dann **Reservierung erstellen** klicken. Der Pfeil daneben bietet auch *Itinerary erstellen* für eine Reise mit Aktivitäten.
13. Bestätigung senden: Reservierung öffnen, ⋮-Menü → **Bestätigungsschreiben**.

**Reservierung kopieren** (gleicher Gast, neue Daten oder zweites Zimmer): Reservierung ⋮ → **Reservierung kopieren** (Shortcut C).

## 4. Walk-in-Gäste

Ein Walk-in nutzt dasselbe Buchungsformular wie eine normale Reservierung, geöffnet über **Empfang → Walk In**, und wird sofort eingecheckt.

1. Prüfen, ob ein sauberes oder inspiziertes Zimmer des gewünschten Typs frei ist (**Empfang → Zimmerplaner** oder die Housekeeping-Kachel im Empfangs-Dashboard).
2. **Empfang → Walk In** öffnen. Anreise ist heute.
3. Gastdaten, Aufenthalt, Zimmertyp, Tarifplan und die vier *Definitionen* genau wie in Abschnitt 3 ausfüllen. Die Zimmernummer gleich zuweisen.
4. Vor der Schlüsselübergabe eine Zahlungsart oder Anzahlung sichern (*Zahlungsart* im Menü links). Walk-ins sind meist vorausbezahlt oder per Karte garantiert.
5. **Reservierung erstellen** klicken und mit dem Check-in in Abschnitt 6 weitermachen.

## 5. Vor der Anreise: Zimmer zuweisen

Zimmer für die heutigen Anreisen früh in der Schicht zuweisen – die besten zuerst für VIPs, Mitglieder und Gäste mit Präferenzen.

**Zimmerzuweisung (Liste)**
1. **Empfang → Zimmerzuweisung** öffnen.
2. *Nicht zugewiesen* gewählt lassen und das Anreisedatum setzen.
3. Die Gäste ankreuzen und **Zimmervorschläge** klicken. *OOS ausschließen* und *Abreise ausschließen* blenden Zimmer außer Service und Zimmer, die noch auf eine Abreise warten, aus.
4. Oder die Zimmernummer direkt in der Spalte *Zimmernr.* eintragen.
5. Auf *Zugewiesen* umschalten, um zu sehen, was schon zugewiesen ist.

**Zimmerplaner**
- **Empfang → Zimmerplaner** zeigt jedes Zimmer als Zeile und jeden Tag als Spalte, jeder Aufenthalt ist ein farbiger Balken (IH, DI, CO, OOO).
- Oben nach Name, Zimmer oder Bestätigungsnummer suchen. *Nicht zugewiesene Reservierungen* listet Buchungen ohne Zimmer.
- Jeder Tag zeigt Belegung (*Bel.*) und freie Zimmer (*Verf*).
- Mit *+ OOO/OOS hinzufügen* ein Zimmer sperren (nur mit Zustimmung der Dienstleitung oder des Housekeepings).

**Aus einer einzelnen Reservierung:** ⋮ → **Zimmer zuweisen** (Shortcut L) oder der Link *Zimmer zuweisen* im Zimmerbereich der Reservierung.

Regel: Gäste mit vorab zugewiesenem Zimmer und angekreuztem *Do Not Move* bekommen genau dieses Zimmer.

## 6. Check-in

Den Gast über das Empfangs-Dashboard einchecken: Identität, Zimmer, Zahlung und Meldeschein im Fenster *Einchecken* bestätigen, dann den Schlüssel erstellen.

1. **Empfang → Empfangs-Dashboard** mit der Kachel *Ankünfte* öffnen.
2. Den Gast über *Suchen* (Name oder Bestätigungsnr.), *Zimmernr.* oder *Mitgliedschaftsnummer* finden.
3. Auf den Check-in-Pfeil (→]) in der Zeile des Gastes klicken, oder ⋮ → **Einchecken** (Shortcut I). In einer geöffneten Reservierung oben auf **Einchecken** klicken.
4. Das Fenster *Einchecken* von oben nach unten durchgehen:
   - **Gästekarte (links):** Name, Kontaktdaten und Anschrift prüfen; mit dem Stift-Symbol korrigieren. VIP- und Mitglieds-Abzeichen beachten.
   - **Gast-ID:** öffnen und Ausweis oder Reisepass des Gastes erfassen (*Dokumente*).
   - **Zimmer:** Zimmer und Status bestätigen. Nur in ein *Sauber*- oder *Inspiziert*-Zimmer einchecken. Ist das Zimmer nicht fertig, **Zur Warteschlange hinzufügen** klicken, damit Housekeeping es vorzieht, oder **Neu zuweisen**, um ein anderes Zimmer zu wählen. Warnungen wie *Fehlende Attribute* (dem Zimmer fehlen gewünschte Präferenzen) lesen.
   - **Zahlungsmethode hinzufügen:** Zahlungsart erfassen (Karte, bar, Firmenabrechnung).
   - **Abrechnungsanweisung hinzufügen:** wenn Kosten geteilt werden (z. B. Zimmer an die Firma, Extras an den Gast).
   - **Registrierungskarte hinzufügen:** den Meldeschein zum Unterschreiben erstellen.
   - **Begleitenden Gast hinzufügen / Kaufelement hinzufügen:** Mitreisende oder Extras ergänzen.
   - **Alarmsignal / Aufgabe / Anmerkung hinzufügen:** Alarm, Aufgabe oder Notiz anlegen (z. B. Weckruf, Wunsch nach Late Check-out).
5. Rate, Saldo (*Saldo*) und Gesamtpreis (*Gesamtpreis*) links prüfen und mit dem Gast bestätigen.
6. **Einchecken** (unten rechts) klicken. *Abbrechen* verlässt das Fenster ohne Check-in.
7. Zimmerschlüssel erstellen: Reservierung ⋮ → **Schlüssel erstellen** (Shortcut K).
8. Dem Gast Schlüssel, Frühstückszeiten, WLAN-Daten und Check-out-Zeit geben.

**Gast ist da, aber das Zimmer ist nicht fertig:** Reservierung zur Warteschlange hinzufügen, Gepäck aufbewahren, die Handynummer des Gastes notieren und **Empfang → Dashboard der Zimmer in der Warteschlange** prüfen, bis das Zimmer sauber ist.

**Versehentlich eingecheckt:** In-House-Zeile des Gastes ⋮ → **Check-In der Reservierung rückgängig machen**. Die Dienstleitung informieren.

## 7. Während des Aufenthalts

Die meisten Änderungen während des Aufenthalts starten in der Zeile des Gastes im Dashboard (⋮-Menü) oder im ⋮-Menü oben in der geöffneten Reservierung.

| Aufgabe | Wo klicken |
|---|---|
| Reservierung öffnen / bearbeiten | Zeile ⋮ → *Reservierung anzeigen/bearbeiten* (Enter) |
| Gästeprofil öffnen / bearbeiten | ⋮ → *Profil anzeigen/bearbeiten* (O dann P) |
| Aufenthalt verlängern oder kürzen | Reservierung öffnen → *Abreise* in *Details zum Aufenthalt* ändern → speichern. Vorher Verfügbarkeit und neuen Gesamtpreis prüfen. |
| Personenzahl ändern | Reservierung → *Erwachsene / Kinder*; Namen über *Begleitenden Gast hinzufügen* (A) |
| Zimmerwechsel | In-House-Zeile ⋮ → **Zimmerwechsel**. Dann neuen Schlüssel erstellen und Housekeeping sagen, dass das alte Zimmer schmutzig ist. |
| Neuer oder zusätzlicher Schlüssel | ⋮ → *Schlüssel erstellen* (K) |
| Notiz, Aufgabe oder Alarm anlegen | Symbole oben in der Reservierung (Notiz, Klemmbrett, Warndreieck) oder *+ Aufgabe hinzufügen* im Dashboard |
| Meldeschein drucken | ⋮ → *Registrierungskarte* (R) |
| Rechnung anzeigen | ⋮ → *Abrechnung anzeigen* (O dann B) |
| Proforma-Rechnung (vor dem Check-out) | ⋮ → *Proforma-Rechnung erzeugen* |
| Sehen, wer was geändert hat | ⋮ → *Änderungsprotokoll anzeigen* |
| Mit Gruppe verknüpfen / Verknüpfung lösen | ⋮ → *Reservierung mit Gruppe verknüpfen / Verknüpfung … aufheben* |
| Aktivität oder Reiseplan hinzufügen | ⋮ → *Aktivität hinzufügen und Reiseplan erstellen* |
| Keine Buchungen mehr zulassen | Schalter **No Post** (oben in Reservierung oder Rechnung) |
| Rate nach Änderungen neu berechnen | ⋮ → *Tarifpreise aktualisieren* |

Jeden Gästewunsch und jede Beschwerde als *Anmerkung* oder *Aufgabe* festhalten, damit die nächste Schicht sie sieht.

## 8. Abrechnung

Alle Belastungen und Zahlungen laufen über die Rechnung des Gastes (*Abrechnung*), und jede Buchung braucht zuerst deine Kassenanmeldung.

**Rechnung öffnen**
- **Kassenwesen → Kassenwesen-Dashboard**: nach Zimmer, Gast, Konto oder Rechnung suchen. Zeile ⋮ → *Abrechnung anzeigen* (Enter). Der Filter *Status* zeigt IH (im Haus), DO (Abreise) und OP (offene Konten).
- Oder aus der Reservierung: ⋮ → *Abrechnung anzeigen* (O dann B), oder das Kassen-Symbol in der Dashboard-Zeile.

**Kassenanmeldung (Kassierer-Authentifizierung)**

Beim ersten Buchen oder Kassieren fragt Shiji nach *Kassierernummer*, *Kassierergeheimnis* (deine persönliche Kassen-PIN) und *Arbeitsstation*. Die PIN nie weitergeben.

**Rechnung lesen**
- Der Kopf zeigt Zimmer, Status, Bestätigungsnummer, Daten, verknüpfte Profile (Gast und Firma), Tarifplan und Gesamtpreis des Aufenthalts.
- **Folio-Fenster** sind die nummerierten Reiter (1, 2, 3 …). Damit Kosten aufteilen, z. B. Fenster 1 = Extras des Gastes, Fenster 2 = Firma. + fügt ein Fenster hinzu.
- Die gelbe Meldung „Für dieses Konto sind Gebühren ausstehend“ heißt: Zimmerkosten sind noch offen; sie werden beim Check-out oder Tagesabschluss automatisch gebucht.
- *Gesamtsaldo mit Steuern* (unten) ist der Saldo inklusive Steuern.

**Leistung buchen**
1. **Wird verbucht** klicken.
2. Artikel nach Code oder Beschreibung suchen, Menge und Preis eingeben, bestätigen.
3. Mehrere Artikel ohne geöffnete Rechnung: **Kassenwesen → Schnellbuchung**.

**Zahlung annehmen**
1. **Zahlung** klicken – heißt **Begleichung**, wenn ein Saldo offen ist.
2. Zahlungsart wählen, Betrag eingeben, bestätigen.
3. *Nur Zahlung* (Y) im ⋮-Menü des Folios bucht nur eine Zahlung.
4. Fremdwährung in bar: **Kassenwesen → Währungsumtausch**.

**Buchung korrigieren**
1. Buchungszeile(n) ankreuzen.
2. **Aufheben** = Buchung stornieren. **Übertragen** = auf ein anderes Folio-Fenster oder einen anderen Gast / ein anderes Zimmer verschieben.
3. Korrekturen nach dem Tagesabschluss braucht die Dienstleitung.

**Rechnungen**
- Rechnungslayout im Auswahlfeld wählen (z. B. *Standard Invoice*) und mit dem Drucker-Symbol drucken.
- ⋮-Menü des Folios: *Folio-Einrichtung bearbeiten*, *Folio-Profil anzeigen/bearbeiten* (Rechnungsempfänger ändern), *Änderungsprotokoll*.
- ⋮-Menü der Rechnung (oben rechts): *Proforma-Rechnung erzeugen*, *Abrechnungsanweisungen* (B), *Tagesgebühren verbuchen* (heutige Zimmerkosten jetzt buchen, z. B. bei früher Abreise), *Online-Zahlung erstatten*.
- Konten ohne Zimmer (z. B. Firma oder externer Gast): **Kassenwesen → Konto erstellen**.

## 9. Check-out

Ein Gast kann nur ausgecheckt werden, wenn der Saldo 0,00 EUR ist – außer eine Führungskraft gibt das Auschecken mit offenem Konto frei.

**Normaler Check-out**
1. **Empfang → Empfangs-Dashboard** öffnen und die Kachel *Abreisen* wählen.
2. Auf das Kassen-Symbol in der Zeile des Gastes klicken (oder ⋮ → *Abrechnung anzeigen*).
3. Nach späten Leistungen fragen (Minibar, Bar, Parken) und sie mit **Wird verbucht** buchen.
4. Jedes Folio-Fenster mit dem Gast durchgehen und die Zimmerkosten jeder Nacht prüfen.
5. Mit **Zahlung / Begleichung** kassieren, bis *Gesamtsaldo mit Steuern* 0,00 EUR zeigt.
6. Rechnung drucken oder mailen (Drucker-Symbol; Layout im Rechnungs-Auswahlfeld).
7. **Auschecken** klicken. Schlüsselkarte zurücknehmen.

**Weitere Check-out-Varianten**
- **Frühes Auschecken:** erscheint statt *Auschecken*, wenn der Gast vor dem gebuchten Abreisedatum geht. Offene Zimmerkosten nach den Stornobedingungen der Rate abrechnen (bei Bedarf mit *Tagesgebühren verbuchen* die heutigen Zimmerkosten buchen).
- **Mit offenem Konto auschecken:** der Pfeil neben *Auschecken*. Nur mit Freigabe der Führungskraft, z. B. Firmenabrechnung über die *Debitorenverwaltung*. Das Konto bleibt *OP* (offen).
- **Null-Saldo auschecken** (Sammel-Check-out): **Kassenwesen-Dashboard → Aktionen**. Checkt alle gewählten Abreisen aus, deren Saldo schon 0 ist.

Nach dem Check-out geht das Zimmer auf *Schmutzig* für das Housekeeping.

## 10. Stornierungen und No-Shows

Nur auf Wunsch des Gastes oder der buchenden Person stornieren und immer notieren, wer wann storniert hat.

**Reservierung stornieren**
1. Reservierung finden (**Reservierungen → Reservierungs-Dashboard** oder globale Suche).
2. ⋮ → **Reservierung stornieren** (Shortcut Strg + Rücktaste).
3. Alles ausfüllen, was der Storno-Dialog verlangt (z. B. Grund), und eine Notiz anlegen, wer storniert hat.
4. Die Bedingungen der Rate (Feld *Richtlinie* / Bereich *Richtlinien* der Reservierung) auf Stornogebühren prüfen und sie gegebenenfalls buchen.
5. Stornobestätigung an den Gast senden und die Stornonummer in eine Notiz schreiben.

**No-Shows**
- Gäste, die beim Tagesabschluss noch *DI* (Anreise) sind, erscheinen als Warnung („Gast nicht eingecheckt“). Wenn möglich vor dem Abschluss anrufen oder mailen.
- Die Hausregel für No-Show-Gebühren (garantierte Buchungen) befolgen und eine Notiz an der Reservierung anlegen.
- Ein No-Show, der später doch kommt, kann wiederhergestellt werden; das Status-Dashboard zählt diese als *Wiederhergestellte nicht erschienene Reservierung*.

## 11. Gästeprofile und Datenschutz

Ein Gast = ein Profil: erst suchen, dann anlegen, und Profile genau halten, weil sie Historie, Mitgliedschaften und Rechnungen speisen.

- **Profil finden: Profile → Profil-Dashboard** oder globale Suche (Strg + /).
- **Neue Profile:** *Individuelles Profil erstellen* (Person), *Unternehmensprofil erstellen* (Firma), *Reisebüro-Profil erstellen*.
- **Duplikate:** der Dienstleitung melden; sie werden unter **Profile → Profil Duplikate** zusammengeführt.
- **Mit der richtigen Reservierung verbinden:** Reservierung ⋮ → *Profil ändern* tauscht das Profil; *Verknüpfungen und Kontaktprofile* verbindet Firma oder Reisebüro.
- **Aktuell halten:** Anschrift, E-Mail, Telefon, Sprache, Mitgliedschaften (*Mitgliedschaften*), Ausweise (*Gast-IDs*), Präferenzen (*Präferenzen*).
- **Datenschutz (DSGVO):** Anfragen auf Auskunft, Export oder Löschung laufen über **Profile → Profilaktivität und Datenschutz** und werden von der Dienstleitung bearbeitet. Gästedaten nie laut am Empfang vorlesen oder am Telefon herausgeben.

## 12. Zusammenarbeit mit dem Housekeeping

Die Rezeption liest den Zimmerstatus in Shiji und sagt dem Housekeeping die Prioritäten; das Housekeeping aktualisiert den Status, sobald Zimmer gereinigt sind.

- **Housekeeping → Housekeeping-Dashboard** listet alle Zimmer mit *Zimmerstatus* (CL / DI / PU / IN), *HK-Status* (OC / VA), Servicestatus, wer im Zimmer ist, VIP, Präferenzen, Reservierungsstatus und nächste Nutzung.
- Den Zimmerstatus nur ändern, wenn das Housekeeping es bestätigt: Status-Auswahl in der Zeile nutzen oder Zimmer ankreuzen und **Zimmerstatus ändern** klicken.
- **Prioritäts-Zimmer:** frühe Anreisen zur Warteschlange hinzufügen (*Zur Warteschlange hinzufügen*). Das Banner „Zimmer in der Warteschlange“ führt zum Warteschlangen-Dashboard.
- **Defekte Zimmer: Housekeeping → OOO/OOS Dashboard** oder *+ OOO/OOS hinzufügen* im Zimmerplaner. OOO = nicht verkaufbar; OOS = verkaufbar, aber mit kleinem Mangel.
- **Zimmerverlauf: Housekeeping → Zimmerverlauf** zeigt, wer im Zimmer gewohnt hat und was gemacht wurde.
- **Zimmerlisten drucken: Drucken** im Housekeeping-Dashboard.

## 13. Schichtende und Tagesabschluss

Jede Schicht endet mit dem Schließen der eigenen Kasse; die Nachtschicht löst danach jedes Problem, das die Prüfung findet, bevor sie den Tagesabschluss startet.

**Am Ende jeder Schicht**
1. Bargeld zählen und mit dem Kassensaldo in **Kassenwesen → Kassiererstatus-Dashboard** (Spalte *Saldo*) vergleichen.
2. **Schließen** an der eigenen Kasse klicken, dann Bargeld und Kassenbericht nach Hausregel übergeben.
3. Offene Aufgaben, Notizen und VIP-Anreisen an die nächste Schicht übergeben.

**Tagesabschluss (Nachtaudit)**
1. **Tagesabschluss → Tagesabschluss-Dashboard** öffnen. *Gewünschter Schließungstag* (das abzuschließende Geschäftsdatum) prüfen.
2. **Bereitschaft prüfen** klicken. Shiji prüft vier Bereiche: *Reservierungen*, *Reservierungen der Aktivität*, *Housekeeping*, *Kassenwesen*.
3. Jeden Bereich mit rotem ⊗ öffnen. **Probleme** blockieren den Abschluss; **Warnungen** müssen gelesen werden, blockieren aber nicht. Typische Meldungen:
   - „Gast nicht ausgecheckt“ (Problem): ein abreisender Gast ist noch im Haus. Auschecken oder den Aufenthalt verlängern – in der Zeile gibt es einen Button *Auschecken*.
   - „Gast nicht eingecheckt“ (Warnung): eine Anreise ist nicht eingecheckt. Nach Hausregel einchecken, stornieren oder als No-Show markieren.
   - „Cashier is open with payments“ (Problem): eine Kasse mit Zahlungen muss von Hand geschlossen werden – wer sie führt, zählt und schließt sie (*Schließen*).
   - „Cashier is open, but no payments“ (Warnung): wird automatisch geschlossen.
4. **Erneut prüfen** klicken, bis keine Probleme mehr angezeigt werden.
5. **Tagesabschluss starten** klicken. Das Geschäftsdatum springt weiter und die Zimmerkosten werden gebucht.
6. Danach **Tagesabschluss → Tagesabschlussprotokolle** und **Berichte → Bericht-Dashboard** / *Batch-Berichte* für die Morgenberichte prüfen.

Den Tagesabschluss nie starten, solange ein Problem ungelöst ist.

## 14. Kurzreferenz

**Tastenkürzel**

| Shortcut | Aktion |
|---|---|
| Strg + / | Globale Suche |
| N dann R | Reservierung erstellen |
| Enter | Gewählte Reservierung öffnen |
| O dann P | Profil öffnen |
| O dann B | Rechnung öffnen (Abrechnung) |
| O dann R | Reservierung öffnen (aus der Rechnung) |
| I | Einchecken |
| K | Schlüssel erstellen |
| L | Zimmer zuweisen |
| A | Begleitenden Gast hinzufügen |
| C | Reservierung kopieren |
| R | Registrierungskarte |
| B | Abrechnungsanweisungen |
| Y | Nur Zahlung (Folio-Menü) |
| Strg + Rücktaste | Reservierung stornieren |

**Shiji-Begriffe Deutsch → Englisch**

| Shiji (Deutsch) | Englisch |
|---|---|
| Empfang | Front desk / reception |
| Empfangs-Dashboard | Front desk dashboard |
| Ankunft / Abreise | Arrival / departure |
| Einchecken / Auschecken | Check in / check out |
| Frühes Auschecken | Early check-out |
| Zimmerzuweisung / Zimmer zuweisen | Room assignment / assign room |
| Zimmerplaner | Room planner (tape chart) |
| Zimmerwechsel | Room move |
| Warteschlange | Room queue (priority cleaning) |
| Reservierung stornieren | Cancel reservation |
| Tarifplan / Ratenpreis | Rate plan / rate amount |
| Garantietyp | Guarantee type |
| Marktsegment / Kanal / Quelle | Market segment / channel / source |
| Begleitende Gäste | Accompanying guests |
| Präferenzen | Preferences |
| Anmerkung / Aufgabe / Alarmsignal | Note / task / alert |
| Abrechnung | Bill / folio |
| Kassenwesen | Cashiering |
| Kassierer | Cashier |
| Wird verbucht | Post (a charge) |
| Zahlung / Begleichung | Payment / settlement |
| Aufheben | Void / reverse |
| Übertragen | Transfer |
| Saldo | Balance |
| Schnellbuchung | Quick posting |
| Währungsumtausch | Currency exchange |
| Proforma-Rechnung | Proforma invoice |
| Abrechnungsanweisungen | Billing instructions / routing |
| Registrierungskarte | Registration card |
| Bestätigungsschreiben | Confirmation letter |
| Schlüssel erstellen | Make key |
| Änderungsprotokoll | Change log |
| Tagesabschluss | Night audit / day close |
| Bereitschaft prüfen | Check readiness |
| Schulungsmodus | Training mode |`;

/* ====================================================================== */
const DESK_EN = `# Reception SOP – Check-in billing, keys, VIP, notes, room plan and availability (Shiji)

## 1. Billing at check-in

Before you press *Einchecken*, every guest needs a payment method, and any split billing (company pays room, guest pays extras) must be set up as a billing instruction. All of this is done on the **Einchecken** screen.

**Open the check-in screen**
1. **Empfang → Empfangs-Dashboard**, tile *Ankünfte*.
2. Click the check-in arrow (→]) on the guest's row, or row ⋮ → *Einchecken* (shortcut I).
3. Check the left side: *Preisdetails* shows the rate plan and price, *Saldo* the current balance, *Gesamtpreis* the total for the stay.

**Add the payment method (Zahlungsmethode hinzufügen)**
1. Click **+ Zahlungsmethode hinzufügen**.
2. Open *Zahlungsart auswählen*. Type in the search box to filter the 45 options. The main groups are:

| Payment type in Shiji | Use it when |
|---|---|
| Cash payment – Bar | Guest pays cash |
| Debitor – Debitor | A company or agency is invoiced later (city ledger) – only if approved |
| Kreditkarte Online – IFC … (Visa, Mastercard, Amex, Maestro, EC Cash, V-Pay, Diners, JCB, China Union Pay) | Card goes through the connected card terminal |
| Zahlungslink – … (incl. PayPal) | You send the guest a payment link |
| Credit Card Offline – … | Card is processed on a stand-alone terminal, not connected to Shiji |

3. Select the type and click **Hinzufügen** (add). *Abbrechen* closes without saving.
4. Never type card numbers into notes, comments or free-text fields.

**Split the bill (Abrechnungsanweisung hinzufügen)**

Use this when charges must go to different payers, e.g. room and breakfast to the company, minibar and bar to the guest.

1. Click **+ Abrechnungsanweisung hinzufügen**. The panel *Abrechnungsanweisung erstellen* opens.
2. **Codes festlegen:** click + next to *Voreinstellungen und Transaktionscodes*. Tab *Voreinstellungen* (presets) offers ready-made groups:
   - *Nur Logis* – room only
   - *Logis alles (inkl. Sonstige, Stornierung, Noshow Gebühren etc.)* – everything room-related
   - *Logis und Minibar*
   - *Logis, F&B und Minibar*
   - *Übernachtung & Frühstück* – room and breakfast
   - *Logis, F&B, Minibar und SPA*
   - *Alle Leistungen* – all charges

   The right side lists the transaction codes included (e.g. 100-101 Logis Erlös Zimmer Indi). Tab *Transaktionscodes* lets you pick single codes. Click **Speichern**.
3. **Ziel auswählen** (target):
   - *Folio-Fenster* – send these charges to another window of the same bill (e.g. window 2 for the company invoice).
   - *Anderes Konto* – send them to another account. Search the *Zielkonto* by guest name, room, nickname or account number.
4. **Grenzen setzen** (limits) → *Datumsbereich*: optionally limit the routing to certain dates. Charges are routed by their posting date. *Nächste(n) hinzufügen* adds a further date range.
5. Click **Erstellen** (create).

Billing instructions can also be set before arrival in the reservation (left menu *Abrechnungsanweisungen*) or later from the bill (⋮ → *Abrechnungsanweisungen*, shortcut B).

## 2. The bill (Abrechnung) at check-in

Right after check-in, open the guest's bill to check that the payment method is set, the folio windows are right, and any deposit or prepayment is posted.

**Open the bill**
- From the reservation: press **O** then **B**, or ⋮ → *Abrechnung anzeigen*.
- From the Empfangs-Dashboard: the till icon on the guest's row.
- From **Kassenwesen → Kassenwesen-Dashboard**: search by room, name, account or invoice number → row ⋮ → *Abrechnung anzeigen* (Enter).

**What to check on the bill**
1. **Header:** room, *Res. Status* (IH = in house), confirmation number, arrival / departure, nights, linked profiles (guest and company), *Tarifplan*, *Bruttotarifbetrag* (gross rate) and *Gesamtpreis des Aufenthalts* (total for the stay).
2. **Folio windows** (numbered tabs 1, 2, 3 …): each window is a separate invoice. Check that the billing instructions from section 1 send charges to the right window. Click **+** to add a window.
3. **Zahlungsart** (payment type) on each window: must match what the guest gave at check-in (e.g. *Cash payment – Bar*). Change it with the field or **+ Hinzufügen**.
4. **Invoice layout:** the dropdown (e.g. *Standard Invoice*).
5. **Balance:** *Gesamtsaldo mit Steuern* at the bottom.

**Log in as cashier (Kassierer-Authentifizierung)**

The first time you post or take a payment, Shiji asks for:
- *Kassierernummer* – your cashier number
- *Kassierergeheimnis* – your personal cashier PIN (never share it)
- *Arbeitsstation* – the desk you are at

Then click **Bestätigen**. Your cashier must be open in **Kassenwesen → Kassiererstatus-Dashboard**.

**Take a deposit or prepayment**
1. Choose the right folio window.
2. Click **Zahlung** (payment). It shows as **Begleichung** (settle) when the window has a balance.
3. Choose the payment method and amount and confirm.
4. Print or email the receipt.

**Post a charge** (e.g. parking, breakfast not in the rate)
1. Click **Wird verbucht** (post).
2. Search the article by code or description, set quantity and price, confirm.

**Fix a mistake**
1. Tick the posting line.
2. **Aufheben** = void it. **Übertragen** = move it to another window or account. The folio ⋮ menu also has *Ausgewählte übertragen* (transfer selected) and *Nur Zahlung* (payment only, Y).

**Useful bill menu items** (⋮ top right)
- *Proforma-Rechnung erzeugen* – a preview invoice before checkout
- *Abrechnungsanweisungen* (B) – change billing instructions
- *Tagesgebühren verbuchen* – post today's room charge now
- *Online-Zahlung erstatten* – refund an online payment
- *Kontoeinrichtung anzeigen/bearbeiten* – account setup

The **No Post** switch at the top blocks all charges to this guest (e.g. a guest who must pay cash only).

## 3. Creating room keys

Keys are made in the *Schlüssel verwalten* window, which you open with **K** or the ⋮ menu, after the guest has a room number.

**Open the key window** (any of these):
- Inside the reservation: press **K**, or ⋮ → **Schlüssel erstellen**.
- On the Empfangs-Dashboard or Reservierungs-Dashboard: guest row ⋮ → *Schlüssel erstellen*.

**Make the key**
1. Check *Gast*, *Zimmernr.* and *Ausgegebene Schlüssel* (keys already issued). If the room number is wrong, stop and fix the room first.
2. **Schlüssel angefordert** (keys requested): set the number of cards with − / +. Usually one per adult.
3. **Gültig ab / Gültig bis** (valid from / to): Shiji fills in now and the departure date and time. Change them only for a late check-out (extend *Gültig bis*) or a key for later use.
4. **Workstation:** pick the encoder you are standing at – *WS01 – FO left* or *WS02 – FO right*.
5. Put a blank card on that encoder.
6. Click:
   - **Neuen Schlüssel erstellen** – new key. Use this at check-in, after a room move, or when a key is lost (it makes the old cards stop working on most lock systems).
   - **Schlüssel duplizieren** – an extra copy of the current key. Use it when a second guest needs a card or a card stopped working; existing cards keep working.
7. Test the card on the encoder if it has a reader, then hand it over in a key wallet with the room number written inside, never on the card.

**Lost key:** check the guest's ID against the reservation before making a new key. Always use *Neuen Schlüssel erstellen*, not *duplizieren*.

**Room move:** after *Zimmerwechsel*, make a new key for the new room and collect the old cards.

## 4. Marking a guest as VIP

VIP status lives on the guest's profile, so set it there once and every reservation for that guest shows the black **VIP** badge.

**On an existing guest**
1. Open the reservation (or the guest row on any dashboard).
2. Press **O** then **P**, or click the guest's name, or ⋮ → *Profil anzeigen/bearbeiten*. The panel *Individuelles Profil* opens on the right.
3. In **Profildetails**, open the **VIP** dropdown and choose the level:

| Code | Meaning |
|---|---|
| - Keine - | No VIP status |
| VIP – VIP | VIP guest |
| INFL – Influential | Influencer / important for reputation |
| KIDSONLY – Nur Kinder | Kids-only booking |
| CANFREE – Stornokostenfrei | Free cancellation |

4. Click **Speichern** (save). The *Abbrechen / Speichern* buttons appear under the Profildetails box as soon as you change a field. *Abbrechen* undoes the change.
5. Check that the VIP badge now shows next to the guest's name.

**On a new reservation:** in *Reservierung erstellen* or *Walk In*, set the **VIP** dropdown in *Gast-Details* next to the title.

**After marking a VIP**
- Add the VIP's wishes as a *PRFN – Profilnotiz* (applies to every stay) or a *RESN – Reservierungsnotiz* (this stay only). See section 5.
- Record birthdays or anniversaries with **Besonderen Anlass hinzufügen** (add special occasion) in the profile, and create a task such as *BDAY – Deliver Birthday Amenity*.
- Check *Präferenzen* (e.g. high floor, extra pillows, champagne amenity) and assign a room that matches them. The check-in screen warns with *Fehlende Attribute* when the room does not.
- Tell the duty manager and housekeeping about VIP arrivals at the start of the shift.

## 5. Adding notes, alerts and tasks

Use a **note** for information, an **alert** for something that must pop up at a specific moment (check-in, check-out, billing), and a **task** for something someone has to do by a deadline.

All three can be added from the *Einchecken* screen (three buttons under the guest card), from the icons at the top of an open reservation or bill, or from the *Anmerkungen / Aufgaben* columns on the dashboards.

**Note (Anmerkung hinzufügen)**
1. Click **Anmerkung hinzufügen**. The *Anmerkungen* panel opens.
2. Choose the **Typ** (type). The ones reception uses most:

| Code | Type | Use for |
|---|---|---|
| RESN | Reservierungsnotizen | Anything about this stay (late arrival, celebration) |
| PRFN | Profilnotizen | Something true for every stay of this guest |
| HSKP | Housekeeping-Notizen | Requests for housekeeping (extra pillows, no turndown) |
| CASH | Kassennotizen | Billing information (who pays, prepaid) |
| DIET | Ernährung | Dietary needs |
| GNRL | Allgemeine Notizen | General information |
| GRPN / BLOCK | Gruppenreservierungsnotizen / Gruppennotizen | Group bookings |

3. Type the text under **Inhalt** (max. 3,000 characters).
4. Tick **Global** only if your manager says the note should be shared beyond this hotel.
5. Click **Hinzufügen**.

Shiji reminds you under the text box: do not store personal data or credit card details in free text.

**Alert (Alarmsignal hinzufügen)**
1. Click **Alarmsignal hinzufügen**. The *Alerts* panel opens.
2. **Fläche** (area): choose when the alert pops up – *Check-In*, *Check-Out*, *Kassenwesen* (billing), *Reservierung*, or *Alle auswählen*.
3. Optional: **Vorlage anwenden** to use a ready-made alert text.
4. Enter a **Titel** and the message under **Inhalt** (bold, lists and links are possible).
5. Click **Hinzufügen**.

Example: area *Check-Out*, title "Company pays room only" – the colleague at check-out sees it before taking payment.

**Task (Aufgabe hinzufügen)**
1. Click **Aufgabe hinzufügen**. The *Aufgabenliste* shows open (*Aktiv*) and done (*Abgeschlossen*) tasks for this reservation.
2. Click **+ Aufgabe hinzufügen**.
3. Pick a template, e.g. *BDAY – Deliver Birthday Amenity*, *CRIB – Setup baby crib*, *EXTB – Setup extra bed*, *EXTL – extra blankets*, *EXTP – extra pillow*, *EXTT – extra towels*. Or click **Benutzerdefinierte Aufgabe erstellen** for your own task.
4. Check the reservation details at the top. Leave *Änderungen verfolgen* (track changes) switched on.
5. Fill in *Name der Aufgabe*, *Aufgabentyp*, *Abteilung* (department), *Status* (e.g. TD – Zu erledigen) and *Priorität* (e.g. MED – Mittel).
6. Set **Fälligkeitsdatum** and **-uhrzeit** (due date and time). Switch on *Wiederholen* for repeating tasks (e.g. daily water delivery). The due time is also needed for escalation.
7. Add attachments if needed, then **Hinzufügen** (or *Nächste(n) hinzufügen* to add another straight away).

All tasks for the hotel are in **Aufgaben → Dashboard für Aufgabenverwaltung**.

## 6. Checking the room plan (Zimmerplaner)

The *Zimmerplaner* shows every room as a row and every day as a column, so you can see at a glance which rooms are free, who is in which room, and which rooms are blocked.

**Open it: Empfang → Zimmerplaner** (also under *Favoriten*).

**Reading the plan**
- **Left column:** room number and type (e.g. *201 – SCL*) with its housekeeping status (CL clean, DI dirty, IN inspected, PU pickup). Small icons show room features.
- **Bars:** one per stay, labelled with the status and guest name. IH = in house, DI = due in, CO = checked out, OOO = out of order (grey bar, *Außer Betrieb*). Some bars carry a lock icon; open the booking to check whether the room is fixed (*Do Not Move*) before moving it.
- **Tagesstatistik row:** occupancy (*Bel.*) and rooms available (*Verf*) for each day. Click the arrow to expand it: *Ankünfte* (arrivals), *Abreisen* (departures), *Übernachtungen* (stay-overs), *Zugewiesene Zimmer* (assigned) and *Nicht zugewiesene Zimmer* (still to assign).
- **Today** is highlighted, with a time line (12:00, 15:00) for day-use and check-out times.

**Moving around**
- Date picker and ‹ › arrows at the top; **7 Tage / 14 Tage / 28 Tage** to change the range.
- *Woche* and *Tag* arrows on the left jump by week or day.
- Search box: guest name, room number or confirmation number.

**Click a bar** to open *Zimmer … | Buchungsdetails*: guest, membership, reservation number and status, arrival/departure times, nights, guests and room type. From there use **Reservierung bearbeiten** (edit reservation), or the note and task icons at the top.

**Filter** (narrow the plan down)
- *Reservierungen:* hide checked-out reservations, filter by reservation status or group.
- *Zimmer anzeigen:* room number, room status, room class, category, room type, max. occupants / adults / children, room location, floor (*Stockwerk*), room attributes and room conditions.
- *Löschen* clears all filters.

**Other buttons**
- **Nicht zugewiesene Reservierungen** – list of bookings without a room; assign them from here.
- **Flexible Zuweisung** – switch on to allow flexible room assignment.
- **+ OOO/OOS hinzufügen** – block a room. Only after agreeing it with housekeeping or the duty manager.

**Typical uses at reception**
1. A guest asks for an upgrade or a specific floor: filter by room type or *Stockwerk* and look for a free row for all nights of the stay.
2. A guest wants to extend: find their bar and check that the same room is free for the extra nights. If not, plan a room move.
3. Before the evening: expand *Tagesstatistik* and check *Nicht zugewiesene Zimmer* is 0 for today.

## 7. Checking availability

Use **Verfügbarkeitsanfrage** to quote a guest prices for given dates, and **Zimmertyp Verfügbarkeit** to see how many rooms of each type are left over the coming weeks.

**Quote a stay (Verfügbarkeitsanfrage)**
1. **Reservierungen → Verfügbarkeitsanfrage** (also in *Favoriten*).
2. Choose *Einzel* (one room), *Mehrzimmer* (several rooms) or *Gruppe*.
3. Set *Aufenthaltsdaten* (arrival – departure; nights update), *Erwachsene* and *Kinder*.
4. Optional under *Gast, Links, Promotionen*: the guest's profile, *Unternehmen* (company), *Reisebüro* (travel agent), *Buchende Person* (booker) and *Aktion* (promotion code). These can unlock special rates.
5. Click **Suchen**. *Anzeigen-Filter* narrows the results.
6. Results show tab **Zimmertyp** (grouped by room type, with its features, e.g. Safe, WiFi, Smart TV) or tab **Tarifplan** (grouped by rate). For each rate you see:
   - *Richtlinien* – policy icons (cancellation / guarantee); hover to read them
   - *Kaufelem.* – included extras (e.g. BFINC_FOO = breakfast)
   - *Verfügbar* – rooms left
   - *Preistyp* – e.g. per person, incl. tax, excl. fees
   - *Gesamtpreis* – total price for the stay
7. Example rates seen: *BRFFRO – Flexible Rate*, *BRFFBB – Frühstück inbegriffen*, *APNRRO – Jufa Sale*, *APNRBB – Jufa Sale mit Frühstück*, *MEFFRO – Jufa Friends*. Explain the difference (flexible vs. non-refundable, breakfast or not) to the guest.
8. To book, click **Reservieren** on the chosen rate. The arrow next to it offers *Reiseplan erstellen* (itinerary). Then complete the booking form (guest details and the required *Definitionen*) as in the main SOP, section 3.

**See the week ahead (Zimmertyp Verfügbarkeit)**
1. **Reservierungen → Zimmertyp Verfügbarkeit**.
2. Toggle **Verfügbarkeit** (rooms free) or **Belegung** (occupancy).
3. The top row shows availability % and rooms free in the house per day; below it one row per room type (e.g. SCL single, TCL double, TTR triple) with an OOS row each.
4. Red negative numbers (e.g. −5) mean that room type is **overbooked** that day. Do not sell it; tell the duty manager.
5. The room-type numbers are links: click one to drill into that day and room type.
6. Change what is counted with the dropdown: *Verfügbare Zimmer (physisch)* (physically free), *… inklusive Überbuchungsgrenze* (including the overbooking allowance) or *Zum Verkauf verfügbare Zimmer* (sellable).
7. *Filter* and *OOS einbeziehen* control whether out-of-service rooms are counted; *Filter leeren* resets.

**Quick check without leaving the desk:** the top of **Reservierungen → Reservierungs-Dashboard** shows rooms to sell and occupancy for each day.`;

/* ---------------------------------------------------------------------- */
const DESK_DE = `# Rezeption-SOP – Check-in-Abrechnung, Schlüssel, VIP, Notizen, Zimmerplan und Verfügbarkeit (Shiji)

## 1. Abrechnung beim Check-in

Bevor du *Einchecken* drückst, braucht jeder Gast eine Zahlungsart, und jede geteilte Abrechnung (Firma zahlt Zimmer, Gast zahlt Extras) muss als Abrechnungsanweisung eingerichtet sein. All das passiert im Fenster **Einchecken**.

**Check-in-Fenster öffnen**
1. **Empfang → Empfangs-Dashboard**, Kachel *Ankünfte*.
2. Auf den Check-in-Pfeil (→]) in der Zeile des Gastes klicken, oder Zeile ⋮ → *Einchecken* (Shortcut I).
3. Links prüfen: *Preisdetails* zeigt Tarifplan und Preis, *Saldo* den aktuellen Saldo, *Gesamtpreis* den Gesamtbetrag des Aufenthalts.

**Zahlungsart erfassen (Zahlungsmethode hinzufügen)**
1. **+ Zahlungsmethode hinzufügen** klicken.
2. *Zahlungsart auswählen* öffnen. Im Suchfeld tippen, um die 45 Möglichkeiten zu filtern. Die wichtigsten Gruppen:

| Zahlungsart in Shiji | Verwenden, wenn |
|---|---|
| Cash payment – Bar | der Gast bar zahlt |
| Debitor – Debitor | eine Firma oder Agentur später eine Rechnung bekommt (Debitoren) – nur mit Freigabe |
| Kreditkarte Online – IFC … (Visa, Mastercard, Amex, Maestro, EC Cash, V-Pay, Diners, JCB, China Union Pay) | die Karte über das angebundene Kartenterminal läuft |
| Zahlungslink – … (inkl. PayPal) | du dem Gast einen Zahlungslink schickst |
| Credit Card Offline – … | die Karte auf einem eigenständigen Terminal ohne Shiji-Anbindung läuft |

3. Die Art wählen und **Hinzufügen** klicken. *Abbrechen* schließt ohne Speichern.
4. Nie Kartennummern in Notizen, Kommentare oder Freitextfelder schreiben.

**Rechnung aufteilen (Abrechnungsanweisung hinzufügen)**

Verwenden, wenn Kosten an verschiedene Zahler gehen, z. B. Zimmer und Frühstück an die Firma, Minibar und Bar an den Gast.

1. **+ Abrechnungsanweisung hinzufügen** klicken. Das Fenster *Abrechnungsanweisung erstellen* öffnet sich.
2. **Codes festlegen:** + neben *Voreinstellungen und Transaktionscodes* klicken. Der Reiter *Voreinstellungen* bietet fertige Gruppen:
   - *Nur Logis* – nur Zimmer
   - *Logis alles (inkl. Sonstige, Stornierung, Noshow Gebühren etc.)* – alles rund ums Zimmer
   - *Logis und Minibar*
   - *Logis, F&B und Minibar*
   - *Übernachtung & Frühstück* – Zimmer und Frühstück
   - *Logis, F&B, Minibar und SPA*
   - *Alle Leistungen* – alle Kosten

   Rechts stehen die enthaltenen Transaktionscodes (z. B. 100-101 Logis Erlös Zimmer Indi). Im Reiter *Transaktionscodes* wählst du einzelne Codes. **Speichern** klicken.
3. **Ziel auswählen:**
   - *Folio-Fenster* – diese Kosten in ein anderes Fenster derselben Rechnung schicken (z. B. Fenster 2 für die Firmenrechnung).
   - *Anderes Konto* – auf ein anderes Konto schicken. Das *Zielkonto* nach Gastname, Zimmer, Kurzname oder Kontonummer suchen.
4. **Grenzen setzen** → *Datumsbereich*: die Umleitung bei Bedarf auf bestimmte Tage begrenzen. Kosten werden nach ihrem Buchungsdatum umgeleitet. *Nächste(n) hinzufügen* ergänzt einen weiteren Zeitraum.
5. **Erstellen** klicken.

Abrechnungsanweisungen kann man auch vor der Anreise in der Reservierung (Menü links *Abrechnungsanweisungen*) oder später in der Rechnung (⋮ → *Abrechnungsanweisungen*, Shortcut B) anlegen.

## 2. Die Rechnung (Abrechnung) beim Check-in

Direkt nach dem Check-in die Rechnung des Gastes öffnen und prüfen, ob die Zahlungsart gesetzt ist, die Folio-Fenster stimmen und Anzahlung oder Vorauszahlung gebucht sind.

**Rechnung öffnen**
- Aus der Reservierung: **O** dann **B**, oder ⋮ → *Abrechnung anzeigen*.
- Im Empfangs-Dashboard: das Kassen-Symbol in der Zeile des Gastes.
- Über **Kassenwesen → Kassenwesen-Dashboard**: nach Zimmer, Name, Konto- oder Rechnungsnummer suchen → Zeile ⋮ → *Abrechnung anzeigen* (Enter).

**Was du auf der Rechnung prüfst**
1. **Kopf:** Zimmer, *Res. Status* (IH = im Haus), Bestätigungsnummer, An- / Abreise, Nächte, verknüpfte Profile (Gast und Firma), *Tarifplan*, *Bruttotarifbetrag* und *Gesamtpreis des Aufenthalts*.
2. **Folio-Fenster** (nummerierte Reiter 1, 2, 3 …): Jedes Fenster ist eine eigene Rechnung. Prüfen, ob die Abrechnungsanweisungen aus Abschnitt 1 die Kosten ins richtige Fenster schicken. Mit **+** ein Fenster hinzufügen.
3. **Zahlungsart** in jedem Fenster: muss zu dem passen, was der Gast beim Check-in angegeben hat (z. B. *Cash payment – Bar*). Über das Feld oder **+ Hinzufügen** ändern.
4. **Rechnungslayout:** das Auswahlfeld (z. B. *Standard Invoice*).
5. **Saldo:** *Gesamtsaldo mit Steuern* unten.

**An der Kasse anmelden (Kassierer-Authentifizierung)**

Beim ersten Buchen oder Kassieren fragt Shiji nach:
- *Kassierernummer* – deine Kassennummer
- *Kassierergeheimnis* – deine persönliche Kassen-PIN (nie weitergeben)
- *Arbeitsstation* – der Platz, an dem du stehst

Dann **Bestätigen** klicken. Deine Kasse muss in **Kassenwesen → Kassiererstatus-Dashboard** geöffnet sein.

**Anzahlung oder Vorauszahlung annehmen**
1. Das richtige Folio-Fenster wählen.
2. **Zahlung** klicken. Hat das Fenster einen Saldo, heißt der Button **Begleichung**.
3. Zahlungsart und Betrag wählen und bestätigen.
4. Beleg drucken oder mailen.

**Leistung buchen** (z. B. Parken, Frühstück nicht in der Rate)
1. **Wird verbucht** klicken.
2. Artikel nach Code oder Beschreibung suchen, Menge und Preis setzen, bestätigen.

**Fehler korrigieren**
1. Die Buchungszeile ankreuzen.
2. **Aufheben** = stornieren. **Übertragen** = in ein anderes Fenster oder Konto verschieben. Im ⋮-Menü des Folios gibt es auch *Ausgewählte übertragen* und *Nur Zahlung* (Y).

**Nützliche Punkte im Rechnungsmenü** (⋮ oben rechts)
- *Proforma-Rechnung erzeugen* – Vorschau-Rechnung vor dem Check-out
- *Abrechnungsanweisungen* (B) – Abrechnungsanweisungen ändern
- *Tagesgebühren verbuchen* – heutige Zimmerkosten jetzt buchen
- *Online-Zahlung erstatten* – Online-Zahlung zurückerstatten
- *Kontoeinrichtung anzeigen/bearbeiten* – Kontoeinstellungen

Der Schalter **No Post** oben sperrt alle Buchungen auf diesen Gast (z. B. ein Gast, der nur bar zahlen darf).

## 3. Zimmerschlüssel erstellen

Schlüssel entstehen im Fenster *Schlüssel verwalten*, das du mit **K** oder über das ⋮-Menü öffnest, sobald der Gast eine Zimmernummer hat.

**Schlüsselfenster öffnen** (eine dieser Möglichkeiten):
- In der Reservierung: **K** drücken, oder ⋮ → **Schlüssel erstellen**.
- Im Empfangs-Dashboard oder Reservierungs-Dashboard: Zeile des Gastes ⋮ → *Schlüssel erstellen*.

**Schlüssel erstellen**
1. *Gast*, *Zimmernr.* und *Ausgegebene Schlüssel* (schon ausgegebene Karten) prüfen. Stimmt die Zimmernummer nicht, aufhören und zuerst das Zimmer korrigieren.
2. **Schlüssel angefordert:** die Kartenzahl mit − / + setzen. Meist eine pro erwachsener Person.
3. **Gültig ab / Gültig bis:** Shiji trägt jetzt und Abreisedatum und -uhrzeit ein. Nur ändern bei Late Check-out (*Gültig bis* verlängern) oder bei einem Schlüssel für später.
4. **Workstation:** den Codierer wählen, an dem du stehst – *WS01 – FO left* oder *WS02 – FO right*.
5. Eine leere Karte auf diesen Codierer legen.
6. Klicken:
   - **Neuen Schlüssel erstellen** – neuer Schlüssel. Beim Check-in, nach einem Zimmerwechsel oder bei verlorenem Schlüssel (die alten Karten funktionieren bei den meisten Schließsystemen dann nicht mehr).
   - **Schlüssel duplizieren** – eine weitere Kopie des aktuellen Schlüssels. Wenn eine zweite Person eine Karte braucht oder eine Karte nicht mehr geht; die bestehenden Karten funktionieren weiter.
7. Die Karte am Codierer testen, wenn er ein Lesegerät hat, dann in einer Schlüsselhülle übergeben – Zimmernummer innen auf die Hülle schreiben, nie auf die Karte.

**Schlüssel verloren:** vor dem neuen Schlüssel den Ausweis des Gastes mit der Reservierung abgleichen. Immer *Neuen Schlüssel erstellen*, nicht *duplizieren*.

**Zimmerwechsel:** nach dem *Zimmerwechsel* einen neuen Schlüssel für das neue Zimmer erstellen und die alten Karten einsammeln.

## 4. Gast als VIP markieren

Der VIP-Status gehört ins Gästeprofil: einmal dort setzen, und jede Reservierung dieses Gastes zeigt das schwarze **VIP**-Abzeichen.

**Bei einem bestehenden Gast**
1. Die Reservierung öffnen (oder die Zeile des Gastes in einem Dashboard).
2. **O** dann **P** drücken, auf den Namen des Gastes klicken oder ⋮ → *Profil anzeigen/bearbeiten*. Rechts öffnet sich *Individuelles Profil*.
3. In **Profildetails** das Auswahlfeld **VIP** öffnen und die Stufe wählen:

| Code | Bedeutung |
|---|---|
| - Keine - | Kein VIP-Status |
| VIP – VIP | VIP-Gast |
| INFL – Influential | Einflussreich / wichtig für den Ruf |
| KIDSONLY – Nur Kinder | Buchung nur für Kinder |
| CANFREE – Stornokostenfrei | Kostenfreie Stornierung |

4. **Speichern** klicken. Die Buttons *Abbrechen / Speichern* erscheinen unter dem Feld Profildetails, sobald du etwas änderst. *Abbrechen* macht die Änderung rückgängig.
5. Prüfen, ob das VIP-Abzeichen jetzt neben dem Namen steht.

**Bei einer neuen Reservierung:** in *Reservierung erstellen* oder *Walk In* das Feld **VIP** in den *Gast-Details* neben dem Titel setzen.

**Nach dem Markieren**
- Wünsche als *PRFN – Profilnotiz* (gilt für jeden Aufenthalt) oder *RESN – Reservierungsnotiz* (nur dieser Aufenthalt) erfassen. Siehe Abschnitt 5.
- Geburtstage oder Jahrestage mit **Besonderen Anlass hinzufügen** im Profil erfassen und eine Aufgabe wie *BDAY – Deliver Birthday Amenity* anlegen.
- *Präferenzen* prüfen (z. B. hohe Etage, extra Kissen, Champagner) und ein passendes Zimmer zuweisen. Das Check-in-Fenster warnt mit *Fehlende Attribute*, wenn das Zimmer nicht passt.
- Dienstleitung und Housekeeping zu Schichtbeginn über VIP-Anreisen informieren.

## 5. Notizen, Alarme und Aufgaben anlegen

Eine **Notiz** für Informationen, einen **Alarm** für etwas, das zu einem bestimmten Zeitpunkt aufpoppen muss (Check-in, Check-out, Abrechnung), und eine **Aufgabe** für etwas, das jemand bis zu einer Frist erledigen muss.

Alle drei gehen im Fenster *Einchecken* (drei Buttons unter der Gästekarte), über die Symbole oben in einer geöffneten Reservierung oder Rechnung oder über die Spalten *Anmerkungen / Aufgaben* in den Dashboards.

**Notiz (Anmerkung hinzufügen)**
1. **Anmerkung hinzufügen** klicken. Das Fenster *Anmerkungen* öffnet sich.
2. Den **Typ** wählen. Die an der Rezeption häufigsten:

| Code | Typ | Verwenden für |
|---|---|---|
| RESN | Reservierungsnotizen | Alles zu diesem Aufenthalt (späte Anreise, Feier) |
| PRFN | Profilnotizen | Was bei jedem Aufenthalt dieses Gastes gilt |
| HSKP | Housekeeping-Notizen | Wünsche ans Housekeeping (extra Kissen, kein Turndown) |
| CASH | Kassennotizen | Abrechnungsinfos (wer zahlt, vorausbezahlt) |
| DIET | Ernährung | Ernährungswünsche |
| GNRL | Allgemeine Notizen | Allgemeine Informationen |
| GRPN / BLOCK | Gruppenreservierungsnotizen / Gruppennotizen | Gruppenbuchungen |

3. Den Text unter **Inhalt** eingeben (max. 3.000 Zeichen).
4. **Global** nur ankreuzen, wenn deine Führungskraft sagt, dass die Notiz auch für andere Häuser gilt.
5. **Hinzufügen** klicken.

Shiji erinnert unter dem Textfeld: keine personenbezogenen Daten oder Kreditkartendaten in Freitext speichern.

**Alarm (Alarmsignal hinzufügen)**
1. **Alarmsignal hinzufügen** klicken. Das Fenster *Alerts* öffnet sich.
2. **Fläche:** wählen, wann der Alarm erscheint – *Check-In*, *Check-Out*, *Kassenwesen* (Abrechnung), *Reservierung* oder *Alle auswählen*.
3. Optional: **Vorlage anwenden** für einen fertigen Alarmtext.
4. **Titel** und die Nachricht unter **Inhalt** eingeben (fett, Listen und Links sind möglich).
5. **Hinzufügen** klicken.

Beispiel: Fläche *Check-Out*, Titel „Firma zahlt nur Zimmer“ – die Kollegin beim Check-out sieht es, bevor sie kassiert.

**Aufgabe (Aufgabe hinzufügen)**
1. **Aufgabe hinzufügen** klicken. Die *Aufgabenliste* zeigt offene (*Aktiv*) und erledigte (*Abgeschlossen*) Aufgaben dieser Reservierung.
2. **+ Aufgabe hinzufügen** klicken.
3. Eine Vorlage wählen, z. B. *BDAY – Deliver Birthday Amenity*, *CRIB – Setup baby crib*, *EXTB – Setup extra bed*, *EXTL – extra blankets*, *EXTP – extra pillow*, *EXTT – extra towels*. Oder **Benutzerdefinierte Aufgabe erstellen** für eine eigene Aufgabe.
4. Die Reservierungsdaten oben prüfen. *Änderungen verfolgen* eingeschaltet lassen.
5. *Name der Aufgabe*, *Aufgabentyp*, *Abteilung*, *Status* (z. B. TD – Zu erledigen) und *Priorität* (z. B. MED – Mittel) ausfüllen.
6. **Fälligkeitsdatum** und **-uhrzeit** setzen. *Wiederholen* für wiederkehrende Aufgaben einschalten (z. B. tägliche Wasserlieferung). Die Uhrzeit braucht es auch für die Eskalation.
7. Bei Bedarf Anhänge ergänzen, dann **Hinzufügen** (oder *Nächste(n) hinzufügen*, um gleich die nächste anzulegen).

Alle Aufgaben des Hotels stehen unter **Aufgaben → Dashboard für Aufgabenverwaltung**.

## 6. Den Zimmerplaner lesen

Der *Zimmerplaner* zeigt jedes Zimmer als Zeile und jeden Tag als Spalte – so siehst du auf einen Blick, welche Zimmer frei sind, wer in welchem Zimmer wohnt und welche Zimmer gesperrt sind.

**Öffnen: Empfang → Zimmerplaner** (auch unter *Favoriten*).

**Den Plan lesen**
- **Linke Spalte:** Zimmernummer und Typ (z. B. *201 – SCL*) mit Housekeeping-Status (CL sauber, DI schmutzig, IN inspiziert, PU Pickup). Kleine Symbole zeigen Zimmermerkmale.
- **Balken:** einer pro Aufenthalt, mit Status und Gastname. IH = im Haus, DI = Anreise, CO = ausgecheckt, OOO = außer Betrieb (grauer Balken, *Außer Betrieb*). Manche Balken tragen ein Schloss; dann die Buchung öffnen und prüfen, ob das Zimmer fest ist (*Do Not Move*), bevor du es verschiebst.
- **Zeile Tagesstatistik:** Belegung (*Bel.*) und freie Zimmer (*Verf*) pro Tag. Mit dem Pfeil aufklappen: *Ankünfte*, *Abreisen*, *Übernachtungen* (Bleibegäste), *Zugewiesene Zimmer* und *Nicht zugewiesene Zimmer* (noch zuzuweisen).
- **Heute** ist hervorgehoben, mit einer Zeitlinie (12:00, 15:00) für Tagesnutzung und Check-out-Zeiten.

**Navigieren**
- Datumsauswahl und ‹ ›-Pfeile oben; **7 Tage / 14 Tage / 28 Tage** ändert den Zeitraum.
- Die Pfeile *Woche* und *Tag* links springen wochen- oder tageweise.
- Suchfeld: Gastname, Zimmernummer oder Bestätigungsnummer.

**Auf einen Balken klicken** öffnet *Zimmer … | Buchungsdetails*: Gast, Mitgliedschaft, Reservierungsnummer und -status, An- und Abreisezeiten, Nächte, Gäste und Zimmertyp. Von dort **Reservierung bearbeiten** oder die Notiz- und Aufgaben-Symbole oben nutzen.

**Filter** (Plan eingrenzen)
- *Reservierungen:* ausgecheckte Reservierungen ausblenden, nach Reservierungsstatus oder Gruppe filtern.
- *Zimmer anzeigen:* Zimmernummer, Zimmerstatus, Zimmerklasse, Kategorie, Zimmertyp, max. Personen / Erwachsene / Kinder, Lage, Etage (*Stockwerk*), Zimmerattribute und Zimmerzustand.
- *Löschen* setzt alle Filter zurück.

**Weitere Buttons**
- **Nicht zugewiesene Reservierungen** – Liste der Buchungen ohne Zimmer; von hier zuweisen.
- **Flexible Zuweisung** – einschalten, um flexible Zimmerzuweisung zu erlauben.
- **+ OOO/OOS hinzufügen** – ein Zimmer sperren. Nur nach Absprache mit Housekeeping oder Dienstleitung.

**Typische Fälle an der Rezeption**
1. Ein Gast wünscht ein Upgrade oder eine bestimmte Etage: nach Zimmertyp oder *Stockwerk* filtern und eine Zeile suchen, die alle Nächte frei ist.
2. Ein Gast möchte verlängern: seinen Balken suchen und prüfen, ob dasselbe Zimmer für die zusätzlichen Nächte frei ist. Wenn nicht, einen Zimmerwechsel planen.
3. Vor dem Abend: *Tagesstatistik* aufklappen und prüfen, dass *Nicht zugewiesene Zimmer* für heute 0 ist.

## 7. Verfügbarkeit prüfen

Mit der **Verfügbarkeitsanfrage** nennst du einem Gast Preise für bestimmte Daten, mit **Zimmertyp Verfügbarkeit** siehst du, wie viele Zimmer jedes Typs in den nächsten Wochen noch frei sind.

**Einen Aufenthalt anbieten (Verfügbarkeitsanfrage)**
1. **Reservierungen → Verfügbarkeitsanfrage** (auch unter *Favoriten*).
2. *Einzel* (ein Zimmer), *Mehrzimmer* (mehrere Zimmer) oder *Gruppe* wählen.
3. *Aufenthaltsdaten* (Anreise – Abreise; die Nächte passen sich an), *Erwachsene* und *Kinder* setzen.
4. Optional unter *Gast, Links, Promotionen*: Profil des Gastes, *Unternehmen*, *Reisebüro*, *Buchende Person* und *Aktion* (Aktionscode). Damit lassen sich Sonderraten freischalten.
5. **Suchen** klicken. *Anzeigen-Filter* grenzt die Ergebnisse ein.
6. Die Ergebnisse zeigen den Reiter **Zimmertyp** (nach Zimmertyp, mit Merkmalen wie Safe, WLAN, Smart TV) oder den Reiter **Tarifplan** (nach Rate). Pro Rate siehst du:
   - *Richtlinien* – Symbole für Storno- und Garantiebedingungen; mit der Maus darüberfahren zum Lesen
   - *Kaufelem.* – enthaltene Extras (z. B. BFINC_FOO = Frühstück)
   - *Verfügbar* – freie Zimmer
   - *Preistyp* – z. B. pro Person, inkl. Steuern, ohne Gebühren
   - *Gesamtpreis* – Gesamtpreis des Aufenthalts
7. Beispielraten: *BRFFRO – Flexible Rate*, *BRFFBB – Frühstück inbegriffen*, *APNRRO – Jufa Sale*, *APNRBB – Jufa Sale mit Frühstück*, *MEFFRO – Jufa Friends*. Dem Gast den Unterschied erklären (flexibel oder nicht stornierbar, mit oder ohne Frühstück).
8. Zum Buchen bei der gewählten Rate **Reservieren** klicken. Der Pfeil daneben bietet *Reiseplan erstellen*. Dann das Buchungsformular (Gastdaten und die Pflicht-*Definitionen*) wie in der Haupt-SOP, Abschnitt 3, ausfüllen.

**Die nächsten Wochen sehen (Zimmertyp Verfügbarkeit)**
1. **Reservierungen → Zimmertyp Verfügbarkeit**.
2. Zwischen **Verfügbarkeit** (freie Zimmer) und **Belegung** umschalten.
3. Die oberste Zeile zeigt Verfügbarkeit in % und freie Zimmer im Haus pro Tag; darunter eine Zeile pro Zimmertyp (z. B. SCL Einzel, TCL Doppel, TTR Dreibett) mit je einer OOS-Zeile.
4. Rote negative Zahlen (z. B. −5) heißen, dass dieser Zimmertyp an dem Tag **überbucht** ist. Nicht verkaufen; die Dienstleitung informieren.
5. Die Zahlen pro Zimmertyp sind Links: anklicken, um diesen Tag und Zimmertyp zu öffnen.
6. Über das Auswahlfeld ändern, was gezählt wird: *Verfügbare Zimmer (physisch)*, *… inklusive Überbuchungsgrenze* oder *Zum Verkauf verfügbare Zimmer*.
7. *Filter* und *OOS einbeziehen* steuern, ob Zimmer außer Service mitgezählt werden; *Filter leeren* setzt zurück.

**Schneller Blick, ohne den Platz zu verlassen:** oben im **Reservierungen → Reservierungs-Dashboard** stehen die verkaufbaren Zimmer und die Belegung pro Tag.`;

/* ---------- added in the second SOP versions (Dec 2026): reports; children, baby cots and extras ---------- */
const REPORTS_EN = `

## 15. Reports (Berichte)

All reports are in **Berichte → Bericht-Dashboard**: 216 reports, sorted into folders on the left and searchable by name or code (e.g. *SYS_RES_002*). Reception needs about fifteen of them; the rest are for finance, revenue and sales.

### Run and print a report
1. **Berichte → Bericht-Dashboard**.
2. Find the report: type its name or code in the search bar, or open a folder on the left (*Arrival Reports, In-House Reports, Departure Reports, Group Reports, Housekeeping Reports, Financial Reports, End of Day Reports, Forecasts & Statistics, Meeting & Events* …).
3. Click the eye (**Vorschau**) to set the parameters and see it on screen, or the lightning bolt (**Erzeugen**) to create the file.
4. In **Bericht erzeugen**:
   - **Dateityp:** *Pdf* to print, *Xls* or *Csv* for Excel, also *Docx*, *Html*, *Txt*
   - **Parameter:** date or date range, gross/net, filters (room type, group code, transaction group …)
   - **Output:** switch on *Drucken* (print), *Herunterladen* (download) and/or *E-Mail*
5. Click **Erzeugen**. The list shows who ran it last, when, and whether it worked (*Letzter Status: Erfolg*). Problems: **Berichte → Protokoll der Berichtsausführung**.
6. Reports you need every day can be bundled in **Batch-Berichte** or set to run automatically in the **Berichtsplaner** (ask your manager to set these up).

### The most important reports for reception

| When | Report | Code | Why |
|---|---|---|---|
| Start of shift | House Status | SYS_RES_050 | Occupancy, arrivals, departures, rooms to sell |
| Start of shift | Arrivals Report / Detailed | SYS_RES_002 / 001 | Today's arrivals with room, rate, notes |
| Start of shift | Departures Report / Detailed | SYS_RES_022 / 021 | Today's departures |
| Start of shift | In-House VIP Report | SYS_RES_013 | VIPs in the house |
| Start of shift | Special Needs Guests / Preferences Report | SYS_RES_003 / 006 | Baby cots, accessibility, wishes |
| Morning | Breakfast Report | SYS_RES_038 | Breakfast numbers for the kitchen |
| Morning | Housekeeping Room Status | SYS_HSK_200 | Room status for housekeeping |
| Emergency / fire list | In-House Guest Report | SYS_RES_012 | Everyone in the house, by room |
| Groups | Group Rooming List | SYS_GRP_006 | Names and rooms of a group |
| Meetings | Event List Report / Daily Operations Report | SYS_MEV_001 / 019 | Today's events, rooms, times |
| End of shift | Daily Cashier Summary Report | SYS_FIN_113 | Your takings per payment type |
| End of shift | Cashier Audit | SYS_FIN_116 | Check of cashier postings |
| Night | Open Balance Report | SYS_FIN_101 | Guests with open balances |
| Night | No Show Reservations Report | SYS_RES_037 | No-shows to charge or follow up |
| Daily for management | Manager Report Summary | SYS_MGR_001 | Occupancy, ADR, RevPAR, revenue for the day (with last year and 7-day forecast) |
| Monthly / city tax | City Tax Report / Hamburg City Tax | SYS_FIN_114 / CUS_GER_001 | City tax owed |

### Food & beverage revenue for a month
Use **Journal by Transaction Code per Day** (*SYS_FIN_111*):
1. Search "Journal by Transaction Code" → **Erzeugen**.
2. *From Date* = first day of the month, *To Date* = last day of the month.
3. *Transaction Group* = **FAB – Food & Beverage** (add **MAE – Meeting & Events** if conference catering should count).
4. Choose *Gross* or *Net*; switch on *Show Totals Only* for one total per code instead of every posting.
5. *Dateityp Xls* if you want to compare months in Excel, *Pdf* to print.

Run it once per month, or once for a whole year and compare in Excel. **Summary by Transaction Code** (*SYS_FIN_112*, one date, filter FAB) gives a quick summary for a single date; *Include Last Year* adds the previous year for comparison. The *Manager Report Summary* also shows revenue for management, but use the journal for exact F&B figures.`;

const REPORTS_DE = `

## 15. Berichte

Alle Berichte findest du unter **Berichte → Bericht-Dashboard**: 216 Berichte, links in Ordnern sortiert und nach Name oder Code suchbar (z. B. *SYS_RES_002*). Die Rezeption braucht etwa fünfzehn davon; die übrigen sind für Finanzen, Revenue und Verkauf.

### Einen Bericht erzeugen und drucken
1. **Berichte → Bericht-Dashboard**.
2. Bericht finden: Name oder Code in die Suchleiste tippen oder links einen Ordner öffnen (*Arrival Reports, In-House Reports, Departure Reports, Group Reports, Housekeeping Reports, Financial Reports, End of Day Reports, Forecasts & Statistics, Meeting & Events* …).
3. Auf das Auge (**Vorschau**) klicken, um die Parameter zu setzen und den Bericht am Bildschirm zu sehen, oder auf den Blitz (**Erzeugen**), um die Datei zu erstellen.
4. In **Bericht erzeugen**:
   - **Dateityp:** *Pdf* zum Drucken, *Xls* oder *Csv* für Excel, außerdem *Docx*, *Html*, *Txt*
   - **Parameter:** Datum oder Zeitraum, brutto/netto, Filter (Zimmertyp, Gruppencode, Transaktionsgruppe …)
   - **Ausgabe:** *Drucken*, *Herunterladen* und/oder *E-Mail* einschalten
5. Auf **Erzeugen** klicken. Die Liste zeigt, wer den Bericht zuletzt erzeugt hat, wann und ob es geklappt hat (*Letzter Status: Erfolg*). Bei Problemen: **Berichte → Protokoll der Berichtsausführung**.
6. Berichte, die du jeden Tag brauchst, lassen sich in **Batch-Berichte** bündeln oder im **Berichtsplaner** automatisch erzeugen (das richtet die Führungskraft ein).

### Die wichtigsten Berichte für die Rezeption

| Wann | Bericht | Code | Wofür |
|---|---|---|---|
| Schichtbeginn | House Status | SYS_RES_050 | Belegung, Anreisen, Abreisen, verkaufbare Zimmer |
| Schichtbeginn | Arrivals Report / Detailed | SYS_RES_002 / 001 | Heutige Anreisen mit Zimmer, Rate, Notizen |
| Schichtbeginn | Departures Report / Detailed | SYS_RES_022 / 021 | Heutige Abreisen |
| Schichtbeginn | In-House VIP Report | SYS_RES_013 | VIPs im Haus |
| Schichtbeginn | Special Needs Guests / Preferences Report | SYS_RES_003 / 006 | Babybetten, Barrierefreiheit, Wünsche |
| Morgens | Breakfast Report | SYS_RES_038 | Frühstückszahlen für die Küche |
| Morgens | Housekeeping Room Status | SYS_HSK_200 | Zimmerstatus für das Housekeeping |
| Notfall- / Brandliste | In-House Guest Report | SYS_RES_012 | Alle Gäste im Haus, nach Zimmer |
| Gruppen | Group Rooming List | SYS_GRP_006 | Namen und Zimmer einer Gruppe |
| Tagungen | Event List Report / Daily Operations Report | SYS_MEV_001 / 019 | Heutige Events, Räume, Zeiten |
| Schichtende | Daily Cashier Summary Report | SYS_FIN_113 | Deine Einnahmen je Zahlungsart |
| Schichtende | Cashier Audit | SYS_FIN_116 | Prüfung der Kassenbuchungen |
| Nachts | Open Balance Report | SYS_FIN_101 | Gäste mit offenem Saldo |
| Nachts | No Show Reservations Report | SYS_RES_037 | No-Shows zum Belasten oder Nachfassen |
| Täglich für die Leitung | Manager Report Summary | SYS_MGR_001 | Belegung, ADR, RevPAR, Umsatz des Tages (mit Vorjahr und 7-Tage-Prognose) |
| Monatlich / Ortstaxe | City Tax Report / Hamburg City Tax | SYS_FIN_114 / CUS_GER_001 | Geschuldete Ortstaxe |

### F&B-Umsatz eines Monats
Nimm **Journal by Transaction Code per Day** (*SYS_FIN_111*):
1. „Journal by Transaction Code“ suchen → **Erzeugen**.
2. *From Date* = erster Tag des Monats, *To Date* = letzter Tag des Monats.
3. *Transaction Group* = **FAB – Food & Beverage** (dazu **MAE – Meeting & Events**, wenn Tagungsverpflegung mitzählen soll).
4. *Gross* oder *Net* wählen; *Show Totals Only* einschalten, dann gibt es eine Summe je Code statt jeder einzelnen Buchung.
5. *Dateityp Xls*, wenn du Monate in Excel vergleichen willst, *Pdf* zum Drucken.

Einmal pro Monat erzeugen – oder einmal für das ganze Jahr und in Excel vergleichen. **Summary by Transaction Code** (*SYS_FIN_112*, ein Datum, Filter FAB) gibt eine schnelle Übersicht für einen einzelnen Tag; *Include Last Year* zeigt das Vorjahr zum Vergleich. Der *Manager Report Summary* zeigt der Leitung ebenfalls Umsätze – für genaue F&B-Zahlen aber das Journal nehmen.`;

const KIDS_EN = `

## 8. Children, infants, baby cots, housekeeping notes and breakfast extras

Children are added with their age range in *Details zum Aufenthalt*; a baby cot is booked as a stock-controlled **Purchase Element** plus a housekeeping preference or task; breakfast added later is also a Purchase Element.

### Add a child or infant
1. Open the reservation → **Details zum Aufenthalt**.
2. Click **+** next to **Kinder** (children).
3. A new field **Fälligkeitsbereich der Kinder** appears (Shiji's label for the children's age range). Click its **+**.
4. Set the number per age range and click **Bestätigen**:
   - **Kind** – 4 to 14 years
   - **Infant** – 0 to 3 years (babies)
5. Watch for a red **Max. Gesamtbelegung** message: the room type is full (e.g. a single room allows only 1 person). Change to a bigger room type (e.g. *TCL* double, *FAM* family) **before** saving.
6. Save the reservation and check the new price – child rates depend on the rate plan.
7. Add the child's name under **Begleitende Gäste** (accompanying guests) if your hotel records it.

### Book a baby cot (Babybett)
Do all three steps so the cot is reserved, prepared and visible to everyone:
1. **Reserve it from stock:** left menu **Purchase Elements → Hinzufügen** → Typ **ACCBBDI – Babybett-Inventar** (0,00 EUR, per reservation, marked *Inventarartikel*; the number shown, e.g. 8, is the stock). Set *Menge* 1, *Verbuchen auf* and *Tage* (see breakfast steps below), **Speichern**. If stock is 0, tell the duty manager.
2. **Tell housekeeping:** **Präferenzen** → switch off *Nur Ausgewählte anzeigen* → search "Baby" → tick **Baby cot** (under *Reinigungsvorlieben*). It then shows on the housekeeping dashboard.
3. **Make it happen on arrival day:** add a task with template **CRIB – Setup baby crib** (task icon → **+ Aufgabe hinzufügen**), due before the guest's ETA.

An **extra bed** works the same way with **ACCEBI – Lagerbestand für zusätzliche Betten** (60,00 EUR per reservation, from stock) and the task **EXTB – Setup extra bed**.

### Housekeeping notes
1. Click the note icon on the reservation (or **Anmerkung hinzufügen** on the check-in screen).
2. Typ = **HSKP – Housekeeping-Notizen**.
3. Write a short, clear instruction, e.g. "Baby cot + 2 extra towels, room ready by 14:00". No personal or health details in free text.
4. **Hinzufügen**.
5. For something that must be done at a time, also create a **task** (e.g. *EXTT – Deliver Extra towels*) – a note informs, a task gets ticked off.
6. For something true on every stay (e.g. always allergy-free pillows), use **Präferenzen** or a **PRFN – Profilnotiz** instead.

### Add breakfast (or another extra) to a reservation – Purchase Elements
1. Open the reservation → left menu **Purchase Elements → Hinzufügen**.
2. **Typ:** choose the extra. Available at this hotel:

| Code | Extra | Price | Charged |
|---|---|---|---|
| BFPRE_FOO | Frühstück vorgebucht (food part) | 10,00 EUR | per person |
| BFPRE_BEV | Frühstück vorgebucht (drinks part) | 5,00 EUR | per person |
| BFCMP / BF_ARRFREE | Breakfast free of charge | 0,00 EUR | per person |
| HALFB_FOO / HALFB_BEV | Halbpension (half board) | 16,00 / 7,00 EUR | per person |
| HB_EXTRA | Abendessen Zubuchung (dinner add-on) | 18,00 EUR | per person |
| LU_SCHEAN | Lunch School Add-on Arrival | 9,50 EUR | per person |
| ACCEC / ACCLC | Early check-in / late check-out | 50,00 / 80,00 EUR | per reservation |
| ASBIKE | Fahrradverleih (bike hire) | 30,00 EUR | per reservation |
| ACCBBDI / ACCEBI | Baby cot / extra bed (from stock) | 0,00 / 60,00 EUR | per reservation |

3. Breakfast is split into a food and a drinks code (FOO + BEV = 15,00 EUR per person). Add **both** unless your hotel says otherwise.
4. **Menge:** number of people (for per-person items) or items.
5. **Verbuchen auf** (when to charge): *Jeden Tag* (every day), *Ankunft* (arrival day only), *Abreise* (departure day only) or *Beliebiger Tag* (days you choose).
6. **Tage:** check or pick the dates.
7. **Speichern**. *Nächste(n) hinzufügen* adds another extra straight away (e.g. the BEV after the FOO).
8. Check *Preisdetails* and the forecast total at the bottom, and tell the guest the new price.

If the rate already includes breakfast (e.g. *BRFFBB – Frühstück inbegriffen*), do not add it again. For a whole group, add the extra from the rooming list (→ *Ausgewählte Reservierungen bearbeiten*) or on the group's Purchase Elements.`;

const KIDS_DE = `

## 8. Kinder, Babys, Babybetten, Housekeeping-Notizen und Frühstück als Extra

Kinder werden mit ihrer Altersgruppe in *Details zum Aufenthalt* eingetragen; ein Babybett wird als lagergeführtes **Purchase Element** gebucht, dazu eine Housekeeping-Präferenz oder Aufgabe; Frühstück, das später dazukommt, ist ebenfalls ein Purchase Element.

### Ein Kind oder Baby hinzufügen
1. Reservierung öffnen → **Details zum Aufenthalt**.
2. Auf **+** neben **Kinder** klicken.
3. Ein neues Feld **Fälligkeitsbereich der Kinder** erscheint (so nennt Shiji die Altersgruppen der Kinder). Auf sein **+** klicken.
4. Anzahl je Altersgruppe eintragen und **Bestätigen**:
   - **Kind** – 4 bis 14 Jahre
   - **Infant** – 0 bis 3 Jahre (Babys)
5. Auf eine rote Meldung **Max. Gesamtbelegung** achten: Der Zimmertyp ist voll (z. B. ein Einzelzimmer erlaubt nur 1 Person). **Vor** dem Speichern auf einen größeren Zimmertyp wechseln (z. B. *TCL* Doppelzimmer, *FAM* Familienzimmer).
6. Reservierung speichern und den neuen Preis prüfen – Kinderpreise hängen vom Tarifplan ab.
7. Den Namen des Kindes unter **Begleitende Gäste** eintragen, wenn dein Haus das erfasst.

### Ein Babybett buchen
Alle drei Schritte machen, damit das Bett reserviert, vorbereitet und für alle sichtbar ist:
1. **Aus dem Lager reservieren:** links **Purchase Elements → Hinzufügen** → Typ **ACCBBDI – Babybett-Inventar** (0,00 EUR, pro Reservierung, als *Inventarartikel* markiert; die angezeigte Zahl, z. B. 8, ist der Bestand). *Menge* 1, *Verbuchen auf* und *Tage* setzen (siehe Frühstück unten), **Speichern**. Ist der Bestand 0, die Dienstleitung informieren.
2. **Housekeeping informieren:** **Präferenzen** → *Nur Ausgewählte anzeigen* ausschalten → „Baby“ suchen → **Baby cot** anhaken (unter *Reinigungsvorlieben*). Dann erscheint es im Housekeeping-Dashboard.
3. **Am Anreisetag umsetzen:** eine Aufgabe mit der Vorlage **CRIB – Setup baby crib** anlegen (Aufgaben-Symbol → **+ Aufgabe hinzufügen**), fällig vor der Ankunftszeit des Gastes.

Ein **Zustellbett** funktioniert genauso mit **ACCEBI – Lagerbestand für zusätzliche Betten** (60,00 EUR pro Reservierung, aus dem Lager) und der Aufgabe **EXTB – Setup extra bed**.

### Housekeeping-Notizen
1. Auf das Notiz-Symbol der Reservierung klicken (oder **Anmerkung hinzufügen** im Check-in-Fenster).
2. Typ = **HSKP – Housekeeping-Notizen**.
3. Eine kurze, klare Anweisung schreiben, z. B. „Babybett + 2 extra Handtücher, Zimmer fertig bis 14:00“. Keine persönlichen oder Gesundheitsdaten in den Freitext.
4. **Hinzufügen**.
5. Muss etwas zu einer bestimmten Zeit erledigt werden, zusätzlich eine **Aufgabe** anlegen (z. B. *EXTT – Deliver Extra towels*) – eine Notiz informiert, eine Aufgabe wird abgehakt.
6. Gilt etwas bei jedem Aufenthalt (z. B. immer allergikerfreundliche Kissen), stattdessen **Präferenzen** oder eine **PRFN – Profilnotiz** nutzen.

### Frühstück (oder ein anderes Extra) zu einer Reservierung hinzufügen – Purchase Elements
1. Reservierung öffnen → links **Purchase Elements → Hinzufügen**.
2. **Typ:** das Extra wählen. In diesem Haus verfügbar:

| Code | Extra | Preis | Berechnet |
|---|---|---|---|
| BFPRE_FOO | Frühstück vorgebucht (Speisen) | 10,00 EUR | pro Person |
| BFPRE_BEV | Frühstück vorgebucht (Getränke) | 5,00 EUR | pro Person |
| BFCMP / BF_ARRFREE | Frühstück kostenlos | 0,00 EUR | pro Person |
| HALFB_FOO / HALFB_BEV | Halbpension | 16,00 / 7,00 EUR | pro Person |
| HB_EXTRA | Abendessen Zubuchung | 18,00 EUR | pro Person |
| LU_SCHEAN | Lunch School Add-on Arrival (Mittagessen Schule am Anreisetag) | 9,50 EUR | pro Person |
| ACCEC / ACCLC | Früher Check-in / später Check-out | 50,00 / 80,00 EUR | pro Reservierung |
| ASBIKE | Fahrradverleih | 30,00 EUR | pro Reservierung |
| ACCBBDI / ACCEBI | Babybett / Zustellbett (aus dem Lager) | 0,00 / 60,00 EUR | pro Reservierung |

3. Frühstück ist in einen Speisen- und einen Getränke-Code geteilt (FOO + BEV = 15,00 EUR pro Person). **Beide** hinzufügen, außer dein Haus regelt es anders.
4. **Menge:** Anzahl Personen (bei Leistungen pro Person) oder Stück.
5. **Verbuchen auf** (wann berechnet wird): *Jeden Tag*, *Ankunft* (nur am Anreisetag), *Abreise* (nur am Abreisetag) oder *Beliebiger Tag* (Tage, die du wählst).
6. **Tage:** Daten prüfen oder auswählen.
7. **Speichern**. *Nächste(n) hinzufügen* fügt gleich das nächste Extra hinzu (z. B. BEV nach FOO).
8. *Preisdetails* und die Gesamtkosten unten prüfen und dem Gast den neuen Preis nennen.

Ist Frühstück schon in der Rate enthalten (z. B. *BRFFBB – Frühstück inbegriffen*), nicht noch einmal hinzufügen. Für eine ganze Gruppe das Extra über die Zimmerliste (→ *Ausgewählte Reservierungen bearbeiten*) oder bei den Purchase Elements der Gruppe hinzufügen.`;

/* ====================================================================== */
const PAGES = [
  { key: 'sop-shiji', order: 1, category: 'Shiji / Daylight PMS', requireRead: true, departments: [],
    title: T('Rezeption-SOP: Shiji Daylight PMS', 'Reception SOP: Shiji Daylight PMS'), body: T(MAIN_DE + REPORTS_DE, MAIN_EN + REPORTS_EN) },
  { key: 'sop-shiji-desk', order: 2, category: 'Shiji / Daylight PMS', requireRead: true, departments: [],
    title: T('Rezeption-SOP: Check-in-Abrechnung, Schlüssel, VIP, Notizen, Zimmerplan & Verfügbarkeit', 'Reception SOP: check-in billing, keys, VIP, notes, room plan & availability'), body: T(DESK_DE + KIDS_DE, DESK_EN + KIDS_EN) },
];
const wiki = () => PAGES.map(p => ({ ...p, body: { ...p.body } }));

/* ---------- lessons for the Shiji course ---------- */
const lesson = (de, en, why, steps, ref) => ({
  key: null,
  title: T(de, en),
  body: T(`# ${de}\n\n**Warum das wichtig ist:** ${why[0]}\n\n## Schritte\n${steps.map((s, i) => `${i + 1}. ${s[0]}`).join('\n')}\n\nAlles im Detail im Wiki: *${ref[0]}*.`,
    `# ${en}\n\n**Why it matters:** ${why[1]}\n\n## Steps\n${steps.map((s, i) => `${i + 1}. ${s[1]}`).join('\n')}\n\nAll the details in the wiki: *${ref[1]}*.`),
});
const REF_MAIN = [PAGES[0].title.de, PAGES[0].title.en], REF_DESK = [PAGES[1].title.de, PAGES[1].title.en];
const lessons = () => [
  lesson('Modul 7: Der Tag am Empfang laut SOP', 'Module 7: The day at the desk by the SOP',
    ['Die SOP legt fest, wo du klickst – vom Schichtbeginn bis zum Tagesabschluss. Wer sie kennt, arbeitet sicher und gleich wie das ganze Team.', 'The SOP sets where you click – from the start of the shift to the day close. Knowing it means you work safely and the same way as the whole team.'],
    [
      ['Schichtbeginn: eigener Login, **Kassenwesen → Kassiererstatus-Dashboard** → deine Kasse auf **Offen**, dann **Status-Dashboard des Hotels** und **Empfangs-Dashboard** (Ankünfte, In-House, Abreisen, Housekeeping).', 'Start of shift: your own login, **Kassenwesen → Kassiererstatus-Dashboard** → set your cashier to **Offen**, then the **Status-Dashboard des Hotels** and the **Empfangs-Dashboard** (Ankünfte, In-House, Abreisen, Housekeeping).'],
      ['Reservierung: zuerst Verfügbarkeit, dann **Reservierung erstellen** (N dann R) – erst suchen, dann neues Profil. Die vier **Definitionen** (Garantietyp, Marktsegment, Kanal, Quelle) sind Pflicht.', 'Reservation: availability first, then **Reservierung erstellen** (N then R) – search first, then a new profile. The four **Definitionen** (guarantee type, market segment, channel, source) are mandatory.'],
      ['Check-in: **Einchecken** (I) im Empfangs-Dashboard, Fenster von oben nach unten: Gästekarte, Gast-ID, Zimmer (nur **Sauber** oder **Inspiziert**), Zahlungsmethode, Abrechnungsanweisung, Registrierungskarte. Dann **Schlüssel erstellen** (K).', 'Check-in: **Einchecken** (I) on the Empfangs-Dashboard, screen top to bottom: guest card, Gast-ID, room (only **Sauber** or **Inspiziert**), payment method, billing instruction, registration card. Then **Schlüssel erstellen** (K).'],
      ['Zimmer nicht fertig: **Zur Warteschlange hinzufügen**, Gepäck aufbewahren, Handynummer notieren. Falsch eingecheckt: In-House-Zeile ⋮ → **Check-In der Reservierung rückgängig machen** und Dienstleitung informieren.', 'Room not ready: **Zur Warteschlange hinzufügen**, store luggage, note the mobile number. Checked in by mistake: In-House row ⋮ → **Check-In der Reservierung rückgängig machen** and tell the duty manager.'],
      ['Abrechnung: **Wird verbucht** = Leistung buchen, **Zahlung/Begleichung** = kassieren, **Aufheben** = stornieren, **Übertragen** = verschieben. Korrekturen nach dem Tagesabschluss nur mit der Dienstleitung.', 'Billing: **Wird verbucht** = post a charge, **Zahlung/Begleichung** = take payment, **Aufheben** = void, **Übertragen** = transfer. Corrections after the day close only with the duty manager.'],
      ['Check-out: Kachel **Abreisen**, Kassen-Symbol, späte Leistungen buchen, jedes Folio-Fenster durchgehen, kassieren bis **Gesamtsaldo mit Steuern** 0,00 EUR, Rechnung, **Auschecken**. Offenes Konto nur mit Freigabe.', 'Check-out: **Abreisen** tile, till icon, post late charges, go through every folio window, take payment until **Gesamtsaldo mit Steuern** is 0.00 EUR, invoice, **Auschecken**. Open account only with approval.'],
      ['Schichtende: Bargeld mit dem *Saldo* im Kassiererstatus-Dashboard vergleichen, Kasse **Schließen**, Aufgaben, Notizen und VIPs übergeben.', 'End of shift: compare your cash with the *Saldo* in the Kassiererstatus-Dashboard, **Schließen** your cashier, hand over tasks, notes and VIPs.'],
      ['Tagesabschluss: **Bereitschaft prüfen** → jedes rote Problem lösen → **Erneut prüfen** → **Tagesabschluss starten**. Nie mit offenem Problem starten.', 'Night audit: **Bereitschaft prüfen** → solve every red problem → **Erneut prüfen** → **Tagesabschluss starten**. Never start with a problem open.'],
    ], REF_MAIN),
  lesson('Modul 8: Abrechnung beim Check-in, Schlüssel, VIP, Notizen & Zimmerplan', 'Module 8: Check-in billing, keys, VIP, notes & room plan',
    ['Fehler bei Zahlungsart, Schlüssel oder Notizen merkt der Gast sofort – und sie kosten das Hotel Geld.', 'Mistakes with the payment type, keys or notes are noticed by the guest at once – and they cost the hotel money.'],
    [
      ['Vor dem Einchecken: **+ Zahlungsmethode hinzufügen** (z. B. *Kreditkarte Online – IFC* über das Terminal, *Debitor* nur mit Freigabe). Nie Kartennummern in Notizen schreiben.', 'Before checking in: **+ Zahlungsmethode hinzufügen** (e.g. *Kreditkarte Online – IFC* through the terminal, *Debitor* only if approved). Never type card numbers into notes.'],
      ['Geteilte Rechnung: **+ Abrechnungsanweisung hinzufügen** → Voreinstellung (z. B. *Übernachtung & Frühstück*) → Ziel *Folio-Fenster* oder *Anderes Konto* → **Erstellen**.', 'Split bill: **+ Abrechnungsanweisung hinzufügen** → preset (e.g. *Übernachtung & Frühstück*) → target *Folio-Fenster* or *Anderes Konto* → **Erstellen**.'],
      ['Nach dem Check-in die Rechnung öffnen (O dann B) und Folio-Fenster, Zahlungsart je Fenster und Saldo prüfen.', 'After check-in open the bill (O then B) and check the folio windows, the payment type per window and the balance.'],
      ['Schlüssel (K): Zimmernummer prüfen, Anzahl Karten, Gültigkeit, Codierer *WS01* oder *WS02*. **Neuen Schlüssel erstellen** beim Check-in, Zimmerwechsel und verlorenem Schlüssel; **Schlüssel duplizieren** nur für eine weitere Karte.', 'Keys (K): check the room number, number of cards, validity, encoder *WS01* or *WS02*. **Neuen Schlüssel erstellen** at check-in, room move and lost key; **Schlüssel duplizieren** only for an extra card.'],
      ['VIP: im Profil (O dann P) unter **Profildetails → VIP** setzen und speichern. Danach Wünsche als *PRFN* oder *RESN*, Anlässe mit **Besonderen Anlass hinzufügen**, Dienstleitung und Housekeeping informieren.', 'VIP: set it in the profile (O then P) under **Profildetails → VIP** and save. Then wishes as *PRFN* or *RESN*, occasions with **Besonderen Anlass hinzufügen**, tell the duty manager and housekeeping.'],
      ['Notiz = Information (RESN, PRFN, HSKP, CASH …), Alarm = erscheint bei Check-in, Check-out oder Kasse, Aufgabe = jemand muss bis zu einer Frist etwas tun (mit Fälligkeitsuhrzeit).', 'Note = information (RESN, PRFN, HSKP, CASH …), alert = pops up at check-in, check-out or billing, task = someone must do something by a deadline (with a due time).'],
      ['Zimmerplaner: Balken mit Schloss = vor dem Verschieben *Do Not Move* prüfen. Vor dem Abend muss *Nicht zugewiesene Zimmer* in der Tagesstatistik 0 sein.', 'Room planner: a bar with a lock = check *Do Not Move* before moving it. Before the evening *Nicht zugewiesene Zimmer* in the Tagesstatistik must be 0.'],
      ['Verfügbarkeit: **Verfügbarkeitsanfrage** für Preise, **Zimmertyp Verfügbarkeit** für die nächsten Wochen. Rote negative Zahl = überbucht: nicht verkaufen, Dienstleitung informieren.', 'Availability: **Verfügbarkeitsanfrage** for prices, **Zimmertyp Verfügbarkeit** for the coming weeks. Red negative number = overbooked: do not sell, tell the duty manager.'],
    ], REF_DESK),
].map(({ key, ...l }) => l);

/* ---------- exam / daily questions ---------- */
const q = (de, en, oDe, oEn, a, exDe, exEn) => ({ text: T(de, en), type: 'single', options: oDe.map((o, i) => T(o, oEn[i])), answer: [a], explain: T(exDe, exEn) });
const tf = (de, en, isTrue, exDe, exEn) => ({ text: T(de, en), type: 'truefalse', options: [T('Richtig', 'True'), T('Falsch', 'False')], answer: [isTrue ? 0 : 1], explain: T(exDe, exEn) });
const questions = () => [
  q('Wo öffnest du zu Schichtbeginn deine Kasse?', 'Where do you open your cashier at the start of the shift?', ['Kassenwesen → Kassiererstatus-Dashboard → Offen', 'Empfang → Walk In', 'Berichte → Bericht-Dashboard'], ['Kassenwesen → Kassiererstatus-Dashboard → Offen', 'Empfang → Walk In', 'Berichte → Bericht-Dashboard'], 0, 'Steht deine Kasse auf „Nicht belegt“, klickst du im Kassiererstatus-Dashboard auf Offen.', 'If your cashier shows "Nicht belegt", click Offen in the Kassiererstatus-Dashboard.'),
  q('In welche Zimmer darfst du laut SOP einchecken?', 'Which rooms may you check a guest into according to the SOP?', ['Nur Sauber (CL) oder Inspiziert (IN)', 'Jedes freie Zimmer', 'Auch Pickup (PU)'], ['Only Sauber (CL) or Inspiziert (IN)', 'Any vacant room', 'Pickup (PU) too'], 0, 'Nur saubere oder inspizierte Zimmer. Sonst Warteschlange oder Neu zuweisen.', 'Only clean or inspected rooms. Otherwise use the queue or Neu zuweisen.'),
  q('Was ist der Shortcut zum Einchecken?', 'What is the shortcut to check in?', ['I', 'K', 'L'], ['I', 'K', 'L'], 0, 'I = Einchecken, K = Schlüssel erstellen, L = Zimmer zuweisen.', 'I = check in, K = make key, L = assign room.'),
  q('Was öffnet „O dann B“?', 'What does "O then B" open?', ['Die Rechnung (Abrechnung)', 'Das Profil', 'Die Abrechnungsanweisungen'], ['The bill (Abrechnung)', 'The profile', 'The billing instructions'], 0, 'O dann B öffnet die Rechnung, O dann P das Profil, B allein die Abrechnungsanweisungen.', 'O then B opens the bill, O then P the profile, B alone the billing instructions.'),
  q('Welche vier Definitionen sind beim Anlegen einer Reservierung Pflicht?', 'Which four Definitionen are mandatory when you create a reservation?', ['Garantietyp, Marktsegment, Kanal, Quelle', 'Zimmer, Rate, Frühstück, Parkplatz', 'Name, E-Mail, Telefon, Adresse'], ['Guarantee type, market segment, channel, source', 'Room, rate, breakfast, parking', 'Name, email, phone, address'], 0, 'Garantietyp, Marktsegment, Kanal und Quelle sind Pflicht; der Aufenthaltsgrund ist optional.', 'Guarantee type, market segment, channel and source are mandatory; the reason for stay is optional.'),
  tf('Du legst ein neues Profil an, bevor du nach dem Gast gesucht hast.', 'You create a new profile before you have searched for the guest.', false, 'Immer zuerst suchen. Ein Gast = ein Profil.', 'Always search first. One guest = one profile.'),
  q('Ein Gast hat seine Schlüsselkarte verloren. Was erstellst du?', 'A guest has lost their key card. What do you make?', ['Neuen Schlüssel erstellen – nach Ausweisprüfung', 'Schlüssel duplizieren', 'Gar nichts, der Gast muss warten'], ['Neuen Schlüssel erstellen – after checking ID', 'Schlüssel duplizieren', 'Nothing, the guest must wait'], 0, 'Bei Verlust immer einen neuen Schlüssel – die alten Karten werden ungültig. Vorher den Ausweis mit der Reservierung abgleichen.', 'For a lost key always a new key – the old cards stop working. Check the ID against the reservation first.'),
  q('Die zweite Person im Zimmer braucht eine Karte. Was nutzt du?', 'The second guest in the room needs a card. What do you use?', ['Schlüssel duplizieren', 'Neuen Schlüssel erstellen', 'Zimmerwechsel'], ['Schlüssel duplizieren', 'Neuen Schlüssel erstellen', 'Zimmerwechsel'], 0, 'Duplizieren macht eine weitere Karte, die bestehenden Karten funktionieren weiter.', 'Duplicating makes an extra card; the existing cards keep working.'),
  tf('Die Zimmernummer darf auf die Schlüsselkarte geschrieben werden.', 'You may write the room number on the key card.', false, 'Die Zimmernummer steht innen auf der Schlüsselhülle, nie auf der Karte.', 'The room number goes inside the key wallet, never on the card.'),
  q('Wo setzt du den VIP-Status, damit er bei jedem Aufenthalt erscheint?', 'Where do you set VIP status so it shows on every stay?', ['Im Profil unter Profildetails → VIP', 'In einer Reservierungsnotiz', 'Als Aufgabe'], ['In the profile under Profildetails → VIP', 'In a reservation note', 'As a task'], 0, 'Der VIP-Status gehört ins Profil; dann zeigt jede Reservierung das VIP-Abzeichen.', 'VIP status belongs on the profile; then every reservation shows the VIP badge.'),
  q('Der Gast wünscht bei jedem Aufenthalt extra Kissen. Welcher Notiztyp?', 'The guest wants extra pillows on every stay. Which note type?', ['PRFN – Profilnotiz', 'RESN – Reservierungsnotiz', 'CASH – Kassennotiz'], ['PRFN – profile note', 'RESN – reservation note', 'CASH – cashier note'], 0, 'PRFN gilt für jeden Aufenthalt, RESN nur für diesen.', 'PRFN applies to every stay, RESN only to this one.'),
  q('„Firma zahlt nur Zimmer“ soll beim Check-out aufpoppen. Was legst du an?', '"Company pays room only" should pop up at check-out. What do you create?', ['Ein Alarmsignal mit Fläche Check-Out', 'Eine Allgemeine Notiz', 'Eine Aufgabe für Housekeeping'], ['An alert with area Check-Out', 'A general note', 'A task for housekeeping'], 0, 'Ein Alarm erscheint zu einem bestimmten Zeitpunkt – hier beim Check-out, bevor kassiert wird.', 'An alert pops up at a specific moment – here at check-out, before payment is taken.'),
  tf('Kartennummern darfst du in eine Kassennotiz (CASH) schreiben.', 'You may write card numbers into a cashier note (CASH).', false, 'Nie Kartennummern oder personenbezogene Daten in Freitext. Shiji erinnert unter dem Textfeld daran.', 'Never card numbers or personal data in free text. Shiji reminds you under the text box.'),
  q('Die Firma zahlt Zimmer und Frühstück, der Gast die Bar. Was richtest du ein?', 'The company pays room and breakfast, the guest pays the bar. What do you set up?', ['Abrechnungsanweisung „Übernachtung & Frühstück“ auf Folio-Fenster 2', 'Zwei Reservierungen', 'No Post für den Gast'], ['Billing instruction "Übernachtung & Frühstück" to folio window 2', 'Two reservations', 'No Post for the guest'], 0, 'Die Abrechnungsanweisung leitet Zimmer und Frühstück in das Firmenfenster, die Bar bleibt im Gästefenster.', 'The billing instruction routes room and breakfast to the company window; the bar stays in the guest window.'),
  q('Was bedeutet „Wird verbucht“ in der Abrechnung?', 'What does "Wird verbucht" mean on the bill?', ['Eine Leistung buchen', 'Eine Zahlung annehmen', 'Eine Buchung stornieren'], ['Post a charge', 'Take a payment', 'Void a posting'], 0, 'Wird verbucht = Leistung buchen. Zahlung/Begleichung = kassieren, Aufheben = stornieren.', 'Wird verbucht = post a charge. Zahlung/Begleichung = take payment, Aufheben = void.'),
  q('Wann darfst du einen Gast mit offenem Saldo auschecken?', 'When may you check out a guest with an open balance?', ['Nur mit Freigabe der Führungskraft („Mit offenem Konto auschecken“)', 'Immer, wenn der Gast es eilig hat', 'Nie'], ['Only with manager approval ("Mit offenem Konto auschecken")', 'Whenever the guest is in a hurry', 'Never'], 0, 'Normal ist Saldo 0,00 EUR. Ein offenes Konto nur mit Freigabe, z. B. Firmenabrechnung über Debitoren.', 'Normally the balance is 0.00 EUR. An open account only with approval, e.g. company billing via accounts receivable.'),
  q('In der Zimmertyp Verfügbarkeit steht bei SCL eine rote −2. Was tust du?', 'Zimmertyp Verfügbarkeit shows a red −2 for SCL. What do you do?', ['Nicht verkaufen und die Dienstleitung informieren', 'Trotzdem verkaufen', 'Das Zimmer auf OOO setzen'], ['Do not sell it and tell the duty manager', 'Sell it anyway', 'Set the room to OOO'], 0, 'Rote negative Zahlen bedeuten Überbuchung an diesem Tag.', 'Red negative numbers mean the type is overbooked that day.'),
  q('Ein Balken im Zimmerplaner trägt ein Schloss. Was prüfst du vor dem Verschieben?', 'A bar in the room planner has a lock icon. What do you check before moving it?', ['Ob Do Not Move gesetzt ist', 'Den Frühstückstarif', 'Die Rechnungsadresse'], ['Whether Do Not Move is set', 'The breakfast rate', 'The invoice address'], 0, 'Das Schloss weist auf ein festes Zimmer hin – Buchung öffnen und Do Not Move prüfen.', 'The lock points to a fixed room – open the booking and check Do Not Move.'),
  q('Was muss beim Tagesabschluss vor „Tagesabschluss starten“ erledigt sein?', 'What must be done before "Tagesabschluss starten" at the night audit?', ['Bereitschaft prüfen, alle roten Probleme lösen, Erneut prüfen', 'Nur die Warnungen lesen', 'Alle Kassen offen lassen'], ['Bereitschaft prüfen, solve every red problem, Erneut prüfen', 'Only read the warnings', 'Leave all cashiers open'], 0, 'Probleme blockieren den Abschluss, Warnungen nicht. Nie mit einem offenen Problem starten.', 'Problems block the day close, warnings do not. Never start with a problem open.'),
  q('„Cashier is open with payments“ erscheint beim Tagesabschluss. Was passiert?', '"Cashier is open with payments" appears at the night audit. What happens?', ['Wer die Kasse führt, zählt und schließt sie von Hand', 'Shiji schließt sie automatisch', 'Man ignoriert die Meldung'], ['The owner counts and closes it manually', 'Shiji closes it automatically', 'You ignore the message'], 0, 'Eine Kasse mit Zahlungen ist ein Problem und muss von Hand geschlossen werden. Ohne Zahlungen wird sie automatisch geschlossen.', 'A cashier with payments is a problem and must be closed by hand. Without payments it is closed automatically.'),
  q('Ein Gast wurde versehentlich eingecheckt. Was tust du?', 'A guest was checked in by mistake. What do you do?', ['In-House-Zeile ⋮ → Check-In der Reservierung rückgängig machen und Dienstleitung informieren', 'Gast sofort auschecken', 'Reservierung stornieren'], ['In-House row ⋮ → Check-In der Reservierung rückgängig machen and tell the duty manager', 'Check the guest out straight away', 'Cancel the reservation'], 0, 'Check-in rückgängig machen, dann steht die Reservierung wieder unter Ankünfte. Die Dienstleitung informieren.', 'Undo the check-in; the reservation is back under arrivals. Tell the duty manager.'),
  q('Wofür ist der Schalter „No Post“?', 'What is the "No Post" switch for?', ['Er sperrt alle Buchungen auf diesen Gast', 'Er schickt keine Post an den Gast', 'Er löscht die Rechnung'], ['It blocks all charges to this guest', 'It sends the guest no mail', 'It deletes the bill'], 0, 'No Post sperrt Belastungen, z. B. bei einem Gast, der nur bar zahlen darf.', 'No Post blocks charges, e.g. for a guest who must pay cash only.'),
];

/* ---------- checklist: shift start and end by the SOP ---------- */
const checklist = () => ({
  key: 'sop-shift', department: 'Rezeption', shift: '',
  title: T('Schichtbeginn & Schichtende – Rezeption-SOP', 'Start and end of shift – reception SOP'),
  description: T('Laut Rezeption-SOP Shiji Daylight, Abschnitte 2 und 13.', 'From the reception SOP Shiji Daylight, sections 2 and 13.'),
  sections: [
    { title: T('Schichtbeginn', 'Start of shift'), items: [
      { text: T('Mit dem eigenen Benutzer angemeldet (nie mit fremdem Login)', 'Logged in with my own user (never someone else\'s login)'), required: true },
      { text: T('Kassenwesen → Kassiererstatus-Dashboard: eigene Kasse auf Offen', 'Kassenwesen → Kassiererstatus-Dashboard: my cashier set to Offen'), required: true },
      { text: T('Hotel und Geschäftsdatum oben rechts geprüft', 'Hotel and business date top right checked'), required: true },
      { text: T('Status-Dashboard des Hotels: verkaufte Zimmer, Belegung, Anreisen, Abreisen, OOO, Housekeeping', 'Status-Dashboard des Hotels: rooms sold, occupancy, arrivals, departures, OOO, housekeeping') },
      { text: T('Empfangs-Dashboard: Ankünfte, In-House, Abreisen, Housekeeping angesehen', 'Empfangs-Dashboard: Ankünfte, In-House, Abreisen, Housekeeping viewed') },
      { text: T('Übergabe gelesen: Anmerkungen, Aufgaben und Glocke', 'Handover read: Anmerkungen, Aufgaben and the bell'), required: true },
      { text: T('VIPs und Mitglieder von heute und ihre Präferenzen geprüft, Dienstleitung und Housekeeping informiert', "Today's VIPs and members and their preferences checked, duty manager and housekeeping told") },
      { text: T('Zimmerzuweisung: heutige Anreisen zugewiesen, die besten Zimmer zuerst für VIPs und Mitglieder', "Zimmerzuweisung: today's arrivals assigned, best rooms first for VIPs and members") },
    ] },
    { title: T('Vor dem Abend', 'Before the evening'), items: [
      { text: T('Zimmerplaner: Tagesstatistik aufgeklappt, „Nicht zugewiesene Zimmer“ für heute = 0', 'Room planner: Tagesstatistik expanded, "Nicht zugewiesene Zimmer" for today = 0') },
      { text: T('Zimmertyp Verfügbarkeit: keine roten negativen Zahlen (sonst Dienstleitung informiert)', 'Zimmertyp Verfügbarkeit: no red negative numbers (otherwise duty manager told)') },
    ] },
    { title: T('Schichtende', 'End of shift'), items: [
      { text: T('Bargeld gezählt und mit dem Saldo im Kassiererstatus-Dashboard verglichen', 'Cash counted and compared with the Saldo in the Kassiererstatus-Dashboard'), required: true },
      { text: T('Eigene Kasse geschlossen (Schließen), Bargeld und Kassenbericht nach Hausregel übergeben', 'My cashier closed (Schließen), cash and cashier report handed over per house rules'), required: true },
      { text: T('Offene Aufgaben, Notizen und VIP-Anreisen an die nächste Schicht übergeben', 'Open tasks, notes and VIP arrivals handed over to the next shift'), required: true },
    ] },
  ],
});

module.exports = { wiki, lessons, questions, checklist, PAGE_KEYS: PAGES.map(p => p.key),
  TEXTS: { main: { de: MAIN_DE + REPORTS_DE, en: MAIN_EN + REPORTS_EN }, desk: { de: DESK_DE + KIDS_DE, en: DESK_EN + KIDS_EN } } };
