/* Pages for managers/admins: statistics, people, onboarding plans, guided tours, settings */

/* ---------------- STATISTICS ---------------- */
route('stats', async page => {
  if (!can('dashboard.view')) return (location.hash = '#/home');
  const [d, dash, team] = await Promise.all([GET('/api/stats'), GET('/api/academy/dashboard'), GET('/api/checkins/team').catch(() => ({ rows: [] }))]);
  const maxDay = Math.max(1, ...d.days.map(x => x.count));
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>Training dashboard</h1><p>How training, reading and checklists are going across the team.</p></div><button class="btn no-print" data-act="print">Print</button></div>
    ${trainingDashboard(dash)}
    ${team.rows.length ? `<div class="section"><h2>${t('How the trainees are doing')}</h2><p class="muted" style="margin-top:-6px">${t('Daily check-in of each trainee: how they feel and how they get on with Shiji (1 = bad, 5 = very good). Low answers are at the top – have a short talk with them.')}</p>
      <div class="list">${team.rows.map(r => `<div class="li"><div class="grow"><div class="t">${esc(r.name)}${r.department ? ` <span class="muted small">· ${esc(r.department)}</span>` : ''}${r.last && r.last.low ? ` <span class="pill bad">${t('Have a talk')}</span>` : ''}</div>
        <div class="s">${r.last ? `${t('Feeling')} <b>${r.last.mood}/5</b> · ${pmsName(true)} <b>${r.last.shiji}/5</b> · ${esc(fmtDate(r.last.date))}${r.last.note ? ` · „${esc(r.last.note)}“` : ''}` : t('No check-in in the last 14 days')}</div></div>
        <button class="btn ghost sm" data-ci="${r.userId}">${t('History')}</button></div>`).join('')}</div></div>` : ''}
    <h2 class="section" style="margin-bottom:12px">${t('Activity')}</h2>
    <div class="grid c4">
      ${[['Active staff', d.totals.staff], ['Published courses', d.totals.courses], ['Wiki pages', d.totals.wiki], ['Signed checklists', d.totals.submissions], ['Threads', d.totals.threads]]
        .map(([l, v]) => `<div class="card kpi"><div class="l">${t(l)}</div><div class="v">${v}</div></div>`).join('')}
    </div>
    <div class="grid c2 section">
      <div class="card"><div class="card-head"><h3>Checklists signed – last 14 days</h3></div>
        <div class="cols">${d.days.map(x => `<div class="c" title="${fmtDate(x.day)}: ${x.count}"><b>${x.count || ''}</b><i style="height:${(x.count / maxDay) * 100}%"></i><span>${new Date(x.day + 'T12:00').getDate()}</span></div>`).join('')}</div></div>
      <div class="card"><div class="card-head"><h3>Required reading</h3></div>
        ${d.mustRead.length ? d.mustRead.map(w => `<div style="margin-bottom:12px"><div class="row between small"><a href="#/wiki/${w.id}">${esc(L(w.title))}</a><span class="muted">${w.read}/${w.of}</span></div>${progressBar(pct(w.read, w.of), w.read === w.of)}</div>`).join('') : '<p class="muted">No pages marked as required reading.</p>'}</div>
    </div>
    <div class="section"><h2>Courses</h2>
      ${d.courses.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Course</th><th>Completion</th><th>Passed</th><th>Started</th><th>Attempts</th><th>Avg score</th><th>Pass 1st try</th></tr></thead><tbody>
      ${d.courses.map(c => `<tr><td><a href="#/learning/${c.id}"><b>${esc(L(c.title))}</b></a></td><td style="min-width:140px">${progressBar(pct(c.passed, c.audience), c.passed >= c.audience && c.audience > 0)}<span class="muted small">${t('{0}% of {1} staff', pct(c.passed, c.audience), c.audience)}</span></td>
        <td>${c.passed}</td><td>${c.started}</td><td>${c.attempts}</td><td>${c.avgScore ?? '–'}${c.avgScore !== null ? '%' : ''}</td><td>${c.passed ? pct(c.firstTryPass, c.passed) + '%' : '–'}</td></tr>`).join('')}</tbody></table></div>` : emptyState('No published courses', '')}</div>
    ${d.hardest.length ? `<div class="section"><h2>Hardest exam questions</h2><p class="muted" style="margin-top:-6px">Questions answered wrong most often – maybe the lesson needs clearer wording.</p>
      <div class="list">${d.hardest.map(h => `<div class="li"><div class="grow"><div class="t">${esc(L(h.text))}</div><div class="s">${esc(L(h.course))}</div></div><span class="pill bad">${t('{0}× wrong', h.count)}</span></div>`).join('')}</div></div>` : ''}
    <div class="section"><div class="row between" style="margin-bottom:12px"><h2>People</h2><select id="pdep" style="width:auto">${opts(S.settings.departments, '', 'All departments')}</select></div><div id="ppl"></div></div>
  </div>`;
  const drawPeople = dep => {
    const list = d.people.filter(p => !dep || p.department === dep);
    $('#ppl').innerHTML = `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Name</th><th>Department</th><th>Started</th><th>Onboarding</th><th>Courses passed</th><th>Avg best score</th><th>Pages read</th><th>Checklists</th>${d.worksCouncil ? '' : `<th>${t('Last seen')}</th><th>${t('Last activity')}</th>`}</tr></thead><tbody>
      ${list.map(p => `<tr><td><div class="row" style="flex-wrap:nowrap"><div class="avatar" style="width:26px;height:26px;font-size:10px">${initials(p.name)}</div><b>${esc(p.name)}</b></div></td><td>${esc(p.department || '–')}</td><td>${fmtDate(p.startDate)}</td>
        <td style="min-width:120px">${p.onboarding === null ? '<span class="muted">No plan</span>' : progressBar(p.onboarding, p.onboarding === 100) + `<span class="muted small">${p.onboarding}%</span>`}</td>
        <td>${p.coursesPassed}</td><td>${p.avgBest ?? '–'}${p.avgBest !== null ? '%' : ''}</td><td>${p.wikiRead}</td><td>${p.checklists}</td>${d.worksCouncil ? '' : `<td class="small" style="white-space:nowrap">${p.lastSeen ? esc(ago(p.lastSeen)) : '<span class="muted">' + t('never') + '</span>'}</td>
        <td class="small" style="min-width:180px">${p.lastActivity ? `${esc(L(p.lastActivity))}<div class="muted">${esc(ago(p.lastActivity.at))}</div>` : '<span class="muted">–</span>'}</td>`}</tr>`).join('')}</tbody></table></div>`;
  };
  $('#pdep').onchange = e => drawPeople(e.target.value);
  drawPeople('');
  $$('[data-ci]').forEach(b => b.onclick = act(async () => {
    const h = await GET('/api/checkins?userId=' + encodeURIComponent(b.dataset.ci));
    modal(t('Check-ins of {0}', h.name), h.list.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>${t('Date')}</th><th>${t('Feeling')}</th><th>${pmsName(true)}</th><th>${t('Note')}</th></tr></thead><tbody>
      ${h.list.map(c => `<tr><td style="white-space:nowrap">${esc(fmtDate(c.date))}</td><td><span class="pill ${c.mood <= 2 ? 'bad' : c.mood >= 4 ? 'ok' : ''}">${c.mood}/5</span></td><td><span class="pill ${c.shiji <= 2 ? 'bad' : c.shiji >= 4 ? 'ok' : ''}">${c.shiji}/5</span></td><td class="small">${esc(c.note || '')}</td></tr>`).join('')}</tbody></table></div>`
      : `<p class="muted">${t('No check-ins yet.')}</p>`, { actions: [{ label: t('Close') }] });
  }));
});

/* ---------------- PEOPLE ---------------- */
route('people', async page => {
  if (!can('people.view', 'people.manage')) return (location.hash = '#/home');
  S.usersCache = null;
  const [list, paths, tfa] = await Promise.all([users(), GET('/api/paths'), can('people.manage') ? GET('/api/users/2fa').catch(() => ({})) : {}]);
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>People</h1><p>Add new starters, assign them an onboarding plan and manage roles.</p></div><div class="row">${can('people.manage') ? `<a class="btn" href="#/first-day">${t('First day & invites')}</a><button class="btn primary" id="add" data-tour="people-add">+ Add person</button>` : ''}</div></div>
    <div class="help" style="margin-bottom:16px"><b>Groups:</b> ${(S.groups || []).map(g => `<b>${esc(L(g.name))}</b>${L(g.description) ? ' – ' + esc(L(g.description)) : ''}`).join(' · ')}${isAdmin() ? ` <a href="#/groups">${t('Edit permission groups')}</a>` : ''}</div>
    <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Name</th><th>Username</th><th>Role</th>${multiHotel() ? `<th>${t('Hotel')}</th>` : ''}<th>Department</th><th>Start date</th><th>Onboarding plan</th><th></th></tr></thead><tbody>
    ${list.map(u => `<tr style="${u.active ? '' : 'opacity:.5'}"><td><b>${esc(u.name)}</b>${tfa[u.id] ? ` <span class="pill ok" title="${esc(t('Two-step sign-in is on'))}">2FA</span>` : ''}${u.active ? '' : ' <span class="pill">Deactivated</span>'}${u.active && u.invited ? ` <span class="pill warn">${t('Invite sent')}</span>` : u.active && u.noPassword ? ` <span class="pill">${t('No password yet')}</span>` : ''}</td><td class="muted">${esc(u.username || '')}</td><td><span class="pill ${u.role === 'admin' ? 'accent' : ''}">${t(ROLE_NAMES[u.role] || u.role)}</span></td>
      ${multiHotel() ? `<td class="small">${esc((u.hotels || []).map(hotelLabel).join(', '))}</td>` : ''}<td>${esc(u.department || '–')}</td><td>${fmtDate(u.startDate)}</td><td>${esc(L(paths.find(p => p.id === u.pathId)?.name) || (paths.find(p => p.department === u.department) ? t('Auto: ') + L(paths.find(p => p.department === u.department).name) : '–'))}</td>
      <td style="white-space:nowrap"><a class="btn ghost sm" href="#/progress/${u.id}">Progress</a>${can('people.manage') ? `<button class="btn ghost sm" data-e="${u.id}">Edit</button><button class="btn ghost sm" data-fd="${u.id}">${t('First day')}</button>${u.active && (u.noPassword || u.invited || !u.joinedAt && u.startDate >= today()) ? `<button class="btn ghost sm" data-inv="${u.id}">${t('Invite')}</button>` : ''}` : ''}</td></tr>`).join('')}</tbody></table></div></div>`;
  const form = (u = {}) => `<div class="stack">
    <div class="form-grid"><label class="f"><span>Full name</span><input type="text" id="u-n" value="${esc(u.name || '')}"></label>
    <label class="f"><span>Username</span><input type="text" id="u-u" value="${esc(u.username || '')}" ${u.id ? 'disabled' : ''}><small>Used to sign in</small></label></div>
    <div class="form-grid"><label class="f"><span>Department</span><select id="u-d">${opts(S.settings.departments, u.department || '', '— none —')}</select></label>
    <label class="f"><span>Permission group</span><select id="u-r">${opts((S.groups || []).filter(g => isAdmin() || !g.perms.includes('settings.manage')).map(g => [g.id, L(g.name)]), u.role || ((S.groups || []).find(g => g.id === 'trainee') ? 'trainee' : 'receptionist'))}</select></label></div>
    <div class="form-grid"><label class="f"><span>Start date</span><input type="date" id="u-s" value="${u.startDate || today()}"><small>Day 1 of their onboarding plan</small></label>
    <label class="f"><span>Onboarding plan</span><select id="u-p">${opts(paths.map(p => [p.id, L(p.name)]), u.pathId || '', 'Automatic (by department)')}</select></label></div>
    ${multiHotel() ? `<div class="f"><span style="display:block;font-weight:550;font-size:13px;margin-bottom:6px">${t('Works in')}</span>${hotelPickHtml(u.id ? u.hotels : [S.hotel !== '*' ? S.hotel : S.hotels[0]?.id], { forPeople: true })}</div>` : ''}
    <label class="f"><span>${t('Email (for reminders)')}</span><input type="text" id="u-m" value="${esc(u.email || '')}" placeholder="name@example.com"></label>
    ${u.id ? '' : `<div class="f"><span style="display:block;font-weight:550;font-size:13px;margin-bottom:6px">${t('How do they get access?')}</span><div class="seg" id="u-how"><button type="button" class="on" data-how="invite">${t('Invite link')}</button><button type="button" data-how="password">${t('Temporary password')}</button></div><small class="muted" id="u-how-h">${t('They get a link (or QR code) and choose their own password. They can read their first-day info and the welcome course before day 1.')}</small></div>`}
    <label class="f" id="u-pw-f" ${u.id ? '' : 'hidden'}><span>${u.id ? 'Reset password' : 'Temporary password'}</span><input type="text" id="u-pw" placeholder="${u.id ? 'Leave empty to keep current password' : 'At least 6 characters'}"><small>Share it with them in person; they can change it under ⋯ → Your account.</small></label>
    ${u.id && u.id !== S.me.id ? `<div class="row" style="gap:8px"><button type="button" class="btn sm" id="u-rl">${t('Reset link')}</button>${tfa[u.id] ? `<button type="button" class="btn ghost sm" id="u-r2">${t('Reset two-step sign-in')}</button>` : ''}<span class="muted small">${t('Safer than typing a password for them.')}</span></div>` : ''}
    ${u.id && u.id !== S.me.id ? `<label class="toggle"><input type="checkbox" id="u-a" ${u.active ? 'checked' : ''}> Active (can sign in)</label>` : ''}</div>`;
  const read = b => ({ name: $('#u-n', b).value, username: $('#u-u', b).value, department: $('#u-d', b).value, role: $('#u-r', b).value, startDate: $('#u-s', b).value, pathId: $('#u-p', b).value, email: $('#u-m', b).value, hotels: multiHotel() ? readHotelPick(b) : undefined, password: ($('#u-pw-f', b).hidden ? '' : $('#u-pw', b).value) || undefined, invite: !!$('#u-how .on[data-how="invite"]', b), active: $('#u-a', b) ? $('#u-a', b).checked : undefined });
  $('#add') && ($('#add').onclick = () => {
    modal('Add person', form(), { actions: [{ label: 'Cancel' }, { label: 'Add', primary: true, onClick: async b => {
      const body = read(b), nu = await POST('/api/users', body);
      toast('Added'); S.usersCache = null; router();
      if (body.invite) setTimeout(() => inviteDialog(nu).catch(e => toast(e.message, true)), 50);
    } }] });
    const b = modal.last || document;
    $$('#u-how [data-how]', b).forEach(x => x.onclick = () => { $$('#u-how [data-how]', b).forEach(y => y.classList.toggle('on', y === x)); $('#u-pw-f', b).hidden = x.dataset.how === 'invite'; $('#u-how-h', b).hidden = x.dataset.how !== 'invite'; });
  });
  $$('[data-inv]').forEach(btn => btn.onclick = act(() => inviteDialog(list.find(x => x.id === btn.dataset.inv))));
  $$('[data-fd]').forEach(btn => btn.onclick = act(() => firstDayDialog(list.find(x => x.id === btn.dataset.fd), list)));
  $$('[data-e]').forEach(btn => btn.onclick = () => {
    const u = list.find(x => x.id === btn.dataset.e);
    modal(t('Edit') + ' ' + u.name, form(u), { actions: [{ label: 'Cancel' }, { label: 'Save', primary: true, onClick: async b => { await PUT('/api/users/' + u.id, read(b)); toast('Saved'); S.usersCache = null; router(); } }] });
    const mb = modal.last || document;
    $('#u-rl', mb) && ($('#u-rl', mb).onclick = act(async () => { $('[data-x]', mb).click(); await resetLinkDialog(u); }));
    $('#u-r2', mb) && ($('#u-r2', mb).onclick = act(async () => { $('[data-x]', mb).click(); await reset2faFor(u); router(); }));
  });
});

/* ---------------- ONBOARDING PLANS ---------------- */
route('paths', async (page, pid) => {
  if (!isEditor()) return (location.hash = '#/home');
  if (pid) return pathEdit(page, pid === 'new' ? null : pid);
  const [paths, people] = await Promise.all([GET('/api/paths'), GET('/api/users')]);
  const who = p => { const direct = people.filter(u => u.pathId === p.id).length; const auto = p.department ? people.filter(u => !u.pathId && u.department === p.department && paths.find(x => x.department === u.department) === p).length : 0;
    const n = direct + auto; return t(n === 1 ? '{0} person' : '{0} people', n); };
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>Onboarding plans</h1><p>A day-by-day plan for new starters: pages to read, courses to pass, checklists to practise and tasks to tick off.</p></div><a class="btn primary" href="#/paths/new">+ New plan</a></div>
    <div class="help" style="margin-bottom:16px">A plan is given automatically to everyone in its <b>department</b>, or you can give it to specific people – tick them inside the plan under <b>Who gets this plan</b>, or pick a plan for a person under <b>People</b>. Steps tick themselves off as people read, pass and sign off.</div>
    ${paths.length ? `<div class="grid c3">${paths.map(p => `<a class="card link" href="#/paths/${p.id}"><div class="row between"><span class="pill ${p.department ? 'accent' : ''}">${p.department ? esc(t('Auto: ') + p.department) : t('Assigned by hand')}</span><span class="muted small">${who(p)}</span></div><h3 style="margin-top:10px">${esc(L(p.name))}</h3><p>${t('{0} steps over {1} days', p.steps.length, Math.max(0, ...p.steps.map(s => s.day)))}</p></a>`).join('')}</div>` : emptyState('No plans yet', 'Create one for each department.', '<a class="btn primary" href="#/paths/new">Create a plan</a>')}</div>`;
});

async function pathEdit(page, pid) {
  const [paths, wiki, courses, checklists, people] = await Promise.all([GET('/api/paths'), GET('/api/wiki'), GET('/api/courses'), GET('/api/checklists'), can('people.view', 'people.manage') ? GET('/api/users') : []]);
  const p = pid ? paths.find(x => x.id === pid) : { name: '', department: '', steps: [] };
  if (!p) throw new Error('Plan not found');
  const draft = deepCopy(p);
  const refs = { wiki: wiki.map(w => [w.id, L(w.title)]), course: courses.map(c => [c.id, L(c.title)]), checklist: checklists.map(c => [c.id, L(c.title)]) };
  page.innerHTML = `<div class="page narrow">
    <div class="crumbs"><a href="#/paths">Onboarding plans</a> / ${pid ? 'Edit' : 'New plan'}</div>
    ${langBanner()}
    <div class="form-grid"><label class="f"><span>Plan name</span><input type="text" id="pn" value="${esc(Lonly(p.name))}" data-other="${esc(otherText(p.name))}" placeholder="e.g. Front Desk – first 2 weeks"></label>
    <label class="f"><span>Department</span><select id="pd">${opts(S.settings.departments, p.department, '— assign manually —')}</select><small class="muted">Everyone in this department gets the plan automatically – unless they have another plan picked.</small></label></div>
    ${can('people.manage') ? `<div class="section"><h2>Who gets this plan</h2><p class="muted small" style="margin:4px 0 10px">Tick people to give them this plan directly – whatever their department. You can include yourself.</p>
      <div class="assign-list">${people.filter(u => u.active !== false).map(u => `<label class="toggle"><input type="checkbox" data-assign="${u.id}" ${pid && u.pathId === pid ? 'checked' : ''}> ${esc(u.name)}${u.id === S.me.id ? ' (' + t('you') + ')' : ''} <span class="muted small">${esc(u.department || '')}${u.pathId && u.pathId !== pid ? ' · ' + t('has another plan') : ''}</span></label>`).join('')}</div></div>` : ''}
    <div class="section"><h2>Steps</h2><div id="st" style="margin-top:12px"></div>
    <div class="row" style="margin-top:10px"><span class="muted small">Add:</span><button class="btn sm" data-add="wiki">Read a page</button><button class="btn sm" data-add="course">Pass a course</button><button class="btn sm" data-add="checklist">Complete a checklist</button><button class="btn sm" data-add="task">Task</button></div></div>
    <div class="sticky-save">${pid ? '<button class="btn danger" id="del">Delete</button>' : ''}<a class="btn" href="#/paths">Cancel</a><button class="btn primary" id="save">Save plan</button></div></div>`;
  const sync = () => $$('[data-k]').forEach(row => {
    const s = draft.steps[+row.dataset.k];
    { const v = $('[data-day]', row).value; s.day = v === '' ? 1 : Math.max(0, +v || 0); }
    if (s.type === 'task') s.text = setL(s.text, $('[data-txt]', row).value); else s.refId = $('[data-ref]', row).value;
  });
  const draw = () => {
    $('#st').innerHTML = draft.steps.map((s, k) => `<div class="builder-item row" data-k="${k}">
      <label class="row small" style="flex-wrap:nowrap">Day <input type="number" min="0" data-day value="${s.day}" style="width:64px" title="${esc(t('0 = before day 1 (optional, e.g. welcome course)'))}"></label>
      <span>${{ wiki: t('Wiki'), course: t('Course'), checklist: t('Checklist'), task: t('Task') }[s.type]}</span>
      ${s.type === 'task' ? `<input type="text" data-txt value="${esc(Lonly(s.text))}" data-other="${esc(otherText(s.text))}" placeholder="e.g. Meet the General Manager" style="flex:1">`
        : `<select data-ref style="flex:1">${opts(refs[s.type], s.refId, '— choose —')}</select>`}
      <button class="btn ghost sm" data-rm>✕</button></div>`).join('') || '<p class="muted">No steps yet – add some below.</p>';
    $$('[data-rm]').forEach((b, k) => b.onclick = () => { sync(); draft.steps.splice(k, 1); draw(); });
  };
  $$('[data-add]').forEach(b => b.onclick = () => { sync(); const last = draft.steps.at(-1)?.day || 1; draft.steps.push({ id: '', day: last, type: b.dataset.add, refId: '', text: '' }); draw(); });
  draw();
  $('#save').onclick = act(async () => {
    sync();
    const body = { name: setL(p.name, $('#pn').value), department: $('#pd').value, steps: draft.steps.filter(s => s.refId || L(s.text)) };
    if (can('people.manage')) body.assign = $$('[data-assign]').filter(x => x.checked).map(x => x.dataset.assign);
    pid ? await PUT('/api/paths/' + pid, body) : await POST('/api/paths', body);
    toast('Plan saved'); location.hash = '#/paths';
  });
  $('#del') && ($('#del').onclick = act(async () => { if (await confirmBox('Delete plan?', 'People on this plan will no longer see it.')) { await DEL('/api/paths/' + pid); location.hash = '#/paths'; } }));
}

/* ---------------- GUIDED TOURS ---------------- */
let tourDraft = null; // survives navigating away to pick an element
route('tours', async (page, tid) => {
  if (!isEditor()) return (location.hash = '#/home');
  Tours.invalidate();
  const tours = await Tours.load();
  if (tid) return tourEdit(page, tid, tours);
  tourDraft = null;
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>Guided tours</h1><p>Step-by-step pop-ups that point at parts of the page – perfect for showing newcomers around.</p></div><a class="btn primary" href="#/tours/new">+ New tour</a></div>
    ${tours.length ? `<div class="list">${tours.map(t => `<div class="li li-wrap"><div class="grow"><div class="t">${esc(L(t.name))}</div><div class="s">${tr('Page')}: ${esc(tr(NAV.concat(NAV_ADMIN).find(n => n.id === t.route)?.label || t.route))} · ${tr('{0} steps', t.steps.length)} · ${t.autoStart ? tr('starts automatically on first visit') : tr('manual (via ? button)')} · ${tr('for ' + t.audience)}</div></div>
      <button class="btn sm" data-play="${t.id}">Preview</button><a class="btn sm" href="#/tours/${t.id}">Edit</a></div>`).join('')}</div>` : emptyState('No tours yet', 'Create one to welcome new staff.')}</div>`;
  $$('[data-play]').forEach(b => b.onclick = () => {
    const t = tours.find(x => x.id === b.dataset.play);
    location.hash = '#/' + t.route;
    setTimeout(() => Tours.start(t, { preview: true }), 500);
  });
});

function tourEdit(page, tid, tours) {
  const isNew = tid === 'new';
  if (!tourDraft || tourDraft._for !== tid) {
    const base = isNew ? { name: '', route: 'home', audience: 'all', autoStart: true, steps: [{ selector: '', title: setL('', tr('Welcome!')), body: setL('', tr('Let me show you around.')) }] } : tours.find(t => t.id === tid);
    if (!base) throw new Error('Tour not found');
    tourDraft = { ...deepCopy(base), _for: tid };
  }
  const t = tourDraft;
  const pages = NAV.concat(NAV_ADMIN).map(n => [n.id, n.label]);
  page.innerHTML = `<div class="page narrow">
    <div class="crumbs"><a href="#/tours">Guided tours</a> / ${isNew ? 'New tour' : 'Edit'}</div>
    ${langBanner()}
    <div class="help" style="margin-bottom:18px"><b>How to build a tour:</b> choose the page it runs on, then add steps. For each step press <b>Pick on page</b> and click the button, menu item or box you want to highlight. Leave it empty for a centred message.</div>
    <div class="stack">
      <label class="f"><span>Tour name</span><input type="text" id="tn" value="${esc(Lonly(t.name))}" data-other="${esc(otherText(t.name))}"></label>
      <div class="form-grid"><label class="f"><span>Runs on page</span><select id="tr">${opts(pages, t.route)}</select></label>
      <label class="f"><span>Who sees it</span><select id="ta">${opts([['all', 'Everyone'], ['staff', 'Staff only'], ['manager', 'Managers & admins']], t.audience)}</select></label></div>
      <label class="toggle"><input type="checkbox" id="tauto" ${t.autoStart ? 'checked' : ''}> Start automatically the first time someone opens the page</label>
      ${!isNew ? '<label class="toggle"><input type="checkbox" id="treset"> Show it again to people who already saw it</label>' : ''}
    </div>
    <div class="section"><h2>Steps</h2><div id="ts" style="margin-top:12px"></div><button class="btn" id="tadd" style="margin-top:10px">+ Add step</button></div>
    <div class="sticky-save">${!isNew ? '<button class="btn danger" id="tdel">Delete</button>' : ''}<button class="btn" id="tprev">Preview</button><a class="btn" href="#/tours">Cancel</a><button class="btn primary" id="tsave">Save tour</button></div></div>`;
  const sync = () => {
    t.name = setL(t.name, $('#tn').value); t.route = $('#tr').value; t.audience = $('#ta').value; t.autoStart = $('#tauto').checked;
    $$('[data-si]').forEach(box => { const s = t.steps[+box.dataset.si]; s.title = setL(s.title, $('[data-tt]', box).value); s.body = setL(s.body, $('[data-tb]', box).value); s.selector = $('[data-ts]', box).value; });
  };
  const draw = () => {
    $('#ts').innerHTML = t.steps.map((s, i) => `<div class="builder-item" data-si="${i}">
      <div class="row" style="margin-bottom:8px"><span class="pill">${tr('Step {0}', i + 1)}</span><span style="flex:1"></span>
        <div class="handle-btns"><button class="btn sm" data-u>↑</button><button class="btn sm" data-d>↓</button><button class="btn sm danger" data-r>✕</button></div></div>
      <input type="text" data-tt value="${esc(Lonly(s.title))}" data-other="${esc(otherText(s.title))}" placeholder="Title"><textarea data-tb rows="2" style="margin-top:6px;min-height:60px" placeholder="${esc(otherText(s.body) || 'What should they know?')}">${esc(Lonly(s.body))}</textarea>
      <div class="row" style="margin-top:6px"><input type="text" data-ts value="${esc(s.selector)}" placeholder="No element – shows in the centre" style="flex:1;font-family:ui-monospace,monospace;font-size:12px">
        <button class="btn sm" data-pick>Pick on page</button></div></div>`).join('');
    $$('[data-si]').forEach(box => {
      const i = +box.dataset.si;
      const sw = j => { sync(); if (j < 0 || j >= t.steps.length) return; [t.steps[i], t.steps[j]] = [t.steps[j], t.steps[i]]; draw(); };
      $('[data-u]', box).onclick = () => sw(i - 1);
      $('[data-d]', box).onclick = () => sw(i + 1);
      $('[data-r]', box).onclick = () => { sync(); t.steps.splice(i, 1); draw(); };
      $('[data-pick]', box).onclick = () => { sync(); Tours.pick(t.route, sel => { if (sel && tourDraft === t) { t.steps[i].selector = sel; $(`[data-si="${i}"] [data-ts]`) && ($(`[data-si="${i}"] [data-ts]`).value = sel); } }); };
    });
  };
  draw();
  $('#tadd').onclick = () => { sync(); t.steps.push({ selector: '', title: '', body: '' }); draw(); };
  $('#tprev').onclick = () => { sync(); const copy = deepCopy(t); location.hash = '#/' + t.route; setTimeout(() => Tours.start(copy, { preview: true }), 500); };
  $('#tsave').onclick = act(async () => {
    sync();
    const body = { ...t, resetSeen: $('#treset')?.checked };
    isNew ? await POST('/api/tours', body) : await PUT('/api/tours/' + tid, body);
    if (body.resetSeen) S.toursSeen = S.toursSeen.filter(x => x !== tid);
    tourDraft = null; Tours.invalidate(); toast('Tour saved'); location.hash = '#/tours';
  });
  $('#tdel') && ($('#tdel').onclick = act(async () => { if (await confirmBox('Delete tour?', 'This tour will be removed.')) { await DEL('/api/tours/' + tid); tourDraft = null; Tours.invalidate(); location.hash = '#/tours'; } }));
}

/* ---------------- SETTINGS ---------------- */
route('settings', async page => {
  if (!isAdmin()) return (location.hash = '#/home');
  if (!window.__templates) window.__templates = (await GET('/api/status')).templates;
  const s = S.settings;
  const MODS = [['onboarding', 'Onboarding plans', 'Day-by-day plans for new starters'], ['wiki', 'Wiki', 'Procedures, policies and info'], ['learning', 'Training', 'Courses with exams'],
    ['checklists', 'Checklists', 'With sign-off, signatures and PDF history'], ['threads', 'Threads', 'Discussions and shift handovers'], ['tours', 'Guided tours', 'Pop-up walkthroughs']];
  page.innerHTML = `<div class="page narrow">
    <div class="page-head"><div><h1>Settings</h1><p>Make the platform yours. Changes apply to everyone.</p></div></div>
    <div class="card stack"><h2>Your hotel</h2>
      <div class="form-grid"><label class="f"><span>${t('Company or hotel name')}</span><input type="text" id="hn" value="${esc(s.hotelName)}"></label>
      <label class="f"><span>${t('Platform name')}</span><input type="text" id="pn" maxlength="60" value="${esc(s.productName || '')}" placeholder="${esc(s.productName ? '' : s.product || '')}"><small>${t('Shown in the browser tab, emails and PDFs. Leave empty for the standard name.')}</small></label>
      <label class="f"><span>Tagline</span><input type="text" id="tg" value="${esc(Lonly(s.tagline))}" data-other="${esc(otherText(s.tagline))}"></label></div>
      <div class="row" style="gap:20px"><label class="f" style="flex:1;min-width:260px"><span>Logo</span><div class="row"><span class="logo-prev" id="lg-prev">${logoHtml(s)}</span><input type="text" id="lg" value="${esc(s.logo)}" style="flex:1;min-width:160px"><button type="button" class="btn sm" id="lg-up">${t('Upload image')}</button></div><small>${t('Upload a PNG with a transparent background – it is saved straight away. Or type an emoji / 1–2 letters.')}</small></label>
      <label class="f"><span>Brand colour</span><div class="row"><input type="color" id="ac" value="${esc(s.accent)}"><div class="row" id="presets">${['#0f766e', '#fbc71e', '#4f46e5', '#b45309', '#be123c', '#1d4ed8', '#18181b', '#7c3aed', '#15803d'].map(c => `<button type="button" data-c="${c}" style="width:22px;height:22px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #ddd;background:${c};cursor:pointer"></button>`).join('')}</div></div></label></div>
      <label class="f"><span>Shiji test system (address)</span><input type="text" id="sj" value="${esc(s.shijiUrl || '')}" placeholder="https://…"><small>${t('Shown as the “Test Shiji” button on the practice screen. Leave empty to hide the button.')}</small></label>
      <label class="f"><span>${t('Shiji test system – tenant ID')}</span><input type="text" id="sjt" maxlength="60" value="${esc(s.shijiTenant || '')}" placeholder="JUFAUAT"><small>${t('Shown next to the button. Login details are not stored here: staff ask their manager.')}</small></label>
      <label class="f"><span>Welcome message for new starters</span><textarea id="wm" rows="3" placeholder="${esc(otherText(s.welcome))}">${esc(Lonly(s.welcome))}</textarea></label>
      <label class="f"><span>Default language</span><select id="dl" style="width:auto">${opts([['de', 'Deutsch'], ['en', 'English']], s.defaultLang || 'en')}</select><small>For new staff until they switch with the DE/EN button. Texts like tagline and welcome are saved in the language you are using now.</small></label></div>
    <div id="hub-settings"></div>
    <div class="card stack section"><h2>${t('Page photos')}</h2><p class="muted" style="margin:-6px 0 0">${t('A photo for the header of each page, e.g. your lobby, a room or the team at work. Wide photos (landscape) work best. Pages without a photo show an icon.')}</p><div class="pp-list" id="pp-list"></div></div>
    <div class="card stack section"><h2>Templates</h2><p class="muted" style="margin:-6px 0 0">Replace the wiki, courses, checklists, onboarding plans and tours with a ready-made set. Staff, threads and the shift history are kept.</p>
      <div class="row"><select id="tpl" style="width:auto">${opts((window.__templates || []).map(x => [x.id, L(x.name)]), s.template || 'example')}</select><button class="btn" id="tplgo">Load template</button></div></div>
    <div class="card stack section"><h2>Features</h2><p class="muted" style="margin:-6px 0 0">Turn off anything you don't need – it disappears from the menu.</p>
      ${MODS.map(([k, l, d]) => `<label class="toggle" style="justify-content:space-between;width:100%"><span><b>${l}</b><br><span class="muted small">${d}</span></span><input type="checkbox" data-mod="${k}" ${s.modules[k] ? 'checked' : ''}></label>`).join('')}</div>
    <div class="card stack section"><h2>Lists</h2>
      <div class="f"><span style="display:block;font-weight:550;margin-bottom:6px">Departments</span><div id="l-dep"></div></div>
      <div class="f"><span style="display:block;font-weight:550;margin-bottom:6px">Shifts</span><div id="l-sh"></div></div>
      <div class="f"><span style="display:block;font-weight:550;margin-bottom:6px">Wiki categories</span><div id="l-wc"></div></div>
      <div class="f"><span style="display:block;font-weight:550;margin-bottom:6px">Wiki areas</span><small class="muted" style="display:block;margin-bottom:8px">Group the wiki categories into a few areas. The wiki start page shows one tile per area. Categories without an area appear under “More”.</small><div id="l-wa" class="stack"></div><button class="btn sm" id="wa-add" type="button" style="margin-top:8px">+ Add area</button></div>
      <div class="f"><span style="display:block;font-weight:550;margin-bottom:6px">Thread categories</span><div id="l-tc"></div></div></div>
    <div class="card stack section" id="embed-card"><h2>Website & demo</h2><p class="muted" style="margin:-6px 0 0">Show the platform on your own website as a test platform. Visitors try it without an account in a separate demo copy with your template content – it never touches your real staff, results or shift history.</p><div id="embed-body" class="stack"></div></div>
    <div class="card stack section"><h2>Checklists</h2>
      <label class="toggle"><input type="checkbox" id="rai" ${s.requireAllItems ? 'checked' : ''}> Every item must be ticked before signing off (otherwise only items marked “required”)</label></div>
    <div class="card stack section"><h2>Backup & templates</h2>
      <p class="muted" style="margin:0"><b>Full backup</b>: everything in one file – to keep a safety copy or to move the platform to another computer or the cloud. <b>Export content</b>: only wiki, courses, checklists, plans and tours – to copy them to another hotel.</p>
      <div class="row"><button class="btn primary" data-dl="/api/backup">Download full backup</button><label class="btn"><input type="file" accept=".json" id="restore" hidden>Restore full backup</label></div>
      <p class="muted small" style="margin:0">The full backup contains everything – staff, results, shift history, signatures and PDFs. Keep it safe: it holds personal data.</p>
      <div class="row"><button class="btn" data-dl="/api/export">Export content</button><label class="btn"><input type="file" accept=".json" id="imp" hidden>Import content</label></div></div>
    <div class="sticky-save"><button class="btn primary" id="save">Save settings</button></div></div>`;
  const lists = { departments: tagEditor($('#l-dep'), s.departments), shifts: tagEditor($('#l-sh'), s.shifts), wikiCategories: tagEditor($('#l-wc'), s.wikiCategories), threadCategories: tagEditor($('#l-tc'), s.threadCategories) };
  $('#ac').oninput = e => document.documentElement.style.setProperty('--accent', e.target.value);
  $$('#presets button').forEach(b => b.onclick = () => { $('#ac').value = b.dataset.c; $('#ac').oninput({ target: $('#ac') }); });
  let areas = (s.wikiAreas || []).map(a => ({ ...a }));
  const drawAreas = () => {
    $('#l-wa').innerHTML = areas.map((a, i) => `<div class="card stack" style="padding:10px 12px"><div class="row"><input type="text" data-an="${i}" value="${esc(a.name)}" placeholder="${t('Area name')}" style="flex:1"><button class="btn ghost sm" type="button" data-ad="${i}">${t('Remove')}</button></div><div data-ac="${i}"></div></div>`).join('') || `<p class="muted small" style="margin:0">${t('No areas yet – the wiki shows one flat list of categories.')}</p>`;
    areas.forEach((a, i) => { a._chips = chipSelect($(`[data-ac="${i}"]`), lists.wikiCategories.value, a.categories || []); });
    $$('[data-an]').forEach(x => x.oninput = () => { areas[x.dataset.an].name = x.value; });
    $$('[data-ad]').forEach(x => x.onclick = () => { sync(); areas.splice(Number(x.dataset.ad), 1); drawAreas(); });
  };
  const sync = () => areas.forEach(a => { if (a._chips) a.categories = a._chips.value; });
  $('#wa-add').onclick = () => { sync(); areas.push({ name: '', categories: [] }); drawAreas(); };
  drawAreas();
  const lgPrev = () => { $('#lg-prev').innerHTML = logoHtml({ ...s, logo: $('#lg').value }); };
  $('#lg').oninput = lgPrev;
  $('#lg-up').onclick = async () => { const url = await uploadBrand('logo', { max: 600, png: true }); if (!url) return; $('#lg').value = url; lgPrev();
    S.settings = await PUT('/api/settings', { logo: url }); applyTheme(S.settings); renderShell(); $$('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === 'settings')); toast(t('Logo saved')); };
  const pp = { ...(s.pagePhotos || {}) };
  const ppDraw = () => { $('#pp-list').innerHTML = [...NAV, ...NAV_ADMIN].map(n => `<div class="pp-item"><div class="pp-thumb" ${pp[n.id] ? `style="background-image:url('${esc(pp[n.id])}')"` : ''}>${pp[n.id] ? '' : navIcon(n.id)}</div><b>${esc(t(n.label))}</b>
    <div class="row"><button type="button" class="btn sm" data-pu="${n.id}">${t(pp[n.id] ? 'Replace' : 'Upload')}</button>${pp[n.id] ? `<button type="button" class="btn ghost sm" data-pr="${n.id}">${t('Remove')}</button>` : ''}</div></div>`).join('');
    const savePP = async () => { S.settings = await PUT('/api/settings', { pagePhotos: pp }); ppDraw(); toast(t('Page photos saved')); };
    $$('[data-pu]').forEach(b => b.onclick = async () => { const url = await uploadBrand('page' + b.dataset.pu, { max: 1800 }); if (url) { pp[b.dataset.pu] = url; await savePP(); } });
    $$('[data-pr]').forEach(b => b.onclick = act(async () => { delete pp[b.dataset.pr]; await savePP(); })); };
  ppDraw();
  hubSettings($('#hub-settings'));
  $('#save').onclick = act(async () => {
    sync();
    const modules = {}; $$('[data-mod]').forEach(x => modules[x.dataset.mod] = x.checked);
    S.settings = await PUT('/api/settings', { hotelName: $('#hn').value, productName: $('#pn').value, tagline: setL(s.tagline, $('#tg').value), logo: $('#lg').value, accent: $('#ac').value, welcome: setL(s.welcome, $('#wm').value), defaultLang: $('#dl').value, shijiUrl: $('#sj').value, shijiTenant: $('#sjt').value, modules, requireAllItems: $('#rai').checked,
      departments: lists.departments.value, shifts: lists.shifts.value, wikiCategories: lists.wikiCategories.value, threadCategories: lists.threadCategories.value, wikiAreas: areas.map(({ _chips, ...a }) => a) });
    applyTheme(S.settings); renderShell(); router(); toast('Settings saved');
  });
  $('#tplgo').onclick = act(async () => {
    const id = $('#tpl').value, name = $('#tpl').selectedOptions[0].textContent;
    if (!(await modal(t('Load template?'), `<p>${t('This replaces your wiki, courses, checklists, onboarding plans and guided tours with “{0}”. Staff, threads and the shift history stay. Export your content first if you want a backup.', esc(name))}</p>`, { actions: [{ label: 'Cancel' }, { label: 'Replace content', primary: true, danger: true }] }))) return;
    await POST('/api/templates/' + id); toast(t('Template loaded')); Tours.invalidate(); boot();
  });
  embedSettings($('#embed-body'));
  $('#restore').onchange = act(async e => {
    const f = e.target.files[0]; if (!f) return;
    const backup = JSON.parse(await f.text());
    if (backup.format !== 'hotelhub-backup') throw new Error(t('This is not a full backup file.'));
    if (!(await modal(t('Restore full backup?'), `<p>${t('This replaces EVERYTHING – staff, content, results and shift history – with the backup from {0}. A safety copy of the current state is saved on the server first.', esc(fmtDate(backup.createdAt)))}</p>`, { actions: [{ label: 'Cancel' }, { label: t('Restore'), primary: true, value: true }] }))) return;
    await POST('/api/backup/restore', { backup }); toast(t('Backup restored – please sign in.')); setToken(''); location.hash = ''; boot();
  });
  $('#imp').onchange = act(async e => {
    const f = e.target.files[0]; if (!f) return;
    const data = JSON.parse(await f.text());
    if (!(await modal('Import content?', `<p>This <b>replaces</b> your wiki, courses, checklists, onboarding plans and tours with the ones in <b>${esc(f.name)}</b>. Staff and shift history stay as they are.</p>`, { actions: [{ label: 'Cancel' }, { label: 'Replace content', primary: true, danger: true }] }))) return;
    await POST('/api/import', data); toast('Imported'); boot();
  });
});

/* ---------------- WEBSITE & DEMO (part of settings) ---------------- */
async function embedSettings(host) {
  const cfg = await GET('/api/embed');
  const demoUrl = location.origin + '/demo/';
  const title = S.settings.hotelName || S.settings.product || 'Demo';
  const code = `<!-- ${title.replace(/--/g, '-')} – Test-Plattform / test platform -->
<div style="width:100%;max-width:1200px;height:820px;margin:0 auto">
  <iframe src="${demoUrl}" title="${esc(title)} Demo"
    style="width:100%;height:100%;border:1px solid #e5e5e5;border-radius:12px"
    allow="clipboard-write" loading="lazy"></iframe>
</div>`;
  host.innerHTML = `
    <label class="toggle"><input type="checkbox" id="em-demo" ${cfg.demo ? 'checked' : ''}> <span class="toggle-txt"><b>Public demo on</b> – anyone with the link can try it at <a href="${demoUrl}" target="_blank">${esc(demoUrl)}</a></span></label>
    <label class="toggle"><input type="checkbox" id="em-shiftora" ${cfg.shiftora ? 'checked' : ''}> <span class="toggle-txt"><b>${t('Shiftora sales demo')}</b> – ${t('the product page {0} and a demo with a made-up sample hotel at {1}, for showing the platform to other hotels. Nothing from this hotel is shown there.', `<a href="${location.origin}/shiftora/" target="_blank">${esc(location.origin)}/shiftora/</a>`, `<a href="${location.origin}/try/" target="_blank">/try/</a>`)}</span></label>
    <div class="f" id="em-links"><span style="display:block;font-weight:550;font-size:13px;margin-bottom:6px">${t('Direct demo links')}</span>
      <small class="muted">${t('Send one of these links – it opens the demo straight away in that role, with a sample team, events and guest feedback.')}</small>
      <div class="list" style="margin-top:6px">${[['staff', t('New employee')], ['trainer', t('Trainer')], ['manager', t('Manager')]].map(([as, label]) => `<div class="li"><div class="grow"><div class="t">${label}</div><div class="s" data-notr>${esc(demoUrl + '?as=' + as)}</div></div><button type="button" class="btn sm" data-copy="${esc(demoUrl + '?as=' + as)}">${t('Copy link')}</button></div>`).join('')}</div></div>
    <div class="f"><span style="display:block;font-weight:550;font-size:13px;margin-bottom:6px">Websites allowed to embed it</span><div id="em-origins"></div>
      <small class="muted">The exact address of your website, e.g. https://www.your-company.com (also add the version without www if you use it). Other websites can't show the platform in a frame.</small></div>
    <label class="f"><span>${t('Demo content')}</span><select id="em-tpl" style="width:auto">${opts([['', t('Same as my template')], ...(window.__templates || []).map(x => [x.id, L(x.name)])], cfg.template || '')}</select><small>${t('Takes effect when the demo is reset.')}</small></label>
    <label class="f"><span>Reset the demo every … hours</span><input type="number" id="em-hours" min="1" max="720" value="${cfg.resetHours || 24}" style="width:100px"></label>
    <div class="row"><button class="btn primary" id="em-save">Save</button><button class="btn" id="em-reset">Reset demo now</button>
      <span class="muted small">${cfg.demoCreatedAt ? t('Demo created {0} · {1} visitors since', fmtTime(cfg.demoCreatedAt), cfg.demoUsers) : ''}</span></div>
    <div class="f"><span style="display:block;font-weight:550;font-size:13px;margin-bottom:6px">Code for your website</span>
      <textarea id="em-code" class="code" style="min-height:150px" readonly data-notr>${esc(code)}</textarea>
      <div class="row" style="margin-top:6px"><button class="btn sm" id="em-copy">Copy code</button><a class="btn sm" href="/embed-test.html" target="_blank">Preview how it looks embedded</a></div></div>
    <div class="help"><b>For your web developer:</b> paste the code where the platform should appear. The platform must be reachable on the internet over <b>https</b> (e.g. https://academy.your-hotel.com) – a website on https cannot show a page from http or from localhost. Staff can also sign in to the real platform inside a frame: replace <code>/demo/</code> with <code>/</code> in the code.</div>`;
  const origins = tagEditor($('#em-origins'), cfg.origins || [], 'https://www.your-website.com');
  $$('[data-copy]', host).forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText(b.dataset.copy); toast(t('Link copied')); } catch { prompt(t('Copy link'), b.dataset.copy); } });
  $('#em-save').onclick = act(async () => {
    await PUT('/api/embed', { demo: $('#em-demo').checked, shiftora: $('#em-shiftora').checked, origins: origins.value, resetHours: +$('#em-hours').value, template: $('#em-tpl').value });
    toast(t('Saved')); embedSettings(host);
  });
  $('#em-reset').onclick = act(async () => {
    if (!(await confirmBox(t('Reset demo?'), t('All demo visitors and everything they entered are deleted, and the demo starts fresh with the template content.'), t('Reset')))) return;
    await POST('/api/demo/reset'); toast(t('Demo reset')); embedSettings(host);
  });
  $('#em-copy').onclick = act(async () => { await navigator.clipboard.writeText(code); toast(t('Copied')); });
}

/* ---------------- PERMISSION GROUPS ---------------- */
route('groups', async page => {
  if (!isAdmin()) return (location.hash = '#/home');
  const data = await GET('/api/groups');
  const groups = deepCopy(data.groups);
  const draw = () => {
    page.innerHTML = `<div class="page" style="max-width:none">
      <div class="page-head"><div><h1>${t('Permission groups')}</h1><p>${t('Every person belongs to one group. Tick what each group may do – changes apply as soon as you save. Give trainees and reception only what they really need.')}</p></div>
        <div class="row"><button class="btn" id="g-add">+ ${t('New group')}</button><button class="btn primary" id="g-save">${t('Save')}</button></div></div>
      <div class="tbl-wrap"><table class="tbl perm-tbl"><thead><tr><th style="min-width:260px">${t('Permission')}</th>
        ${groups.map((g, k) => `<th class="gcol"><input type="text" data-gname="${k}" value="${esc(Lonly(g.name) || L(g.name))}" ${g.locked ? 'disabled' : ''}>
          <div class="muted small">${t((g.members || 0) === 1 ? '{0} person' : '{0} people', g.members || 0)}</div>
          ${g.locked ? `<div class="muted small">${t('always everything')}</div>` : `<div class="row" style="justify-content:center;gap:2px"><button class="btn ghost sm" data-gcopy="${k}" title="${esc(t('Copy group'))}">${t('Copy')}</button><button class="btn ghost sm danger" data-gdel="${k}" title="${esc(t('Delete group'))}">✕</button></div>`}</th>`).join('')}</tr></thead><tbody>
      ${data.permissions.map(sec => `<tr class="sec"><td colspan="${groups.length + 1}"><b>${esc(L(sec.section))}</b></td></tr>` + sec.items.map(p => `<tr><td>${esc(L(p.label))}<div class="muted small" data-notr>${p.key}</div></td>
        ${groups.map((g, k) => `<td class="gcol"><input type="checkbox" data-g="${k}" data-p="${p.key}" ${g.perms.includes(p.key) ? 'checked' : ''} ${g.locked ? 'disabled' : ''}></td>`).join('')}</tr>`).join('')).join('')}
      <tr class="sec"><td><b>${t('Description')}</b></td>${groups.map((g, k) => `<td class="gcol"><input type="text" data-gdesc="${k}" value="${esc(Lonly(g.description) || L(g.description))}" ${g.locked ? 'disabled' : ''}></td>`).join('')}</tr>
      </tbody></table></div>
      <p class="muted small">${t('Tip: Trainee = learning only. Reception = what the daily front office needs. People are moved to another group under People → Edit. A group can only be deleted when nobody is in it.')}</p></div>`;
    $$('[data-g]', page).forEach(cb => cb.onchange = () => { const g = groups[+cb.dataset.g]; g.perms = cb.checked ? [...new Set([...g.perms, cb.dataset.p])] : g.perms.filter(p => p !== cb.dataset.p); });
    $$('[data-gname]', page).forEach(inp => inp.oninput = () => { groups[+inp.dataset.gname].name = setL(groups[+inp.dataset.gname].name, inp.value); });
    $$('[data-gdesc]', page).forEach(inp => inp.oninput = () => { groups[+inp.dataset.gdesc].description = setL(groups[+inp.dataset.gdesc].description, inp.value); });
    $$('[data-gcopy]', page).forEach(b => b.onclick = () => { const src = groups[+b.dataset.gcopy]; groups.push({ id: '', name: setL('', L(src.name) + ' 2'), description: src.description, perms: [...src.perms], members: 0 }); draw(); });
    $$('[data-gdel]', page).forEach(b => b.onclick = act(async () => {
      const g = groups[+b.dataset.gdel];
      if (g.members) throw new Error(t('Move the {0} people in this group to another group first (People → Edit).', g.members));
      if (await confirmBox(t('Delete group?'), t('“{0}” will be removed when you save.', L(g.name)))) { groups.splice(+b.dataset.gdel, 1); draw(); }
    }));
    $('#g-add').onclick = () => { groups.push({ id: '', name: setL('', t('New group')), description: '', perms: ['wiki.view', 'training.view', 'progress.view'], members: 0 }); draw(); };
    $('#g-save').onclick = act(async () => {
      const out = groups.map(g => ({ ...g, id: g.id || (L(g.name) || 'group').toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24) + '-' + Math.random().toString(36).slice(2, 5) }));
      await PUT('/api/groups', { groups: out });
      toast(t('Saved')); boot();
    });
  };
  draw();
});
