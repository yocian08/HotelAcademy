/* Daily information (red IMPORTANT / MUST READ bar + pop-up), events & function sheets, shift takeover at sign-in. */

const NOTICE_LEVELS = { important: 'IMPORTANT', mustread: 'MUST READ', update: 'Update' };
const isUrgent = n => n && n.level !== 'update';
const levelPill = n => isUrgent(n) ? `<span class="pill bad">${esc(levelLabel(n.level))}</span>` : `<span class="pill accent">${esc(levelLabel(n.level))}</span>`;
const levelLabel = l => t(NOTICE_LEVELS[l] || NOTICE_LEVELS.important);
const fileBtns = (files, small = true) => (files || []).map(f => `<span class="file-row"><b>${esc(f.name)}</b>
  <a class="btn ${small ? 'sm' : ''}" href="${fileUrl(f.url)}" target="_blank">${t('Open / print')}</a>
  <a class="btn ghost ${small ? 'sm' : ''}" href="${fileUrl(f.url)}" download="${esc(f.name)}">⬇</a></span>`).join('');

/* ---------------- red bar at the top ---------------- */
let noticeCache = [];
async function refreshNotices() {
  const bar = $('#notice-bar');
  if (!bar) return;
  noticeCache = await GET('/api/notices').catch(() => []);
  // only urgent notices go in the red bar; normal updates live on the Today page
  const urgent = noticeCache.filter(isUrgent);
  if (!urgent.length) { bar.innerHTML = ''; return; }
  const shown = urgent.slice(0, 3);
  bar.innerHTML = shown.map(n => `<button class="notice-strip ${n.readByMe ? 'done' : ''}" data-notice="${n.id}">
      <span class="notice-lvl">${esc(levelLabel(n.level))}</span><span class="notice-title">${esc(n.title)}</span>
      ${n.printRequired && !n.printedByMe ? `<span class="notice-tag">${t('Print out')}</span>` : ''}
      <span class="notice-go">${n.readByMe ? '✓ ' + t('Read') : t('Read now')} ›</span></button>`).join('')
    + (urgent.length > 3 ? `<a class="notice-more" href="#/today/info">${t('{0} more', urgent.length - 3)} ›</a>` : '');
  $$('[data-notice]', bar).forEach(b => b.onclick = () => openNotice(noticeCache.find(n => n.id === b.dataset.notice)));
}

/** Pop-up for one notice. Resolves when closed. */
function openNotice(n) {
  if (!n) return Promise.resolve();
  const p = modal(levelLabel(n.level) + ' – ' + n.title, `<div class="stack">
      <div class="row" style="gap:8px;flex-wrap:wrap">${levelPill(n)}
        <span class="muted small">${esc(fmtDate(n.from))}${n.to !== n.from ? ' – ' + esc(fmtDate(n.to)) : ''} · ${esc(n.createdByName)}</span></div>
      ${n.body ? `<div class="md">${md(n.body)}</div>` : ''}
      ${(n.files || []).length ? `<div class="stack" style="gap:8px">${fileBtns(n.files, false)}</div>` : ''}
      ${n.printRequired ? `<label class="toggle notice-print"><input type="checkbox" id="nt-printed" ${n.printedByMe ? 'checked' : ''}> ${t('I have printed it out and put it at the desk')}</label>` : ''}
    </div>`, { wide: true, actions: n.readByMe && (!n.printRequired || n.printedByMe) ? [{ label: 'Close', primary: true }] : [{ label: t('Later') }, { label: '✓ ' + t(isUrgent(n) ? 'Read & understood' : 'Got it'), primary: true, onClick: async b => {
      const printed = !!$('#nt-printed', b)?.checked;
      if (n.printRequired && !printed) throw new Error(t('Please print it out and tick "Printed" first'));
      await POST('/api/notices/' + n.id + '/read', { printed });
      toast(t('Confirmed'));
    } }] });
  if (isUrgent(n)) modal.last.classList.add('notice-modal');
  return p.then(() => refreshNotices());
}

/* ---------------- after sign-in: unread notices, then the previous shift's checklist ---------------- */
async function afterSignIn() {
  try {
    // not in the Shiftora sales demo: visitors want to look around, not set up the app
    if (!S.me.techLevel && !sessionStorage.getItem('hh-techq-later') && BASE !== '/try') await techLevelModal();
    if (S.me.role === 'trainee' && !sessionStorage.getItem('hh-checkin-later-' + today())) {
      const c = await GET('/api/checkin/today?date=' + today()).catch(() => null);
      if (c && c.ask) await checkinModal();
    }
    await refreshNotices();
    for (const n of noticeCache.filter(x => !x.readByMe && isUrgent(x))) await openNotice(n);
    if (can('checklists.use', 'handover.use') && !sessionStorage.getItem('hh-takeover-later')) {
      const s = await GET('/api/takeover').catch(() => null);
      if (s) await takeoverModal(s);
    }
  } finally {
    window.hhStartupBusy = false;
    Tours.afterRender(currentRoute()[0]); // now the welcome tour may start
  }
}

/** First sign-in: beginner with computers or not? Beginners get the short menu. "Ask me later" or ✕ asks again at the next sign-in. */
async function techLevelModal() {
  const shown = modal(t('Welcome! One quick question'), `<div class="stack tq">
      <p style="margin:0">${t('How sure are you with computers and phones? Then we can set up the app to suit you. You can change this at any time under My account.')}</p>
      <button type="button" class="btn lg tq-opt" data-lvl="beginner"><b>${t('I am a beginner')}</b><span>${t('Short menu with only the most important pages and big buttons.')}</span></button>
      <button type="button" class="btn lg tq-opt" data-lvl="confident"><b>${t('I am confident')}</b><span>${t('Full menu straight away. I find my way around myself.')}</span></button></div>`,
    { actions: [{ label: t('Ask me later') }] });
  const back = [...document.querySelectorAll('.modal-back')].pop();
  $$('[data-lvl]', back).forEach(b => b.onclick = act(async () => { await setTechLevel(b.dataset.lvl); $('[data-x]', back).click(); }));
  await shown;
  if (!S.me.techLevel) sessionStorage.setItem('hh-techq-later', '1');
}
/** Trainees, once a day: how are you, how is Shiji going? The answer goes to their trainer, buddy and manager. */
const MOOD = ['Very bad', 'Not so good', 'OK', 'Good', 'Very good'];
const SHIJI = ['Not at all', 'Hard', 'So-so', 'Well', 'Very well'];
async function checkinModal() {
  const scale = (name, labels) => `<div class="ci-scale" data-q="${name}" role="radiogroup">${labels.map((l, i) =>
    `<button type="button" class="ci-opt" role="radio" aria-checked="false" data-v="${i + 1}"><b>${i + 1}</b><span>${t(l)}</span></button>`).join('')}</div>`;
  const ans = { mood: 0, shiji: 0 };
  const shown = modal(t('How are you today?'), `<div class="stack ci">
      <p class="muted small" style="margin:0">${t('A quick check-in, once a day. Your trainer, your buddy and your manager see your answer, so they can help you.')}</p>
      <div><b>${t('How are you today?')}</b>${scale('mood', MOOD)}</div>
      <div><b>${t('How are you getting on with {0}?', pmsName())}</b>${scale('shiji', SHIJI)}</div>
      <label class="f"><span>${t('Anything you want to tell them? (optional)')}</span><textarea id="ci-note" rows="2" maxlength="500"></textarea></label>
    </div>`, { actions: [{ label: t('Later') }, { label: t('Send'), primary: true, onClick: async () => {
      if (!ans.mood || !ans.shiji) throw new Error(t('Please answer both questions'));
      await POST('/api/checkin', { mood: ans.mood, shiji: ans.shiji, note: $('#ci-note').value, date: today() });
      toast(t('Thank you! Your trainer can see it.'));
    } }] });
  const back = [...document.querySelectorAll('.modal-back')].pop();
  $$('.ci-scale', back).forEach(sc => $$('.ci-opt', sc).forEach(b => b.onclick = () => {
    ans[sc.dataset.q] = Number(b.dataset.v);
    $$('.ci-opt', sc).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
  }));
  await shown;
  // "Later" or ✕: ask again tomorrow (or at the next sign-in today if the app is opened fresh)
  sessionStorage.setItem('hh-checkin-later-' + today(), '1');
}
async function setTechLevel(lvl) {
  const me = await PUT('/api/me/prefs', { techLevel: lvl, simpleMenu: lvl === 'beginner' });
  Object.assign(S.me, { techLevel: me.techLevel, simpleMenu: me.simpleMenu });
  renderShell(); router();
}

function takeoverModal(s) {
  const items = (s.sections || []).flatMap(sec => (sec.items || []).map(i => ({ ...i, sec: sec.title })));
  const open = items.filter(i => !i.checked);
  const p = modal(t('Take over the shift'), `<div class="stack">
      <p style="margin:0">${t('{0} finished the last shift. Read their checklist and confirm that everything is done before you start.', `<b>${esc(s.userName)}</b>`)}</p>
      <div class="card" style="padding:14px 16px">
        <div class="row between" style="flex-wrap:wrap;gap:6px"><b>${esc(s.title)}</b><span class="muted small">${esc(fmtDate(s.date))}${s.shift ? ' · ' + esc(s.shift) : ''} · ${t('signed {0}', ago(s.createdAt))}</span></div>
        ${s.mode === 'paper' ? `<p class="muted small">${t('Filled in on paper – open the PDF to see the scan.')}</p>` : `<p class="muted small" style="margin:6px 0">${t('{0} of {1} points ticked', items.length - open.length, items.length)}</p>
        <ul class="to-items">${items.map(i => `<li class="${i.checked ? 'ok' : 'no'}">${i.checked ? '✓' : '✗'} ${esc(i.text)}</li>`).join('')}</ul>`}
        ${s.notes ? `<div class="to-notes"><b>${t('Shift notes')}</b><div>${esc(s.notes).replace(/\n/g, '<br>')}</div></div>` : ''}
        <a class="btn sm" style="margin-top:10px" href="${fileUrl(`/api/submissions/${s.id}/pdf`)}" target="_blank">${t('Open PDF')}</a>
      </div>
      ${open.length ? `<div class="to-warn">${t('Not ticked: {0} – check and sort it out before you confirm.', open.length)}</div>` : ''}
      <label class="toggle"><input type="checkbox" id="to-ok"> <b>${t('I have read the checklist and checked that everything is done')}</b></label>
      <label class="f"><span>${t('Note (optional)')}</span><textarea id="to-note" rows="2" placeholder="${esc(t('e.g. cash counted, room 214 still out of order'))}"></textarea></label>
      <label class="f"><span>${t('Your name')}</span><input type="text" id="to-name" value="${esc(S.me.name)}"></label>
      <div id="to-pad"></div></div>`, { wide: true, actions: [
    { label: t('Later'), onClick: () => { sessionStorage.setItem('hh-takeover-later', '1'); } },
    { label: '✓ ' + t('Confirm & sign'), primary: true, onClick: async b => {
      if (!$('#to-ok', b).checked) { $('#to-ok', b).scrollIntoView({ block: 'center', behavior: 'smooth' }); throw new Error(t('Tick that you have read and checked everything')); }
      if (pad.isEmpty()) { $('#to-pad', b).scrollIntoView({ block: 'center', behavior: 'smooth' }); throw new Error(t('Please sign')); }
      await POST('/api/takeover/' + s.id, { confirmed: true, signedName: $('#to-name', b).value, note: $('#to-note', b).value, signature: pad.toDataURL() });
      toast(t('Shift taken over'));
    } }] });
  const pad = signaturePad($('#to-pad', modal.last));
  return p;
}

/* ---------------- page: daily information ---------------- */
route('info', async page => {
  const mgr = can('info.manage');
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>${t('Daily information')}</h1><p>${t('Important information for the day. Red = must be read; some must be printed out for the desk.')}</p></div>
      ${mgr ? `<button class="btn primary" id="nt-new">+ ${t('New information')}</button>` : ''}</div>
    <div id="nt-list"></div></div>`;
  const load = act(async () => {
    const list = await GET('/api/notices?scope=all');
    const card = n => `<div class="card notice-card ${n.active ? 'active' : 'past'}">
      <div class="row between" style="gap:8px;flex-wrap:wrap"><div class="row" style="gap:8px;flex-wrap:wrap">
        ${levelPill(n)}${n.printRequired ? `<span class="pill">${t('Print out')}</span>` : ''}
        ${n.active ? `<span class="pill ok">${t('Active today')}</span>` : `<span class="pill">${n.from > today() ? t('Upcoming') : t('Ended')}</span>`}
        ${(n.departments || []).map(d => `<span class="pill">${esc(d)}</span>`).join('')}</div>
        <span class="muted small">${esc(fmtDate(n.from))}${n.to !== n.from ? ' – ' + esc(fmtDate(n.to)) : ''}</span></div>
      <h3 style="margin:10px 0 6px">${esc(n.title)}</h3>
      ${n.body ? `<div class="md">${md(n.body)}</div>` : ''}
      ${(n.files || []).length ? `<div class="stack" style="gap:6px;margin-top:8px">${fileBtns(n.files)}</div>` : ''}
      <div class="row between" style="margin-top:12px;gap:8px;flex-wrap:wrap">
        <span class="muted small">${mgr ? (n.reads.length ? t('Read by {0}', n.reads.map(r => esc(r.name) + (r.printed ? ' (' + t('printed') + ')' : '')).join(', ')) : t('Nobody has read it yet')) : esc(n.createdByName)}</span>
        <span class="row" style="gap:6px">${mgr ? `<button class="btn ghost sm" data-edit="${n.id}">${t('Edit')}</button><button class="btn ghost sm danger" data-del="${n.id}">${t('Delete')}</button>` : ''}
          ${n.active ? (n.readByMe ? `<span class="pill ok">✓ ${t('You confirmed')}</span>` : `<button class="btn primary sm" data-open="${n.id}">${t('Read now')}</button>`) : ''}</span></div></div>`;
    $('#nt-list').innerHTML = list.length ? `<div class="stack">${list.map(card).join('')}</div>` : emptyState(t('No information at the moment'), mgr ? t('Add information that reception must know today.') : t('Managers post important information here.'));
    $$('[data-open]').forEach(b => b.onclick = () => openNotice(list.find(n => n.id === b.dataset.open)).then(load));
    $$('[data-edit]').forEach(b => b.onclick = () => noticeForm(list.find(n => n.id === b.dataset.edit), load));
    $$('[data-del]').forEach(b => b.onclick = async () => { if (await confirmBox(t('Delete this information?'), t('It disappears for everyone.'))) { await DEL('/api/notices/' + b.dataset.del); load(); refreshNotices(); } });
  });
  if (mgr) $('#nt-new').onclick = () => noticeForm(null, load);
  load();
});

/** Attached PDFs editor inside a form: returns { get() } */
function filesEditor(host, start) {
  let list = [...(start || [])];
  const draw = () => {
    host.innerHTML = `${list.map((f, i) => `<span class="file-row"><b>${esc(f.name)}</b><button type="button" class="btn ghost sm" data-rm="${i}">${t('Remove')}</button></span>`).join('')}
      <button type="button" class="btn sm" data-add>+ ${t('Attach PDF or photo')}</button>`;
    $$('[data-rm]', host).forEach(b => b.onclick = () => { list.splice(+b.dataset.rm, 1); draw(); });
    $('[data-add]', host).onclick = async () => { const f = await uploadFile(); if (f) { list.push({ url: f.url, name: f.name }); draw(); } };
  };
  draw();
  return { get: () => list };
}

function noticeForm(n, done, preset = {}) {
  const x = n || { level: 'important', title: '', body: '', from: today(), to: today(), departments: [], printRequired: false, files: [], ...preset };
  modal(n ? t('Edit information') : t('New information'), `<div class="stack">
    <div class="form-grid"><label class="f"><span>${t('Type')}</span><select id="nf-level">
        <option value="important" ${x.level === 'important' ? 'selected' : ''}>${t('IMPORTANT')}</option>
        <option value="mustread" ${x.level === 'mustread' ? 'selected' : ''}>${t('MUST READ')}</option>
        <option value="update" ${x.level === 'update' ? 'selected' : ''}>${t('Update (not urgent)')}</option></select></label>
      <label class="f"><span>${t('Title')}</span><input type="text" id="nf-title" value="${esc(x.title)}" placeholder="${esc(t('e.g. Water off on floor 3 from 10:00'))}"></label></div>
    <label class="f"><span>${t('Text')}</span><textarea id="nf-body" rows="6">${esc(x.body)}</textarea></label>
    <div class="form-grid"><label class="f"><span>${t('Show from')}</span><input type="date" id="nf-from" value="${esc(x.from)}"></label>
      <label class="f"><span>${t('Until (including)')}</span><input type="date" id="nf-to" value="${esc(x.to)}"></label></div>
    <div class="f"><span>${t('For departments')}</span><div class="chip-pick">${S.settings.departments.map(d => `<label class="chip-opt"><input type="checkbox" value="${esc(d)}" ${(x.departments || []).includes(d) ? 'checked' : ''}><span>${esc(d)}</span></label>`).join('')}</div>
      <small class="muted">${t('Nothing ticked = everyone.')}</small></div>
    <div class="f"><span>${t('PDF / attachment')}</span><div id="nf-files" class="stack" style="gap:6px"></div></div>
    <label class="toggle"><input type="checkbox" id="nf-print" ${x.printRequired ? 'checked' : ''}> ${t('Must be printed out (staff confirm that they printed it)')}</label>
    ${n ? `<p class="muted small" style="margin:0">${t('If you change the text or attachment, everyone has to read it again.')}</p>` : ''}</div>`, { wide: true, actions: [{ label: 'Cancel' }, { label: t('Save'), primary: true, onClick: async b => {
    const body = { level: $('#nf-level', b).value, title: $('#nf-title', b).value, body: $('#nf-body', b).value, from: $('#nf-from', b).value, to: $('#nf-to', b).value,
      departments: $$('.chip-pick input:checked', b).map(i => i.value), printRequired: $('#nf-print', b).checked, files: fe.get() };
    n ? await PUT('/api/notices/' + n.id, body) : await POST('/api/notices', body);
    toast(t('Saved')); done(); refreshNotices();
  } }] });
  const fe = filesEditor($('#nf-files', modal.last), x.files);
}

/* ---------------- page: events & function sheets ---------------- */
route('events', async page => {
  let days = 30;
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>${t('Events')}</h1><p>${t('Today\'s events and function sheets, what is coming up, and where to find every room.')}</p></div>
      <span class="row" style="gap:8px" id="ev-actions"></span></div>
    <div id="ev-body"></div></div>`;
  const evCard = e => `<div class="card ev-card">
      <div class="ev-time">${e.start ? esc(e.start) + (e.end ? '<small>– ' + esc(e.end) + '</small>' : '') : `<small>${t('all day')}</small>`}</div>
      <div class="ev-main"><div class="row between" style="gap:8px;flex-wrap:wrap"><h3>${esc(e.title)}</h3>
        ${S._evEdit ? `<span class="row" style="gap:4px"><button class="btn ghost sm" data-eedit="${e.id}">${t('Edit')}</button><button class="btn ghost sm danger" data-edel="${e.id}">${t('Delete')}</button></span>` : ''}</div>
        <div class="row ev-meta">${e.room ? `<span class="pill accent">${esc(e.room)}</span>` : ''}${e.pax ? `<span class="pill">${e.pax} ${t('people')}</span>` : ''}${e.organiser ? `<span class="pill">${esc(e.organiser)}</span>` : ''}</div>
        ${e.where ? `<p class="ev-where"><b>${t('How to get there')}:</b> ${esc(e.where)}</p>` : ''}
        ${e.contact ? `<p class="muted small" style="margin:4px 0">${t('Contact')}: ${esc(e.contact)}</p>` : ''}
        ${e.notes ? `<div class="ev-notes">${esc(e.notes).replace(/\n/g, '<br>')}</div>` : ''}
        ${(e.files || []).length ? `<div class="stack" style="gap:6px;margin-top:8px">${fileBtns(e.files)}</div>` : ''}</div></div>`;
  const load = act(async () => {
    const r = await GET('/api/events?days=' + days);
    S._evEdit = r.mayEdit;
    $('#ev-actions').innerHTML = r.mayEdit ? `<button class="btn" id="ev-guide-edit">${t('Edit room guide')}</button><button class="btn primary" id="ev-new">+ ${t('New event')}</button>` : '';
    const todays = r.events.filter(e => e.date === r.today), later = r.events.filter(e => e.date > r.today);
    const byDay = later.reduce((m, e) => ((m[e.date] = m[e.date] || []).push(e), m), {});
    $('#ev-body').innerHTML = `
      <h2 class="ev-h">${t('Today')} · ${esc(fmtDate(r.today))}</h2>
      ${todays.length ? `<div class="stack">${todays.map(evCard).join('')}</div>` : emptyState(t('No events today'), t('Nothing booked in the function rooms today.'))}
      <div class="row between" style="margin:26px 0 10px;flex-wrap:wrap;gap:8px"><h2 class="ev-h" style="margin:0">${t('Coming up')}</h2>
        <div class="tabs" id="ev-days">${[[7, '7 days'], [30, '30 days'], [90, '90 days']].map(([v, l]) => `<button data-d="${v}" class="${v === days ? 'on' : ''}">${t(l)}</button>`).join('')}</div></div>
      ${Object.keys(byDay).length ? Object.entries(byDay).map(([d, l]) => `<h3 class="ev-day">${esc(fmtDate(d))}</h3><div class="stack">${l.map(evCard).join('')}</div>`).join('') : emptyState(t('Nothing planned yet'), '')}
      <h2 class="ev-h" style="margin-top:26px">${t('Where to find everything')}</h2>
      <div class="card">${r.guide && (r.guide.body || (r.guide.files || []).length) ? `${r.guide.body ? `<div class="md">${md(r.guide.body)}</div>` : ''}${(r.guide.files || []).length ? `<div class="stack" style="gap:6px;margin-top:8px">${fileBtns(r.guide.files)}</div>` : ''}
        <p class="muted small" style="margin:10px 0 0">${t('Updated by {0}', esc(r.guide.updatedByName || ''))} · ${ago(r.guide.updatedAt)}</p>`
        : `<p class="muted" style="margin:0">${r.mayEdit ? t('Describe your seminar rooms, floors and directions here, and attach a floor plan.') : t('No room guide yet – ask your manager.')}</p>`}</div>`;
    $$('#ev-days [data-d]').forEach(b => b.onclick = () => { days = +b.dataset.d; load(); });
    $$('[data-eedit]').forEach(b => b.onclick = () => eventForm(r.events.find(e => e.id === b.dataset.eedit), load));
    $$('[data-edel]').forEach(b => b.onclick = async () => { if (await confirmBox(t('Delete this event?'), t('It disappears for everyone.'))) { await DEL('/api/events/' + b.dataset.edel); load(); } });
    if (r.mayEdit) {
      $('#ev-new').onclick = () => eventForm(null, load);
      $('#ev-guide-edit').onclick = () => guideForm(r.guide, load);
    }
  });
  load();
});

function eventForm(e, done) {
  const x = e || { date: today(), start: '', end: '', title: '', room: '', where: '', pax: '', organiser: '', contact: '', notes: '', files: [] };
  modal(e ? t('Edit event') : t('New event'), `<div class="stack">
    <label class="f"><span>${t('Name of the event')}</span><input type="text" id="ef-title" value="${esc(x.title)}" placeholder="${esc(t('e.g. Seminar Raiffeisen – sales training'))}"></label>
    <div class="form-grid three"><label class="f"><span>${t('Date')}</span><input type="date" id="ef-date" value="${esc(x.date)}"></label>
      <label class="f"><span>${t('From')}</span><input type="time" id="ef-start" value="${esc(x.start)}"></label>
      <label class="f"><span>${t('To')}</span><input type="time" id="ef-end" value="${esc(x.end)}"></label></div>
    <div class="form-grid"><label class="f"><span>${t('Room')}</span><input type="text" id="ef-room" value="${esc(x.room)}" placeholder="${esc(t('e.g. Seminar room 2'))}"></label>
      <label class="f"><span>${t('Number of people')}</span><input type="number" min="0" id="ef-pax" value="${esc(x.pax || '')}"></label></div>
    <label class="f"><span>${t('How to get there')}</span><input type="text" id="ef-where" value="${esc(x.where)}" placeholder="${esc(t('e.g. 1st floor, left after the lift, follow the signs'))}"></label>
    <div class="form-grid"><label class="f"><span>${t('Organiser / company')}</span><input type="text" id="ef-org" value="${esc(x.organiser)}"></label>
      <label class="f"><span>${t('Contact person')}</span><input type="text" id="ef-contact" value="${esc(x.contact)}" placeholder="${esc(t('Name, phone'))}"></label></div>
    <label class="f"><span>${t('Notes for reception')}</span><textarea id="ef-notes" rows="3" placeholder="${esc(t('Coffee break 10:30, lunch in the restaurant, parking for 12 cars…'))}">${esc(x.notes)}</textarea></label>
    <div class="f"><span>${t('Function sheet (PDF)')}</span><div id="ef-files" class="stack" style="gap:6px"></div></div></div>`, { wide: true, actions: [{ label: 'Cancel' }, { label: t('Save'), primary: true, onClick: async b => {
    const body = { title: $('#ef-title', b).value, date: $('#ef-date', b).value, start: $('#ef-start', b).value, end: $('#ef-end', b).value, room: $('#ef-room', b).value, pax: $('#ef-pax', b).value,
      where: $('#ef-where', b).value, organiser: $('#ef-org', b).value, contact: $('#ef-contact', b).value, notes: $('#ef-notes', b).value, files: fe.get() };
    e ? await PUT('/api/events/' + e.id, body) : await POST('/api/events', body);
    toast(t('Saved')); done();
  } }] });
  const fe = filesEditor($('#ef-files', modal.last), x.files);
}

function guideForm(g, done) {
  modal(t('Where to find everything'), `<div class="stack">
    <p class="muted small" style="margin:0">${t('Seminar rooms, floors, directions, where the projector and flipcharts are… Use **bold** and - lists.')}</p>
    <textarea id="gf-body" rows="12" placeholder="${esc(t('- **Seminar room 1** – ground floor, behind the restaurant'))}">${esc(g?.body || '')}</textarea>
    <div class="f"><span>${t('Floor plan / PDF')}</span><div id="gf-files" class="stack" style="gap:6px"></div></div></div>`, { wide: true, actions: [{ label: 'Cancel' }, { label: t('Save'), primary: true, onClick: async b => {
    await PUT('/api/venue-guide', { body: $('#gf-body', b).value, files: fe.get() }); toast(t('Saved')); done();
  } }] });
  const fe = filesEditor($('#gf-files', modal.last), g?.files || []);
}
