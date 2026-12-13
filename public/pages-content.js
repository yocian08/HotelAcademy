/* Pages: home, onboarding, wiki, training & exams, threads */

/* ---------------- HOME ---------------- */
route('home', async page => {
  const [d, ns] = await Promise.all([GET('/api/home'), nextStepCard({ quiet: !S.me.newHire })]);
  const m = S.settings.modules;
  const ob = d.onboarding;
  const me = can('progress.view') && m.learning ? await GET('/api/academy/person/me').catch(() => null) : null;
  const q = me?.qualification;
  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  const tile = (href, icon, title, sub, main) => `<a class="tile ${main ? 'main' : ''}" href="${href}"><span class="tile-ico">${navIcon(icon)}</span><span class="tile-txt"><b>${esc(t(title))}</b><span>${esc(t(sub))}</span></span><span class="tile-go">${arrow}</span></a>`;
  const tiles = [
    S.me.newHire ? tile('#/first-week', 'first-week', 'My first week', 'Today’s steps, your contact person, key numbers', true) : ob && m.onboarding ? tile('#/onboarding', 'learning', 'My onboarding', 'Continue where you left off', true) : m.learning && can('training.view', 'content.edit') ? tile('#/learning', 'learning', 'My training', 'Continue where you left off', true) : '',
    m.learning && can('daily.view', 'daily.manage') ? tile('#/daily', 'daily', 'Daily tasks', 'Complete your tasks') : m.checklists && can('checklists.use') ? tile('#/checklists', 'checklists', 'Checklists', "Today's shift lists") : '',
    me ? tile('#/progress', 'stats', 'My progress', 'Track your learning') : '',
    can('dashboard.view') ? tile('#/stats', 'people', 'Team overview', "See your team's status") : can('threads.view') && m.threads ? tile('#/threads', 'threads', 'Threads', 'Questions and answers') : '',
  ].filter(Boolean);
  // progress ring: onboarding plan first, otherwise the qualification
  const ringPct = ob && ob.total ? pct(ob.done, ob.total) : q ? q.pct : null;
  const ring = p => `<div class="ring" style="--p:${p}"><div><b>${p}%</b><span>${t('Overall progress')}</span></div></div>`;
  const stat = (icon, label, val) => `<div class="pstat"><span class="pstat-ico">${navIcon(icon)}</span><span>${esc(t(label))}</span><b>${val}</b></div>`;
  const next = ob ? ob.steps.filter(s => !s.done).slice(0, 3) : [];
  const stepIco = { wiki: 'wiki', course: 'learning', checklist: 'checklists', task: 'onboarding' };
  const quick = [['wiki', 'Wiki', m.wiki && can('wiki.view')], ['contacts', 'Contact book', can('contacts.view', 'contacts.manage')], ['practice', 'Practice screen', m.learning && can('practice.use')], ['live', 'Live Shiji', m.learning && S.settings.shijiUrl && can('live.view')], ['checklists', 'Checklists', m.checklists && can('checklists.use')], ['threads', 'Threads', m.threads && can('threads.view')], ['reports', 'Reports', can('reports.view')]].filter(x => x[2]);
  page.innerHTML = `<div class="page home">
    <section class="hero" data-tour="home-head">
      <div class="hero-txt">
        <p class="hero-greet">${greet}, ${esc(S.me.name.split(' ')[0])}</p>
        <h1>${t('Welcome to your {0} training portal!', esc(S.settings.hotelName))}</h1>
        <p class="hero-sub">${esc(L(S.settings.tagline))}</p>
        <span class="hero-swoosh"></span>
        ${m.wiki && can('wiki.view') ? `<form class="hero-search" id="hs"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5"/></svg><input type="search" id="hq" placeholder="${esc(t('Search for training, topics or guides…'))}"></form>` : ''}
      </div>
      <div class="hero-img" ${S.settings.pagePhotos?.home ? `style="background-image:url('${esc(S.settings.pagePhotos.home)}')"` : ''}></div>
    </section>
    ${ns}
    ${tiles.length ? `<div class="tiles">${tiles.join('')}</div>` : ''}
    ${ringPct != null || next.length ? `<div class="home-row">
      ${ringPct != null ? `<div class="card home-card" data-tour="home-onboarding"><div class="card-head"><h2 class="hc-title"><span class="hc-ico">${navIcon('stats')}</span>${t('Your training progress')}</h2><a class="more" href="#/${ob ? 'onboarding' : 'progress'}">${t('View details')} →</a></div>
        <div class="prog-wrap">${ring(ringPct)}<div class="pstats">
          ${ob ? stat('onboarding', 'Onboarding steps', ob.done + ' / ' + ob.total) : ''}
          ${q ? stat('learning', 'Mandatory courses passed', q.coursesDone + ' / ' + q.coursesTotal) : ''}
          ${q && q.compsTotal ? stat('competencies', 'Competencies approved', q.compsDone + ' / ' + q.compsTotal) : ''}
          ${q ? `<div class="pstat goal"><span>${t('Qualification')}</span><b>${q.pct}%</b></div>${progressBar(q.pct, q.status === 'approved')}` : ''}
        </div></div></div>` : ''}
      ${next.length ? `<div class="card home-card"><div class="card-head"><h2 class="hc-title"><span class="hc-ico">${navIcon('onboarding')}</span>${t('Next in your onboarding')}</h2><a class="more" href="#/onboarding">${t('View all')} →</a></div>
        <div class="next-list">${next.map(s => `<div class="next"><span class="next-ico">${navIcon(stepIco[s.type])}</span><div class="grow"><span class="pill accent">${s.day === 0 ? t('Before day 1') : t('Day {0}', s.day)}</span><b>${esc(stepTitle(s))}</b></div><a class="btn primary sm" href="${s.link || '#/onboarding'}">${t('Start')} →</a></div>`).join('')}</div></div>` : ''}
    </div>` : ''}
    ${quick.length ? `<div class="home-row quick-row"><div class="card home-card"><h2 class="hc-title" style="margin-bottom:12px"><span class="hc-ico">${navIcon('live')}</span>${t('Quick links')}</h2>
      <div class="quick">${quick.map(([id, label]) => `<a href="#/${id}">${navIcon(id)}<span>${esc(t(label))}</span></a>`).join('')}</div></div>
      <div class="promo"><b>${t('Together. Learning. Growing.')}</b><span>${esc(L(S.settings.welcome))}</span></div></div>` : ''}
    <div class="grid c2" style="margin-top:18px">
      ${m.wiki && d.mustRead.length ? `<div class="card"><div class="card-head"><h3>Please read</h3><span class="pill warn">${d.mustRead.length}</span></div>
        <div class="list">${d.mustRead.map(w => `<a class="li" href="#/wiki/${w.id}"><div class="grow t">${esc(L(w.title))}</div><span class="muted">→</span></a>`).join('')}</div></div>` : ''}
      ${m.checklists && can('checklists.use') ? `<div class="card" data-tour="home-checklists"><div class="card-head"><h3>Today's checklists</h3><a class="btn ghost sm" href="#/checklists">All</a></div>
        ${d.todayChecklists.length ? `<div class="list">${d.todayChecklists.slice(0, 6).map(c => `<a class="li" href="#/checklists/${c.id}"><div class="grow"><div class="t">${esc(L(c.title))}</div>${c.shift ? `<div class="s">${esc(c.shift)}</div>` : ''}</div>${c.doneToday ? '<span class="pill ok">Done today</span>' : '<span class="pill">To do</span>'}</a>`).join('')}</div>` : '<p class="muted">No checklists yet.</p>'}</div>` : ''}
      ${m.threads && d.recentThreads ? `<div class="card"><div class="card-head"><h3>Latest threads</h3><a class="btn ghost sm" href="#/threads">All</a></div>
        ${d.recentThreads.length ? `<div class="list">${d.recentThreads.map(t => `<a class="li" href="#/threads/${t.id}"><div class="grow t">${esc(t.title)}</div><span class="muted small">${t.replies} ${t.replies === 1 ? tr('reply') : tr('replies')}</span></a>`).join('')}</div>` : '<p class="muted">No threads yet.</p>'}</div>` : ''}
      ${m.checklists && d.recentSubmissions ? `<div class="card"><div class="card-head"><h3>Recently signed off</h3><a class="btn ghost sm" href="#/history">History</a></div>
        ${d.recentSubmissions.length ? `<div class="list">${d.recentSubmissions.map(s => `<a class="li" href="${fileUrl(`/api/submissions/${s.id}/pdf`)}" target="_blank"><div class="grow"><div class="t">${esc(s.title)}</div><div class="s">${esc(s.userName)} · ${fmtDate(s.date)}${s.shift ? ' · ' + esc(s.shift) : ''}</div></div><span class="pill">PDF</span></a>`).join('')}</div>` : '<p class="muted">Nothing signed off yet.</p>'}</div>` : ''}
    </div></div>`;
  $('#hs') && ($('#hs').onsubmit = e => { e.preventDefault(); const v = $('#hq').value.trim(); location.hash = '#/wiki' + (v ? '?q=' + encodeURIComponent(v) : ''); });
});

/* ---------------- MY ONBOARDING ---------------- */
const tr = t;
const stepTitle = s => s.type === 'task' ? L(s.title) : t({ wiki: 'Read: ', course: 'Pass: ', checklist: 'Complete: ' }[s.type]) + L(s.title);
const OB_TYPE = { wiki: ['wiki', 'Reading'], course: ['learning', 'Course'], checklist: ['checklists', 'Checklist'], task: ['onboarding', 'Task'] };
const OB_TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
/** One onboarding step as a card: tap to open, tasks get a tick button. */
function obStep(s, { note = '' } = {}) {
  const [ico, label] = OB_TYPE[s.type] || OB_TYPE.task;
  const isTask = s.type === 'task';
  const inner = `<span class="ob-ico ob-${s.type}">${s.done ? OB_TICK : navIcon(ico)}</span>
    <span class="grow"><span class="ob-type">${t(label)}${note ? ` · <span class="ob-note">${esc(note)}</span>` : ''}</span><b>${esc(L(s.title))}</b></span>
    ${isTask ? `<button type="button" class="ob-check ${s.done ? 'on' : ''}" data-tick="${esc(s.id)}" aria-pressed="${s.done}" title="${esc(s.done ? t('Undo') : t('Mark as done'))}">${OB_TICK}<span>${s.done ? t('Done') : t('Done?')}</span></button>`
      : `<span class="ob-go">${s.done ? t('Done') : t('Open step')} <span aria-hidden="true">→</span></span>`}`;
  return isTask ? `<div class="ob-step ${s.done ? 'done' : ''}" data-step="${esc(s.id)}">${inner}</div>`
    : `<a class="ob-step ${s.done ? 'done' : ''}" href="${esc(s.link)}" data-step="${esc(s.id)}">${inner}</a>`;
}
/** A short burst of confetti (skipped when the person prefers less motion). */
function obConfetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div'); box.className = 'ob-confetti'; box.setAttribute('aria-hidden', 'true');
  const cols = ['var(--accent)', '#22c55e', '#3b82f6', '#f97316', '#ec4899'];
  box.innerHTML = Array.from({ length: 36 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cols[i % cols.length]};animation-delay:${Math.random() * .25}s;--x:${Math.round(Math.random() * 160 - 80)}px;--r:${Math.round(Math.random() * 720)}deg"></i>`).join('');
  document.body.appendChild(box); setTimeout(() => box.remove(), 2200);
}
/** Tick a task; celebrate when that finishes a day or the whole plan. */
async function obTick(id, steps) {
  const s = steps.find(x => x.id === id); if (!s) return;
  const r = await POST('/api/onboarding/' + encodeURIComponent(id));
  s.done = r && typeof r.done === 'boolean' ? r.done : !s.done;
  if (s.done) {
    const all = steps.every(x => x.done), day = steps.filter(x => x.day === s.day).every(x => x.done);
    if (all) { obConfetti(); toast(t('Onboarding complete – congratulations!')); }
    else if (day) { obConfetti(); toast(s.day === 0 ? t('All set for your first day!') : t('Day {0} done – great work!', s.day)); }
  }
}
/* Card look: a cover per step (course photo, wiki photo, or geometric artwork in the house colours). */
const OBX_PAL = { wiki: ['#2b2b2b', 'var(--accent)', '#ffffff', '#4a4a4a'], course: ['var(--accent)', '#2b2b2b', '#ffffff', 'color-mix(in srgb, var(--accent) 70%, #c47a00)'],
  checklist: ['#f4ecd8', 'var(--accent)', '#2b2b2b', '#e6d6b0'], task: ['#fff1c2', '#2b2b2b', 'var(--accent)', '#ffffff'] };
const OBX_SHAPES = [
  [['180,0 300,0 300,120', 1], ['240,120 300,60 300,120', 2], ['116,50 130,26 144,50', 1], ['0,120 0,72 48,120', 3]],
  [['0,0 130,0 0,120', 1], ['70,0 130,0 100,36', 2], ['200,120 300,26 300,120', 3], ['242,58 256,34 270,58', 2]],
  [['96,120 198,0 300,120', 1], ['198,0 300,0 249,60', 3], ['32,58 46,34 60,58', 2], ['0,0 42,0 0,40', 3]],
  [['0,120 150,0 150,120', 3], ['0,120 96,40 150,120', 1], ['300,0 300,84 216,0', 2], ['242,112 256,88 270,112', 1]],
];
const obxHash = s => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
/** Artwork for a card: the picture made from the title (public/illus.js); words: false for small thumbnails. */
function obxArt(seed, type, title, { hint = '', words = true } = {}) {
  if (title && window.titleArt) return titleArt(title, { hint: hint || type, words });
  const pal = OBX_PAL[type] || OBX_PAL.task, shapes = OBX_SHAPES[obxHash(seed) % OBX_SHAPES.length];
  return `<svg class="obx-svg" viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="120" style="fill:${pal[0]}"/>${shapes.map(([p, c]) => `<polygon points="${p}" style="fill:${pal[c]}"/>`).join('')}</svg>`;
}
const OBX_I = {
  cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v16H4zM4 9h16M8 3v4M16 3v4"/></svg>',
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"/></svg>',
  tag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8zM7.5 7.5h.01"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4"/></svg>',
};
/** One step as a course-style card. ctx: { dayNow, dateOf } */
function obxCard(s, { dayNow = 1, dateOf, feature = false } = {}) {
  const [ico, label] = OB_TYPE[s.type] || OB_TYPE.task;
  const isTask = s.type === 'task';
  const late = !s.done && s.day > 0 && s.day < dayNow, now = !s.done && (s.day === dayNow || (dayNow < 1 && s.day === 0));
  const when = s.day === 0 ? t('Before day 1') : t('Day {0}', s.day) + (dateOf ? ' · ' + dateOf(s.day).toLocaleDateString(LOCALE(), { weekday: 'short', day: 'numeric', month: 'short' }) : '');
  const size = s.type === 'wiki' && s.mins ? t('~{0} min read', s.mins) : s.type === 'course' && s.count ? t('{0} lessons', s.count) : s.type === 'checklist' && s.count ? t('{0} points', s.count) : '';
  const desc = L(s.desc || '');
  const top = `<div class="obx-art">${ownPhoto(s.cover) ? `<div class="obx-photo" style="background-image:url('${coverUrl(s.cover)}')"></div>` : obxArt(s.id, s.type, L(s.title))}</div>
    <span class="obx-badge ob-${s.type}">${s.done ? OB_TICK : navIcon(ico)}</span>
    ${late ? `<span class="obx-flag bad">${t('Overdue')}</span>` : now ? `<span class="obx-flag">${t('Today')}</span>` : s.done ? `<span class="obx-flag ok">${t('Done')}</span>` : ''}`;
  const body = `<div class="obx-body"><h3>${esc(L(s.title))}</h3>
    <ul class="obx-meta"><li>${OBX_I.cal}${esc(when)}</li>${size ? `<li>${OBX_I.clock}${esc(size)}</li>` : ''}<li>${OBX_I.tag}${t(label)}</li></ul>
    ${desc ? `<p class="obx-desc">${esc(desc)}</p>` : ''}</div>`;
  const foot = isTask
    ? `<div class="obx-foot"><button type="button" class="obx-tick ${s.done ? 'on' : ''}" data-tick="${esc(s.id)}" aria-pressed="${s.done}">${OB_TICK}<span>${s.done ? t('Done') : t('Mark as done')}</span></button>${s.done ? `<span class="obx-undo">${t('Tap to undo')}</span>` : ''}</div>`
    : `<div class="obx-foot">${s.done ? `<span class="obx-ok">${OB_TICK}${t('Done')}</span><span class="obx-start muted">${t('Look again')} →</span>` : `<span class="obx-start">${t('Start')} <span aria-hidden="true">→</span></span>`}</div>`;
  const cls = `obx-card t-${s.type} ${s.done ? 'done' : ''} ${late ? 'late' : ''} ${feature ? 'feature' : ''}`;
  return isTask ? `<article class="${cls}" data-step="${esc(s.id)}"><div class="obx-top">${top}</div><div class="obx-main">${body}${foot}</div></article>`
    : `<a class="${cls}" href="${esc(s.link)}" data-step="${esc(s.id)}"><div class="obx-top">${top}</div><div class="obx-main">${body}${foot}</div></a>`;
}
/** Cover artwork for the page head: a photo (Settings → Page photos → My onboarding) or triangles. */
function obxCoverArt(photo, hint = '') {
  if (!photo && hint && window.titleArt) return titleArt(hint, { words: false });
  const tri = photo
    ? '<polygon points="0,300 0,170 130,300" style="fill:var(--accent)"/><polygon points="60,300 150,210 240,300" style="fill:#2b2b2b"/><polygon points="326,76 344,44 362,76" style="fill:#fff"/>'
    : '<rect width="400" height="300" style="fill:var(--accent)"/><polygon points="0,300 170,130 340,300" style="fill:#2b2b2b"/><polygon points="210,0 400,0 400,190" style="fill:#fff"/><polygon points="290,300 400,190 400,300" style="fill:color-mix(in srgb, var(--accent) 70%, #c47a00)"/><polygon points="92,84 112,48 132,84" style="fill:#2b2b2b"/><polygon points="298,126 312,100 326,126" style="fill:#2b2b2b"/>';
  return `${photo ? `<div class="obx-photo" style="background-image:url('${esc(photo)}')"></div>` : ''}<svg class="obx-svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${tri}</svg>`;
}
route('onboarding', async page => {
  const [ob, fw] = await Promise.all([GET('/api/onboarding'), GET('/api/first-week').catch(() => null)]);
  if (!ob) {
    const dep = S.me.department;
    page.innerHTML = `<div class="page narrow"><div class="page-head"><div><h1>My onboarding</h1></div></div>${emptyState('No onboarding plan yet',
      (dep ? t('No plan is linked to your department “{0}” and none is picked for you.', dep) + ' ' : '') + (isEditor() ? t('Open a plan under “Onboarding plans” and tick your name under “Who gets this plan” – or pick a plan for a person under People.') : t('Your manager hasn’t assigned you a plan yet.')),
      isEditor() ? '<a class="btn primary" href="#/paths">Onboarding plans</a>' : '')}</div>`;
    return;
  }
  const steps = ob.steps;
  const start = new Date((ob.startDate || today()) + 'T12:00');
  const dayNow = Math.floor((new Date(today() + 'T12:00') - start) / 864e5) + 1; // 1 = first day, < 1 = before start
  const lastDay = Math.max(1, ...steps.map(s => s.day));
  const weekOf = d => d <= 0 ? 1 : Math.ceil(d / 7);
  const weeks = weekOf(lastDay);
  const dateOf = d => new Date(start.getTime() + (Math.max(d, 1) - 1) * 864e5);
  const ctx = { dayNow, dateOf };
  let week = Math.min(weeks, Math.max(1, weekOf(dayNow)));
  let tab = 'now'; try { tab = sessionStorage.getItem('hh-ob-tab') || 'now'; } catch {}
  const photo = (S.settings.pagePhotos || {}).onboarding;
  const fd = fw && fw.firstDay, c = fd && fd.contact;
  // the little handbook, numbered like a table of contents
  const book = [
    fw && ['#/first-week', 'first-day', t('Your first day'), fd && fd.date ? longDate(fd.date) : ''],
    fw && fw.welcome && ['#/learning/' + fw.welcome.courseId, 'hotel', L(fw.welcome.title), fw.welcome.done ? t('Done') : t('Our values, our story, our promise to guests · 10 minutes')],
    fd && fd.phones && fd.phones.length && ['#/first-week', 'phone', t('Important numbers'), fd.phones.slice(0, 2).map(p => p.label).join(' · ')],
    fd && fd.places && fd.places.length && ['#/first-week', 'first-week', t('Where is what'), fd.places.slice(0, 2).map(p => p.title).join(' · ')],
    c && [c.phone ? telHref(c.phone) : '#/first-week', 'people', t('Your contact person'), c.name],
    ['#/assistant', 'assistant', t('Assistant'), t('Ask anything about your work')],
  ].filter(Boolean);
  const grid = l => `<div class="obx-grid">${l.map(s => obxCard(s, ctx)).join('')}</div>`;
  const byDay = (l, empty) => {
    const days = [...new Set(l.map(s => s.day))].sort((a, b) => a - b);
    return days.map(day => {
      const ds = steps.filter(s => s.day === day), d = ds.filter(s => s.done).length;
      return `<section class="obx-day ${day === dayNow ? 'now' : ''}"><div class="obx-day-h"><h2>${day === 0 ? t('Before day 1') : t('Day {0}', day)} <span class="muted">${day === 0 ? t('optional') : esc(dateOf(day).toLocaleDateString(LOCALE(), { weekday: 'long', day: 'numeric', month: 'long' }))}</span>${day === dayNow ? ` <span class="pill accent">${t('Today')}</span>` : ''}</h2>
        <span class="ob-day-n ${d === ds.length ? 'ok' : ''}">${d === ds.length ? OB_TICK : ''}${d}/${ds.length}</span></div>${grid(l.filter(s => s.day === day))}</section>`;
    }).join('') || `<div class="obx-empty">${empty}</div>`;
  };
  const draw = () => {
    const done = steps.filter(s => s.done).length, total = steps.length, p = pct(done, total);
    const open = steps.filter(s => !s.done).sort((a, b) => a.day - b.day);
    const late = open.filter(s => s.day > 0 && s.day < dayNow);
    const nextUp = (dayNow >= 1 && open.find(s => s.day >= 1 && s.day <= dayNow)) || open.find(s => s.day <= Math.max(dayNow, 0)) || open[0];
    const status = dayNow < 1 ? (dayNow === 0 ? t('Tomorrow is your first day!') : t('Your first day is in {0} days', 1 - dayNow))
      : dayNow > lastDay ? t('Plan finished – {0} days', lastDay) : t('Week {0} of {1} · day {2}', weekOf(dayNow), weeks, dayNow);
    const cheer = p === 100 ? t('You have done everything. Fantastic!') : p >= 75 ? t('Almost there – keep it up!') : p >= 40 ? t('Great progress, you are well on your way.') : p > 0 ? t('Good start! One step at a time.') : t('Welcome! Start with the first step below.');
    const title = t('Your onboarding').split(' ');
    const curWeek = dayNow < 1 ? steps.filter(s => s.day === 0 || weekOf(s.day) === 1) : steps.filter(s => weekOf(s.day) === weekOf(dayNow) && s.day > 0);
    const tabs = [['now', t('Current')], ['late', t('Overdue'), late.length], ['done', t('Completed'), done], ['all', t('Whole plan')]];
    let body = '';
    if (tab === 'now') body = (p === 100 ? `<div class="card ob-finish"><span class="ob-medal">${OB_TICK}</span><div><b>${t('Onboarding complete')}</b><p class="muted small">${t('Your trainer or manager will confirm your competencies. Keep using the wiki and the assistant whenever you need something.')}</p></div></div>` : '')
      + (nextUp ? `<section class="obx-next"><h2 class="obx-h">${t('Next step')}</h2>${obxCard(nextUp, { ...ctx, feature: true })}</section>` : '')
      + `<h2 class="obx-h">${dayNow < 1 ? t('Before your first day') : t('This week')}</h2>` + byDay(curWeek, t('No steps this week.'));
    if (tab === 'late') body = late.length ? `<p class="muted obx-lead">${t('These steps are from earlier days. No stress – just pick them up one by one.')}</p>${grid(late)}` : `<div class="obx-empty">${OB_TICK}<b>${t('Nothing overdue – great!')}</b></div>`;
    if (tab === 'done') { const l = steps.filter(s => s.done).sort((a, b) => b.day - a.day); body = l.length ? grid(l) : `<div class="obx-empty"><b>${t('Nothing done yet – start with the next step.')}</b></div>`; }
    if (tab === 'all') body = `<div class="ob-weeks" role="tablist">${Array.from({ length: weeks }, (_, i) => {
        const w = i + 1, l = steps.filter(s => weekOf(s.day) === w), d = l.filter(s => s.done).length, cur = w === weekOf(dayNow) && dayNow >= 1;
        return `<button type="button" role="tab" class="ob-wk ${w === week ? 'on' : ''} ${l.length && d === l.length ? 'full' : ''}" data-w="${w}" aria-selected="${w === week}">
          <span class="ob-wk-t">${t('Week {0}', w)}${cur ? ` · <em>${t('now')}</em>` : ''}</span><span class="ob-wk-bar"><i style="width:${pct(d, l.length)}%"></i></span><span class="ob-wk-n">${l.length && d === l.length ? OB_TICK : `${d}/${l.length}`}</span></button>`;
      }).join('')}</div>` + byDay(steps.filter(s => weekOf(s.day) === week), t('No steps this week.'));
    page.innerHTML = `<div class="page obx">
      <section class="obx-cover ${photo ? 'has-photo' : ''}">
        <div class="obx-cover-txt">
          <p class="obx-kicker">${esc(t('Hello {0}', (S.me.name || '').split(' ')[0]))}</p>
          <h1>${esc(title.slice(0, -1).join(' '))} <em>${esc(title.slice(-1)[0])}</em></h1>
          <p class="obx-plan">${esc(L(ob.name))}</p>
          <p class="obx-status"><b>${esc(status)}</b> · ${esc(cheer)}</p>
          <div class="obx-prog"><div class="obx-bar"><i style="width:${p}%"></i></div><span><b>${p}%</b> · ${t('{0} of {1} steps', done, total)}</span></div>
          <div class="obx-types">${Object.keys(OB_TYPE).map(k => [k, steps.filter(s => s.type === k)]).filter(([, l]) => l.length).map(([k, l]) => `<span><i class="ob-${k}">${navIcon(OB_TYPE[k][0])}</i>${t(OB_TYPE[k][1])} <b>${l.filter(s => s.done).length}/${l.length}</b></span>`).join('')}</div>
        </div>
        <div class="obx-cover-art">${obxCoverArt(photo, 'welcome')}</div>
      </section>
      ${book.length > 1 ? `<section class="obx-book"><h2>${t('Your handbook')}</h2><ol>${book.map(([href, ic, label, sub], i) => `<li><a href="${esc(href)}"><span class="obx-n">${String(i + 1).padStart(2, '0')}</span><span class="obx-bi">${navIcon(ic)}</span><span class="grow"><b>${esc(label)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span><span class="obx-dots" aria-hidden="true"></span><span aria-hidden="true">→</span></a></li>`).join('')}</ol></section>` : ''}
      <nav class="obx-tabs" role="tablist">${tabs.map(([k, label, n]) => `<button type="button" role="tab" data-tab="${k}" class="${tab === k ? 'on' : ''}" aria-selected="${tab === k}">${esc(label)}${n ? ` <span class="obx-count ${k === 'late' ? 'bad' : ''}">${n}</span>` : ''}</button>`).join('')}</nav>
      <div class="obx-panel">${body}</div>
      <p class="muted small obx-foot-note">${t('Reading, course and checklist steps tick themselves off automatically.')}${isEditor() && !photo ? ' ' + t('Tip: add a photo for this page under Settings → Page photos.') : ''}</p>
    </div>`;
    $$('[data-tab]', page).forEach(b => b.onclick = () => { tab = b.dataset.tab; try { sessionStorage.setItem('hh-ob-tab', tab); } catch {} draw(); });
    $$('.ob-wk', page).forEach(b => b.onclick = () => { week = +b.dataset.w; draw(); });
    $$('[data-tick]', page).forEach(b => b.onclick = act(async e => { e.preventDefault(); e.stopPropagation(); await obTick(b.dataset.tick, steps); draw(); }));
    $('.ob-wk.on', page)?.scrollIntoView({ block: 'nearest', inline: 'center' });
  };
  draw();
});

/* ---------------- WIKI (knowledge base) ---------------- */
/** An icon for a wiki area or category, from its name. */
function kbIcon(name) {
  const x = String(name || '').toLowerCase();
  return /erste|first|start|willkommen|welcome/.test(x) ? 'first-day' : /shiji|daylight|pms|system/.test(x) ? 'practice' : /sicherheit|notfall|security|emergency|safety/.test(x) ? 'compliance'
    : /recht|compliance|law|dsgvo|gdpr/.test(x) ? 'groups' : /trainer|academy|schulung|training/.test(x) ? 'learning' : /führung|management|leitung|qualität/.test(x) ? 'stats'
    : /housekeeping|zimmer/.test(x) ? 'hotel' : /restaurant|küche|bar|frühstück|f&b/.test(x) ? 'daily' : /telefon|reserv|phone/.test(x) ? 'phone' : /gäste|guest|concierge/.test(x) ? 'feedback'
    : /kasse|abrechnung|cash|tagesabschluss/.test(x) ? 'reports' : /gruppe|veranstaltung|event/.test(x) ? 'events' : /technik|tech/.test(x) ? 'settings' : /sop/.test(x) ? 'checklists' : 'wiki';
}
const KB_TYPES = ['wiki', 'course', 'checklist', 'task'];
/** One article as a row: icon, title, preview, reading time, status. */
function kbRow(p, { showCat = false } = {}) {
  return `<a class="kb-row ${p.read ? 'read' : ''}" href="#/wiki/${p.id}">
    <span class="kb-thumb">${obxArt(p.id, 'wiki', L(p.title), { hint: p.category, words: false })}${p.read ? `<i class="kb-tick">${OB_TICK}</i>` : ''}</span>
    <span class="grow"><b>${esc(L(p.title))}</b>${p.excerpt ? `<small>${esc(p.excerpt.slice(0, 130))}${p.excerpt.length > 130 ? ' …' : ''}</small>` : ''}
      <span class="kb-meta">${OBX_I.clock}${t('~{0} min', p.mins || 1)}${showCat && p.category ? ` · ${esc(p.category)}` : ''}${p.reads ? ` · ${t('read by {0}', p.reads)}` : ''}</span></span>
    <span class="kb-pills">${hotelPill(p.hotels)}${p.managersOnly ? `<span class="pill accent">${t('Trainers only')}</span>` : ''}${p.requireRead ? (p.read ? `<span class="pill ok">${t('Read')}</span>` : `<span class="pill warn">${t('Must read')}</span>`) : ''}</span></a>`;
}
const kbSort = (a, b) => (a.order || 0) - (b.order || 0) || L(a.title).localeCompare(L(b.title));
route('wiki', async (page, pid, sub) => {
  if (pid === 'new' || sub === 'edit') return wikiEdit(page, pid === 'new' ? null : pid);
  if (pid) return wikiView(page, pid);
  const pages = await GET('/api/wiki');
  const cats = [...new Set([...S.settings.wikiCategories, ...pages.map(p => p.category).filter(Boolean)])];
  const areas = wikiAreas(cats);
  // '' = overview, '*' = all pages, 'area:NAME' = one area, otherwise a category name
  let cat = sessionStorage.getItem('hh-wiki-cat') ?? '', q = '';
  if (cat && cat !== '*' && !cat.startsWith('area:') && !cats.includes(cat)) cat = '';
  if (cat.startsWith('area:') && !areas.some(a => 'area:' + a.name === cat)) cat = '';
  const openAreas = new Set(JSON.parse(sessionStorage.getItem('hh-wiki-open') || 'null') || areas.filter(a => a.cats.length <= 6).map(a => a.name));
  const topCats = cats.map(c => [c, pages.filter(p => p.category === c).length]).filter(([, n]) => n).sort((a, b) => b[1] - a[1]).slice(0, 6);
  page.innerHTML = `<div class="page kb">
    <section class="kb-hero">
      <div class="kb-hero-art">${obxCoverArt('', 'wiki handbook')}</div>
      <div class="kb-hero-txt">
        <div class="row between kb-hero-top"><p class="obx-kicker">${t('Wiki · {0} articles', pages.length)}</p>${isEditor() ? `<a class="btn sm kb-new" href="#/wiki/new" data-tour="wiki-new">+ ${t('New page')}</a>` : ''}</div>
        <h1>${t('How can we help?')}</h1>
        <p>${t('How we do things here – step-by-step guides, SOPs and answers. Search or browse the topics.')}</p>
        <label class="kb-search">${OBX_I.search}<input type="search" id="wq" placeholder="${esc(t('Search, e.g. check-in, cash, fire alarm …'))}" data-tour="wiki-search" autocomplete="off"></label>
        <div class="kb-modes" id="wmode" role="radiogroup" aria-label="${esc(t('Search in'))}">${WIKI_MODES.map(([k, l, h]) => `<button type="button" role="radio" data-m="${k}" title="${esc(t(h))}">${esc(t(l))}</button>`).join('')}</div>
        <div class="kb-chips">${topCats.map(([c]) => `<button type="button" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
      </div>
    </section>
    <div class="kb-layout"><aside class="kb-side"><div class="wiki-cats" id="wc"></div></aside><div id="wl" class="kb-main"></div></div></div>`;
  let hits = null, seq = 0;
  // search mode: any word / exact phrase / main subject (title) – kept for this session
  let mode = 'any'; try { mode = sessionStorage.getItem('hh-wiki-mode') || 'any'; } catch {}
  const hm = new URLSearchParams(location.hash.split('?')[1] || '').get('mode');
  if (WIKI_MODES.some(m => m[0] === hm)) mode = hm;
  const drawModes = () => $$('#wmode [data-m]', page).forEach(b => { const on = b.dataset.m === mode; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
  $$('#wmode [data-m]', page).forEach(b => b.onclick = () => {
    mode = b.dataset.m; try { sessionStorage.setItem('hh-wiki-mode', mode); } catch {}
    drawModes(); if (q.trim().length >= 2) act(search)(); else $('#wq').focus();
  });
  drawModes();
  const setCat = c => { cat = c; sessionStorage.setItem('hh-wiki-cat', c); draw(); $('.kb-layout', page).scrollIntoView({ block: 'start' }); };
  $$('.kb-chips [data-c]', page).forEach(b => b.onclick = () => setCat(b.dataset.c));
  const draw = () => {
    const pool = hits || pages;
    const n = c => pool.filter(p => p.category === c).length;
    const link = (v, label, count, cls = '') => `<a href="javascript:void 0" data-c="${esc(v)}" class="${cls} ${cat === v ? 'on' : ''}"><span>${esc(label)}</span><span class="muted">${count}</span></a>`;
    let side = '';
    if (!hits) side += link('', t('Overview'), '', 'top');
    side += link('*', hits ? t('All results') : t('All pages'), pool.length, 'top');
    for (const a of areas) {
      const list = a.cats.filter(c => n(c) > 0 || (!hits && isEditor()));
      if (!list.length) continue;
      const total = list.reduce((s, c) => s + n(c), 0);
      if (areas.length === 1) { side += list.map(c => link(c, c, n(c))).join(''); continue; }
      const open = hits || openAreas.has(a.name) || list.includes(cat) || cat === 'area:' + a.name;
      side += `<details class="wiki-area" data-a="${esc(a.name)}" ${open ? 'open' : ''}><summary><span>${esc(a.name)}</span><span class="muted">${total}</span></summary>${list.map(c => link(c, c, n(c))).join('')}</details>`;
    }
    $('#wc').innerHTML = side;
    $$('#wc a').forEach(x => x.onclick = () => setCat(x.dataset.c));
    $$('#wc details').forEach(d => d.ontoggle = () => {
      if (hits) return;
      d.open ? openAreas.add(d.dataset.a) : openAreas.delete(d.dataset.a);
      sessionStorage.setItem('hh-wiki-open', JSON.stringify([...openAreas]));
    });
    const exact = mode === 'exact' || /^".+"$/.test(q.trim());
    const words = exact ? [q.trim().replace(/^"|"$/g, '')] : q.trim().split(/\s+/).filter(w => w.length >= 2);
    if (hits) {
      $('#wl').innerHTML = glossSearchHtml(q) + searchResults(hits, q.trim(), words, exact ? 'exact' : mode);
      $$('#wl [data-to-mode]').forEach(b => b.onclick = () => $(`#wmode [data-m="${b.dataset.toMode}"]`, page).click());
      return;
    } // search always covers the whole knowledge base
    if (cat === '') { $('#wl').innerHTML = wikiOverview(pages, areas); $$('#wl [data-c]').forEach(x => x.onclick = e => { e.preventDefault(); setCat(x.dataset.c); }); return; }
    const head = (title, sub, ic, crumbs = '') => `<div class="kb-cat-h"><span class="kb-cat-ico">${navIcon(ic)}</span><div class="grow">${crumbs}<h2>${esc(title)}</h2>${sub ? `<p class="muted">${esc(sub)}</p>` : ''}</div></div>`;
    if (cat.startsWith('area:')) {
      const a = areas.find(x => 'area:' + x.name === cat);
      const total = pages.filter(p => a.cats.includes(p.category)).length;
      $('#wl').innerHTML = head(a.name, (L(a.desc) ? L(a.desc) + ' · ' : '') + t(total === 1 ? '{0} page' : '{0} pages', total), kbIcon(a.name), `<a class="kb-crumb" href="javascript:void 0" data-c="">${t('Overview')}</a>`)
        + a.cats.map(c => { const l = pages.filter(p => p.category === c).sort(kbSort); return l.length ? `<section class="kb-group"><div class="row between"><h3><a href="javascript:void 0" data-c="${esc(c)}">${esc(c)}</a></h3><span class="muted small">${l.length}</span></div><div class="kb-rows">${l.slice(0, 5).map(p => kbRow(p)).join('')}</div>${l.length > 5 ? `<a class="kb-more" href="javascript:void 0" data-c="${esc(c)}">${t('Show all {0}', l.length)} →</a>` : ''}</section>` : ''; }).join('');
      $$('#wl [data-c]').forEach(x => x.onclick = () => setCat(x.dataset.c));
      return;
    }
    const list = pages.filter(p => cat === '*' || p.category === cat).sort(kbSort);
    const area = areas.find(a => a.cats.includes(cat));
    const readN = list.filter(p => p.read).length;
    $('#wl').innerHTML = (cat === '*' ? head(t('All pages'), t(list.length === 1 ? '{0} page' : '{0} pages', list.length), 'wiki')
      : head(cat, t(list.length === 1 ? '{0} page' : '{0} pages', list.length) + (list.length ? ' · ' + t('{0} of {1} read', readN, list.length) : ''), kbIcon(cat),
        area && areas.length > 1 && area.name !== cat ? `<a class="kb-crumb" href="javascript:void 0" data-c="area:${esc(area.name)}">${esc(area.name)}</a>` : ''))
      + (list.length ? `<div class="kb-rows">${list.map(p => kbRow(p, { showCat: cat === '*' })).join('')}</div>`
        : emptyState(pages.length ? 'No pages in this category' : 'The wiki is empty', pages.length ? '' : 'Create your first page to get started.'));
    $$('#wl [data-c]').forEach(x => x.onclick = () => setCat(x.dataset.c));
  };
  const search = async () => {
    const my = ++seq;
    if (q.trim().length < 2) { hits = null; draw(); return; }
    const [r] = await Promise.all([GET('/api/wiki/search?q=' + encodeURIComponent(q.trim()) + '&mode=' + mode), glossLoad()]);
    if (my === seq) { hits = r; draw(); }
  };
  let timer;
  $('#wq').oninput = e => { q = e.target.value; clearTimeout(timer); timer = setTimeout(act(search), 180); };
  $('#wq').onkeydown = e => { if (e.key === 'Enter') { clearTimeout(timer); act(search)(); $('.kb-layout', page).scrollIntoView({ block: 'start', behavior: 'smooth' }); } };
  const q0 = new URLSearchParams(location.hash.split('?')[1] || '').get('q');
  if (q0) { q = q0; $('#wq').value = q0; act(search)(); }
  draw();
});

/** Wiki areas from settings; categories not in any area go to "More". Without settings: one flat list. */
function wikiAreas(cats) {
  const conf = (S.settings.wikiAreas || []).filter(a => a.name && a.categories?.length);
  if (!conf.length) return [{ name: '', cats }];
  const used = new Set(conf.flatMap(a => a.categories));
  const out = conf.map(a => ({ name: a.name, desc: a.desc || '', cats: a.categories.filter(c => cats.includes(c)) })).filter(a => a.cats.length);
  const rest = cats.filter(c => !used.has(c));
  if (rest.length) out.push({ name: t('More'), desc: '', cats: rest });
  return out;
}

/** Wiki start page: required reading, topic areas as cards, popular and recently updated articles. */
function wikiOverview(pages, areas) {
  const must = pages.filter(p => p.requireRead).sort(kbSort);
  const todo = must.filter(p => !p.read);
  const popular = [...pages].filter(p => p.reads).sort((a, b) => b.reads - a.reads).slice(0, 5);
  const recent = [...pages].sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt))).slice(0, 5);
  const shown = areas.filter(a => pages.some(p => a.cats.includes(p.category)) || isEditor());
  return `${must.length ? `<section class="kb-must ${todo.length ? '' : 'all'}">
      <div class="kb-must-h"><span class="kb-must-ico">${todo.length ? navIcon('wiki') : OB_TICK}</span><div class="grow"><b>${todo.length ? t('Required reading') : t('All required reading done – thank you!')}</b>
        <div class="lx-prog"><div class="obx-bar"><i style="width:${pct(must.length - todo.length, must.length)}%"></i></div><span>${t('{0} of {1} read', must.length - todo.length, must.length)}</span></div></div>
        ${todo.length ? `<a class="btn primary" href="#/wiki/${todo[0].id}">${t('Read next')} →</a>` : ''}</div>
      ${todo.length ? `<div class="kb-rows">${todo.slice(0, 3).map(p => kbRow(p, { showCat: true })).join('')}</div>${todo.length > 3 ? `<p class="muted small" style="margin:8px 0 0">${t('+ {0} more', todo.length - 3)}</p>` : ''}` : ''}
    </section>` : ''}
    <h2 class="obx-h">${t('Topics')}</h2>
    <div class="kb-areas">${shown.map((a, i) => {
      const count = pages.filter(p => a.cats.includes(p.category)).length;
      const key = areas.length > 1 ? 'area:' + a.name : '*';
      return `<div class="kb-area">
        <a class="kb-area-top" href="javascript:void 0" data-c="${esc(key)}"><div class="obx-art">${obxArt(a.name || 'all', KB_TYPES[i % 4], L(a.name) || t('Overview'), { hint: (a.cats || []).join(' ') })}</div><span class="obx-badge ob-wiki">${navIcon(kbIcon(a.name || a.cats[0]))}</span></a>
        <div class="kb-area-b"><a href="javascript:void 0" data-c="${esc(key)}"><h3>${esc(a.name || t('All pages'))}</h3></a>
          ${L(a.desc) ? `<p>${esc(L(a.desc))}</p>` : ''}
          <div class="kb-area-cats">${a.cats.filter(c => pages.some(p => p.category === c)).slice(0, 4).map(c => `<a href="javascript:void 0" data-c="${esc(c)}">${esc(c)}</a>`).join('')}${a.cats.length > 4 ? `<span class="muted small">+${a.cats.length - 4}</span>` : ''}</div></div>
        <a class="kb-area-f" href="javascript:void 0" data-c="${esc(key)}"><span>${t(count === 1 ? '{0} page' : '{0} pages', count)}</span><span>${t('Browse')} →</span></a></div>`;
    }).join('')}</div>
    <div class="kb-two">
      ${popular.length ? `<section><h2 class="obx-h">${t('Most read')}</h2><div class="kb-rows">${popular.map(p => kbRow(p, { showCat: true })).join('')}</div></section>` : ''}
      <section><h2 class="obx-h">${t('Recently updated')}</h2><div class="kb-rows">${recent.map(p => kbRow(p, { showCat: true })).join('')}</div></section>
    </div>`;
}

/** Search results: every hit shows the passages that matched (section heading + text), each linking to that spot. */
const WIKI_MODES = [
  ['any', 'All words', 'Pages with any of the words – the best matches first'],
  ['exact', 'Exact phrase', 'Only the words exactly as typed, in this order (or put the search in "quotes")'],
  ['title', 'Main subject', 'Only pages whose title is about these words'],
];
function searchResults(list, q, words, mode = 'any') {
  const wider = mode !== 'any' ? `<p class="center"><button type="button" class="btn" data-to-mode="any">${t('Search all words instead')} →</button></p>` : '';
  if (!list.length) return emptyState(t('Nothing found for “{0}”', q), mode === 'exact' ? t('No page has exactly this phrase.') : mode === 'title' ? t('No page has this as its main subject.') : t('Try a different or shorter word.')) + wider;
  const enc = encodeURIComponent(mode === 'exact' && !/^".+"$/.test(q) ? `"${q}"` : q); // quotes = highlight the whole phrase on the page
  const base = r => r.kind === 'lesson' ? `#/learning/${r.courseId}/${r.id}` : r.kind === 'checklist' ? `#/checklists/${r.id}` : `#/wiki/${r.id}`;
  const href = (r, h) => base(r) + '?q=' + enc + (h ? '&h=' + encodeURIComponent(h) : '');
  const kind = r => r.kind === 'lesson' ? `<span class="pill">${t('Training')}</span><span class="muted small">${esc(L(r.course))}</span>`
    : r.kind === 'checklist' ? `<span class="pill">${t('Checklist')}</span>` : (r.category ? `<span class="pill">${esc(r.category)}</span>` : '');
  const total = list.reduce((n, r) => n + Math.max(r.hitCount, 1), 0);
  const how = mode === 'exact' ? ` · ${t('exact phrase')}` : mode === 'title' ? ` · ${t('main subject')}` : '';
  return `<p class="muted small" style="margin:0 0 10px">${t('{0} matches in {1} results for “{2}”', total, list.length, esc(q))}${how}</p>
    <div class="sr-list">${list.map(r => `<div class="sr card">
      <div class="sr-top"><a class="sr-t" href="${href(r)}">${highlight(L(r.title), words)}</a>
        <div class="row">${r.of > 1 ? `<span class="muted small">${t('{0} of {1} words', r.matched, r.of)}</span>` : ''}${kind(r)}${r.managersOnly ? '<span class="pill accent">Trainers only</span>' : ''}${r.requireRead ? (r.read ? '<span class="pill ok">Read</span>' : '<span class="pill warn">Must read</span>') : ''}</div></div>
      ${r.passages.map(p => `<a class="sr-p" href="${href(r, p.heading)}">${p.heading && foldText(p.heading) !== foldText(L(r.title)) ? `<span class="sr-h">${highlight(p.heading, words)}</span>` : ''}<span>${highlight(p.text, words)}</span></a>`).join('')}
      ${r.hitCount > r.passages.length ? `<a class="sr-more muted small" href="${href(r)}">${t('+ {0} more matches on this page', r.hitCount - r.passages.length)}</a>` : ''}
    </div>`).join('')}</div>`;
}

/** One wiki article as a guide: header, table of contents, the text, "read – next" and "was this helpful?". */
async function wikiView(page, pid) {
  const [p, all] = await Promise.all([GET('/api/wiki/' + pid), GET('/api/wiki').catch(() => [])]);
  const cats = [...new Set([...S.settings.wikiCategories, ...all.map(x => x.category).filter(Boolean)])];
  const area = wikiAreas(cats).find(a => a.name && a.cats.includes(p.category));
  const sib = all.filter(x => x.category === p.category).sort(kbSort);
  const i = sib.findIndex(x => x.id === p.id), prev = sib[i - 1], next = sib[i + 1];
  const nextMust = all.filter(x => x.requireRead && !x.read && x.id !== p.id).sort(kbSort)[0];
  const me = all.find(x => x.id === p.id) || {};
  const body = lxBody(L(p.body), L(p.title)), img = lxImg(L(p.body));
  const goCat = c => `href="#/wiki" data-gocat="${esc(c)}"`;
  const nextHref = next ? `#/wiki/${next.id}` : p.requireRead && nextMust ? `#/wiki/${nextMust.id}` : '#/wiki';
  const nextLabel = next ? t('Next article') : p.requireRead && nextMust ? t('Next required page') : t('Back to the wiki');
  page.innerHTML = `<div class="page kb kb-article">
    <div class="crumbs"><a href="#/wiki" data-gocat="">${t('Wiki')}</a>${area && area.name !== p.category ? ` / <a ${goCat('area:' + area.name)}>${esc(area.name)}</a>` : ''}${p.category ? ` / <a ${goCat(p.category)}>${esc(p.category)}</a>` : ''}</div>
    ${isFallback(p.body) ? `<div class="help" style="margin-bottom:14px">${t('This page is not translated yet – showing the other language.')}</div>` : ''}
    <header class="kb-head">
      <div class="kb-head-art">${ownPhoto(img) ? `<div class="obx-photo" style="background-image:url('${coverUrl(img)}')"></div>` : obxArt(p.id, KB_TYPES[obxHash(p.category || '') % 4], L(p.title), { hint: p.category })}<span class="obx-badge ob-wiki">${navIcon(kbIcon(p.category))}</span></div>
      <div class="kb-head-txt">
        ${p.category ? `<span class="kb-cat-pill">${esc(p.category)}</span>` : ''}
        <h1>${esc(L(p.title))}</h1>
        <div class="kb-head-meta"><span>${OBX_I.clock}${t('~{0} min read', me.mins || 1)}</span><span>${OBX_I.cal}${t('Updated {0} by {1}', ago(p.updatedAt), esc(p.updatedByName))}</span>
          ${p.departments.map(d => `<span class="pill accent">${esc(d)}</span>`).join('')}${p.managersOnly ? `<span class="pill accent">${t('Trainers only')}</span>` : ''}
          ${p.requireRead ? (p.read ? `<span class="pill ok">${t('Read')}</span>` : `<span class="pill warn">${t('Required reading')}</span>`) : p.read ? `<span class="pill ok">${t('Read')}</span>` : ''}</div>
        ${isEditor() && p.mayEdit !== false ? `<div class="row kb-edit"><a class="btn sm" href="#/wiki/${p.id}/edit">${t('Edit')}</a><button class="btn sm danger" id="wdel">${t('Delete')}</button></div>` : ''}
      </div>
    </header>
    <div class="kb-body">
      <div class="kb-text">
        <details class="kb-toc-m" hidden><summary>${t('On this page')}</summary><nav class="kb-toc-list"></nav></details>
        <article class="md kb-md">${md(body)}</article>
        <div class="lx-end ${p.read ? 'is-done' : ''}" id="kb-end">
          <span class="lx-end-ico">${OB_TICK}</span>
          <div class="grow"><b>${p.read ? t('You have read this page.') : p.requireRead ? t('This page is required reading.') : t('Finished reading?')}</b>
            <span class="muted small">${next ? t('Next: {0}', esc(L(next.title))) : p.requireRead && nextMust ? t('Next: {0}', esc(L(nextMust.title))) : t('That was the last page in this category.')}</span></div>
        </div>
        <section class="kb-help" id="kb-help">${kbHelpBox(p)}</section>
        ${p.helpful ? `<details class="kb-fb"><summary class="muted small">${t('Feedback from readers: {0} helpful · {1} not helpful', p.helpful.up, p.helpful.down)}</summary>
          <div class="kb-fb-list">${p.helpful.comments.map(c => `<div class="kb-fb-c"><span>${c.up ? '👍' : '👎'}</span><span class="grow">${esc(c.text)}</span><span class="muted small">${fmtDate(c.at.slice(0, 10))}</span></div>`).join('') || `<p class="muted small">${t('No comments yet.')}</p>`}</div></details>` : ''}
        ${p.readers ? `<details class="kb-fb"><summary class="muted small">${t('Read by {0}', p.readCount)}</summary>
          <div class="list" style="margin-top:8px">${p.readers.map(r => `<div class="li"><div class="grow">${esc(r.name)}</div><span class="muted small">${fmtTime(r.at)}</span></div>`).join('') || `<div class="li muted">${t('Nobody yet')}</div>`}</div></details>` : ''}
        ${sib.length > 1 ? `<section class="kb-more-sec"><h2 class="obx-h">${t('More in {0}', esc(p.category || t('this category')))}</h2><div class="kb-rows">${sib.filter(x => x.id !== p.id).slice(Math.max(0, i - 1), Math.max(0, i - 1) + 4).map(x => kbRow(x)).join('')}</div></section>` : ''}
      </div>
      <aside class="kb-aside"><div class="kb-toc" hidden><b>${t('On this page')}</b><nav class="kb-toc-list"></nav></div>
        ${sib.length > 1 ? `<div class="kb-toc kb-sib"><b>${esc(p.category)}</b><nav>${sib.slice(Math.max(0, i - 3), Math.max(0, i - 3) + 8).map(x => `<a href="#/wiki/${x.id}" class="${x.id === p.id ? 'on' : ''}">${x.read ? '<span class="kb-dot ok"></span>' : '<span class="kb-dot"></span>'}${esc(L(x.title))}</a>`).join('')}</nav></div>` : ''}</aside>
    </div>
    <div class="lx-bar kb-bar">
      ${prev ? `<a class="btn" href="#/wiki/${prev.id}">← ${t('Back')}</a>` : `<a class="btn" ${goCat(p.category || '')}>← ${t('Overview')}</a>`}
      <button class="btn primary" id="kb-next">${p.read ? '' : OB_TICK}<span>${p.read ? esc(nextLabel) : esc(t('Read – continue'))}</span> →</button>
    </div>
  </div>`;
  // table of contents from the headings
  const art = $('article.md', page);
  const heads = $$('h2, h3', art).filter(h => h.textContent.trim());
  if (heads.length >= 2) {
    heads.forEach((h, k) => { h.id = 'kb-s' + k; });
    const toc = heads.map((h, k) => `<a href="javascript:void 0" data-sec="${k}" class="${h.tagName === 'H3' ? 'sub' : ''}">${esc(h.textContent.trim())}</a>`).join('');
    $$('.kb-toc-list', page).forEach(n => { n.innerHTML = toc; });
    $$('.kb-toc[hidden], .kb-toc-m[hidden]', page).forEach(n => n.hidden = false);
    $$('[data-sec]', page).forEach(a => a.onclick = () => { heads[+a.dataset.sec].scrollIntoView({ behavior: 'smooth', block: 'start' }); const m = $('.kb-toc-m', page); if (m) m.open = false; });
    // highlight the section you are reading
    const links = $$('.kb-aside [data-sec]', page);
    if (links.length && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(l => l.classList.toggle('on', l.dataset.sec === e.target.id.slice(4))); }), { rootMargin: '0px 0px -70% 0px' });
      heads.forEach(h => io.observe(h));
    }
  }
  $$('[data-gocat]', page).forEach(a => a.onclick = () => sessionStorage.setItem('hh-wiki-cat', a.dataset.gocat));
  jumpToHit(art);
  glossLink(art);
  kbHelpWire(page, p);
  $('#kb-next').onclick = act(async () => {
    if (!p.read) {
      await POST(`/api/wiki/${pid}/read`);
      const end = $('#kb-end', page); end.classList.add('is-done', 'pop'); $('b', end).textContent = t('You have read this page.');
      toast(next || nextMust ? t('Thanks! On to the next one.') : t('Thanks! Marked as read'));
      await new Promise(r => setTimeout(r, 650));
    }
    if (nextHref === '#/wiki') sessionStorage.setItem('hh-wiki-cat', p.category || '');
    location.hash = nextHref;
  });
  $('#wdel') && ($('#wdel').onclick = act(async () => { if (await confirmBox(t('Delete page?'), t('“{0}” will be removed for everyone.', L(p.title)))) { await DEL('/api/wiki/' + pid); location.hash = '#/wiki'; } }));
}
function kbHelpBox(p) {
  if (p.myVote) return `<div class="kb-help-done"><b>${t('Thank you for your feedback!')}</b><span class="muted small">${p.myVote === 'up' ? t('Glad it helped.') : t('The authors will use it to improve this page.')}</span><button type="button" class="btn ghost sm" data-revote>${t('Change')}</button></div>`;
  return `<b>${t('Was this page helpful?')}</b><div class="row"><button type="button" class="btn kb-vote" data-vote="up">👍 ${t('Yes')}</button><button type="button" class="btn kb-vote" data-vote="down">👎 ${t('No')}</button></div>`;
}
function kbHelpWire(page, p) {
  const box = $('#kb-help', page); if (!box) return;
  const redraw = () => { box.innerHTML = kbHelpBox(p); kbHelpWire(page, p); };
  $$('[data-vote]', box).forEach(b => b.onclick = act(async () => {
    const up = b.dataset.vote === 'up';
    await POST(`/api/wiki/${p.id}/helpful`, { up });
    p.myVote = up ? 'up' : 'down';
    if (up) return redraw();
    box.innerHTML = `<b>${t('What was missing or unclear?')}</b><textarea id="kb-why" rows="3" maxlength="1000" placeholder="${esc(t('e.g. a step is missing, a screenshot is outdated …'))}"></textarea>
      <div class="row"><button type="button" class="btn primary sm" id="kb-send">${t('Send')}</button><button type="button" class="btn ghost sm" id="kb-skip">${t('Skip')}</button></div>`;
    $('#kb-why', box).focus();
    $('#kb-send', box).onclick = act(async () => { await POST(`/api/wiki/${p.id}/helpful`, { up: false, text: $('#kb-why', box).value }); toast(t('Thanks – sent to the authors.')); redraw(); });
    $('#kb-skip', box).onclick = redraw;
  }));
  $('[data-revote]', box) && ($('[data-revote]', box).onclick = () => { p.myVote = ''; redraw(); });
}

async function wikiEdit(page, pid) {
  if (!isEditor()) return (location.hash = '#/wiki');
  const p = pid ? await GET('/api/wiki/' + pid) : { title: '', category: S.settings.wikiCategories[0] || '', departments: [], body: '# Page title\n\nStart writing here…', requireRead: false };
  page.innerHTML = `<div class="page">
    <div class="crumbs"><a href="#/wiki">Wiki</a> / ${pid ? 'Edit page' : 'New page'}</div>
    ${langBanner()}
    <div class="stack">
      <label class="f"><span>Title</span><input type="text" id="t" value="${esc(Lonly(p.title))}" data-other="${esc(otherText(p.title))}" placeholder="e.g. How to handle a late checkout"></label>
      <div class="form-grid"><label class="f"><span>Category</span><select id="c">${opts(S.settings.wikiCategories, p.category, '— none —')}</select><small>Add categories in Settings.</small></label>
      <div class="f"><span style="display:block;font-weight:550;font-size:13px;margin-bottom:6px">Departments</span><div id="dp"></div><small class="muted">Leave empty = for everyone.</small></div></div>
      ${multiHotel() ? `<div class="f"><span style="display:block;font-weight:550;font-size:13px;margin-bottom:6px">${t('For hotels')}</span>${hotelPickHtml(pid ? p.hotels : defaultHotels())}</div>` : ''}
      <label class="toggle"><input type="checkbox" id="rr" ${p.requireRead ? 'checked' : ''}> Required reading – staff must confirm they've read it</label>
      <label class="toggle"><input type="checkbox" id="mo" ${p.managersOnly ? 'checked' : ''}> Only managers and trainers can see this page (e.g. answer keys)</label>
      ${pid ? '<label class="toggle"><input type="checkbox" id="reset"> Big change? Ask everyone to read it again</label>' : ''}
      <div class="f"><span style="display:block;font-weight:550;font-size:13px;margin-bottom:6px">Content</span><div id="ed"></div>
      <small class="muted">Use the buttons above to format text — no coding needed. The preview on the right shows how it will look.</small></div>
    </div>
    <div class="sticky-save"><a class="btn" href="${pid ? '#/wiki/' + pid : '#/wiki'}">Cancel</a><button class="btn primary" id="save">Save page</button></div></div>`;
  const deps = chipSelect($('#dp'), S.settings.departments, p.departments);
  const ed = mdEditor($('#ed'), Lonly(p.body) || (pid ? '' : L(p.body)));
  showOther($('#ed'), p.body);
  $('#save').onclick = act(async () => {
    const body = { title: setL(p.title, $('#t').value), category: $('#c').value, departments: deps.value, body: setL(p.body, ed.value), requireRead: $('#rr').checked, managersOnly: $('#mo').checked, order: p.order || 0, resetReads: $('#reset')?.checked, hotels: multiHotel() ? readHotelPick(page) : p.hotels };
    const r = pid ? await PUT('/api/wiki/' + pid, body) : await POST('/api/wiki', body);
    toast('Saved'); location.hash = '#/wiki/' + r.id;
  });
}

/* ---------------- TRAINING ---------------- */
route('learning', async (page, cid, a, b) => {
  if (cid === 'new' || a === 'edit') return courseEdit(page, cid === 'new' ? null : cid);
  if (cid && a === 'exam') return courseExam(page, cid);
  if (cid) return courseView(page, cid, a);
  const courses = await GET('/api/courses');
  const mine = c => !c.departments.length || c.departments.includes(S.me.department);
  const sorted = [...courses.filter(mine), ...courses.filter(c => !mine(c))];
  const coverIcon = c => { const x = (L(c.title) + ' ' + Lonly(c.title)).toLowerCase();
    return /shiji|pms|system|daylight/.test(x) ? 'practice' : /dsgvo|gdpr|recht|law|compliance|daten/.test(x) ? 'groups' : /brand|feuer|fire|safety|sicherheit|erste hilfe/.test(x) ? 'competencies' : /jahres|annual|unterweisung/.test(x) ? 'history' : /checkin|check-in|rezeption|front|reception/.test(x) ? 'home' : /nacht|night|abschluss|audit/.test(x) ? 'daily' : /leitung|manag|führung/.test(x) ? 'people' : 'learning'; };
  const me = can('progress.view') ? await GET('/api/academy/person/me').catch(() => null) : null;
  let filter = sessionStorage.getItem('hh-train-f') || 'all', view = localStorage.getItem('hh-train-v') || 'grid', tq = '', dep = '';
  const FILTERS = [['all', 'All'], ['mandatory', 'Mandatory'], ['mine', 'For my department'], ['open', 'Not passed yet']];
  const deps = [...new Set(courses.flatMap(c => c.departments))];
  const visible = courses.filter(c => c.published);
  const passedN = visible.filter(c => c.passed).length;
  const ringP = me?.qualification ? me.qualification.pct : pct(passedN, visible.length);
  const todo = sorted.filter(c => c.published && !c.passed).sort((x, y) => (y.mandatory && mine(y)) - (x.mandatory && mine(x)) || (y.lessonsDone > 0) - (x.lessonsDone > 0));
  const ic = n => navIcon(n);
  const cont = sorted.find(c => c.published && !c.passed && c.lessonsDone > 0 && !c.micro) || todo.find(c => !c.micro);
  page.innerHTML = `<div class="page wide">
    <div class="page-head"><div><h1>Training</h1><p>${t('Learn. Grow. Deliver the best guest experience.')}</p></div>
      ${can('content.central') ? '<a class="btn primary" href="#/learning/new" data-tour="course-new">+ New course</a>' : ''}</div>
    ${cont ? (() => { const cp = pct(cont.lessonsDone, cont.lessonCount + (cont.questionCount ? 1 : 0)); return `<a class="lx-cont" href="#/learning/${cont.id}">
      <div class="lx-cont-art">${ownPhoto(cont.cover) ? `<div class="obx-photo" style="background-image:url('${coverUrl(cont.cover)}')"></div>` : obxArt(cont.id, 'course', L(cont.title))}<span class="obx-badge ob-course">${ic(coverIcon(cont))}</span></div>
      <div class="lx-cont-txt"><p class="obx-kicker">${cont.lessonsDone ? t('Continue learning') : t('Your next course')}</p><h2>${esc(L(cont.title))}</h2>${L(cont.description) ? `<p>${esc(mdPlain(L(cont.description), 150))}</p>` : ''}
        <div class="lx-prog"><div class="obx-bar"><i style="width:${cp}%"></i></div><span>${t('{0}% complete', cp)}</span></div>
        <span class="btn primary">${cont.lessonsDone ? t('Continue course') : t('Start course')} →</span></div></a>`; })() : ''}
    ${sorted.length ? `<div class="tabs" id="tf">${FILTERS.map(([v, l]) => `<button data-f="${v}" class="${filter === v ? 'on' : ''}">${esc(t(l))}</button>`).join('')}</div>
    <div class="train-tools"><input type="search" id="tq" placeholder="${esc(t('Search for courses…'))}">
      ${deps.length ? `<select id="tdep"><option value="">${t('All departments')}</option>${deps.map(d => `<option>${esc(d)}</option>`).join('')}</select>` : ''}
      <div class="view-toggle"><button type="button" data-v="grid" title="${esc(t('Cards'))}" class="${view === 'grid' ? 'on' : ''}"><svg viewBox="0 0 24 24"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg></button><button type="button" data-v="list" title="${esc(t('List'))}" class="${view === 'list' ? 'on' : ''}"><svg viewBox="0 0 24 24"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg></button></div></div>
    <div class="train-layout"><div id="tlist"></div>
      <aside class="train-side">
        <div class="card home-card"><h2 class="hc-title" style="margin-bottom:14px">${t('Your training progress')}</h2>
          <div class="prog-wrap compact"><div class="ring" style="--p:${ringP}"><div><b>${ringP}%</b><span>${t('Overall progress')}</span></div></div>
          <div class="pstats"><div class="pstat"><span class="pstat-ico">${ic('learning')}</span><span>${t('Passed')}</span><b>${passedN} / ${visible.length}</b></div>
            ${me?.qualification ? `<div class="pstat"><span class="pstat-ico">${ic('competencies')}</span><span>${t('Mandatory')}</span><b>${me.qualification.coursesDone} / ${me.qualification.coursesTotal}</b></div>` : ''}
            <div class="pstat"><span class="pstat-ico">${ic('daily')}</span><span>${t('Lessons read')}</span><b>${visible.reduce((n, c) => n + c.lessonsDone, 0)}</b></div></div></div></div>
        ${todo.length ? `<div class="card home-card"><div class="card-head"><h2 class="hc-title">${t('Up next')}</h2></div><div class="up-list">${todo.slice(0, 4).map(c => `<a class="up" href="#/learning/${c.id}"><span class="up-thumb" ${ownPhoto(c.cover) ? `style="background-image:url('${coverUrl(c.cover)}')"` : ''}>${ownPhoto(c.cover) ? '' : obxArt(c.id, 'course', L(c.title), { words: false })}</span><span class="grow"><b>${esc(L(c.title))}</b><span>${c.mandatory && mine(c) ? t('Mandatory') + ' · ' : ''}${t('{0} lessons', c.lessonCount)}</span></span></a>`).join('')}</div></div>
        <a class="keep" href="#/learning/${todo[0].id}"><span class="keep-ico">${ic('competencies')}</span><span class="grow"><b>${t('Keep going!')}</b><span>${t('Next: {0}', esc(L(todo[0].title)))}</span></span><span class="tile-go"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span></a>` : `<div class="keep done"><span class="keep-ico">${ic('competencies')}</span><span class="grow"><b>${t('All done!')}</b><span>${t('You have passed every course.')}</span></span></div>`}
      </aside></div>` : emptyState('No courses yet', isEditor() ? 'Build your first course: lessons + an exam.' : 'Your manager hasn’t published any courses yet.', isEditor() ? '<a class="btn primary" href="#/learning/new">Create a course</a>' : '')}
  </div>`;
  const draw = () => {
    const words = tq.toLowerCase().split(/\s+/).filter(Boolean);
    const list = sorted.filter(c => (filter === 'all' || (filter === 'mandatory' ? c.mandatory : filter === 'mine' ? mine(c) && c.departments.length : !c.passed))
      && (!dep || c.departments.includes(dep)) && words.every(w => (L(c.title) + ' ' + L(c.description)).toLowerCase().includes(w)));
    const badge = c => c.passed ? `<span class="pill ok">✓ ${t('Passed')}</span>` : c.mandatory ? `<span class="pill accent">${t('Mandatory')}</span>` : c.lessonsDone ? `<span class="pill">${t('In progress')}</span>` : '';
    $('#tlist').innerHTML = list.length ? `<div class="courses ${view}">${list.map(c => {
      const prog = c.passed ? 100 : pct(c.lessonsDone, c.lessonCount + (c.questionCount ? 1 : 0));
      const exp = c.passedAt && c.validMonths ? (() => { const e = new Date(c.passedAt); e.setMonth(e.getMonth() + c.validMonths); return e < new Date() ? `<span class="pill bad">${t('Expired')}</span>` : ''; })() : '';
      return `<a class="ccard" href="#/learning/${c.id}">
        <div class="ccover ${ownPhoto(c.cover) ? 'photo' : ''}" ${ownPhoto(c.cover) ? `style="background-image:url('${coverUrl(c.cover)}')"` : ''}>${ownPhoto(c.cover) ? '' : obxArt(c.id, 'course', L(c.title)) + `<span class="obx-badge ob-course ccover-ico">${ic(coverIcon(c))}</span>`}<div class="pills">${badge(c)}${exp}${!c.published ? '<span class="pill bad">Draft</span>' : ''}</div></div>
        <div class="cbody"><h3>${esc(L(c.title))}</h3><p>${esc(L(c.description))}</p>
          <div class="cmeta"><span>${ic('learning')}${t('{0} lessons', c.lessonCount)}</span>${c.questionCount ? `<span>${ic('checklists')}${t('{0} questions', c.questionCount)}</span>` : ''}${c.departments.length ? `<span class="cdep">${esc(c.departments.slice(0, 2).join(', '))}${c.departments.length > 2 ? ' +' + (c.departments.length - 2) : ''}</span>` : ''}</div>
          <div class="cfoot">${prog && !c.passed ? `<div class="cprog">${progressBar(prog)}<span>${prog}%</span></div>` : '<span></span>'}<span class="btn primary sm">${t(c.passed ? 'Review' : prog ? 'Continue' : 'Start course')} →</span></div></div></a>`;
    }).join('')}</div>` : emptyState(t('No courses in this view'), '');
  };
  if ($('#tf')) {
    $$('#tf [data-f]').forEach(b => b.onclick = () => { filter = b.dataset.f; sessionStorage.setItem('hh-train-f', filter); $$('#tf [data-f]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
    $$('[data-v]').forEach(b => b.onclick = () => { view = b.dataset.v; localStorage.setItem('hh-train-v', view); $$('[data-v]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
    $('#tq').oninput = e => { tq = e.target.value; draw(); };
    $('#tdep') && ($('#tdep').onchange = e => { dep = e.target.value; draw(); });
    draw();
  }
});

/* ---------- course flow: course start page → lesson by lesson → exam → what's next ---------- */
const LX_TYPES = ['course', 'wiki', 'checklist', 'task'];
/** Markdown → short plain text. */
function mdPlain(s, n = 140) {
  const x = String(s || '').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').split('\n').filter(l => !/^\s*(#|>|\||---|```)/.test(l)).join(' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`~]+/g, '').replace(/(^|\s)[-•]\s+/g, ' ').replace(/\s+/g, ' ').trim();
  return x.length > n ? x.slice(0, n).replace(/\s+\S*$/, '') + ' …' : x;
}
// the author's own estimate ("⏱ ca. 3 Minuten") wins over counting words
const lxMins = s => { const m = String(s || '').match(/(?:ca\.?|~|about)\s*(\d{1,3})\s*(?:Min|min)/); return m ? +m[1] : Math.max(1, Math.round(String(s || '').split(/\s+/).filter(Boolean).length / 180)); };
/** Lesson body without the time line and without a first heading that repeats the title. */
function lxBody(body, title) {
  const norm = x => String(x || '').toLowerCase().replace(/^[\d.\s]+/, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const lines = String(body || '').split('\n'); let i = 0;
  while (i < lines.length && !lines[i].trim()) i++;
  const h = lines[i] && lines[i].match(/^#{1,3}\s+(.*)$/);
  if (h && norm(title).includes(norm(h[1]))) lines.splice(i, 1);
  // a title picture (no caption) is shown in the header, not again in the text
  return lines.filter(l => !/^\s*⏱/.test(l)).join('\n');
}
const lxImg = s => { const m = String(s || '').match(/!\[[^\]]*\]\((\/(?:brand|img|api\/sopimg)\/[\w./-]+\.(?:png|jpe?g|webp))\)/i); return m ? m[1] : ''; };
const lxThumb = (img, seed, i, title) => ownPhoto(img) ? `<div class="obx-photo" style="background-image:url('${coverUrl(img)}')"></div>` : obxArt(seed, LX_TYPES[i % 4], title, { words: false });
/** What to do after a course: the next open onboarding step, else the next course. */
async function lxNext(cid) {
  const ob = await GET('/api/onboarding').catch(() => null);
  const step = ob && ob.steps.filter(s => !s.done && !(s.type === 'course' && s.refId === cid)).sort((a, b) => a.day - b.day)[0];
  if (step) return { href: step.link || '#/onboarding', title: L(step.title), label: t('Next step in your onboarding') };
  const cs = await GET('/api/courses').catch(() => []);
  const mine = c => !c.departments.length || c.departments.includes(S.me.department);
  const c = cs.filter(c => c.published && !c.passed && c.id !== cid && !c.micro).sort((x, y) => (y.mandatory && mine(y)) - (x.mandatory && mine(x)) || (y.lessonsDone > 0) - (x.lessonsDone > 0) || mine(y) - mine(x))[0];
  return c ? { href: '#/learning/' + c.id, title: L(c.title), label: t('Next course') } : null;
}

async function courseView(page, cid, lid) {
  const c = await GET('/api/courses/' + cid);
  const done = new Set(c.progress.lessonsDone);
  const passed = c.progress.attempts.some(a => a.passed);
  const best = c.progress.attempts.length ? Math.max(...c.progress.attempts.map(a => a.score)) : null;
  const hasExam = c.exam.questions.length > 0;
  const total = c.lessons.length + (hasExam ? 1 : 0);
  const doneN = c.lessons.filter(l => done.has(l.id)).length + (passed ? 1 : 0);
  const p = passed ? 100 : pct(doneN, total);
  const nextLesson = c.lessons.find(l => !done.has(l.id));
  const edit = can('content.central') ? `<a class="btn ghost sm" href="#/learning/${cid}/edit">${t('Edit course')}</a>` : '';
  if (lid === 'done') return courseDone(page, c, { passed, p });
  const lesson = lid && c.lessons.find(l => l.id === lid);

  /* ----- course start page ----- */
  if (!lesson) {
    const goHref = nextLesson ? `#/learning/${cid}/${nextLesson.id}` : hasExam && !passed ? `#/learning/${cid}/exam` : `#/learning/${cid}/${c.lessons[0]?.id || ''}`;
    const goLabel = passed ? t('Review course') : doneN === 0 ? t('Start course') : nextLesson ? t('Continue course') : t('Take the exam');
    page.innerHTML = `<div class="page lx">
      <div class="crumbs"><a href="#/learning">${t('Training')}</a> / ${esc(L(c.title))}</div>
      <section class="lx-hero">
        <div class="lx-hero-art">${ownPhoto(c.cover) ? `<div class="obx-photo" style="background-image:url('${coverUrl(c.cover)}')"></div>` : obxArt(c.id, 'course', L(c.title))}<span class="obx-badge ob-course">${navIcon('learning')}</span></div>
        <div class="lx-hero-txt">
          <p class="obx-kicker">${passed ? t('Passed – well done!') : doneN ? t('Welcome back, {0}!', (S.me.name || '').split(' ')[0]) : t('Hello and welcome, {0}!', (S.me.name || '').split(' ')[0])}</p>
          <h1>${esc(L(c.title))}</h1>
          ${L(c.description) ? `<p class="lx-desc">${esc(L(c.description))}</p>` : ''}
          <ul class="obx-meta lx-meta"><li>${OBX_I.tag}${t('{0} lessons', c.lessons.length)}</li><li>${OBX_I.clock}${t('~{0} min', c.lessons.reduce((n, l) => n + lxMins(L(l.body)), 0))}</li>${hasExam ? `<li>${navIcon('checklists')}${t('Final exam · {0}% to pass', c.exam.passMark)}</li>` : ''}</ul>
          <div class="lx-prog"><div class="obx-bar"><i style="width:${p}%"></i></div><span>${t('{0}% complete', p)}</span></div>
          <div class="row lx-cta"><a class="btn primary lg" id="lx-go" href="${goHref}">${esc(goLabel)} →</a>${passed ? `<a class="btn" target="_blank" href="${fileUrl('/api/certificates/' + cid)}">${t('Certificate (PDF)')}</a>` : ''}${edit}</div>
        </div>
      </section>
      <h2 class="obx-h">${t('Contents')}</h2>
      <ol class="lx-mods">${c.lessons.map((l, i) => {
        const st = done.has(l.id) ? 'done' : l === nextLesson ? 'next' : '';
        return `<li><a class="lx-mod ${st}" href="#/learning/${cid}/${l.id}">
          <span class="lx-thumb">${lxThumb(lxImg(L(l.body)), l.id, i, L(l.title))}<b>${i + 1}</b></span>
          <span class="grow"><span class="lx-st">${st === 'done' ? `<span class="ok">${OB_TICK}${t('Done')}</span>` : st === 'next' ? `<span class="nx">${t('Up next')}</span>` : t('Lesson {0}', i + 1)} · ${t('~{0} min', lxMins(L(l.body)))}</span>
            <b>${esc(L(l.title))}</b><small>${esc(mdPlain(lxBody(L(l.body), L(l.title)), 110))}</small><span class="lx-mini"><i style="width:${st === 'done' ? 100 : 0}%"></i></span></span>
          <span class="lx-go" aria-hidden="true">→</span></a></li>`;
      }).join('')}
      ${hasExam ? `<li><a class="lx-mod exam ${passed ? 'done' : !nextLesson ? 'next' : ''}" href="#/learning/${cid}/exam" data-tour="course-exam">
          <span class="lx-thumb">${obxArt(c.id + 'x', 'task', t('Final exam'), { words: false })}<b>?</b></span>
          <span class="grow"><span class="lx-st">${passed ? `<span class="ok">${OB_TICK}${t('Passed')} · ${best}%</span>` : !nextLesson ? `<span class="nx">${t('Up next')}</span>` : t('After the lessons')}</span>
            <b>${t('Final exam')}</b><small>${t('{0} questions · you need {1}% to pass.', c.exam.drawCount || c.exam.questions.length, c.exam.passMark)} ${c.retryAt ? t('You can try again {0}.', esc(whenText(c.retryAt))) : c.exam.retakeWaitMins ? t('If you do not pass, you can try again after {0}.', waitText(c.exam.retakeWaitMins)) : t('You can retake it as often as you like.')}</small></span><span class="lx-go" aria-hidden="true">→</span></a></li>` : ''}</ol>
    </div>`;
    return;
  }

  /* ----- one lesson ----- */
  const idx = c.lessons.indexOf(lesson);
  const prev = c.lessons[idx - 1], next = c.lessons[idx + 1];
  const isDone = done.has(lesson.id);
  const nextHref = next ? `#/learning/${cid}/${next.id}` : hasExam && !passed ? `#/learning/${cid}/exam` : `#/learning/${cid}/done`;
  const nextLabel = next ? t('Next lesson') : hasExam && !passed ? t('To the final exam') : t('Finish course');
  const steps = [...c.lessons.map(l => l === lesson ? 'now' : done.has(l.id) ? 'done' : ''), ...(hasExam ? [passed ? 'done' : 'exam'] : [])];
  const body = L(lesson.body), img = lxImg(body);
  page.innerHTML = `<div class="page lx lx-lesson">
    <div class="lx-top">
      <a class="btn ghost sm" href="#/learning/${cid}">← ${t('Overview')}</a>
      <div class="lx-steps" aria-label="${esc(t('Lesson {0} of {1}', idx + 1, c.lessons.length))}">${steps.map(s => `<i class="${s}"></i>`).join('')}</div>
      <span class="lx-count">${t('Lesson {0} of {1}', idx + 1, c.lessons.length)}</span>
    </div>
    <div class="lx-layout">
      <aside class="lx-side"><a class="lx-side-h" href="#/learning/${cid}">${esc(L(c.title))}</a><div class="lesson-nav">
        ${c.lessons.map((l, i) => `<a href="#/learning/${cid}/${l.id}" class="${l === lesson ? 'on' : ''}"><span class="dot ${done.has(l.id) ? 'ok' : ''}">${done.has(l.id) ? '✓' : i + 1}</span>${esc(L(l.title))}</a>`).join('')}
        ${hasExam ? `<a href="#/learning/${cid}/exam"><span class="dot ${passed ? 'ok' : ''}">${passed ? '✓' : '?'}</span>${t('Final exam')}</a>` : ''}</div>${edit}</aside>
      <main class="lx-main">
        <div class="lx-cover">${ownPhoto(img) ? `<div class="obx-photo" style="background-image:url('${coverUrl(img)}')"></div>` : obxArt(lesson.id, LX_TYPES[idx % 4], L(lesson.title), { hint: L(c.title) })}<span class="lx-tag">${t('Lesson {0}', idx + 1)} · ${t('~{0} min', lxMins(body))}</span>${isDone ? `<span class="obx-flag ok">${t('Done')}</span>` : ''}</div>
        <h1 class="lx-title">${esc(L(lesson.title))}</h1>
        <article class="md">${md(lxBody(body, L(lesson.title)))}</article>
        <div class="lx-end ${isDone ? 'is-done' : ''}">
          <span class="lx-end-ico">${OB_TICK}</span>
          <div class="grow"><b>${isDone ? t('Lesson completed') : t('Finished reading?')}</b><span class="muted small">${next ? t('Next: {0}', esc(L(next.title))) : hasExam && !passed ? t('Next: the final exam') : t('That was the last lesson.')}</span></div>
        </div>
      </main>
    </div>
    <div class="lx-bar">
      ${prev ? `<a class="btn" href="#/learning/${cid}/${prev.id}">← ${t('Back')}</a>` : `<a class="btn" href="#/learning/${cid}">← ${t('Overview')}</a>`}
      <button class="btn primary" id="lx-next">${isDone ? '' : `${OB_TICK}`}<span>${isDone ? esc(nextLabel) : esc(t('Done – continue'))}</span> →</button>
    </div>
  </div>`;
  jumpToHit($('article.md', page));
  glossLink($('article.md', page));
  $('#lx-next').onclick = act(async () => {
    if (!isDone) {
      await POST(`/api/courses/${cid}/lessons/${lesson.id}`);
      const end = $('.lx-end', page); end.classList.add('is-done', 'pop'); $('b', end).textContent = t('Lesson completed');
      toast(next ? t('Great! On to the next lesson.') : t('All lessons done – great work!'));
      if (!next) obConfetti();
      await new Promise(r => setTimeout(r, 650));
    }
    location.hash = nextHref;
  });
}

/** Course finished (all lessons, no exam needed or already passed): celebrate and point to what's next. */
async function courseDone(page, c, { passed, p }) {
  const nx = await lxNext(c.id);
  page.innerHTML = `<div class="page narrow lx">
    <div class="lx-finish card">
      <div class="lx-finish-art">${obxArt(c.id + 'f', 'course', L(c.title))}<span class="ob-medal">${OB_TICK}</span></div>
      <h1>${passed ? t('Course passed!') : t('All lessons done!')}</h1>
      <p class="muted">${esc(L(c.title))} · ${t('{0}% complete', p)}</p>
      <div class="row lx-cta">${nx ? `<a class="btn primary lg" href="${esc(nx.href)}">${esc(nx.label)}: ${esc(nx.title)} →</a>` : ''}<a class="btn" href="#/learning">${t('Back to training')}</a>${passed ? `<a class="btn" target="_blank" href="${fileUrl('/api/certificates/' + c.id)}">${t('Certificate (PDF)')}</a>` : ''}</div>
    </div></div>`;
  obConfetti();
}

/** "in 25 minutes" / "today at 14:30" / "on 14 Dec at 09:00" */
function whenText(iso) {
  const d = new Date(iso), mins = Math.ceil((d - Date.now()) / 60000);
  if (mins <= 60) return t('in {0} minutes', Math.max(1, mins));
  const time = d.toLocaleTimeString(LANG() === 'de' ? 'de-AT' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
  return d.toDateString() === new Date().toDateString() ? t('today at {0}', time) : t('on {0} at {1}', d.toLocaleDateString(LANG() === 'de' ? 'de-AT' : 'en-GB', { day: 'numeric', month: 'short' }), time);
}
const waitText = m => m >= 1440 && m % 1440 === 0 ? (m === 1440 ? t('1 day') : m === 10080 ? t('1 week') : t('{0} days', m / 1440)) : m >= 60 && m % 60 === 0 ? (m === 60 ? t('1 hour') : t('{0} hours', m / 60)) : t('{0} minutes', m);
async function courseExam(page, cid) {
  const c = await GET('/api/courses/' + cid + '?exam=1');
  const crumbs = `<div class="crumbs"><a href="#/learning">${t('Training')}</a> / <a href="#/learning/${cid}">${esc(L(c.title))}</a> / ${t('Exam')}</div>`;
  if (c.retryAt) {
    page.innerHTML = `<div class="page narrow">${crumbs}
      <div class="card ex-wait"><h1>${t('Take a break first')}</h1>
        <p>${t('You can try the exam again {0}.', `<b>${esc(whenText(c.retryAt))}</b>`)} ${t('Use the time to read the lessons again – that is what helps most.')}</p>
        <div class="row">${c.lessons.length ? `<a class="btn primary" href="#/learning/${cid}/${c.lessons[0].id}">${t('Read the lessons again')} →</a>` : ''}<a class="btn" href="#/learning/${cid}">${t('Back to the course')}</a></div></div></div>`;
    return;
  }
  const wait = c.exam.retakeWaitMins || 0;
  const rule = wait ? t('If you do not pass, you can try again after {0}.', waitText(wait)) : t('You can retake it as often as you like.');
  page.innerHTML = `<div class="page narrow">
    ${crumbs}
    <div class="page-head"><div><h1>${t('Final exam')}</h1><p>${t('{0} questions · you need {1}% to pass.', c.exam.questions.length, c.exam.passMark)} ${rule}</p></div></div>
    <div id="qs">${c.exam.questions.map((q, i) => `<div class="q" data-q="${q.id}"><div class="muted small">${t('Question {0}', i + 1)}${q.type === 'multi' ? ' · ' + t('select all that apply') : ''}</div><h3 style="margin-top:4px">${esc(L(q.text))}</h3>
      ${q.options.map((o, k) => `<label class="opt" data-k="${k}"><input type="${q.type === 'multi' ? 'checkbox' : 'radio'}" name="${q.id}" value="${k}"> <span>${esc(L(o))}</span></label>`).join('')}</div>`).join('')}</div>
    <div id="res"></div>
    <div class="sticky-save"><button class="btn primary" id="sub">Submit answers</button></div></div>`;
  $('#sub').onclick = act(async () => {
    const answers = {};
    c.exam.questions.forEach(q => { answers[q.id] = $$(`input[name="${q.id}"]:checked`).map(x => +x.value); });
    const missing = c.exam.questions.filter(q => !answers[q.id].length).length;
    if (missing && !(await modal(t('Some questions are blank'), `<p>${t("You haven't answered {0} question(s). Submit anyway?", missing)}</p>`, { actions: [{ label: 'Go back' }, { label: 'Submit', primary: true }] }))) return;
    const r = await POST(`/api/courses/${cid}/exam`, { answers });
    r.results.forEach(res => {
      const box = $(`[data-q="${res.id}"]`);
      $$('.opt', box).forEach(o => {
        const k = +o.dataset.k;
        if (r.secret) { if (res.given.includes(k)) o.classList.add(res.correct ? 'right' : 'wrong'); }
        else if (res.answer.includes(k)) o.classList.add('right'); else if (res.given.includes(k)) o.classList.add('wrong');
        $('input', o).disabled = true;
      });
      if (r.secret) box.insertAdjacentHTML('beforeend', `<div class="explain ${res.correct ? 'ok' : 'bad'}"><b>${res.correct ? t('Correct.') : t('Not right yet.')}</b></div>`);
      else if (L(res.explain)) box.insertAdjacentHTML('beforeend', `<div class="explain ${res.correct ? 'ok' : 'bad'}"><b>${res.correct ? t('Correct.') : t('Not quite.')}</b> ${esc(L(res.explain))}</div>`);
    });
    const wrongN = r.results.filter(x => !x.correct).length;
    const again = r.passed ? '' : r.retryAt ? `<p class="muted">${t('You can try again {0}.', esc(whenText(r.retryAt)))}</p>` : '';
    $('#res').innerHTML = `<div class="card" style="margin-top:18px;text-align:center;padding:28px">
      <h2 style="margin:8px 0">${r.passed ? t('You passed!') : t('Not quite yet')}</h2>
      <p class="muted">${t('You scored {0}% (pass mark {1}%).', `<b>${r.score}</b>`, c.exam.passMark)} ${r.passed ? t('Great work.') : r.secret ? t('{0} question(s) were not right – they are marked red above. Read the lessons again, then try once more.', wrongN) : t('Correct answers are shown in green above — review them and try again.')}</p>
      ${again}
      <div class="row" style="justify-content:center;flex-wrap:wrap">${r.passed ? `<span id="ex-next"></span><a class="btn" id="ex-cert" target="_blank" href="${fileUrl('/api/certificates/' + cid)}">${t('Certificate (PDF)')}</a><a class="btn" href="#/learning">${t('Back to training')}</a>` : `${r.retryAt ? '' : `<button class="btn primary" onclick="router()">${t('Try again')}</button>`}<a class="btn ${r.retryAt ? 'primary' : ''}" href="#/learning/${cid}">${t('Review lessons')}</a>`}</div></div>`;
    $('#sub').remove();
    $('#res').scrollIntoView({ behavior: 'smooth' });
    if (r.passed) { obConfetti(); const nx = await lxNext(cid); if (nx && $('#ex-next')) $('#ex-next').outerHTML = `<a class="btn primary" href="${esc(nx.href)}">${esc(nx.label)}: ${esc(nx.title)} →</a>`; }
  });
}

async function courseEdit(page, cid) {
  if (!isEditor()) return (location.hash = '#/learning');
  const c = cid ? await GET(`/api/courses/${cid}?edit=1`) : { title: '', description: '', departments: [], published: false, lessons: [{ id: '', title: setL('', t('Lesson') + ' 1'), body: '' }], exam: { passMark: 70, questions: [] } };
  const draft = deepCopy(c);
  const eds = [];
  const truefalse = [{ de: 'Richtig', en: 'True' }, { de: 'Falsch', en: 'False' }];
  page.innerHTML = `<div class="page">
    <div class="crumbs"><a href="#/learning">Training</a> / ${cid ? 'Edit course' : 'New course'}</div>
    ${langBanner()}
    <div class="help" style="margin-bottom:18px"><b>How it works:</b> add one or more lessons (text, lists, images), then add exam questions. Staff read the lessons in order and finish with the exam. Turn on <b>Published</b> when it's ready.</div>
    <div class="stack">
      <label class="f"><span>Course title</span><input type="text" id="ct" value="${esc(Lonly(c.title))}" data-other="${esc(otherText(c.title))}" placeholder="e.g. Housekeeping basics"></label>
      <label class="f"><span>Short description</span><input type="text" id="cd" value="${esc(Lonly(c.description))}" data-other="${esc(otherText(c.description))}"></label>
      <div class="f"><span style="display:block;font-weight:550;font-size:13px;margin-bottom:6px">${t('Cover photo')}</span><div class="row"><div class="pp-thumb" id="ccv"></div><button type="button" class="btn sm" id="ccv-up">${t('Upload')}</button><button type="button" class="btn ghost sm" id="ccv-rm">${t('Remove')}</button></div><small class="muted">${t('Shown on the course card. Landscape photos work best.')}</small></div>
      <div class="f"><span style="display:block;font-weight:550;font-size:13px;margin-bottom:6px">For departments</span><div id="cdp"></div><small class="muted">Leave empty = everyone should take it.</small></div>
      <label class="toggle"><input type="checkbox" id="cpub" ${c.published ? 'checked' : ''}> Published (visible to staff)</label>
      <div class="row" style="gap:18px"><label class="toggle"><input type="checkbox" id="cman" ${c.mandatory ? 'checked' : ''}> Mandatory for the departments above</label>
        <label class="row small">Valid for <input type="number" id="cval" min="0" max="120" value="${c.validMonths || 0}" style="width:70px"> months <span class="muted">(0 = no expiry, e.g. 12 = retake yearly)</span></label></div>
      <label class="toggle"><input type="checkbox" id="cnd" ${c.noDaily ? 'checked' : ''}> <span class="toggle-txt"><b>${t('Real exam')}</b> – ${t('questions stay secret: not in the daily 2 minutes, and after an attempt people only see which answers were wrong, not the right ones')}</span></label>
    </div>
    <div class="section"><div class="row between" style="margin-bottom:10px"><h2>Lessons</h2><button class="btn sm" id="addL">+ Add lesson</button></div><div id="ls"></div></div>
    <div class="section"><div class="row between" style="margin-bottom:10px"><h2>Exam</h2><div class="row"><label class="row small">Pass mark <input type="number" id="pm" min="0" max="100" value="${c.exam.passMark}" style="width:70px"> %</label><label class="row small" title="0 = all questions">Questions per attempt <input type="number" id="dc" min="0" value="${c.exam.drawCount || 0}" style="width:70px"></label><label class="row small" title="${esc(t('0 = straight away. After a failed attempt the exam opens again after this time.'))}">${t('Wait before a retake')} <input type="number" id="rw" min="0" max="10080" step="5" value="${c.exam.retakeWaitMins || 0}" style="width:80px"> ${t('min')}</label><button class="btn sm" id="addQ">+ Add question</button></div></div><div id="qs"></div></div>
    <div class="sticky-save">${cid ? '<button class="btn danger" id="del">Delete course</button>' : ''}<a class="btn" href="#/learning${cid ? '/' + cid : ''}">Cancel</a><button class="btn primary" id="save">Save course</button></div></div>`;
  const deps = chipSelect($('#cdp'), S.settings.departments, c.departments);
  let cover = c.cover || '';
  const cvDraw = () => { $('#ccv').style.backgroundImage = cover ? `url('${cover}')` : ''; $('#ccv').innerHTML = cover ? '' : navIcon('learning'); $('#ccv-rm').hidden = !cover; };
  cvDraw();
  $('#ccv-up').onclick = async () => { const url = await uploadBrand('course', { max: 1200 }); if (url) { cover = url; cvDraw(); } };
  $('#ccv-rm').onclick = () => { cover = ''; cvDraw(); };
  const syncLessons = () => eds.forEach((e, i) => { draft.lessons[i].body = setL(draft.lessons[i].body, e.value); draft.lessons[i].title = setL(draft.lessons[i].title, $(`[data-lt="${i}"]`).value); });
  const drawLessons = () => {
    eds.length = 0;
    $('#ls').innerHTML = draft.lessons.map((l, i) => `<div class="builder-item"><div class="row" style="margin-bottom:10px"><span class="pill">${i + 1}</span><input type="text" data-lt="${i}" value="${esc(Lonly(l.title))}" data-other="${esc(otherText(l.title))}" style="flex:1">
      <div class="handle-btns"><button class="btn sm" data-up="${i}" title="Move up">↑</button><button class="btn sm" data-dn="${i}" title="Move down">↓</button><button class="btn sm danger" data-rm="${i}" title="Remove">✕</button></div></div><div data-le="${i}"></div></div>`).join('') || '<p class="muted">No lessons yet.</p>';
    draft.lessons.forEach((l, i) => { eds.push(mdEditor($(`[data-le="${i}"]`), Lonly(l.body), { rows: 10 })); showOther($(`[data-le="${i}"]`), l.body); });
    const mv = (i, d) => { syncLessons(); const j = i + d; if (j < 0 || j >= draft.lessons.length) return; [draft.lessons[i], draft.lessons[j]] = [draft.lessons[j], draft.lessons[i]]; drawLessons(); };
    $$('[data-up]').forEach(b => b.onclick = () => mv(+b.dataset.up, -1));
    $$('[data-dn]').forEach(b => b.onclick = () => mv(+b.dataset.dn, 1));
    $$('[data-rm]').forEach(b => b.onclick = () => { syncLessons(); draft.lessons.splice(+b.dataset.rm, 1); drawLessons(); });
  };
  const syncQs = () => $$('[data-qi]').forEach(box => {
    const q = draft.exam.questions[+box.dataset.qi];
    q.text = setL(q.text, $('[data-qt]', box).value);
    q.options = q.type === 'truefalse' ? truefalse : $$('[data-ot]', box).map((x, k) => setL(q.options[k], x.value));
    q.answer = $$('[data-oc]', box).map((x, k) => x.checked ? k : -1).filter(k => k >= 0);
  });
  const drawQs = () => {
    $('#qs').innerHTML = draft.exam.questions.map((q, i) => `<div class="builder-item" data-qi="${i}">
      <div class="row" style="margin-bottom:10px"><span class="pill">Q${i + 1}</span>
        <select data-qtype style="width:auto">${opts([['single', 'One correct answer'], ['multi', 'Several correct answers'], ['truefalse', 'True / False']], q.type)}</select>
        <span style="flex:1"></span><button class="btn sm danger" data-qrm>Remove</button></div>
      <input type="text" data-qt value="${esc(Lonly(q.text))}" data-other="${esc(otherText(q.text))}" placeholder="Type the question…">
      <div style="margin-top:10px">${(q.type === 'truefalse' ? truefalse : q.options).map((o, k) => `<div class="row" style="margin-top:6px">
        <input type="${q.type === 'multi' ? 'checkbox' : 'radio'}" name="qa${i}" data-oc ${q.answer.includes(k) ? 'checked' : ''} title="Correct answer" style="accent-color:var(--ok)">
        <input type="text" data-ot value="${esc(q.type === 'truefalse' ? L(o) : Lonly(o))}" data-other="${esc(otherText(o))}" ${q.type === 'truefalse' ? 'readonly' : ''} placeholder="Answer option" style="flex:1">
        ${q.type !== 'truefalse' ? '<button class="btn ghost sm" data-orm title="Remove option">✕</button>' : ''}</div>`).join('')}
      ${q.type !== 'truefalse' ? '<button class="btn ghost sm" data-oadd style="margin-top:6px">+ Add option</button>' : ''}
      <div class="muted small" style="margin-top:6px">Tick the correct answer${q.type === 'multi' ? 's' : ''}.</div></div>`).join('') || '<p class="muted">No questions yet – a course without questions is completed by reading every lesson.</p>';
    $$('[data-qi]').forEach(box => {
      const i = +box.dataset.qi, q = draft.exam.questions[i];
      $('[data-qtype]', box).onchange = e => { syncQs(); q.type = e.target.value; if (q.type === 'truefalse') { q.options = truefalse; q.answer = [0]; } else if (q.options.length < 2) q.options = ['', '']; if (q.type === 'single') q.answer = q.answer.slice(0, 1); drawQs(); };
      $('[data-qrm]', box).onclick = () => { syncQs(); draft.exam.questions.splice(i, 1); drawQs(); };
      $('[data-oadd]', box) && ($('[data-oadd]', box).onclick = () => { syncQs(); q.options.push(''); drawQs(); });
      $$('[data-orm]', box).forEach((b, k) => b.onclick = () => { syncQs(); q.options.splice(k, 1); q.answer = q.answer.filter(x => x !== k).map(x => x > k ? x - 1 : x); drawQs(); });
    });
  };
  $('#addL').onclick = () => { syncLessons(); draft.lessons.push({ id: '', title: setL('', t('Lesson') + ' ' + (draft.lessons.length + 1)), body: '' }); drawLessons(); };
  $('#addQ').onclick = () => { syncQs(); draft.exam.questions.push({ id: '', text: '', type: 'single', options: ['', '', ''], answer: [0] }); drawQs(); };
  drawLessons(); drawQs();
  $('#save').onclick = act(async () => {
    syncLessons(); syncQs();
    const bad = draft.exam.questions.findIndex(q => L(q.text) && !q.answer.length);
    if (bad >= 0) throw new Error(t('Question {0} has no correct answer ticked', bad + 1));
    const body = { title: setL(c.title, $('#ct').value), description: setL(c.description, $('#cd').value), departments: deps.value, published: $('#cpub').checked, mandatory: $('#cman').checked, validMonths: +$('#cval').value, noDaily: $('#cnd').checked, cover, lessons: draft.lessons, exam: { passMark: +$('#pm').value, drawCount: +$('#dc').value, retakeWaitMins: +$('#rw').value, questions: draft.exam.questions } };
    const r = cid ? await PUT('/api/courses/' + cid, body) : await POST('/api/courses', body);
    toast('Course saved'); location.hash = '#/learning/' + r.id;
  });
  $('#del') && ($('#del').onclick = act(async () => { if (await confirmBox('Delete course?', 'The course and its lessons will be deleted. Past results remain in statistics until removed.')) { await DEL('/api/courses/' + cid); location.hash = '#/learning'; } }));
}

/* ---------------- THREADS ---------------- */
route('threads', async (page, tid) => {
  if (tid) return threadView(page, tid);
  const list = await GET('/api/threads');
  let cat = '';
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>Threads</h1><p>Ask questions, share tips and hand over between shifts.</p></div>${can('threads.post') ? '<button class="btn primary" id="nt" data-tour="thread-new">+ New thread</button>' : ''}</div>
    <div class="tabs" id="tc" style="margin-bottom:16px"></div><div id="tl"></div></div>`;
  const cats = ['', ...S.settings.threadCategories];
  const draw = () => {
    $('#tc').innerHTML = cats.map(c => `<button class="${c === cat ? 'on' : ''}" data-c="${esc(c)}">${esc(c || 'All')}</button>`).join('');
    $$('#tc button').forEach(b => b.onclick = () => { cat = b.dataset.c; draw(); });
    const l = list.filter(t => !cat || t.category === cat);
    $('#tl').innerHTML = l.length ? `<div class="list">${l.map(t => `<a class="li" href="#/threads/${t.id}"><div class="avatar">${initials(t.authorName)}</div>
      <div class="grow"><div class="t">${t.pinned ? '' : ''}${t.locked ? '' : ''}${esc(t.title)}</div><div class="s">${esc(t.authorName)} · ${ago(t.createdAt)}${t.category ? ' · ' + esc(t.category) : ''}${multiHotel() ? ' · ' + esc(t.hotelName || tr('All hotels')) : ''}</div></div>
      <div style="text-align:right"><b>${t.replies}</b><div class="muted small">${t.replies === 1 ? tr('reply') : tr('replies')}</div></div></a>`).join('')}</div>` : emptyState('No threads here yet', 'Start the conversation!');
  };
  draw();
  $('#nt') && ($('#nt').onclick = () => {
    modal('New thread', `<div class="stack"><label class="f"><span>Title</span><input type="text" id="nt-t"></label>
      ${multiHotel() && S.hotel !== '*' ? `<label class="toggle"><input type="checkbox" id="nt-all"> ${t('Visible in all hotels (e.g. Shiji questions)')}</label>` : ''}
      <label class="f"><span>Category</span><select id="nt-c">${opts(S.settings.threadCategories, cat || S.settings.threadCategories[0])}</select></label>
      <label class="f"><span>Message</span><textarea id="nt-b" rows="6"></textarea><small>You can use **bold**, lists and links.</small></label></div>`,
    { actions: [{ label: 'Cancel' }, { label: 'Post', primary: true, onClick: async b => { const t = await POST('/api/threads', { title: $('#nt-t', b).value, category: $('#nt-c', b).value, body: $('#nt-b', b).value, allHotels: !!$('#nt-all', b)?.checked }); location.hash = '#/threads/' + t.id; } }] });
  });
});

async function threadView(page, tid) {
  const t = await GET('/api/threads/' + tid);
  page.innerHTML = `<div class="page narrow">
    <div class="crumbs"><a href="#/threads">Threads</a>${t.category ? ' / ' + esc(t.category) : ''}</div>
    <div class="page-head"><div><h1>${t.pinned ? '' : ''}${esc(t.title)}</h1></div>
      ${can('threads.moderate') ? `<div class="row"><button class="btn sm" id="pin">${t.pinned ? 'Unpin' : 'Pin'}</button><button class="btn sm" id="lock">${t.locked ? 'Unlock' : 'Lock'}</button><button class="btn sm danger" id="tdel">Delete</button></div>` : ''}</div>
    <div>${t.posts.map((p, i) => `<div class="post"><div class="avatar">${initials(p.authorName)}</div><div class="body">
      <div class="meta"><b>${esc(p.authorName)}</b> · ${fmtTime(p.createdAt)}${i > 0 && (p.mine || can('threads.moderate')) ? ` · <a href="javascript:void 0" data-rm="${p.id}">${tr('delete')}</a>` : ''}</div><div class="md">${md(p.body)}</div></div></div>`).join('')}</div>
    ${!can('threads.post') ? '' : t.locked && !can('threads.moderate') ? '<div class="empty">This thread is locked.</div>' : `<div class="card" style="margin-top:14px"><textarea id="rb" rows="4" placeholder="Write a reply…"></textarea><div class="row" style="justify-content:flex-end;margin-top:8px"><button class="btn primary" id="rp">Reply</button></div></div>`}
  </div>`;
  $('#rp') && ($('#rp').onclick = act(async () => { await POST(`/api/threads/${tid}/posts`, { body: $('#rb').value }); router(); }));
  $$('[data-rm]').forEach(a => a.onclick = act(async () => { if (await confirmBox('Delete reply?', 'This reply will be removed.')) { await DEL(`/api/threads/${tid}/posts/${a.dataset.rm}`); router(); } }));
  if (can('threads.moderate')) {
    $('#pin').onclick = act(async () => { await PUT('/api/threads/' + tid, { pinned: !t.pinned }); router(); });
    $('#lock').onclick = act(async () => { await PUT('/api/threads/' + tid, { locked: !t.locked }); router(); });
    $('#tdel').onclick = act(async () => { if (await confirmBox('Delete thread?', 'The thread and all replies will be removed.')) { await DEL('/api/threads/' + tid); location.hash = '#/threads'; } });
  }
}
