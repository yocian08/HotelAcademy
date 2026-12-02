// VCC (virtual credit card) from Expedia and Booking.com – charged via EVO Payments (spg.evopayments.eu).
// Wiki page + forum thread. German + English.
const T = (de, en) => ({ de, en });
const EVO = 'https://spg.evopayments.eu/';

const de = `# VCC abbuchen: Expedia & Booking.com über EVO Payments

Eine **VCC** (*virtual credit card*, virtuelle Kreditkarte) ist eine Einmal-Kreditkarte, mit der ein Buchungsportal das Hotel bezahlt. Der Gast hat **beim Portal bezahlt** – wir belasten die virtuelle Karte des Portals über **EVO Payments** und verbuchen die Zahlung danach in **Shiji**.

![VCC abbuchen – Ablauf](/img/diagrams/vcc-de.svg)

> **Goldene Regeln:** Nie vor dem Aktivierungsdatum belasten. Nie mehr als den Betrag der Karte belasten. Kartendaten **nur** direkt in EVO eingeben – nie notieren, nie in Shiji-Notizen, E-Mails, Excel oder Screenshots.

## 1. VCC oder Selbstzahler (SZ) erkennen
| Portal | VCC (wir belasten das Portal) | Selbstzahler (Gast zahlt bei uns) |
|---|---|---|
| **Expedia** | **Expedia Collect** – Expedia zahlt mit virtueller Karte | **Hotel Collect** – Gast zahlt im Hotel |
| **Booking.com** | **Payments by Booking.com** – virtuelle Karte im Extranet | Gast zahlt im Hotel, Karte nur als Garantie |

- Die Zahlungsart steht in der Reservierung im Portal (Expedia Partner Central bzw. Booking.com Extranet) und meist auch in den Reservierungsnotizen in Shiji.
- In Shiji eine **Notiz** setzen: \`VCC\` oder \`SZ\` – und was die VCC abdeckt, z. B. „VCC nur Logis – Ortstaxe und Extras zahlt Gast vor Ort“.
- Das passiert bei der **Reservierungskontrolle für die nächsten 3 Tage** (Checkliste Frühdienst).

## 2. Vor dem Abbuchen prüfen
1. **Richtige Reservierung:** Portal-Buchungsnummer in Shiji und im Portal vergleichen (Name, Daten, Zimmer).
2. **Aktivierungsdatum:** steht beim Portal bei den Kartendaten. **Davor wird die Karte abgelehnt.**
3. **Betrag:** genau der Betrag, der auf der Karte bzw. im Portal steht. Extras (Minibar, Parken, Ortstaxe, Upgrade) sind **nicht** enthalten – die zahlt der Gast vor Ort.
4. **Änderungen:** Hat sich der Aufenthalt geändert (Verkürzung, anderes Zimmer), stimmt der Betrag evtl. nicht mehr → erst klären, nicht einfach mehr belasten.

## 3. Kartendaten im Portal abrufen
**Expedia (Partner Central)**
1. In Partner Central anmelden → **Reservierungen** → Reservierung suchen (Expedia-Buchungsnummer).
2. Bei der Zahlung die **virtuelle Karte** öffnen: Kartennummer, Ablaufdatum, Prüfziffer (CVC), **Betrag** und **Aktivierungsdatum** werden angezeigt.

**Booking.com (Extranet)**
1. Im Extranet anmelden → **Reservierungen** → Reservierung öffnen.
2. Bei *Payments by Booking.com* die **Kreditkartendaten anzeigen**. Das Anzeigen wird protokolliert und ist oft auf eine bestimmte Anzahl begrenzt – daher erst öffnen, wenn du wirklich abbuchst.
3. **Kartenguthaben** und **Aktivierungsdatum** ablesen.

> Kartendaten nur auf dem Bildschirm ansehen und direkt in EVO eintippen. Nicht kopieren in Dokumente, nicht ausdrucken, nicht fotografieren.

## 4. Abbuchen in EVO Payments
Adresse: **[spg.evopayments.eu](${EVO})** – mit deinem **eigenen** Benutzer anmelden (Zugang nie weitergeben).

1. **Vorgänge** → **Vorgang anlegen**.
2. **Betrag** (genau wie im Portal) und Währung **EUR** eintragen.
3. **Kartendaten** aus dem Portal eingeben: Kartennummer, Ablaufdatum, Prüfziffer (CVC), Karteninhaber wie im Portal angegeben.
4. Die **RSK-Nummer** in **Fremdbelegnummer** und **Bestellung** eintragen – so findet man die Zahlung später wieder. [Ergänzen: woher die RSK-Nummer genau kommt]
5. **Initiieren** klicken.
6. **Aktion ausführen** klicken.
7. **Ergebnis prüfen:** **grün = erfolgreich**, **rot = abgelehnt** → nicht einfach wiederholen, sondern Abschnitt 6 lesen.
8. Die **Transaktionsnummer** bzw. Autorisierung aus EVO für Shiji bereithalten.

## 5. In Shiji verbuchen
1. Reservierung öffnen → **Kassenwesen-Konto/Folio** des Gastes.
2. **Zahlung buchen** – es ist **Bezahlung** (Geld kommt heute herein), nicht *Wird verbucht*.
3. Zahlungsart für VCC/EVO wählen [Ergänzen: genaue Zahlungsart im Haus], **gleicher Betrag** wie in EVO.
4. Als Referenz **Portal-Buchungsnummer** und **EVO-Transaktionsnummer** eintragen.
5. **Saldo prüfen:** Das Logis ist bezahlt. Was übrig bleibt (Extras, Ortstaxe), zahlt der Gast vor Ort.
6. **Notiz** in der Reservierung: „VCC belastet am TT.MM., € Betrag, EVO grün, Kürzel“.

## 6. Zahlung rot – was tun?
Erst prüfen, **dann** höchstens einmal neu versuchen:
- Richtige Karte für **diese** Reservierung?
- **Aktivierungsdatum** schon erreicht?
- Betrag **nicht höher** als das Kartenguthaben?
- Tippfehler bei Kartennummer, Ablaufdatum oder Prüfziffer?
- Ist die Karte schon (teilweise) belastet worden? Im Portal und in EVO nachsehen – **keine Doppelbuchung**.

Wenn es weiter rot ist:
1. **Nicht** mehrmals probieren – die Karte kann gesperrt werden.
2. Fehlversuch dokumentieren (Notiz in Shiji, Schichtübergabe).
3. **Expedia:** über Partner Central bzw. den Expedia-Support klären. **Booking.com:** im Extranet die Option für ungültige bzw. abgelehnte Karte nutzen oder den Partner-Support kontaktieren – Booking.com kann eine neue Karte ausstellen.
4. Führungskraft informieren, wenn es bis zur Abreise nicht gelöst ist.

## 7. Wer macht was und wann?
| Wann | Wer | Was |
|---|---|---|
| Täglich, Frühdienst | Rezeption | Reservierungskontrolle 3 Tage: VCC oder SZ notiert? |
| Nachtdienst | Nachtaudit (NA-003) | VCC für die **Abreisen von morgen** abbuchen: Kassenwesen → nach *Abreise ab morgen* filtern |
| Frühdienst | Rezeption | Prüfen, ob der Nachtdienst alle VCC geschafft hat – **offene VCC heute erledigen** |
| Bei No-Show/Storno | Rezeption | Gebühr nur, wenn die Bedingungen es erlauben und das Portal den Betrag freigibt; No-Show im Portal markieren |

## 8. No-Show und Stornogebühr
- Nur belasten, wenn die **Stornobedingungen** es erlauben und das Portal dafür einen Betrag bzw. eine Karte bereitstellt.
- Gast in **Expedia Partner Central** bzw. im **Booking.com Extranet** als **No-Show** markieren (sonst stimmt die Provision nicht).
- In Shiji die Reservierung als No-Show behandeln und die Gebühr dokumentieren.

## 9. Datenschutz und Kartensicherheit (PCI)
- Kartennummer und Prüfziffer **nie** aufschreiben, speichern, mailen oder fotografieren.
- Keine Kartendaten in Shiji-Notizen – nur „VCC belastet, € Betrag, EVO-Nummer“.
- Bildschirm sperren, sobald du den Platz verlässt (Windows + L).
- Eigene Zugänge zu Portal und EVO nie weitergeben.

## Kurz-Checkliste
- [ ] VCC oder SZ erkannt und in Shiji notiert
- [ ] Aktivierungsdatum erreicht, Betrag geprüft
- [ ] Kartendaten im Portal abgerufen (nicht notiert)
- [ ] EVO: Vorgang anlegen → Betrag, Karte → RSK-Nummer bei Fremdbelegnummer und Bestellung → Initiieren → Aktion ausführen
- [ ] Grün? → in Shiji als Bezahlung verbuchen, Referenz und Notiz
- [ ] Rot? → prüfen, höchstens einmal neu, sonst dokumentieren und eskalieren

> [Ergänzen: Ansprechpartner bei EVO Payments, Zahlungsart in Shiji, Herkunft der RSK-Nummer, Hausregel zur Ortstaxe bei VCC]`;

const en = `# Charging a VCC: Expedia & Booking.com via EVO Payments

A **VCC** (virtual credit card) is a single-use credit card with which a booking portal pays the hotel. The guest has **paid the portal** – we charge the portal's virtual card through **EVO Payments** and then post the payment in **Shiji**.

![Charging a VCC – flow](/img/diagrams/vcc-en.svg)

> **Golden rules:** Never charge before the activation date. Never charge more than the card amount. Enter card data **only** directly into EVO – never write it down, never in Shiji notes, e-mails, Excel or screenshots.

## 1. VCC or guest pays (SZ)?
| Portal | VCC (we charge the portal) | Guest pays (SZ) |
|---|---|---|
| **Expedia** | **Expedia Collect** – Expedia pays with a virtual card | **Hotel Collect** – the guest pays at the hotel |
| **Booking.com** | **Payments by Booking.com** – virtual card in the extranet | The guest pays at the hotel, card only as a guarantee |

- The payment type is shown in the reservation in the portal (Expedia Partner Central or Booking.com extranet) and usually also in the reservation notes in Shiji.
- Add a **note** in Shiji: \`VCC\` or \`SZ\` – and what the VCC covers, e.g. “VCC room only – city tax and extras paid by guest on site”.
- This is done during the **reservation check for the next 3 days** (early shift checklist).

## 2. Check before charging
1. **Correct reservation:** compare the portal booking number in Shiji and in the portal (name, dates, room).
2. **Activation date:** shown with the card details in the portal. **Before that date the card is declined.**
3. **Amount:** exactly the amount on the card or in the portal. Extras (minibar, parking, city tax, upgrade) are **not** included – the guest pays those on site.
4. **Changes:** if the stay changed (shortened, different room), the amount may no longer match → clarify first, never simply charge more.

## 3. Getting the card details from the portal
**Expedia (Partner Central)**
1. Log in to Partner Central → **Reservations** → find the reservation (Expedia booking number).
2. Open the **virtual card** in the payment section: card number, expiry date, security code (CVC), **amount** and **activation date** are shown.

**Booking.com (extranet)**
1. Log in to the extranet → **Reservations** → open the reservation.
2. Under *Payments by Booking.com*, **view the credit card details**. Viewing is logged and often limited to a certain number of times – only open it when you are actually charging.
3. Read the **card balance** and the **activation date**.

> Only look at card details on screen and type them directly into EVO. Don't copy them into documents, don't print, don't photograph them.

## 4. Charging in EVO Payments
Address: **[spg.evopayments.eu](${EVO})** – log in with your **own** user (never share your login).

1. **Vorgänge** → **Vorgang anlegen** (create transaction).
2. Enter the **amount** (exactly as in the portal) and the currency **EUR**.
3. Enter the **card details** from the portal: card number, expiry date, security code (CVC), cardholder as shown in the portal.
4. Enter the **RSK number** in **Fremdbelegnummer** (external reference) and **Bestellung** (order) – so the payment can be found later. [Add: where exactly the RSK number comes from]
5. Click **Initiieren** (initiate).
6. Click **Aktion ausführen** (execute action).
7. **Check the result:** **green = successful**, **red = declined** → don't just try again, read section 6.
8. Keep the EVO **transaction number** / authorisation ready for Shiji.

## 5. Posting it in Shiji
1. Open the reservation → the guest's **cashiering account/folio**.
2. **Post a payment** – it is a **Bezahlung** (money comes in today), not *Wird verbucht*.
3. Choose the payment type for VCC/EVO [Add: exact payment type in your hotel], **same amount** as in EVO.
4. Reference: **portal booking number** and **EVO transaction number**.
5. **Check the balance:** the room is paid. Whatever is left (extras, city tax) is paid by the guest on site.
6. **Note** in the reservation: “VCC charged on DD.MM., € amount, EVO green, initials”.

## 6. Payment red – what now?
Check first, **then** try again at most once:
- The right card for **this** reservation?
- **Activation date** reached?
- Amount **not higher** than the card balance?
- Typo in card number, expiry date or security code?
- Has the card already been (partly) charged? Look in the portal and in EVO – **no double charge**.

If it is still red:
1. **Don't** keep trying – the card can get blocked.
2. Document the failed attempt (note in Shiji, shift handover).
3. **Expedia:** clarify via Partner Central or Expedia support. **Booking.com:** use the extranet option for an invalid/declined card or contact partner support – Booking.com can issue a new card.
4. Inform your manager if it is not solved by departure.

## 7. Who does what and when?
| When | Who | What |
|---|---|---|
| Daily, early shift | Front desk | Reservation check for 3 days: VCC or SZ noted? |
| Night shift | Night audit (NA-003) | Charge VCCs for **tomorrow's departures**: Kassenwesen → filter *departure from tomorrow* |
| Early shift | Front desk | Check whether the night shift charged all VCCs – **complete open VCCs today** |
| No-show/cancellation | Front desk | Fee only if the terms allow it and the portal releases the amount; mark the no-show in the portal |

## 8. No-show and cancellation fee
- Only charge if the **cancellation terms** allow it and the portal provides an amount or card for it.
- Mark the guest as a **no-show** in **Expedia Partner Central** or the **Booking.com extranet** (otherwise the commission is wrong).
- In Shiji, handle the reservation as a no-show and document the fee.

## 9. Data protection and card security (PCI)
- **Never** write down, store, e-mail or photograph card numbers and security codes.
- No card data in Shiji notes – only “VCC charged, € amount, EVO number”.
- Lock the screen whenever you leave your workstation (Windows + L).
- Never share your portal or EVO login.

## Quick checklist
- [ ] VCC or SZ identified and noted in Shiji
- [ ] Activation date reached, amount checked
- [ ] Card details retrieved in the portal (not written down)
- [ ] EVO: Vorgang anlegen → amount, card → RSK number in Fremdbelegnummer and Bestellung → Initiieren → Aktion ausführen
- [ ] Green? → post as Bezahlung in Shiji, reference and note
- [ ] Red? → check, at most one new attempt, otherwise document and escalate

> [Add: contact at EVO Payments, payment type in Shiji, origin of the RSK number, house rule for city tax with VCC]`;

function wiki() {
  return [{ key: 'vcc', order: 12, category: 'Abrechnung & Kasse', requireRead: true, departments: ['Rezeption', 'Nachtaudit', 'Reservierung'],
    title: T('VCC abbuchen: Expedia & Booking.com über EVO Payments', 'Charging a VCC: Expedia & Booking.com via EVO Payments'), body: T(de, en) }];
}

function thread(adminId, id, at, wikiId) {
  const link = `#/wiki/${wikiId}`;
  return { id: id('h'), title: 'VCC abbuchen (Expedia & Booking.com) – Fragen / Charging a VCC – questions', category: 'Shiji-FAQ', authorId: adminId, createdAt: at, pinned: false, locked: false,
    posts: [{ id: id('r'), authorId: adminId, createdAt: at, body:
`**Kurz:** VCC = virtuelle Kreditkarte des Portals. Expedia **Expedia Collect** bzw. Booking.com **Payments by Booking.com**.
1. Aktivierungsdatum und Betrag im Portal prüfen
2. EVO (spg.evopayments.eu): **Vorgänge → Vorgang anlegen** → Betrag, Karte → **RSK-Nummer bei Fremdbelegnummer und Bestellung** → **Initiieren** → **Aktion ausführen**
3. Grün = ok → in Shiji als **Bezahlung** buchen, Notiz. Rot = prüfen, höchstens einmal neu, sonst dokumentieren und eskalieren.

Ausführlich im Wiki: [VCC abbuchen](${link})

**In short:** VCC = the portal's virtual credit card. Expedia **Expedia Collect** or Booking.com **Payments by Booking.com**.
1. Check activation date and amount in the portal
2. EVO (spg.evopayments.eu): **Vorgänge → Vorgang anlegen** → amount, card → **RSK number in Fremdbelegnummer and Bestellung** → **Initiieren** → **Aktion ausführen**
3. Green = OK → post as **Bezahlung** in Shiji, add a note. Red = check, at most one retry, otherwise document and escalate.

Full guide in the wiki: [Charging a VCC](${link})

_Fragen bitte hier als Antwort posten. / Please post questions as a reply here._` }] };
}

module.exports = { wiki, thread };
