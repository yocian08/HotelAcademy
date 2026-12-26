<img src="public/img/shiftora-logo.svg" alt="Shiftora" width="260">

# Shiftora

Onboarding, wiki, training, shift checklists, reports and team chat for hotels and other shift-based companies, in one simple web app.

## Branding: one platform, many companies

Each installation serves one company. Its brand is set in **Settings → Your hotel**:

- **Company or hotel name**, **tagline** and **logo** (upload a PNG, or type 1–2 letters / an emoji).
- **Brand colour**: buttons, the menu highlight, the page tint and the phone app colour all follow it. Text on the colour switches between dark and white automatically.
- **Platform name** (optional, for white label): replaces the product name in the browser tab, emails and PDFs.

Before a company sets its own brand, the neutral default is used: the name **Shiftora** and a teal colour. To sell the platform under another name, set `PRODUCT_NAME` (and optionally `BRAND_ACCENT`, e.g. `#0f766e`) in the hosting environment.

Templates can bring their own brand. The **JUFA Hotels** template sets the JUFA logo, JUFA yellow and German defaults, so JUFA is simply one configured company. The public demo shows the content of the template the company started with; this can be changed under **Settings → Website & demo → Demo content**.

Run the tests with `npm test`.

## Start it

1. Install **Node.js 20 or newer** from https://nodejs.org (LTS version).
2. **Windows:** double-click `start-windows.bat`.
   **Mac/Linux:** open a terminal in this folder and run `npm install`, then `npm start`.
3. Open http://localhost:3000. The first screen asks for your hotel name and creates your admin account.
   Leave **"Add example content"** ticked to get sample wiki pages, a course with an exam, checklists, onboarding plans and a welcome tour that you can edit.

To let staff use it on other devices (reception PC, tablets, phones), run it on a computer on the hotel network and open `http://<that-computer's-IP>:3000`. You can also put it on any host that runs Node (Render, Railway, a VPS). If it is reachable from the internet, serve it over HTTPS.

## German / English

- Everyone can switch language with the **DE / EN** button at the bottom left of the menu (it's remembered per person). The default for new staff is set in **Settings → Default language**.
- All content (wiki pages, courses, exams, checklists, onboarding plans, tours) is stored in **both languages**. When you edit something, you are editing the version for the language you are currently using. Empty fields show the other language as a guide. To translate, switch to the other language and edit again.
- Interface texts are translated in `public/i18n-de.js` (English on the left, German on the right).
- PDFs (signed checklists and blank paper copies) are created in the language of the person who signs or prints them.

## JUFA Hotels template

On first setup choose **Start with: JUFA Hotels** (the default is the general example hotel) (or later: **Settings → Templates → Load template**). It contains everything from the Shiji / Daylight training documents, in German and English:

- **18 wiki pages:** Shiji overview, check-in/out, rooms and queue, profiles, reservations, Meetings & Events, school bookings in Daylight, posting free places, end of day, deposits (TSE / GlobalTrust), the cashier and lost postings, small procedures (baby cot, VIP, VCC, invoices), the 12 step-by-step guides, outages and escalation, and housekeeping logic. Two pages are visible to trainers only: the exam answer key (parts B–D) and a list of house-specific details to fill in.
- **3 courses with exams:** *Shiji front desk – basic training* (modules 1–12, the original 20-question exam, pass mark 85 %), *School groups & free places*, and *End of day, cashier & payments*.
- **6 checklists:** morning shift (front desk Salzburg), end of day, free place check, school group check, the full **training checklist for modules 1–13** (trainer sign-off), and the **practical exam P1–P11**.
- **Onboarding plans** for front office (3 weeks) and reservations, and a German/English welcome tour.

Loading a template replaces the wiki, courses, checklists, plans and tours. Staff, threads and the shift history are kept. Look for **[Ergänzen] / [Add]** and **[Prüfen] / [Check]** in the wiki and fill in your hotel's details (rate codes, support numbers and so on).

### Wiki search
The wiki search box searches the **full text** of every wiki page, every training lesson and every checklist, in German and English. A result shows up if **any** of your words appears; results that contain more of your words come first. Umlauts and capitals don't matter ("gaste" finds "Gäste"). Each result shows the **matching passages themselves**: the sentence, list item or table row with your words highlighted, under its section heading, so you often get the answer without opening the page. Click a passage and the page opens right at that spot.

### Shiji main menu and 25 practice questions (also in the template)
- **Wiki *Shiji-Hauptmenü*** (required reading) with the screenshot of the main menu (`public/img/shiji-hauptmenu.png`). It covers the top bar, every menu area, and a table of English and German menu names. It is also a lesson in the course *Shiji Grundlagen*, with 5 exam questions.
- **25 questions and answers** from the Shiji/Daylight handbook and SOPs. They appear as 25 threads in **Threads → Shiji-FAQ** (question plus answer, so staff can ask follow-ups), as the wiki page *Shiji-FAQ*, and as a lesson in the course *Shiji Grundlagen*.

### From the "JUFA Shiji Training" page (also in the template)
- **Course *Shiji Grundlagen – 6 Module*** (mandatory for front office, night audit and reservations): 6 short modules and a 30-question final test, pass mark 80 %. After submitting, every question shows **why** the answer is right or wrong. Explanations can be added to any exam question.
- **Wiki *Shiji von A bis Z*:** 39 short topics in German and English (including the age rules 0–3.99 / 4–14.99 / 15+, the *Infant* field and the CHD status).
- **Wiki *Nachtdienst: Ablauf, Hausregeln & Eskalation*** and checklist **Nachtdienst & Nachtaudit** (9 sections from 22:30 to 07:00): rounds at 02:00 and 05:00, end of day not before 04:35, handover from 06:45 and the escalation rules.
- **Free place calculator** in the wiki page *Freiplatz aufbuchen* and in the free place checklist. To add it to any other page, put `<div data-widget="freiplatz"></div>` in the page text.
- **Practice screen** (menu *Übungsbildschirm*): a simplified Shiji reception dashboard with made-up guests and 4 tasks (check-in, room not ready, room change with *Do not move*, check-out). Completed tasks show on *Mein Fortschritt*.
- **Live Shiji:** a link to the Shiji test system, shown in a frame when Shiji allows it. Set or remove the address under **Settings → Shiji test system**.

### JUFA Academy master manual (also in the template)
- **9 more wiki pages:** fundamentals and the 15 rules, Shiji Daylight ways of working, front office SOPs FO-001–010, night audit NA-001–008, housekeeping HK-001–007, FOM/management with KPIs, Austrian law (Meldegesetz, Ortstaxe, GDPR, PCI), the onboarding programme with the 12 modules, and the 10 training scenarios. The configuration register (appendix A/B) is visible to trainers only.
- **Course *JUFA Academy – hotel operations & SOPs*:** 12 modules and a 30-question bank. Each attempt draws **15 random questions** (pass mark 85 %). In any course editor you can set *Questions per attempt*; 0 means all questions.
- **12 checklists:** daily task lists for reception, night audit (with security walk), housekeeping, FOM and hotel management; the shift handover (FO-004); *practical assessment 1–10* and *qualification record* (trainer sign-off); and forms for incident, maintenance, group preparation and training acknowledgement. Every one of them can be signed and saved as a PDF.
- **Onboarding plans** for night audit and housekeeping (new department *Nachtaudit*).

## Permission groups

Every person belongs to **one permission group**. You edit the groups under **Manage → Permission groups** (admins only): tick what each group may do, rename groups, copy a group or create a new one. Changes apply as soon as you save. People change group under **People → Edit**.

| Default group | What it may do |
|---|---|
| **Manager / Admin** | Everything. This group always keeps every permission so nobody can lock themselves out, and it cannot be deleted. |
| **Trainer** | Everything Rezeption can do, plus: see staff progress, create and approve daily tasks, sign off competencies, see the dashboard and reports, upload files, and see trainer-only wiki pages |
| **Rezeption** (normal) | Only what daily front office work needs: read the wiki, training and exams, practice screen, own progress and daily tasks, fill in and sign checklists, shift history, read and post in threads, Live Shiji |
| **Trainee** | As little as possible: wiki, training and exams, practice screen, own progress and daily tasks, and checklists (for the training sign-offs). No shift history, no threads, no Live Shiji. Trainees only see their own signed records. |

The 23 permissions are grouped into Learning, Daily operations, Training others and Management. Each one is checked on the server too, not just hidden in the menu. A group with people in it can't be deleted; move the people first. Older accounts were moved automatically: admin, hotel manager and Front Office Manager → Manager / Admin; trainer → Trainer; staff → Rezeption.

## 100 hotel SOPs (in the JUFA template)

The wiki now has **100 general standard operating procedures for 4- and 5-star hotels** in German and English, plus an overview page (*SOP-Übersicht*). They describe good practice for any system, for example taking a reservation by phone. Each SOP has a goal, numbered steps and tips:

Rezeption (16) · Reservierung & Telefon (10) · Gästeumgang (12: complaints, angry or drunk guests, guests with disabilities, families, other cultures, allergies, data protection …) · Concierge & Gästeservice (6) · Housekeeping (12) · Restaurant, Frühstück & Bar (14) · Küche & Hygiene (6) · Technik (6) · Sicherheit & Notfälle (8) · Spa & Freizeit (3) · Veranstaltungen & Gruppen (4) · Führung & Qualität (3).

Use the wiki search to find them, e.g. "telefon", "beschwerde", "allergie" or "feueralarm".

## Receptionist training plan (in the JUFA template)
A full-time, 6-week plan for a receptionist in a 4-star hotel (German + English):
- **Wiki "Ausbildungsplan Rezeption – Vollzeit"**: the role, what a receptionist must know and be able to do, and a week-by-week plan with goals, topics, the Shiji tasks to practise and the evidence for each week, plus the assessment and approval steps.
- **Wiki "Systemaufgaben Rezeption (Shiji)"**: everything that has to be done in the system, sorted by situation (start of shift, reservations, check-in, in-house, departure and cash, groups, end of shift and night, data protection).
- **Checklist "Systemaufgaben Rezeption – Abzeichnung"** (trainer checklist): the same tasks, signed off one by one.
- **Course "Datenschutz an der Rezeption (DSGVO)"**: mandatory for everyone, repeated every 12 months. It has 3 lessons and a 12-question quiz with explanations; the pass mark is 80 %.
- **Onboarding plan "Rezeption – Vollzeit (6 Wochen)"**: assigned automatically to new front office staff. The older 3-week plan is still available to assign by hand.

## Training lessons with wiki content, diagrams and photos (JUFA template)
Every training lesson now contains the full text of the wiki pages it used to point to, so trainees can learn everything inside the course. For example, the annual safety lesson includes Austria (registration, tourist tax, GDPR, PCI, health & safety), night audit NA-006 and NA-007, and the fire procedure.
- **Diagrams:** 11 process diagrams in German and English (`public/img/diagrams`). To regenerate them, run `node tools/make-diagrams.js`.
- **Photos and screenshots:** put a file named as listed in `FOTOS-BENOETIGT.md` into `public/img/photos` and load the template again. It then appears in every lesson that uses it, and missing photos are simply left out. The trainer-only wiki page "Fotos für die Schulung" shows which photos are present and which are still missing.
- The mapping of lessons to wiki pages, diagrams and photos is in `lib/templates/jufa-lesson-extras.js`.

## Tidy structure: menu sections and wiki areas
- **Menu**: compact. **Today**, **Assistant** and **Home** are always visible (plus *My first week* for new starters). Everything else sits in fold-out groups: **My area** (My onboarding, Daily tasks, My progress), **Learn** (Wiki, Training, Quick lessons, Videos, Practice screen, Live Shiji) and **Shift** (Daily information, Contact book, Guest feedback, Events, Checklists, Handover, Shift history, Threads). Managers also get **Insights**, **Team** and **Setup** under *Manage*. Only one group is open at a time, and the group of the page you are on opens by itself. People only see the items their group may use.
- **Wiki areas:** the wiki start page shows open required reading, one tile per area with its categories, and recently updated pages. The sidebar groups categories under collapsible areas. Set the areas up in **Settings → Wiki areas**; categories without an area appear under "More", and empty areas are hidden from staff. The JUFA template comes with 5 areas: getting started, Shiji/Daylight guides, SOPs by department, Academy/law/management, and trainers.

## VCC (Expedia & Booking.com via EVO Payments)
The wiki page "VCC abbuchen" (category Abrechnung & Kasse, required reading for front office, night audit and reservations) explains how to tell a VCC from a guest-pays booking, the checks to do first, where to find the card in Partner Central or the extranet, the steps in EVO (spg.evopayments.eu), how to post it in Shiji, what to do when a charge is declined, no-shows, and PCI rules. It comes with a diagram and a forum thread, and it is part of the payment lessons.

## Assigning onboarding plans
A person gets a plan in one of three ways. The first that applies wins:
1. **Ticked inside the plan:** Onboarding plans → open a plan → *Who gets this plan*. This works for anyone, including yourself.
2. **Picked under People:** edit the person → *Onboarding plan*.
3. **Automatically by department:** the first plan whose department matches the person's department.

The plan cards show whether a plan is automatic or assigned by hand, and how many people have it. **Loading a template again keeps** plan assignments, read confirmations, ticked tasks, course progress, exam results, competency records and the departments you chose for plans (they are matched by title).

## Cloud hosting, backup and security
See **[CLOUD-SETUP.md](CLOUD-SETUP.md)** for step-by-step instructions: GitHub, Render or Hetzner, and moving your data.
- **Full backup / restore:** Settings → Backup & templates. The backup holds everything, including staff, results, shift history, signatures and PDFs. On a new installation, the setup screen can restore a backup.
- **Setup key:** a new installation can only be set up (or a backup restored on it) with the setup key. Set your own with the `SETUP_TOKEN` environment variable; without one, the app makes a key on first start, prints it in the server log and saves it as `setup-key.txt` in the data folder.
- **The full backup has the mail password** (so a restore works completely) but no sign-ins. Keep the file safe. *Export content* never has the mail password; *Import content* keeps the one already saved.
- **Hosting settings:** `PORT`, `DATA_DIR` (persistent disk), `TRUST_PROXY=1` behind a proxy (HTTPS detection, secure cookies, HSTS). The health check is at `/healthz`.
- **Login protection:** after 8 wrong passwords for one username from one address, that login is blocked for 15 minutes; after 100 wrong sign-ins from one address (any names), that address waits 15 minutes. After 10 wrong two-step codes the person waits 15 minutes, even with a new sign-in.
- **Browser protection:** pages only run the app's own scripts (Content-Security-Policy), text in pages is cleaned of links and code that could run, changes are only accepted from the app's own pages (other websites are blocked), and file links carry a separate file key that opens files only, never the sign-in itself.
- **Several hotels:** managers only see and change people, records, threads, checklists and the audit log of their own hotel; posting to all hotels and moderating shared threads is for head office. Nobody can give a group or change a person with more rights than they have.
- Files: `Dockerfile`, `render.yaml`, `deploy/` (docker-compose + Caddy + backup script for your own server).

### Running it for real (many staff, every day)
- **No lost work:** changes are saved to disk within 1 second, in the background, written to a temporary file first and then swapped in, so `db.json` is never half-written. When the host stops or restarts the app (update, restart, crash), everything still waiting is saved first.
- **Automatic daily backup:** once a day the app keeps a compressed copy in `data/backups/auto-YYYY-MM-DD.json.gz` (the last 14 days; change with `BACKUP_DAYS`). This is on top of the full backup in Settings, which also has the PDFs and uploads. Still copy the whole `data/` folder somewhere else regularly (`deploy/backup.sh`).
- **If `db.json` is damaged** (disk problem, someone edited it by hand): the app keeps the damaged file as `db.broken-….json`, starts from the newest automatic backup and says so in the log. Without a readable backup it does **not** start, so the data is never overwritten by an empty app; copy a backup into the data folder and start again.
- **Health check:** `/healthz` answers `ok`, or 503 when saving to disk keeps failing (disk full, no permission), so the host can alert you.
- **Speed:** tested with 600 staff in 3 hotels and years of records (≈ 20 MB of data) with 60 people clicking nonstop at the same time: about 730 requests per second, most pages answer in under 0.1 s and 95 % in under 0.3 s, including the statistics. Pages and scripts are sent compressed (about a third of the size on phones).
- **Settings:** `SAVE_MS` (how often changes are written, default 1000 ms), `BACKUP_DAYS` (default 14). Sign-ins that have expired are removed automatically.

## Manager portal (JUFA Academy part 13)

**Roles** (People → Edit):

| Role | Can do |
|---|---|
| Employee | Learn, take exams, complete daily task lists and checklists, see their own progress |
| Trainer | Also create daily task lists, give feedback, approve task lists, sign off competencies, see the dashboard and reports |
| Front Office Manager | Also edit all training content, manage people, competencies, onboarding plans and tours |
| Hotel manager | Also **approve final qualifications** and see the **audit log** |
| Admin | Everything, including settings |

Nobody can sign off their own competencies or approve their own task list or qualification.

- **Competencies** (matrix): one row per employee, one column per skill. Click a cell to set *Not started → In training → Practised under supervision → Assessment pending → Approved* (or *Retraining required*), with a note. Every change is kept with name, date and time. A competency can expire after a number of months, which is useful for yearly fire safety and data protection. A completed online lesson never counts as practical approval.
- **Qualification:** when all required competencies and mandatory courses are done, the person appears under *Awaiting manager approval*. The hotel manager approves it on the person's progress page.
- **Daily tasks:** the trainer plans the day (employee, date, shift, objective, tasks). The trainee ticks off tasks, writes a reflection and submits it. The trainer comments and approves.
- **My progress / person report:** qualification, competencies, courses with scores and expiry dates, daily tasks, signed practical records and read confirmations, ready to print.
- **Training dashboard:** employees, active trainees, completed and outstanding modules, exam and practical results, **expiring training**, people **awaiting approval**, and completion by department.
- **Mandatory and expiring courses:** in the course editor, tick *Mandatory* and set *Valid for … months*. The JUFA template includes a yearly safety and data-protection briefing (expires after 12 months).
- **Reports** (CSV, opens in Excel): individual, department, exam results, practical records, outstanding training, qualification history, SOP acknowledgements and daily tasks.
- **Audit log:** who changed what and when (never the content), including failed sign-ins.
- **Uploads:** the **📎 Upload** button in every editor adds photos, screenshots, videos (mp4/webm/mov) or PDFs. Files are stored in `data/uploads/` and are only shown to signed-in staff.

## New starters: invite link, first day and "My first week"

- **Invite link:** under People → *Add person*, pick **Invite link** (the default) instead of a temporary password. You get a link to copy, share (WhatsApp, the phone's share menu, email) or show as a QR code. The new hire opens it on their phone, chooses their own password (at least 8 characters) and lands on *My first week*. A link works once and for 14 days; creating a new link makes the old one stop working. People without a password yet are marked in the list.
- **First day & invites** (menu *Manage → Team*): hotel defaults for the first day (time, where to report, who meets them, what to bring, what to wear, notes, the general manager's welcome video), **important numbers** and **where is what** with a photo per place. With several hotels, each hotel has its own set. The page also lists everyone starting soon with their access status and a preview of what they see.
- **Per person** (People → *First day*): time, place, a **contact person (buddy)** with phone number and photo, and a personal note.
- **My first week** (new starters see it at the top of the menu and land on it after signing in, until the end of week 2):
  - before day 1: "Your first day is in N days", all first-day info, uniform and shoe size (the manager sees them), and the optional "before day 1" steps;
  - from day 1: "Day 3 of 40" with the days of the current week as a small strip, only today's steps, at most three left over from earlier days, the contact person with a call button, the welcome module, important numbers and where is what.
- **My onboarding** looks like a small onboarding manual:
  - a **cover** in the house colours (dark panel, yellow and white triangles) with a greeting, the plan, where you are ("Week 1 of 6 · day 4"), a progress bar and a count per kind of step. Add a photo under *Settings → Page photos → My onboarding* and it appears on the cover;
  - **Your handbook**: a numbered list like a table of contents – your first day, the "Who we are" module, important numbers, where is what, your contact person, the assistant (only what exists);
  - tabs **Current** (next step as a big card, then this week day by day), **Overdue** (with a red counter), **Completed** and **Whole plan** (week by week). The last tab is remembered;
  - every step is a **card** with a cover (the course photo or a picture from the wiki page, otherwise artwork in the house colours), an icon, the day and date, reading time / number of lessons / checklist points, a short preview and *Start*. Tasks have a *Mark as done* button. On phones the cards are compact (picture strip on the left);
  - finishing a day or the whole plan shows a short confetti burst and a message (no animation when the phone is set to reduce motion).
- **My first week** shows today's steps as the same cards.
- Only **task** steps of your own plan can be ticked by hand. The server refuses other steps.
- **"Who we are" welcome module:** a short course (values, story, promise to guests, first days, 5 questions) and a wiki page. Replace the text in [square brackets] with your own story. It is placed as a **"before day 1"** step in every onboarding plan, together with the data protection course. New JUFA installations have it already; other hotels add it with one click on *First day & invites*.
- Onboarding plans accept **day 0 = before day 1** (shown as "optional").

## Learning flow: one lesson after the other

- **Training** starts with a **"Continue learning"** card: the course you are in the middle of (or your next one), its progress and one button.
- Every course has a **start page**: a welcome ("Hello and welcome, Sara!"), what it is about, number of lessons, time needed, the pass mark and a big *Start course / Continue course / Take the exam* button. Below it, **Contents** lists every lesson with a picture, its number, the time it takes and a short preview. Done lessons are ticked, the next one is highlighted.
- **Lessons** show a progress strip ("Lesson 2 of 6"), a picture header and the text. At the bottom a floating bar has *Back* and **Done – continue**: the lesson is ticked, a short message cheers you on and the next lesson opens by itself. After the last lesson it goes to the final exam.
- **After passing** there is confetti and a button to what comes next: the next open step of your onboarding plan, otherwise the next course you still need.
- Reading times come from the lesson ("⏱ ca. 3 Minuten") or are estimated from its length. The server only accepts lessons that really belong to the course.

## Wiki as a knowledge base

- The wiki opens with **"How can we help?"**: a big search box (it always searches the whole wiki) and quick buttons for the most used categories.
- Below it: your **required reading** with a progress bar and *Read next*, the **topic areas** as picture cards (description, categories, number of pages), **most read** and **recently updated** pages. Pick an area to see its categories with five pages each; a category shows "x of y read".
- Every page reads like a **guide**: a header with category, reading time and last update, an **"On this page"** contents list built from the headings (on the side on a computer, fold-out on a phone, the section you are reading is highlighted), numbered steps as yellow circles, tips (quotes) as 💡 boxes, and other pages of the same category.
- At the bottom a floating bar has *Back* and **Read – continue**: the page is marked as read and the next page of the category opens (for required reading: the next unread required page).
- **"Was this page helpful?"** Everyone can answer yes or no once per page (and change it later). On *no* they can say what was missing. Editors see the totals and the comments on the page, without names. Your answers are part of *My data → Export*.

## Starter kit for complete beginners

A menu group **Starter kit** (*Starthilfe*) with help for people who have never worked in a hotel.

### Hotel ABC (word list)
- About 70 words new staff hear in their first weeks, in German and English: front desk, reservations and rates, rooms and housekeeping, billing and cash, Shiji/Daylight, law and safety, food and board, key figures. Each word has a plain explanation, an example from daily work and its other names (e.g. *OOO*, *Out of order*).
- Search (also finds abbreviations), A–Z bar, topics, and **My words**: tap ☆ to keep the words you are learning.
- **Tap to explain:** in wiki pages and lessons, up to 8 jargon words per page get a dotted underline. Tap one to see what it means without leaving the page. Everyday words (arrival, group …) are not underlined; editors choose this per word.
- The wiki search shows a matching word-list entry above the results.
- Editors (content.edit) add, change and delete words. *Add starter words* puts back starter words that were deleted, without touching edited ones. Kept words are part of *My data → Export*.

### What do I say? (phrase cards)
- 18 situations that worry beginners, in 5 topics: welcome and check-in, telephone, when it gets difficult (complaint, overbooking, room not ready, not knowing the answer, saying no, a guest feeling unwell), money and bills, selling and goodbye.
- Each card shows when it happens, what to say **in German and English side by side**, what *not* to say, and a tip. Placeholders like [time] are for your hotel's details. 🔊 reads a sentence aloud with the browser's own voice (free, works offline on most phones).
- **Practise now:** 8 cards in a row. You see the situation, think or say your answer out loud, then show the wording and choose *I can say this* or *Practise again later*. Cards you can't say yet come first. Progress shows as "x of 18 practised".
- Editors add, change and delete situations; *Add starter cards* puts back deleted ones.

### Situation training (choose-your-path stories)
- 5 starter stories from the front desk: room not ready, noise complaint at night, a caller asking about a guest, card declined at check-out, a guest wanting a discount. Each has an easy/medium/hard level and takes 2–4 minutes.
- Each step shows what happens. You choose what to do and see at once whether it was **very good**, **okay** or **better not**, and why. A weak choice can lead to a harder follow-up (the guest gets louder, hangs up …).
- At the end: a score with 1–3 stars, every decision with the better answer, and a link to the matching SOP. Try as often as you like; your best try counts.
- The server works out the score from the path you took, so it cannot be faked.
- Trainers (people.view) see per story who has tried it, each person's best score (lowest first) and which answers people pick at each step, to see what to coach.
- Editors write their own stories: steps, 2–5 choices each, rated and with feedback, and each choice leads to another step or ends the story. Stories that loop, have no best answer or point to a missing step are refused.

### Guided Shiji practice
- **Practice screen, now step by step:** with "Guide me step by step" on, each task shows its steps. They tick themselves as you go. "Show me where" points at the button you need. A mistake is explained right away.
- Each finished task shows stars: 3 with no mistakes and no hints, 2 with up to two, otherwise 1. Next goal: switch the guidance off and do it alone. Cards show your best stars and "Can do it alone".
- **Exercises for the real Shiji test system:** 6 starter exercises (find a reservation, walk-in, note/trace, post a charge, room status, split a folio). One step at a time, with "what you should see", an "I'm stuck" hint and a link to the test system (Settings → Shiji address). At the end there is one check question. The server marks it and never sends the right answer before you answer.
- Trainers (people.view): "Team overview" shows best stars per person for every task and exercise, fewest done first.
- Editors (content.edit) adjust the exercises to the hotel's Shiji set-up: steps, hints, the check question and the right answer. Missing starter exercises can be put back.

### First shift (cheat sheet)
- One page to keep open on the first shifts: **If you are unsure** (6 golden rules) and **Guests often ask** (12 quick answers: Wi-Fi, breakfast, check-out, parking …). There is a search box across both.
- Starter text in [square brackets] marks a gap the hotel still has to fill in (Wi-Fi password, times, prices). Gaps show in yellow, and editors see how many are still open.
- Editors (info.manage / content.edit) change, add, remove and reorder entries, or go back to the starter sheet. With several hotels each hotel has its own sheet; the shared sheet is the fallback.
- New starters (first 2 weeks) see a card on **Today** with the first three rules until they tap "I have read it".

### Ask a question (buddy + trainers)
- New starters ask in their own words, either their **buddy** (the contact person set under People → First day) or the **trainers**. A quick question box sits on **Today** for the first 2 weeks, and the page is in the menu for everyone.
- Questions to a buddy are seen only by the two of them. Questions to the trainers are seen by everyone with people.view in that hotel. A colleague sees neither.
- Replies, follow-up questions and "Solved – thank you!". The bell shows new answers to the asker, questions waiting for the buddy, and open questions for the trainers.
- The buddy sees whose buddy they are. Editors can copy a good answer into the first-shift cheat sheet with one tap, so the next new starter finds it there.
- If a search on the cheat sheet finds nothing, it offers "Ask a question" with the search text filled in.

### Was it 5-star? (quality self-check)
- Right after a guest moment (check-in, phone call, complaint, check-out, guest request), staff tick honestly which house standards they met: 5–6 yes/no points per moment, each with a short "How?" tip.
- The result is 1–5 stars (all met = 5, 80 % = 4, 60 % = 3, 40 % = 2), with the tip for every standard that was missed. An optional note "What would I do differently?" is only for the person.
- Everyone sees their own last checks, an 8-week trend and "Work on this next": the standards they missed most in the last 30 days.
- **Trainers and managers** (people.view / dashboard.view) see **team trends**: average stars per week (8, 12 or 26 weeks), the standards the team misses most (good topics for the team briefing) and results by moment, per hotel and department. **Never names:** results from fewer than 3 people are hidden; with a works council agreement, fewer than its minimum group size.
- Editors (content.edit / content.central) change the moments and standards, or add back missing starter moments. Past checks keep their stars when a standard changes.
- Each person's checks are in their data export; the newest 300 per person are kept.
### Daily 2 minutes (spaced repetition)
- Three short questions a day, from what the hotel already has: the exam questions of the courses a person may see (single answer and true/false) and the Hotel ABC words ("What does … mean?" with three meanings to choose from).
- The answer is marked on the server: the right option and the explanation are only sent after answering. Each question links to its course or word.
- **Spaced repetition:** a right answer comes back after 2, 4, 8, 16, then 32 days; a wrong one comes back tomorrow, and questions that are due come first. "Learned" = right three times in a row.
- **Streak** on Today: a card with 🔥 and the number of days in a row (Vienna time). Missing a day starts it again; the best streak is kept. After the daily three, up to 9 extra questions (they do not change the streak).
- Each person's cards and streak are in their data export.

## Sign-in security: two-step sign-in and password reset

- **Two-step sign-in (2FA):** after the password, a 6-digit code from an authenticator app (Google/Microsoft Authenticator, Authy, 1Password …). Turn it on under ⋯ → *Your account*: scan the QR code, type the code, save the **10 backup codes** (copy, download or print). Each backup code works once.
- **The hotel's rule** (*Manage → Setup → Sign-in security*): everyone decides / managers and admins must / everyone must. People who must use it set it up at their next sign-in; nothing else works until they have. The page shows how many people and managers have it on.
- **Forgot password?** on the sign-in page: enter username or email and get a link by email (works once, 60 minutes). It needs email sending and the platform address (Settings → Email reminders); the link always uses that address, never the one in the request. The answer is always the same, so nobody can find out which accounts exist, and requests are rate-limited.
- **Reset link from a manager** (People → Edit → *Reset link*): for staff without email, valid 3 days, with QR code or sent by email. Safer than typing a password for someone.
- **Lost phone:** sign in with a backup code, or a manager clicks *Reset two-step sign-in* (People → Edit); the person is signed out everywhere and sets it up again.
- A reset link never gets past two-step sign-in. After a password change or 2FA change, other devices are signed out and the person gets an email. New passwords need at least 8 characters and must not contain the username. 5 wrong codes end the sign-in attempt; failed attempts are in the audit log (links are never stored there).

## Contact book

Menu *Shift → Contact book* (also a quick link on the start page): phone numbers within the company.

- **Search** by name, department, hotel or part of a number. Filters: all, my hotel, colleagues, departments & hotels, services & emergency. With several hotels there is a hotel picker; your own hotel comes first.
- One tap **calls** (the extension is dialled automatically after a short pause). Tap a row for phone, mobile, email, text message and **Save to my phone** (vCard).
- **Emergency numbers for Austria** are pre-filled and shown as big red buttons (112, 122, 133, 144) plus doctor on call 141, health advice 1450 and poison control. They can be edited.
- Managers (*Keep the contact book up to date* permission, given to groups that manage staff or daily information) add departments, people, other hotels, head office and outside services, with a note and a photo. Entries belong to a hotel; head office can add entries for all hotels.
- **Import** an existing Excel phone list saved as CSV (columns like Name, Funktion, Abteilung, Hotel, Telefon, Durchwahl, Mobil, E-Mail – German or English names). Same name in the same hotel = update. **Export** as CSV for Excel.
- **Example list:** Import → *Use example list* fills in all the usual hotel positions (management, front desk, reservations, housekeeping, kitchen, service, events, sales, maintenance, admin, HR, IT, spa, kids club, safety, plus head office and outside services such as taxi, doctor, lift and plumber emergency lines) with made-up numbers to change. The files are also in `public/examples/` (German and English).
- **Who to call now:** at the top of the contact book, everyone sees who is on duty right now (duty manager, maintenance on call, night reception, first aider …) with a call button, or "nobody right now – next: …". Managers plan shifts on the *On-call plan* (from – until, a person from the contact book or anyone with a number, repeat every week). Numbers come from the contact book, so they stay up to date. Old shifts are removed after 90 days.
- Staff can **list themselves** (opt-in) with work numbers only and remove themselves at any time.

## Guest experience: feedback, insights and training ideas

The plan, the reuse of existing parts and the later phases are in `docs/guest-experience-intelligence.md`.

- **Guest feedback** (menu *Shift → Guest feedback*): staff record complaints, compliments and suggestions in a few taps. The topic, department and mood are suggested from the text. Staff see only what they entered themselves, and booking numbers are hidden except for managers.
- **Managers** follow up: status, who is responsible, the root cause (training, staffing, equipment, maintenance, system or procedure), linked SOP or course, and what was done.
- **Import** review exports, survey or post-stay results as CSV (German or English column names, 1–5 or 1–10 ratings). Same platform and review id = update. There is no automatic connection to review sites yet; the structure is ready for one.
- **Guest experience** (menu *Insights*): open complaints, satisfaction and trend, topics that are growing, top complaints and compliments, months and departments. Every number opens the feedback behind it.
- **Recurring issues** (3 or more complaints): if most of them point to training, the card says "training gap" and recommends the department, SOP, course, practice question and a person to own it. If they point to staffing, equipment, maintenance, systems or procedures, it goes to management instead – staff are not blamed for things they can't change.
- **Improvement actions:** turn an issue into an action with an owner and a due date, send a team refresher (it becomes a daily task with the SOP, course and a short reflection), and see the complaints before and after.
- **Action centre** (menu *Insights*): one page for managers with new feedback, critical complaints, suggestions to decide, open actions, training, content requests and results.
  - **Accept** a suggestion (creates an action you can edit) or **reject** it with a reason. A rejected suggestion comes back when 3 more complaints arrive or after 90 days.
  - The recommendation searches the SOPs and courses first and shows alternatives. If nothing fits, **request a new SOP or lesson**; a content editor approves and writes it – nothing is created or published automatically.
  - **Assign training** to people or a whole department, send an **operational task** to another team (it appears on their shift board and Today page), add dated **notes**, and mark the action done – optionally resolving the linked feedback. Every decision is kept in the action's history.
  - **Does it work?** compares complaints on the topic in the same number of days (30/60/90) before the training and after it was completed, with dates, sample sizes, rate per 100 feedback and the % change, plus training completion and course results (hidden for small groups in works-council mode). It says clearly that a change at the same time is not proof that the training caused it.
- Permissions: *Record guest feedback* (everyone except trainees), *See guest feedback and insights* (trainers, managers), *Edit, assign and import guest feedback* (managers).

## Assistant – answers from your own SOPs

Menu → **Assistant**. Staff type a question in German or English ("Wie läuft der Check-in ab?", "Guest lost their key card"). There is no paid AI service behind it: the assistant searches the wiki pages the person may see and the published lessons, then shows the best matching section of an approved SOP.

* **The answer**: the numbered steps from that section, the page's goal line, a link to the source, and up to three other pages or lessons that also match.
* **Approval or escalation**: lines in the SOP that talk about approval, managers or escalation are highlighted. When that box appears, or there is no answer, the card shows who is on duty right now from the on-call plan, with a call button.
* **No guessing**: when no section matches well enough, the assistant says so and recommends asking the manager or the person on duty. It never writes its own procedure.
* **Modes**: *Employee* for everyone. *Trainer* (wiki trainers, daily-task managers, sign-off, content editors) also shows matching exam questions with the right answer and how often teams get them wrong (hidden for small groups when the works-council setting is on). *Manager* (guest feedback or dashboard) also shows guest complaints on the topic in the last 90 days, with links to Guest experience and the Action centre.
* **Feedback**: 👍 / 👎 on every answer, with an optional comment.
* **Questions from staff** (content editors, dashboard viewers): unanswered questions grouped by topic, answers marked not helpful with comments, and the most used SOPs. "Write SOP" opens a new wiki page. "Handled" hides a topic until someone asks again.
* **Privacy**: questions are stored without the person's name or id, with email addresses and phone numbers masked. They are kept for 365 days at most. The conversation itself only lives in the browser tab.

## Today – the page for the start of every shift

Menu item **Today** (top of the menu). Staff pick their team once per device (or it comes from their department).

- **Updates** from management for the whole hotel or one team. Urgent ones (IMPORTANT / MUST READ) are red; staff tap **Got it** to confirm. Normal updates are not red and don't pop up.
- **Today's checklist**: Morning and Evening tasks per team, shared by the whole team. Each tick shows who and when; the list starts fresh every day. Starter tasks are added for front desk, housekeeping, F&B and maintenance.
- **Team board**: notes for the own team, the latest shift handovers, and **requests to another team** (room, "by" time, urgent). The receiving team marks them done; the sender sees who did it.
- **Manager overview** (Today → Manager overview): each team's checklist progress and open requests, who hasn't read each update yet, all requests between teams, *Post update* and *Edit tasks* per team. The page refreshes itself every minute, so it works on a shared tablet.

## Compliance, certificates and quick lessons

- **Compliance & certificates** (menu *Insights*): courses for food hygiene, allergens (repeat every 3 years), fire safety, workplace safety (ASchG §14) and GDPR/data secrecy. Every pass gives a dated **certificate PDF**; the **inspection report (PDF)** lists every person, completion date and expiry for the authorities. Renewal reminders start 60 days before expiry. Existing installs: press *Install* on the Compliance page (nothing existing is changed).
- **Quick lessons** (menu *Learn*): 3–5 minute lessons for housekeeping and F&B, made for phones.
- **QR codes** (menu *Setup*): print a sheet (6 per page) or a poster for any quick lesson, course, wiki page, checklist or video and stick it at the workstation.
- **Onboarding tracks** for housekeeping (5 days), F&B (5 days) and seasonal staff (3 days).
- **My data & privacy** (account menu): what is stored and who sees it, download of all own data, and the **works-council mode** (no individual scores for managers, minimum group size for statistics, retention periods).
- Legal templates in [`docs/`](docs/TRUST.md): EU hosting overview, data processing agreement (AVV) and works agreement (Betriebsvereinbarung). Have them checked by a lawyer; confirm mandatory trainings with your WKO chamber.

## Putting it on your website (test platform)

**Settings → Website & demo:**
1. Switch on **Public demo**. Visitors open `/demo/` and click *Try as a new employee* or *Try as a trainer*. No account is needed.
2. The demo is a **separate copy** with the JUFA content (stored in `data/demo/`). Visitors never see or change your real staff, results or shift history. It resets automatically (every 24 h by default) or with **Reset demo now**.
3. Enter your website's address (e.g. `https://www.jufahotels.com`) under **Websites allowed to embed it**. Other sites can't show the platform in a frame.
4. Copy the **code for your website** (an `<iframe>`) and paste it into your HTML page. **Preview how it looks embedded** shows an example page.

The platform must be online over **https** (e.g. `https://academy.your-hotel.at`), because an https website can't embed a page from `http://` or `localhost`. Sign-in works inside the frame even when the browser blocks third-party cookies. To embed the real platform for staff instead of the demo, use `/` instead of `/demo/` in the code.

## What's inside

| Area | What it does |
|---|---|
| **My onboarding** | A day-by-day plan for each new starter: pages to read, courses to pass, checklists to practise and tasks to tick. Steps tick themselves off. |
| **Wiki** | Pages written with a simple formatting toolbar and a live preview. Categories, search, departments, and **required reading** with "I have read this" confirmations. |
| **Training** | Courses made of lessons and a final exam (one answer, several answers, or true/false) with a pass mark. Staff can retake the exam, and every attempt is saved. |
| **Checklists** | Build one from sections and items, and mark items as required. Staff can **tick it off online** or **print a blank copy, fill it in by hand and upload a photo**. Then they add the date, shift and shift notes, and sign in a signature box. People can edit a checklist they signed themselves for 24 hours (they sign again and the PDF is replaced); after that it is final. |
| **Shift history** | Every sign-off becomes a **PDF** with the ticks, item notes, shift notes, signature, name, date and time. Filter by checklist, person, date or text, then view or download. |
| **Threads** | A discussion board with categories. Managers can pin, lock and delete. |
| **Statistics** | Course completion, average scores, first-try pass rate, the hardest questions, required-reading progress, checklists per day and per-person progress. |
| **Guided tours** | Pop-up walkthroughs that highlight parts of the page. To build one, click **Pick on page**, then click the element you want to highlight. A tour can start automatically on someone's first visit. |
| **Settings** | Hotel name, logo, brand colour, departments, shifts, categories, and switches to turn any feature on or off. You can also export or import all your content as one file. |

**Roles:** *Staff* learn, read, post and complete checklists. *Managers* can also create content, add people and see statistics. *Admins* can also change settings.

## Your data

Everything is stored in the `data/` folder: `db.json`, the signed PDFs in `data/pdfs/`, uploads in `data/uploads/` and the daily automatic backups in `data/backups/`. **To back up, copy that folder.** To start over, stop the app and delete it.

## Where the ideas came from

- **Coachmark** (Compose coach-mark library): the guided-tour system, with a dimmed overlay, a spotlight and step-by-step tooltips.
- **Employee onboarding automation platform**: structured onboarding records that are created automatically. Here, each new person gets a plan based on their department and start date.
- **Flows.sh**: the clean, minimal look and the no-code way of building tours.
- **LobbyWiki**: a hotel wiki with read confirmations, checklists and training in one place.
