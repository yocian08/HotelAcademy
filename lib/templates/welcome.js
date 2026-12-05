// "Who we are" welcome module: a short course (values, history, our promise to guests,
// your first days) and a wiki page. New starters can do it before day 1.
// The history part is a template: managers replace the [square brackets] with their own story.
const T = (de, en) => ({ de, en });
const lesson = (de, en, bodyDe, bodyEn) => ({ title: T(de, en), body: T(bodyDe, bodyEn) });
const q = (de, en, optsDe, optsEn, answer, explainDe = '', explainEn = '') => ({ text: T(de, en), type: answer.length > 1 ? 'multi' : 'single', options: optsDe.map((o, i) => T(o, optsEn[i])), answer, explain: T(explainDe, explainEn) });
const tf = (de, en, isTrue, explainDe = '', explainEn = '') => ({ text: T(de, en), type: 'truefalse', options: [T('Richtig', 'True'), T('Falsch', 'False')], answer: [isTrue ? 0 : 1], explain: T(explainDe, explainEn) });

const COURSE_TITLE = T('Wer wir sind – Willkommen im Team', 'Who we are – welcome to the team');
const WIKI_TITLE = T('Wer wir sind: Werte, Geschichte, Versprechen', 'Who we are: values, history, promise');

function course() {
  return {
    key: 'welcome-who', published: true, mandatory: true, departments: [], welcome: true,
    title: COURSE_TITLE,
    description: T('Unsere Werte, unsere Geschichte, unser Versprechen an die Gäste und was dich in den ersten Tagen erwartet. 3 kurze Lektionen und 5 Fragen – gut zum Durchlesen schon vor dem ersten Arbeitstag.',
      'Our values, our story, our promise to guests and what to expect in your first days. 3 short lessons and 5 questions – good to read even before your first working day.'),
    lessons: [
      lesson('1. Wer wir sind', '1. Who we are',
`# Wer wir sind
⏱ ca. 4 Minuten

> 🎬 **Video:** Unsere Direktion begrüßt dich persönlich – du findest es auf der Seite **Meine erste Woche**.

## Unsere Geschichte
[Hier steht eure Geschichte in drei, vier Sätzen: Wann und von wem wurde das Haus/die Gruppe gegründet? Was war die Idee? Wo stehen wir heute – wie viele Häuser, Zimmer, Mitarbeitende?]

## Unsere Werte
- **Herzlich** – Wir begrüßen jeden Gast und jede Kollegin so, wie wir selbst begrüßt werden möchten.
- **Miteinander** – Wir helfen über Abteilungsgrenzen hinweg. „Das ist nicht mein Bereich" gibt es bei uns nicht.
- **Verlässlich** – Was wir zusagen, halten wir. Wenn etwas nicht klappt, sagen wir es ehrlich und früh.
- **Neugierig** – Fragen ist erwünscht. Niemand erwartet, dass du am ersten Tag alles weißt.

## Wofür wir stehen
Wir sind ein Haus für alle: Familien, Schulklassen, Sportgruppen, Seminar- und Urlaubsgäste. Bei uns arbeiten Menschen aus vielen Ländern und mit ganz unterschiedlichen Wegen – das ist unsere Stärke.`,
`# Who we are
⏱ about 4 minutes

> 🎬 **Video:** Our general manager welcomes you personally – you'll find it on the **My first week** page.

## Our story
[Write your story here in three or four sentences: when and by whom was the hotel/group founded? What was the idea? Where are we today – how many hotels, rooms, staff?]

## Our values
- **Warm** – We greet every guest and every colleague the way we'd like to be greeted ourselves.
- **Together** – We help across departments. "That's not my job" doesn't exist here.
- **Reliable** – We keep what we promise. If something goes wrong, we say so honestly and early.
- **Curious** – Asking questions is welcome. Nobody expects you to know everything on day one.

## What we stand for
We are a hotel for everyone: families, school classes, sports teams, seminar and holiday guests. Our team comes from many countries and very different backgrounds – that's our strength.`),
      lesson('2. Unser Versprechen an die Gäste', '2. Our promise to guests',
`# Unser Versprechen an die Gäste
⏱ ca. 3 Minuten

Egal, in welcher Abteilung du arbeitest – für den Gast bist **du** das Hotel.

## Die 5 Grundregeln
1. **Sehen und grüßen** – Blickkontakt, Lächeln, Gruß innerhalb von 10 Sekunden. Auch auf dem Gang, auch wenn du gerade etwas trägst.
2. **Beim Namen nennen** – Wenn du den Namen kennst, verwende ihn.
3. **Begleiten statt zeigen** – Fragt ein Gast nach dem Weg, geh ein Stück mit.
4. **Kümmern bis zum Schluss** – Ein Gästewunsch gehört dir, bis er erledigt ist oder du ihn sicher übergeben hast.
5. **Nie „weiß ich nicht"** – sondern: „Ich finde es für Sie heraus."

## Wenn etwas schiefgeht
**Zuhören – Entschuldigen – Lösen – Nachfassen.** Hol dir Hilfe von deiner Schichtleitung, wenn du nicht weiterweißt. Ein gut gelöstes Problem macht aus einem verärgerten Gast oft einen Stammgast.`,
`# Our promise to guests
⏱ about 3 minutes

Whatever department you work in – to the guest, **you** are the hotel.

## The 5 basics
1. **See and greet** – eye contact, a smile, a greeting within 10 seconds. In the corridor too, even when you're carrying something.
2. **Use their name** – if you know the guest's name, use it.
3. **Walk, don't point** – if a guest asks the way, walk with them for a bit.
4. **Own it to the end** – a guest request is yours until it's done or safely handed over.
5. **Never "I don't know"** – say: "I'll find out for you."

## When something goes wrong
**Listen – Apologise – Solve – Follow up.** Ask your shift leader for help if you're stuck. A problem solved well often turns an annoyed guest into a regular.`),
      lesson('3. Deine ersten Tage', '3. Your first days',
`# Deine ersten Tage
⏱ ca. 3 Minuten

## Wer dir hilft
- Deine **Ansprechperson** (Pat:in) begleitet dich in der ersten Woche. Name, Foto und Telefonnummer findest du auf **Meine erste Woche**.
- Deine **Abteilungsleitung** plant mit dir die Einarbeitung und führt am Ende der Woche ein kurzes Gespräch.

## Was jeden Tag passiert
- Öffne zu Schichtbeginn **Heute**: Updates der Leitung, die Team-Checkliste und Nachrichten anderer Teams.
- In **Meine erste Woche** siehst du nur die Schritte für heute – nicht alles auf einmal.

## Sicherheit ab Tag 1
- Lass dir am ersten Tag **Fluchtwege und Sammelplatz** zeigen.
- Bei einem Unfall, Brand oder medizinischen Notfall: Hilfe holen, Schichtleitung informieren. Die wichtigsten Nummern stehen auf **Meine erste Woche**.

## Fragen? Immer!
Es gibt keine dummen Fragen. Lieber dreimal fragen als einmal raten – besonders bei Geld, Schlüsseln, Allergien und Sicherheit.`,
`# Your first days
⏱ about 3 minutes

## Who helps you
- Your **contact person** (buddy) is with you during your first week. You'll find their name, photo and phone number on **My first week**.
- Your **head of department** plans your onboarding with you and has a short talk with you at the end of the week.

## What happens every day
- At the start of each shift, open **Today**: updates from management, the team checklist and messages from other teams.
- **My first week** shows only today's steps – not everything at once.

## Safety from day 1
- On your first day, ask to be shown the **escape routes and assembly point**.
- In an accident, fire or medical emergency: get help, tell your shift leader. The key numbers are on **My first week**.

## Questions? Always!
There are no silly questions. Better to ask three times than guess once – especially with money, keys, allergies and safety.`),
    ],
    exam: { passMark: 80, questions: [
      q('Ein Gast fragt dich auf dem Gang nach dem Weg zum Restaurant. Was machst du?', 'A guest in the corridor asks you the way to the restaurant. What do you do?',
        ['Mit dem Finger die Richtung zeigen', 'Ein Stück mitgehen und den Weg zeigen', 'Auf die Rezeption verweisen'], ['Point in the direction', 'Walk with them for a bit and show the way', 'Send them to the front desk'], [1],
        'Begleiten statt zeigen.', 'Walk, don’t point.'),
      q('Was sagst du, wenn du eine Antwort nicht weißt?', 'What do you say when you don’t know the answer?',
        ['„Weiß ich nicht."', '„Das ist nicht meine Abteilung."', '„Ich finde es für Sie heraus."'], ['"I don’t know."', '"That’s not my department."', '"I’ll find out for you."'], [2]),
      q('Was ist die richtige Reihenfolge bei einer Beschwerde?', 'What is the right order when a guest complains?',
        ['Erklären – Rechtfertigen – Weitergeben', 'Zuhören – Entschuldigen – Lösen – Nachfassen', 'Lösen – Zuhören – Vergessen'], ['Explain – Justify – Pass on', 'Listen – Apologise – Solve – Follow up', 'Solve – Listen – Forget'], [1]),
      tf('Am ersten Tag lässt du dir Fluchtwege und Sammelplatz zeigen.', 'On your first day you ask to be shown the escape routes and assembly point.', true),
      q('Wo findest du zu Schichtbeginn Updates der Leitung und die Team-Checkliste?', 'Where do you find management updates and the team checklist at the start of a shift?',
        ['Auf der Seite „Heute"', 'Am schwarzen Brett im Keller', 'Nur per WhatsApp'], ['On the "Today" page', 'On the notice board in the basement', 'Only on WhatsApp'], [0]),
    ] },
  };
}

function wiki() {
  return [{
    key: 'who-we-are', order: 0, category: 'Erste Schritte', requireRead: false, title: WIKI_TITLE,
    body: T(
`# Wer wir sind

**Für die Leitung:** Ersetze die Texte in [eckigen Klammern] durch eure eigene Geschichte. Das Begrüßungsvideo der Direktion stellst du unter **Einstellungen → Erster Arbeitstag** ein.

## Unsere Geschichte in Zahlen
| | |
|---|---|
| Gegründet | [Jahr, von wem] |
| Häuser | [Anzahl, Länder] |
| Mitarbeitende | [Anzahl, Nationalitäten] |
| Gäste pro Jahr | [Zahl] |

## Unsere Werte
**Herzlich · Miteinander · Verlässlich · Neugierig** – mehr dazu im Kurs „Wer wir sind – Willkommen im Team".

## Unser Versprechen an die Gäste
Sehen und grüßen · Beim Namen nennen · Begleiten statt zeigen · Kümmern bis zum Schluss · Nie „weiß ich nicht".`,
`# Who we are

**For managers:** replace the text in [square brackets] with your own story. Set the general manager's welcome video under **Settings → First day**.

## Our story in numbers
| | |
|---|---|
| Founded | [year, by whom] |
| Hotels | [number, countries] |
| Staff | [number, nationalities] |
| Guests per year | [number] |

## Our values
**Warm · Together · Reliable · Curious** – more in the course "Who we are – welcome to the team".

## Our promise to guests
See and greet · Use their name · Walk, don't point · Own it to the end · Never "I don't know".`),
  }];
}

module.exports = { course, wiki, COURSE_TITLE, WIKI_TITLE };
