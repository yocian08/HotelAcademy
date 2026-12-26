/* Manager portal pages: training dashboard, progress / person report, competency matrix,
   daily trainee task lists, reports (CSV) and audit log. */

const COMP_STATUS = {
  not_started: { label: 'Not started', cls: '', ico: '○' },
  in_training: { label: 'In training', cls: 'accent', ico: '◔' },
  supervised: { label: 'Practised under supervision', cls: 'accent', ico: '◑' },
  pending: { label: 'Assessment pending', cls: 'warn', ico: '…' },
  approved: { label: 'Approved', cls: 'ok', ico: '✓' },
  retraining: { label: 'Retraining required', cls: 'bad', ico: '↺' },
};
const QUAL_STATUS = {
  in_training: { label: 'In training', cls: 'accent' },
  awaiting_approval: { label: 'Awaiting manager approval', cls: 'warn' },
  approved: { label: 'Qualified', cls: 'ok' },
  approved_outdated: { label: 'Qualified – training expired', cls: 'bad' },
};
const compPill = s => `<span class="pill ${COMP_STATUS[s].cls}">${COMP_STATUS[s].ico} ${esc(t(COMP_STATUS[s].label))}</span>`;
const qualPill = q => `<span class="pill ${QUAL_STATUS[q.status].cls}">${esc(t(QUAL_STATUS[q.status].label))}</span>`;
const COURSE_STATUS = { open: ['Not started', ''], in_progress: ['In progress', 'accent'], passed: ['Passed', 'ok'], expired: ['Expired', 'bad'] };

/* ---------------- training dashboard (shown on the statistics page) ---------------- */
function trainingDashboard(d) {
  const k = d.totals;
  return `<div class="grid c4">
    ${[['Employees', k.employees], ['Active trainees', k.trainees], ['Qualified', k.qualified], ['Modules completed', k.modulesCompleted], ['Modules outstanding', k.modulesOutstanding],
      ['Average best exam score', k.avgBest === null ? '–' : k.avgBest + ' %'], ['Competencies approved', k.practicalApproved], ['Practical records signed', k.practicalRecords], ['Open daily task lists', k.openDaily]]
      .map(([l, v]) => `<div class="card kpi"><div class="l">${t(l)}</div><div class="v">${v}</div></div>`).join('')}
  </div>
  <div class="grid c2 section">
    <div class="card"><div class="card-head"><h3>${t('Awaiting manager approval')}</h3><span class="pill warn">${d.awaitingApproval.length}</span></div>
      ${d.awaitingApproval.length ? `<div class="list">${d.awaitingApproval.map(p => `<a class="li" href="#/progress/${p.userId}"><div class="grow t">${esc(p.name)}</div><span class="muted small">${esc(p.department || '')}</span></a>`).join('')}</div>` : `<p class="muted">${t('Nobody is waiting.')}</p>`}
      ${d.pendingAssessments.length ? `<h3 style="margin:14px 0 8px">${t('Assessments pending')}</h3><div class="list">${d.pendingAssessments.map(p => `<a class="li" href="#/progress/${p.userId}"><div class="grow"><div class="t">${esc(p.name)}</div><div class="s">${esc(L(p.title))}</div></div></a>`).join('')}</div>` : ''}</div>
    <div class="card"><div class="card-head"><h3>${t('Expiring or expired training')}</h3><span class="pill ${d.expiring.length ? 'bad' : ''}">${d.expiring.length}</span></div>
      ${d.expiring.length ? `<div class="list">${d.expiring.slice(0, 12).map(e => `<a class="li" href="#/progress/${e.userId}"><div class="grow"><div class="t">${esc(e.name)}</div><div class="s">${esc(L(e.title))}</div></div><span class="pill ${e.expired || new Date(e.expiresAt) < new Date() ? 'bad' : 'warn'}">${fmtDate(e.expiresAt)}</span></a>`).join('')}</div>` : `<p class="muted">${t('Nothing expires in the next 30 days.')}</p>`}</div>
  </div>
  ${d.departments.length ? `<div class="section"><h2 style="margin-bottom:12px">${t('Department completion')}</h2><div class="grid c3">${d.departments.map(x => `<div class="card"><div class="row between"><b>${esc(x.department)}</b><span class="muted small">${t('{0} of {1} qualified', x.qualified, x.people)}</span></div><div style="margin-top:10px">${progressBar(x.pct, x.pct === 100)}</div><div class="muted small" style="margin-top:4px">${x.pct} %</div></div>`).join('')}</div></div>` : ''}`;
}

/* ---------------- MY PROGRESS / PERSON REPORT ---------------- */
route('progress', async (page, uid) => {
  const r = await GET('/api/academy/person/' + (uid || 'me'));
  const self = r.user.id === S.me.id;
  const q = r.qualification;
  const canSign = can('competencies.signoff') && !self;
  page.innerHTML = `<div class="page">
    <div class="crumbs">${uid && !self ? `<a href="#/people">${t('People')}</a> / ` : ''}${esc(r.user.name)}</div>
    <div class="page-head"><div><h1>${self ? t('My progress') : esc(r.user.name)}</h1><p>${esc(r.user.department || '')} · ${esc(t(ROLE_NAMES[r.user.role] || r.user.role))}${r.user.startDate ? ' · ' + t('started {0}', fmtDate(r.user.startDate)) : ''}</p></div>
      <div class="row no-print">${can('reports.view') ? `<a class="btn" href="${fileUrl('/api/reports/people.csv?userId=' + r.user.id)}">CSV</a>` : ''}<button class="btn" data-act="print">${t('Print')}</button></div></div>
    <div class="card" style="margin-bottom:18px"><div class="row between"><div class="row">${qualPill(q)}<span class="muted small">${t('{0} of {1} competencies approved · {2} of {3} mandatory courses passed', q.compsDone, q.compsTotal, q.coursesDone, q.coursesTotal)}</span></div><b>${q.pct} %</b></div>
      <div style="margin-top:10px">${progressBar(q.pct, q.status === 'approved')}</div>
      ${q.approvedAt ? `<p class="muted small" style="margin:8px 0 0">${t('Qualification approved by {0} on {1}', esc(q.approvedBy), fmtDate(q.approvedAt))}${q.note ? ' – ' + esc(q.note) : ''}</p>` : ''}
      ${isQualifier() && !self ? `<div class="row no-print" style="margin-top:12px">${q.status === 'approved' || q.status === 'approved_outdated' ? `<button class="btn danger sm" id="q-revoke">${t('Withdraw qualification')}</button>` : `<button class="btn primary sm" id="q-approve" ${q.ready ? '' : 'title="' + esc(t('Not all requirements are complete yet')) + '"'}>${t('Approve qualification')}</button>`}</div>` : ''}
      <p class="muted small" style="margin:10px 0 0">${t('A completed online lesson never counts as practical approval – competencies are signed off by a trainer.')}</p></div>

    <div class="section"><h2 style="margin-bottom:12px">${t('Competencies')}</h2>
      ${r.competencies.length ? `<div class="list">${r.competencies.filter(c => c.required || c.status !== 'not_started').map(c => `<div class="li" ${canSign ? `data-comp="${c.compId}" style="cursor:pointer"` : ''}>
        <div class="grow"><div class="t">${esc(L(c.title))}</div><div class="s">${c.by ? t('{0} · {1}', esc(c.by), fmtDate(c.at)) : ''}${c.note ? ' · ' + esc(c.note) : ''}${c.expiresAt ? ' · ' + t('valid until {0}', fmtDate(c.expiresAt)) : ''}</div></div>
        ${c.expiring ? `<span class="pill warn">${t('Expires soon')}</span>` : ''}${compPill(c.status)}</div>`).join('')}</div>` : `<p class="muted">${t('No competencies defined yet.')}</p>`}</div>

    <div class="section"><h2 style="margin-bottom:12px">${t('Courses & exams')}</h2>${r.privacy ? `<p class="muted small">${t('Works-council mode: scores and attempts are only visible to the person.')}</p>` : ''}
      <div class="tbl-wrap"><table class="tbl"><thead><tr><th>${t('Course')}</th><th>${t('Status')}</th><th>${t('Best score')}</th><th>${t('Attempts')}</th><th>${t('Passed on')}</th><th>${t('Valid until')}</th></tr></thead><tbody>
      ${r.courses.map(c => `<tr><td><a href="#/learning/${c.courseId}">${esc(L(c.title))}</a> ${c.required ? `<span class="pill accent">${t('Mandatory')}</span>` : ''}</td><td><span class="pill ${COURSE_STATUS[c.status][1]}">${t(COURSE_STATUS[c.status][0])}</span>${c.expiring ? ` <span class="pill warn">${t('Expires soon')}</span>` : ''}</td>
        <td>${c.best == null ? '–' : c.best + ' %'}</td><td>${c.attempts ?? '–'}</td><td>${c.passedAt ? `${fmtDate(c.passedAt)} <a class="small no-print" target="_blank" href="${certUrl(c.courseId, self ? '' : r.user.id)}" title="${esc(t('Certificate (PDF)'))}">PDF</a>` : '–'}</td><td>${c.expiresAt ? fmtDate(c.expiresAt) : '–'}</td></tr>`).join('')}</tbody></table></div></div>

    <div class="grid c2 section">
      <div class="card"><div class="card-head"><h3>${t('Daily tasks')}</h3>${isTrainer() && !self ? `<a class="btn sm no-print" href="#/daily/new?u=${r.user.id}">+ ${t('New')}</a>` : ''}</div>
        ${r.dailyTasks.length ? `<div class="list">${r.dailyTasks.slice(0, 10).map(d => `<a class="li" href="#/daily/${d.id}"><div class="grow"><div class="t">${fmtDate(d.date)} · ${esc(d.objective.slice(0, 60) || t('Task list'))}</div><div class="s">${t('{0} of {1} done', d.tasks.filter(x => x.done).length, d.tasks.length)} · ${esc(d.trainerName)}</div></div>${d.approvedAt ? `<span class="pill ok">✓ ${t('Approved')}</span>` : d.submittedAt ? `<span class="pill warn">${t('Submitted')}</span>` : `<span class="pill">${t('Open')}</span>`}</a>`).join('')}</div>` : `<p class="muted">${t('No task lists yet.')}</p>`}</div>
      <div class="card"><div class="card-head"><h3>${t('Practical records & sign-offs')}</h3></div>
        ${r.practical.length ? `<div class="list">${r.practical.slice(0, 12).map(p => `<a class="li" href="${fileUrl('/api/submissions/' + p.id + '/pdf')}" target="_blank"><div class="grow"><div class="t">${esc(p.title)}</div><div class="s">${fmtDate(p.date)} · ${esc(p.signedName)}</div></div>${p.trainer ? `<span class="pill warn">${t('Trainer')}</span>` : ''}<span class="pill">PDF</span></a>`).join('')}</div>` : `<p class="muted">${t('Nothing signed yet.')}</p>`}</div>
    </div>
    <div class="section"><h2 style="margin-bottom:12px">${t('Practice screen')}</h2>
      ${(r.drills || []).length ? `<div class="list">${r.drills.map(x => `<div class="li"><div class="grow"><div class="t">${esc(L(x.title))}</div><div class="s">${x.last.ref ? `${esc(prRefLabel(x.ref))}: <code>${esc(x.last.ref)}</code> · ` : ''}${fmtTime(x.last.at)}${x.last.review?.note ? ' · ' + esc(x.last.review.note) : ''}</div></div>${prReview(x.last)}</div>`).join('')}</div>${can('people.view') ? `<p class="small"><a href="#/practice/team">${t('Check the team')} →</a></p>` : ''}` : `<p class="muted">${t('No exercises done yet.')}</p>`}</div>
    <div class="section"><h2 style="margin-bottom:12px">${t('Read confirmations')}</h2>
      ${r.reads.length ? `<div class="list">${r.reads.map(x => `<div class="li"><div class="grow">${esc(L(x.title))}</div>${x.required ? `<span class="pill warn">${t('Must read')}</span>` : ''}<span class="muted small">${fmtTime(x.at)}</span></div>`).join('')}</div>` : `<p class="muted">${t('No pages confirmed yet.')}</p>`}</div>
  </div>`;
  $$('[data-comp]', page).forEach(el => el.onclick = () => compDialog(r.user, el.dataset.comp, r.competencies.find(c => c.compId === el.dataset.comp)));
  $('#q-approve') && ($('#q-approve').onclick = act(async () => {
    const ok = await modal(t('Approve qualification'), `<div class="stack"><p style="margin:0">${t('{0} may then work independently in the approved role.', esc(r.user.name))}</p>
      ${q.ready ? '' : `<div class="help">${t('Not all required competencies and mandatory courses are complete. Approve anyway only for a documented exception.')}</div>`}
      <label class="f"><span>${t('Note (optional)')}</span><input type="text" id="q-note"></label></div>`,
      { actions: [{ label: 'Cancel' }, { label: 'Approve qualification', primary: true, onClick: async b => { await POST('/api/qualification/' + r.user.id, { note: $('#q-note', b).value, override: !q.ready }); } }] });
    if (ok) { toast(t('Saved')); router(); }
  }));
  $('#q-revoke') && ($('#q-revoke').onclick = act(async () => {
    if (await confirmBox(t('Withdraw qualification?'), t('{0} will be shown as in training again.', r.user.name), t('Withdraw'))) { await POST('/api/qualification/' + r.user.id, { revoke: true }); router(); }
  }));
});

/** Change one competency status (trainer sign-off), with history. */
async function compDialog(user, compId, cur) {
  const hist = await GET(`/api/competency-records/${user.id}/${compId}`);
  const p = modal(`${user.name} · ${L(cur.title)}`, `<div class="stack">
    <label class="f"><span>${t('Status')}</span><select id="cs-s">${opts(Object.keys(COMP_STATUS).map(k => [k, t(COMP_STATUS[k].label)]), cur.status)}</select></label>
    <label class="f"><span>${t('Note / feedback')}</span><textarea id="cs-n" rows="3" placeholder="${esc(t('What was observed? What still needs practice?'))}"></textarea></label>
    <p class="muted small" style="margin:0">${t('Your name, the date and time are recorded with every change.')}</p>
    ${hist.length ? `<details><summary class="muted small" style="cursor:pointer">${t('History')} (${hist.length})</summary><div class="list" style="margin-top:8px">${hist.map(h => `<div class="li"><div class="grow"><div class="t">${compPill(h.status)}</div><div class="s">${esc(h.byName)} · ${fmtTime(h.at)}${h.note ? ' · ' + esc(h.note) : ''}</div></div></div>`).join('')}</div></details>` : ''}</div>`,
  { actions: [{ label: 'Cancel' }, { label: 'Save', primary: true, onClick: async b => { await PUT('/api/competency-records', { userId: user.id, compId, status: $('#cs-s', b).value, note: $('#cs-n', b).value }); } }] });
  if (await p) { toast(t('Saved')); router(); }
}

/* ---------------- COMPETENCY MATRIX ---------------- */
let matrixDep = null;
route('competencies', async page => {
  if (!can('competencies.signoff', 'people.view')) return (location.hash = '#/home');
  if (matrixDep === null) matrixDep = S.me.department && S.settings.departments.includes(S.me.department) && S.me.department !== 'Hausleitung' ? S.me.department : '';
  const m = await GET('/api/competency-matrix?department=' + encodeURIComponent(matrixDep));
  page.innerHTML = `<div class="page" style="max-width:none">
    <div class="page-head"><div><h1>${t('Competencies')}</h1><p>${t('Each employee\'s competency record. Click a cell to sign off or change a status – trainers sign off, the hotel manager approves the final qualification.')}</p></div>
      ${isEditor() ? `<button class="btn" id="cm-manage">${t('Manage competencies')}</button>` : ''}</div>
    <div class="row between" style="margin-bottom:14px"><div class="tabs">${['', ...S.settings.departments].map(d => `<button data-d="${esc(d)}" class="${d === matrixDep ? 'on' : ''}">${esc(d || t('All'))}</button>`).join('')}</div>
      <div class="row small muted">${Object.values(COMP_STATUS).map(s => `<span>${s.ico} ${esc(t(s.label))}</span>`).join(' · ')}</div></div>
    ${!m.comps.length ? emptyState(t('No competencies yet'), t('Add the skills people must be signed off for, e.g. “Check-in” or “Night audit”.'), isEditor() ? `<button class="btn primary" data-act="click" data-target="cm-manage">${t('Manage competencies')}</button>` : '')
    : !m.rows.length ? emptyState(t('Nobody in this department'), '') :
    `<div class="tbl-wrap"><table class="tbl matrix"><thead><tr><th style="min-width:180px">${t('Employee')}</th><th>${t('Qualification')}</th>${m.comps.map(c => `<th title="${esc(L(c.title))}"><div class="vhead">${esc(L(c.title))}</div></th>`).join('')}</tr></thead><tbody>
      ${m.rows.map(r => `<tr><td><a href="#/progress/${r.user.id}"><b>${esc(r.user.name)}</b></a><div class="muted small">${esc(r.user.department || '')}</div></td><td>${qualPill(r.qualification)}<div class="muted small">${r.qualification.pct} %</div></td>
        ${r.cells.map(c => `<td class="cell ${COMP_STATUS[c.status].cls} ${c.required ? '' : 'opt'}" data-u="${r.user.id}" data-c="${c.compId}" title="${esc(L(c.title) + ' – ' + t(COMP_STATUS[c.status].label) + (c.by ? ' · ' + c.by + ' ' + fmtDate(c.at) : '') + (c.required ? '' : ' · ' + t('not required for this department')))}">${c.expiring ? '!' : COMP_STATUS[c.status].ico}</td>`).join('')}</tr>`).join('')}
    </tbody></table></div>`}
  </div>`;
  $$('[data-d]', page).forEach(b => b.onclick = () => { matrixDep = b.dataset.d; router(); });
  if (can('competencies.signoff')) $$('td.cell', page).forEach(td => td.onclick = () => {
    const row = m.rows.find(r => r.user.id === td.dataset.u);
    if (row.user.id === S.me.id && !isAdmin()) return toast(t("You can't sign off your own competencies"), true);
    compDialog(row.user, td.dataset.c, row.cells.find(c => c.compId === td.dataset.c));
  });
  $('#cm-manage') && ($('#cm-manage').onclick = () => manageCompetencies(m.comps));
});

async function manageCompetencies(comps) {
  const list = deepCopy(comps);
  const draw = host => {
    host.innerHTML = `<div class="help" style="margin-bottom:12px" data-notr>${LANG() === 'de' ? 'Titel werden in der aktuellen Sprache (Deutsch) gespeichert.' : 'Titles are saved in the current language (English).'}</div>` +
      list.map((c, k) => `<div class="builder-item" data-k="${k}"><div class="row"><input type="text" data-t value="${esc(Lonly(c.title))}" placeholder="${esc(otherText(c.title) || t('e.g. Check-in'))}" style="flex:1">
        <label class="row small">${t('Valid for')} <input type="number" data-v min="0" max="120" value="${c.validMonths || 0}" style="width:64px"> ${t('months')}</label><button class="btn ghost sm" data-rm>✕</button></div>
        <div data-dep style="margin-top:8px"></div></div>`).join('') + `<button class="btn sm" id="cm-add" style="margin-top:10px">+ ${t('Add competency')}</button>
        <p class="muted small">${t('Departments: leave empty = required for everyone. Valid for 0 = never expires.')}</p>`;
    const chips = [];
    $$('[data-k]', host).forEach(el => { const c = list[+el.dataset.k]; chips.push(chipSelect($('[data-dep]', el), S.settings.departments, c.departments || [])); });
    host._chips = chips;
    $$('[data-rm]', host).forEach((b, k) => b.onclick = () => { sync(host); list.splice(k, 1); draw(host); });
    $('#cm-add', host).onclick = () => { sync(host); list.push({ title: '', departments: [], validMonths: 0 }); draw(host); };
  };
  const sync = host => $$('[data-k]', host).forEach((el, k) => { list[k].title = setL(list[k].title, $('[data-t]', el).value); list[k].validMonths = +$('[data-v]', el).value; list[k].departments = host._chips[k].value; list[k].order = k; });
  const p = modal(t('Manage competencies'), '<div id="cm-body"></div>', { wide: true, actions: [{ label: 'Cancel' }, { label: 'Save', primary: true, onClick: async b => {
    const host = $('#cm-body', b); sync(host);
    const keep = list.filter(c => L(c.title).trim());
    for (const c of comps.filter(c => !keep.some(k => k.id === c.id))) await DEL('/api/competencies/' + c.id);
    for (const c of keep) c.id ? await PUT('/api/competencies/' + c.id, c) : await POST('/api/competencies', c);
  } }] });
  draw($('#cm-body', modal.last));
  if (await p) { toast(t('Saved')); router(); }
}

/* ---------------- DAILY TRAINEE TASK LISTS ---------------- */
route('daily', async (page, did) => {
  if (did === 'new') return dailyNew(page);
  if (did) return dailyView(page, did);
  const qs = new URLSearchParams(location.hash.split('?')[1] || '');
  const people = isTrainer() ? await users() : [];
  const f = { userId: qs.get('u') || '', open: '' };
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>${t('Daily tasks')}</h1><p>${isTrainer() ? t('Plan each trainee\'s training day: objective, practical tasks, your feedback and approval.') : t('Your training tasks for each day. Tick what you did, write what you learned and submit it to your trainer.')}</p></div>
      ${isTrainer() ? `<a class="btn primary" href="#/daily/new">+ ${t('New task list')}</a>` : ''}</div>
    ${isTrainer() ? `<div class="row" style="margin-bottom:14px"><select id="df-u" style="width:auto">${opts(people.map(u => [u.id, u.name]), f.userId, t('All trainees'))}</select><label class="toggle"><input type="checkbox" id="df-o"> ${t('Only not yet approved')}</label></div>` : ''}
    <div id="dl"></div></div>`;
  const load = act(async () => {
    const list = await GET('/api/daily?' + new URLSearchParams(Object.entries(f).filter(([, v]) => v)));
    $('#dl').innerHTML = list.length ? `<div class="list">${list.map(d => `<a class="li" href="#/daily/${d.id}"><div class="avatar">${initials(d.userName)}</div>
      <div class="grow"><div class="t">${fmtDate(d.date)}${d.shift ? ' · ' + esc(d.shift) : ''} · ${esc(d.userName)}</div><div class="s">${esc(d.objective.length > 120 ? d.objective.slice(0, 120) + '…' : d.objective)}</div><div class="s">${t('{0} of {1} done', d.tasks.filter(x => x.done).length, d.tasks.length)}</div></div>
      ${d.approvedAt ? `<span class="pill ok">✓ ${t('Approved')}</span>` : d.submittedAt ? `<span class="pill warn">${t('Submitted')}</span>` : `<span class="pill">${t('Open')}</span>`}</a>`).join('')}</div>`
      : emptyState(t('No task lists yet'), isTrainer() ? t('Create one for a trainee’s next shift.') : t('Your trainer will add your daily tasks here.'));
  });
  $('#df-u') && ($('#df-u').onchange = e => { f.userId = e.target.value; load(); });
  $('#df-o') && ($('#df-o').onchange = e => { f.open = e.target.checked ? '1' : ''; load(); });
  load();
});

async function dailyNew(page) {
  if (!isTrainer()) return (location.hash = '#/daily');
  const qs = new URLSearchParams(location.hash.split('?')[1] || '');
  const people = (await users()).filter(u => u.id !== S.me.id);
  page.innerHTML = `<div class="page narrow">
    <div class="crumbs"><a href="#/daily">${t('Daily tasks')}</a> / ${t('New task list')}</div>
    <div class="stack">
      <div class="form-grid"><label class="f"><span>${t('Trainee')}</span><select id="dn-u">${opts(people.map(u => [u.id, u.name + (u.department ? ' · ' + u.department : '')]), qs.get('u') || '', '— choose —')}</select></label>
      <label class="f"><span>${t('Date')}</span><input type="date" id="dn-d" value="${today()}"></label></div>
      <label class="f"><span>${t('Shift')}</span><select id="dn-s">${opts(S.settings.shifts, '', '— choose —')}</select></label>
      <label class="f"><span>${t('Objective – what must be learned today?')}</span><textarea id="dn-o" rows="2" placeholder="${esc(t('e.g. Complete check-ins independently, including registration and payment.'))}"></textarea></label>
      <label class="f"><span>${t('Practical tasks (one per line)')}</span><textarea id="dn-t" rows="7" placeholder="${esc(t('e.g.\nCheck in 3 guests under supervision\nRead SOP FO-002\nPost a deposit in the training environment'))}"></textarea></label>
    </div>
    <div class="sticky-save"><a class="btn" href="#/daily">Cancel</a><button class="btn primary" id="dn-save">${t('Create task list')}</button></div></div>`;
  $('#dn-save').onclick = act(async () => {
    const r = await POST('/api/daily', { userId: $('#dn-u').value, date: $('#dn-d').value, shift: $('#dn-s').value, objective: $('#dn-o').value,
      tasks: $('#dn-t').value.split('\n').map(x => ({ text: x.trim() })).filter(x => x.text) });
    location.hash = '#/daily/' + r.id;
  });
}

async function dailyView(page, did) {
  const d = await GET('/api/daily/' + did);
  const mine = d.userId === S.me.id;
  const asTrainer = isTrainer() && !mine;
  const locked = !!d.approvedAt;
  page.innerHTML = `<div class="page narrow">
    <div class="crumbs"><a href="#/daily">${t('Daily tasks')}</a> / ${fmtDate(d.date)}</div>
    <div class="page-head"><div><h1>${esc(d.userName)} · ${fmtDate(d.date)}</h1><p>${d.shift ? esc(d.shift) + ' · ' : ''}${esc(d.department || '')} · ${t('Trainer')}: ${esc(d.trainerName)}</p></div>
      <div class="row">${locked ? `<span class="pill ok">✓ ${t('Approved by {0}', esc(d.approvedByName))}</span>` : d.submittedAt ? `<span class="pill warn">${t('Submitted')}</span>` : `<span class="pill">${t('Open')}</span>`}</div></div>
    <div class="card stack"><h3>${t('Objective')}</h3>${asTrainer && !locked ? `<textarea id="dv-o" rows="2">${esc(d.objective)}</textarea>` : `<p style="margin:0">${esc(d.objective) || '–'}</p>`}</div>
    <div class="section"><h2 style="margin-bottom:10px">${t('Tasks')}</h2><div class="list">${d.tasks.map((x, k) => `<div class="check-item ${x.done ? 'done' : ''}"><input type="checkbox" data-k="${k}" ${x.done ? 'checked' : ''} ${locked ? 'disabled' : ''} id="dt-${k}"><label class="txt" for="dt-${k}">${esc(x.text)}</label></div>`).join('')}</div>
      ${asTrainer && !locked ? `<details style="margin-top:8px"><summary class="muted small" style="cursor:pointer">${t('Edit tasks')}</summary><textarea id="dv-t" rows="5" style="margin-top:6px">${esc(d.tasks.map(x => x.text).join('\n'))}</textarea></details>` : ''}</div>
    <div class="grid c2 section">
      <div class="card stack"><h3>${t('Employee reflection – what did I learn?')}</h3>${mine && !locked ? `<textarea id="dv-r" rows="5" placeholder="${esc(t('What went well? What do I still want to practise?'))}">${esc(d.reflection)}</textarea>` : `<p style="margin:0;white-space:pre-wrap">${esc(d.reflection) || '–'}</p>`}</div>
      <div class="card stack"><h3>${t('Trainer comments')}</h3>${asTrainer && !locked ? `<textarea id="dv-c" rows="5" placeholder="${esc(t('Feedback for the trainee'))}">${esc(d.trainerComment)}</textarea>` : `<p style="margin:0;white-space:pre-wrap">${esc(d.trainerComment) || '–'}</p>`}</div>
    </div>
    <div class="sticky-save">
      ${asTrainer && !locked ? `<button class="btn danger" id="dv-del">${t('Delete')}</button><button class="btn" id="dv-save">${t('Save')}</button><button class="btn primary" id="dv-ok">${t('Approve')}</button>` : ''}
      ${asTrainer && locked ? `<button class="btn" id="dv-reopen">${t('Reopen')}</button>` : ''}
      ${mine && !locked ? `<button class="btn" id="dv-save">${t('Save')}</button><button class="btn primary" id="dv-submit">${t('Submit to trainer')}</button>` : ''}
    </div></div>`;
  const done = () => $$('[data-k]', page).map(x => x.checked);
  $$('[data-k]', page).forEach(cb => cb.onchange = () => cb.closest('.check-item').classList.toggle('done', cb.checked));
  const body = extra => {
    const b = { done: done(), ...extra };
    if (mine) b.reflection = $('#dv-r').value;
    if (asTrainer) { b.objective = $('#dv-o').value; b.trainerComment = $('#dv-c').value; const tt = $('#dv-t'); if (tt && tt.value.trim() !== d.tasks.map(x => x.text).join('\n')) { const lines = tt.value.split('\n').map(x => x.trim()).filter(Boolean); b.tasks = lines.map(text => ({ text, done: !!d.tasks.find(x => x.text === text)?.done })); delete b.done; } }
    return b;
  };
  $('#dv-save') && ($('#dv-save').onclick = act(async () => { await PUT('/api/daily/' + did, body()); toast(t('Saved')); router(); }));
  $('#dv-submit') && ($('#dv-submit').onclick = act(async () => { await PUT('/api/daily/' + did, body({ submit: true })); toast(t('Submitted')); router(); }));
  $('#dv-ok') && ($('#dv-ok').onclick = act(async () => { await PUT('/api/daily/' + did, body({ approve: true })); toast(t('Approved')); router(); }));
  $('#dv-reopen') && ($('#dv-reopen').onclick = act(async () => { await PUT('/api/daily/' + did, { reopen: true }); router(); }));
  $('#dv-del') && ($('#dv-del').onclick = act(async () => { if (await confirmBox(t('Delete task list?'), t('This task list will be removed.'))) { await DEL('/api/daily/' + did); location.hash = '#/daily'; } }));
}

/* ---------------- REPORTS ---------------- */
route('reports', async page => {
  if (!can('reports.view')) return (location.hash = '#/home');
  let dep = '';
  const REPORTS = [
    ['people', 'Individual training report', 'One row per employee: qualification status, progress, competencies and mandatory courses.'],
    ['departments', 'Department report', 'Qualified employees and average progress per department.'],
    ['exams', 'Examination results', 'Every exam attempt with date, score and result.'],
    ['practical', 'Practical assessment records', 'All signed trainer checklists (practical assessments, training checklist, qualification record).'],
    ['outstanding', 'Outstanding training', 'Mandatory courses and competencies that are missing, expired or expiring.'],
    ['qualifications', 'Qualification history', 'Every competency sign-off and final qualification with who and when.'],
    ['acknowledgements', 'SOP acknowledgement records', 'Read confirmations of wiki pages and signed training acknowledgements.'],
    ['daily', 'Daily task lists', 'All trainee task lists with feedback, reflection and approval.'],
  ];
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>${t('Reports')}</h1><p>${t('Download reports as CSV files – they open directly in Excel. For one person, open People → Progress and use “Print”.')}</p></div></div>
    <div class="row" style="margin-bottom:16px"><span class="muted">${t('Department')}:</span><select id="rp-d" style="width:auto">${opts(S.settings.departments, '', 'All departments')}</select></div>
    <div class="grid c2" id="rp-list"></div></div>`;
  const draw = () => {
    $('#rp-list').innerHTML = REPORTS.map(([id, title, desc]) => `<div class="card"><h3>${t(title)}</h3><p>${t(desc)}</p>
      <a class="btn sm" style="margin-top:10px" href="${fileUrl('/api/reports/' + id + '.csv' + (dep ? '?department=' + encodeURIComponent(dep) : ''))}">${t('Download CSV')}</a></div>`).join('');
  };
  $('#rp-d').onchange = e => { dep = e.target.value; draw(); };
  draw();
});

/* ---------------- AUDIT LOG ---------------- */
const AUDIT_LABELS = [
  [/^POST \/api\/login$/, 'Signed in'], [/^POST \/api\/logout$/, 'Signed out'], [/^POST \/api\/setup$/, 'Set up the platform'],
  [/^POST \/api\/users$/, 'Added a person'], [/^PUT \/api\/users\//, 'Changed a person'], [/^POST \/api\/me\/password$/, 'Changed own password'],
  [/^PUT \/api\/settings$/, 'Changed settings'], [/^PUT \/api\/embed$/, 'Changed website & demo settings'], [/^POST \/api\/demo\/reset$/, 'Reset the demo'],
  [/^POST \/api\/templates\//, 'Loaded a template'], [/^POST \/api\/import$/, 'Imported content'],
  [/^POST \/api\/wiki$/, 'Created a wiki page'], [/^PUT \/api\/wiki\//, 'Edited a wiki page'], [/^DELETE \/api\/wiki\//, 'Deleted a wiki page'], [/^POST \/api\/wiki\/[^/]+\/read$/, 'Confirmed reading a page'],
  [/^POST \/api\/courses$/, 'Created a course'], [/^PUT \/api\/courses\//, 'Edited a course'], [/^DELETE \/api\/courses\//, 'Deleted a course'], [/^POST \/api\/courses\/[^/]+\/exam$/, 'Took an exam'],
  [/^POST \/api\/checklists$/, 'Created a checklist'], [/^PUT \/api\/checklists\//, 'Edited a checklist'], [/^DELETE \/api\/checklists\//, 'Deleted a checklist'], [/^POST \/api\/submissions$/, 'Signed off a checklist'], [/^PUT \/api\/submissions\//, 'Edited a signed checklist'],
  [/^(POST|PUT|DELETE) \/api\/paths/, 'Changed an onboarding plan'], [/^(POST|PUT|DELETE) \/api\/tours/, 'Changed a guided tour'],
  [/^PUT \/api\/competency-records$/, 'Changed a competency status'], [/^(POST|PUT|DELETE) \/api\/competencies/, 'Changed the competency list'], [/^POST \/api\/qualification\//, 'Approved or withdrew a qualification'],
  [/^POST \/api\/daily$/, 'Created a daily task list'], [/^PUT \/api\/daily\//, 'Updated a daily task list'], [/^DELETE \/api\/daily\//, 'Deleted a daily task list'],
  [/^POST \/api\/files$/, 'Uploaded a file'], [/^(POST|PUT|DELETE) \/api\/threads/, 'Posted or changed a thread'], [/^POST \/api\/onboarding\//, 'Ticked an onboarding task'],
];
route('audit', async page => {
  if (!can('audit.view')) return (location.hash = '#/home');
  let q = '';
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>${t('Audit log')}</h1><p>${t('Who changed what and when. Only the action is recorded, never the content. The latest 1,000 entries are shown.')}</p></div></div>
    <input type="search" id="au-q" placeholder="${esc(t('Search by name or action…'))}" style="max-width:360px;margin-bottom:14px"><div id="au-l"></div></div>`;
  const label = a => { const k = a.method + ' ' + a.path; const m = AUDIT_LABELS.find(([re]) => re.test(k)); return m ? t(m[1]) : k; };
  const load = act(async () => {
    const list = await GET('/api/audit' + (q ? '?q=' + encodeURIComponent(q) : ''));
    $('#au-l').innerHTML = list.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>${t('Time')}</th><th>${t('Person')}</th><th>${t('Action')}</th><th></th></tr></thead><tbody>
      ${list.map(a => `<tr><td style="white-space:nowrap">${fmtTime(a.at)}</td><td>${esc(a.userName || '–')}</td><td>${esc(label(a))} <span class="muted small" data-notr>${esc(a.path.replace(/^\/api\//, ''))}</span></td><td>${a.ok ? '' : `<span class="pill bad">${t('Failed')}</span>`}</td></tr>`).join('')}
      </tbody></table></div>` : emptyState(t('No entries'), '');
  });
  $('#au-q').oninput = e => { q = e.target.value; clearTimeout(load._t); load._t = setTimeout(load, 300); };
  load();
});
