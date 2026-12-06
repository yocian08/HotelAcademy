# HotelAcademy – technical audit and implementation plan

This is Phase 1 of the product brief "Guest Experience Intelligence & Continuous Learning".
It covers what the code does today, what can be reused, what is missing, the risks, and the order of work.
The details of the feedback feature itself are in `guest-experience-intelligence.md`.

**Decision already taken by the owner (December 2026): no paid AI service.** Everything below works with
rules, search and manual approval. Where the brief says "AI", this plan delivers a rule-based or
search-based version behind a clear service boundary, so a provider can be added later *only* if the owner
decides to pay for one. Nothing in the app is labelled "AI" unless an AI model actually produced it.

---

## 1. Audit – what exists today

### 1.1 Structure
| Area | Implementation |
|---|---|
| Server | `server.js` (core: auth, users, wiki, courses, checklists, threads, paths, stats) plus one module per feature in `lib/` wired as `require('./lib/x')(app, helpers)` |
| Data | `lib/db.js`: one JSON file per store (`data/db.json`, demo store in `data/demo/`), written atomically (tmp + rename, debounced 50 ms). Request-scoped store via `AsyncLocalStorage` |
| Frontend | Vanilla JS single-page app: `public/core.js` (router, `NAV`, `modal`, `GET/POST`, `t()`), one `pages-*.js` per area, `style.css`, DE strings in `i18n-de*.js` |
| Auth | Session tokens, scrypt password hashes, 2FA (TOTP + backup codes), password reset links, rate limits on login |
| Permissions | `lib/permissions.js`: named permissions in groups, versioned migrations (`permV`), checked on the server with `auth(...)` / `can(...)`; the menu only hides what the server already refuses |
| Hotels | `settings.hotels`, every request runs in one hotel (`X-Hotel`), `hotels.all` = head office; content with an empty hotel list is shared |
| SOPs | Wiki pages (title, category, departments, body, read confirmation, managers-only, hotels) + search `/api/wiki/search` |
| Training | Courses with lessons and exams (question bank, draw count, pass mark, validity), per-question results stored per attempt; learning paths (`paths`) assigned per person or department; mandatory courses per department |
| Practical | Competencies with sign-off history (`not_started → in_training → supervised → pending → approved → retraining`), qualification approval, practice screen, daily trainee tasks with trainer approval |
| Operations | Today page, team tasks, shift board (notes and requests between teams), handovers, checklists with signatures and PDFs, contact book, on-call plan |
| Compliance | Certificates, expiry, compliance report, works-council mode (`minGroup`), retention sweep |
| Guest experience | Feedback records, CSV import, rule-based themes, causes, insights, recommendations, improvement actions, refreshers (PR #12) |
| Audit | Every successful non-GET API call is logged (who, when, method, path); capped at 20 000 entries; retention sweep |

### 1.2 Reuse map for the brief
| Brief item | Reuse |
|---|---|
| SOP library | Wiki pages; search already exists |
| Training modules / lessons | Courses and lessons |
| Assessments | Course exams (per-question results), practice screen, competency sign-off |
| Assign training | Daily tasks (person) and learning paths (person / department) |
| Operational tasks | Shift board requests to a team (shown on the Today page) |
| Competency levels 0–4 | Existing competency statuses map onto them (see 4.3) |
| Multi-property | `settings.hotels` + `hotels.all` + per-record `hotelId` |
| Audit history | Global audit log + per-record `history` arrays (pattern already used by competency records) |
| Privacy | Works-council mode and `minGroup` for small-group protection; retention sweep |

### 1.3 Gaps against the brief
| Brief section | Status after PR #12 | Missing |
|---|---|---|
| 2.1 Feedback collection | Done | Retention for guest free text and booking references |
| 2.2 Analysis | Done (rule-based) | – (no paid AI by decision) |
| 2.3 Feedback → training | Partly | Shows *alternatives* found in SOPs and courses; says clearly when nothing exists; "request new SOP / lesson" with management approval; training names from the brief's table |
| 2.4 Action centre | Partly (actions on the insights page) | One manager page; accept / reject / edit suggestions with a reason; assign to a person **or a department**; operational task to another team; mark linked feedback resolved; dated management notes; decision history |
| 2.5 Does training work? | Basic (30 days before / since) | Comparable periods, sample sizes, rate per 100 feedback records, % change, training completion, exam results, honest wording (correlation, not proof) |
| 3 Assistant | – | Search-based assistant over approved SOPs / lessons with citations |
| 4 Retention | – | Spaced refresher questions, weak-topic detection, competency profile |
| 5 Multi-property | Hotels exist | Organisation / group level, group dashboard, comparisons, local SOP variants |
| 6 Operations | Board, checklists, handovers | Room inspections, incidents, corrective actions, SOP versions and review reminders |

### 1.4 Risks found
| Risk | Impact | Recommendation |
|---|---|---|
| JSON file store, whole file rewritten on save | Fine for one hotel / a small group; slow above roughly 50–100 MB; only one server process can write | Keep for now; move to PostgreSQL in stages (section 3) before large groups go live |
| Audit log stores path, not old/new values | Weak for "who changed what" | Keep the log; add per-record `history` for important decisions (done for guest actions in Phase 2) |
| Audit capped at 20 000 entries | Old entries are lost on busy installs | Moves to its own table with the database move |
| Guest free text can contain personal data | GDPR | Booking references are visible to managers only; add a retention period for feedback text and references (Phase 2 follow-up) |
| Exam results per person are sensitive | Works council | Team-level figures respect `minGroup`; individual results only with `people.view` |
| No automated test suite in the repo | Regressions | The end-to-end checks used during development should be added under `tests/` and run in CI |
| SOPs have no version history | Brief 6 | Add versions when SOP review reminders are built (Phase 6) |

---

## 2. Order of work

| Phase | Content | State |
|---|---|---|
| 1 | Audit and plan (this document) | Done |
| 2a | Guest Experience Intelligence MVP: feedback, themes, insights, recommendations, actions | Merged (PR #12) |
| 2b | **Action centre**: decisions on suggestions, content search and requests, assignment to person or department, operational tasks, notes and history | This delivery |
| 2c | **Training effectiveness**: comparable periods, sample sizes, % change, completion and exam results, honest wording | This delivery |
| 2d | Retention for guest data, weekly summary email | Next |
| 3 | Assistant (search-based, cites sources, logs unanswered questions) | After 2 |
| 4 | Knowledge retention: spaced refreshers from exam mistakes, weak-topic help, competency profile with levels 0–4 | After 3 |
| 5 | Multi-property intelligence: organisation level, group dashboard, comparisons, group standards with local variants | After 4 |
| 6 | Operational management: room inspections, incidents, corrective actions, SOP versions and review reminders | After 5 |

Each phase ships as its own pull request, with tests, and keeps existing data working (migrations run on start,
like `permV`).

---

## 3. Phase 2b/2c – details (this delivery)

### 3.1 Suggestions and decisions (`guestDecisions`)
* A recurring issue (≥ 3 complaints on one theme in the period) produces a **suggestion**. It is worked out by rules, so it is labelled "Suggested", not "AI".
* The manager can:
  * **Accept** it. This opens the action form, pre-filled and editable.
  * **Reject** it, giving a reason.
* A rejected suggestion stays hidden until there are at least 3 more complaints on that theme, or 90 days have passed.
* Each decision is stored with who, when, the reason and the evidence count at that time.
* **Content search**: the server ranks wiki pages and published courses for the theme (title and keyword hits).
  * The best match and up to 2 alternatives are shown.
  * When nothing matches, the suggestion says so and offers **Request new SOP / lesson**.
* **Content requests** are stored on the action as `requests[]`: type, title, why, status `requested → approved → done`, or `declined`.
  * Approving needs `content.edit`.
  * Nothing is created or published automatically.
  * "Done" links the request to an existing wiki page or course that a person wrote.

### 3.2 Action centre (page `#/guest-actions`, Insights menu)
* Tiles:
  * new feedback (7 days)
  * open critical complaints
  * suggestions waiting for a decision
  * open actions
  * training assigned / completed
  * operational problems not yet solved
* Lists: suggestions to decide, critical and unassigned complaints, actions (by status), and how well the actions worked.
* Action changes:
  * **Assign training to people or to a whole department** (all active staff of that department in that hotel). This reuses the refresher daily tasks.
  * **Operational task**: posts a request to another team on the shift board, so it appears on that team's Today page. Its done state is shown on the action.
  * **Notes**: dated entries with the author, instead of one free-text field. The old field is kept as the first note.
  * **Resolve**: marking an action done can also set the linked open feedback records to *resolved*.
  * **History**: every important change (created, status, owner, decision, assignment, request, note) goes into `action.history`. The feedback record also keeps `history` for status and assignment changes.
* Permissions: no new permission. Viewing needs `feedback.view` / `feedback.manage`. Changing needs `feedback.manage`. Assigning training also needs `daily.manage`. Content requests are approved with `content.edit`.

### 3.3 Does it work? (impact per action)
* **Start** = the date of the first assigned training, or else the date the action was created.
* **Before** = the N days before the start. **After** = the N days after training was completed, or after the start if there was no training. N defaults to 30 (choice of 30, 60 or 90).
* Shown for each period:
  * the dates
  * complaints on the theme
  * all feedback received (sample size)
  * the rate per 100 feedback records
  * the change in %
* "Still measuring – X of N days" is shown until the after-period is complete.
* **Training:** assigned / submitted / approved refreshers, and the course pass rate and average best score for the assigned people. If works-council mode is on and fewer than `minGroup` people are involved, it shows "not shown (small group)".
* **Wording rules:**
  * fewer than 5 complaints in both periods → "too few records to judge"
  * otherwise "fewer / more complaints after the training"
  * always: "This shows a change at the same time as the training, not proof that the training caused it"
  * the other open actions on the same theme are listed as possible other causes.
* The action centre summarises all actions in one table (theme, before → after, change, training completion).

### 3.4 Data changes (all additive, no migration of old data needed)
* `guestDecisions[]`: `{ id, hotelId, themeKey, decision: 'accepted'|'rejected', reason, count, by, at, actionId }`
* `guestActions[]` new fields: `notes[]`, `history[]`, `requests[]`, `boardPostId`, `trainingStart`, `windowDays`. The old `note` field becomes the first entry of `notes[]` when it is read.
* `feedback[]` new field: `history[]`

---

## 4. Later phases – design notes

### 4.1 Phase 3 – Assistant (no paid AI)
**Status: built** (branch `assistant`). What changed from the plan:
* Approval and escalation lines are found by wording in the SOP (Freigabe, Führungskraft, eskalieren, approval, manager …), so existing pages work without new markup.
* The service is `lib/assistant.js`, with routes `POST /api/assistant/ask`, `POST /api/assistant/:id/feedback`, `GET /api/assistant/modes`, `GET /api/assistant/report`, `POST /api/assistant/handled`.
* The manager view of unanswered questions is a report page (`#/assistant/report`), not part of every answer.

Original design notes:
* Search over approved content only: published courses and lessons, and wiki pages the person may see (department, hotel and managers-only rules are reused).
* The answer is the best SOP section(s): heading, numbered steps lifted from the page, and a link to the source.
* "Needs a manager" and "escalate" flags come from marked sections in the SOP (e.g. a `> **Freigabe:**` block), never from guessing.
* No answer → "I couldn't find an approved procedure – please ask <duty manager from the on-call plan>". The question is logged anonymously as **unanswered**, so content editors see what is missing.
* "Was this helpful?" feedback per answer.
* Modes reuse permissions:
  * employee: content
  * trainer: also lessons to recommend
  * manager: also unanswered questions and the guest-experience links
* Service boundary: `lib/assistant.js` exposes `answer(question, user)`. A future language-model provider could plug in behind it with retrieval and citations, only if the owner decides.

### 4.2 Phase 4 – Knowledge retention
* Spaced refresher questions drawn from existing exam questions. The schedule is configurable (default 7 / 30 / 90 days after a pass). Questions answered wrongly come back sooner.
* Weak topics: per-question results grouped by lesson. Two or more mistakes on a lesson → recommend that lesson with the explanation. The trainer is notified if the topic stays weak.
* Competency levels 0–4 mapped from the existing statuses:
  * 0 = not started
  * 1 = course passed / in training
  * 2 = supervised
  * 3 = approved
  * 4 = new "may train / assess" flag
* The existing fields gain assessor, evidence (upload), reassessment date and related SOP or course.
* An employee competency profile page shows all of this.

### 4.3 Phase 5 – Multi-property
* Add `settings.organisation` and optional `regions` / `brands` above the existing hotels, without changing hotel ids.
* Group standards: wiki pages with an empty hotel list are already group content. A local variant = a copy with `parentId` and an approval flag.
* Group dashboard: training completion, competency coverage, overdue training, feedback themes per 100 feedback records, and action effectiveness per hotel, with filters.
* Comparisons only show aggregates (respecting `minGroup`); no named staff across hotels without `people.view`.
* "Hotel A does better on theme X": the dashboard suggests the SOP and actions Hotel A used.

### 4.4 Phase 6 – Operations
* Room inspection and housekeeping quality forms built on checklists (score per item).
* Incidents and maintenance reports, corrective actions (reuses the guest action model with source = inspection / incident), and follow-up inspections.
* SOP version history and review dates.
* All of them feed the same themes, so inspections and guest feedback can be compared.

### 4.5 Database – PostgreSQL migration plan (not started; needs owner approval)
1. **Repository layer**: wrap `db()` access per collection (`repo.feedback.find(...)`) without changing the behaviour. Low risk, can happen gradually.
2. **Schema and migrations**: PostgreSQL tables per collection; `jsonb` for flexible parts (lessons, exam questions). Migration tool: `node-pg-migrate` or Knex.
3. **Import**: a one-off script copies `db.json` into PostgreSQL; checksums are compared.
4. **Switch**: `DATABASE_URL` set → PostgreSQL, otherwise JSON (keeps small installs and the demo simple).
5. **Afterwards**: real transactions, several server processes, row-level hotel separation, audit table without a cap, backups via `pg_dump`.

Risks: a long-running branch, and subtle differences in sorting and filtering. Mitigation: the repository layer first, with the same end-to-end checks against both stores.

### 4.6 Integrations
Only with official, authorised APIs: Google Business Profile, TripAdvisor content API, survey tools (TrustYou / ReviewPro exports), Shiji / OPERA Cloud / Amadeus (vendor API access needed), Microsoft 365 / Google Workspace sign-in.
Until then: CSV import, which exists. Nothing in the app pretends an integration works.

---

## 5. Principles
* Feedback never becomes a disciplinary record: insights describe processes, departments and causes.
* Every number links to the records behind it.
* Permissions are checked on the server.
* No paid AI. Suggestions are labelled as suggestions, and a person decides.
* The app supports GDPR work (minimal data, access control, retention, export), but it is not a legal assessment.
