/* "Today": the page staff open at the start of every shift – updates, the team's daily checklist
   and the team board (notes + requests between teams). Managers get an overview tab. */

const TEAM_KEY = 'hh-team';
const hm = iso => iso ? new Date(iso).toLocaleTimeString(LANG() === 'de' ? 'de-AT' : 'en-GB', { hour: '2-digit', minute: '2-digit' }) : '';
const myTeam = () => { try { return localStorage.getItem(TEAM_KEY) || ''; } catch { return ''; } };
const setMyTeam = v => { try { localStorage.setItem(TEAM_KEY, v); } catch { /* storage blocked */ } };
let todayTimer = null;

/** Tabs at the top of Today: the shift page plus daily information, events and the contact book. */
const todayTabs = cur => `<nav class="td-tabs" aria-label="${esc(t('Today'))}">${[['', t('Today')], ['info', t('Daily information')], ['events', t('Events')],
  ...(can('contacts.view', 'contacts.manage') ? [['contacts', t('Contact book')]] : [])]
  .map(([k, label]) => `<a href="#/today${k ? '/' + k : ''}" class="${k === cur ? 'on' : ''}" ${k === cur ? 'aria-current="page"' : ''}>${esc(label)}</a>`).join('')}</nav>`;

route('today', async (page, sub, ...rest) => {
  const mgrView = sub === 'overview' && can('info.manage', 'people.manage');
  if (mgrView) return todayOverview(page);
  if (TODAY_TABS.includes(sub)) {
    clearInterval(todayTimer);
    if (sub === 'contacts' && !can('contacts.view', 'contacts.manage')) { page.innerHTML = `<div class="page">${todayTabs(sub)}${emptyState(t('Not available for your group'), t('Ask your manager if you need access.'))}</div>`; return; }
    await ROUTES[sub](page, ...rest);
    // the tabs go inside the page, above its heading (the sub-pages draw their lists inside, so they stay)
    const box = $('.page', page); if (box && !$('.td-tabs', box)) box.insertAdjacentHTML('afterbegin', todayTabs(sub));
    return;
  }
  let team = myTeam() || S.me.department || '';
  let shift = sessionStorage.getItem('hh-shift') || (new Date().getHours() < 14 ? 'morning' : 'evening');
  let r;
  const load = async () => { r = await GET('/api/today' + (team ? '?team=' + encodeURIComponent(team) : '')); team = r.team; };
  // new starters (first 2 weeks): the first-shift cheat sheet, until they say they have read it
  let sv = null;
  let ak = null;
  // daily 2 minutes: streak and today's three questions
  const qzP = GET('/api/quiz/summary').catch(() => null);
  if (S.me.newHire) [sv, ak] = await Promise.all([GET('/api/survival').catch(() => null), GET('/api/asks').catch(() => null)]);
  const qz = await qzP;
  const ns = S.me.newHire ? await nextStepCard({ quiet: true }) : '';
  await load();
  let firstVisit = !myTeam() && !S.me.department && r.teams.length > 1, picking = firstVisit;
  const dayName = new Date().toLocaleDateString(LANG() === 'de' ? 'de-AT' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

  const updateCard = n => `<div class="today-upd ${n.level !== 'update' ? 'urgent' : ''} ${n.readByMe ? 'read' : ''}">
      <div class="row between" style="gap:8px;flex-wrap:wrap">${levelPill(n)}<span class="muted small">${esc(n.createdByName)} · ${esc(fmtDate(n.from))}</span></div>
      <h3>${esc(n.title)}</h3>${n.body ? `<div class="md small">${md(n.body)}</div>` : ''}
      ${(n.files || []).length ? `<div class="stack" style="gap:6px">${fileBtns(n.files)}</div>` : ''}
      <div class="today-upd-foot">${n.readByMe ? `<span class="pill ok">✓ ${t('Got it')} · ${hm(n.readAt)}</span>` : `<button class="btn primary" data-got="${n.id}">✓ ${t('Got it')}</button>`}</div></div>`;
  const task = x => `<label class="today-task ${x.done ? 'done' : ''}"><input type="checkbox" data-task="${x.id}" ${x.done ? 'checked' : ''}>
      <span class="grow"><span class="tt">${esc(L(x.text))}</span>${x.done ? `<span class="muted small">${esc(x.done.name)} · ${hm(x.done.at)}</span>` : ''}</span>${x.done ? `<span class="td-face sm" title="${esc(x.done.name)}">${esc(initials(x.done.name))}</span>` : ''}</label>`;
  const reqCard = (p, incoming) => `<div class="today-req ${p.doneAt ? 'done' : ''} ${p.urgent && !p.doneAt ? 'urgent' : ''}">
      <div class="row between" style="gap:6px;flex-wrap:wrap"><span class="today-route">${incoming ? `${esc(p.team)} → <b>${t('us')}</b>` : `${t('us')} → <b>${esc(p.toTeam)}</b>`}</span>
        <span class="row" style="gap:6px">${p.room ? `<span class="pill">${t('Room')} ${esc(p.room)}</span>` : ''}${p.by ? `<span class="pill warn">${t('by {0}', esc(p.by))}</span>` : ''}${p.urgent ? `<span class="pill bad">${t('Urgent')}</span>` : ''}</span></div>
      <p>${esc(p.text)}</p>
      <div class="row between" style="gap:8px;flex-wrap:wrap"><span class="muted small">${esc(p.authorName)} · ${hm(p.createdAt)}${p.doneAt ? ` · ✓ ${esc(p.doneBy)} ${hm(p.doneAt)}` : ''}</span>
        <span class="row" style="gap:6px">${incoming ? (p.doneAt ? `<button class="btn ghost sm" data-undo="${p.id}">${t('Reopen')}</button>` : `<button class="btn primary sm" data-done="${p.id}">✓ ${t('Done')}</button>`) : (p.doneAt ? `<span class="pill ok">✓ ${t('Done')}</span>` : `<span class="pill">${t('Open')}</span>`)}
        ${p.mayDelete ? `<button class="btn ghost sm" data-del="${p.id}" aria-label="${esc(t('Delete'))}">✕</button>` : ''}</span></div></div>`;

  // a person as a small round face with initials – the page is about the people you work with
  const face = (n, cls = '') => `<span class="td-face ${cls}" aria-hidden="true">${esc(initials(n))}</span>`;
  const greet = () => { const h = new Date().getHours(); return h < 11 ? t('Good morning, {0}') : h < 18 ? t('Good afternoon, {0}') : t('Good evening, {0}'); };
  const draw = () => {
    const c = r.checklist[shift] || [];
    const done = c.filter(x => x.done).length;
    const openIn = r.requestsIn.filter(p => !p.doneAt).length;
    const first = S.me.name.split(/\s+/)[0];
    const lastHo = r.handovers[0];
    // colleagues' words first: handovers and notes from the team, newest first
    // handovers first (that is where a shift starts), then notes; newest first in each
    const fromTeam = [...r.handovers.map(x => ({ ho: true, ...x })), ...r.notes].sort((a, b) => !!b.ho - !!a.ho || b.createdAt.localeCompare(a.createdAt));
    const people = [
      ...(ak?.buddy ? [{ name: ak.buddy.name, role: t('Your buddy'), href: '#/ask' }] : []),
      ...(r.onDuty || []).map(x => ({ name: x.name, role: x.duty, tel: x.phone })),
    ];
    const here = (r.here || []).filter(n => !people.some(p => p.name === n));
    page.innerHTML = `<div class="page today td-human">${todayTabs('')}
      <header class="td-hello">
        <div class="muted small">${esc(dayName)}</div>
        <h1>${esc(greet().replace('{0}', first))}</h1>
        <p class="td-sub">${lastHo ? t('{0} left you a handover – start there.', esc(lastHo.authorName)) : openIn ? t('Another team needs something from you – see below.') : t('Here is what your team needs today.')}</p>
        <div class="td-team">${picking ? `${firstVisit ? `<p><b>${t('Which team are you in?')}</b> ${t('We remember it on this device.')}</p>` : ''}<div class="bubbles">${r.teams.map(x => `<button class="bubble ${x === team && !firstVisit ? 'on' : ''}" data-team="${esc(x)}">${esc(x)}</button>`).join('')}</div>`
          : `<span>${t('Team')} <b>${esc(team)}</b></span> <button class="linkish" id="td-switch">${t('change')}</button>`}
          ${can('info.manage', 'people.manage') ? `<a class="linkish" href="#/today/overview">${t('Manager overview')}</a>` : ''}</div>
      </header>

      ${ns}
      ${people.length || here.length ? `<section class="td-people" aria-label="${esc(t('Who is here for you'))}">
        <h2>${t('Who is here for you')}</h2>
        <div class="td-people-row">${people.map(p => `<${p.href ? `a href="${p.href}"` : p.tel ? `a href="tel:${esc(p.tel.replace(/\s+/g, ''))}"` : 'div'} class="td-person">${face(p.name)}<span><b>${esc(p.name)}</b><small>${esc(p.role)}</small></span>${p.tel ? `<span class="td-call">${t('Call')}</span>` : ''}</${p.href || p.tel ? 'a' : 'div'}>`).join('')}
          ${here.length ? `<div class="td-person td-here"><span class="td-faces">${here.slice(0, 4).map(n => face(n, 'sm')).join('')}</span><span><b>${esc(here.slice(0, 3).join(', '))}${here.length > 3 ? ' +' + (here.length - 3) : ''}</b><small>${t(here.length === 1 ? 'is already working today' : 'are already working today')}</small></span></div>` : ''}</div>
      </section>` : ''}

      ${sv && !sv.read ? `<a class="td-starter" href="#/survival"><span class="td-starter-k">${t('For your first weeks')}</span>
        <b>${t('Unsure? That is normal. Three things to remember:')}</b>
        <ul>${sv.rules.slice(0, 3).map(x => `<li>${esc(L(x.title))}</li>`).join('')}</ul><span class="td-more">${t('Read the whole page')} →</span></a>` : ''}
      ${ak ? `<form class="td-ask" id="td-ask">${ak.buddy ? face(ak.buddy.name) : `<span class="td-face">?</span>`}
        <div class="grow"><label for="td-ask-t"><b>${ak.buddy ? t('Ask {0}', esc(ak.buddy.name.split(/\s+/)[0])) : t('Ask your trainers')}</b> <span class="muted small">${t('no question is too small')}</span></label>
        <div class="row"><input type="text" id="td-ask-t" maxlength="1000" placeholder="${esc(t('Type your question …'))}"><button class="btn primary" type="submit">${t('Send')}</button></div>
        ${ak.mine.some(a => a.unseen > 0) ? `<a class="small" href="#/ask">${t('You have a new answer')} →</a>` : ak.mine.length ? `<a class="small muted" href="#/ask">${t('My questions')} (${ak.mine.length}) →</a>` : ''}</div></form>` : ''}

      ${fromTeam.length ? `<section class="today-sec"><h2>${t('From your colleagues')}</h2><div class="td-msgs">${fromTeam.map(x => x.ho
        ? `<a class="td-msg ho ${x.important ? 'imp' : ''}" href="#/handover">${face(x.authorName)}<div class="grow"><div class="td-msg-h"><b>${esc(x.authorName)}</b> <span class="muted small">${t('handover')}${x.shift ? ' · ' + esc(x.shift) : ''} · ${esc(ago(x.createdAt))}</span>${x.important ? ` <span class="pill warn">${t('Important')}</span>` : ''}</div><p>${esc(x.text.slice(0, 260))}${x.text.length > 260 ? '…' : ''}</p></div></a>`
        : `<div class="td-msg">${face(x.authorName)}<div class="grow"><div class="td-msg-h"><b>${esc(x.authorName)}</b> <span class="muted small">${esc(ago(x.createdAt))}</span>${x.mayDelete ? `<button class="btn ghost sm" data-del="${x.id}" aria-label="${esc(t('Delete'))}">✕</button>` : ''}</div><p>${esc(x.text)}</p></div></div>`).join('')}</div></section>` : ''}

      ${r.updates.length ? `<section class="today-sec"><h2>${t('From the management')} ${r.updates.filter(n => !n.readByMe).length ? `<span class="pill bad">${r.updates.filter(n => !n.readByMe).length}</span>` : ''}</h2>
        <div class="stack">${r.updates.map(updateCard).join('')}</div></section>` : ''}

      ${r.requestsIn.length ? `<section class="today-sec"><h2>${t('Other teams ask us')} ${openIn ? `<span class="pill warn">${openIn}</span>` : ''}</h2><div class="stack">${r.requestsIn.map(p => reqCard(p, true)).join('')}</div></section>` : ''}

      <section class="today-sec"><h2>${t('What we do today')}</h2>
        <div class="seg" id="td-shift">${['morning', 'evening'].map(s => `<button data-s="${s}" class="${s === shift ? 'on' : ''}">${t(s === 'morning' ? 'Morning shift' : 'Evening shift')} <span class="muted small">${r.checklist[s].filter(x => x.done).length}/${r.checklist[s].length}</span></button>`).join('')}</div>
        ${c.length ? `<div class="today-prog">${progressBar(pct(done, c.length), done === c.length)}<b>${done === c.length ? t('All done – thank you!') : `${done}/${c.length}`}</b></div><div class="today-tasks">${c.map(task).join('')}</div>`
          : `<p class="muted">${t('No tasks for this shift yet.')} ${can('info.manage', 'people.manage') ? `<a href="#/today/overview">${t('Add tasks')}</a>` : ''}</p>`}</section>

      <section class="today-sec"><h2>${t('Tell your team')}</h2>
        <form class="today-post card" id="td-post">
          <div class="seg" id="td-type"><button type="button" data-k="note" class="on">${t('Message to my team')}</button><button type="button" data-k="request">${t('Ask another team')}</button></div>
          <div class="today-req-fields" hidden><div class="form-grid">
            <label class="f"><span>${t('To team')}</span><select id="td-to">${r.teams.filter(x => x !== team).map(x => `<option>${esc(x)}</option>`).join('')}</select></label>
            <label class="f"><span>${t('Room (optional)')}</span><input type="text" id="td-room" inputmode="numeric" maxlength="20"></label>
            <label class="f"><span>${t('By (time, optional)')}</span><input type="time" id="td-by"></label></div>
            <label class="toggle"><input type="checkbox" id="td-urgent"> ${t('Urgent')}</label></div>
          <textarea id="td-text" rows="2" placeholder="${esc(t('e.g. Room 214 first, guest arrives at 11:00'))}"></textarea>
          <button class="btn primary" type="submit">${t('Send')}</button></form>
        ${r.requestsOut.length ? `<h3>${t('What we asked other teams')}</h3><div class="stack">${r.requestsOut.map(p => reqCard(p, false)).join('')}</div>` : ''}
      </section>

      ${qz?.available ? `<a class="td-practice ${qz.doneToday ? 'done' : ''}" href="#/quiz"><span class="grow"><b>${t('Practise a little')}</b>
        <span class="muted small">${qz.doneToday ? t('Done for today – see you tomorrow!') : qz.answered ? t('{0} of {1} answered – keep going', qz.answered, qz.of) : t('3 short questions from your work · about 2 minutes')}${qz.streak > 1 ? ' · ' + t('{0} days in a row', qz.streak) : ''}</span></span>
        <span class="td-more">${qz.doneToday ? '✓' : t('Start') + ' →'}</span></a>` : ''}
      ${sv && sv.read ? `<p class="small"><a href="#/survival">${t('First shift: what to do when you are unsure')} →</a></p>` : ''}
    </div>`;
    wire();
  };
  const reload = async () => { await load(); draw(); };
  const wire = () => {
    $('#td-ask') && ($('#td-ask').onsubmit = act(async e => { e.preventDefault(); const v = $('#td-ask-t').value;
      await POST('/api/asks', { text: v, to: ak.buddy ? 'buddy' : 'trainers' }); toast(t('Sent – you will get a note when someone answers.')); $('#td-ask-t').value = ''; ak = await GET('/api/asks'); draw(); }));
    $$('[data-team]').forEach(b => b.onclick = act(async () => { team = b.dataset.team; setMyTeam(team); firstVisit = picking = false; await reload(); }));
    $('#td-switch') && ($('#td-switch').onclick = () => { picking = true; draw(); });
    $$('#td-shift [data-s]').forEach(b => b.onclick = () => { shift = b.dataset.s; sessionStorage.setItem('hh-shift', shift); draw(); });
    $$('[data-task]').forEach(cb => cb.onchange = act(async () => {
      try { r.checklist = await POST('/api/today/tick', { taskId: cb.dataset.task, done: cb.checked }); } catch (e) { cb.checked = !cb.checked; throw e; }
      draw();
    }));
    $$('[data-got]').forEach(b => b.onclick = act(async () => {
      const n = r.updates.find(x => x.id === b.dataset.got);
      if (n.printRequired) await openNotice(n); else { await POST('/api/notices/' + n.id + '/read', {}); refreshNotices(); }
      await reload();
    }));
    let kind = 'note';
    $$('#td-type [data-k]').forEach(b => b.onclick = () => { kind = b.dataset.k; $$('#td-type [data-k]').forEach(x => x.classList.toggle('on', x === b)); $('.today-req-fields').hidden = kind !== 'request'; });
    $('#td-post').onsubmit = act(async e => {
      e.preventDefault();
      await POST('/api/board', { type: kind, team, toTeam: $('#td-to')?.value, room: $('#td-room').value, by: $('#td-by').value, urgent: $('#td-urgent').checked, text: $('#td-text').value });
      toast(t(kind === 'request' ? 'Request sent' : 'Posted')); await reload();
    });
    $$('[data-done]').forEach(b => b.onclick = act(async () => { await PUT('/api/board/' + b.dataset.done + '/done', { done: true }); await reload(); }));
    $$('[data-undo]').forEach(b => b.onclick = act(async () => { await PUT('/api/board/' + b.dataset.undo + '/done', { done: false }); await reload(); }));
    $$('[data-del]').forEach(b => b.onclick = act(async () => { if (await confirmBox(t('Delete this post?'), '')) { await DEL('/api/board/' + b.dataset.del); await reload(); } }));
  };
  draw();
  // keep a shared tablet up to date: refresh every minute unless someone is typing
  clearInterval(todayTimer);
  todayTimer = setInterval(async () => {
    if (currentRoute()[0] !== 'today' || currentRoute()[1]) return clearInterval(todayTimer);
    if (document.hidden || $('#td-text')?.value || document.activeElement?.closest?.('#td-post') || $('.modal')) return;
    try { await load(); draw(); } catch { /* offline for a moment */ }
  }, 60000);
});

async function todayOverview(page) {
  const o = await GET('/api/today/overview');
  const bar = x => x.total ? `${progressBar(pct(x.done, x.total), x.done === x.total)}<span class="small">${x.done}/${x.total}</span>` : `<span class="muted small">${t('no tasks')}</span>`;
  page.innerHTML = `<div class="page wide today">
    <div class="crumbs"><a href="#/today">${t('Today')}</a> / ${t('Manager overview')}</div>
    <div class="page-head"><div><h1>${t('Manager overview')}</h1><p>${t('How far each team is today, who hasn’t read the updates, and every request between teams.')}</p></div>
      ${can('info.manage') ? `<button class="btn primary" id="ov-upd">+ ${t('Post update')}</button>` : ''}</div>
    <div class="ov-teams">${o.teams.map(x => `<div class="card ov-team"><div class="row between"><h3>${esc(x.team)}</h3><button class="btn ghost sm" data-edit="${esc(x.team)}">${t('Edit tasks')}</button></div>
      <div class="ov-row"><span>${t('Morning')}</span>${bar(x.morning)}</div><div class="ov-row"><span>${t('Evening')}</span>${bar(x.evening)}</div>
      <div class="row" style="gap:6px;flex-wrap:wrap">${x.openIn ? `<span class="pill warn">${t('{0} open requests for this team', x.openIn)}</span>` : `<span class="pill ok">${t('No open requests')}</span>`}</div>
      <a class="small" href="#/today" data-go="${esc(x.team)}">${t('Open team view')} ›</a></div>`).join('')}</div>

    <div class="grid c2 section">
      <div class="card"><div class="card-head"><h3>${t('Updates today')}</h3><a class="small" href="#/today/info">${t('All information')} ›</a></div>
        ${o.updates.length ? `<div class="list">${o.updates.map(n => `<div class="li" style="display:block"><div class="row between" style="gap:8px">${levelPill(n)}<b class="small">${t('{0} of {1} read', n.readCount, n.audience)}</b></div>
          <div class="t" style="margin:6px 0 4px">${esc(n.title)}</div>
          ${n.unread.length ? `<div class="small"><span class="muted">${t('Not read yet:')}</span> ${n.unread.map(esc).join(', ')}</div>` : `<div class="small ok-text">✓ ${t('Everyone has read it')}</div>`}
          ${(n.departments || []).length ? `<div class="muted small">${t('For')}: ${n.departments.map(esc).join(', ')}</div>` : ''}</div>`).join('')}</div>` : `<p class="muted">${t('No updates today.')}</p>`}</div>
      <div class="card"><div class="card-head"><h3>${t('Requests between teams')}</h3></div>
        ${o.requests.length ? `<div class="list">${o.requests.map(p => `<div class="li"><div class="grow"><div class="t">${esc(p.team)} → ${esc(p.toTeam)}${p.room ? ` · ${t('Room')} ${esc(p.room)}` : ''}${p.by ? ` · ${t('by {0}', esc(p.by))}` : ''}</div>
          <div class="s">${esc(p.text)}</div><div class="muted small">${esc(p.authorName)} · ${esc(fmtDate(p.createdAt))} ${hm(p.createdAt)}${p.doneAt ? ` · ✓ ${esc(p.doneBy)} ${hm(p.doneAt)}` : ''}</div></div>
          ${p.doneAt ? `<span class="pill ok">✓ ${t('Done')}</span>` : `<span class="pill ${p.urgent ? 'bad' : 'warn'}">${t(p.urgent ? 'Urgent' : 'Open')}</span>`}</div>`).join('')}</div>` : `<p class="muted">${t('No requests in the last two days.')}</p>`}</div></div></div>`;
  $$('[data-go]').forEach(a => a.onclick = () => setMyTeam(a.dataset.go));
  $$('[data-edit]').forEach(b => b.onclick = () => editTeamTasks(b.dataset.edit).then(() => todayOverview(page)));
  $('#ov-upd') && ($('#ov-upd').onclick = () => noticeForm(null, () => todayOverview(page), { level: 'update' }));
}

/** Edit a team's Morning and Evening tasks: one task per line. */
async function editTeamTasks(team) {
  const cur = await GET('/api/team-tasks?team=' + encodeURIComponent(team));
  const lines = sh => cur[sh].map(x => L(x.text)).join('\n');
  return modal(t('Tasks for {0}', team), `<div class="stack"><p class="muted small" style="margin:0">${t('One task per line. The list starts fresh every day; ticks of unchanged tasks stay.')}</p>
    <label class="f"><span>${t('Morning')}</span><textarea id="tt-m" rows="7">${esc(lines('morning'))}</textarea></label>
    <label class="f"><span>${t('Evening')}</span><textarea id="tt-e" rows="7">${esc(lines('evening'))}</textarea></label></div>`, { wide: true, actions: [{ label: 'Cancel' }, { label: t('Save'), primary: true, onClick: async b => {
      const pack = (sh, el) => $(el, b).value.split('\n').map(s => s.trim()).filter(Boolean).map(s => ({ id: (cur[sh].find(x => L(x.text) === s) || {}).id, text: s }));
      await PUT('/api/team-tasks', { team, morning: pack('morning', '#tt-m'), evening: pack('evening', '#tt-e') });
      toast(t('Saved'));
    } }] });
}
