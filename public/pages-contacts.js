/* Contact book: search and call colleagues, departments, other hotels, head office, services and emergency numbers. */

const CT_KINDS = [['department', 'Department'], ['person', 'Person'], ['hotel', 'Hotel'], ['service', 'Outside service'], ['emergency', 'Emergency']];
// built-in emergency entries are named "Deutsch / English": show the reader's language
const ctName = c => c.kind === 'emergency' && c.name.includes(' / ') ? c.name.split(' / ')[LANG() === 'de' ? 0 : 1] : c.name;
const ctTel = (n, ext) => 'tel:' + String(n || '').replace(/[^\d+]/g, '') + (ext ? ',' + ext : '');

route('contacts', async page => {
  const [d, oc] = await Promise.all([GET('/api/contacts'), GET('/api/oncall').catch(() => null)]);
  const multi = d.hotels.length > 1;
  let q = '', filter = sessionStorage.getItem('hh-ct-f') || 'all', hotelSel = '', openId = '';
  const emergency = d.contacts.filter(c => c.kind === 'emergency').sort((a, b) => (a.order || 0) - (b.order || 0));
  const big = emergency.filter(c => /^\d{3,4}$/.test(c.phone.replace(/\s/g, ''))).slice(0, 4);
  const managers = d.mayAdd;
  page.innerHTML = `<div class="page ct">
    <div class="page-head"><div><h1>${t('Contact book')}</h1><p>${t('Phone numbers within the company: colleagues, departments, hotels, head office, services and emergency.')}</p></div>
      ${managers ? `<div class="row"><button class="btn" id="ct-imp">${t('Import')}</button><a class="btn" href="${fileUrl('/api/contacts/export.csv')}">${t('Export')}</a><button class="btn primary" id="ct-add">+ ${t('Add contact')}</button></div>` : ''}</div>
    ${big.length ? `<div class="ct-sos">${big.map(c => `<a href="${ctTel(c.phone)}"><b>${esc(c.phone)}</b><span>${esc(ctName(c))}</span></a>`).join('')}</div>` : ''}
    <div id="ct-now"></div>
    <div class="ct-bar"><input type="search" id="ct-q" placeholder="${esc(t('Search name, department, hotel, number…'))}" autocomplete="off">
      ${multi ? `<select id="ct-h"><option value="">${t('All hotels')}</option><option value="-">${t('Head office & all hotels')}</option>${d.hotels.map(h => `<option value="${esc(h.id)}">${esc(h.name)}</option>`).join('')}</select>` : ''}</div>
    <div class="seg" id="ct-f">${[['all', 'All'], ['here', multi ? 'My hotel' : 'Our hotel'], ['people', 'Colleagues'], ['teams', 'Departments & hotels'], ['services', 'Services & emergency']].map(([v, l]) => `<button type="button" data-f="${v}" class="${filter === v ? 'on' : ''}">${t(l)}</button>`).join('')}</div>
    <div id="ct-list"></div>
    <div class="card ct-me section" id="ct-me"></div>
  </div>`;

  const match = c => {
    if (filter === 'here' && c.hotelId !== d.home) return false;
    if (filter === 'people' && c.kind !== 'person') return false;
    if (filter === 'teams' && !['department', 'hotel'].includes(c.kind)) return false;
    if (filter === 'services' && !['service', 'emergency'].includes(c.kind)) return false;
    if (hotelSel === '-' && c.hotelId) return false;
    if (hotelSel && hotelSel !== '-' && c.hotelId !== hotelSel) return false;
    if (!q) return true;
    const hay = [c.name, c.role, c.department, c.hotelName, c.phone, c.mobile, c.ext, c.email, L(c.notes)].join(' ').toLowerCase();
    const digits = q.replace(/[^\d]/g, '');
    return q.toLowerCase().split(/\s+/).every(w => hay.includes(w)) || (digits.length >= 3 && [c.phone, c.mobile].some(n => String(n).replace(/[^\d]/g, '').includes(digits)));
  };
  const kindOrder = { emergency: 0, hotel: 1, department: 2, person: 3, service: 4 };
  const groupOf = c => c.kind === 'emergency' ? t('Emergency') : c.hotelId ? (c.hotelId === d.home && multi ? c.hotelName + ' · ' + t('my hotel') : c.hotelName || t('Our hotel')) : t('Head office & all hotels');
  const row = c => {
    const main = c.phone || c.mobile;
    const open = openId === c.id;
    return `<div class="ct-row ${open ? 'open' : ''} ${c.kind === 'emergency' ? 'sos' : ''}" data-id="${esc(c.id)}">
      <button type="button" class="ct-main" data-open="${esc(c.id)}" aria-expanded="${open}">
        <span class="ct-av">${c.photo ? `<img src="${esc(c.photo)}" alt="">` : c.kind === 'person' ? esc(initials(c.name)) : navIcon({ department: 'people', hotel: 'hotel', service: 'settings', emergency: 'info' }[c.kind] || 'contacts')}</span>
        <span class="ct-txt"><b>${esc(ctName(c))}${c.self ? ` <span class="pill">${t('colleague')}</span>` : ''}</b><span>${esc([c.role, c.department, filter !== 'here' && !hotelSel && c.hotelId && multi ? c.hotelName : ''].filter(Boolean).join(' · '))}</span></span>
      </button>
      ${main ? `<a class="ct-call" href="${ctTel(main, c.phone ? c.ext : '')}" aria-label="${esc(t('Call {0}', c.name))}">${navIcon('phone')}</a>` : c.email ? `<a class="ct-call" href="mailto:${esc(c.email)}" aria-label="${esc(t('Email'))}">@</a>` : ''}
      ${open ? `<div class="ct-det">
        ${c.phone ? `<a href="${ctTel(c.phone, c.ext)}"><span>${t('Phone')}</span><b>${esc(c.phone)}${c.ext ? ' – ' + esc(c.ext) : ''}</b></a>` : ''}
        ${c.mobile ? `<a href="${ctTel(c.mobile)}"><span>${t('Mobile')}</span><b>${esc(c.mobile)}</b></a>` : ''}
        ${c.email ? `<a href="mailto:${esc(c.email)}"><span>${t('Email')}</span><b>${esc(c.email)}</b></a>` : ''}
        ${L(c.notes) ? `<p class="muted small" style="margin:4px 0">${esc(L(c.notes))}</p>` : ''}
        <div class="row" style="gap:6px;margin-top:4px">${c.mobile ? `<a class="btn sm" href="sms:${String(c.mobile).replace(/[^\d+]/g, '')}">${t('Text message')}</a>` : ''}<a class="btn sm" href="${fileUrl('/api/contacts/' + encodeURIComponent(c.id) + '/vcard')}">${t('Save to my phone')}</a>
          ${c.mayEdit ? `<button class="btn ghost sm" data-edit="${esc(c.id)}">${t('Edit')}</button><button class="btn ghost sm" data-del="${esc(c.id)}">${t('Delete')}</button>` : ''}</div>
        ${c.updatedBy ? `<p class="muted small" style="margin:6px 0 0">${t('Updated {0} by {1}', fmtDate(c.updatedAt), esc(c.updatedBy))}</p>` : ''}
      </div>` : ''}</div>`;
  };
  const draw = () => {
    const list = d.contacts.filter(match).sort((a, b) => (a.kind === 'emergency') - (b.kind === 'emergency') || (a.hotelId === d.home ? -1 : 0) - (b.hotelId === d.home ? -1 : 0) || String(a.hotelName).localeCompare(String(b.hotelName)) || kindOrder[a.kind] - kindOrder[b.kind] || (a.order || 0) - (b.order || 0) || a.name.localeCompare(b.name));
    const groups = [];
    for (const c of list) { const g = groupOf(c); let x = groups.find(y => y.name === g); if (!x) groups.push(x = { name: g, items: [] }); x.items.push(c); }
    $('#ct-list', page).innerHTML = groups.length ? groups.map(g => `<div class="ct-group"><h3>${esc(g.name)} <span class="muted small">${g.items.length}</span></h3><div class="card ct-card">${g.items.map(row).join('')}</div></div>`).join('')
      : emptyState(q ? t('Nothing found for “{0}”', q) : t('No contacts yet'), managers ? t('Add the first numbers or import your phone list (CSV from Excel).') : t('Ask your manager to add the important numbers.'));
    $$('[data-open]', page).forEach(b => b.onclick = () => { openId = openId === b.dataset.open ? '' : b.dataset.open; draw(); });
    $$('[data-edit]', page).forEach(b => b.onclick = () => editContact(d, d.contacts.find(c => c.id === b.dataset.edit)));
    $$('[data-del]', page).forEach(b => b.onclick = act(async () => {
      const c = d.contacts.find(x => x.id === b.dataset.del);
      if (!await confirmBox(t('Delete contact?'), c.name)) return;
      await DEL('/api/contacts/' + c.id); toast(t('Deleted')); router();
    }));
  };
  const me = d.me;
  $('#ct-me', page).innerHTML = `<div class="card-head"><h3>${t('You in the contact book')}</h3>${me.listed ? `<span class="pill ok">${t('Listed')}</span>` : ''}</div>
    <p class="muted small" style="margin-top:0">${t('Optional. Only work numbers – colleagues in all hotels can see them. You can remove yourself at any time.')}</p>
    <label class="toggle"><input type="checkbox" id="me-l" ${me.listed ? 'checked' : ''}> ${t('Show me in the contact book')}</label>
    <div class="stack" id="me-f" ${me.listed ? '' : 'hidden'} style="margin-top:10px">
      <div class="form-grid"><label class="f"><span>${t('Work phone')}</span><input type="text" inputmode="tel" id="me-p" value="${esc(me.phone)}" placeholder="+43 …"></label>
      <label class="f"><span>${t('Extension')}</span><input type="text" inputmode="numeric" id="me-x" value="${esc(me.ext)}" placeholder="123"></label></div>
      <div class="form-grid"><label class="f"><span>${t('Work mobile')}</span><input type="text" inputmode="tel" id="me-m" value="${esc(me.mobile)}" placeholder="+43 6…"></label>
      <label class="f"><span>${t('Job title')}</span><input type="text" id="me-r" value="${esc(me.role)}" placeholder="${esc(t('e.g. Front office manager'))}"></label></div>
      ${me.email ? `<label class="toggle"><input type="checkbox" id="me-e" ${me.showEmail ? 'checked' : ''}> ${t('Also show my email ({0})', esc(me.email))}</label>` : ''}
    </div>
    <div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn primary sm" id="me-save">${t('Save')}</button></div>`;
  $('#me-l', page).onchange = e => { $('#me-f', page).hidden = !e.target.checked; };
  $('#me-save', page).onclick = act(async () => {
    await PUT('/api/me/contact', { listed: $('#me-l', page).checked, phone: $('#me-p', page).value, ext: $('#me-x', page).value, mobile: $('#me-m', page).value, role: $('#me-r', page).value, showEmail: !!$('#me-e', page)?.checked });
    toast(t('Saved')); router();
  });
  $('#ct-q', page).oninput = e => { q = e.target.value.trim(); openId = ''; draw(); };
  $('#ct-h', page) && ($('#ct-h', page).onchange = e => { hotelSel = e.target.value; draw(); });
  $$('#ct-f [data-f]', page).forEach(b => b.onclick = () => { filter = b.dataset.f; sessionStorage.setItem('hh-ct-f', filter); $$('#ct-f [data-f]', page).forEach(x => x.classList.toggle('on', x === b)); draw(); });
  $('#ct-add', page) && ($('#ct-add', page).onclick = () => editContact(d, null));
  $('#ct-imp', page) && ($('#ct-imp', page).onclick = () => importContacts(d));
  draw();
  if (oc) {
    const box = $('#ct-now', page);
    const paint = () => { box.innerHTML = onCallCard(oc, d.home); };
    paint();
    // keep "now" current while the page is open
    const timer = setInterval(() => { if (!box.isConnected) return clearInterval(timer); paint(); }, 60000);
  }
});

function editContact(d, c) {
  const x = c || { kind: 'person', hotelId: d.home, name: '', role: '', department: '', phone: '', ext: '', mobile: '', email: '', notes: '', photo: '' };
  const mayUpload = can('settings.manage', 'content.edit');
  let photo = x.photo || '';
  const hotelOpts = [...(d.mayCentral ? [['', t('Head office & all hotels')]] : []), ...d.hotels.filter(h => d.mayCentral || (S.me.hotels || []).includes(h.id)).map(h => [h.id, h.name])];
  modal(c ? t('Edit contact') : t('Add contact'), `<div class="stack">
    <div class="form-grid"><label class="f"><span>${t('Type')}</span><select id="cf-k">${opts(CT_KINDS.map(([v, l]) => [v, t(l)]), x.kind)}</select></label>
    ${hotelOpts.length > 1 ? `<label class="f"><span>${t('Hotel')}</span><select id="cf-h">${opts(hotelOpts, x.hotelId)}</select></label>` : ''}</div>
    <div class="form-grid"><label class="f"><span>${t('Name')}</span><input type="text" id="cf-n" value="${esc(x.name)}" placeholder="${esc(t('e.g. Front desk, Anna Berger, Taxi Huber'))}"></label>
    <label class="f"><span>${t('Job title')}</span><input type="text" id="cf-r" value="${esc(x.role)}" placeholder="${esc(t('e.g. Head of housekeeping'))}"></label></div>
    <label class="f"><span>${t('Department')}</span><input type="text" id="cf-d" value="${esc(x.department)}" list="cf-dl"><datalist id="cf-dl">${(S.settings.departments || []).map(v => `<option value="${esc(v)}">`).join('')}</datalist></label>
    <div class="form-grid"><label class="f"><span>${t('Phone')}</span><input type="text" inputmode="tel" id="cf-p" value="${esc(x.phone)}" placeholder="+43 …"></label>
    <label class="f"><span>${t('Extension')}</span><input type="text" inputmode="numeric" id="cf-x" value="${esc(x.ext)}"></label></div>
    <div class="form-grid"><label class="f"><span>${t('Mobile')}</span><input type="text" inputmode="tel" id="cf-m" value="${esc(x.mobile)}"></label>
    <label class="f"><span>${t('Email')}</span><input type="text" inputmode="email" id="cf-e" value="${esc(x.email)}"></label></div>
    <label class="f"><span>${t('Note')}</span><input type="text" id="cf-o" value="${esc(L(x.notes))}" placeholder="${esc(t('e.g. reachable 7–15, after that the night porter'))}"></label>
    ${mayUpload ? `<div class="row" style="gap:10px"><span class="ct-av" id="cf-ph">${photo ? `<img src="${esc(photo)}" alt="">` : '👤'}</span><button type="button" class="btn sm" id="cf-up">${t('Photo')}</button></div>` : ''}
  </div>`, { actions: [{ label: 'Cancel' }, { label: 'Save', primary: true, onClick: async b => {
    const body = { kind: $('#cf-k', b).value, hotelId: $('#cf-h', b) ? $('#cf-h', b).value : x.hotelId, name: $('#cf-n', b).value, role: $('#cf-r', b).value, department: $('#cf-d', b).value,
      phone: $('#cf-p', b).value, ext: $('#cf-x', b).value, mobile: $('#cf-m', b).value, email: $('#cf-e', b).value, notes: $('#cf-o', b).value, photo };
    if (c) await PUT('/api/contacts/' + c.id, body); else await POST('/api/contacts', body);
    toast(t('Saved')); router();
  } }] });
  const b = modal.last || document;
  $('#cf-up', b) && ($('#cf-up', b).onclick = async () => { const url = await uploadBrand('contact', { max: 600 }); if (url) { photo = url; $('#cf-ph', b).innerHTML = `<img src="${esc(url)}" alt="">`; } });
}

function importContacts(d) {
  modal(t('Import phone list'), `<div class="stack">
    <p class="muted" style="margin:0">${t('Save your Excel list as CSV. The first row needs column names. Recognised: Name, Function, Department, Hotel, Phone, Extension, Mobile, Email, Type, Note. Existing contacts with the same name in the same hotel are updated.')}</p>
    <div class="row" style="gap:8px;flex-wrap:wrap"><label class="btn" style="cursor:pointer"><input type="file" accept=".csv,text/csv" id="ci-f" hidden>${t('Choose CSV file')}</label>
    <button type="button" class="btn ghost" id="ci-ex">${t('Use example list')}</button></div>
    <p class="muted small" style="margin:0">${t('The example list has all the usual hotel positions with made-up numbers. Import it, then change the numbers – or delete what your hotel doesn\'t have.')}</p>
    <textarea id="ci-t" rows="7" placeholder="Name;Abteilung;Telefon;Durchwahl;Mobil&#10;Rezeption;Rezeption;+43 5 7083 100;100;&#10;Anna Berger;Housekeeping;+43 5 7083 100;210;+43 664 1234567"></textarea>
    ${d.mayCentral ? `<label class="toggle"><input type="checkbox" id="ci-c"> ${t('Rows without a hotel are for all hotels (head office)')}</label>` : ''}
  </div>`, { actions: [{ label: 'Cancel' }, { label: t('Import'), primary: true, onClick: async b => {
    const r = await POST('/api/contacts/import', { csv: $('#ci-t', b).value, central: !!$('#ci-c', b)?.checked });
    toast(t('{0} added, {1} updated, {2} skipped', r.added, r.updated, r.skipped)); router();
  } }] });
  const b = modal.last || document;
  $('#ci-ex', b).onclick = act(async () => { const r = await fetch('/examples/' + (LANG() === 'de' ? 'kontaktliste-beispiel.csv' : 'contact-list-example.csv')); $('#ci-t', b).value = (await r.text()).replace(/^\ufeff/, ''); });
  $('#ci-f', b).onchange = async e => { const f = e.target.files[0]; if (!f) return; const buf = await f.arrayBuffer(); let txt = new TextDecoder('utf-8').decode(buf); if (txt.includes('�')) txt = new TextDecoder('windows-1252').decode(buf); $('#ci-t', b).value = txt; };
}

/* ---------- on call: who to call now ---------- */
const OC_DUTIES = ['Duty manager', 'Maintenance on call', 'Night reception', 'First aider', 'Housekeeping on call', 'IT emergency'];
const ocWhen = iso => {
  const x = new Date(iso), d0 = new Date(); d0.setHours(0, 0, 0, 0);
  const day = Math.round((new Date(x).setHours(0, 0, 0, 0) - d0) / 864e5);
  const time = x.toLocaleTimeString(LOCALE(), { hour: '2-digit', minute: '2-digit' });
  if (day === 0) return t('today {0}', time);
  if (day === 1) return t('tomorrow {0}', time);
  return x.toLocaleDateString(LOCALE(), { weekday: 'short', day: 'numeric', month: 'numeric' }) + ' ' + time;
};
const ocNum = s => s.mobile || s.phone;
function onCallCard(oc, home) {
  const nowMs = Date.now();
  const mine = oc.shifts.filter(s => s.hotelId === home || s.hotelId === '');
  const duties = [...new Set(mine.map(s => s.duty))];
  if (!duties.length) {
    return oc.mayAdd ? `<div class="card ct-now empty"><div class="card-head"><h3>${t('Who to call now')}</h3></div>
      <p class="muted small" style="margin:0 0 10px">${t('Plan who is on call – duty manager, maintenance, night reception – and everyone sees here who to call right now.')}</p>
      <a class="btn sm" href="#/oncall">${t('Plan on-call duty')}</a></div>` : '';
  }
  const rows = duties.map(duty => {
    const list = mine.filter(s => s.duty === duty);
    const cur = list.filter(s => new Date(s.from) <= nowMs && new Date(s.to) > nowMs);
    const next = list.filter(s => new Date(s.from) > nowMs).sort((a, b) => a.from.localeCompare(b.from))[0];
    if (!cur.length && !next) return '';
    if (!cur.length) return `<div class="oc-row off"><span class="oc-dot"></span><span class="oc-txt"><span class="oc-duty">${esc(duty)}</span><b>${t('Nobody right now')}</b>
      <span class="muted small">${t('Next: {0}, {1}', esc(next.name), ocWhen(next.from))}</span></span></div>`;
    return cur.map(s => `<div class="oc-row"><span class="oc-dot on"></span><span class="oc-txt"><span class="oc-duty">${esc(duty)}</span><b>${esc(s.name)}</b>
      <span class="muted small">${t('until {0}', ocWhen(s.to))}${s.note ? ' · ' + esc(s.note) : ''}</span></span>
      ${ocNum(s) ? `<a class="ct-call" href="${ctTel(ocNum(s), s.mobile ? '' : s.ext)}" aria-label="${esc(t('Call {0}', s.name))}">${navIcon('phone')}</a>` : ''}</div>`).join('');
  }).join('');
  if (!rows) return oc.mayAdd ? `<div class="card ct-now empty"><div class="card-head"><h3>${t('Who to call now')}</h3><a class="btn ghost sm" href="#/oncall">${t('On-call plan')}</a></div>
    <p class="muted small" style="margin:0">${t('No on-call duty planned for the coming weeks.')}</p></div>` : '';
  return `<div class="card ct-now"><div class="card-head"><h3>${t('Who to call now')}</h3>${oc.mayAdd ? `<a class="btn ghost sm" href="#/oncall">${t('On-call plan')}</a>` : ''}</div>${rows}</div>`;
}

route('oncall', async page => {
  const [oc, d] = await Promise.all([GET('/api/oncall'), GET('/api/contacts')]);
  const multi = d.hotels.length > 1;
  const nowMs = Date.now();
  const list = oc.shifts.filter(s => new Date(s.to) > nowMs);
  const days = [];
  for (const s of list) {
    const k = new Date(Math.max(new Date(s.from), nowMs)).toDateString();
    let g = days.find(x => x.k === k); if (!g) days.push(g = { k, label: ocWhen(Math.max(new Date(s.from), nowMs)).replace(/\s\S+$/, ''), items: [] }); g.items.push(s);
  }
  const live = s => new Date(s.from) <= nowMs;
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>${t('On-call plan')}</h1><p>${t('Who is on duty when. Everyone sees who to call right now at the top of the contact book.')}</p></div>
      <div class="row"><a class="btn" href="#/today/contacts">${t('Contact book')}</a>${oc.mayAdd ? `<button class="btn primary" id="oc-add">+ ${t('Add shift')}</button>` : ''}</div></div>
    ${days.length ? days.map(g => `<div class="ct-group"><h3>${esc(g.label.charAt(0).toUpperCase() + g.label.slice(1))}</h3><div class="card ct-card">${g.items.map(s => `<div class="oc-row plan">
      <span class="oc-dot ${live(s) ? 'on' : ''}"></span>
      <span class="oc-txt"><span class="oc-duty">${esc(s.duty)}${multi ? ' · ' + esc(s.hotelName || t('All hotels')) : ''}</span><b>${esc(s.name)}</b>
      <span class="muted small">${ocWhen(s.from)} – ${ocWhen(s.to)}${s.note ? ' · ' + esc(s.note) : ''}</span></span>
      ${s.mayEdit ? `<span class="row" style="gap:4px"><button class="btn ghost sm" data-e="${esc(s.id)}">${t('Edit')}</button><button class="btn ghost sm" data-d="${esc(s.id)}" aria-label="${esc(t('Delete'))}">✕</button></span>` : ''}</div>`).join('')}</div></div>`).join('')
      : emptyState(t('No on-call duty planned'), oc.mayAdd ? t('Add the first shift – e.g. duty manager this weekend, repeated every week.') : t('Ask your manager to plan the on-call duty.'))}
  </div>`;
  $('#oc-add', page) && ($('#oc-add', page).onclick = () => editShift(oc, d, null));
  $$('[data-e]', page).forEach(b => b.onclick = () => editShift(oc, d, oc.shifts.find(s => s.id === b.dataset.e)));
  $$('[data-d]', page).forEach(b => b.onclick = act(async () => {
    const s = oc.shifts.find(x => x.id === b.dataset.d);
    if (!await confirmBox(t('Delete shift?'), `${s.duty}: ${s.name}, ${ocWhen(s.from)}`)) return;
    await DEL('/api/oncall/' + s.id); toast(t('Deleted')); router();
  }));
});

function editShift(oc, d, s) {
  const pad = n => String(n).padStart(2, '0');
  const ymd = x => `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`, hm = x => `${pad(x.getHours())}:${pad(x.getMinutes())}`;
  const f0 = s ? new Date(s.from) : new Date(new Date().setHours(8, 0, 0, 0)), t0 = s ? new Date(s.to) : new Date(f0.getTime() + 864e5);
  const hotelOpts = [...(d.mayCentral ? [['', t('Head office & all hotels')]] : []), ...d.hotels.filter(h => d.mayCentral || (S.me.hotels || []).includes(h.id)).map(h => [h.id, h.name])];
  const people = d.contacts.filter(c => ['person', 'department', 'service'].includes(c.kind) && (c.phone || c.mobile)).sort((a, b) => a.name.localeCompare(b.name));
  const pick = s ? (s.contactId || '-') : '';
  const duties = [...new Set([...oc.duties, ...OC_DUTIES.map(x => t(x))])];
  modal(s ? t('Edit shift') : t('Add shift'), `<div class="stack">
    <div class="form-grid"><label class="f"><span>${t('Duty')}</span><input type="text" id="sf-d" list="sf-dl" value="${esc(s ? s.duty : '')}" placeholder="${esc(t('e.g. Duty manager'))}"><datalist id="sf-dl">${duties.map(v => `<option value="${esc(v)}">`).join('')}</datalist></label>
    ${hotelOpts.length > 1 ? `<label class="f"><span>${t('Hotel')}</span><select id="sf-h">${opts(hotelOpts, s ? s.hotelId : d.home)}</select></label>` : ''}</div>
    <label class="f"><span>${t('Who')}</span><select id="sf-c"><option value="">${t('Choose from the contact book …')}</option>
      ${people.map(c => `<option value="${esc(c.id)}" ${pick === c.id ? 'selected' : ''}>${esc(c.name)}${c.hotelName && d.hotels.length > 1 ? ' – ' + esc(c.hotelName) : ''}</option>`).join('')}
      <option value="-" ${pick === '-' ? 'selected' : ''}>${t('Someone else (enter name and number)')}</option></select></label>
    <div class="form-grid" id="sf-own" ${pick === '-' ? '' : 'hidden'}><label class="f"><span>${t('Name')}</span><input type="text" id="sf-n" value="${esc(s ? s.ownName || '' : '')}"></label>
      <label class="f"><span>${t('Phone')}</span><input type="text" inputmode="tel" id="sf-p" value="${esc(s ? s.ownPhone || '' : '')}" placeholder="+43 6…"></label></div>
    <div class="form-grid"><label class="f"><span>${t('From')}</span><span class="row oc-dt"><input type="date" id="sf-fd" value="${ymd(f0)}"><input type="time" id="sf-ft" value="${hm(f0)}"></span></label>
      <label class="f"><span>${t('Until')}</span><span class="row oc-dt"><input type="date" id="sf-td" value="${ymd(t0)}"><input type="time" id="sf-tt" value="${hm(t0)}"></span></label></div>
    ${s ? '' : `<label class="f"><span>${t('Repeat')}</span><select id="sf-r">${opts([['0', t('Does not repeat')], ['3', t('Every week, 4 times')], ['7', t('Every week, 8 times')], ['11', t('Every week, 12 times')], ['25', t('Every week, half a year')]], '0')}</select></label>`}
    <label class="f"><span>${t('Note')}</span><input type="text" id="sf-o" value="${esc(s ? s.note : '')}" placeholder="${esc(t('e.g. only for emergencies after 22:00'))}"></label>
  </div>`, { actions: [{ label: 'Cancel' }, { label: 'Save', primary: true, onClick: async b => {
    const c = $('#sf-c', b).value;
    const body = { duty: $('#sf-d', b).value, hotelId: $('#sf-h', b) ? $('#sf-h', b).value : (s ? s.hotelId : d.home),
      contactId: c === '-' ? '' : c, name: c === '-' ? $('#sf-n', b).value : '', phone: c === '-' ? $('#sf-p', b).value : '',
      from: new Date(`${$('#sf-fd', b).value}T${$('#sf-ft', b).value || '00:00'}`).toISOString(), to: new Date(`${$('#sf-td', b).value}T${$('#sf-tt', b).value || '00:00'}`).toISOString(),
      note: $('#sf-o', b).value, repeatWeeks: $('#sf-r', b) ? $('#sf-r', b).value : 0 };
    if (!c) throw new Error(t('Please choose who is on call'));
    if (s) { await PUT('/api/oncall/' + s.id, body); toast(t('Saved')); }
    else { const r = await POST('/api/oncall', body); toast(r.added > 1 ? t('{0} shifts added', r.added) : t('Saved')); }
    router();
  } }] });
  const b = modal.last || document;
  $('#sf-c', b).onchange = e => { $('#sf-own', b).hidden = e.target.value !== '-'; };
}

