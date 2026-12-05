# Datenschutz, Hosting & Betriebsrat – Überblick

*Für Hotels, die HotelHub einführen wollen. English summary at the end.*

> Diese Unterlagen sind **Vorlagen und Arbeitshilfen, keine Rechtsberatung**. Bitte vor der Verwendung von einer Juristin / einem Juristen bzw. Ihrer Datenschutzberatung prüfen lassen.

## 1. Wo liegen die Daten? (EU-Hosting)

| Punkt | Umsetzung |
|---|---|
| Rechenzentrum | Render.com, Region **Frankfurt (EU)** – siehe `render.yaml` (`region: frankfurt`) |
| Speicher | Eigene, dauerhafte Festplatte nur für diese Installation (`/data`) |
| Alternative | Eigener Server / Hotel-IT (Docker, siehe `Dockerfile` und `deploy/`) – Daten verlassen dann das Haus nicht |
| Übertragung | Nur verschlüsselt (HTTPS/TLS) |
| E-Mail | Nur wenn eingerichtet: über den SMTP-Server des Hotels (z. B. eigenes Microsoft-365-Postfach) |
| Externe Inhalte | YouTube-Videos werden über `youtube-nocookie.com` eingebettet und erst beim Abspielen geladen |

**Unterauftragsverarbeiter (bei Cloud-Betrieb):** Render Services, Inc. (Hosting, Region Frankfurt; EU-Standardvertragsklauseln / Data Processing Addendum von Render). Bei eigenem Server: keine.

## 2. Welche Daten werden verarbeitet?

- **Stammdaten:** Name, Benutzername, Abteilung, Rolle, Eintrittsdatum, optional E-Mail.
- **Schulungsnachweise:** gelesene Pflichtseiten, Kurs- und Prüfungsabschlüsse mit Datum, Kompetenz-Freigaben, Zertifikate.
- **Betriebsdaten:** Checklisten, Schichtübergaben, Unterschriften (Bild), Tagesinfos.
- **Protokoll:** Wer hat wann welche Änderung vorgenommen (ohne Inhalt).
- **Keine** Standortdaten, keine Tastatur- oder Bildschirmüberwachung, keine Erfassung von Arbeitszeiten.

Jede Person kann unter **Konto → Meine Daten & Datenschutz** einsehen, was gespeichert ist, und alle eigenen Daten als Datei herunterladen (Art. 15 und 20 DSGVO).

## 3. Technische und organisatorische Maßnahmen (TOM, Kurzfassung)

- Passwörter gehasht (scrypt), Sperre nach 8 Fehlversuchen für 15 Minuten.
- Rollen- und Berechtigungsgruppen, frei einstellbar; Auszubildende sehen nur das Nötigste.
- Mandantentrennung je Hotel (Mitarbeitende sehen nur ihr Haus).
- Hochgeladene Dateien nur für angemeldete Personen abrufbar.
- Vollständige Sicherung per Knopfdruck (Einstellungen → Backup); Wiederherstellung möglich.
- Änderungsprotokoll (Audit-Log) für Administrator:innen.
- **Löschfristen:** einstellbar unter *Meine Daten & Datenschutz* (Prüfungsantworten und Protokoll nach X Monaten).

## 4. Betriebsrat (ArbVG)

Systeme, die Leistung oder Verhalten von Mitarbeitenden kontrollieren **können**, brauchen in Österreich in der Regel die **Zustimmung des Betriebsrats** (§ 96 Abs. 1 Z 3 ArbVG – Kontrollmaßnahmen, die die Menschenwürde berühren) bzw. eine Betriebsvereinbarung über Personaldatensysteme (§ 96a ArbVG). In Betrieben ohne Betriebsrat ist nach § 10 AVRAG die Zustimmung der einzelnen Mitarbeitenden nötig.

HotelHub bietet dafür den **Betriebsrats-Modus** (*Meine Daten & Datenschutz → Einstellungen*):

| Ohne Betriebsrats-Modus | Mit Betriebsrats-Modus |
|---|---|
| Führungskräfte sehen Prüfungsergebnisse und Anzahl Versuche je Person | Führungskräfte sehen nur **ob und wann** eine Schulung abgeschlossen wurde |
| Prüfungsbericht (CSV) mit allen Versuchen und Punkten | Nur bestandene Schulungen mit Datum |
| Team-Durchschnitte immer sichtbar | Durchschnitte nur ab einer **Mindestgruppengröße** (Standard 5) |
| Übungsbildschirm-Ergebnisse je Person sichtbar | Nur für die Person selbst |

Was immer sichtbar bleibt: **Abschlussdatum von Pflichtschulungen** – das ist der gesetzlich verlangte Nachweis (Hygiene, Allergene, ASchG-Unterweisung).

Vorlagen: [`Betriebsvereinbarung-Vorlage.md`](Betriebsvereinbarung-Vorlage.md), [`AVV-Vorlage.md`](AVV-Vorlage.md).

---

## English summary

- **EU hosting:** Render, Frankfurt region (see `render.yaml`), or on-premises via Docker. TLS only. Sub-processor: Render Services, Inc. (cloud only).
- **Data:** staff master data, training records, checklists/handovers, change log. No location tracking, no keystroke/screen monitoring, no working-time tracking.
- **Rights:** every user can see what is stored and download all their data (GDPR Art. 15/20).
- **Works council:** Austrian law (ArbVG §96/§96a) usually requires works-council approval for systems that can monitor staff. The **works-council mode** hides individual scores and attempts from managers, limits team statistics to a minimum group size, and keeps only completion dates (the legally required proof). Retention periods can be set.
- **Templates:** data processing agreement (AVV) and works agreement – have them reviewed by a lawyer.
