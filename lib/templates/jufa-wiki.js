// JUFA Hotels – wiki pages (German + English).
// Sources: Shiji Handbuch, SOPs Shiji, Anleitung Schulbuchungen Daylight, Freiplatz-Anleitung,
// Checkliste Frühdienst Rezi Salzburg, Shiji Rezeption Schulungs-Checkliste & Prüfung.
const T = (de, en) => ({ de, en });

module.exports = function wiki() {
  return [
    /* ------------------------------------------------------------------ */
    { key: 'welcome', order: 1, category: 'Erste Schritte', requireRead: true, title: T('Willkommen bei JUFA – so funktioniert deine Schulung', 'Welcome to JUFA – how your training works'),
      body: T(
`# Willkommen bei JUFA Hotels!

Schön, dass du da bist. Diese Plattform ist deine Schulung für die **Rezeption mit Shiji / Daylight PMS**. Alles, was du brauchst, findest du hier: Anleitungen (Wiki), Kurse mit Prüfung, Checklisten und deinen persönlichen Einarbeitungsplan.

## So läuft die Schulung ab
1. Öffne **Meine Einarbeitung** – dort steht Tag für Tag, was zu lesen, zu lernen und zu üben ist.
2. Die Module werden **der Reihe nach** durchgearbeitet. Jeder Punkt hat einen **Wissensteil** (was ist das?) und einen **Praxisteil** (wie geht das?).
3. Dein:e Trainer:in zeigt es vor, du wiederholst es in der **Test- bzw. Schulungsumgebung**, danach wird abgezeichnet (Checkliste **Schulungs-Checkliste Rezeption**).
4. Am Ende folgt die **Prüfung**: Bestehensgrenze **85 %** im schriftlichen Teil und **alle Praxisaufgaben** bestanden.

> Menünamen können je nach Version und Konfiguration leicht abweichen. Immer am Live-System prüfen.

## Die goldenen Regeln (auswendig lernen)
1. Das Passwort wird **nie** weitergegeben. Beim Verlassen des Platzes **immer abmelden**.
2. **Erst suchen, dann anlegen.** Doppelte Profile und Reservierungen verursachen Fehler bei der Abrechnung.
3. Vor jeder Änderung die **Notizen und Aufgaben** der Reservierung lesen.
4. Jeder Gästewunsch wird in den **Reservierungsnotizen** festgehalten.
5. Falsche Buchungen werden auf dem vorgesehenen Weg **korrigiert, nie versteckt**.
6. Im Zweifel die **Schichtleitung** fragen. Bei Geld und Zimmerbestand wird nicht geraten.`,
`# Welcome to JUFA Hotels!

Great to have you. This platform is your training for the **front desk with Shiji / Daylight PMS**. Everything you need is here: guides (wiki), courses with exams, checklists and your personal onboarding plan.

## How the training works
1. Open **My onboarding** – it shows day by day what to read, learn and practise.
2. Work through the modules **in order**. Every point has a **knowledge part** (what is it?) and a **practice part** (how is it done?).
3. Your trainer shows it, you repeat it in the **test / training environment**, and then it is signed off (checklist **Front desk training checklist**).
4. At the end there is the **exam**: pass mark **85 %** in the written part and **all practical tasks** passed.

> Menu names can differ slightly depending on version and configuration. Always check in the live system.

## The golden rules (learn them by heart)
1. **Never** share your password. **Always log out** when you leave your workstation.
2. **Search first, then create.** Duplicate profiles and reservations cause billing errors.
3. Read the **notes and tasks** of a reservation before every change.
4. Every guest request is recorded in the **reservation notes**.
5. Wrong postings are **corrected the approved way, never hidden**.
6. If in doubt, ask the **shift lead**. Never guess with money or room inventory.`) },

    /* ------------------------------------------------------------------ */
    { key: 'shiji-overview', order: 2, category: 'Shiji / Daylight PMS', requireRead: true, title: T('Shiji: Überblick & Navigation', 'Shiji: overview & navigation'),
      body: T(
`# Shiji: Überblick & Navigation

**Shiji (Daylight PMS)** ist unser Property-Management-System: Reservierungen, Gästeprofile, Zimmerstatus, Abrechnung und Berichte. Login über **ep.shiji.world**.

## Nach dem Login
Es erscheint das **Status-Dashboard des Hotels**.

- **Hauptmenü (☰ links oben)** – öffnet alle Dashboards, nach Themen sortiert. Für die Rezeption vor allem *Empfang*, *Reservierungen*, *Kassenwesen*, *Profile*, *Housekeeping* und *Tagesabschluss*. Beim Überfahren mit der Maus werden auch **Shortcuts** angezeigt (z. B. **G F** für das Empfangs-Dashboard).
- **Favoriten** – häufige Seiten mit *Favoriten → Verwalten* anheften.
- **Suche** oben (oder **Strg + /**) – findet Gäste nach Name, Zimmer- oder Bestätigungsnummer (RS-…) sowie Dashboards.
- **Arbeitsstation** – FO = Front Office links oder rechts (*WS01 – FO left*, *WS02 – FO right*).
- **Kasse öffnen**: **Kassenwesen → Kassiererstatus-Dashboard** → deine Kasse auf **Offen**. Beim ersten Buchen fragt die **Kassierer-Authentifizierung** nach *Kassierernummer*, *Kassierergeheimnis* (persönlich, nie weitergeben; änderbar unter *Geheimnis ändern*) und *Arbeitsstation*.
- **Schulungsmodus** – ein oranger Balken „Dies ist der Schulungsmodus…“: nichts verändert echte Daten. Neue Abläufe zuerst hier üben.
- **Zurück-Pfeil (←)** neben dem Logo – bei ungespeicherten Änderungen *Hinzufügen fortsetzen* (bleiben) oder *Verlassen* (verwerfen).
- **Glocke** – Benachrichtigungen, z. B. Aufgaben zu einer Buchung.
- **Hilfe** – öffnet ein Hilfe-Fenster zur Suche im System.
- **Haus / Home** – Auswahl des Hauses (im Schulungsmodus nur drei Häuser), daneben Hausnummer, Datum und Uhrzeit.

## Das Status-Dashboard
- Zimmer-Statistik: Gesamtzahl, verkaufte Zimmer, Belegung in %, Ankünfte, Abreisen, In-House, Gruppen (Anzahl Zimmer)
- Housekeeping: inspizierte, saubere Zimmer usw.
- Am unteren Rand: **Umsätze brutto und netto**
- Durch Ändern des **Datums** werden die Kennzahlen dieses Tages angezeigt. Über **Filter** (rechts) die Suche nach Zimmerkategorie, Marktsegment usw. verfeinern.

## Wichtig: Geschäftsdatum
Das **Geschäftsdatum** kann vom Kalenderdatum abweichen – es wechselt erst nach dem **Tagesabschluss (Nachtaudit)**. Zu Schichtbeginn immer **Geschäftsdatum und gewähltes Haus** prüfen.

## Die drei Status
| Status | Werte |
|---|---|
| Rezeptionsstatus | DI Anreise, IH In-House, DO Abreise, CO Ausgecheckt, OP Offen (Konto noch offen) |
| Housekeeping-Status | CL Sauber, DI Schmutzig, IN Inspiziert (bester Status für den Check-in), PU Pickup (kurze Nachreinigung) |
| Zimmerstatus | VA Frei / OC Belegt, OOO Außer Betrieb (nicht verkaufbar), OOS Außer Service (verkaufbar, kleiner Mangel) |

> Alle Statuscodes und Abläufe im Detail: *Rezeption-SOP: Shiji Daylight PMS*.`,
`# Shiji: overview & navigation

**Shiji (Daylight PMS)** is our property management system: reservations, guest profiles, room status, billing and reports. Log in at **ep.shiji.world**.

## After logging in
The hotel's **status dashboard** appears.

- **Main menu (☰ top left, Hauptmenü)** – opens all dashboards, grouped by topic. Reception mainly uses *Empfang*, *Reservierungen*, *Kassenwesen*, *Profile*, *Housekeeping* and *Tagesabschluss*. Hovering also shows **shortcuts** (e.g. **G F** for the front desk dashboard).
- **Favourites** – pin your most used pages with *Favoriten → Verwalten*.
- **Search** at the top (or **Ctrl + /**) – finds guests by name, room or confirmation number (RS-…) and dashboards.
- **Workstation** – FO = front office left or right (*WS01 – FO left*, *WS02 – FO right*).
- **Open your cashier**: **Kassenwesen → Kassiererstatus-Dashboard** → set your cashier to **Offen**. The first time you post, the **cashier login** (Kassierer-Authentifizierung) asks for *Kassierernummer*, *Kassierergeheimnis* (personal, never share it; change it under *Geheimnis ändern*) and *Arbeitsstation*.
- **Training mode (Schulungsmodus)** – an orange bar "Dies ist der Schulungsmodus…": nothing changes live data. Practise new procedures here first.
- **Back arrow (←)** next to the logo – with unsaved changes choose *Hinzufügen fortsetzen* (stay) or *Verlassen* (discard).
- **Bell** – notifications, e.g. tasks for a booking.
- **Help** – opens a help window to search the system.
- **Property / Home** – choose the property (only three in training mode), next to it property number, date and time.

## The status dashboard
- Room statistics: total rooms, rooms sold, occupancy %, arrivals, departures, in-house, groups (number of rooms)
- Housekeeping: inspected rooms, clean rooms, etc.
- At the bottom: **gross and net revenue**
- Changing the **date** shows that day's figures. Use **Filter** (right) to narrow by room type, market segment, etc.

## Important: business date
The **business date** can differ from the calendar date – it only changes after the **end of day (night audit)**. At the start of every shift check the **business date and the selected property**.

## The three statuses
| Status | Values |
|---|---|
| Front desk status | DI due in, IH in house, DO due out, CO checked out, OP open (account still open) |
| Housekeeping status | CL clean, DI dirty, IN inspected (best status for check-in), PU pickup (quick touch-up) |
| Room status | VA vacant / OC occupied, OOO out of order (not sellable), OOS out of service (sellable, minor issue) |

> All status codes and procedures in detail: *Reception SOP: Shiji Daylight PMS*.`) },

    /* ------------------------------------------------------------------ */
    { key: 'checkin', order: 3, category: 'Rezeption', title: T('Empfangs-Dashboard, Check-in & Check-out', 'Front desk dashboard, check-in & check-out'),
      body: T(
`# Empfangs-Dashboard, Check-in & Check-out

## Empfangs-Dashboard
Hauptmenü → **Empfang → Empfangs-Dashboard** (Shortcut **G F**). Zeigt alle täglichen Infos: Check-in, Zimmerzuweisung, erwartete Anreisen, Abreisen und Housekeeping-Status.
- **In House** zeigt alle Gäste im Haus.
- Die Kachel **Housekeeping** ist nur zur Information.
- Über **Raster filtern** (unter jedem Abschnitt) legst du fest, welche Infos angezeigt werden. Mit **X** wieder entfernen.
- Über das **Freitextfeld** findest du weitere Informationen.

## Check-in
1. **Empfang → Empfangs-Dashboard**, Kachel **Ankünfte**. Den Gast über *Suchen* (Name oder Bestätigungsnr.), *Zimmernr.* oder *Mitgliedschaftsnummer* finden.
2. Check-in-Pfeil (→]) in der Zeile klicken, oder ⋮ → **Einchecken** (Shortcut **I**). In einer geöffneten Reservierung oben **Einchecken**.
3. Das Fenster *Einchecken* von oben nach unten durchgehen: **Gästekarte** (Name, Kontakt, Anschrift, VIP-/Mitglieds-Abzeichen), **Gast-ID** (Ausweis unter *Dokumente*), **Zimmer**, **Zahlungsmethode hinzufügen**, ggf. **Abrechnungsanweisung hinzufügen**, **Registrierungskarte hinzufügen**, ggf. Begleitende Gäste, Kaufelemente, Alarm, Aufgabe oder Notiz.
4. Zimmer: nur in ein **Sauber**- oder **Inspiziert**-Zimmer einchecken. Nicht fertig → **Zur Warteschlange hinzufügen** oder **Neu zuweisen**. Warnungen wie *Fehlende Attribute* lesen.
5. Rate, *Saldo* und *Gesamtpreis* links prüfen und mit dem Gast bestätigen, dann **Einchecken** (unten rechts).
6. Schlüssel: ⋮ → **Schlüssel erstellen** (Shortcut **K**). Danach erscheint der Gast als **In-House**.

> Zahlungsart, Abrechnungsanweisungen und Schlüssel im Detail: *Rezeption-SOP: Check-in-Abrechnung, Schlüssel, VIP, Notizen, Zimmerplan & Verfügbarkeit*.

### Standardablauf am Schalter
Reservierung finden → Notizen lesen → Ausweis prüfen → Daten bestätigen → Zimmer zuweisen → Zahlung sichern → Schlüssel ausgeben → Gast informieren (Frühstückszeiten, WLAN, Abreisezeit, Angebote).

## Check-in rückgängig machen
In-House-Zeile des Gastes ⋮ → **Check-In der Reservierung rückgängig machen**. Die Reservierung steht wieder unter **Ankünfte**. Die Dienstleitung informieren; danach ggf. den Housekeeping-Status anpassen.

## Walk-in
**Empfang → Walk In** – dasselbe Formular wie eine Reservierung, Anreise ist heute.
1. Vorher prüfen, ob ein sauberes oder inspiziertes Zimmer des gewünschten Typs frei ist (**Empfang → Zimmerplaner** oder Housekeeping-Kachel).
2. Gastdaten, Aufenthalt, Zimmertyp, Tarifplan und die vier **Definitionen** (Garantietyp, Marktsegment, Kanal, Quelle) ausfüllen und das Zimmer gleich zuweisen.
3. Vor der Schlüsselübergabe Zahlungsart oder Anzahlung sichern (*Zahlungsart* im Menü links).
4. **Reservierung erstellen**, dann wie oben einchecken.

Preise vorher nennen: **Reservierungen → Verfügbarkeitsanfrage**, Gäste und Nächte eingeben, **Tarifplan** wählen und nach **Frühstück** fragen.

## Check-out
1. **Empfang → Empfangs-Dashboard**, Kachel **Abreisen**.
2. Kassen-Symbol in der Zeile des Gastes (oder ⋮ → *Abrechnung anzeigen*). Kasse ggf. anmelden (Kassierer-Authentifizierung).
3. Nach späten Leistungen fragen (Minibar, Bar, Parken) und mit **Wird verbucht** buchen.
4. Jedes **Folio-Fenster** mit dem Gast durchgehen und die Zimmerkosten jeder Nacht prüfen.
5. Mit **Zahlung / Begleichung** kassieren (Karten gehen an das Terminal), bis *Gesamtsaldo mit Steuern* **0,00 EUR** zeigt.
6. Rechnung **drucken oder per Mail** (Drucker-Symbol, Layout im Auswahlfeld).
7. **Auschecken** klicken und die Schlüsselkarte zurücknehmen.

Weitere Varianten: **Frühes Auschecken** (Abreise vor dem gebuchten Datum, ggf. *Tagesgebühren verbuchen*), **Mit offenem Konto auschecken** (Pfeil neben *Auschecken*, nur mit Freigabe), **Null-Saldo auschecken** (Kassenwesen-Dashboard → *Aktionen*).

> Nach dem Check-out wechselt das Zimmer auf **Schmutzig**, damit Housekeeping Bescheid weiß.`,
`# Front desk dashboard, check-in & check-out

## Front desk dashboard
Main menu → **Empfang → Empfangs-Dashboard** (shortcut **G F**). Shows all daily info: check-in, room assignment, expected arrivals, departures and housekeeping status.
- **In House** shows all guests in house.
- The **Housekeeping** tile is for information only.
- With **Raster filtern** (filter grid, under each section) you choose which info is shown. Remove with **X**.
- Use the **free-text field** for more information.

## Check-in
1. **Empfang → Empfangs-Dashboard**, tile **Ankünfte** (arrivals). Find the guest with *Suchen* (name or confirmation no.), *Zimmernr.* or *Mitgliedschaftsnummer*.
2. Click the check-in arrow (→]) on the row, or ⋮ → **Einchecken** (shortcut **I**). Inside an open reservation, click **Einchecken** at the top.
3. Work through the *Einchecken* screen top to bottom: **guest card** (name, contact, address, VIP/membership badges), **Gast-ID** (ID under *Dokumente*), **room**, **Zahlungsmethode hinzufügen** (payment method), **Abrechnungsanweisung hinzufügen** if charges are split, **Registrierungskarte hinzufügen** (registration card), plus accompanying guests, extras, alert, task or note if needed.
4. Room: only check in to a **Sauber** (clean) or **Inspiziert** (inspected) room. Not ready → **Zur Warteschlange hinzufügen** (add to queue) or **Neu zuweisen** (reassign). Read warnings such as *Fehlende Attribute*.
5. Check rate, *Saldo* and *Gesamtpreis* on the left and confirm them with the guest, then click **Einchecken** (bottom right).
6. Key: ⋮ → **Schlüssel erstellen** (shortcut **K**). The guest then shows as **In-House**.

> Payment types, billing instructions and keys in detail: *Reception SOP: check-in billing, keys, VIP, notes, room plan & availability*.

### Standard flow at the desk
Find the reservation → read the notes → check ID → confirm details → assign room → secure payment → hand over key → inform the guest (breakfast times, Wi-Fi, check-out time, offers).

## Undo a check-in
Guest's In-House row ⋮ → **Check-In der Reservierung rückgängig machen** (undo check-in). The reservation is listed under **Ankünfte** again. Tell the duty manager; then adjust the housekeeping status if needed.

## Walk-in
**Empfang → Walk In** – the same form as a reservation, arrival is today.
1. First check that a clean or inspected room of the wanted type is free (**Empfang → Zimmerplaner** or the Housekeeping tile).
2. Fill in guest details, stay, room type, rate plan and the four **Definitionen** (guarantee type, market segment, channel, source) and assign the room now.
3. Secure a payment method or deposit before handing over a key (*Zahlungsart* in the left menu).
4. **Reservierung erstellen**, then check in as above.

To quote prices first: **Reservierungen → Verfügbarkeitsanfrage**, enter guests and nights, choose the **rate plan** (Tarifplan) and ask about **breakfast**.

## Check-out
1. **Empfang → Empfangs-Dashboard**, tile **Abreisen** (departures).
2. Till icon on the guest's row (or ⋮ → *Abrechnung anzeigen*). Log in to the cashier if asked (Kassierer-Authentifizierung).
3. Ask about late charges (minibar, bar, parking) and post them with **Wird verbucht**.
4. Go through every **folio window** with the guest and check the room charges for each night.
5. Take payment with **Zahlung / Begleichung** (cards go to the terminal) until *Gesamtsaldo mit Steuern* shows **0.00 EUR**.
6. **Print or e-mail** the invoice (printer icon, layout in the dropdown).
7. Click **Auschecken** and collect the key card.

Other options: **Frühes Auschecken** (early departure, use *Tagesgebühren verbuchen* if needed), **Mit offenem Konto auschecken** (arrow next to *Auschecken*, only with approval), **Null-Saldo auschecken** (Kassenwesen-Dashboard → *Aktionen*).

> After check-out the room changes to **Schmutzig** (dirty) so housekeeping knows.`) },

    /* ------------------------------------------------------------------ */
    { key: 'rooms', order: 4, category: 'Rezeption', title: T('Zimmer: Zuweisung, Zimmerwechsel, Warteschlange & Zimmerplaner', 'Rooms: assignment, room moves, queue & room planner'),
      body: T(
`# Zimmer: Zuweisung, Zimmerwechsel, Warteschlange & Zimmerplaner

## Zimmerzuweisung (Empfang)
**Einzeln:** Registerkarte **Ankünfte** → Gast suchen → in der Spalte **Zuweisung** Zimmernummer eingeben/suchen.
**Mehrere (Massenzuweisung):** Kontrollkästchen vor den Gastnamen setzen (zeigt alle noch nicht zugewiesenen Zimmer) → Aktionsmenü → **Raum zuweisen**. Das System wählt das Zimmer, das die Kriterien des Gastes am besten erfüllt.
- **Grünes Häkchen** = Zuweisung erfolgreich
- **Gelbes Ausrufezeichen** = Konflikt (z. B. Zimmer belegt, Überbuchung) – Ursache wird angezeigt.

**Liste Zimmerzuweisung (laut SOP):** **Empfang → Zimmerzuweisung**, *Nicht zugewiesen* gewählt lassen, Anreisedatum setzen, Gäste ankreuzen → **Zimmervorschläge** (mit *OOS ausschließen* und *Abreise ausschließen*). Oder die Nummer direkt in die Spalte *Zimmernr.* tippen; *Zugewiesen* zeigt das Ergebnis. Früh in der Schicht zuweisen, die besten Zimmer zuerst für VIPs, Mitglieder und Gäste mit Präferenzen.
**Aus einer Reservierung:** ⋮ → **Zimmer zuweisen** (Shortcut **L**). Gäste mit vorab zugewiesenem Zimmer und *Do Not Move* bekommen genau dieses Zimmer.

## Zimmerwechsel
Möglich im Status **Im Haus** oder **Abreise**.
1. Empfangs-Dashboard, Kachel **In-House** → Gast suchen.
2. ⋮ → **Zimmerwechsel**. Seitenfenster mit verfügbaren Zimmern öffnet sich (Suche nach Nummer, Attributen, Stockwerk; Housekeeping-Status einbeziehen).
3. **Zuweisen**. Ist **„Do Not Move“** aktiv, vorher deaktivieren.
4. Ggf. Rate für den Zimmertyp und Housekeeping-Status aktualisieren, dann Zimmerwechsel abschließen.

Zum Ablauf gehört: Grund notieren, **neuen Schlüssel erstellen** (*Neuen Schlüssel erstellen*, nicht duplizieren) und die alten Karten einsammeln, Housekeeping sagen, dass das alte Zimmer schmutzig ist. Die Abrechnung bleibt unverändert. Die ursprüngliche Reservierung wird **nicht** gelöscht.

## Warteschlange
Für Gäste, die schon angereist sind, deren Zimmer aber noch nicht fertig ist – so bekommt der Gast das erste fertige Zimmer.
1. Aktionsmenü der Reservierung → **Zur Warteschlange hinzufügen**.
2. Soll der Gast informiert werden, Kontaktangabe und Uhrzeit wählen – sonst Häkchen vor dem Namen entfernen. **Setzen** klicken.
3. Neben der Zimmernummer erscheint der Hinweis. Entfernen über Aktionsmenü → **Aus der Warteschlange entfernen**.
4. Alle Zimmer in der Warteschlange: **Empfang → Dashboard der Zimmer in der Warteschlange** (auch über das Banner „Zimmer in der Warteschlange“).
Gepäck aufbewahren, die Handynummer des Gastes notieren (Notiz: Gepäck eingelagert, Wunschzimmer, Kontaktnummer) und **bevorzugte Reinigung** bei Housekeeping anfordern.

## Zimmerplaner
Hauptmenü → **Empfang → Zimmerplaner**. Standard 7 Tage, bis zu 28 Tage. Mit Pfeilen tageweise/wochenweise blättern; Datum manuell eingeben.
- **Filter** öffnet eine Seitenleiste mit Kippschaltern.
- Links: Zimmernummern, -typen und Housekeeping-Status (durch Anklicken änderbar). Symbole zeigen z. B. **Kombizimmer** (Verbindungstür).
- Farben zeigen Status, An-/Abreise, Gastnamen. Reservierung anklicken → Seitenfenster mit Res.-ID, Aufenthalt, Mitreisenden; dort auch bearbeiten und Abrechnung öffnen.
- Zimmer **außer Betrieb / außer Service** setzen: **+ OOO/OOS hinzufügen** → Start-/Enddatum und Grund → vor der Bestätigung **Prüfen** aktivieren (Konflikte). Nur nach Absprache mit Housekeeping oder Dienstleitung.
- Balken mit **Schloss**: Buchung öffnen und *Do Not Move* prüfen, bevor du sie verschiebst.
- Zeile **Tagesstatistik** aufklappen: *Ankünfte*, *Abreisen*, *Übernachtungen*, *Zugewiesene* und *Nicht zugewiesene Zimmer*. Vor dem Abend muss *Nicht zugewiesene Zimmer* für heute 0 sein.
- Mehr dazu: *Rezeption-SOP: Check-in-Abrechnung, Schlüssel, VIP, Notizen, Zimmerplan & Verfügbarkeit*, Abschnitt 6.

## Hausstatus
Hauptmenü → **Empfang → Status-Dashboard des Hotels**: verkaufte, verfügbare, belegte, auszucheckende Zimmer, OOO/OOS, Gruppenankünfte, Housekeeping-Status, tentative und fixierte Zimmer, Gästezahlen.`,
`# Rooms: assignment, room moves, queue & room planner

## Room assignment (front desk)
**Single:** **Arrivals** tab → find the guest → enter/search the room number in the **Assignment** column.
**Several (mass assignment):** tick the boxes in front of the guest names (shows all rooms not yet assigned) → action menu → **Assign room**. The system picks the room that best matches the guest's criteria.
- **Green tick** = assignment successful
- **Yellow exclamation mark** = conflict (e.g. room occupied, overbooking) – the reason is shown.

**Room assignment list (by the SOP):** **Empfang → Zimmerzuweisung**, keep *Nicht zugewiesen* selected, set the arrival date, tick the guests → **Zimmervorschläge** (room suggestions, with *OOS ausschließen* and *Abreise ausschließen*). Or type the number straight into the *Zimmernr.* column; *Zugewiesen* shows the result. Assign early in the shift, best rooms first for VIPs, members and guests with preferences.
**From a reservation:** ⋮ → **Zimmer zuweisen** (shortcut **L**). Guests with a pre-assigned room and *Do Not Move* get exactly that room.

## Room move
Possible in status **In house** or **Departure**.
1. Empfangs-Dashboard, **In-House** tile → find the guest.
2. ⋮ → **Zimmerwechsel** (room move). A side panel with available rooms opens (search by number, attributes, floor; include housekeeping status).
3. **Assign**. If **"Do Not Move"** is active, switch it off first.
4. Update the rate for the room type and housekeeping status if needed, then complete the move.

The flow includes: note the reason, **make a new key** (*Neuen Schlüssel erstellen*, not duplicate) and collect the old cards, tell housekeeping the old room is dirty. Billing stays the same. The original reservation is **not** deleted.

## Queue (Warteschlange)
For guests who have arrived but whose room is not ready yet – so the guest gets the first ready room.
1. Reservation ⋮ → **Zur Warteschlange hinzufügen** (add to queue).
2. If the guest wants to be notified, choose contact and time – otherwise untick the name. Click **Set**.
3. A note appears next to the room number. Remove via action menu → **Remove from queue**.
4. All queued rooms: **Empfang → Dashboard der Zimmer in der Warteschlange** (also via the banner "Zimmer in der Warteschlange").
Store the luggage, note the guest's mobile number (note: luggage stored, preferred room, contact number) and ask housekeeping for a **priority clean**.

## Room planner
Main menu → **Empfang → Zimmerplaner**. Default 7 days, up to 28 days. Use the arrows to move by day/week; enter a date manually.
- **Filter** opens a side bar with toggles.
- Left: room numbers, types and housekeeping status (click to change). Icons show e.g. **connecting rooms**.
- Colours show status, arrival/departure, guest names. Click a reservation → side panel with reservation ID, stay, accompanying guests; edit and open billing from there.
- Set a room **out of order / out of service**: **+ OOO/OOS hinzufügen** → start/end date and reason → tick **Check** before confirming (conflicts). Only after agreeing it with housekeeping or the duty manager.
- Bar with a **lock**: open the booking and check *Do Not Move* before you move it.
- Expand the **Tagesstatistik** row: *Ankünfte*, *Abreisen*, *Übernachtungen*, assigned and *Nicht zugewiesene Zimmer*. Before the evening *Nicht zugewiesene Zimmer* must be 0 for today.
- More: *Reception SOP: check-in billing, keys, VIP, notes, room plan & availability*, section 6.

## Property status
Main menu → **Empfang → Status dashboard of the hotel**: sold, available, occupied, due-out rooms, OOO/OOS, group arrivals, housekeeping status, tentative and definite rooms, guest numbers.`) },

    /* ------------------------------------------------------------------ */
    { key: 'profiles', order: 5, category: 'Shiji / Daylight PMS', title: T('Profile: suchen, anlegen, Präferenzen & Duplikate', 'Profiles: search, create, preferences & duplicates'),
      body: T(
`# Profile: suchen, anlegen, Präferenzen & Duplikate

Ein **Profil** ist der dauerhafte Datensatz eines Gastes, einer Firma oder eines Reisebüros. Eine **Reservierung** ist ein einzelner Aufenthalt, der mit einem Profil verknüpft ist.

## Erst suchen, dann anlegen
Mit **mindestens zwei Kriterien** suchen (Name plus E-Mail, Telefon oder Geburtsdatum). Dubletten schaden: zerrissene Gästehistorie, falsche Stammgastdaten, übersehene VIPs.

## Individuelles Profil erstellen
Hauptmenü → **Profile → Individuelles Profil erstellen**. Felder mit **Sternchen** sind Pflicht. Korrekte Schreibweise, Anrede, Nationalität, Sprache, E-Mail, Telefon. → **Profil erstellen**.
Das System sucht automatisch nach **übereinstimmenden Profilen** (je mehr Details übereinstimmen, desto wahrscheinlicher ist es dasselbe) – dann vorhandenes Profil verwenden.

## Firmenprofil
Mit Firmenname **und** Ort suchen. Gibt es keins: neues Profil, Typ **Firma**. Exakter Firmenname, Rechnungsadresse, **UID-Nummer**, E-Mail, Telefon, Ansprechperson. Zahlungsbedingungen / Direktverrechnung festlegen. Danach Gäste oder Reservierungen verknüpfen.

## Verknüpfungen (Beziehungen)
Profil wählen → **Beziehungen** → Individuell / Unternehmen / Reisebüro. Auch Familienbeziehungen sind möglich (pro Profilpaar nur eine; wird bei Anonymisierung entfernt).

## Präferenzen
Nur anlegen, wenn der Gast sie **bei jedem Aufenthalt** (auch in anderen JUFA Hotels) braucht.
- Allergie → Präferenz (gilt in jedem Hotel)
- ❌ Zimmer mit Verbindungstür → **keine** Präferenz (gibt es nicht überall, oft nur bei Familienreisen)
Beim Anlegen wählen: **Global** (alle Hotels) oder **Nur hier**.

## Notizen & Aufgaben
- **Notiz** = Information festhalten. Button **Anmerkungen** → Typ (Profilnotiz, Reservierungsnotiz …) → **Hinzufügen**.
- **Aufgabe** = Handlung mit Termin für eine Person/Abteilung. Verknüpfbar mit Zimmer, Konto, Gruppe, Event. Abteilung, Status, Priorität, Mitarbeiter:in, Fälligkeit, Wiederholung, Anhänge → **Hinzufügen**. Abruf über das Aufgabensymbol.
> Nie vollständige Kartennummern oder Prüfziffern in Notizen schreiben.

## Duplikate zusammenführen
Duplikate zuerst der Dienstleitung melden. Das Dashboard **Profile → Profil Duplikate** zeigt doppelte Profile, die **innerhalb von 7 Tagen** anreisen. Pfeil neben dem Namen → 2 Profile markieren → **Vergleichen und Zusammenführen**.
- **Quellprofil** (wird übernommen) → **Zielprofil** (bleibt bestehen) → **Endprofil** (Ergebnis)
- Schalter unten links zeigt Unterschiede. Änderungen im Endprofil vornehmen, dann **Zusammenführen**.
- **Nicht rückgängig zu machen** – vorher prüfen, ob es wirklich dieselbe Person ist!
- Auf Hausebene können nur **Individualprofile** zusammengeführt werden.
- Schalter **„Keine Duplikate“** bzw. **„Zur Prüfung“** für unsichere Fälle.
- Blockierte Profile (z. B. Inkognito, unterschiedliche Nationalität beim Auto-Merge) können nicht zusammengeführt werden.

## Datenschutz (DSGVO)
Nur Nötiges speichern, richtig halten, nie ohne Rechtsgrundlage weitergeben. Datenschutzanfragen (Auskunft/Löschung) laut Hausregel weiterleiten. Anrufern oder Besuchern **keine Zimmernummer** nennen – Nachricht aufnehmen oder durchstellen.`,
`# Profiles: search, create, preferences & duplicates

A **profile** is the permanent record of a guest, company or travel agent. A **reservation** is a single stay linked to a profile.

## Search first, then create
Search with **at least two criteria** (name plus e-mail, phone or date of birth). Duplicates cause harm: split guest history, wrong repeat-guest data, missed VIPs.

## Create an individual profile
Main menu → **Profiles → Create individual profile**. Fields with an **asterisk** are mandatory. Correct spelling, salutation, nationality, language, e-mail, phone. → **Create profile**.
The system automatically looks for **matching profiles** (the more details match, the more likely it is the same person) – then use the existing profile.

## Company profile
Search by company name **and** city. If none exists: new profile, type **Company**. Exact company name, billing address, **VAT (UID) number**, e-mail, phone, contact person. Set payment terms / direct billing. Then link guests or reservations.

## Links (relationships)
Select the profile → **Relationships** → individual / company / travel agent. Family relationships are possible too (only one per pair of profiles; removed when a profile is anonymised).

## Preferences
Only add them if the guest needs them **on every stay** (also in other JUFA Hotels).
- Allergy → preference (applies in every hotel)
- ❌ Room with connecting door → **not** a preference (not every hotel has them, often only for family trips)
When adding choose: **Global** (all hotels) or **Only here**.

## Notes & tasks
- **Note** = records information. Button **Remarks** → type (profile note, reservation note …) → **Add**.
- **Task** = an action with a due date for a person/department. Can be linked to a room, account, group or event. Department, status, priority, employee, due date, repeat, attachments → **Add**. Open via the task icon.
> Never write full card numbers or security codes in notes.

## Merge duplicates
Report duplicates to the duty manager first. The **Profile → Profil Duplikate** dashboard shows duplicate profiles arriving **within 7 days**. Arrow next to the name → select 2 profiles → **Compare and merge**.
- **Source profile** (taken over) → **target profile** (kept) → **final profile** (result)
- The toggle bottom left shows differences. Make changes in the final profile, then **Merge**.
- **Cannot be undone** – check first that it really is the same person!
- At property level only **individual profiles** can be merged.
- Toggles **"Not duplicates"** and **"To review"** for unclear cases.
- Blocked profiles (e.g. incognito, different nationality for auto-merge) cannot be merged.

## Data protection (GDPR)
Store only what is needed, keep it correct, never pass it on without a legal basis. Forward data requests (access/deletion) according to house rules. Never give **room numbers** to callers or visitors – take a message or put the call through.`) },

    /* ------------------------------------------------------------------ */
    { key: 'reservations', order: 6, category: 'Shiji / Daylight PMS', title: T('Reservierungen: von der Anfrage bis zum No-Show', 'Reservations: from inquiry to no-show'),
      body: T(
`# Reservierungen: von der Anfrage bis zum No-Show

**Wichtige Felder:** An-/Abreise, Nächte, Zimmerkategorie (gebucht) vs. Zimmernummer (zugewiesen), Ratencode, Erwachsene/Kinder, Garantie, Zahlungsart, Quelle, Notizen.
**Status:** bestätigt, Warteliste, eingecheckt, ausgecheckt, storniert, No-Show.

## Suchen
Hauptmenü → **Reservierungs-Dashboard**. Im Freitextfeld Name, Res.-ID o. Ä. Über den Pfeil rechts weitere Angaben. Darüber: Verfügbarkeit für 7 Tage; **Detaillierte Statistiken** erweitert die Übersicht.
Das **Anfragen-Dashboard** zeigt schnell interne, ausstehende und aktuelle Reservierungen – auch bis zu 3 Tage nach Abreise bzw. 3 Tage vor Anreise.

## Verfügbarkeit
- Reservierungs-Dashboard: Verfügbarkeit in % und buchbare Zimmer; **Detaillierte Statistiken** → Kategorie anklicken startet eine Abfrage nach Tarifplan.
- **Zimmertyp-Verfügbarkeiten**: 14 Tage, Modus „Verfügbarkeit“ oder „Belegung“ (zeigt auch Tageszimmer, Mehrbettzimmer).
Vor einer Zusage prüfen, ob Warteliste, Überbuchung oder Zimmer außer Betrieb die Zahl beeinflussen.

## Reservierung anlegen (empfohlen: Verfügbarkeitsabfrage)
1. Reservierungs-Dashboard → **Verfügbarkeitsabfrage**.
2. Einzel-, Mehrbettzimmer oder Gruppe wählen, Datum und Teilnehmer ausfüllen.
3. Gast suchen oder neu anlegen; Unternehmen, Reisebüro, buchende Person oder Aktionen (Packages) hinzufügen.
4. **Anzeigen-Filter** (rechts unten): Tarife, Kaufelemente, Zimmerklasse → **Suche**.
5. Zimmertyp bzw. Tarif wählen, restliche Felder ausfüllen → Gesamtpreis prüfen → **Reservierung erstellen**.
6. Bestätigung herunterladen, mailen oder drucken.
> Alternativ: Reservierungs-Dashboard → Reservierung erstellen. **Walk-ins** werden in einem anderen Bereich angelegt.

## Stornieren & Wiederherstellen
- **Stornieren:** Aktionsmenü (3 Punkte) → **Reservierungsstornierung** → Stornogebühr, Grund, Kommentar → **Reservierung stornieren** → Stornoschreiben drucken/mailen.
- **Wiederherstellen:** Buchung suchen → Symbol/Aktionsmenü **Wiederherstellen**. Status wieder „Anreise“.

## Rechnungsanweisungen (Routing)
Leistungen automatisch auf ein anderes Folio-Fenster oder Konto leiten (z. B. Zimmer + Steuer an die Firma, Extras an den Gast).
Aktionsmenü → **Reservierung anzeigen/bearbeiten** → **Abrechnungsanweisungen → Hinzufügen** → Transaktionscodes (Arrangement, Leistung) wählen → Ziel **Folio-Fenster** oder **anderes Konto** (z. B. Gruppenbuchung einer Firma) → erstellen. Ändern mit dem Stift, löschen mit dem Mülleimer (Grund nötig). Mehrere Anweisungen pro Buchung möglich.

## Begleitperson, Kopieren, Warnungen
- **Begleitperson:** Aktionsmenü → **Begleitenden Gast hinzufügen** → Profil übernehmen oder neu → **Profil erstellen und verknüpfen** → Personenzahl anpassen (Zimmerkategorie muss passen).
- **Kopieren:** Aktionsmenü → **Reservierung kopieren** → nicht gewünschte Optionen abhaken → Details/Preis prüfen → erstellen.
- **Warnungen:** Dreieck oben rechts → Anzeigebereiche, Titel, Nachricht → **Hinzufügen**. Erscheint als Pop-up für andere Abteilungen.

## Multi-Reservierungen
- **Mehrfach-Link:** Aktionsmenü → **Mehrfach-Link hinzufügen** → Neu erstellen → Buchungen verknüpfen. Das Kreuz-Symbol zeigt die Verknüpfung.
- **Multi-Room:** Verfügbarkeitsabfrage → **Mehrzimmer** → Kategorie/Arrangement → **Profile bearbeiten** (Zimmernummern; bei Garantie „Not move“) → erstellen.
- **Reservierungsvorlagen** für Firmen- und Reisebüroprofile über das Profil-Dashboard.

## Feste Gebühren & Zusatzleistungen
- **Feste Gebühren:** Aktionsmenü → Gast bearbeiten → **Feste Gebühren → Hinzufügen** (Anzahl, Preis, Zeitplan).
- **Zusatzausstattung / Kaufelemente** (Early Check-in, Late Check-out, Hund, Frühstück …): **Purchase Elements** → Artikel, Menge, Datum → **Speichern**.
- **Inventar** (Gitterbetten, Leihartikel, Seminarzubehör): über Purchase Elements; Bestand unter **Inventar Reservierungsartikel** (Zuweisungsliste, Zeitleiste bis 7 Tage).

## Warteliste
1. Verfügbarkeit für Datum und Kategorie prüfen, auch Alternativen. 2. Profil suchen oder anlegen. 3. Reservierung eröffnen und **als Warteliste kennzeichnen** – sonst blockiert sie ein Zimmer. 4. Kontaktdaten, Wunschkategorie, Wartezeit, akzeptierte Alternativen in die Notiz. 5. Dem Gast sagen, dass die Buchung **noch nicht bestätigt** ist. 6. Warteliste täglich prüfen (nach Stornos und No-Shows). 7. Wird etwas frei: in bestätigte Reservierung umwandeln, Garantie vereinbaren, Gast kontaktieren – sonst stornieren und informieren.

## No-Show
Reservierungs-Dashboard → Datum aktualisieren → Filter **NS – Nichterscheinen**. **Abrechnung anzeigen**: No-Show-Gebühr möglichst **vor dem Tagesabschluss** buchen, dann Rechnung erstellen.
Reist der Gast am Folgetag doch an: Filter Reservierungsstatus → No-Show → Aktionsmenü **No-Show wiederherstellen** (neue Reservierung mit aktuellem Ankunftsdatum, Details bleiben).
Portalbuchungen (Booking.com, Expedia) zusätzlich im Portal als No-Show markieren.`,
`# Reservations: from inquiry to no-show

**Key fields:** arrival/departure, nights, room type (booked) vs. room number (assigned), rate code, adults/children, guarantee, payment method, source, notes.
**Statuses:** confirmed, waitlist, checked in, checked out, cancelled, no-show.

## Search
Main menu → **Reservations dashboard**. In the free-text field enter name, reservation ID, etc. The arrow on the right shows more details. Above: availability for 7 days; **Detailed statistics** expands the overview.
The **Inquiries dashboard** gives quick access to internal, pending and current reservations – also up to 3 days after departure or 3 days before arrival.

## Availability
- Reservations dashboard: availability in % and bookable rooms; **Detailed statistics** → clicking a room type starts an inquiry by rate plan.
- **Room type availability**: 14 days, mode "availability" or "occupancy" (also shows day rooms, multi-bed rooms).
Before confirming, check whether a waitlist, overbooking or out-of-order rooms affect the number.

## Create a reservation (recommended: availability inquiry)
1. **Reservierungen → Verfügbarkeitsanfrage** (availability inquiry).
2. Choose single, multi-room or group; fill in dates and guests.
3. Search or create the guest; add company, travel agent, booker or promotions (packages).
4. **Display filter** (bottom right): rates, purchase elements, room class → **Search**.
5. Choose room type or rate, fill in the remaining fields → check the total price → **Create reservation**.
6. Download, e-mail or print the confirmation.
> Alternatively: reservations dashboard → Create reservation. **Walk-ins** are created in a different area.

## Cancel & reinstate
- **Cancel:** action menu (3 dots) → **Cancel reservation** → cancellation fee, reason, comment → **Cancel reservation** → print/e-mail the cancellation letter.
- **Reinstate:** find the booking → icon/action menu **Reinstate**. Status is "arrival" again.

## Billing instructions (routing)
Automatically send charges to another folio window or account (e.g. room + tax to the company, extras to the guest).
Action menu → **Show/edit reservation** → **Billing instructions → Add** → choose transaction codes (package, service) → target **folio window** or **other account** (e.g. a company's group booking) → create. Edit with the pencil, delete with the bin (reason required). Several instructions per booking are possible.

## Accompanying guest, copy, alerts
- **Accompanying guest:** action menu → **Add accompanying guest** → use existing profile or create one → **Create and link profile** → adjust number of guests (room type must fit).
- **Copy:** action menu → **Copy reservation** → untick options you don't want → check details/price → create.
- **Alerts:** triangle top right → display areas, title, message → **Add**. Shows as a pop-up for other departments.

## Multi reservations
- **Multi link:** action menu → **Add multi link** → create new → link bookings. The cross icon shows the link.
- **Multi-room:** availability inquiry → **Multi-room** → room type/package → **Edit profiles** (room numbers; "Not move" if guaranteed) → create.
- **Reservation templates** for company and travel agent profiles via the profile dashboard.

## Fixed charges & extras
- **Fixed charges:** action menu → edit guest → **Fixed charges → Add** (quantity, price, schedule).
- **Extras / purchase elements** (early check-in, late check-out, dog, breakfast …): **Purchase elements** → item, quantity, date → **Save**.
- **Inventory** (cots, rental items, seminar equipment): via purchase elements; stock under **Inventory reservation items** (allocation list, timeline up to 7 days).

## Waitlist
1. Check availability for the date and room type, including alternatives. 2. Search or create the profile. 3. Open the reservation and **mark it as waitlist** – otherwise it blocks a room. 4. Put contact details, preferred room type, waiting time and accepted alternatives in the note. 5. Tell the guest the booking is **not confirmed yet**. 6. Check the waitlist daily (after cancellations and no-shows). 7. If a room frees up: convert to a confirmed reservation, agree a guarantee, contact the guest – otherwise cancel and inform them.

## No-show
Reservations dashboard → update the date → filter **NS – no-show**. **Abrechnung anzeigen** (view billing): post the no-show fee ideally **before the end of day**, then create the invoice.
If the guest arrives the next day after all: filter reservation status → no-show → action menu **Reinstate no-show** (a new reservation with the current arrival date, details are kept).
For portal bookings (Booking.com, Expedia) also mark the no-show in the portal.`) },

    /* ------------------------------------------------------------------ */
    { key: 'me', order: 7, category: 'Gruppen & Schulen', title: T('Meetings & Events (M&E)', 'Meetings & Events (M&E)'),
      body: T(
`# Meetings & Events (M&E)

## Drei Bausteine
- **M&E-Details:** An-/Abreise, Profil, Buchungsstatus, Details (Quelle, Marktsegment …)
- **Event:** z. B. Meeting, Kaffeepause, Mittagessen
- **Ressourcen:** Function Spaces (Meetingraum, Foyer, Konferenzraum), F&B-Artikel (Einzelartikel, Menüs), Inventar (Technik, Deko)

## Dashboard
**Meetings & Events Dashboard → Buchungen** (Datumsfeld „Bis“ leeren → alle Events). Mit Schieberegler auch integrierte Buchungen (mit Hotelzimmern). Aktionen: M&E-Buchung anzeigen, Eventliste, kopieren, **Korrespondenz erzeugen**, Änderungsprotokoll, Gruppe hinzufügen.

## Buchung erstellen
1. **Buchung erstellen** – eigenständiges Event (**M&E-Buchung**) oder mit Zimmern (**Integrierte Buchung**).
2. **Profil** hinzufügen (ohne Profil keine Buchung): Firma suchen/anlegen, dann Ansprechperson mit **+ Kontaktprofil hinzufügen**. E-Mail, Telefon und Adresse werden auf BEO/Vertrag gedruckt.
3. **Pflichtfelder:** Status, Name, An-/Abreise, Teilnehmer / Min. garantiert, Marktsegment, Buchungskanal, Quelle, Geschäftstyp.
4. **Nachverfolgungsdatum** (Kunden wieder kontaktieren) und **Entscheidungsdatum** (bis wann der Kunde entscheiden muss) setzen.
> Im Status **Anfrage, Option, Vorläufig** werden Räume **nicht** von der Verfügbarkeit abgezogen und bleiben buchbar.
5. **M&E-Owner** zuweisen (verantwortliche Person; der primäre Owner unterschreibt die Korrespondenz).
6. **Events erstellen:** Datum, **Start- und Endzeit** (Pflicht), Teilnehmer (≤ M&E-Details). Für Pauschalen (z. B. **DDR**) Paket wählen – alle Events werden automatisch angelegt.
7. **Pakete** im Reiter Pakete: Menge, Tage, Preis (Aufteilung Food/Beverage; Brutto muss stimmen).
8. Ressourcen ergänzen: Raum, F&B, Inventar. Notizen auf Buchungs- und Event-Ebene.

## Busparkplatz
Hauptmenü → **Meetings and Events → Conference diary**: prüfen, ob heute ein Busparkplatz gebucht ist. Neu: **New reservation**, alle Felder möglichst genau ausfüllen. **Preis: € 90 pro Tag** (Salzburg).
Alternativ im Raumplaner der Veranstaltung als Ressource hinzufügen – Notiz mit **Kennzeichen, Busunternehmen, Fahrer:in mit Telefonnummer**; prüfen, dass der Platz nicht doppelt belegt ist. In der Abrechnung mit dem Buchungscode für Busparken buchen (Menge = Tage, Notiz mit Kennzeichen); zahlt die Gruppe zentral, Routing auf das Masterkonto prüfen.

## Berichte (Auswahl)
- **SYS_MEV_005** M&E Booking Report – aktueller und Forecast-Umsatz je Buchung
- **SYS_MEV_015** M&E on the Books – gruppiert nach Datum, Woche, Monat, Buchung oder Raum (Transaction Code Grouping ist Pflicht)
- **SYS_GRP_003** Group Bookings Overview – nach Cut-off-, Entscheidungs- oder Nachverfolgungsdatum
- **SYS_MEV_019** Daily Operations Report – alle Inventar- und F&B-Artikel je Event`,
`# Meetings & Events (M&E)

## Three building blocks
- **M&E details:** arrival/departure, profile, booking status, details (source, market segment …)
- **Event:** e.g. meeting, coffee break, lunch
- **Resources:** function spaces (meeting room, foyer, conference room), F&B items (single items, set menus), inventory (technical equipment, decoration)

## Dashboard
**Meetings & Events dashboard → Bookings** (clear the "To" date → all events). With the toggle also integrated bookings (with hotel rooms). Actions: show M&E booking, event list, copy, **generate correspondence**, change log, add group.

## Create a booking
1. **Create booking** – standalone event (**M&E booking**) or with rooms (**integrated booking**).
2. Add a **profile** (no booking without one): search/create the company, then add the contact with **+ Add contact profile**. E-mail, phone and address are printed on the BEO/contract.
3. **Mandatory fields:** status, name, arrival/departure, attendees / min. guaranteed, market segment, booking channel, source, business type.
4. Set the **follow-up date** (contact the client again) and **decision date** (by when the client must decide).
> In status **inquiry, option, tentative** rooms are **not** deducted from availability and stay bookable.
5. Assign the **M&E owner** (person responsible; the primary owner signs the correspondence).
6. **Create events:** date, **start and end time** (mandatory), attendees (≤ M&E details). For packages (e.g. **DDR**) choose the package – all events are created automatically.
7. **Packages** tab: quantity, days, price (split food/beverage; the gross must match).
8. Add resources: room, F&B, inventory. Notes at booking and event level.

## Bus parking
Main menu → **Meetings and Events → Conference diary**: check whether a bus parking space is booked for today. New: **New reservation**, fill in all fields in as much detail as possible. **Price: € 90 per day** (Salzburg).
Alternatively add it as a resource in the event's room planner – note with **plate number, bus company, driver and phone number**; check the space is not double-booked. In billing post it with the bus parking posting code (quantity = days, note with plate number); if the group pays centrally, check the routing to the master account.

## Reports (selection)
- **SYS_MEV_005** M&E Booking Report – current and forecast revenue per booking
- **SYS_MEV_015** M&E on the Books – grouped by date, week, month, booking or function space (transaction code grouping is mandatory)
- **SYS_GRP_003** Group Bookings Overview – by cut-off, decision or follow-up date
- **SYS_MEV_019** Daily Operations Report – all inventory and F&B items per event`) },

    /* ------------------------------------------------------------------ */
    { key: 'schools', order: 8, category: 'Gruppen & Schulen', title: T('Schulbuchungen in Daylight', 'School bookings in Daylight'),
      body: T(
`# Schulbuchungen in Daylight

## 1. Gruppenblock erstellen
Menüpunkt **Gruppen → Buchung erstellen**.

## 2. Schulprofil suchen und auswählen
**Unternehmen** → Namen eingeben → rechts das passende Profil wählen (sonst neu anlegen).
- **Lehrer-Kontaktdaten:** **Kontaktprofil hinzufügen** → bestehendes Profil wählen oder neu anlegen → als **Kontakt vor Ort** markieren.

## 3. Details zur Gruppe (Pflicht)
Gruppenstatus, Gruppenname, Aufenthaltsdatum und **Tarifplan**.
- **Gruppencode:** automatisch aus Name und Datum.
- **Stichtag:** nicht abgerufene Zimmer fallen automatisch in die freie Verfügbarkeit zurück, sobald der Status **Definitiv** ist.
- **Inventar erhöhen:** mehr Zimmer zuweisen als im Zimmer-Grid hinterlegt.
- **Dehnbare Gruppe:** auch andere Zimmerkategorien als im Standard wählbar.

### Tarifpläne für Schulen
| Code | Bedeutung |
|---|---|
| SGUDRB / SGUDRH / SGUDRF / SGUDRL | Unterstufe inkl. Frühstück / Halbpension / Vollpension / VP + Lunchpaket |
| SGODRB / SGODRH / SGODRF / SGODRL | Oberstufe inkl. Frühstück / Halbpension / Vollpension / VP + Lunchpaket |

Unter **Richtlinien → Hinzufügen** Storno- und Anzahlungsbedingungen hinterlegen.

## 4. Zimmer im Reiter „Zimmer Grid“
- **Manuell:** links den Tag aufklappen, je Zimmertyp Zimmer inkl. Belegung wählen.
- **Raster verwalten → Zuweisen:** mehrere Zimmer/Kategorien/Tage auf einmal (auch je Tag unterschiedlich). Beispiel: 2× Einzelzimmer, 3× Triple Room (3er-Belegung), 5× Family Room (4er), 2× Family Room Superior (4er).
- **Buchung erstellen** klicken.
> Wer die Maske vor **Buchung erstellen** verlässt, verliert alle Eingaben.

In der **Zimmerliste** sieht man alle noch nicht abgepickten Zimmer; weiter rechts die Personenzahl je Zimmer. Zurzeit kann eine Gruppe nur für **Erwachsene** erstellt werden (siehe Workaround).

## 5. Zusätzliche Verpflegung (Meeting & Event)
Zusatzverpflegung **über Meeting & Event** buchen, damit sie auf der Korrespondenz erscheint.
1. In der Gruppenbuchung rechts **3 Punkte → Meeting & Event Buchung erstellen**. Name, Marktsegment, Kanal, Quelle, Geschäftstyp, Status und Zeitraum werden übernommen.
2. **Buchungskanal** und **Teilnehmerzahl** eintragen (z. B. 39 Personen: 2 Erwachsene, 37 Kinder) → **Hinzufügen**.
3. Reiter **Pakete → Paket hinzufügen** (blauer Button oder **+**) → unter **Schulraten** Verpflegung wählen → Personenzahl → Tage → ggf. Tagungsraum.
4. In der **Zusammenfassung** alles kontrollieren. Pakete über die 3 Punkte ändern oder entfernen.
5. **Korrespondenz:** 3 Punkte neben der Stecknadel → *Nur Meeting & Events*, *Nur Gruppenbuchung* oder **Kombination** (alles in einem Dokument).

## 6. Workaround: Zimmerbelegung für Schüler
Daylight kann derzeit keine reinen Kinderzimmer (0 Erwachsene) anlegen – Übergangslösung, bis Shiji die Funktion liefert.
1. **Zimmerliste** → nach rechts scrollen → unter dem Zimmer **Hinzufügen** → tatsächliche Personenzahl eintragen.
2. **Excel-Vorlage exportieren** (3 Punkte). Namen eintragen – **Vorname, Nachname und Land sind Pflicht**.
3. Oder direkt in der Zimmerliste mit **Dummy-Profilen** belegen:
   - **Teacher Only** – Lehrerzimmer
   - **Kids Only** – reine Schülerzimmer (**werden nicht an die Meldebehörde gemeldet**)
   - **xySchülerinnen AT / FL / DE** (Mädelszimmer) und **xySchüler AT / FL / DE** (Jungszimmer) – für die korrekte **Gästemeldung**. Diese Profile **dürfen nicht verändert werden**.
> Tipp: Vorab mindestens ein Lehrerzimmer (Teacher Only) und ein Schülerzimmer (Kids Only + xySchüler:innen) hinterlegen, dann die Zeilen in Excel kopieren.
4. Excel-Liste **hochladen** → Einzelreservierungen erstellen.

## 7. Tarifplan & Belegung für „Kids Only“-Zimmer
1. Alle Zimmer mit gleicher Belegung markieren → **Aktionen → Ausgewählte Reservierungen bearbeiten → Daten zum Ratenplan ändern**.
2. Anzahl prüfen (**Wie viele Reservierungen sind ausgewählt**).
3. Kinderzahl eintragen. **In Schülerzimmern immer 1 Dummy-Erwachsener!**
4. Passenden **Kids-only-Tarifplan** wählen (im Kids-only-Tarif ist für Erwachsene kein Preis hinterlegt):

| Haupttarif | Kids only |
|---|---|
| SGUDRB / RH / RF / RL | **SGUDCB / CH / CF / CL** (Unterstufe) |
| SGODRB / RH / RF / RL | **SGODCB / CH / CF / CL** (Oberstufe) |

5. **Reservierung bearbeiten** klicken – alle markierten Reservierungen werden aktualisiert.

## 8. Rechnungsanweisung → Paymaster
Alle Schülerzimmer markieren → **Aktionen → Abrechnungsanweisung hinzufügen** → Voreinstellung **für Schulen** anhaken → **Speichern** (richtige Transaktionscodes) → **Gruppenkonto (Paymaster)** wählen → **Hinzufügen → Speichern**. Alle Leistungen der Schülerzimmer laufen automatisch auf das Gruppenkonto.
> Brauchen Lehrkräfte keine eigene Rechnung, ihre Zimmer genauso auf den Paymaster umbuchen.`,
`# School bookings in Daylight

## 1. Create a group block
Menu **Groups → Create booking**.

## 2. Find and select the school profile
**Company** → type the name → choose the matching profile on the right (otherwise create a new one).
- **Teacher contact details:** **Add contact profile** → choose an existing profile or create one → mark as **on-site contact**.

## 3. Group details (mandatory)
Group status, group name, stay dates and **rate plan**.
- **Group code:** generated automatically from name and dates.
- **Cut-off date:** rooms not picked up fall back into general availability automatically once the status is **Definite**.
- **Increase inventory:** assign more rooms than set up in the room grid.
- **Flexible group:** other room types than the default can be chosen.

### Rate plans for schools
| Code | Meaning |
|---|---|
| SGUDRB / SGUDRH / SGUDRF / SGUDRL | Lower school incl. breakfast / half board / full board / FB + packed lunch |
| SGODRB / SGODRH / SGODRF / SGODRL | Upper school incl. breakfast / half board / full board / FB + packed lunch |

Under **Policies → Add** set cancellation and deposit conditions.

## 4. Rooms in the "Room grid" tab
- **Manually:** expand the day on the left, choose rooms incl. occupancy per room type.
- **Manage grid → Assign:** several rooms/types/days at once (also different per day). Example: 2× single, 3× triple room (3 guests), 5× family room (4), 2× family room superior (4).
- Click **Create booking**.
> If you leave the form before **Create booking**, everything you entered is lost.

The **room list** shows all rooms not yet picked up; further right the number of guests per room. Currently a group can only be created for **adults** (see workaround).

## 5. Extra meals (Meeting & Event)
Book extra meals **through Meeting & Event** so they appear on the correspondence.
1. In the group booking click **3 dots → create Meeting & Event booking** on the right. Name, market segment, channel, source, business type, status and dates are copied.
2. Enter the **booking channel** and **number of attendees** (e.g. 39 people: 2 adults, 37 children) → **Add**.
3. **Packages** tab → **Add package** (blue button or **+**) → under **School rates** choose the meals → number of people → days → meeting room if needed.
4. Check everything in the **summary**. Change or remove packages via the 3 dots.
5. **Correspondence:** 3 dots next to the pin → *Meeting & Events only*, *Group booking only* or **Combination** (everything in one document).

## 6. Workaround: room occupancy for pupils
Daylight currently cannot create pure children's rooms (0 adults) – a temporary solution until Shiji delivers the feature.
1. **Room list** → scroll right → under the room click **Add** → enter the actual number of people.
2. **Export the Excel template** (3 dots). Enter the names – **first name, last name and country are mandatory**.
3. Or fill the room list directly with **dummy profiles**:
   - **Teacher Only** – teachers' rooms
   - **Kids Only** – pupils-only rooms (**not reported to the registration authority**)
   - **xySchülerinnen AT / FL / DE** (girls' rooms) and **xySchüler AT / FL / DE** (boys' rooms) – for correct **guest registration**. These profiles **must not be changed**.
> Tip: first set up at least one teachers' room (Teacher Only) and one pupils' room (Kids Only + xySchüler:innen), then copy the rows in Excel.
4. **Upload** the Excel list → create the individual reservations.

## 7. Rate plan & occupancy for "Kids Only" rooms
1. Select all rooms with the same occupancy → **Actions → Edit selected reservations → Change rate plan data**.
2. Check the count (**How many reservations are selected**).
3. Enter the number of children. **Pupils' rooms always need 1 dummy adult!**
4. Choose the matching **Kids-only rate plan** (the kids-only rate has no price for adults):

| Main rate | Kids only |
|---|---|
| SGUDRB / RH / RF / RL | **SGUDCB / CH / CF / CL** (lower school) |
| SGODRB / RH / RF / RL | **SGODCB / CH / CF / CL** (upper school) |

5. Click **Edit reservation** – all selected reservations are updated.

## 8. Billing instruction → paymaster
Select all pupils' rooms → **Actions → Add billing instruction** → tick the preset **for schools** → **Save** (correct transaction codes) → choose the **group account (paymaster)** → **Add → Save**. All charges from the pupils' rooms go to the group account automatically.
> If teachers don't need their own invoice, route their rooms to the paymaster the same way.`) },

    /* ------------------------------------------------------------------ */
    { key: 'freiplatz', order: 9, category: 'Gruppen & Schulen', title: T('Freiplatz aufbuchen in Daylight', 'Posting a free place in Daylight'),
      body: T(
`# Freiplatz aufbuchen in Daylight

Für Rezeption & Reservierung: wie Freiplätze für Schulen und Gruppen korrekt verbucht werden – **Übernachtung und Verpflegung getrennt, als Minusbuchung**.

> **Wichtig:** Der Freiplatz wird erst **am Anreisetag** gewährt und gebucht. Er lässt sich nicht im Angebot hinterlegen – bitte nichts vorab eintragen.

## 1. Transaktionscodes
| Code | Verwendung |
|---|---|
| **100-111** | Freiplatz Übernachtung **Gruppe** |
| **100-112** | Freiplatz Übernachtung **Schule** |
| **200-119** | Freiplatz Verpflegung |
| **200-120** | Freiplatz Getränk (v. a. in Deutschland) |

## 2. Preise Schulen (pro Person)
| Leistung | Preis |
|---|---|
| Frühstück | 9,50 EUR |
| Mittagessen | 12,00 EUR |
| Abendessen | 14,00 EUR |
| Lunchpaket | 7,50 EUR |

## 3. Übernachtungsanteil ausrechnen
Vom Paketpreis die enthaltenen Mahlzeiten abziehen.
**Beispiel:** Halbpension, 52,30 EUR pro Person und Nacht
- Paketpreis ÜHP 52,30 EUR
- − Frühstück 9,50 EUR
- − Abendessen 14,00 EUR
- = **Übernachtung 28,80 EUR**, Verpflegung zusammen **23,50 EUR**

Beide Beträge jeweils als **Minusbetrag** auf den passenden Code buchen.

<div data-widget="freiplatz"></div>

## 4. Zwei Wege
**Weg A – über die Zimmerliste** (Daylight wiederholt den Betrag pro Nacht)
1. Zimmerliste → Schülerzimmer → **3 Punkte → Reservierung bearbeiten → Feste Gebühren**.
2. Transaktionscode wählen.
3. Preis **als Minusbetrag, pro Person und Nacht**.
4. Zeitplan: **gesamter Aufenthalt mit Datumseingabe** (am einfachsten).
5. **Hinzufügen**. Für die Verpflegung wiederholen.

**Weg B – direkt im Rechnungsfolio** (Gesamtbetrag aller Nächte)
Beispiel 2 Nächte: 28,80 × 2 = **57,60 EUR**.
1. **Wird verbucht** klicken.
2. Transaktionscode heraussuchen.
3. Preis berechnen und **als Minusbetrag** eintragen.
4. **Bemerkung hinzufügen** – bei Minusbuchungen **Pflicht**.
5. **Buchung hinzufügen**. Für die Verpflegung wiederholen.

## 5. Vor dem Speichern prüfen
- Es ist der **Anreisetag** – nicht früher gebucht.
- Übernachtung und Verpflegung **getrennt** verbucht.
- Richtiger Code: **Gruppe oder Schule**.
- Alle Beträge als **Minusbetrag**.
- Weg B: Betrag **× Anzahl Nächte**, **Bemerkung** eingetragen.

> Bei Unklarheiten zu Preisen oder Codes **vor dem Buchen** Rücksprache halten – eine falsche Minusbuchung lässt sich im Folio nur umständlich korrigieren.`,
`# Posting a free place in Daylight

For front desk & reservations: how free places for schools and groups are posted correctly – **accommodation and meals separately, as negative postings**.

> **Important:** the free place is only granted and posted **on the day of arrival**. It cannot be stored in the offer – please don't enter anything in advance.

## 1. Transaction codes
| Code | Use |
|---|---|
| **100-111** | Free place accommodation **group** |
| **100-112** | Free place accommodation **school** |
| **200-119** | Free place meals |
| **200-120** | Free place drink (mainly relevant in Germany) |

## 2. School prices (per person)
| Service | Price |
|---|---|
| Breakfast | EUR 9.50 |
| Lunch | EUR 12.00 |
| Dinner | EUR 14.00 |
| Packed lunch | EUR 7.50 |

## 3. Work out the accommodation share
Subtract the included meals from the package price.
**Example:** half board, EUR 52.30 per person per night
- Package price HB EUR 52.30
- − breakfast EUR 9.50
- − dinner EUR 14.00
- = **accommodation EUR 28.80**, meals together **EUR 23.50**

Post both amounts as a **negative amount** on the matching code.

<div data-widget="freiplatz"></div>

## 4. Two ways
**Way A – via the room list** (Daylight repeats the amount per night)
1. Room list → pupils' room → **3 dots → Edit reservation → Fixed charges**.
2. Choose the transaction code.
3. Price **as a negative amount, per person per night**.
4. Schedule: **whole stay with dates** (easiest).
5. **Add**. Repeat for the meals.

**Way B – directly in the folio** (total for all nights)
Example 2 nights: 28.80 × 2 = **EUR 57.60**.
1. Click **Wird verbucht** (post charge).
2. Find the transaction code.
3. Calculate the price and enter it **as a negative amount**.
4. **Add a remark** – **mandatory** for negative postings.
5. **Add posting**. Repeat for the meals.

## 5. Check before saving
- It is the **day of arrival** – not posted earlier.
- Accommodation and meals posted **separately**.
- Correct code: **group or school**.
- All amounts are **negative**.
- Way B: amount **× number of nights**, **remark** entered.

> If prices or codes are unclear, check **before posting** – a wrong negative posting is awkward to correct in the folio.`) },

    /* ------------------------------------------------------------------ */
    { key: 'eod', order: 10, category: 'Tagesabschluss', title: T('Tagesabschluss (End of Day) vorbereiten & durchführen', 'Preparing and running the end of day'),
      body: T(
`# Tagesabschluss (End of Day)

Der Tagesabschluss / das **Nachtaudit** bucht die Zimmerumsätze und schaltet das **Geschäftsdatum** weiter. Nie auf das falsche Geschäftsdatum buchen, nichts offen lassen.

## 1. POS-Konten
1. POS-Konten im **Kassenwesen-Dashboard** schließen (Filter Kontotyp).
2. Alle Konten müssen **ohne Anpassung auf 0** stehen. Bei Differenzen **erst ein Ticket beim Daylight-Support** anlegen, bevor etwas geändert wird.
3. Erneut prüfen, dass alle POS-Konten auf 0 sind.
4. **Kurz vor dem EOD** auschecken: Konto öffnen → **Check Out Account** → **Auschecken und neues Konto erstellen** → Proceed. Für **alle** POS-Konten.

## 2. Bereitschaft prüfen
1. **Tagesabschluss → Tagesabschluss-Dashboard**. *Gewünschter Schließungstag* (das abzuschließende Geschäftsdatum) prüfen.
2. **Bereitschaft prüfen** klicken. Shiji prüft vier Bereiche: *Reservierungen*, *Reservierungen der Aktivität*, *Housekeeping*, *Kassenwesen*.
3. Jeden Bereich mit rotem ⊗ öffnen und die Ursache lösen → **Erneut prüfen**, bis keine Probleme mehr da sind.
4. Alles gelöst → **Tagesabschluss starten**. Das Geschäftsdatum springt weiter und die Zimmerkosten werden gebucht.
5. Danach **Tagesabschluss → Tagesabschlussprotokolle** und **Berichte → Bericht-Dashboard** / *Batch-Berichte* für die Morgenberichte prüfen.

**Warnungen (orange)** verhindern den Tagesabschluss nicht, müssen aber gelesen werden. **Probleme (rot)** müssen gelöst werden – nie mit einem offenen Problem starten. Jeder Abschnitt lässt sich aufklappen und springt direkt zur Ursache.

## 3. Probleme & Warnungen lösen
### Reservierungen
- 🔴 **Gast nicht ausgecheckt:** Abschnitt aufklappen → **Auschecken** in der Zeile → Konto öffnet sich → *Auschecken* oder *Mit offenem Konto auschecken* (nur mit Freigabe) – oder den Aufenthalt verlängern.
- 🟠 **Gast nicht eingecheckt:** nach Hausregel einchecken, stornieren oder als No-Show markieren – lässt du sie stehen, wird die Reservierung zum **No-Show**. Wenn möglich vorher anrufen oder mailen.
### Aktivitätsreservierungen
- 🟠 Nicht eingecheckt → einchecken oder stornieren/No-Show, sonst automatisch No-Show. 🟠 Nicht ausgecheckt → sonst mit offenem Konto ausgecheckt.
### Housekeeping
- 🔴 **Sleep discrepancy** (System: belegt, tatsächlich frei) → *change status* → von **belegt auf frei**.
- 🔴 **Skip discrepancy** (System: frei, tatsächlich belegt) → von **frei auf belegt**.
- 🔴 **Occupancy discrepancy** → orange Box neben *Guests* → **Remove** und speichern.
- Jede Differenz an die Abteilungsleitung melden bzw. an die nächste Schicht übergeben.
### Kassenwesen
- 🔴 **Cashier is open with payments:** wer die Kasse führt, zählt das Bargeld und schließt sie von Hand: **Schließen** neben der Kasse → ggf. Kassierer-Authentifizierung (Kassierernummer, Kassierergeheimnis, Arbeitsstation) → bestätigen.
- 🔴 **Folio benötigt Signatur** (fiskalische Signatur): **Abrechnung anzeigen** → **Retry**. Erfolgreich = Rechnungsnummer erscheint. Sonst Screenshot an **pms.support@shijigroup.com**, bevor der EOD läuft.
- 🟠 **Cashier is open, but no payments:** wird automatisch geschlossen. Offene Konten werden auf den nächsten Tag verlängert.

## Support
- Ticket-Portal: **support-intl-pms.shijigroup.com**
- Technischer Support: [Ergänzen: lokale Nummer]

## Vor und nach dem Nachtaudit
Vorher: Check-ins/-outs abschließen, offene Posten klären, **Tagesinformationsbericht** ausführen. Nachher: **neues Geschäftsdatum prüfen**.`,
`# End of day (EOD)

The end of day / **night audit** posts room revenue and moves the **business date** forward. Never post on the wrong business date and leave nothing open.

## 1. POS accounts
1. Close POS accounts in the **cashiering dashboard** (filter by account type).
2. All accounts must be on **0 without adjustments**. If there is a difference, **create a ticket with Daylight support first**, before changing anything.
3. Check again that all POS accounts are on 0.
4. **Just before EOD** check them out: open the account → **Check Out Account** → **Check out and create new account** → Proceed. For **all** POS accounts.

## 2. Check readiness
1. **Tagesabschluss → Tagesabschluss-Dashboard**. Check *Gewünschter Schließungstag* (the business date to close).
2. Click **Bereitschaft prüfen** (check readiness). Shiji checks four areas: *Reservierungen*, *Reservierungen der Aktivität*, *Housekeeping*, *Kassenwesen*.
3. Open each area with a red ⊗ and fix the cause → **Erneut prüfen** (check again) until no problems are left.
4. Everything resolved → **Tagesabschluss starten** (start day close). The business date moves forward and room charges post.
5. Afterwards check **Tagesabschluss → Tagesabschlussprotokolle** (logs) and **Berichte → Bericht-Dashboard** / *Batch-Berichte* for the morning reports.

**Warnings (orange)** don't stop the day close but must be read. **Problems (red)** must be resolved – never start with a problem open. Each section can be expanded and jumps straight to the cause.

## 3. Resolving problems & warnings
### Reservations
- 🔴 **Guest not checked out:** expand the section → **Check out** → the account opens → *Check Out* or *Check Out With Open Account* (house rule).
- 🟠 **Guest not checked in:** check them in – or continue the EOD, then the reservation becomes a **no-show**.
### Activity reservations
- 🟠 Not checked in → check in or cancel/no-show, otherwise automatically no-show. 🟠 Not checked out → otherwise checked out with an open account.
### Housekeeping
- 🔴 **Sleep discrepancy** (system: occupied, actually vacant) → *change status* → from **occupied to vacant**.
- 🔴 **Skip discrepancy** (system: vacant, actually occupied) → from **vacant to occupied**.
- 🔴 **Occupancy discrepancy** → orange box next to *Guests* → **Remove** and save.
- Report every discrepancy to the department head or hand it over to the next shift.
### Cashiering
- 🔴 **Cashier is open with payments:** the owner counts the cash and closes it by hand: **Schließen** next to the cashier → cashier login if asked (cashier number, cashier secret, workstation) → confirm.
- 🔴 **Folio still requires signing** (fiscal signature): **Abrechnung anzeigen** (view billing) → **Retry**. Success = an invoice number appears. Otherwise send a screenshot to **pms.support@shijigroup.com** before running the EOD.
- 🟠 Open cashiers without cash are closed automatically, open accounts are extended to the next day.

## Support
- Ticket portal: **support-intl-pms.shijigroup.com**
- Technical support: [Add: local number]

## Before and after the night audit
Before: finish check-ins/-outs, clear open items, run the **daily information report**. After: **check the new business date**.`) },

    /* ------------------------------------------------------------------ */
    { key: 'deposits', order: 11, category: 'Abrechnung & Kasse', title: T('Anzahlungen, Zwischenzahlungen & Korrekturen (TSE / GlobalTrust)', 'Deposits, interim payments & corrections (TSE / GlobalTrust)'),
      body: T(
`# Anzahlungen, Zwischenzahlungen & Korrekturen

Bei jeder Anzahlung muss eine Rechnung mit **sichtbarer Signatur oder QR-Code** gedruckt bzw. heruntergeladen werden.
- 🇦🇹 **Österreich:** Signatur über den **GlobalTrust-Adapter**
- 🇩🇪 **Deutschland:** Signatur über das **TSE-Gerät** (zertifiziert, am Arbeitsplatz/LAN angeschlossen)

## Begriffe
- **Folio** = Gästerechnung; eine Reservierung kann mehrere Folios/Fenster haben (Gast, Firma).
- **Korrektur** = behebt einen Buchungsfehler (meist am selben Tag), der Gast zahlt ihn nie.
- **Rückerstattung** = gibt bereits bezahltes Geld zurück.

## 1. Vorauszahlung (vor Anreise)
Abrechnung einer Reservierung im Status **Reserved / Due-In** → Folio 1 → **Deposit**. Zahlungsdaten und offener Betrag werden vorgeschlagen (anpassbar); Transaktionscode *Advanced Deposit*. Danach erscheint ein beglichenes **Folio 2**.

## 2. Anzahlung vor Ort / Zwischenzahlung (In-House)
Abrechnung im Status **In-House** → Folio 1 → **Payment** → Betrag eingeben. Bei Anzahlung mit USt-Ausweis den Code **„Internal Revenue – Deposit 10 %“** wählen.

## 3. Korrektur vor dem Check-in
Nur für den **Rechnungsempfänger** (keine Rückerstattung). Aktionsmenü des Folios *Settled* → **Correct Advanced Deposit / Vorauszahlung korrigieren** → **Change Invoice Recipient / Anderes Profil suchen** (Individuell, Firma, Reisebüro) → **Grund** (Pflicht).
Ergebnis: drei Folios – korrigierte Rechnung, Gutschrift mit Grund, verbleibende Transaktion.

## 4. Rückerstattung vor dem Check-in
Nur wenn **Online-Zahlung** gewählt wurde (*CC Interfaced / CC Online*). Aktionsmenü *Settled* → **Refund Deposit / Vorauszahlung erstatten**. **Keine Teilerstattung.** Online-Zahlungen gehen automatisch auf dieselbe Karte zurück, alle anderen manuell (Überweisung). **Grund** ist Pflicht.

## 5. Rückerstattung einer Zwischenzahlung nach Check-in
Folio-Fenster mit der Vorauszahlungsrechnung → 3 Punkte → **Refund Prepayment** → Grund → **Refund**. Nur vollständig. Karten automatisch, Bargeld/Überweisung manuell. Daylight erstellt eine Gutschrift.

## 6. Status In-House, Storniert, No-Show
Die Zahlung steht dann als Anzahlungs-Transaktionscode, **nicht** als Zahlung → bei Kartenzahlung keine Korrektur/Rückerstattung im System möglich. Rückzahlung nur per **Überweisung**.

## „Wird verbucht“ oder „Bezahlung“?
- **Bezahlung:** Der Gast zahlt **jetzt** (Bar, Karte …).
- **Wird verbucht:** Betrag geht auf **ein anderes Konto** (Firma, Verrechnungskonto, Masterfolio).
- Faustregel: Geld kommt heute herein → *Bezahlung*. Geht an einen Debitor → *Wird verbucht*. Im Zweifel Schichtleitung fragen.

## Offenes Konto auschecken
Firma als Debitor freigegeben (Profil, Rechnungsadresse, UID)? Freigabe der Schichtleitung einholen → Saldo auf Verrechnungskonto übertragen/routen → Gästefolio = **0,00** → Check-out → Rechnung senden/drucken. **Nie ohne Freigabe schließen.**`,
`# Deposits, interim payments & corrections

For every deposit an invoice with a **visible signature or QR code** must be printed or downloaded.
- 🇦🇹 **Austria:** signed via the **GlobalTrust adapter**
- 🇩🇪 **Germany:** signed via the **TSE device** (certified, connected to the workstation/LAN)

## Terms
- **Folio** = guest bill; a reservation can have several folios/windows (guest, company).
- **Correction** = fixes a posting error (usually the same day), the guest never pays it.
- **Refund** = gives back money already paid.

## 1. Advance deposit (before arrival)
Billing of a reservation in status **Reserved / Due-In** → folio 1 → **Deposit**. Payment details and open amount are suggested (can be changed); transaction code *Advanced Deposit*. A settled **folio 2** then appears.

## 2. On-site deposit / interim payment (in-house)
Billing in status **In-House** → folio 1 → **Payment** → enter the amount. For a deposit showing VAT choose the code **"Internal Revenue – Deposit 10 %"**.

## 3. Correction before check-in
Only for the **invoice recipient** (no refund). Action menu of the *Settled* folio → **Correct Advanced Deposit** → **Change Invoice Recipient / Search other profile** (individual, company, travel agent) → **reason** (mandatory).
Result: three folios – corrected invoice, credit note with reason, remaining transaction.

## 4. Refund before check-in
Only if **online payment** was chosen (*CC Interfaced / CC Online*). Action menu *Settled* → **Refund Deposit**. **No partial refund.** Online payments go back to the same card automatically, all others manually (bank transfer). **Reason** is mandatory.

## 5. Refund of an interim payment after check-in
Folio window with the prepayment invoice → 3 dots → **Refund Prepayment** → reason → **Refund**. Full amount only. Cards automatically, cash/transfer manually. Daylight creates a credit note.

## 6. Status in-house, cancelled, no-show
The payment then shows as a deposit transaction code, **not** as a payment → for card payments no correction/refund is possible in the system. Refund only by **bank transfer**.

## "Wird verbucht" or "Bezahlung"?
- **Bezahlung (payment):** the guest pays **now** (cash, card …).
- **Wird verbucht (posted/transferred):** the amount goes to **another account** (company, city ledger, master folio).
- Rule of thumb: money comes in today → *Bezahlung*. Goes to a debtor → *Wird verbucht*. If unsure ask the shift lead.

## Checking out an open account
Company approved as a debtor (profile, billing address, VAT number)? Get the shift lead's approval → transfer/route the balance to the direct-bill account → guest folio = **0.00** → check out → send/print the invoice. **Never close without approval.**`) },

    /* ------------------------------------------------------------------ */
    { key: 'cashier', order: 12, category: 'Abrechnung & Kasse', title: T('Kasse schließen, Drop & Lost Postings', 'Closing the cashier, drop & lost postings'),
      body: T(
`# Kasse schließen, Drop & Lost Postings

## Kasse schließen (Schichtende)
1. Bargeld zählen und mit dem Kassensaldo in **Kassenwesen → Kassiererstatus-Dashboard** (Spalte *Saldo*) vergleichen; prüfen, dass **Belege und Bargeld übereinstimmen**.
2. An der eigenen Kasse **Schließen** klicken. Fragt Shiji nach der Kassierer-Authentifizierung: Kassierernummer, Kassierergeheimnis, Arbeitsstation → Bestätigen.
3. In Google das Lesezeichen **Rezeption** → **Kasse-Excel** → eigenen Namen suchen → Belegbeträge und Bargeld eintragen und prüfen.
4. **Drop** – das Bargeld abschöpfen – ist **jeden Tag sehr wichtig**.
5. **Gutschein oder Auszahlung:** im System erfassen und **Beleg aufbewahren**, damit du das Geld zurückbekommst.

Kassenstand bei Schichtbeginn (Rezi Salzburg): **Soll € 300** – Differenzen sofort melden.

## Lost Postings
Manchmal ist eine Zahlung beim Zahlungsanbieter (**Adyen**) abgeschlossen, kann aber nicht auf das Gästefolio gebucht werden. Dann landet sie auf dem **Lost-Postings-Konto** und muss manuell übertragen werden. Die Buchung enthält Zimmer, Kontonummer und Grund (z. B. *user is not recognised to cashier 2*).

### So verhinderst du Lost Postings
Eine Zahlung kann **bis zu 180 Sekunden** dauern. Währenddessen **nicht**:
- den Browser aktualisieren
- die Kasse schließen
- an mehreren Arbeitsplätzen gleichzeitig angemeldet sein
- mehrere Tabs während der Zahlung nutzen
- vergessen, sich an der aktuell offenen Kasse anzumelden

### Am Ende jeder Schicht
Lost-Postings-Konto prüfen und Buchungen auf das richtige Konto übertragen.

### Lost-Postings-Konto anlegen (einmalig)
Kassenwesen → **Konto erstellen** → Firma, Name → Kontogruppe **Interface** → **External Account #** (immer dieselbe Nummer, auch nach Neuanlage) → Marktsegment **House Use** → Konto erstellen.`,
`# Closing the cashier, drop & lost postings

## Close your cashier (end of shift)
1. Count your cash and compare it with your cashier balance in **Kassenwesen → Kassiererstatus-Dashboard** (*Saldo* column); check that **receipts and cash match**.
2. Click **Schließen** (close) on your cashier. If Shiji asks for the cashier login: cashier number, cashier secret, workstation → Bestätigen.
3. In Google open the **Rezeption** bookmark → **Kasse Excel** → find your name → enter receipt amounts and cash, and check.
4. The **drop** – taking out the cash – is **very important every day**.
5. **Voucher (Gutschein) or pay-out:** record it in the system and **keep a receipt** so you get the money back.

Cash float at the start of shift (front desk Salzburg): **target € 300** – report differences immediately.

## Lost postings
Sometimes a payment is completed at the payment provider (**Adyen**) but cannot be posted to the guest folio. It then lands on the **lost postings account** and must be transferred manually. The posting shows room, account number and reason (e.g. *user is not recognised to cashier 2*).

### How to prevent lost postings
A payment can take **up to 180 seconds**. During that time **don't**:
- refresh the browser
- close the cashier
- be logged in at several workstations at once
- use several tabs during the payment
- forget to log in to the currently open cashier

### At the end of every shift
Check the lost postings account and transfer postings to the right account.

### Creating the lost postings account (once)
Cashiering → **Create account** → company, name → account group **Interface** → **External Account #** (always the same number, also when re-created) → market segment **House Use** → create account.`) },

    /* ------------------------------------------------------------------ */
    { key: 'small-tasks', order: 13, category: 'Rezeption', title: T('Kleine Abläufe: E-Mails, Babybett, VIP, Firmenrechnung', 'Small procedures: e-mails, baby cot, VIP, company invoice'),
      body: T(
`# Kleine Abläufe an der Rezeption

## E-Mail mit Bestätigung, Stornierung oder Änderung
1. Buchungsnummer in die **Reservierungssuche** eingeben.
2. Prüfen, ob die Daten stimmen.
3. **Präferenzen** prüfen; bei Bedarf Notiz oder Präferenz ergänzen (z. B. Babybett).
4. Bei **Booking.com, Expedia oder HRS** die Buchungsnummer kopieren und vermerken, ob **SZ** (Selbstzahler) oder **VCC** (virtuelle Kreditkarte).

## Babybett
1. **HSK-Notiz** hinzufügen.
2. In der Buchung die Präferenz **Babybett** hinzufügen.
3. Task **„Babybett aufstellen“** anlegen – Datum und Uhrzeit auf den **Anreisetag am Morgen**.

## VIP-Status
1. Im Gastprofil **VIP-Status** wählen.
2. Notiz an HSK: **Mozartkugel und Wasser**.
3. Vermerken, ob VIP wegen **High Rate** oder als **Stammgast (Return Guest)**.
4. Optional Task **„VIP Amenity aufstellen“** mit korrektem Datum und Uhrzeit.
Den Task-Report (Front Desk, General, VIP) und alle VIP-Amenity-Tasks an die **Bar** geben.

## Firmenrechnung
Im Kassenwesen-Konto mit **+** ein neues Folio anlegen und die Firma unter **Abrechnung** hinzufügen (Unternehmensprofil vorher im Profil-Dashboard anlegen). UID-Nummer prüfen.

## Adresse auf einer Rechnung ändern
1. Adresse zuerst im **Gäste- bzw. Firmenprofil** korrigieren (auch für künftige Rechnungen).
2. Bei Firmen die **UID-Nummer** prüfen.
3. Ist die Rechnung schon ausgestellt: **nicht ändern**, sondern korrigierte Rechnung bzw. Rechnungskopie laut Hausregel.
4. Grund in der Reservierung notieren.

## Zahlung buchen (Check-out)
Zimmernummer → **Begleichung** → **MotoTool** und Kartenart. Der Betrag muss **genau** dem abgebuchten Betrag entsprechen.

## Nullkonten auschecken
Um **11:00 Uhr** im Kassenwesen-Dashboard **Nullkonto** wählen und alle 0-Konten auschecken. Alle Konten vollständig oder **mit Konto** auschecken.

## VCC über EVO Payments
**Vorgänge anlegen** → RSK-Nummer bei **Fremdbelegnummer und Bestellung** → **Initiieren** → **Aktion ausführen**. Grün = ok, rot = nochmals prüfen.

## Frühstück als Zusatzleistung
Erst prüfen, ob Frühstück im **Ratencode** enthalten ist – dann nichts zusätzlich buchen. Sonst als Paket/Extra mit Personenzahl und Datum; in der Folio-Vorschau Preis, Buchungscode und richtiges Folio prüfen. Allergien/Ernährung in die Notiz.

## Fundsachen (Lost & Found)
Über das **Task Management**: Aufgabentyp Fundsache an Reservierung oder Profil hängen. Status: *Lost by Guest, Found by Hotel, Retrieved, Prepare for Delivery, Sent to Guest, Disposed*. Beschreibung: *Verloren am, Ort, weitere Infos*. Aufbewahrung standardmäßig **3 Monate**. Suche im Task-Dashboard nach Name (z. B. „Grüne Jacke“).`,
`# Small procedures at the front desk

## E-mail with a confirmation, cancellation or change
1. Enter the booking number in the **reservation search**.
2. Check that the dates are correct.
3. Check the **preferences**; add a note or preference if needed (e.g. baby cot).
4. For **Booking.com, Expedia or HRS** copy the booking number and note whether **SZ** (guest pays) or **VCC** (virtual credit card).

## Baby cot
1. Add a **housekeeping (HSK) note**.
2. Add the **baby cot** preference to the booking.
3. Create the task **"Set up baby cot"** – date and time on the **morning of arrival**.

## VIP status
1. In the guest profile select **VIP status**.
2. Note to HSK: **Mozartkugel and water**.
3. Note whether VIP for **high rate** or as a **return guest**.
4. Optionally create the task **"Set up VIP amenity"** with the correct date and time.
Give the task report (Front Desk, General, VIP) and all VIP amenity tasks to the **bar**.

## Company invoice
In the cashiering account create a new folio with **+** and add the company under **Billing** (create the company profile in the profile dashboard first). Check the VAT number.

## Change the address on an invoice
1. First correct the address in the **guest or company profile** (also for future invoices).
2. For companies check the **VAT (UID) number**.
3. If the invoice has already been issued: **don't edit it**, issue a corrected invoice or invoice copy according to house rules.
4. Note the reason in the reservation.

## Posting a payment (check-out)
Room number → **Begleichung** (settlement) → **MotoTool** and card type. The amount must match **exactly** what was charged.

## Checking out zero accounts
At **11:00** select **Nullkonto** (zero account) on the cashiering dashboard and check out all 0 accounts. Check out every account completely or **with account**.

## VCC via EVO Payments
**Vorgänge anlegen** (create transactions) → RSK number in **Fremdbelegnummer und Bestellung** → **Initiieren** → **Aktion ausführen**. Green = OK, red = check again.

## Breakfast as an add-on
First check whether breakfast is included in the **rate code** – then don't add anything. Otherwise add it as a package/extra with number of people and dates; in the folio preview check price, posting code and the right folio. Allergies/diet in the note.

## Lost & found
Via **Task Management**: attach a lost & found task type to the reservation or profile. Statuses: *Lost by Guest, Found by Hotel, Retrieved, Prepare for Delivery, Sent to Guest, Disposed*. Description: *lost on, location, further info*. Default holding time **3 months**. Search the task dashboard by name (e.g. "green coat").`) },

    /* ------------------------------------------------------------------ */
    { key: 'how-to', order: 14, category: 'Shiji / Daylight PMS', title: T('Praxisanleitungen Schritt für Schritt (Modul 13)', 'Step-by-step guides (module 13)'),
      body: T(
`# Praxisanleitungen Schritt für Schritt (Modul 13)

Schritte mit **[Prüfen]** hängen von Version und Konfiguration ab – Trainer:in prüft die Menünamen im Live-System.

## 13.1 Busparkplatz über den Events-Raumplaner
1. Events-Dashboard → Veranstaltung/Gruppe suchen.
2. Raumplaner der Veranstaltung öffnen. [Prüfen]
3. Datum und Uhrzeit passend zu An- und Abreise des Busses.
4. Busparkplatz aus der Liste der Räume/Ressourcen hinzufügen.
5. Notiz: Kennzeichen, Busunternehmen, Fahrer:in mit Telefonnummer. Doppelbelegung prüfen.

## 13.2 Frühstück als Zusatzleistung
Siehe *Kleine Abläufe*. Erst Ratencode prüfen!

## 13.3 Busparkplatz in der Abrechnung
Folio bzw. Masterkonto öffnen → Leistung mit Buchungscode Busparken [Ergänzen: Code und Preis] → Betrag, Menge (Tage), Notiz mit Kennzeichen → bei zentraler Zahlung Routing prüfen.

## 13.4 Konto als offenes Konto auschecken
Siehe *Anzahlungen & Korrekturen*. Saldo danach **0,00**, nie ohne Freigabe.

## 13.5 „Wird verbucht“ oder „Bezahlung“
Geld kommt heute herein → **Bezahlung**. Betrag geht an einen Debitor → **Wird verbucht**.

## 13.6 Adresse auf einer Rechnung ändern
Profil korrigieren → UID prüfen → ausgestellte Rechnung nicht ändern, sondern korrigierte Rechnung → Grund notieren.

## 13.7 Verfügbarkeit nach Zimmerkategorie
**Reservierungen → Zimmertyp Verfügbarkeit** → Zeitraum und Kategorien (rote negative Zahl = überbucht: nicht verkaufen, Dienstleitung informieren) → verkaufte, freie, gesperrte Zimmer und Restriktionen (Mindestaufenthalt, Anreise gesperrt) ablesen → Warteliste/Überbuchung/OOO prüfen, bevor ein Preis oder eine Zusage genannt wird.

## 13.8 Warteschlange
Reservierung öffnen → ⋮ **Zur Warteschlange hinzufügen** → Gepäck aufbewahren, Handynummer notieren → Notiz (Gepäck, Wunschzimmer, Kontakt) → bevorzugte Reinigung anfordern → wird ein Zimmer frei: zuweisen, einchecken, Schlüssel, Gast informieren.

## 13.9 Firmenprofil anlegen
Mit Firmenname und Ort suchen → neues Profil Typ **Firma** → Name, Rechnungsadresse, UID, E-Mail, Telefon, Ansprechperson → Zahlungsbedingungen [Ergänzen: Hausregel] → Gäste/Reservierungen verknüpfen.

## 13.10 Status mehrerer Zimmer ändern
**Housekeeping → Housekeeping-Dashboard** → nach Stockwerk/Status filtern (z. B. alle schmutzigen) → mehrere Zimmer markieren oder *alle auswählen* → **Zimmerstatus ändern** (sauber/inspiziert) bestätigen – nur, wenn Housekeeping es bestätigt hat. **Vorher prüfen, dass kein belegtes Zimmer dabei ist.**

## 13.11 Housekeeping-Bericht drucken
Berichte → Housekeeping-Bericht → Geschäftsdatum und Filter → ausführen → drucken/PDF.

## 13.12 Tagesinformationsbericht (Daily Information Report)
Berichte → Tagesinformationsbericht → **Geschäftsdatum kontrollieren** → ausführen → drucken/exportieren. Vor und nach dem Nachtaudit, wenn die Übergabe es verlangt.`,
`# Step-by-step guides (module 13)

Steps marked **[Check]** depend on version and configuration – the trainer checks the menu names in the live system.

## 13.1 Add a bus parking space via the Events room planner
1. Events dashboard → find the event/group.
2. Open the event's room planner. [Check]
3. Date and time to match the bus's arrival and departure.
4. Add the bus parking space from the list of rooms/resources.
5. Note: plate number, bus company, driver and phone number. Check for double booking.

## 13.2 Breakfast as an add-on
See *Small procedures*. Check the rate code first!

## 13.3 Bus parking in billing
Open the folio or master account → post a charge with the bus parking code [Add: code and price] → amount, quantity (days), note with plate number → if paid centrally, check the routing.

## 13.4 Check out an account as an open account
See *Deposits & corrections*. Balance afterwards **0.00**, never without approval.

## 13.5 "Wird verbucht" or "Bezahlung"
Money comes in today → **Bezahlung**. Amount goes to a debtor → **Wird verbucht**.

## 13.6 Change the address on an invoice
Correct the profile → check VAT number → don't edit an issued invoice, issue a corrected one → note the reason.

## 13.7 Availability by room type
**Reservierungen → Zimmertyp Verfügbarkeit** → date range and room types (red negative number = overbooked: do not sell, tell the duty manager) → read sold, available, blocked rooms and restrictions (minimum stay, closed to arrival) → check waitlist/overbooking/OOO before quoting a price or confirming.

## 13.8 Queue (Warteschlange)
Open the reservation → ⋮ **Zur Warteschlange hinzufügen** → store luggage, note the mobile number → note (luggage, preferred room, contact) → request a priority clean → when a room is free: assign, check in, key, inform the guest.

## 13.9 Create a company profile
Search by company name and city → new profile type **Company** → name, billing address, VAT number, e-mail, phone, contact person → payment terms [Add: house rule] → link guests/reservations.

## 13.10 Change the status of several rooms
**Housekeeping → Housekeeping-Dashboard** → filter by floor/status (e.g. all dirty) → select several rooms or *select all* → **Zimmerstatus ändern** (clean/inspected) – only when housekeeping has confirmed it. **Check first that no occupied room is included.**

## 13.11 Print the housekeeping report
Reports → housekeeping report → business date and filters → run → print/PDF.

## 13.12 Daily information report
Reports → daily information report → **check the business date** → run → print/export. Before and after the night audit if the handover requires it.`) },

    /* ------------------------------------------------------------------ */
    { key: 'outage', order: 15, category: 'Shiji / Daylight PMS', requireRead: true, title: T('Systemausfall, Fehler melden & Eskalation', 'System outage, reporting errors & escalation'),
      body: T(
`# Systemausfall, Fehler melden & Eskalation

## Eskalationsweg
Rezeption → **Schichtleitung** → **Hausleitung** → IT / Shiji-Support. [Ergänzen: Namen und Nummern]

## Wenn Shiji nicht funktioniert
1. **Schichtleitung und IT bzw. Shiji-Support informieren.**
2. **Ausfallverfahren starten:** Meldezettel auf Papier, manuelle Liste der Anreisen und der Gäste im Haus (Sicherungsliste), Schlüssel manuell ausgeben, Zahlungen sorgfältig festhalten, alle Belege aufbewahren. [Ergänzen: Ablageort der Sicherung]
3. Nach dem Ausfall **alles im System nacherfassen** und auf Dubletten oder fehlende Buchungen prüfen.

## Einen Fehler melden
Was wurde getan? Was wurde erwartet? Was ist passiert? **Reservierungs- oder Zimmernummer, Uhrzeit, Benutzer, Fehlermeldung, Screenshot.**
- Ticket-Portal: **support-intl-pms.shijigroup.com**
- E-Mail: **pms.support@shijigroup.com**

## Doppelbuchung / Überbuchung
Echte Verfügbarkeit prüfen (anstehende Stornos, Abreisen), Upgrade-Möglichkeiten prüfen, **Hausleitung sofort informieren**, Alternative suchen (andere Kategorie oder Partnerhaus), Entschädigung laut Hausregel, Gäste persönlich informieren.

## Sicherheits- oder Datenschutzvorfall
Verlorener Schlüssel, falsch versendete Gästedaten, unberechtigte Anfrage → **sofort melden**.

## Gast ohne Bezahlung abgereist
Sofort der Schichtleitung melden. Das Konto **nie ohne Freigabe** schließen.`,
`# System outage, reporting errors & escalation

## Escalation path
Front desk → **shift lead** → **property management** → IT / Shiji support. [Add: names and numbers]

## If Shiji is not working
1. **Inform the shift lead and IT or Shiji support.**
2. **Start the outage procedure:** paper registration forms, manual list of arrivals and in-house guests (backup list), issue keys manually, record payments carefully, keep all receipts. [Add: where the backup is kept]
3. After the outage **enter everything in the system** and check for duplicates or missing postings.

## Reporting an error
What was done? What was expected? What happened? **Reservation or room number, time, user, error message, screenshot.**
- Ticket portal: **support-intl-pms.shijigroup.com**
- E-mail: **pms.support@shijigroup.com**

## Double booking / overbooking
Check real availability (upcoming cancellations, departures), check upgrade options, **inform property management immediately**, find an alternative (other room type or partner hotel), compensation according to house rules, inform the guests personally.

## Security or data protection incident
Lost key, guest data sent to the wrong person, unauthorised request → **report immediately**.

## Guest left without paying
Report to the shift lead immediately. **Never** close the account without approval.`) },

    /* ------------------------------------------------------------------ */
    { key: 'hk-logic', order: 16, category: 'Shiji / Daylight PMS', title: T('Housekeeping: Status & automatische Zuweisung', 'Housekeeping: status & automatic assignment'),
      body: T(
`# Housekeeping: Status & automatische Zuweisung

## Statusfluss
belegt → Abreise → **schmutzig** → **sauber** → **kontrolliert** → frei und bereit.
- **Außer Betrieb (OOO):** aus dem Bestand genommen, nicht verkaufbar.
- **Außer Verkauf (OOS):** vorübergehend nicht verfügbar. [Ergänzen: Definitionen im Haus]
Widersprüche erkennen (z. B. Gast im Zimmer, Status schmutzig). Technikproblem melden und Zimmer **mit Grund und Datum** sperren; nach der Reparatur wieder freigeben.

## Automatische Zimmerzuweisung
Das System rechnet im Hintergrund laufend die beste Gesamtzuweisung (bei jeder Neuanlage, Stornierung, Datums- oder Kategorieänderung).
- Berücksichtigt **Präferenzen/Attribute** (Pflicht-Attribute können blockieren).
- **Rangfolge:** Gruppen (möglichst gleicher Stock) → VIP → Einzelreservierungen.
- Ziel ist ein **guter Durchschnitt** für alle – nicht das perfekte Zimmer für eine Person.

## Automatische Aufgabenverteilung (Task Sheets)
Abhängig von **Anzahl Zimmermädchen/-burschen** und **Ziel-Aufwandspunkten**:
- Keine Werte → nach Nähe, je Sektion bzw. Stockwerk ein Blatt
- Nur Anzahl → ein Blatt pro Person, gleich verteilt
- Nur Zielpunkte → minimale Anzahl Blätter (±5–10 %)
- Beide → ein Blatt pro Person nach Sektion/Stockwerk; Überschuss bleibt unzugewiesen
**Reihenfolge im Blatt:** freie Zimmer → Anreisezimmer → früheste Abreisen → früheste Anreisen → VIP/Mitglieder/Sonderwünsche.`,
`# Housekeeping: status & automatic assignment

## Status flow
occupied → departure → **dirty** → **clean** → **inspected** → vacant and ready.
- **Out of order (OOO):** taken out of inventory, not sellable.
- **Out of service (OOS):** temporarily unavailable. [Add: house definitions]
Spot contradictions (e.g. guest in the room, status dirty). Report maintenance problems and block the room **with reason and date**; release it again after the repair.

## Automatic room assignment
The system continuously calculates the best overall assignment in the background (on every new booking, cancellation, date or room type change).
- Takes **preferences/attributes** into account (required attributes can block).
- **Ranking:** groups (same floor if possible) → VIP → individual reservations.
- The aim is a **good average** for everyone – not the perfect room for one person.

## Automatic task sheets
Depends on **number of attendants** and **target effort points**:
- No values → by proximity, one sheet per section or floor
- Only number → one sheet per attendant, split evenly
- Only target points → minimum number of sheets (±5–10 %)
- Both → one sheet per attendant by section/floor; extra rooms stay unassigned
**Order on the sheet:** vacant rooms → arrival rooms → earliest departures → earliest arrivals → VIP/members/special requests.`) },

    /* ------------------------------------------------------------------ */
    { key: 'trainer-exam', order: 90, category: 'Trainer', managersOnly: true, title: T('Prüfung Teil B, C & D – Fragen und Lösungsschlüssel', 'Exam parts B, C & D – questions and answer key'),
      body: T(
`# Prüfung – Teil B, C & D (nur Trainer:innen)

Teil A (Multiple Choice, 20 Fragen) läuft automatisch im Kurs **Shiji Rezeption – Grundausbildung**. Teil B und C werden im Gespräch oder schriftlich abgefragt. **Gesamt: 100 Punkte, bestanden ab 85.** Teil D: alle 11 Praxisaufgaben bestanden (Checkliste **Praxisprüfung P1–P11**).

## Teil B: Kurzantworten (10 × 3 Punkte = 30)
1. **Schritte eines Standard-Check-ins?** – Reservierung finden, Notizen lesen, Ausweis prüfen, Daten und Aufenthalt bestätigen, bereites Zimmer zuweisen, Zahlung/Autorisierung, Check-in abschließen, Schlüssel ausgeben, Hausinformationen erklären.
2. **Korrektur vs. Rückerstattung?** – Korrektur behebt einen Buchungsfehler (meist am selben Tag), der Gast zahlt ihn nie. Rückerstattung gibt bereits bezahltes Geld zurück.
3. **Drei Angaben beim Check-in?** – Identität (Ausweis/Pass), Namensübereinstimmung, Datum und Kategorie, Rate, Personenzahl, Zahlungsart, Meldedaten/Unterschrift, Kontaktdaten.
4. **Gästefolio vs. Firmen-/Masterfolio?** – Gästefolio: was der Gast selbst zahlt. Firmen-/Masterfolio: was der Firma verrechnet wird. Routing bestimmt, was wohin geht.
5. **Verlängerung um zwei Nächte – was prüfen?** – Verfügbarkeit, Rate und Restriktionen, ob das Zimmer bleiben kann, Zahlung/Garantie; danach Notizen und Housekeeping aktualisieren.
6. **Walk-in bei fast vollem Haus?** – Echte Verfügbarkeit (auch Stornos/No-Shows), Rate und Restriktionen, Reservierung anlegen und Zahlung einholen oder Alternative organisieren. Schichtleitung informieren.
7. **Garantie – zwei Arten?** – Sichert dem Haus die Zahlung bzw. hält das Zimmer. Kreditkarte, Anzahlung, Firmenverrechnung.
8. **Housekeeping- vs. Rezeptionsstatus?** – Rezeptionsstatus beschreibt den Gast, Housekeeping-Status die Sauberkeit. Ein Zimmer kann frei und schmutzig sein oder kontrolliert und der Gast noch nicht da.
9. **Inhalt einer Fehlermeldung?** – Was getan, erwartet, passiert; Reservierungs-/Zimmernummer, Uhrzeit, Benutzer, Fehlermeldung, Screenshot.
10. **Zwei schützenswerte Daten und wie?** – Ausweisnummern, Kartendaten, Adressen, Gesundheits-/Allergiedaten, Telefonnummern. Nur Nötiges speichern, keine Kartendaten in Notizen, nichts am Telefon/öffentlich weitergeben, abmelden.

## Teil C: Praxisfälle (5 × 6 Punkte = 30)
1. **Verärgerter Gast beim Check-out bestreitet eine Restaurantbuchung.** – Ruhig zuhören; Folio öffnen, Buchung finden (Datum, Outlet, Zimmer); mit POS-Daten abgleichen; nur mit Freigabe korrigieren, wenn belegt; höflich erklären; notieren; ungeklärt → Hausleitung.
2. **15 Uhr: zwei Anreisen mehr als Zimmer einer Kategorie.** – Daten prüfen, Stornos/Abreisen ansehen, Upgrades prüfen, Hausleitung sofort informieren, Alternativen (andere Kategorie/Partnerhaus), Entschädigung laut Hausregel, Gäste persönlich informieren.
3. **VIP-Stammgast, bevorzugtes Zimmer belegt.** – Notizen/Vorlieben lesen, nächstbestes Zimmer oder freigegebenes Upgrade, Housekeeping um frühe Vorbereitung bitten, ehrlich und herzlich informieren, Aufmerksamkeit laut Hausregel, Notizen aktualisieren.
4. **Firma zahlt Zimmer und Steuer, Gast Minibar und Parken.** – Firmenfolio (Fenster) anlegen, Zimmer + Steuer dorthin routen, Extras bleiben am Gästefolio; mit Testbuchung prüfen; beim Check-out beide Folios kontrollieren, Gast zahlt, Firmenrechnung mit UID senden.
5. **18 Uhr: Shiji lädt nicht, zwölf Anreisen.** – Schichtleitung und IT/Support informieren, Ausfallverfahren (Papiermeldezettel, manuelle Listen, Schlüssel manuell, Zahlungen festhalten, Belege aufbewahren), danach alles nacherfassen und auf Dubletten prüfen.

## Teil D: Praxisprüfung
Alle Aufgaben P1–P11 müssen bestanden sein. **P11:** Reservierung als Warteliste gekennzeichnet, blockiert keinen Zimmerbestand, Gast wurde informiert, dass sie noch nicht bestätigt ist.`,
`# Exam – parts B, C & D (trainers only)

Part A (multiple choice, 20 questions) runs automatically in the course **Shiji front desk – basic training**. Parts B and C are asked in conversation or in writing. **Total: 100 points, pass from 85.** Part D: all 11 practical tasks passed (checklist **Practical exam P1–P11**).

## Part B: short answers (10 × 3 points = 30)
1. **Steps of a standard check-in?** – Find the reservation, read notes, check ID, confirm details and stay, assign a ready room, payment/authorisation, complete check-in, hand over key, explain hotel information.
2. **Correction vs. refund?** – A correction fixes a posting error (usually same day), the guest never pays it. A refund gives back money already paid.
3. **Three details checked at check-in?** – Identity (ID/passport), name match, dates and room type, rate, number of guests, payment method, registration data/signature, contact details.
4. **Guest folio vs. company/master folio?** – Guest folio: what the guest pays. Company/master folio: what is billed to the company. Routing decides what goes where.
5. **Extension by two nights – what do you check?** – Availability, rate and restrictions, whether the room can stay, payment/guarantee; then update notes and housekeeping.
6. **Walk-in when nearly full?** – Real availability (also cancellations/no-shows), rate and restrictions, create the reservation and take payment or organise an alternative. Inform the shift lead.
7. **Guarantee – two types?** – Secures payment / holds the room. Credit card, deposit, company billing.
8. **Housekeeping vs. front desk status?** – Front desk status describes the guest, housekeeping status the cleanliness. A room can be vacant and dirty, or inspected with the guest not yet arrived.
9. **What goes into an error report?** – What was done, expected, happened; reservation/room number, time, user, error message, screenshot.
10. **Two kinds of protected data and how?** – ID numbers, card data, addresses, health/allergy data, phone numbers. Store only what's needed, no card data in notes, don't share by phone/publicly, log out.

## Part C: practical cases (5 × 6 points = 30)
1. **Angry guest at check-out disputes a restaurant charge.** – Listen calmly; open the folio, find the posting (date, outlet, room); compare with POS data; correct only with approval if proven; explain politely; note it; unresolved → property management.
2. **3 pm: two more arrivals than rooms in a category.** – Check data, look at cancellations/departures, check upgrades, inform management immediately, alternatives (other category/partner hotel), compensation per house rule, inform guests personally.
3. **VIP repeat guest, preferred room occupied.** – Read notes/preferences, next best room or approved upgrade, ask housekeeping to prepare early, inform honestly and warmly, small attention per house rule, update notes.
4. **Company pays room and tax, guest pays minibar and parking.** – Create a company folio (window), route room + tax there, extras stay on the guest folio; test with a posting; at check-out check both folios, guest pays, send company invoice with VAT number.
5. **6 pm: Shiji won't load, twelve arrivals.** – Inform shift lead and IT/support, outage procedure (paper forms, manual lists, manual keys, record payments, keep receipts), afterwards enter everything and check for duplicates.

## Part D: practical exam
All tasks P1–P11 must be passed. **P11:** the reservation is marked as waitlist, blocks no room inventory, and the guest was told it is not yet confirmed.`) },

    /* ------------------------------------------------------------------ */
    { key: 'trainer-fill', order: 91, category: 'Trainer', managersOnly: true, title: T('Vor der Schulung: hausspezifische Angaben ergänzen', 'Before training: add house-specific details'),
      body: T(
`# Vor der Schulung: hausspezifische Angaben ergänzen

Diese Punkte hängen vom jeweiligen JUFA Hotel ab. Bitte vor der ersten Schulung in den Wiki-Seiten ergänzen (Seite öffnen → **Bearbeiten**) und alle Stellen mit **[Ergänzen]** bzw. **[Prüfen]** ersetzen.

- Support-Kontakt / Ticketprozess, Eskalationskette mit Namen und Nummern
- Die wichtigsten **Ratencodes** (welche mit Frühstück?)
- **Garantie-, Anzahlungs- und Stornobedingungen**
- Lokale Vorgaben zur **Gästemeldung** (Meldezettel, Ortstaxe / Nächtigungsabgabe)
- Regeln für **frühen Check-in, Upgrades** und Zimmerzuweisung (VIP, Barrierefreiheit)
- Wer **Datenschutzanfragen** bearbeitet
- **Weckruf** und wiederkehrende Services
- Wichtigste **Buchungs-/Umsatzcodes**, Code und Preis **Busparkplatz**
- Regeln für **Kassa**, Kartenautorisierungen, Rückbuchungen, **Fremdwährung**, Zahlungsterminal (Typ, abgelehnte Zahlung)
- **Späte Abreise** (Gebühr), Gepäckaufbewahrung, **Fundsachen**, Feedback
- Definitionen **außer Betrieb / außer Verkauf**
- Welche **Berichte** pro Schicht, Ablauf **Schichtabschluss**
- Mobile Lösungen im Einsatz (Daylight PMS Move, digitaler Check-in, POS-Schnittstelle, Channel-Manager)
- Ablageort der **Ausfall-Sicherung**
- Portal-Buchungen: welche Änderungen im Portal gemacht werden müssen

> Tipp: Menünamen vor der Schulung im Live-System prüfen – sie können je nach Version abweichen.`,
`# Before training: add house-specific details

These points depend on the individual JUFA hotel. Please add them to the wiki pages before the first training (open the page → **Edit**) and replace every **[Add]** / **[Check]** placeholder.

- Support contact / ticket process, escalation chain with names and numbers
- The most important **rate codes** (which include breakfast?)
- **Guarantee, deposit and cancellation conditions**
- Local **guest registration** rules (registration form, city tax)
- Rules for **early check-in, upgrades** and room assignment (VIP, accessibility)
- Who handles **data protection requests**
- **Wake-up calls** and recurring services
- Main **posting/revenue codes**, code and price for **bus parking**
- Rules for **cash**, card authorisations, chargebacks, **foreign currency**, payment terminal (type, declined payment)
- **Late departure** (fee), luggage storage, **lost & found**, feedback
- Definitions of **out of order / out of service**
- Which **reports** per shift, **shift closing** procedure
- Mobile solutions in use (Daylight PMS Move, digital check-in, POS interface, channel manager)
- Where the **outage backup** is kept
- Portal bookings: which changes must be made in the portal

> Tip: check menu names in the live system before the training – they can differ by version.`) },
  ];
};
