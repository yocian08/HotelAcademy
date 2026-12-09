// Shiji Daylight main menu (screenshot) and 25 practice questions & answers from the
// Shiji/Daylight documents (Handbuch, SOPs, JUFA guides). Used for threads, a wiki page and a lesson.
const T = (de, en) => ({ de, en });

/* ---------- main menu ---------- */
const MENU = [
  ['Favoriten', 'Favorites', 'Eigene Schnellzugriffe. Über **Manage** festlegen; **Show Favorites Only** blendet alles andere aus.', 'Your own shortcuts. Set them with **Manage**; **Show Favorites Only** hides everything else.',
    'Reservations Dashboard, Room Type Availability, Front Desk Dashboard, Cashiering Dashboard, Housekeeping Dashboard'],
  ['Anfragen-Dashboard', 'Inquiry Dashboard', 'Schneller Blick auf interne, ausstehende und aktuelle Reservierungen (bis 3 Tage nach Abreise und 3 Tage vor Anreise).', 'Quick view of internal, pending and current reservations (up to 3 days after departure and 3 days before arrival).', 'Inquiry Dashboard'],
  ['Reservierungen', 'Reservations', 'Reservierungen suchen, Verfügbarkeit prüfen, neu buchen. Empfohlen: über die **Availability Inquiry** buchen.', 'Search reservations, check availability, book. Recommended: book through **Availability Inquiry**.',
    'Reservations Dashboard, Availability Inquiry, Room Type Availability, Create Reservation, Reservations Item Inventory (Gitterbetten, Leihartikel)'],
  ['Empfang', 'Front Desk', 'Alles für Anreise und Zimmer: Check-in, Zimmerzuweisung, Zimmerplaner, Walk-in und Warteschlange.', 'Everything for arrivals and rooms: check-in, room assignment, room planner, walk-in and queue.',
    'Front Desk Dashboard (Empfangs-Dashboard, Shortcut G F), House Status Dashboard, Room Planner, Room Assignment, Walk In, Queue Rooms'],
  ['Kassenwesen', 'Cashiering', 'Abrechnung, Check-out, Konten und Kasse.', 'Billing, check-out, accounts and cashier.',
    'Cashiering Dashboard, Quick Posting, Policy Manager, Posting Journal, Cashier Status Dashboard, Create Account (z. B. Lost-Postings-Konto), Currency Exchange'],
  ['Profile', 'Profiles', 'Gäste-, Firmen- und Reisebüroprofile. **Erst suchen, dann anlegen.**', 'Guest, company and travel agent profiles. **Search first, then create.**',
    'Profiles Dashboard, Profile Duplicates, Create Individual Profile, Create Company Profile, Create Travel Agent Profile, Profile Activity and Privacy'],
  ['Meetings & Events', 'Meetings and Events', 'Veranstaltungen, Räume, Pakete, BEO. Hier auch der **Conference Diary** für den Busparkplatz.', 'Events, rooms, packages, BEO. Also the **Conference Diary** for bus parking.',
    'Bookings, Events, Conference Diary, Create Booking, Waitlist Manager, Function Space Rates, Packages, Date Range Function Sheets'],
  ['Gruppen', 'Groups', 'Gruppenblöcke und Schulgruppen anlegen und verwalten.', 'Create and manage group blocks and school groups.',
    'Groups Dashboard, Create Booking, Create Quick Booking, Group Availability Dashboard'],
  ['Housekeeping', 'Housekeeping', 'Zimmerstatus, Aufgabenverteilung, außer Betrieb.', 'Room status, attendant assignment, out of order.',
    'Housekeeping Dashboard, Attendant Assignment, OOO/OOS Dashboard, Room History, Printed Sheets History'],
  ['Raten', 'Rates', 'Tarife und Restriktionen (meist nur mit Berechtigung).', 'Rates and restrictions (usually only with permission).', 'Rate Manager, Restrictions …'],
  ['Berichte', 'Reports', 'Alle Berichte, z. B. Anreise detailliert, Tagesinformationsbericht, Housekeeping-Bericht. **Geschäftsdatum prüfen.**', 'All reports, e.g. arrivals detailed, daily information report, housekeeping report. **Check the business date.**', 'Reports Dashboard, Batch Reports …'],
  ['Aufgaben', 'Tasks', 'Task Manager: Traces, Babybett, VIP-Amenity, Fundsachen. Im Frühdienst nach Reception filtern.', 'Task Manager: traces, baby cot, VIP amenity, lost & found. On the early shift filter for Reception.', 'Task Manager, Archived Tasks'],
  ['Debitoren', 'Accounts Receivable', 'Offene Konten von Firmen und Reisebüros (Direktverrechnung).', 'Open accounts of companies and travel agents (direct billing).', 'AR Accounts, AR Transactions'],
];
const NAMES = [
  ['Front Desk Dashboard', 'Empfangs-Dashboard'], ['House Status Dashboard', 'Status-Dashboard des Hotels'], ['Inquiry Dashboard', 'Anfragen-Dashboard'],
  ['Reservations Dashboard', 'Reservierungs-Dashboard'], ['Availability Inquiry', 'Verfügbarkeitsabfrage'], ['Room Type Availability', 'Zimmertyp-Verfügbarkeiten'],
  ['Room Planner', 'Zimmerplaner'], ['Room Assignment', 'Zimmerzuweisung'], ['Queue Rooms', 'Warteschlange'], ['Cashiering Dashboard', 'Kassenwesen-Dashboard'],
  ['Profile Duplicates', 'Profil-Duplikate'], ['Create Individual Profile', 'Individuelles Profil erstellen'], ['Conference Diary', 'Konferenzkalender'],
  ['Groups Dashboard', 'Gruppen-Dashboard'], ['Housekeeping Dashboard', 'Housekeeping-Dashboard'], ['Task Manager', 'Aufgabenverwaltung'], ['End of Day Dashboard', 'Tagesabschluss-Dashboard'],
];

function menuPage(lang) {
  const de = lang === 'de';
  return `# ${de ? 'Shiji-Hauptmenü: so findest du dich zurecht' : 'Shiji main menu: finding your way'}

${de ? 'So sieht das Hauptmenü in Shiji Daylight aus (hier mit englischer Oberfläche). Du öffnest es links oben über das Menü-Symbol (☰); mit **X** schließt du es wieder. Unsere Rezeption-SOP nutzt die **deutsche Oberfläche** – die Tabelle weiter unten übersetzt jeden Menüpunkt.' : 'This is the main menu in Shiji Daylight (shown with the English interface). Open it with the menu icon (☰) at the top left; close it with **X**. Our reception SOP uses the **German interface** – the table further down translates every menu item.'}

![${de ? 'Shiji-Hauptmenü' : 'Shiji main menu'}](/img/shiji-hauptmenu.png)

## ${de ? 'Die obere Leiste' : 'The top bar'}
| ${de ? 'Element' : 'Element'} | ${de ? 'Wofür' : 'What it does'} |
|---|---|
| **X** | ${de ? 'Hauptmenü schließen' : 'Close the main menu'} |
| ${de ? 'JUFA-Logo und Pfeil ←' : 'JUFA logo and arrow ←'} | ${de ? 'Zurück zur vorherigen Seite' : 'Back to the previous page'} |
| ${de ? 'Seitentitel (z. B. „Front Desk Dashboard / Front Desk“)' : 'Page title (e.g. “Front Desk Dashboard / Front Desk”)'} | ${de ? 'Wo du gerade bist und zu welchem Bereich die Seite gehört' : 'Where you are and which area the page belongs to'} |
| **Search Ctrl+/** | ${de ? 'Dashboards, Shortcuts und Funktionen suchen. Schneller als klicken.' : 'Search dashboards, shortcuts and functions. Faster than clicking.'} |
| ${de ? 'Bildschirm-Symbol' : 'Monitor icon'} | ${de ? 'Arbeitsstation (FO links/rechts). Ein kleines x zeigt: noch keine gewählt.' : 'Workstation (FO left/right). A small x means none is selected yet.'} |
| ${de ? 'Kassen-Symbol' : 'Cash register icon'} | ${de ? 'Kassenanmeldung. Ein rotes Schloss zeigt: Kasse noch nicht angemeldet. Laut SOP öffnest du deine Kasse unter **Kassenwesen → Kassiererstatus-Dashboard → Offen**.' : 'Cashier login. A red lock means you are not logged on to a cashier yet. By the SOP you open your cashier in **Kassenwesen → Kassiererstatus-Dashboard → Offen**.'} |
| ${de ? 'Glocke' : 'Bell'} | ${de ? 'Benachrichtigungen und Aufgaben' : 'Notifications and tasks'} |
| **?** | ${de ? 'Hilfe' : 'Help'} |
| ${de ? 'Haus-Symbol mit Nummer und Datum (z. B. 151 · 30 Nov 21:23)' : 'House icon with number and date (e.g. 151 · 30 Nov 21:23)'} | ${de ? 'Gewähltes Haus und Datum/Uhrzeit – zu Schichtbeginn prüfen' : 'Selected property and date/time – check at the start of your shift'} |

> ${de ? 'Die Bedeutung kleiner Symbole (x, Schloss) kann je nach Version abweichen – im Live-System prüfen.' : 'The meaning of small badges (x, lock) can differ by version – check in the live system.'}

## ${de ? 'Die Bereiche des Menüs' : 'The menu areas'}
${MENU.map(([gDe, gEn, dDe, dEn, items]) => `### ${de ? `${gDe} (${gEn})` : gEn}\n${de ? dDe : dEn}\n\n*${items}*`).join('\n\n')}

## ${de ? 'Englische und deutsche Menünamen' : 'English and German menu names'}
${de ? 'In unseren Anleitungen stehen oft die deutschen Namen. Ist dein Shiji auf Englisch eingestellt, findest du sie so:' : 'Our guides often use the German names. If your Shiji is set to English, this is how they match:'}

| English | Deutsch |
|---|---|
${NAMES.map(([en, deName]) => `| ${en} | ${deName} |`).join('\n')}

## ${de ? 'Schnell ans Ziel' : 'Getting there fast'}
- **G ${de ? 'dann' : 'then'} F** – ${de ? 'Empfangs-Dashboard' : 'Front Desk Dashboard'}
- **Ctrl + /** – ${de ? 'Suche öffnen und z. B. „Queue“ oder „Cashiering“ tippen' : 'open the search and type e.g. “Queue” or “Cashiering”'}
- ${de ? 'Häufig genutzte Seiten unter **Favorites → Manage** speichern' : 'Save pages you use often under **Favorites → Manage**'}`;
}

/* ---------- 25 questions & answers ---------- */
// [question DE, answer DE, question EN, answer EN, wiki page key]
const FAQ = [
  ['Wie komme ich am schnellsten zum Empfangs-Dashboard?', 'Tastenkombination **G dann F**. Oder mit **Strg + /** die Suche öffnen und „Empfang“ tippen. Im Hauptmenü: **Empfang → Empfangs-Dashboard** (englisch: Front Desk → Front Desk Dashboard).',
    'What is the fastest way to the Front Desk Dashboard?', 'Press **G then F**. Or open the search with **Ctrl + /** and type “Empfang”. In the main menu: **Empfang → Empfangs-Dashboard** (English interface: Front Desk → Front Desk Dashboard).', 'menu'],
  ['Warum steht im System noch das gestrige Datum, obwohl es nach Mitternacht ist?', 'Das ist das **Geschäftsdatum**. Es wechselt erst, wenn der **Tagesabschluss (End of Day)** gelaufen ist – nicht um Mitternacht. Zu Schichtbeginn immer Geschäftsdatum und Haus prüfen.',
    'Why does the system still show yesterday’s date after midnight?', 'That is the **business date**. It only moves on after the **end of day** has run – not at midnight. Always check business date and property at the start of a shift.', 'shiji-overview'],
  ['Oben ist beim Kassen-Symbol ein rotes Schloss. Was bedeutet das?', 'Du bist noch an keiner Kasse angemeldet. **Kassenwesen → Kassiererstatus-Dashboard** → deine Kasse auf **Offen**. Beim ersten Buchen fragt die **Kassierer-Authentifizierung** nach Kassierernummer, persönlichem **Kassierergeheimnis** und Arbeitsstation → **Bestätigen**. Das Geheimnis nie weitergeben.',
    'There is a red lock on the cash register icon at the top. What does it mean?', 'You are not logged on to a cashier yet. **Kassenwesen → Kassiererstatus-Dashboard** → set your cashier to **Offen**. The first time you post, the **cashier login** (Kassierer-Authentifizierung) asks for your cashier number, your personal **cashier secret** and the workstation → **Bestätigen**. Never share the secret.', 'menu'],
  ['Der Gast ist da, aber das Zimmer ist noch schmutzig. Was tun?', 'Nicht einchecken – laut SOP nur in Sauber oder Inspiziert. Im Check-in-Fenster oder im ⋮-Menü **Zur Warteschlange hinzufügen** → ggf. Benachrichtigung mit Uhrzeit → **Setzen**. Gepäck aufbewahren und die Handynummer notieren. Alle Warteschlangen-Zimmer: **Empfang → Dashboard der Zimmer in der Warteschlange**.',
    'The guest has arrived but the room is still dirty. What do I do?', 'Do not check in – by the SOP only to Sauber or Inspiziert. On the check-in screen or in the ⋮ menu use **Zur Warteschlange hinzufügen** (add to queue) → set a notification with time if wanted → **Setzen**. Store the luggage and note the mobile number. All queued rooms: **Empfang → Dashboard der Zimmer in der Warteschlange**.', 'rooms'],
  ['Der Zimmerwechsel lässt sich nicht zuweisen. Woran liegt das?', 'Meist ist **„Do Not Move“** aktiv. Erst ausschalten, dann Zimmer wählen und **Zuweisen**. Zimmerwechsel (In-House-Zeile ⋮ → Zimmerwechsel) gehen nur im Status Im Haus oder Abreise. Danach Rate prüfen, **Neuen Schlüssel erstellen**, alte Karten einsammeln und Housekeeping sagen, dass das alte Zimmer schmutzig ist.',
    'The room change cannot be assigned. Why?', 'Usually **“Do Not Move”** is active. Switch it off first, then choose the room and **Assign**. Room moves (In-House row ⋮ → Zimmerwechsel) only work in status In House or Departure. Then check the rate, **Neuen Schlüssel erstellen** (new key), collect the old cards and tell housekeeping the old room is dirty.', 'rooms'],
  ['Ich habe versehentlich den falschen Gast eingecheckt. Kann ich das rückgängig machen?', 'Ja: In-House-Zeile des Gastes ⋮ → **Check-In der Reservierung rückgängig machen**. Die Reservierung steht wieder unter Ankünfte; die Dienstleitung informieren und ggf. den Housekeeping-Status anpassen.',
    'I checked in the wrong guest by mistake. Can I undo it?', 'Yes: the guest\'s In-House row ⋮ → **Check-In der Reservierung rückgängig machen** (undo check-in). The reservation is back under arrivals; tell the duty manager and adjust the housekeeping status if needed.', 'checkin'],
  ['Ein Gast hat zwei Profile. Wie führe ich sie zusammen?', 'Zuerst der Dienstleitung melden. Zusammengeführt wird unter **Profile → Profil Duplikate** (zeigt Duplikate, die innerhalb von 7 Tagen anreisen). Genau zwei Profile markieren → **Vergleichen und Zusammenführen** → Endprofil prüfen → Zusammenführen. **Endgültig** – vorher prüfen. Im Haus nur Individualprofile.',
    'A guest has two profiles. How do I merge them?', 'Report it to the duty manager first. They are merged in **Profile → Profil Duplikate** (shows duplicates arriving within 7 days). Tick exactly two profiles → **Compare and Merge** → check the final profile → Merge. **Final** – check first. At property level only individual profiles.', 'profiles'],
  ['Der Gast wünscht immer ein Zimmer mit Verbindungstür. Lege ich das als Präferenz an?', 'Nein. Präferenzen nur für Dinge, die der Gast **bei jedem Aufenthalt in jedem Haus** braucht (z. B. Allergie – dann „Global“). Eine Verbindungstür gibt es nicht in jedem Hotel → als Notiz in der Reservierung erfassen.',
    'The guest always wants a connecting room. Do I add it as a preference?', 'No. Preferences only for things the guest needs **on every stay in every hotel** (e.g. allergy – then “Global”). Not every hotel has connecting rooms → record it as a reservation note.', 'profiles'],
  ['Die Firma zahlt Zimmer und Frühstück, der Gast die Extras. Wie richte ich das ein?', 'Reservierung anzeigen/bearbeiten → **Abrechnungsanweisungen → Hinzufügen** → Transaktionscodes (Logis, Frühstück) wählen → Ziel **neues Folio-Fenster** (Firma) oder anderes Konto → erstellen. Extras bleiben im Gästefolio. Beim Check-out beide Folios prüfen.',
    'The company pays room and breakfast, the guest pays extras. How do I set it up?', 'Show/edit reservation → **Billing instructions → Add** → choose transaction codes (room, breakfast) → target **new folio window** (company) or another account → create. Extras stay on the guest folio. Check both folios at check-out.', 'reservations'],
  ['Wie buche ich eine Anzahlung vor der Anreise?', 'Abrechnung der Reservierung (Status Reserved/Due-In) → Folio 1 → **Deposit**. Betrag und Zahlung prüfen. Die Rechnung braucht eine Signatur bzw. QR-Code – in Österreich über **GlobalTrust**, in Deutschland über **TSE**. Danach erscheint ein beglichenes Folio 2.',
    'How do I post a deposit before arrival?', 'Billing of the reservation (status Reserved/Due-In) → folio 1 → **Deposit**. Check amount and payment. The invoice needs a signature or QR code – in Austria via **GlobalTrust**, in Germany via **TSE**. A settled folio 2 then appears.', 'deposits'],
  ['Ein Gast storniert und möchte nur einen Teil der Anzahlung zurück. Geht das?', 'Nein. Rückerstattungen sind **immer der volle Betrag**, der Grund ist Pflicht. Online-Kartenzahlungen gehen automatisch zurück, andere manuell. Ist die Reservierung schon In-House, storniert oder No-Show, nur per **Überweisung**.',
    'A guest cancels and wants only part of the deposit back. Is that possible?', 'No. Refunds are **always the full amount**, the reason is mandatory. Online card payments go back automatically, others manually. If the reservation is already in-house, cancelled or no-show, only by **bank transfer**.', 'deposits'],
  ['Auf der Anzahlungsrechnung steht der falsche Empfänger. Was mache ich?', 'Rechnung nicht löschen. Beim beglichenen Folio im Aktionsmenü **Anzahlung korrigieren → Rechnungsempfänger ändern** → richtiges Profil wählen → **Grund** eintragen. Es entstehen korrigierte Rechnung, Gutschrift und die verbleibende Buchung.',
    'The deposit invoice has the wrong recipient. What do I do?', 'Don’t delete the invoice. On the settled folio use the action menu **Correct Advanced Deposit → Change Invoice Recipient** → choose the right profile → enter a **reason**. You get a corrected invoice, a credit note and the remaining posting.', 'deposits'],
  ['Die Kartenzahlung ist bei Adyen durch, aber nicht im Folio. Wo ist sie?', 'Auf dem **Lost-Postings-Konto** (Kassenwesen). Die Buchung zeigt Zimmer, Konto und Grund. Manuell auf das richtige Folio übertragen. Vorbeugen: Eine Zahlung dauert bis **180 Sekunden** – nicht aktualisieren, kein zweiter Tab, Kasse nicht schließen.',
    'The card payment went through at Adyen but is not on the folio. Where is it?', 'On the **lost postings account** (cashiering). The posting shows room, account and reason. Transfer it manually to the right folio. Prevent it: a payment takes up to **180 seconds** – don’t refresh, no second tab, don’t close the cashier.', 'cashier'],
  ['Ein POS-Konto steht vor dem Tagesabschluss nicht auf 0. Darf ich es ausgleichen?', 'Nein. Zuerst ein **Ticket beim Daylight-Support** anlegen (support-intl-pms.shijigroup.com), bevor irgendetwas geändert wird. POS-Konten sollen ohne Anpassung auf 0 stehen und werden **kurz vor dem EOD** ausgecheckt.',
    'A POS account is not on 0 before the end of day. May I balance it?', 'No. First create a **ticket with Daylight support** (support-intl-pms.shijigroup.com) before changing anything. POS accounts should be on 0 without adjustments and are checked out **just before the EOD**.', 'eod'],
  ['Im End-of-Day-Dashboard sind rote und orange Meldungen. Was ist der Unterschied?', '**Rot = Problem:** blockiert den Tagesabschluss und muss gelöst werden (z. B. Gast nicht ausgecheckt, Kasse offen mit Zahlungen). **Orange = Warnung:** blockiert nicht (z. B. Gast nicht eingecheckt → wird No-Show, offene Konten werden verlängert).',
    'The End of Day dashboard shows red and orange items. What is the difference?', '**Red = problem:** blocks the end of day and must be fixed (e.g. guest not checked out, cashier open with payments). **Orange = warning:** does not block (e.g. guest not checked in → becomes no-show, open accounts are extended).', 'eod'],
  ['Was ist eine „Sleep Discrepancy“ und wie löse ich sie?', 'Das System sagt **belegt**, Housekeeping meldet **frei**. Im EOD-Dashboard Housekeeping aufklappen → change status → von belegt auf **frei**. Bei „Skip Discrepancy“ umgekehrt (frei → belegt). Differenzen an die Leitung bzw. nächste Schicht melden.',
    'What is a “sleep discrepancy” and how do I fix it?', 'The system says **occupied**, housekeeping reports **vacant**. In the EOD dashboard expand housekeeping → change status → from occupied to **vacant**. A “skip discrepancy” is the reverse (vacant → occupied). Report discrepancies to the manager or next shift.', 'eod'],
  ['Beim Tagesabschluss steht „Folio still requires signing“. Was tun?', '**Abrechnung anzeigen** → beim betroffenen Folio **Retry**. Erscheint eine Rechnungsnummer, ist es signiert. Sonst einen **Screenshot an pms.support@shijigroup.com** senden, bevor der EOD läuft.',
    'The end of day says “Folio still requires signing”. What do I do?', '**Abrechnung anzeigen** (view billing) → **Retry** on the folio. If an invoice number appears, it is signed. Otherwise send a **screenshot to pms.support@shijigroup.com** before running the EOD.', 'eod'],
  ['Ein No-Show-Gast steht am nächsten Morgen an der Rezeption. Muss ich neu buchen?', 'Nein. Reservierungs-Dashboard → Filter Reservierungsstatus **No-Show** → Aktionsmenü **No-Show wiederherstellen**. Es entsteht eine Reservierung mit dem aktuellen Anreisedatum, alle Details bleiben. Vorher Verfügbarkeit prüfen und die No-Show-Gebühr klären.',
    'A no-show guest turns up the next morning. Do I have to rebook?', 'No. Reservations dashboard → filter reservation status **No-Show** → action menu **Reinstate no-show**. A reservation with the current arrival date is created, all details stay. Check availability first and clarify the no-show fee.', 'reservations'],
  ['Eine Konferenzanfrage ist als „Anfrage“ angelegt. Ist der Raum damit reserviert?', 'Nein. In den Status **Anfrage, Option und Vorläufig** werden Räume **nicht** von der Verfügbarkeit abgezogen. Deshalb **Nachverfolgungsdatum** und **Entscheidungsdatum** setzen und nach Zusage auf Definitiv stellen.',
    'A conference inquiry is set to “Inquiry”. Is the room reserved?', 'No. In the statuses **inquiry, option and tentative** rooms are **not** deducted from availability. So set a **follow-up date** and **decision date**, and switch to Definite once confirmed.', 'me'],
  ['Wie erstelle ich das BEO / Function Sheet für eine Veranstaltung?', 'In der M&E-Buchung über das Aktionsmenü **Korrespondenz erzeugen**. Gedruckt werden die Kontaktdaten des gewählten Profils und des **primären M&E-Owners**. Fehlen E-Mail oder Telefon des Owners, die Benutzerdaten vom Admin ergänzen lassen.',
    'How do I create the BEO / function sheet for an event?', 'In the M&E booking use the action menu **Generate correspondence**. It prints the contact details of the chosen profile and the **primary M&E owner**. If the owner’s email or phone is missing, ask the admin to add it to the user settings.', 'me'],
  ['Eine Schulklasse: Wie lege ich Schülerzimmer an, wenn Daylight keine 0 Erwachsenen erlaubt?', 'Workaround: In jedes Schülerzimmer **1 Dummy-Erwachsener** plus die echte Kinderzahl, Tarifplan **Kids only** passend zum Haupttarif (z. B. SGODRH → SGODCH). Profil **Kids Only** bzw. **xySchüler:innen AT/FL/DE** für die Meldung, Abrechnung per Anweisung „für Schulen“ auf den **Paymaster**.',
    'A school class: how do I set up pupils’ rooms when Daylight doesn’t allow 0 adults?', 'Workaround: every pupils’ room gets **1 dummy adult** plus the real number of children, rate plan **Kids only** matching the main rate (e.g. SGODRH → SGODCH). Profile **Kids Only** or **xySchüler:innen AT/FL/DE** for registration, billing via the “for schools” instruction to the **paymaster**.', 'schools'],
  ['Wann und wie buche ich einen Freiplatz für eine Schule?', 'Nur **am Anreisetag**, nie im Angebot. Übernachtung (**100-112** Schule, 100-111 Gruppe) und Verpflegung (**200-119**) **getrennt als Minusbetrag**. Beispiel HP 52,30 € → Übernachtung −28,80 €, Verpflegung −23,50 € pro Person und Nacht. Der Freiplatz-Rechner im Wiki rechnet es aus.',
    'When and how do I post a free place for a school?', 'Only **on the day of arrival**, never in the offer. Accommodation (**100-112** school, 100-111 group) and meals (**200-119**) **separately as negative amounts**. Example HB €52.30 → accommodation −€28.80, meals −€23.50 per person per night. The free place calculator in the wiki works it out.', 'freiplatz'],
  ['Nach welchen Regeln weist Shiji Zimmer automatisch zu?', 'Die automatische Zuweisung rechnet im Hintergrund laufend neu (bei jeder neuen, stornierten oder geänderten Reservierung). Rangfolge: **Gruppen** (möglichst gleicher Stock) → **VIP** → Einzelreservierungen. Pflicht-Attribute können blockieren. Ziel ist ein guter Durchschnitt für alle.',
    'What rules does Shiji use to assign rooms automatically?', 'Automatic assignment keeps recalculating in the background (on every new, cancelled or changed reservation). Ranking: **groups** (same floor if possible) → **VIP** → individual reservations. Required attributes can block. The aim is a good average for everyone.', 'hk-logic'],
  ['Wie verteilt Shiji die Zimmer auf das Housekeeping-Team?', 'Unter Housekeeping → **Attendant Assignment**. Es hängt von **Anzahl der Mitarbeitenden** und **Ziel-Aufwandspunkten** ab (keine Werte = nach Nähe/Stockwerk). Reihenfolge im Blatt: freie Zimmer, Anreisezimmer, früheste Abreisen, früheste Anreisen, VIP/Sonderwünsche.',
    'How does Shiji split rooms across the housekeeping team?', 'Under Housekeeping → **Attendant Assignment**. It depends on the **number of attendants** and **target effort points** (no values = by proximity/floor). Order on the sheet: vacant rooms, arrival rooms, earliest departures, earliest arrivals, VIP/special requests.', 'hk-logic'],
  ['Ein Gast hat eine Jacke im Zimmer vergessen. Wo erfasse ich das?', 'Im **Task Manager** als Aufgabe vom Typ Fundsache an der Reservierung (oder am Profil). Status z. B. *Found by Hotel → Prepare for Delivery → Sent to Guest* oder *Disposed*. Beschreibung: verloren am, Ort, weitere Infos. Aufbewahrung standardmäßig **3 Monate**. Suche z. B. nach „Jacke“.',
    'A guest forgot a jacket in the room. Where do I record it?', 'In the **Task Manager** as a lost & found task on the reservation (or profile). Statuses e.g. *Found by Hotel → Prepare for Delivery → Sent to Guest* or *Disposed*. Description: lost on, location, further info. Default holding time **3 months**. Search e.g. for “jacket”.', 'small-tasks'],
];

function wiki() {
  const faq = lang => FAQ.map(([qDe, aDe, qEn, aEn], k) => `### ${k + 1}. ${lang === 'de' ? qDe : qEn}\n${lang === 'de' ? aDe : aEn}`).join('\n\n');
  return [
    { key: 'menu', order: 2, category: 'Shiji / Daylight PMS', requireRead: true, title: T('Shiji-Hauptmenü: so findest du dich zurecht', 'Shiji main menu: finding your way'),
      body: T(menuPage('de'), menuPage('en')) },
    { key: 'faq', order: 4, category: 'Shiji / Daylight PMS', title: T('Shiji-FAQ: 25 Fragen aus der Praxis', 'Shiji FAQ: 25 questions from daily work'),
      body: T(`# Shiji-FAQ: 25 Fragen aus der Praxis\n\nFragen, die im Alltag an der Rezeption immer wieder kommen – mit Antworten aus den Shiji-/Daylight-Unterlagen (Handbuch, SOPs, JUFA-Anleitungen). Jede Frage gibt es auch als Beitrag im **Forum → Shiji-FAQ**, dort kannst du nachfragen.\n\n${faq('de')}`,
        `# Shiji FAQ: 25 questions from daily work\n\nQuestions that come up again and again at the front desk – with answers from the Shiji/Daylight documents (handbook, SOPs, JUFA guides). Each question is also a thread in **Threads → Shiji-FAQ**, where you can ask follow-up questions.\n\n${faq('en')}`) },
  ];
}

function lessons() {
  return [
    { title: T('Das Shiji-Hauptmenü', 'The Shiji main menu'), body: T(menuPage('de'), menuPage('en')) },
    { title: T('25 Fragen aus der Praxis', '25 questions from daily work'), body: T(
      `# 25 Fragen aus der Praxis\n\nLies die Fragen und überlege zuerst selbst, bevor du die Antwort liest.\n\n${FAQ.map(([q, a], k) => `**${k + 1}. ${q}**\n\n${a}`).join('\n\n')}`,
      `# 25 questions from daily work\n\nRead each question and think of your own answer before you read ours.\n\n${FAQ.map(([, , q, a], k) => `**${k + 1}. ${q}**\n\n${a}`).join('\n\n')}`) },
  ];
}

const q = (de, en, oDe, oEn, a, exDe, exEn) => ({ text: T(de, en), type: 'single', options: oDe.map((o, i) => T(o, oEn[i])), answer: [a], explain: T(exDe, exEn) });
function questions() {
  return [
    q('Wo im Hauptmenü findest du das Dashboard der Zimmer in der Warteschlange?', 'Where in the main menu do you find the queue dashboard (Dashboard der Zimmer in der Warteschlange)?', ['Empfang', 'Kassenwesen', 'Profile'], ['Empfang (Front Desk)', 'Kassenwesen (Cashiering)', 'Profile (Profiles)'], 0, 'Es steht unter Empfang, zusammen mit Zimmerplaner und Walk In.', 'It is under Empfang (front desk), together with the Zimmerplaner and Walk In.'),
    q('Wo findest du den Conference Diary für den Busparkplatz?', 'Where do you find the Conference Diary for bus parking?', ['Groups', 'Meetings and Events', 'Housekeeping'], ['Groups', 'Meetings and Events', 'Housekeeping'], 1, 'Conference Diary steht unter Meetings and Events.', 'Conference Diary is under Meetings and Events.'),
    q('Welche Tastenkombination öffnet die Suche in Shiji?', 'Which key combination opens the search in Shiji?', ['Strg + /', 'Strg + F', 'Alt + S'], ['Ctrl + /', 'Ctrl + F', 'Alt + S'], 0, 'Search Ctrl+/ steht oben in der Leiste.', 'Search Ctrl+/ is in the top bar.'),
    q('Das Kassen-Symbol oben zeigt ein rotes Schloss. Was tust du vor einer Zahlung?', 'The cash register icon shows a red lock. What do you do before taking a payment?', ['Kasse im Kassiererstatus-Dashboard öffnen und anmelden', 'Die Seite neu laden', 'Nichts'], ['Open the cashier in the Kassiererstatus-Dashboard and log in', 'Reload the page', 'Nothing'], 0, 'Ohne angemeldete Kasse kannst du keine Zahlung buchen – und es entstehen leicht Lost Postings.', 'Without a cashier you cannot post payments – and lost postings happen easily.'),
    q('Wo führst du doppelte Gästeprofile zusammen?', 'Where do you merge duplicate guest profiles?', ['Profile → Profil Duplikate', 'Empfang → Zimmerzuweisung', 'Berichte'], ['Profile → Profil Duplikate', 'Empfang → Zimmerzuweisung', 'Berichte (Reports)'], 0, 'Profil Duplikate zeigt Dubletten, die innerhalb von 7 Tagen anreisen. Duplikate zuerst der Dienstleitung melden.', 'Profil Duplikate shows duplicates arriving within 7 days. Report duplicates to the duty manager first.'),
  ];
}

/* threads: question by the system account, answer as reply */
function threads(adminId, id, now) {
  const base = Date.parse(now());
  // question 1 gets the newest time so the forum lists them in order 1 to 25
  const at = k => new Date(base - k * 60000).toISOString();
  return FAQ.map(([qDe, aDe, qEn, aEn], k) => ({
    id: id('h'), title: `${qDe} / ${qEn}`, category: 'Shiji-FAQ', authorId: adminId, createdAt: at(k), pinned: false, locked: false,
    posts: [
      { id: id('r'), authorId: adminId, createdAt: at(k), body: `**Frage ${k + 1}:** ${qDe}\n\n**Question ${k + 1}:** ${qEn}` },
      { id: id('r'), authorId: adminId, createdAt: at(k), body: `**Antwort:** ${aDe}\n\n**Answer:** ${aEn}\n\n_Quelle / Source: Shiji Daylight Handbuch & SOPs – mehr im Wiki „Shiji-FAQ“._` },
    ],
  }));
}

module.exports = { wiki, lessons, questions, threads, FAQ };
