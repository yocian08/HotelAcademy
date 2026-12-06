# Guest Experience Intelligence – analysis and implementation plan

HotelAcademy should connect real guest experiences with training and with the way the hotel runs.
This document covers what the platform already has, how the new feature set builds on it, and the
order in which the larger product vision is delivered.

## 1. What HotelAcademy already has (and what we reuse)

| Existing part | Where | How Guest Experience Intelligence uses it |
|---|---|---|
| Hotels / multi-property (`settings.hotels`, `req.hotel`, `hotels.all`) | `server.js` | Every feedback record and action belongs to one hotel; head office sees all hotels and compares them. |
| Departments (`settings.departments`) | Settings | Feedback, themes and actions are tied to a department. |
| Permission groups (`lib/permissions.js`, migration `permV`) | Settings → Permission groups | Three new permissions: `feedback.add`, `feedback.view`, `feedback.manage` (migration `permV 5`). |
| Wiki pages = SOPs | `/api/wiki` | A feedback record or action can point to the SOP; recommendations search the SOPs for the right page. |
| Courses with exams | `/api/courses` | Recommended training; the exam is the assessment. |
| Practice screen | `#/practice` | Simulated scenario (e.g. check-in) recommended as an assessment for reception themes. |
| Competencies + sign-off | `lib/academy.js` | Recommended practical assessment ("trainer signs off a check-in"). |
| Daily tasks (trainer → trainee, with approval) | `/api/daily` | "Start refresher" creates a task list per staff member: read SOP, do course, practise. Reuses the existing approval flow. |
| Contact book roles / People | `lib/contacts.js`, users | Suggested responsible person = the manager of that department. |
| Audit log | `server.js` | Every change is logged automatically (all non-GET API calls). |
| Email (nodemailer, `settings.mail`) | `lib/security.js` | Later: weekly guest experience summary to managers. |

Architecture stays the same: Express + JSON store, one module per feature in `lib/`, one page file in
`public/`, DE/EN strings in `i18n-de.js`.

## 2. Phase 1 (this delivery) – Guest Experience Intelligence

### 2.1 Feedback collection – `lib/guestexp.js`, page `#/feedback`
Record fields: hotel, date, source (manual, complaint, survey, post-stay, review, internal questionnaire,
compliment, service recovery), platform + external id for reviews, type (complaint / compliment / comment),
sentiment (positive / neutral / negative, suggested automatically), rating 1–5, department, theme
(category), operational area, severity (low → critical), title, description, status (open → in progress →
resolved → closed), assigned manager, resolution, related SOP, related course, root cause, reservation reference.

* Everyone with `feedback.add` can record feedback quickly (from the phone, at the desk) and sees what they recorded.
* `feedback.view` sees all feedback of their hotel(s) and the insights; `feedback.manage` edits, assigns, imports.
* **Reservation reference**: only `feedback.manage` sees it in full; everyone else sees it masked. It is never sent to the AI.
* **No staff names**: the form asks for what happened, not who. Insights talk about processes and departments, never people.
* **Imports** (`feedback.manage`): CSV from survey tools or review exports (date, rating, text, platform, id …). Duplicates (same platform + id) are updated, not added twice. No review platform API is assumed; the record already has `source`, `platform` and `externalId` so a connector can write into the same structure later.

### 2.2 Analysis – rules first, AI on top
* **Theme catalogue** (`lib/guest-themes.js`): 17 themes (slow check-in, communication, billing, cleanliness,
  room readiness, breakfast, friendliness, complaint handling, product knowledge, reservations, group arrivals,
  wrong information, maintenance, noise, Wi-Fi, food, value for money). Each theme knows its department, area,
  whether it is usually a training topic or an operational one, which words point to it (DE + EN), where to
  look for the SOP and course, the assessment, the suggested action and the responsible role.
* **Works without AI**: themes and sentiment are suggested while typing (keywords, rating, type).
  The manager can always correct them.
* **Insights** for a chosen period, compared with the period before: most common complaints and compliments,
  recurring issues (≥ 3), departments with repeated problems, satisfaction trend by month, emerging issues
  (rising sharply), open/critical cases, training gaps vs. management issues.
* **Training issue or not?** Each record can carry a root cause (training, staffing, equipment, maintenance,
  system, procedure). If not set, it is suggested from the text ("only one person at reception" → staffing,
  "card terminal offline" → system). An insight is only called a *training gap* when most of its records point
  to training; otherwise it is shown as an *operational issue for management* with the dominant cause.
* **Traceability**: every number and every insight lists the feedback records behind it (click → records).
* **Optional AI analysis** (Claude, via the official Anthropic SDK): only when the server has an Anthropic API key
  and an admin switches it on. Sends anonymised text only (no reservation references, emails or phone numbers,
  no names of staff or guests from the record fields). The answer must use structured JSON with record ids for
  every theme; ids that were not sent are dropped. AI results are shown next to the rule results and never
  overwrite what a manager set.

### 2.3 Feedback → training recommendations → actions
For every recurring training gap the system recommends: department, SOP (found in the wiki), training (course),
assessment (exam / practice screen / competency sign-off), suggested action and suggested responsible person
(manager of that department in this hotel, or the role from the catalogue).

A manager turns a recommendation into an **improvement action** (`guestActions`): title, kind (training /
operational), linked feedback, SOP, course, owner, due date, status. For training actions **Start refresher**
creates daily tasks for the chosen staff (read SOP, do course, practise) – reusing the trainer approval flow.
**Impact**: each action shows the number of matching complaints in the 30 days before it started and since,
so the hotel sees whether the training worked.

## 3. Later phases (roadmap)

| Phase | Content |
|---|---|
| 2 – Close the loop | Weekly email summary to department managers; feedback linked to the shift (handover) and daily information; guest-facing QR survey page per hotel writing into the same structure; service recovery checklist. |
| 3 – Competency & performance | Competency matrix linked to themes (which skills prevent which complaints); team-level (not individual) development plans; coaching notes. |
| 4 – Integrations | Connectors for review platforms that offer authorised APIs (Google Business Profile, TripAdvisor content API, survey tools such as TrustYou/ReviewPro export), PMS reservation lookup with role-based access. All write into the existing record structure. |
| 5 – Group analytics | Head-office benchmark across hotels (themes per 100 stays, trend, actions that worked) and sharing of successful actions as templates. |
| 6 – Quality & compliance | Audit checklists linked to themes, brand standards, SOP review reminders when a theme keeps coming back. |
| 7 – SaaS | Tenants (one install, many hotel groups), billing, neutral template, data export per tenant. |

## 4. Principles
* Do not blame employees: insights describe processes, departments and causes, never named staff.
* Every insight is traceable to its records.
* Training is only recommended when the evidence points to training; staffing, equipment, maintenance, systems
  and procedures go to management as operational issues.
* AI is optional, anonymised and explainable; the platform works fully without it.
* GDPR: reservation references limited to managers, guest personal data not stored in free fields by design,
  records can be deleted; old data can be removed by the hotel.
