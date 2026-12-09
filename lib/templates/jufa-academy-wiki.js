// JUFA Academy master manual (v1.0, November 2026) – wiki pages in German + English.
const T = (de, en) => ({ de, en });

module.exports = function academyWiki() {
  return [
    /* ------------------------------------------------------------------ */
    { key: 'ac-basics', order: 20, category: 'JUFA Academy', requireRead: true,
      title: T('JUFA Academy: Grundlagen & die 15 wichtigsten Regeln', 'JUFA Academy: fundamentals & the 15 key rules'),
      body: T(
`# JUFA Academy – Grundlagen des Hotelbetriebs

**Master-Handbuch Hotelbetrieb, SOPs und Mitarbeiterschulung** · Version 1.0 – November 2026 · österreichisches 4-Sterne-Hotel · PMS: Shiji Daylight

| Feld | Angabe |
|---|---|
| Dokumentverantwortung | Hotelmanagement |
| Operative Verantwortung | Front Office Manager:in |
| Schulungsverantwortung | Abteilungsleitungen / benannte Trainer:innen |
| Gilt für | alle betroffenen Mitarbeitenden |
| Überprüfung | alle 6 Monate und nach wesentlichen Prozessänderungen |
| Klassifizierung | internes Betriebsdokument |

> Dieses Dokument bildet die Grundlage für die Standardarbeitsanweisungen (SOPs) und die Mitarbeiterschulung. Betriebliche Einstellungen, Zahlungsrichtlinien, Stornobedingungen, Zimmerfreigaben, Notfallkontakte, Öffnungszeiten, Tarife, Kassenbestände, Steuereinstellungen und Systemberechtigungen müssen vom Hotelmanagement freigegeben werden. Menünamen in Shiji Daylight können je nach Konfiguration und Version abweichen.

## Der 4-Sterne-Standard
Ein 4-Sterne-Hotel muss eine gleichbleibend hohe Qualität gewährleisten bei:
- freundlicher und professioneller Gästebetreuung und Auftreten
- Sauberkeit und Hygiene
- Zustand und Ausstattung der Zimmer
- Erreichbarkeit und Service der Rezeption
- korrekten Reservierungen und Abrechnungen
- professionellem Beschwerdemanagement
- Sicherheit und Ordnung
- Fachwissen und Auftreten der Mitarbeitenden
- Gästezufriedenheit und Qualitätsmanagement

Schöne Zimmer allein reichen nicht – entscheidend ist das **gesamte Gästeerlebnis**.

## Die fünf Grundsätze
1. **Der Gast steht im Mittelpunkt** – Sicherheit und Service leiten unsere Entscheidungen.
2. **Genauigkeit** – Reservierungen, Zahlungen und Gästedaten müssen korrekt sein.
3. **Kommunikation** – wichtige Informationen erreichen die nächste zuständige Person.
4. **Verantwortung** – jede:r übernimmt Verantwortung für die eigenen Aufgaben.
5. **Dokumentation** – wichtige Vorgänge, Vorfälle und Entscheidungen werden festgehalten.

## Die 15 wichtigsten betrieblichen Regeln
1. Gäste **niemals** in nicht freigegebene Zimmer einchecken.
2. Vor dem Erstellen eines Profils **immer zuerst suchen**.
3. Reservierungsbedingungen **vor** Änderungen prüfen.
4. Keine nicht genehmigten Rückerstattungen durchführen.
5. Zugangsdaten **niemals** weitergeben.
6. Finanzielle Abweichungen **immer** dokumentieren.
7. Zimmerbeschränkungen nicht ohne Genehmigung umgehen.
8. Firmenabrechnungen und Gruppen-Routing **vor der Anreise** überprüfen.
9. Offene Aufgaben bei jeder Schichtübergabe weitergeben.
10. Gästedaten schützen.
11. Sicherheitsprobleme sofort melden.
12. Wichtige Vorfälle dokumentieren.
13. Schulungen nur mit den erforderlichen Nachweisen abschließen.
14. Nicht qualifizierte Mitarbeitende dürfen keine eingeschränkten Tätigkeiten selbstständig durchführen.
15. Immer die aktuell freigegebene SOP verwenden.

**JUFA ACADEMY – Konsequente Abläufe. Selbstbewusste Mitarbeitende. Exzellente Gästeerlebnisse.**`,
`# JUFA Academy – hotel operations fundamentals

**Master hotel operations, standard operating procedures & staff training manual** · Version 1.0 – November 2026 · Austrian 4-star hotel · PMS: Shiji Daylight

| Field | Details |
|---|---|
| Document owner | Hotel management |
| Operational owner | Front Office Manager |
| Training owner | Department managers / designated trainers |
| Applies to | All relevant hotel employees |
| Review frequency | Every 6 months and after significant process changes |
| Classification | Internal operational document |

> This document provides the standard operating framework. Each property must approve its own payment limits, cancellation rules, room-release rules, emergency contacts, opening hours, rates, cash floats, tax settings and system permissions. Shiji Daylight menu names and navigation may differ according to configuration and software version.

## The 4-star service standard
A four-star hotel must deliver consistent quality in:
- guest communication and professional appearance
- cleanliness and hygiene
- room condition and equipment
- reception availability and service
- accurate reservations and billing
- complaint management
- safety and security
- staff knowledge and professionalism
- guest satisfaction and quality management

Attractive rooms alone are not enough – it depends on the **complete guest experience**.

## The five operational principles
1. **Guest first** – guest safety and service guide decisions.
2. **Accuracy** – every reservation, payment and guest record must be correct.
3. **Communication** – important information must reach the next responsible person.
4. **Accountability** – employees take responsibility for assigned tasks.
5. **Documentation** – important actions, incidents and decisions are recorded.

## The 15 key operational rules
1. **Never** check a guest into an unapproved room.
2. **Never** create a new profile without searching first.
3. Never change a reservation without checking its conditions.
4. Never issue an unauthorised refund.
5. **Never** share PMS credentials.
6. Never leave an unresolved financial discrepancy undocumented.
7. Never bypass room restrictions without authorisation.
8. Always verify company billing and group routing **before arrival**.
9. Always communicate outstanding tasks during handover.
10. Always protect guest data.
11. Always escalate safety issues immediately.
12. Always document important incidents.
13. Never mark training complete without the required evidence.
14. Never allow an unqualified employee to perform restricted tasks independently.
15. Always follow the latest approved SOP.

**JUFA ACADEMY – Consistent operations. Confident employees. Excellent guest experiences.**`) },

    /* ------------------------------------------------------------------ */
    { key: 'ac-shiji', order: 21, category: 'JUFA Academy', title: T('Shiji Daylight: Arbeitsweise & Kontrollen (Teil 2)', 'Shiji Daylight: ways of working & controls (part 2)'),
      body: T(
`# Shiji Daylight PMS – Arbeitsweise & Kontrollen

Shiji Daylight ist das zentrale System für Hotelinformationen und Abläufe: Gästeprofile, Reservierungen, Zimmerinventar und -zuteilung, An- und Abreisen, Housekeeping, Gästewünsche und Aufgaben, Abrechnungsanweisungen, Kassa und Zahlungen, Berichte und Tagesabschluss.

## 2.2 Zugang und Sicherheit
1. Jede:r verwendet den **persönlichen Zugang**.
2. Passwörter dürfen nicht weitergegeben werden.
3. Nur freigegebene Berechtigungen der eigenen Rolle verwenden.
4. Arbeitsplatz beim Verlassen **sperren**.
5. Gästedaten dürfen nicht für Unbefugte sichtbar sein.
6. Nie den Zugang anderer verwenden, um Berechtigungen zu umgehen.
7. Verdächtige Zugriffe oder unerwartetes Systemverhalten sofort melden.
8. Laut Sicherheitsrichtlinie abmelden.

## 2.3 Dashboard und Navigation – Übung
Die/der Auszubildende findet **ohne Hilfe**: heutige Anreisen, heutige Abreisen, Gäste im Haus, eine bestimmte Reservierung, ein Gästeprofil, den Status eines Zimmers, einen offenen Gästewunsch, den Kassa- bzw. Berichtsbereich.

## 2.4 Gästeprofile
1. Vor dem Anlegen **immer zuerst suchen**. 2. Schreibweise und Identität prüfen. 3. Bestehende Profile kontrollieren. 4. Berechtigte Kontaktdaten aktualisieren. 5. Relevante Wünsche erfassen. 6. Betriebliche Notizen wo nötig. 7. Nur notwendige Informationen speichern. 8. Nie Dubletten anlegen, um Zeit zu sparen. 9. Freigegebenen Zusammenführungsprozess nutzen. 10. Ergebnis prüfen.

| Geeignete Notizen | ❌ Ungeeignet |
|---|---|
| Gast bevorzugt ein ruhiges Zimmer | beleidigende oder subjektive Beschreibungen |
| Gast wünscht ein zusätzliches Kissen | unnötige sensible Informationen |
| bestätigter Wunsch nach frühem Frühstück | unbestätigte Anschuldigungen, private Kommentare |

## 2.5 Reservierung anlegen
1. Verfügbarkeit prüfen. 2. An- und Abreisedatum bestätigen. 3. Erwachsene und Kinder erfassen. 4. Richtige Zimmerkategorie. 5. Richtiger Tarif. 6. Verpflegung prüfen. 7. Stornobedingungen kontrollieren. 8. Kontaktdaten. 9. Sonderwünsche. 10. Zahlungs- und Garantiebedingungen. 11. Gesamtpreis kontrollieren. 12. Speichern. 13. Nochmals im System prüfen. 14. Bestätigung versenden.

## 2.6 Reservierung ändern
Reservierung bestätigen → Änderung prüfen → Verfügbarkeit → Preisunterschied → Stornobedingungen → mit Gast/berechtigter buchender Person bestätigen → ändern → Abrechnungsanweisungen prüfen → ggf. neue Bestätigung.
> Nie aufgrund einer unklaren Anfrage Dritter ändern.

## 2.7 Stornierung und Wiederherstellung
**Storno:** Reservierung finden, Wunsch des Gastes prüfen, Stornofrist und Gebühr prüfen, Bedingungen bestätigen, im richtigen Ablauf stornieren, dokumentieren, Gast bzw. Buchungspartner informieren.
**Wiederherstellen:** Originalreservierung vorhanden? Verfügbarkeit, Rate und Bedingungen prüfen, Garantie noch gültig? Nur über den freigegebenen Systemprozess, danach alle Details prüfen.

## 2.8 Zimmerzuteilung und Zimmerplaner
Zu beachten: Zimmerkategorie, Personenzahl, Bettenaufteilung, Ankunftszeit, Abreisestatus, Sauberkeit, Wartungssperren, Sonderwünsche, **Barrierefreiheit**, Gruppenvereinbarungen.
**Zimmerwechsel:** Gast und Zimmer feststellen → Grund → passendes Ersatzzimmer **fertig**? → finanzielle/betriebliche Folgen → freigegebener Ablauf → **Do-Not-Move** prüfen → Schlüssel → Housekeeping informieren → dokumentieren.
> Do-Not-Move-Sperren nie ohne Genehmigung umgehen.

## 2.9 Abrechnungsanweisungen und Routing (zentrale Kompetenz)
Begriffe: Gästekonto, Firmenkonto, Masterkonto, **PM-Konto**, Routing, Logis, Frühstück, Zusatzleistungen, Anzahlungen, Ortstaxe, offene Salden.
**Firma zahlt für die Gruppe:**
1. Abrechnungsanweisungen prüfen. 2. Haupt-PM-Konto identifizieren. 3. Alle Gruppenreservierungen prüfen. 4. Firmenleistungen festlegen. 5. Individuelle Extras abgrenzen. 6. Freigegebenes Routing einrichten. 7. Routing bei allen Reservierungen kontrollieren. 8. Mit der Führungskraft abstimmen. 9. Buchungen während des Aufenthalts kontrollieren. 10. Hauptkonto vor der Abreise abstimmen.

> **JUFA-Regel:** Zahlt die Firma alle Zimmer, werden alle betroffenen Reservierungen **vor dem Check-in** auf das vorgesehene Master-PM-Konto geroutet (laut bestätigter Vereinbarung). Das vermeidet manuelle Umbuchungen bei großen Gruppen.

## 2.10 Kassa und Zahlungen
**Zahlung:** richtiges Konto öffnen, offenen Betrag prüfen, Zahlungsart bestätigen, Betrag vor dem Buchen prüfen, über das freigegebene Terminal/die Integration buchen, Ergebnis bestätigen, im Konto prüfen, Beleg/Rechnung ausstellen, Abweichungen dokumentieren. **Nie** eine ungeklärte doppelte Zahlung buchen.
**VCC:** Reservierung finden, VCC über den autorisierten Ablauf prüfen, Aktivierung und Gültigkeit, autorisierter Betrag, Zahlungsbedingungen, über das freigegebene Terminal buchen, Erfolg bestätigen, Abweichungen festhalten. Keine verbotenen Kartenprüfdaten aufbewahren.
**Rückerstattung:** Originaltransaktion prüfen, Grund, Richtlinie, **Genehmigung**, freigegebener Ablauf, Dokumentation. Keine Kassenanpassungen, um Differenzen zu verstecken.

## 2.11 Tagesabschluss
In der Reihenfolge der tatsächlichen Hauskonfiguration: Reservierungen prüfen → An-/Abreisen → No-Shows und Stornos → Buchungen → offene Salden → Kassenstände → Abstimmung → Zimmerstatus → Audit-Trails → Schichtübergabe → Kassen schließen → Tagesabschluss.
> Den Ablauf **nie** über eine ungelöste Warnung oder einen Blocker erzwingen. Details: Wiki *Tagesabschluss (End of Day)*.`,
`# Shiji Daylight PMS – ways of working & controls

Shiji Daylight is the central system for hotel information and workflows: guest profiles, reservations, room inventory and allocation, arrivals and departures, housekeeping, guest requests and tasks, billing instructions, cashiering and payments, reporting and end of day.

## 2.2 User access and security
1. Each employee uses their **own account**.
2. Never share passwords.
3. Use only permissions approved for your role.
4. **Lock** the workstation when leaving the desk.
5. Don't leave guest information visible to unauthorised persons.
6. Never use another employee's account to bypass permissions.
7. Report suspicious access or unexpected system behaviour.
8. Log out according to the security policy.

## 2.3 Dashboard and navigation – exercise
The trainee finds **without help**: today's arrivals, today's departures, in-house guests, a specific reservation, a guest profile, a room's status, an outstanding guest request, the cashier or reporting area.

## 2.4 Guest profiles
1. **Search** before creating. 2. Check spelling and identity. 3. Confirm whether an existing profile is the right guest. 4. Update permitted contact details. 5. Record relevant preferences. 6. Operational notes where necessary. 7. Avoid unnecessary personal information. 8. Never create duplicates to save time. 9. Use the approved merge process. 10. Verify the final profile.

| Appropriate notes | ❌ Inappropriate |
|---|---|
| Guest prefers a quiet room | insulting or subjective descriptions |
| Guest requested an additional pillow | unnecessary sensitive information |
| Confirmed early breakfast request | unverified accusations, personal comments |

## 2.5 Creating reservations
1. Check availability. 2. Confirm dates. 3. Adults and children. 4. Correct room type. 5. Correct rate plan. 6. Meal inclusions. 7. Cancellation conditions. 8. Contact details. 9. Special requests. 10. Payment and guarantee. 11. Check the total. 12. Save. 13. Verify in the system. 14. Send the confirmation.

## 2.6 Modifying reservations
Confirm the reservation → check the change → availability → price difference → cancellation conditions → confirm with the guest/authorised booker → update → check billing instructions → send an updated confirmation if required.
> Never change a reservation based solely on an unclear third-party request.

## 2.7 Cancellation and reinstatement
**Cancel:** identify the reservation, verify the request, check deadline and fee, confirm conditions, use the correct workflow, record it, notify the guest or booking partner.
**Reinstate:** original exists? Check availability, rate and conditions, is the guarantee still valid? Only via the approved system process, then verify all details.

## 2.8 Room allocation and room planner
Consider: room type, number of guests, bed configuration, arrival time, departure status, cleanliness, maintenance restrictions, special requests, **accessibility**, group arrangements.
**Room move:** identify guest and room → reason → suitable replacement **ready**? → financial/operational consequences → approved workflow → check **Do Not Move** → key → inform housekeeping → document.
> Never bypass Do Not Move restrictions without authorisation.

## 2.9 Billing instructions and routing (core competency)
Terms: guest account, company account, master account, **PM account**, routing, room charges, breakfast, extras, deposits, tourist tax, outstanding balances.
**Company-paid group:**
1. Obtain the billing instructions. 2. Identify the master PM account. 3. Verify all group reservations. 4. Define company charges. 5. Define individual extras. 6. Apply the approved routing. 7. Verify routing on every reservation. 8. Confirm with the responsible manager. 9. Check postings during the stay. 10. Reconcile the master account before departure.

> **JUFA rule:** if the company pays for all rooms, route all relevant reservations to the designated master PM account **before check-in**, subject to the confirmed billing agreement. This avoids manual transfers for large groups.

## 2.10 Cashiering and payments
**Payment:** open the right account, verify the amount, confirm the method, verify before processing, use the approved terminal/integration, confirm the result, check it's reflected, issue receipt/invoice, document discrepancies. **Never** process an unexplained duplicate payment.
**VCC:** identify the reservation, verify through the authorised workflow, activation and validity, authorised amount, payment conditions, approved terminal, confirm success, record discrepancies. Never retain prohibited card verification data.
**Refunds:** verify the original transaction, reason, policy, **authorisation**, approved workflow, documentation. No cash adjustments to hide discrepancies.

## 2.11 End of day
In the order of the actual property configuration: reservations → arrivals/departures → no-shows and cancellations → postings → outstanding balances → cashier balances → reconciliation → room status → audit trails → handover → close cashiers → end of day.
> **Never** force the process through an unresolved warning or blocker. Details: wiki *End of day (EOD)*.`) },

    /* ------------------------------------------------------------------ */
    { key: 'ac-fo', order: 22, category: 'SOPs', title: T('SOPs Rezeption FO-001 bis FO-010', 'Front office SOPs FO-001 to FO-010'),
      body: T(
`# Standardarbeitsanweisungen Rezeption

## FO-001 Rezeption öffnen
1. Pünktlich erscheinen, Schichtübergabe lesen. 2. Sauberkeit und Ordnung prüfen. 3. Mit persönlichen Zugangsdaten anmelden. 4. Auslastung und Anreisen prüfen. 5. Abreisen. 6. Sonderwünsche und VIPs. 7. Offene Aufgaben. 8. Gruppenanreisen. 9. Zahlungsprobleme und offene Beträge. 10. Zimmerbereitschaft mit Housekeeping abstimmen. 11. Geräte prüfen. 12. Wichtige Informationen übernehmen. 13. Gästebetreuung aufnehmen.

## FO-002 Check-in
1. Begrüßen. 2. Reservierung aufrufen. 3. Gästedaten prüfen. 4. Personenzahl und Aufenthalt bestätigen. 5. Zugewiesenes Zimmer kontrollieren. 6. Zahlungsbedingungen. 7. **Gesetzliche Gästeregistrierung** (Meldegesetz). 8. Zusatzkosten und Anzahlungen. 9. Hoteleinrichtungen erklären. 10. Frühstückszeiten. 11. WLAN und Services. 12. Schlüssel ausgeben. 13. Check-in im System abschließen. 14. Zimmer- und Reservierungsstatus prüfen. 15. Weitere Hilfe anbieten.
> **Zimmerfreigabe-Regel:** Nie ein Zimmer ausgeben, das nicht laut Freigabeverfahren bestätigt fertig ist.

## FO-003 Check-out
1. Begrüßen. 2. Richtige Reservierung öffnen. 3. Gästekonto prüfen. 4. Logis. 5. Zusatzleistungen. 6. Frühstück und weitere Buchungen. 7. Firmenabrechnung oder Eigenzahlung bestätigen. 8. Unklarheiten erklären. 9. Zahlung. 10. Richtige Rechnung. 11. Check-out abschließen. 12. Abreisestatus prüfen. 13. Housekeeping informieren. 14. Verabschieden, Feedback anbieten.

## FO-004 Schichtübergabe
Vollständig, verständlich, **dokumentiert** – offene Aufgaben nie nur mündlich. Inhalt: erwartete Anreisen, offene Abreisen, VIPs, Gruppen, Zimmerwechsel, Beschwerden, technische Probleme, Zahlungsabweichungen, offene Rechnungen, Sonderwünsche, Sicherheitsvorfälle, wichtige Fristen. → Checkliste **Schichtübergabe (FO-004)**.

## FO-005 Booking.com und Expedia
1. Neue Reservierungen prüfen. 2. Reisedaten. 3. Gästedaten. 4. Kategorie und Preis. 5. Verpflegung. 6. Zahlungsart. 7. **VCC-Buchungen** erkennen. 8. Sonderwünsche. 9. Stornobedingungen. 10. Abweichungen Plattform ↔ PMS. 11. Bei Bedarf Kontakt aufnehmen. 12. Offene Probleme dokumentieren.
> Nie annehmen, dass eine OTA-Buchung automatisch vorausbezahlt ist.

## FO-006 Walk-in
Begrüßen → Daten erfragen → Verfügbarkeit → Personenzahl → Zimmerkategorien erklären → richtigen Preis nennen → Bedingungen → Zahlung → Reservierung anlegen → Registrierung und Check-in → freigegebenes Zimmer.
> Nie ein Zimmer zusagen, bevor Verfügbarkeit und Bereitschaft geprüft sind.

## FO-007 Beschwerdemanagement – 7 Schritte
1. Zuhören, ohne zu unterbrechen. 2. Anliegen ernst nehmen. 3. Aufrichtig entschuldigen. 4. Sachverhalt prüfen. 5. Angemessene Lösung anbieten. 6. Rückmeldung geben. 7. Dokumentieren.
**Beispiel Insekten im Zimmer:** entschuldigen, Zimmer und Umstände klären, Führungskraft kontaktieren, Ersatzzimmer wenn möglich, Housekeeping, Inspektion des Zimmers, Preisanpassung nur mit Management, Vorfall dokumentieren, nachfassen.
> Ein Gratisfrühstück erledigt die Beschwerde nicht automatisch. Entschädigung laut freigegebener Richtlinie.

## FO-008 Zimmerwechsel
Gründe: technische Defekte, Sauberkeit, Lärm, Gästewunsch, falsche Kategorie, Notfall. Das Ersatzzimmer wird **vorher geprüft**; Status beider Zimmer an Housekeeping melden und im PMS erfassen.

## FO-009 Telefon und E-Mail
**Telefon:** schnell abheben, Hotel und eigenen Namen nennen, deutlich sprechen, zuhören, wichtige Details bestätigen, nichts Ungeprüftes versprechen, richtig verbinden, Folgeaufgaben notieren.
**E-Mail:** professionelle Anrede, alle Fragen beantworten, richtige Preise und Bedingungen, klare Sprache, Anhänge und Empfänger prüfen, **nie Daten anderer Gäste** weitergeben.

## FO-010 Fundsachen
Sichern → Fundort und -zeit erfassen → Finder:in erfassen → im sicheren Lager aufbewahren → Abholung oder Versand erfassen → Anspruchsteller:in prüfen → Übergabe unterschreiben lassen → Aufbewahrungsfrist beachten.`,
`# Front office standard operating procedures

## FO-001 Reception opening
1. Arrive on time, read the handover. 2. Check cleanliness and organisation. 3. Log in with personal credentials. 4. Occupancy and arrivals. 5. Departures. 6. Special requests and VIPs. 7. Outstanding tasks. 8. Group arrivals. 9. Payment issues and balances. 10. Room readiness with housekeeping. 11. Equipment. 12. Confirm information has been passed on. 13. Begin guest service.

## FO-002 Guest check-in
1. Welcome. 2. Confirm the reservation. 3. Verify guest details. 4. Number of guests and length of stay. 5. Check the assigned room. 6. Payment arrangements. 7. **Austrian guest registration**. 8. Additional charges or deposits. 9. Explain facilities. 10. Breakfast and opening hours. 11. Wi-Fi and services. 12. Issue the key. 13. Complete the check-in transaction. 14. Verify room and reservation status. 15. Offer help with luggage or directions.
> **Room release rule:** never issue a room that is not confirmed ready under the room-release procedure.

## FO-003 Guest check-out
1. Welcome. 2. Open the correct reservation. 3. Review the folio. 4. Accommodation charges. 5. Additional services. 6. Breakfast and other postings. 7. Company billing or individual payment. 8. Explain discrepancies. 9. Payment. 10. Correct invoice. 11. Complete check-out. 12. Confirm departure status. 13. Notify housekeeping. 14. Thank the guest, invite feedback.

## FO-004 Shift handover
Clear, structured, **documented** – never verbal only. Content: expected arrivals, outstanding departures, VIPs, groups, room moves, complaints, technical issues, payment discrepancies, outstanding invoices, special requests, security incidents, deadlines. → checklist **Shift handover (FO-004)**.

## FO-005 Booking.com and Expedia
1. Check incoming reservations. 2. Dates. 3. Guest details. 4. Room type and rate. 5. Meals. 6. Payment type. 7. Identify **VCC bookings**. 8. Special requests. 9. Cancellation conditions. 10. Discrepancies channel ↔ PMS. 11. Contact the relevant party if necessary. 12. Record unresolved problems.
> Never assume an OTA reservation is prepaid.

## FO-006 Walk-in guests
Welcome → dates → availability → number of guests → explain room types → quote the correct rate → conditions → payment → create the reservation → registration and check-in → approved room.
> Never promise a room before checking availability and readiness.

## FO-007 Complaint management – seven steps
1. Listen without interrupting. 2. Acknowledge. 3. Apologise sincerely. 4. Investigate. 5. Offer an appropriate solution. 6. Follow up. 7. Document.
**Example insects in a room:** apologise, establish room and circumstances, contact the manager, alternative room if available, housekeeping, inspection, price adjustment only with management, record, follow up.
> A complimentary breakfast does not automatically settle the complaint. Compensation follows the approved policy.

## FO-008 Room moves
Reasons: technical defects, cleanliness, noise, preference, room-type discrepancies, emergencies. The replacement room is **checked first**; both statuses go to housekeeping and into the PMS.

## FO-009 Telephone and email
**Phone:** answer promptly, introduce hotel and yourself, speak clearly, listen, confirm details, promise nothing unverified, transfer appropriately, record follow-ups.
**Email:** professional greeting, answer all questions, correct prices and conditions, clear language, check attachments and recipients, **never disclose another guest's data**.

## FO-010 Lost property
Secure → record where and when → record the finder → store securely → record collection or dispatch → verify the claimant → handover signature → follow the retention policy.`) },

    /* ------------------------------------------------------------------ */
    { key: 'ac-night', order: 23, category: 'SOPs', title: T('Nachtaudit NA-001 bis NA-008', 'Night audit NA-001 to NA-008'),
      body: T(
`# Nachtaudit

Das Nachtaudit ist **keine ruhige Rezeptionsschicht**, sondern eine wichtige finanzielle und betriebliche Kontrollfunktion: Betrieb über Nacht, Spätanreisen, Gäste im Haus, Reservierungen, Zahlungsprobleme, Finanzkontrollen, Tagesabschluss, Sicherheit und Morgenübergabe.

## NA-001 Nachtschicht beginnen
1. Schichtübergabe übernehmen. 2. Offene Gästethemen. 3. Spätanreisen. 4. Abreisen. 5. Gruppenreservierungen. 6. Offene Konten. 7. VCC-Zahlungen. 8. Systemwarnungen. 9. Notfallausrüstung und Kontakte. 10. Rezeptionsbereich sichern.

## NA-002 An- und Abreisen abstimmen
Alle erwarteten Anreisen prüfen → angekommen / nicht angekommen → Infos zu Spätanreisen → Stornos und No-Shows → offene Abreisen → Abweichungen klären → Ungelöstes dokumentieren → laut Richtlinie eskalieren.
> Nie einen No-Show setzen, ohne aktuellen Status und Bedingungen zu prüfen.

## NA-003 VCC prüfen
Reservierung → richtige VCC → **Aktivierungsdatum** → autorisierter Betrag → Zahlungsbedingungen → freigegebenes Terminal → Ergebnis bestätigen → Fehlschläge dokumentieren → Management bei ungelösten Abweichungen informieren.

## NA-004 Finanzabstimmung
Prüfen: Logis, Zusatzleistungen, Frühstück, Steuern und Ortstaxe, Zahlungen, Rückerstattungen, Kassenstände, offene Gästesalden, Firmen- und PM-Konten, Zahlungsabweichungen. Jede Differenz wird untersucht und dokumentiert.
> **Nie** eine manuelle Anpassung nutzen, um eine ungeklärte Differenz zu verschleiern.

## NA-005 Tagesabschluss
Betriebs- und Geschäftsdatum bestätigen → Reservierungen → An-/Abreisen → offene Buchungen → Abweichungen → Kassenstände → Zimmerstatus → Audit-Trails → konfigurierten Daylight-Tagesabschluss durchführen → Ergebnis prüfen → Berichte speichern/verteilen → Morgenübergabe vorbereiten.
> Reihenfolge und technische Voraussetzungen laut Live-Konfiguration des Hauses (siehe Wiki *Tagesabschluss*).

## NA-006 Sicherheitsrundgang
Eingänge prüfen, **Hintertür gesichert**, Fenster und Zugänge, Notausgänge frei, Beleuchtung, Küchengeräte laut Checkliste, ungewöhnliche Geräusche/Gerüche/Technik melden, Vorfälle dokumentieren, bei Bedarf Einsatzkräfte rufen.
> Notausgänge **nie absperren** – Brandschutz geht vor.

## NA-007 Notfälle
**Feueralarm:** Notfallplan befolgen, Einsatzkräfte rufen, **keine Aufzüge** (außer der Plan erlaubt es), Gäste zu den Ausgängen leiten, Hilfsbedürftige unterstützen, zum Sammelplatz, erst nach Freigabe zurück.
**Medizinischer Notfall:** Gefahr einschätzen, **112** anrufen, Erste Hilfe im Rahmen der Ausbildung, Führungskraft informieren, dokumentieren, Privatsphäre des Gastes schützen.

## NA-008 Morgenübergabe
Status Tagesabschluss, offene Anreisen und Abreisen, unbezahlte Konten, fehlgeschlagene Zahlungen, Gruppen, Beschwerden, Wartung, Sicherheitsvorfälle, dringende Aufgaben.`,
`# Night audit

Night audit is **not simply a quiet reception shift** – it is an important financial and operational control function: overnight operations, late arrivals, in-house guests, reservations, payment issues, financial checks, end of day, security and the morning handover.

## NA-001 Night shift opening
1. Receive the handover. 2. Outstanding guest matters. 3. Late arrivals. 4. Departures. 5. Group reservations. 6. Unpaid accounts. 7. VCC transactions. 8. System warnings. 9. Emergency equipment and contacts. 10. Secure the reception area.

## NA-002 Arrival and departure reconciliation
Review all expected arrivals → arrived / not arrived → late-arrival information → cancellations and no-shows → open departures → investigate discrepancies → document unresolved cases → escalate per policy.
> Never mark a no-show without checking its current status and conditions.

## NA-003 VCC verification
Reservation → correct VCC → **activation date** → authorised amount → payment conditions → approved terminal → confirm result → document failures → inform management about unresolved discrepancies.

## NA-004 Financial reconciliation
Check: accommodation revenue, extras, breakfast, taxes and tourist charges, payments, refunds, cashier balances, outstanding balances, company and PM accounts, payment discrepancies. Every difference is investigated and documented.
> **Never** use a manual adjustment to conceal an unexplained difference.

## NA-005 End-of-day processing
Confirm the operational and business date → reservations → arrivals/departures → outstanding postings → discrepancies → cashier balances → room status → audit trails → run the configured Daylight end of day → verify completion → save/distribute reports → prepare the morning handover.
> Exact sequence and prerequisites from the live property configuration (see wiki *End of day*).

## NA-006 Night security checklist
Check entrances, **back door secured**, windows and access points, emergency exits unobstructed, lighting, kitchen equipment per checklist, report unusual sounds/smells/technical issues, record incidents, call emergency services if required.
> **Never lock emergency exits** – fire safety comes first.

## NA-007 Emergency response
**Fire alarm:** follow the emergency plan, call emergency services, **no lifts** (unless the plan permits), direct guests to exits, assist those who need support, go to the assembly point, don't re-enter until authorised.
**Medical emergency:** assess danger, call **112**, first aid within your training, inform the manager, record the incident, protect the guest's privacy.

## NA-008 Morning handover
End-of-day status, outstanding arrivals and departures, unpaid accounts, payment failures, groups, complaints, maintenance, security incidents, urgent follow-ups.`) },

    /* ------------------------------------------------------------------ */
    { key: 'ac-hk', order: 24, category: 'SOPs', title: T('Housekeeping HK-001 bis HK-007', 'Housekeeping HK-001 to HK-007'),
      body: T(
`# Housekeeping

Housekeeping sorgt für saubere, hygienische Zimmer und Bäder, korrekte Bettenpräsentation, saubere öffentliche Bereiche, Wäschemanagement, Fundsachen, zeitnahe Kommunikation mit der Rezeption, korrekte Zimmerstatus und Wartungsmeldungen.

## HK-001 Morgenbesprechung
Briefing besuchen → Zimmerliste erhalten → Abreisezimmer → Bleibezimmer → Prioritätszimmer → VIP und Sonderwünsche → **Bitte-nicht-stören**-Zimmer → Out-of-Order-Zimmer → Reinigungsmittel → Personal- oder Geräteprobleme melden.

## HK-002 Abreisezimmer reinigen
**Schlafzimmer:** Wäsche abziehen, Bett und Matratze prüfen, Möbel und Flächen reinigen, Müll entfernen, Boden saugen/reinigen, Fenster und Vorhänge, Licht und Elektrogeräte, Gästeartikel auffüllen, Raumtemperatur, Gesamteindruck.
**Bad:** WC reinigen und desinfizieren, Dusche/Wanne, Waschbecken und Armaturen, Spiegel, Toilettenartikel, Handtücher, Mülleimer, Abfluss, Schäden, **Haare und Rückstände** prüfen.
**Endkontrolle:** Bett, Sauberkeit, Ausstattung, Licht, Heizung/Kühlung, Geruch, Fenster, alle sichtbaren Flächen – Zimmer bereit zur Kontrolle bzw. Freigabe.

## HK-003 Bleibezimmer
Privatsphäre respektieren, „Bitte nicht stören" beachten, Zutrittsregel befolgen, vereinbarte Bereiche reinigen, Handtücher laut Richtlinie, Artikel auffüllen, Müll leeren, Bett machen, Bad prüfen, Defekte melden, Zimmer beim Verlassen sichern.

## HK-004 Zimmerstatus-Kommunikation
Status: belegt · frei schmutzig · frei sauber · kontrolliert · out of order · out of service (Namen laut Shiji-Konfiguration).
Housekeeping reinigt → prüft → aktualisiert den Status über den autorisierten Weg → Rezeption prüft → Inspektion wo nötig → Freigabe laut Richtlinie.
> Nie ein Zimmer als sauber melden, bevor Reinigung **und** Kontrolle abgeschlossen sind.

## HK-005 Wartungsmeldungen
**Sofort melden:** Wasserschäden, Elektrofehler, Heizungsausfall, kaputte Möbel, beschädigte Schlösser, Fensterdefekte, Badprobleme, Sicherheitsrisiken, **Schädlinge**.
**Angaben:** Zimmernummer, Beschreibung, Zeitpunkt, Dringlichkeit, Foto (wo erlaubt), bereits getroffene Maßnahmen. → Formular **Wartungsmeldung**.

## HK-006 Fundsachen
Alle Fundsachen über den freigegebenen Ablauf abgeben. **Nie** Gästeeigentum mit nach Hause nehmen oder selbst entsorgen.

## HK-007 Grundreinigung
Geplantes Programm: Matratzen, Polster, Vorhänge, Teppiche, Fenster, Möbel innen, Fugen im Bad, Lüftung, schwer erreichbare Stellen. Die Leitung legt die Häufigkeit fest und dokumentiert den Abschluss.`,
`# Housekeeping

Housekeeping ensures clean, hygienic rooms and bathrooms, proper bed presentation, clean public areas, linen management, lost property, timely communication with reception, accurate room status and maintenance reporting.

## HK-001 Morning briefing
Attend the briefing → room allocation list → departure rooms → stayovers → priority rooms → VIP and special requests → **Do Not Disturb** rooms → out-of-order rooms → cleaning supplies → report staffing or equipment issues.

## HK-002 Departure room cleaning
**Bedroom:** remove used linen, inspect bed and mattress, clean furniture and surfaces, remove waste, vacuum/clean floors, windows and curtains, lights and electrical equipment, replenish amenities, room temperature, overall presentation.
**Bathroom:** clean and disinfect toilet, shower/bath, sink and taps, mirrors, toiletries, towels, bins, drainage, damage, **hair and residue**.
**Final inspection:** bed, cleanliness, amenities, lights, heating/cooling, odour, windows, all visible surfaces – room ready for inspection or release.

## HK-003 Stayover cleaning
Respect privacy, check Do Not Disturb, follow the entry procedure, clean agreed areas, towels per policy, replenish amenities, empty bins, make the bed, check the bathroom, report defects, secure the room when leaving.

## HK-004 Room status communication
Statuses: occupied · vacant dirty · vacant clean · inspected · out of order · out of service (names per Shiji configuration).
Housekeeping cleans → checks → updates status via the authorised method → reception verifies → inspection where required → release per policy.
> Never report a room as clean before cleaning **and** checking are complete.

## HK-005 Maintenance reporting
**Report immediately:** water leaks, electrical faults, heating failures, broken furniture, damaged locks, window defects, bathroom problems, safety hazards, **pest evidence**.
**Include:** room number, description, time, severity, photo (where permitted), action already taken. → form **Maintenance report**.

## HK-006 Lost property
Hand in all found property through the approved procedure. **Never** take guest property home or dispose of it yourself.

## HK-007 Deep cleaning
Scheduled programme: mattresses, upholstery, curtains, carpets, windows, furniture interiors, bathroom joints, ventilation, hard-to-reach areas. The manager defines frequency and documents completion.`) },

    /* ------------------------------------------------------------------ */
    { key: 'ac-mgmt', order: 25, category: 'Management', title: T('Front Office & Hotelmanagement (FOM, MGT, KPIs)', 'Front office & hotel management (FOM, MGT, KPIs)'),
      body: T(
`# Front Office Management & Hotelmanagement

## Aufgaben der/des Front Office Manager:in
Tagesbetrieb der Rezeption, Führung, Schulung und Entwicklung, Dienstplanung, Servicequalität, Beschwerden, Finanzkontrollen, Zimmerinventar, Reservierungsqualität, Gruppen, Berichte, Abteilungskommunikation.

## FOM-001 Tagesroutine
**Morgens:** Nachtbericht, Auslastung, An-/Abreisen, Zimmerbereitschaft, offene Gästethemen, Personal, Briefing, Prioritäten.
**Tagsüber:** Rezeption beobachten, unterstützen, eskalierte Beschwerden, Zimmerzuteilung, Gruppen, Zahlungsabweichungen, Housekeeping, Servicequalität, Aufgaben.
**Abends:** Offenes prüfen, Besetzung nächste Schicht, wichtige Anreisen, Übergabequalität, Entscheidungen festhalten, Ungelöstes eskalieren.

## FOM-002 Dienstplan
Verfügbarkeiten und Urlaube sammeln, Arbeitszeitvorgaben prüfen, Auslastung, Nachtdienst, Spitzenzeiten, **nötige Kompetenzen je Schicht**, Plan erstellen und kommunizieren, Änderungen erfassen, Krankheitsvertretung, künftigen Bedarf prüfen. Empfehlung: **2–3 Monate im Voraus** planen.

## FOM-003 Mitarbeiterschulung
Jede:r Neue erhält: Hotel- und Abteilungseinführung, Notfall- und **Datenschutz**-Unterweisung, Systemzugang, Shiji-Daylight-Schulung, rollenspezifische SOPs, Praxisübungen, Trainerbewertungen, finale Qualifikationsfreigabe.
> Niemand führt finanzielle Hochrisiko-Tätigkeiten oder das Nachtaudit selbstständig durch, ohne Berechtigung und **nachgewiesene Kompetenz**.

## FOM-004 Kassa- und Zahlungskontrollen
Kassenzugänge, Zahlungsabweichungen, Rückerstattungsgenehmigungen, Kassaübergaben, ungewöhnliche Transaktionen, offene Salden, VCC-Probleme, vollständige Dokumentation.

## FOM-005 Gruppenmanagement
**Vor Anreise:** Rooming-Liste, Daten, Zimmer, Kategorien, Zahlungsanweisungen, **Master-PM-Konto**, Routing, Meldescheine, Housekeeping, Ankunftszeit. **Bei Anreise:** Ansprechperson, Warteschlange, Registrierungen, Zahlungen, offene Zimmer, Abweichungen. **Nach Abreise:** Gruppenkonten abstimmen, Zusatzkosten, Rechnungsdifferenzen, offene Aufgaben schließen. → Formular **Gruppenvorbereitung**.

## FOM-006 Qualitätssicherung
**Täglich:** Erscheinungsbild Rezeption und Personal, Reservierungsgenauigkeit, Zimmerzuteilung, offene Gästewünsche, Beschwerden, Rechnungen, Übergaben. **Wöchentlich:** Schulungsfortschritt, Feedback, wiederholte Beschwerden, Kassadifferenzen, Housekeeping, Wartung, Besetzung. **Monatlich:** Abteilungsleistung, Auslastung und Umsatz, Personalentwicklung, SOP-Einhaltung, Zufriedenheit, Verbesserungen.

## Hotelmanagement (MGT-001 bis MGT-004)
Das Management stellt sicher: Verantwortlichkeiten sind klar, SOPs freigegeben und aktuell, genug Personal, Finanzkontrollen funktionieren, Gesundheit und Sicherheit, Beschwerden geprüft, Schulungen abgeschlossen, rechtliche Pflichten erfüllt, Abteilungen kommunizieren, Risiken gesteuert.
- **MGT-001 Tägliche Prüfung:** Auslastung, ADR, RevPAR, An-/Abreisen, Gruppen, Personal, Wartung, Beschwerden, offene Finanzthemen, Verfügbarkeit, Risiken.
- **MGT-003 Vorfallmanagement:** melden → bewerten → zuweisen → bearbeiten → dokumentieren → prüfen → mit Freigabe schließen. → Formular **Vorfallbericht**.
- **MGT-004 Dokumentenlenkung:** jede SOP hat Nummer, Titel, Abteilung, Version, Verantwortliche:n, Freigabe- und Prüfdatum, Änderungshistorie, ggf. Mitarbeiterbestätigung. Veraltete Abläufe werden zurückgezogen.

## MGT-002 Kennzahlen (KPIs)
| KPI | Bedeutung |
|---|---|
| Auslastung | verkaufte ÷ verfügbare Zimmer × 100 |
| ADR | Logisumsatz ÷ verkaufte Zimmer |
| RevPAR | Logisumsatz ÷ verfügbare Zimmer |
| Stornoquote | Anteil stornierter Reservierungen |
| No-Show-Quote | Anteil nicht angereister Gäste |
| Gästezufriedenheit | Feedback und Zufriedenheit |
| Beschwerdelösung | Zeit und Wirksamkeit |
| Zimmerbereitschaft | Zimmer rechtzeitig fertig |
| Schulungsabschluss | Mitarbeitende mit abgeschlossener Pflichtschulung |

**Beispiel:** 80 Zimmer, 60 verkauft, Logisumsatz 6.000 € → Auslastung 75 %, ADR 100 €, RevPAR 75 €.`,
`# Front office management & hotel management

## Front Office Manager responsibilities
Daily reception operations, supervision, training and development, rostering, service quality, complaints, financial controls, room inventory, reservation quality, groups, reporting, department communication.

## FOM-001 Daily management routine
**Morning:** night report, occupancy, arrivals/departures, room readiness, open guest issues, staffing, briefing, priorities.
**During the day:** monitor reception, support staff, escalated complaints, room assignment, groups, payment discrepancies, housekeeping, service quality, tasks.
**Evening:** unresolved matters, next shift staffing, important arrivals, handover quality, record decisions, escalate open problems.

## FOM-002 Staff rostering
Collect availability and holidays, check working-time rules, occupancy, night coverage, peak periods, **required competencies on every shift**, prepare and communicate the roster, record changes, sickness cover, future needs. Recommendation: plan **2–3 months ahead**.

## FOM-003 Staff training
Every new employee receives: hotel and department introduction, emergency and **data protection** briefing, system access, Shiji Daylight training, role-specific SOPs, practical exercises, trainer assessments, final qualification approval.
> No employee performs high-risk financial or night-audit tasks independently without authorisation and **demonstrated competence**.

## FOM-004 Cash and payment controls
Cashier access, payment discrepancies, refund authorisations, cash handovers, unusual transactions, outstanding balances, VCC issues, complete documentation.

## FOM-005 Group management
**Before arrival:** rooming list, dates, allocation, room types, payment instructions, **master PM account**, routing, registration cards, housekeeping, arrival timing. **On arrival:** responsible contact, queue, registrations, payments, outstanding rooms, discrepancies. **After departure:** reconcile group accounts, extra charges, invoice discrepancies, close tasks. → form **Group preparation**.

## FOM-006 Quality assurance
**Daily:** reception and staff presentation, reservation accuracy, allocation, open requests, complaints, invoices, handovers. **Weekly:** training progress, feedback, repeated complaints, cash discrepancies, housekeeping, maintenance, coverage. **Monthly:** department performance, occupancy and revenue, staff development, SOP compliance, satisfaction, improvements.

## Hotel management (MGT-001 to MGT-004)
Management ensures: responsibilities are clear, SOPs approved and current, staffing sufficient, financial controls working, health and safety maintained, complaints reviewed, training completed, legal obligations met, departments communicate, risks managed.
- **MGT-001 Daily review:** occupancy, ADR, RevPAR, arrivals/departures, groups, staffing, maintenance, complaints, financial issues, availability, risks.
- **MGT-003 Incident management:** report → assess → assign → address → document → review → close with approval. → form **Incident report**.
- **MGT-004 Document control:** every SOP has a number, title, department, version, owner, approval and review date, revision history, employee acknowledgement where needed. Outdated procedures are withdrawn.

## MGT-002 Performance indicators (KPIs)
| KPI | Meaning |
|---|---|
| Occupancy | rooms sold ÷ available rooms × 100 |
| ADR | room revenue ÷ rooms sold |
| RevPAR | room revenue ÷ available rooms |
| Cancellation rate | share of reservations cancelled |
| No-show rate | share of expected guests not arriving |
| Guest satisfaction | feedback and satisfaction |
| Complaint resolution | time and effectiveness |
| Room readiness | rooms ready on time |
| Training completion | employees with required training done |

**Example:** 80 rooms, 60 sold, room revenue €6,000 → occupancy 75 %, ADR €100, RevPAR €75.`) },

    /* ------------------------------------------------------------------ */
    { key: 'ac-legal', order: 26, category: 'Recht & Compliance', requireRead: true, title: T('Österreich: Meldegesetz, Ortstaxe, DSGVO, PCI, Arbeitsschutz', 'Austria: registration, tourist tax, GDPR, PCI, health & safety'),
      body: T(
`# Österreichische gesetzliche Anforderungen

## Gästeregistrierung – Meldegesetz
Beherbergungsbetriebe führen ein **gesetzeskonformes Gästeverzeichnis** (elektronisch oder freigegebene Gästeblätter). Gäste melden sich **unverzüglich, spätestens innerhalb von 24 Stunden** nach der Ankunft an – mit den gesetzlich vorgeschriebenen Personendaten und ggf. Reisedokumentdaten.
Du musst wissen: welche Daten nötig sind, wie die Anmeldung erfolgt, wie fehlende Angaben behandelt werden, wie die Bestätigung erfolgt, wie Abreisen dokumentiert werden und wie die Daten geschützt werden.
> Schulgruppen: siehe Wiki *Schulbuchungen in Daylight* (Dummy-Profile xySchüler:innen werden gemeldet, Kids Only nicht).

## Ortstaxe
Wer zahlt, welche Befreiungen gelten, der örtliche Satz, wie gebucht wird, wie sie auf der Rechnung erscheint, wie gemeldet und abgestimmt wird. **Satz und Befreiungen hängen von der Gemeinde ab** und werden hausspezifisch gepflegt. [Ergänzen: Satz und Befreiungen]

## Datenschutz (DSGVO)
- Nur auf Daten zugreifen, die für die Arbeit nötig sind.
- Gästedaten nicht in öffentlichen Bereichen besprechen.
- Zimmernummern nicht unnötig nennen.
- **Keine Ausweise mit privaten Handys fotografieren.**
- Aufbewahrungsregeln einhalten, Datenpannen melden, freigegebene Kanäle nutzen, keine unnötigen Daten sammeln.

## Kartenzahlungs-Sicherheit (PCI)
Nur freigegebene Terminals verwenden. **Nie Kartenprüfnummern notieren**, nie Kartendaten über nicht freigegebene Messenger senden, keine verbotenen Kartendaten speichern, Betrugsverdacht melden.

## Arbeitsschutz
Notausgänge, Brandschutzabläufe, Erste-Hilfe-Kontakte, Chemikaliensicherheit, richtiges Heben und Tragen, Meldung von Arbeitsunfällen, Evakuierung.

## Hotelklassifizierung 2025–2030
Die österreichische Hotelklassifizierung umfasst: allgemeine Hotelinformationen, Rezeption und Service, Zimmer, Gastronomie, Veranstaltungen, Freizeit, Qualität und Online-Aktivitäten. Das Management führt ein internes Register zur Einhaltung der Kriterien.`,
`# Austrian legal and compliance requirements

## Guest registration – Meldegesetz
Hotels keep a **legally compliant guest register** (electronic or approved register sheets). Guests register **without delay and no later than 24 hours** after arrival, with the legally required personal details and, where applicable, travel-document data.
You must know: which data is required, how to complete registration, how to handle incomplete records, how to obtain confirmation, how to process departures and how to protect the data.
> School groups: see wiki *School bookings in Daylight* (dummy profiles xySchüler:innen are registered, Kids Only are not).

## Tourist tax – Ortstaxe
Who is liable, which exemptions apply, the local rate, how it is posted, how it appears on invoices, how it is reported and reconciled. **Rate and exemptions depend on the municipality** and are maintained per property. [Add: rate and exemptions]

## Data protection (GDPR)
- Access only information needed for your work.
- Don't discuss guest information in public areas.
- Don't disclose room numbers unnecessarily.
- **Never photograph guest documents on personal phones.**
- Follow retention rules, report suspected breaches, use approved channels, collect no unnecessary data.

## Payment security (PCI)
Use approved terminals only. **Never write down card security codes**, never send card data via unapproved messaging, never store prohibited card data, report suspected fraud.

## Occupational health and safety
Emergency exits, fire procedures, first-aid contacts, chemical safety, manual handling, accident reporting, evacuation.

## Hotel classification 2025–2030
The Austrian hotel classification covers: general hotel information, reception and service, rooms, gastronomy, events, leisure, quality and online activities. Management keeps an internal compliance register for the applicable criteria.`) },

    /* ------------------------------------------------------------------ */
    { key: 'ac-programme', order: 27, category: 'JUFA Academy', title: T('Einschulungsprogramm, 12 Module & Qualifikation', 'Onboarding programme, 12 modules & qualification'),
      body: T(
`# JUFA Academy Einschulungsprogramm

## Schulungsphilosophie
1. Erklären → 2. Vorzeigen → 3. Begleitetes Üben → 4. Selbstständiges Üben → 5. Bewertung → 6. Freigabe durch Trainer:in.
> Es zählt, dass du eine Aufgabe **ausführen kannst** – nicht nur, dass du die Anleitung gelesen hast. Eine abgeschlossene Online-Lektion ist **nie** automatisch eine praktische Freigabe.

## Die 12 Module
| Modul | Inhalt | Bewertung |
|---|---|---|
| 01 Hoteleinführung | JUFA-Konzept, Abteilungen, Verantwortung, Gästebetreuung, Auftreten, Kommunikation, Notfälle | Abteilungen erklären und richtige Ansprechperson nennen |
| 02 Rezeption Grundlagen | Öffnen/Schließen, Begrüßung, Telefon, E-Mail, Übergabe, Wünsche, Fundsachen | simulierte Rezeptionsschicht |
| 03 Shiji Daylight Navigation | Login, Dashboard, Suche, Reservierungen, Profile, An-/Abreisen, Zimmerstatus, Aufgaben, Berichte | Infos zu einer fiktiven Reservierung finden und erklären |
| 04 Reservierungen | Neu, ändern, stornieren, wiederherstellen, Tarife, Kategorien, OTA, direkt, Sonderwünsche | fiktive Reservierung anlegen und ändern |
| 05 Check-in | Prüfung, Registrierung, Zuteilung, Zahlung, Kommunikation, Schlüssel | simulierter Check-in |
| 06 Check-out & Rechnung | Folios, Logis, Extras, Zahlungen, Rückerstattung, Firmenabrechnung, PM-Konten | Check-out mit gemischter Zahlung |
| 07 Zahlungen & Kassa | Karte, Bar, VCC, Vorauszahlung, Anzahlung, Rückerstattung, Abstimmung, Abweichungen | Zahlungsfälle ohne echte Kartendaten |
| 08 Housekeeping & Zimmer | Status, Zuteilung, Zimmerwechsel, Do Not Move, Warteschlange, Aufgaben, Inspektion, Wartung | fiktives Zimmerbereitschafts-Problem lösen |
| 09 Gruppen & Events | Gruppen, Rooming-Listen, Master-PM-Konten, Routing, Meldescheine, Firmenabrechnung | fiktive Gruppe mit 40 Gästen vorbereiten |
| 10 Service & Beschwerden | Kommunikation, Beschwerden, Service Recovery, Zimmerwechsel, Eskalation, Online-Bewertungen | drei fiktive Beschwerden lösen |
| 11 Nachtaudit | Übergabe, An-/Abreisen, VCC, Kassenabstimmung, offene Salden, Tagesabschluss, Sicherheit | simuliertes Nachtaudit |
| 12 Selbstständiger Betrieb | Tagesbetrieb, Prioritäten, Problemlösung, Kommunikation, Eskalation, Notfälle, Finanzgenauigkeit | praktische Qualifikation und schriftliche Prüfung |

## Prüfung und Qualifikation
- **Schriftliche Prüfung:** Bestehensgrenze **85 %**. Die Fragen werden **zufällig** aus dem freigegebenen Fragenpool gezogen (Kurs *JUFA Academy – Hotelbetrieb & SOPs*).
- **Zehn Praxisaufgaben** – alle müssen bestanden sein (Checkliste *JUFA Academy – Praxisbewertung 1–10*).
- Erst nach **Freigabe durch Trainer:in** selbstständiger Einsatz.
- **Qualifikationsnachweis** (Checkliste): Name, Abteilung, Startdatum, Trainer:in, Prüfungsergebnis, Praxisaufgaben /10, offene Schulungen, Entscheidung, Unterschriften Trainer:in und Management.

## Kompetenzstufen
Nicht begonnen → In Schulung → Unter Aufsicht geübt → Bewertung ausstehend → **Freigegeben** → Nachschulung nötig.`,
`# JUFA Academy onboarding programme

## Training philosophy
1. Explanation → 2. Demonstration → 3. Supervised practice → 4. Independent practice → 5. Assessment → 6. Trainer approval.
> What counts is that you **can perform** a task – not that you have read the instructions. A completed online lesson **never** automatically equals practical authorisation.

## The 12 modules
| Module | Topics | Assessment |
|---|---|---|
| 01 Hotel introduction | JUFA concept, departments, responsibilities, guest service, appearance, communication, emergencies | Explain departments and name the right contact |
| 02 Reception fundamentals | Opening/closing, greeting, phone, email, handover, requests, lost property | Simulated reception shift |
| 03 Shiji Daylight navigation | Login, dashboard, search, reservations, profiles, arrivals/departures, room status, tasks, reports | Find and explain info for a fictional reservation |
| 04 Reservations | New, modify, cancel, reinstate, rate plans, room types, OTA, direct, special requests | Create and modify a fictional reservation |
| 05 Check-in | Verification, registration, allocation, payment, communication, keys | Simulated check-in |
| 06 Check-out & invoicing | Folios, room charges, extras, payments, refunds, company billing, PM accounts | Check-out with a mixed payment arrangement |
| 07 Payments & cashiering | Card, cash, VCC, prepayments, deposits, refunds, reconciliation, discrepancies | Payment cases without real card data |
| 08 Housekeeping & rooms | Statuses, assignments, moves, Do Not Move, queue rooms, tasks, inspections, maintenance | Resolve a fictional room-readiness problem |
| 09 Groups & events | Group reservations, rooming lists, master PM accounts, routing, registration cards, company billing | Prepare a fictional group of 40 guests |
| 10 Service & complaints | Communication, complaints, service recovery, room changes, escalation, online reviews | Handle three fictional complaints |
| 11 Night audit | Handover, arrivals/departures, VCC, cashier reconciliation, balances, end of day, security | Simulated night audit |
| 12 Independent operations | Daily operations, prioritisation, problem-solving, communication, escalation, emergencies, financial accuracy | Practical qualification and written exam |

## Examination and qualification
- **Written exam:** pass mark **85 %**. Questions are drawn **at random** from the approved question bank (course *JUFA Academy – hotel operations & SOPs*).
- **Ten practical assessments** – all must be passed (checklist *JUFA Academy – practical assessment 1–10*).
- Independent work only after **trainer approval**.
- **Qualification record** (checklist): name, department, start date, trainer, exam score, practical tasks /10, outstanding training, decision, trainer and manager signatures.

## Competency levels
Not started → In training → Practised under supervision → Assessment pending → **Approved** → Retraining required.`) },

    /* ------------------------------------------------------------------ */
    { key: 'ac-scenarios', order: 28, category: 'JUFA Academy', title: T('Übungsszenarien 1–10', 'Training scenarios 1–10'),
      body: T(
`# Praktische Übungsszenarien

> Alle Szenarien nur mit **fiktiven Gästedaten** in einer sicheren Schulungsumgebung.

**1. Hotel ausgebucht** – Gast mit bestätigter Reservierung, kein passendes Zimmer: Reservierung prüfen, Kategorie und Zuteilung, Zimmerstatus, berechtigte Sperren, Führungskraft kontaktieren, freigegebene Alternativen, mit dem Gast sprechen, Lösung dokumentieren.

**2. Zimmer nicht fertig** – Gast kommt früh, Zimmer schmutzig: entschuldigen, Bereitschaft prüfen, Housekeeping kontaktieren, freigegebene Alternativzimmer, Wartezeit erklären, Wunsch erfassen, nachfassen.

**3. Gruppe mit 40 Gästen** – Firma bucht 40 Zimmer und zahlt alle Logis: Gruppenreservierungen finden, Rooming-Liste, Master-PM-Konto, Abrechnungsanweisungen, Routing bei allen Reservierungen, Extras abgrenzen, Registrierung, Housekeeping, Ankunft vorbereiten.

**4. VCC abgelehnt** – Expedia-VCC wird abgelehnt: richtige Reservierung, Aktivierungsdatum, autorisierter Betrag, Zahlungsbedingungen, Fehlversuch dokumentieren, Eskalationsablauf, **keine unautorisierten Wiederholungen**.

**5. Beschwerde Sauberkeit** – Haare im Bad: zuhören, entschuldigen, sofort helfen, Housekeeping, ggf. anderes Zimmer, Vorgesetzte informieren, dokumentieren, nachfassen.

**6. Doppelte Gästeprofile** – zulässige Merkmale vergleichen, zugehörige Reservierungen prüfen, Identität bestätigen, keine weiteren Dubletten, freigegebene Zusammenführung oder eskalieren, Ergebnis prüfen.

**7. Falsche Firmenabrechnung** – Logis steht beim Gast statt bei der Firma: Abrechnungsanweisungen, Routing, betroffene Buchungen, Vorgesetzte informieren, über freigegebenen Ablauf korrigieren, Extras prüfen, Endrechnung prüfen.

**8. Differenz im Nachtaudit** – Kassensumme ≠ Zahlungsbericht: anhalten und untersuchen, Transaktionen, Rückerstattungen, Doppelbuchungen, Kassenzuordnungen, dokumentieren, eskalieren, freigegebenen Tagesabschluss befolgen.

**9. Late Check-out** – Verfügbarkeit, Housekeeping, Preis und Richtlinie, ggf. Genehmigung, Reservierung aktualisieren, Housekeeping informieren.

**10. PMS nicht verfügbar** – Führungskraft informieren, freigegebenes Ausfallverfahren, Reservierung über autorisierte Sicherung prüfen, **keine Verfügbarkeit erfinden**, manuelle Schritte sicher festhalten, Gästedaten schützen, nach Wiederherstellung alles abstimmen.`,
`# Practical training scenarios

> All scenarios use **fictional guest information** in a safe training environment.

**1. Fully booked hotel** – guest with a confirmed reservation, no suitable room: verify the reservation, room type and allocation, room status, legitimate restrictions, contact the manager, approved alternatives, talk to the guest, document the resolution.

**2. Room not ready** – guest arrives early, room still dirty: apologise, check readiness, contact housekeeping, approved alternative rooms, explain the waiting time, record the request, follow up.

**3. Group of 40 guests** – a company books 40 rooms and pays all accommodation: find the group reservations, rooming list, master PM account, billing instructions, routing on all reservations, separate extras, registration, housekeeping, prepare the arrival.

**4. VCC declined** – an Expedia virtual card is declined: correct reservation, activation date, authorised amount, payment conditions, document the failed attempt, escalation procedure, **no unauthorised repeat attempts**.

**5. Cleanliness complaint** – hair in the bathroom: listen, apologise, immediate help, housekeeping, alternative room where appropriate, inform the supervisor, document, follow up.

**6. Duplicate guest profiles** – compare permitted details, check linked reservations, confirm identity, no further duplicates, approved merge or escalate, verify the result.

**7. Incorrect company billing** – accommodation on the guest account instead of the company: billing instructions, routing, affected charges, inform the supervisor, correct via the approved workflow, check extras, verify the final invoice.

**8. Night audit discrepancy** – cashier total ≠ payment report: stop and investigate, transactions, refunds, duplicate postings, cashier assignments, document, escalate, follow the approved end of day.

**9. Late check-out** – availability, housekeeping, rate and policy, authorisation if required, update the reservation, inform housekeeping.

**10. PMS unavailable** – inform the manager, approved downtime procedure, verify the reservation via an authorised backup, **never invent availability**, record manual actions securely, protect guest data, reconcile everything after restoration.`) },

    /* ------------------------------------------------------------------ */
    { key: 'ac-config', order: 92, category: 'Trainer', managersOnly: true, title: T('Hauskonfiguration & Quellen (Anhang A + B)', 'Property configuration register & sources (appendix A + B)'),
      body: T(
`# Anhang A – Hausspezifisches Konfigurationsregister

Vor der operativen Schulung vom jeweiligen Hotel auszufüllen und freizugeben. Diese Seite bearbeiten und die Werte eintragen.

| Einstellung | Freigegebener Wert |
|---|---|
| Standard Check-in-Zeit | zu bestätigen |
| Standard Check-out-Zeit | zu bestätigen |
| Early Check-in | zu bestätigen |
| Late Check-out (Regel / Preis) | zu bestätigen |
| Öffnungszeiten Rezeption | zu bestätigen |
| Frühstückszeiten | zu bestätigen |
| Ortstaxe | zu bestätigen |
| Kassenbestand Rezeption | zu bestätigen |
| Grenzen für Rückerstattungen | zu bestätigen |
| Zimmerfreigaberegeln | zu bestätigen |
| VCC-Ablauf | zu bestätigen |
| Zahlungsterminal | zu bestätigen |
| Reihenfolge Tagesabschluss (PMS) | zu bestätigen |
| Notfallkontakte | auszufüllen |
| Sicherheitsrundgang Nacht | auszufüllen |
| Ablauf Master-PM-Konto | zu bestätigen |
| Gruppenabrechnungsrichtlinie | zu bestätigen |
| Gästeregistrierungssystem | zu bestätigen |
| Ausfallverfahren | freizugeben |

> **Keine** Beträge, Gebühren, Berechtigungen oder technischen Einstellungen ungeprüft aus einem anderen JUFA-Haus übernehmen.

# Anhang B – Erforderliche Quelldokumente
1. Shiji-Daylight-Produktdokumentation 2. Hausspezifische Shiji-Anleitungen 3. Shiji-Support- und Eskalationskontakte 4. Österreichische Hotelklassifizierung 2025–2030 5. Meldegesetz 6. Örtliche Ortstaxe-Bestimmungen 7. JUFA-Zahlungs- und Rechnungsrichtlinien 8. JUFA-Datenschutzrichtlinien 9. Brandschutz- und Notfallpläne 10. Housekeeping-Reinigungsstandards 11. Arbeitsschutzvorgaben 12. Freigegebene Firmen- und Gruppenabläufe

# SOP-Änderungshistorie
| Version | Datum | Änderung | Autor:in | Freigegeben von |
|---|---|---|---|---|
| 1.0 | November 2026 | Erstes Master-Handbuch | Hotel-Schulungsprojekt | ausstehend |`,
`# Appendix A – property-specific configuration register

To be completed and approved by the individual hotel before operational training. Edit this page and enter the values.

| Configuration | Property-approved value |
|---|---|
| Standard check-in time | to be confirmed |
| Standard check-out time | to be confirmed |
| Early check-in policy | to be confirmed |
| Late check-out (policy / price) | to be confirmed |
| Reception operating hours | to be confirmed |
| Breakfast hours | to be confirmed |
| Tourist tax | to be confirmed |
| Reception cash float | to be confirmed |
| Refund authorisation limits | to be confirmed |
| Room release rules | to be confirmed |
| VCC process | to be confirmed |
| Payment terminal | to be confirmed |
| PMS end-of-day sequence | to be confirmed |
| Emergency contact list | to be completed |
| Night security route | to be completed |
| Master PM account procedure | to be confirmed |
| Group billing policy | to be confirmed |
| Guest registration system | to be confirmed |
| Downtime procedure | to be approved |

> **No** property-specific amount, fee, permission or technical configuration should be copied from another JUFA property without confirmation.

# Appendix B – required source documents
1. Shiji Daylight product documentation 2. Property-specific Shiji instructions 3. Shiji support and escalation contacts 4. Austrian Hotel Classification 2025–2030 5. Austrian Meldegesetz 6. Local tourist-tax regulations 7. JUFA payment and invoicing policies 8. JUFA data protection policies 9. Fire and emergency plans 10. Housekeeping cleaning standards 11. Health and safety procedures 12. Approved company billing and group procedures

# SOP revision record
| Version | Date | Change | Author | Approved by |
|---|---|---|---|---|
| 1.0 | November 2026 | Initial master manual | Hotel training project | Pending |`) },
  ];
};
