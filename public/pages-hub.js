/* Several hotels (switcher, hotel picker), reminders (bell) and the shift handover. */
/** first letter of a hotel's own name, without the group name in front (e.g. "Acme Hotel Graz" → "G") */
const hotelInitial = name => {
  const group = String(S.settings?.hotelName || '').trim().split(/\s+/)[0] || '';
  const re = group.length > 1 ? new RegExp('^' + group.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s+(Hotels?\\s+)?', 'i') : null;
  const own = re ? String(name || '').replace(re, '') : String(name || '');
  return (own || name || '?').trim().slice(0, 1).toUpperCase();
};

/* ---------------- hotels ---------------- */
const multiHotel = () => (S.settings.hotels || []).length > 1;
const hotelLabel = id => (S.settings.hotels || []).find(h => h.id === id)?.name || '';
/** Topbar: pick the hotel you work in (only shown when there is a choice). */
function hotelSwitch() {
  if (!multiHotel()) return '';
  const all = can('hotels.all'), list = S.hotels || [];
  if (list.length < 2 && !all) return `<span class="hotel-chip">${navIcon('hotel')}${esc(hotelLabel(S.hotel))}</span>`;
  return `<button type="button" class="hotel-chip hotel-bubble-btn" id="hotel-btn" aria-haspopup="true" title="${esc(t('Switch hotel'))}">${navIcon('hotel')}<span>${esc(S.hotel === '*' ? t('All hotels') : hotelLabel(S.hotel))}</span><span class="caret">▾</span></button>`;
}
/** Bubbles to pick the hotel – big, round, easy to tap. */
function wireHotelSwitch() {
  const btn = $('#hotel-btn');
  if (!btn) return;
  btn.onclick = e => {
    e.stopPropagation();
    if ($('#hotel-pop')) return $('#hotel-pop').remove();
    const all = can('hotels.all'), list = S.hotels || [];
    const opts = [...(all ? [{ id: '*', name: t('All hotels'), city: '' }] : []), ...list];
    const pop = document.createElement('div');
    pop.id = 'hotel-pop'; pop.className = 'hotel-pop';
    pop.innerHTML = `<div class="hotel-pop-h">${t('Which hotel are you working in?')}</div>
      ${opts.length > 8 ? `<input type="search" class="hotel-pop-q" placeholder="${esc(t('Filter hotels…'))}">` : ''}
      <div class="hotel-bubbles">${opts.map(h => `<button type="button" class="hotel-bubble ${S.hotel === h.id ? 'on' : ''}" data-h="${esc(h.id)}" data-name="${esc((h.name + ' ' + (h.city || '')).toLowerCase())}">
        <span class="hb-dot">${h.id === '*' ? '★' : esc(hotelInitial(h.name))}</span>
        <span class="hb-text"><b>${esc(h.name)}</b>${h.city ? `<small>${esc(h.city)}</small>` : ''}</span>${S.hotel === h.id ? '<span class="hb-check">✓</span>' : ''}</button>`).join('')}</div>`;
    document.body.appendChild(pop);
    const r = btn.getBoundingClientRect();
    pop.style.top = (r.bottom + window.scrollY + 8) + 'px';
    pop.style.left = Math.max(12, Math.min(r.left, window.innerWidth - pop.offsetWidth - 12)) + 'px';
    $('.hotel-pop-q', pop)?.addEventListener('input', ev => { const q = ev.target.value.toLowerCase(); $$('.hotel-bubble', pop).forEach(b => { b.hidden = q && !b.dataset.name.includes(q); }); });
    $$('.hotel-bubble', pop).forEach(b => b.onclick = () => {
      pop.remove();
      S.hotel = b.dataset.h; try { localStorage.setItem(HOTEL_KEY, S.hotel); } catch { /* blocked */ }
      S.usersCache = null; renderShell(); router();
    });
    setTimeout(() => document.addEventListener('click', function away(ev) { if (!ev.target.closest('#hotel-pop')) { $('#hotel-pop')?.remove(); document.removeEventListener('click', away); } }), 0);
  };
}
/** New wiki pages / checklists: head office → all hotels (nothing ticked); a hotel → its own hotel. */
const defaultHotels = () => can('content.central') ? [] : [S.hotel !== '*' ? S.hotel : S.hotels[0]?.id].filter(Boolean);
/** Checkbox chips to choose hotels. Read with readHotelPick(root). */
function hotelPickHtml(selected = [], { forPeople = false } = {}) {
  const sel = new Set(selected || []), list = S.hotels || [];
  const hint = forPeople ? t('Tick every hotel this person works in.')
    : can('content.central') ? t('Nothing ticked = all hotels. Tick hotels to make it local.') : t('Local content – only for the ticked hotels.');
  return `<div class="hotel-pick">${list.length > 8 ? `<input type="search" class="hp-filter" placeholder="${esc(t('Filter hotels…'))}">` : ''}
    <div class="hp-list">${list.map(h => `<label class="hp-item" data-name="${esc((h.name + ' ' + (h.city || '')).toLowerCase())}"><input type="checkbox" value="${esc(h.id)}" ${sel.has(h.id) ? 'checked' : ''}> ${esc(h.name)}</label>`).join('')}</div>
    <small class="muted">${esc(hint)}</small></div>`;
}
const readHotelPick = root => $$('.hotel-pick input[type=checkbox]:checked', root).map(x => x.value);
document.addEventListener('input', e => {
  if (!e.target.classList.contains('hp-filter')) return;
  const q = e.target.value.toLowerCase();
  $$('.hp-item', e.target.closest('.hotel-pick')).forEach(x => { x.hidden = q && !x.dataset.name.includes(q); });
});
/** Small pill on lists: which hotel a local item belongs to. */
const hotelPill = list => multiHotel() && (list || []).length ? `<span class="pill">${navIcon('hotel')}${esc(list.length === 1 ? hotelLabel(list[0]) : t('{0} hotels', list.length))}</span>` : '';

/* ---------------- reminders (bell) ---------------- */
let bellData = { items: [], count: 0, handovers: 0 }, bellTimer = null;
async function refreshBell() {
  if (!S.me || !$('#bell-btn')) return;
  try { bellData = await GET('/api/notifications'); } catch { return; }
  const n = $('#bell-n');
  if (n) { n.hidden = !bellData.count; n.textContent = bellData.count > 9 ? '9+' : bellData.count; n.classList.toggle('bad', bellData.items.some(i => i.level === 'bad')); }
  const ho = $('[data-nav="handover"]');
  if (ho) { $('.count', ho)?.remove(); if (bellData.handovers) ho.insertAdjacentHTML('beforeend', `<span class="count">${bellData.handovers}</span>`); }
  if ($('#bell-panel')) drawBell();
  clearTimeout(bellTimer); bellTimer = setTimeout(refreshBell, 3 * 60 * 1000);
}
const BELL_ICON = { ask: 'ask', handover: 'handover', course: 'learning', wiki: 'wiki', onboarding: 'onboarding', team: 'people' };
function drawBell() {
  $('#bell-panel').innerHTML = `<div class="bp-head"><b>${t('Reminders')}</b><span class="muted small">${bellData.count ? t('{0} open', bellData.count) : ''}</span></div>
    ${bellData.items.length ? `<div class="bp-list">${bellData.items.map(i => `<a class="bp-item ${i.level}" href="${esc(i.link)}"><span class="bp-ico">${navIcon(BELL_ICON[i.kind] || 'bell')}</span><span>${esc(i.text)}</span></a>`).join('')}</div>`
      : `<div class="bp-empty">${navIcon('competencies')}<b>${t('All done!')}</b><span>${t('Nothing is due right now.')}</span></div>`}
    <div class="bp-foot"><a href="javascript:void 0" id="bp-mail">${t('Email reminders')} →</a></div>`;
  $$('.bp-item', $('#bell-panel')).forEach(a => a.onclick = () => closeBell());
  $('#bp-mail').onclick = () => { closeBell(); accountMenu(); };
}
function toggleBell() {
  if ($('#bell-panel')) return closeBell();
  const p = document.createElement('div'); p.id = 'bell-panel'; p.className = 'bell-panel';
  $('.topbar').appendChild(p); drawBell(); refreshBell();
  setTimeout(() => document.addEventListener('click', outsideBell), 0);
}
function closeBell() { $('#bell-panel')?.remove(); document.removeEventListener('click', outsideBell); }
function outsideBell(e) { if (!e.target.closest('#bell-panel') && !e.target.closest('#bell-btn')) closeBell(); }

/* ---------------- shift handover ---------------- */
const HO_SECTIONS = [
  ['open', 'Open issues', 'What is still open? e.g. guest waiting for a call back, missing invoice, complaint in progress'],
  ['arrivals', 'Arrivals, VIPs & groups', 'Late arrivals, VIPs, groups, special requests, no-shows to check'],
  ['rooms', 'Rooms & technical', 'Out-of-order rooms, repairs reported, housekeeping notes'],
  ['cash', 'Cash & payments', 'Cash differences, open payments, VCC charges still to do'],
  ['other', 'Other notes', 'Anything else the next shift should know'],
];
/** managers/trainers see every department; everyone else their own (plus handovers for all departments) */
const hoAllDeps = () => !S.me.department || can('people.view', 'people.manage', 'hotels.all');
route('handover', async page => {
  const all = hoAllDeps();
  let dep = all ? (sessionStorage.getItem('hh-ho-dep') ?? (S.me.department || '')) : '', days = 7, from = '', to = '', q = '';
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>${t('Shift handover')}</h1><p>${t('What the next shift needs to know – write it before you leave, confirm it when you start.')}</p></div>
      <button class="btn primary" id="ho-new">+ ${t('New handover')}</button></div>
    ${all ? '<div class="tabs" id="ho-dep" style="margin-bottom:10px"></div>' : `<p class="muted small" style="margin:-4px 0 10px">${t('History of your department: {0}', `<b>${esc(S.me.department)}</b>`)}</p>`}
    <div class="row between ho-tools">
      <div class="tabs" id="ho-days">${[[3, 'Last 3 days'], [7, '7 days'], [30, '30 days'], [90, '90 days'], [0, 'All']].map(([v, l]) => `<button data-d="${v}" class="${v === days ? 'on' : ''}">${t(l)}</button>`).join('')}</div>
      <div class="row ho-range"><label class="f"><span>${t('From')}</span><input type="date" id="ho-from"></label><label class="f"><span>${t('To')}</span><input type="date" id="ho-to"></label></div>
    </div>
    <div class="row between ho-tools"><input type="search" id="ho-q" placeholder="${esc(t('Search handovers…'))}" style="flex:1;min-width:180px">
      <div class="row"><button class="btn" id="ho-print">${t('Print')}</button><button class="btn" id="ho-dl">${t('Download PDF')}</button></div></div>
    <p class="muted small" id="ho-count" style="margin:4px 0 10px"></p>
    <div id="ho-list"></div></div>`;
  const deps = ['', ...S.settings.departments];
  const drawDeps = () => { if (!all) return; $('#ho-dep').innerHTML = deps.map(d => `<button data-v="${esc(d)}" class="${d === dep ? 'on' : ''}">${esc(d || t('All'))}</button>`).join('');
    $$('#ho-dep [data-v]').forEach(b => b.onclick = () => { dep = b.dataset.v; sessionStorage.setItem('hh-ho-dep', dep); drawDeps(); load(); }); };
  const params = () => { const p = new URLSearchParams(); if (from || to) { if (from) p.set('from', from); if (to) p.set('to', to); } else p.set('days', days);
    if (dep) p.set('department', dep); if (q) p.set('q', q); return p.toString(); };
  const pdfUrl = (extra = '') => fileUrl(`/api/handovers/pdf?${params()}&lang=${LANG()}${extra}`);
  $$('#ho-days [data-d]').forEach(b => b.onclick = () => { days = +b.dataset.d; from = to = ''; $('#ho-from').value = $('#ho-to').value = '';
    $$('#ho-days button').forEach(x => x.classList.toggle('on', x === b)); load(); });
  const range = () => { from = $('#ho-from').value; to = $('#ho-to').value; $$('#ho-days button').forEach(x => x.classList.toggle('on', !from && !to && +x.dataset.d === days)); load(); };
  $('#ho-from').onchange = range; $('#ho-to').onchange = range;
  let qt; $('#ho-q').oninput = e => { clearTimeout(qt); qt = setTimeout(() => { q = e.target.value.trim(); load(); }, 300); };
  $('#ho-print').onclick = () => window.open(pdfUrl(), '_blank');
  $('#ho-dl').onclick = () => { location.href = pdfUrl('&download=1'); };
  const card = x => `<div class="ho card ${x.important ? 'important' : ''} ${!x.mine && !x.readByMe ? 'unread' : ''}" data-id="${x.id}">
    <div class="ho-head"><div class="ho-when"><b>${esc(fmtDate(x.date))}</b>${x.shift ? `<span class="pill accent">${esc(x.shift)}</span>` : ''}${x.department ? `<span class="pill">${esc(x.department)}</span>` : ''}${x.important ? `<span class="pill bad">${t('Important')}</span>` : ''}${S.hotel === '*' ? `<span class="pill">${navIcon('hotel')}${esc(x.hotelName)}</span>` : ''}</div>
      <span class="row" style="gap:6px"><span class="muted small">${esc(x.authorName)} · ${ago(x.createdAt)}</span>
        <a class="btn ghost sm" href="${fileUrl(`/api/handovers/pdf?id=${x.id}&lang=${LANG()}`)}" target="_blank" title="${esc(t('Print'))}">PDF</a>
        <a class="btn ghost sm" href="${fileUrl(`/api/handovers/pdf?id=${x.id}&lang=${LANG()}&download=1`)}" title="${esc(t('Download PDF'))}">⬇</a></span></div>
    <div class="ho-body">${HO_SECTIONS.filter(([k]) => x.sections[k]).map(([k, l]) => `<div class="ho-sec"><span class="ho-l">${navIcon({ open: 'checklists', arrivals: 'people', rooms: 'home', cash: 'daily', other: 'threads' }[k])}${t(l)}</span><div class="ho-t">${esc(x.sections[k]).replace(/\n/g, '<br>')}</div></div>`).join('')}</div>
    <div class="ho-foot"><span class="muted small">${x.reads.length ? t('Confirmed by {0}', x.reads.map(r => esc(r.name)).join(', ')) : t('Not confirmed yet')}</span>
      <span class="row">${x.mayDelete ? `<button class="btn ghost sm danger" data-del="${x.id}">${t('Delete')}</button>` : ''}${!x.mine && !x.readByMe ? `<button class="btn primary sm" data-read="${x.id}">✓ ${t('Read & understood')}</button>` : x.readByMe ? `<span class="pill ok">${t('You confirmed')}</span>` : ''}</span></div></div>`;
  const load = act(async () => {
    const list = await GET(`/api/handovers?${params()}`);
    $('#ho-count').textContent = list.length ? t('{0} handovers', list.length) + (list.length >= 500 ? ' – ' + t('showing the newest 500; the PDF contains all') : '') : '';
    $('#ho-list').innerHTML = list.length ? `<div class="ho-list">${list.map(card).join('')}</div>` : emptyState(t('No handovers yet'), t('Write the first one at the end of your shift.'));
    $$('[data-read]').forEach(b => b.onclick = act(async () => { await POST('/api/handovers/' + b.dataset.read + '/read'); toast(t('Confirmed')); load(); refreshBell(); }));
    $$('[data-del]').forEach(b => b.onclick = () => hoConfirm(t('Delete this handover?'), async () => { await DEL('/api/handovers/' + b.dataset.del); load(); }));
  });
  $('#ho-new').onclick = () => handoverForm(load);
  drawDeps(); load();
});
function handoverForm(done) {
  const hour = new Date().getHours();
  const guess = S.settings.shifts[hour < 14 ? 0 : hour < 22 ? 1 : 2] || '';
  modal(t('New handover'), `<div class="stack">
    <div class="form-grid"><label class="f"><span>${t('Date')}</span><input type="date" id="ho-date" value="${today()}"></label>
      <label class="f"><span>${t('Shift')}</span><select id="ho-shift">${opts(S.settings.shifts, guess, '—')}</select></label></div>
    <label class="f"><span>${t('Department')}</span><select id="ho-dept">${opts(hoAllDeps() ? S.settings.departments : [S.me.department], S.me.department || '', t('— all —'))}</select></label>
    ${HO_SECTIONS.map(([k, l, ph]) => `<label class="f"><span>${t(l)}</span><textarea id="ho-${k}" rows="2" placeholder="${esc(t(ph))}"></textarea></label>`).join('')}
    <label class="toggle"><input type="checkbox" id="ho-imp"> ${t('Important – the next shift must see this first')}</label></div>`, { wide: true, actions: [{ label: 'Cancel' }, { label: t('Save handover'), primary: true, onClick: async b => {
    await POST('/api/handovers', { date: $('#ho-date', b).value, shift: $('#ho-shift', b).value, department: $('#ho-dept', b).value, important: $('#ho-imp', b).checked,
      sections: Object.fromEntries(HO_SECTIONS.map(([k]) => [k, $('#ho-' + k, b).value])) });
    toast(t('Handover saved')); done();
  } }] });
}
function hoConfirm(text, fn) { modal(text, '', { actions: [{ label: 'Cancel' }, { label: t('Delete'), primary: true, onClick: fn }] }); }

/* ---------------- settings: hotels + email reminders ---------------- */
function hubSettings(host) {
  if (!host || !isAdmin()) return;
  const s = S.settings;
  let hotels = deepCopy(s.hotels || []);
  const m = s.mail || { enabled: false, port: 587, hour: 7 };
  host.innerHTML = `<div class="card stack section"><h2>${t('Hotels')}</h2>
      <p class="muted" style="margin:-6px 0 0">${t('Every person belongs to one or more hotels. Shift history, handovers, local checklists and wiki pages are kept per hotel; courses, plans and shared pages are for all hotels. Head office (permission “See all hotels”) can switch between hotels at the top.')}</p>
      <div id="ht-list" class="ht-list"></div>
      <div class="row"><button class="btn sm" type="button" id="ht-add">+ ${t('Add hotel')}</button><button class="btn sm" type="button" id="ht-bulk">${t('Add many at once')}</button>
        <button class="btn primary sm" type="button" id="ht-save" style="margin-left:auto">${t('Save hotels')}</button></div></div>
    <div class="card stack section"><h2>${t('Email reminders')}</h2>
      <p class="muted" style="margin:-6px 0 0">${t('Once a day, everyone with an email address gets a short list of what is due: mandatory courses, expiring training, pages to read, overdue onboarding steps and unread handovers. Nobody gets an email when nothing is due. Works with any mail account (e.g. Microsoft 365: smtp.office365.com, port 587).')}</p>
      <label class="toggle"><input type="checkbox" id="ml-on" ${m.enabled ? 'checked' : ''}> ${t('Send daily reminder emails')}</label>
      <div class="form-grid"><label class="f"><span>${t('Mail server (SMTP)')}</span><input type="text" id="ml-host" value="${esc(m.host || '')}" placeholder="smtp.office365.com"></label>
        <div class="form-grid"><label class="f"><span>Port</span><input type="number" id="ml-port" value="${esc(m.port || 587)}"></label><label class="f"><span>${t('Send at (hour)')}</span><input type="number" id="ml-hour" min="0" max="23" value="${esc(m.hour ?? 7)}"></label></div></div>
      <div class="form-grid"><label class="f"><span>${t('User name')}</span><input type="text" id="ml-user" value="${esc(m.user || '')}" autocomplete="off"></label>
        <label class="f"><span>${t('Password')}</span><input type="password" id="ml-pass" autocomplete="new-password" placeholder="${m.hasPass ? esc(t('saved – leave empty to keep')) : ''}"></label></div>
      <div class="form-grid"><label class="f"><span>${t('Sender address')}</span><input type="text" id="ml-from" value="${esc(m.from || '')}" placeholder="training@example.com"></label>
        <label class="f"><span>${t('Platform address (for links)')}</span><input type="text" id="ml-url" value="${esc(m.appUrl || location.origin)}"></label></div>
      <label class="toggle"><input type="checkbox" id="ml-sec" ${m.secure ? 'checked' : ''}> ${t('SSL from the start (port 465). Leave off for port 587.')}</label>
      <div class="row"><input type="text" id="ml-to" placeholder="${esc(t('Send a test to…'))}" value="${esc(S.me.email || '')}" style="max-width:260px"><button class="btn sm" type="button" id="ml-test">${t('Send test email')}</button>
        <button class="btn primary sm" type="button" id="ml-save" style="margin-left:auto">${t('Save email settings')}</button></div></div>`;
  const draw = () => {
    $('#ht-list').innerHTML = hotels.map((h, i) => `<div class="ht-row"><span class="ht-n">${i + 1}</span><input type="text" data-hn="${i}" value="${esc(h.name)}" placeholder="${esc(t('Hotel name'))}"><input type="text" data-hc="${i}" value="${esc(h.city || '')}" placeholder="${esc(t('City'))}" style="max-width:180px">
      <button class="btn ghost sm" type="button" data-hd="${i}" ${hotels.length < 2 ? 'disabled' : ''}>${t('Remove')}</button></div>`).join('');
    $$('[data-hn]').forEach(x => x.oninput = () => { hotels[+x.dataset.hn].name = x.value; });
    $$('[data-hc]').forEach(x => x.oninput = () => { hotels[+x.dataset.hc].city = x.value; });
    $$('[data-hd]').forEach(x => x.onclick = () => { hotels.splice(+x.dataset.hd, 1); draw(); });
  };
  draw();
  $('#ht-add').onclick = () => { hotels.push({ name: '', city: '' }); draw(); $$('[data-hn]').pop().focus(); };
  $('#ht-bulk').onclick = () => modal(t('Add many hotels'), `<p class="muted" style="margin-top:0">${t('One hotel per line. Optional: city after a comma, e.g. “Harbour Hotel City, Vienna”.')}</p><textarea id="ht-text" rows="12"></textarea>`,
    { actions: [{ label: 'Cancel' }, { label: t('Add'), primary: true, onClick: async b => {
      for (const line of $('#ht-text', b).value.split('\n')) { const [name, city] = line.split(',').map(x => x.trim()); if (name && !hotels.some(h => h.name === name)) hotels.push({ name, city: city || '' }); }
      draw();
    } }] });
  $('#ht-save').onclick = act(async () => { S.settings = await PUT('/api/settings', { hotels }); hotels = deepCopy(S.settings.hotels); const me = await GET('/api/me'); S.hotels = me.hotels; S.hotel = me.hotel; draw(); renderShell(); $$('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === 'settings')); toast(t('Hotels saved')); });
  const mailBody = () => ({ mail: { enabled: $('#ml-on').checked, host: $('#ml-host').value, port: +$('#ml-port').value, hour: +$('#ml-hour').value, user: $('#ml-user').value, pass: $('#ml-pass').value, from: $('#ml-from').value, appUrl: $('#ml-url').value, secure: $('#ml-sec').checked } });
  $('#ml-save').onclick = act(async () => { S.settings = await PUT('/api/settings', mailBody()); $('#ml-pass').value = ''; toast(t('Email settings saved')); });
  $('#ml-test').onclick = act(async () => { S.settings = await PUT('/api/settings', mailBody()); $('#ml-pass').value = ''; await POST('/api/mail/test', { to: $('#ml-to').value }); toast(t('Test email sent – check the inbox')); });
}
