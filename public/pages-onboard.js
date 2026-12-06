/* Onboarding before and during the first week: invite link (#/join/…), "My first week",
   per-person first-day details and the manager page "First day & invites". */

const longDate = d => d ? new Date(d + 'T12:00').toLocaleDateString(LOCALE(), { weekday: 'long', day: 'numeric', month: 'long' }) : '';
const nl2br = s => esc(s || '').replace(/\n/g, '<br>');
const telHref = n => 'tel:' + String(n || '').replace(/[^\d+]/g, '');

/* ---------------- invite link: set your own password (no sign-in needed) ---------------- */
async function renderJoin(token) {
  const app = $('#app');
  let inv;
  try {
    const st = await GET('/api/status');
    S.settings = st.settings || { defaultLang: 'de' };
    if (localStorage.getItem('hh-lang')) S.settings.defaultLang = localStorage.getItem('hh-lang');
    inv = await GET('/api/invite/' + token);
    if (!localStorage.getItem('hh-lang') && inv.lang) S.settings.defaultLang = inv.lang;
    applyTheme({ ...st.settings, logo: inv.logo || st.settings?.logo, accent: inv.accent || st.settings?.accent });
  } catch (e) {
    app.innerHTML = `<div class="auth"><div class="card stack" style="max-width:440px;text-align:center">
      <h2 style="margin:0">${t('Invite link')}</h2><p>${esc(t(e.message))}</p>
      <a class="btn primary" href="${BASE || '/'}#/" onclick="location.hash='';setTimeout(boot)">${t('Go to sign in')}</a></div></div>`;
    return;
  }
  const fd = inv.firstDay || {};
  const first = esc(String(inv.name).split(' ')[0]);
  const reset = inv.purpose === 'reset';
  app.innerHTML = `<div class="auth join"><form class="card stack" id="jf" style="max-width:460px">
    <div class="brand">${logoHtml({ logo: inv.logo, hotelName: inv.hotelName })}<div>${esc(inv.hotelName)}<small>${reset ? t('New password') : t('Welcome to the team')}</small></div></div>
    <div class="row" style="justify-content:center"><div class="tabs" data-notr>${[['de', 'Deutsch'], ['en', 'English']].map(([v, l]) => `<button type="button" data-lang="${v}" class="${LANG() === v ? 'on' : ''}">${l}</button>`).join('')}</div></div>
    <h2 style="margin:0">${t('Hello {0}!', first)}</h2>
    <p class="muted" style="margin:0">${reset ? t('Choose a new password. Other devices are signed out.') : t('Choose your password. Then you can see everything about your first day and get to know us before you start.')}</p>
    ${!reset && fd.date ? `<div class="join-day"><b>${t('Your first day')}</b><span>${esc(longDate(fd.date))}${fd.time ? ' · ' + esc(fd.time) : ''}</span>${fd.place ? `<span>📍 ${esc(fd.place)}</span>` : ''}${fd.meet ? `<span>👋 ${t('{0} meets you', esc(fd.meet))}</span>` : ''}</div>` : ''}
    <label class="f"><span>${t('Your username')}</span><input type="text" value="${esc(inv.username)}" readonly autocomplete="username"><small>${t('You need it to sign in later.')}</small></label>
    <label class="f"><span>${t('Choose a password')}</span><input type="password" id="j-p1" autocomplete="new-password" minlength="8"><small>${t('At least 8 characters')}</small></label>
    <label class="f"><span>${t('Repeat password')}</span><input type="password" id="j-p2" autocomplete="new-password"></label>
    ${inv.twoFactor ? `<label class="f"><span>${t('Code from your authenticator app')}</span><input type="text" id="j-code" inputmode="numeric" autocomplete="one-time-code" placeholder="123 456"><small>${t('Or one of your backup codes.')}</small></label>` : ''}
    <button class="btn primary" style="width:100%;justify-content:center;height:44px">${t('Save password and continue')}</button>
  </form></div>`;
  $$('[data-lang]').forEach(b => b.onclick = () => { localStorage.setItem('hh-lang', b.dataset.lang); renderJoin(token); });
  $('#jf').onsubmit = act(async e => {
    e.preventDefault();
    const p1 = $('#j-p1').value, p2 = $('#j-p2').value;
    if (p1 !== p2) throw new Error(t('The two passwords are not the same'));
    const r = await POST('/api/invite/' + token, { password: p1, lang: LANG(), code: $('#j-code')?.value || '' });
    setToken(r.token);
    history.replaceState(null, '', (BASE || '') + (reset ? '/#/' : '/#/first-week'));
    if (reset) toast(t('Password changed'));
    boot();
  });
}

/* ---------------- manager: invite link dialog ---------------- */
async function inviteDialog(u) {
  if (!u) return;
  const r = await POST(`/api/users/${u.id}/invite`, { base: location.origin + BASE });
  const qr = fileUrl('/api/qr.svg?text=' + encodeURIComponent(r.url));
  modal(t('Invite {0}', u.name), `<div class="stack invite-box">
    <p class="muted" style="margin:0">${t('{0} opens this link on their phone, chooses a password and sees their first-day info. The link works until {1}.', esc(u.name), fmtDate(r.expiresAt))}</p>
    <div class="row" style="gap:8px;flex-wrap:nowrap"><input type="text" id="iv-url" value="${esc(r.url)}" readonly style="flex:1;min-width:0"><button class="btn" id="iv-copy" type="button">${t('Copy')}</button></div>
    <div class="row" style="gap:8px">
      ${navigator.share ? `<button class="btn" id="iv-share" type="button">${t('Share…')}</button>` : ''}
      <a class="btn" href="https://wa.me/?text=${encodeURIComponent(t('Welcome to the team! Your access: {0}', r.url))}" target="_blank" rel="noopener">WhatsApp</a>
      ${u.email ? `<button class="btn" id="iv-mail" type="button">${t('Send by email to {0}', esc(u.email))}</button>` : ''}
    </div>
    <div class="iv-qr"><img alt="QR" src="${qr}"><span class="muted small">${t('Or let them scan this code.')}</span></div>
    <p class="muted small" style="margin:0">${t('A new link replaces the old one. Username: {0}', esc(u.username))}</p></div>`);
  const b = modal.last || document;
  $('#iv-copy', b).onclick = async () => { const i = $('#iv-url', b); i.select(); try { await navigator.clipboard.writeText(i.value); } catch { document.execCommand('copy'); } toast(t('Link copied')); };
  $('#iv-share', b) && ($('#iv-share', b).onclick = () => navigator.share({ title: S.settings.hotelName, text: t('Welcome to the team! Your access: {0}', ''), url: r.url }).catch(() => {}));
  $('#iv-mail', b) && ($('#iv-mail', b).onclick = act(async () => {
    // a second link would replace the one shown, so the email gets a fresh one and the field is updated
    const m = await POST(`/api/users/${u.id}/invite`, { base: location.origin + BASE, send: true });
    $('#iv-url', b).value = m.url; $('.iv-qr img', b).src = fileUrl('/api/qr.svg?text=' + encodeURIComponent(m.url));
    if (m.emailed) toast(t('Email sent')); else throw new Error(t(m.mailError || 'Email is not set up'));
  }));
  S.usersCache = null;
}

/* ---------------- manager: first-day details for one person ---------------- */
async function firstDayDialog(u, list) {
  if (!u) return;
  const [fd, cfg] = await Promise.all([GET(`/api/users/${u.id}/first-day`), GET('/api/first-day/settings')]);
  const people = (list || await users()).filter(x => x.active && x.id !== u.id);
  const mayUpload = can('settings.manage', 'content.edit');
  let photo = fd.contactPhoto || '';
  modal(t('First day: {0}', u.name), `<div class="stack">
    <p class="muted" style="margin:0">${t('Starts on {0}. Empty fields use the hotel defaults (First day & invites).', esc(longDate(u.startDate)))}</p>
    <div class="form-grid"><label class="f"><span>${t('Time')}</span><input type="text" id="fd-time" value="${esc(fd.time || '')}" placeholder="${esc(cfg.time || '08:00')}"></label>
    <label class="f"><span>${t('Where to report')}</span><input type="text" id="fd-place" value="${esc(fd.place || '')}" placeholder="${esc(cfg.place || t('e.g. staff entrance, then front desk'))}"></label></div>
    <div class="form-grid"><label class="f"><span>${t('Contact person (buddy)')}</span><select id="fd-c">${opts(people.map(p => [p.id, p.name + (p.department ? ' · ' + p.department : '')]), fd.contactId || '', t('— none —'))}</select></label>
    <label class="f"><span>${t('Their phone number')}</span><input type="text" inputmode="tel" id="fd-ph" value="${esc(fd.contactPhone || '')}" placeholder="+43 …"></label></div>
    <div class="row" style="gap:10px"><div class="fw-face" id="fd-ph-prev">${photo ? `<img src="${esc(photo)}" alt="">` : '👤'}</div>${mayUpload ? `<button type="button" class="btn sm" id="fd-up">${t('Photo of the contact person')}</button>${photo ? `<button type="button" class="btn ghost sm" id="fd-rm">${t('Remove')}</button>` : ''}` : `<span class="muted small">${t('Only admins and editors can upload photos.')}</span>`}</div>
    <label class="f"><span>${t('Personal note for the first day')}</span><textarea id="fd-n" rows="3" placeholder="${esc(t('e.g. Your locker key is at the front desk.'))}">${esc(fd.notes || '')}</textarea></label>
    ${fd.uniformSize || fd.shoeSize ? `<div class="help">${t('Uniform size given: {0}', esc([fd.uniformSize, fd.shoeSize && t('shoes {0}', fd.shoeSize)].filter(Boolean).join(', ')))}</div>` : ''}
    <a class="small" href="#/first-week/${u.id}" onclick="document.querySelector('.modal-back [data-x]')?.click()">${t('Preview what {0} sees', esc(u.name))} →</a>
  </div>`, { actions: [{ label: 'Cancel' }, { label: 'Save', primary: true, onClick: async b => {
    await PUT(`/api/users/${u.id}/first-day`, { time: $('#fd-time', b).value, place: $('#fd-place', b).value, contactId: $('#fd-c', b).value, contactPhone: $('#fd-ph', b).value, contactPhoto: photo, notes: $('#fd-n', b).value });
    toast(t('Saved'));
  } }] });
  const b = modal.last || document;
  const prev = () => { $('#fd-ph-prev', b).innerHTML = photo ? `<img src="${esc(photo)}" alt="">` : '👤'; };
  $('#fd-up', b) && ($('#fd-up', b).onclick = async () => { const url = await uploadBrand('contact', { max: 600 }); if (url) { photo = url; prev(); } });
  $('#fd-rm', b) && ($('#fd-rm', b).onclick = () => { photo = ''; prev(); });
}

/* ---------------- My first week ---------------- */
route('first-week', async (page, uid) => {
  const d = await GET('/api/first-week' + (uid ? '?userId=' + encodeURIComponent(uid) : ''));
  const self = d.user.id === S.me.id;
  const fd = d.firstDay;
  const icon = { wiki: 'wiki', course: 'learning', checklist: 'checklists', task: 'onboarding' };
  const stepRow = s => `<${s.type === 'task' ? 'div' : 'a'} class="fw-step ${s.done ? 'done' : ''}" ${s.link ? `href="${s.link}"` : ''} data-step="${s.id}" data-type="${s.type}">
      <span class="fw-tick">${s.done ? '✓' : ''}</span><span class="fw-sico">${navIcon(icon[s.type])}</span><span class="grow">${esc(stepTitle(s))}</span>
      ${s.type === 'task' ? `<span class="muted small">${s.done ? t('Undo') : t('Tick when done')}</span>` : '<span class="muted">→</span>'}</${s.type === 'task' ? 'div' : 'a'}>`;
  const head = d.before
    ? (d.daysToStart === 1 ? t('Tomorrow is your first day!') : t('Your first day is in {0} days', d.daysToStart))
    : d.day <= d.planDays ? t('Day {0} of {1}', d.day, d.planDays) : t('Your onboarding');
  const sub = d.before ? t('Here is everything you need to know. You can already get to know us – it’s optional.') : d.day === 1 ? t('Welcome! Today’s steps are below – nothing more.') : t('Only today’s steps. The whole plan is under My onboarding.');
  const showFirstDay = d.before || d.day <= 2;
  const firstDayCard = `<div class="card fw-card fw-first"><h2 class="hc-title"><span class="hc-ico">${navIcon('first-day')}</span>${t('Your first day')}</h2>
      <dl class="fw-dl">
        <dt>${t('When')}</dt><dd><b>${esc(longDate(fd.date))}</b>${fd.time ? ' · ' + esc(fd.time) : ''}</dd>
        ${fd.place ? `<dt>${t('Where')}</dt><dd>${esc(fd.place)}</dd>` : ''}
        ${fd.meet ? `<dt>${t('Who meets you')}</dt><dd>${esc(fd.meet)}</dd>` : ''}
        ${fd.bring ? `<dt>${t('What to bring')}</dt><dd>${nl2br(fd.bring)}</dd>` : ''}
        ${fd.dress ? `<dt>${t('What to wear')}</dt><dd>${nl2br(fd.dress)}</dd>` : ''}
      </dl>
      ${fd.notes ? `<p class="fw-note">${nl2br(fd.notes)}</p>` : ''}
      ${self ? `<div class="fw-size"><label class="f"><span>${t('Your uniform size')}</span><select id="fw-us">${opts(['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'], d.user.uniformSize, '—')}</select></label>
        <label class="f"><span>${t('Shoe size')}</span><input type="text" id="fw-ss" inputmode="numeric" value="${esc(d.user.shoeSize)}" placeholder="—" maxlength="6"></label></div><small class="muted">${t('So your uniform is ready when you arrive.')}</small>` : d.user.uniformSize ? `<p class="muted small">${t('Uniform size given: {0}', esc(d.user.uniformSize))}</p>` : ''}
    </div>`;
  const c = fd.contact;
  page.innerHTML = `<div class="page narrow fw">
    ${!self ? `<div class="help" style="margin-bottom:12px">${t('Preview: this is what {0} sees.', esc(d.user.name))} <a href="#/people">${t('Back to People')}</a></div>` : ''}
    <div class="fw-head"><p class="hero-greet">${esc(d.hotelName)}</p><h1>${esc(head)}</h1><p>${esc(sub)}</p>
      ${!d.before && d.day <= d.planDays ? `<div class="fw-days">${Array.from({ length: d.planDays }, (_, i) => `<span class="${i + 1 < d.day ? 'past' : i + 1 === d.day ? 'now' : ''}">${i + 1}</span>`).join('')}</div>` : ''}</div>
    ${showFirstDay ? firstDayCard : ''}
    <div class="card fw-card"><div class="card-head"><h2 class="hc-title"><span class="hc-ico">${navIcon('onboarding')}</span>${d.before ? t('Before day 1 (optional)') : t('Today')}</h2>${d.plan ? `<a class="more" href="#/onboarding">${t('Whole plan')} →</a>` : ''}</div>
      ${d.today.length ? `<div class="fw-steps">${d.today.map(stepRow).join('')}</div>` : `<p class="muted">${d.plan ? (d.before ? t('Nothing to do before your first day. See you soon!') : t('No new steps today – great time to ask questions.')) : t('Your manager hasn’t assigned you a plan yet.')}</p>`}
      ${d.overdue.length ? `<h3 class="fw-sub">${t('Still open from earlier days')}</h3><div class="fw-steps">${d.overdue.slice(0, 3).map(stepRow).join('')}</div>${d.overdue.length > 3 ? `<p class="small" style="margin:8px 0 0"><a href="#/onboarding">${t('{0} more in your plan', d.overdue.length - 3)} →</a></p>` : ''}` : ''}
      ${d.nextDay ? `<p class="muted small" style="margin:10px 0 0">${t('Next: day {0} · {1} steps', d.nextDay.day, d.nextDay.count)}</p>` : ''}
    </div>
    <div class="fw-grid">
      ${c ? `<div class="card fw-card fw-contact"><div class="fw-face">${c.photo ? `<img src="${esc(c.photo)}" alt="">` : esc(initials(c.name))}</div><div class="grow"><span class="muted small">${t('Your contact person')}</span><b>${esc(c.name)}</b>${c.department ? `<span class="muted small">${esc(c.department)}</span>` : ''}</div>${c.phone ? `<a class="btn primary sm" href="${telHref(c.phone)}">${t('Call')}</a>` : ''}</div>` : ''}
      ${d.welcome ? `<a class="card fw-card fw-welcome link" href="#/learning/${d.welcome.courseId}"><span class="fw-big">★</span><div class="grow"><b>${esc(L(d.welcome.title))}</b><span class="muted small">${d.welcome.done ? t('Done – thank you!') : t('Our values, our story, our promise to guests · 10 minutes')}</span></div>${d.welcome.done ? '<span class="pill ok">✓</span>' : '<span class="muted">→</span>'}</a>` : ''}
      ${fd.video ? `<a class="card fw-card fw-welcome link" href="#/videos/${fd.video.id}"><span class="fw-big">▶</span><div class="grow"><b>${t('A welcome from our general manager')}</b><span class="muted small">${esc(fd.video.title)}</span></div><span class="muted">→</span></a>` : ''}
    </div>
    ${fd.phones.length ? `<div class="card fw-card"><h2 class="hc-title"><span class="hc-ico">${navIcon('phone')}</span>${t('Important numbers')}</h2>
      <div class="fw-phones">${fd.phones.map(p => `<a href="${telHref(p.number)}"><span>${esc(p.label)}</span><b>${esc(p.number)}</b></a>`).join('')}</div>${can('contacts.view', 'contacts.manage') ? `<p class="small" style="margin:10px 0 0"><a href="#/contacts">${t('All numbers in the contact book')} →</a></p>` : ''}</div>` : ''}
    ${fd.places.length ? `<div class="section"><h2>${t('Where is what')}</h2><div class="fw-places">${fd.places.map(p => `<div class="card fw-place">${p.photo ? `<div class="fw-ph" style="background-image:url('${esc(p.photo)}')"></div>` : ''}<div class="fw-pt"><b>${esc(p.title)}</b>${p.text ? `<span>${nl2br(p.text)}</span>` : ''}</div></div>`).join('')}</div></div>` : ''}
    ${!showFirstDay ? `<details class="card fw-card"><summary><b>${t('Your first day')}</b> <span class="muted small">${esc(longDate(fd.date))}</span></summary>${firstDayCard.replace(/^<div class="card fw-card fw-first">/, '<div>')}</details>` : ''}
    ${d.welcomePage ? `<p class="muted small"><a href="#/wiki/${d.welcomePage.id}">${esc(L(d.welcomePage.title))}</a></p>` : ''}
  </div>`;
  if (self) {
    $$('[data-type="task"]', page).forEach(el => { el.style.cursor = 'pointer'; el.onclick = act(async () => { await POST('/api/onboarding/' + el.dataset.step); router(); }); });
    const saveSize = act(async () => { await PUT('/api/me/first-day', { uniformSize: $('#fw-us', page).value, shoeSize: $('#fw-ss', page).value }); toast(t('Saved')); });
    $('#fw-us', page) && ($('#fw-us', page).onchange = saveSize);
    $('#fw-ss', page) && ($('#fw-ss', page).onchange = saveSize);
  }
});

/* ---------------- manager: First day & invites ---------------- */
route('first-day', async page => {
  if (!can('people.manage', 'settings.manage')) return (location.hash = '#/home');
  S.usersCache = null;
  const [cfg, list, ws] = await Promise.all([GET('/api/first-day/settings'), users(), GET('/api/welcome/status')]);
  const mayUpload = can('settings.manage', 'content.edit');
  const t0 = today();
  const soon = list.filter(u => u.active && u.startDate && (u.startDate >= t0 || u.invited || u.noPassword) && u.id !== S.me.id)
    .concat(list.filter(u => u.active && u.startDate && u.startDate < t0 && u.startDate >= new Date(Date.now() - 14 * 864e5).toISOString().slice(0, 10) && !(u.invited || u.noPassword) && u.id !== S.me.id))
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
  const status = u => u.invited ? `<span class="pill warn">${t('Invite sent')}</span>` : u.noPassword ? `<span class="pill">${t('No password yet')}</span>` : u.joinedAt ? `<span class="pill ok">${t('Signed in')}</span>` : `<span class="pill ok">${t('Has access')}</span>`;
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>${t('First day & invites')}</h1><p>${t('What new starters see before day 1 and in their first week.')}</p></div>${can('people.manage') ? `<a class="btn primary" href="#/people">+ ${t('Add person')}</a>` : ''}</div>
    <div class="section"><h2>${t('New starters')}</h2>
      ${soon.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>${t('Name')}</th><th>${t('Department')}</th><th>${t('Start date')}</th><th>${t('Access')}</th><th></th></tr></thead><tbody>
      ${soon.map(u => `<tr><td><b>${esc(u.name)}</b></td><td>${esc(u.department || '–')}</td><td>${fmtDate(u.startDate)}</td><td>${status(u)}</td>
        <td style="white-space:nowrap">${can('people.manage') ? `${u.joinedAt ? '' : `<button class="btn ghost sm" data-inv="${u.id}">${t('Invite')}</button>`}<button class="btn ghost sm" data-fd="${u.id}">${t('First day')}</button>` : ''}<a class="btn ghost sm" href="#/first-week/${u.id}">${t('Preview')}</a></td></tr>`).join('')}</tbody></table></div>`
      : `<p class="muted">${t('Nobody starting soon. Add a person under People and pick “Invite link”.')}</p>`}
    </div>
    <div class="card section"><div class="card-head"><h3>${t('Welcome module “Who we are”')}</h3>${ws.installed ? `<span class="pill ok">${t('In {0} of {1} plans', ws.inPlans, ws.plans)}</span>` : ''}</div>
      <p class="muted">${t('A short course with your values, your story, your promise to guests and what to expect in the first days. It is placed “before day 1” in every onboarding plan, together with the data protection course.')}</p>
      <div class="row">${ws.installed ? `<a class="btn" href="#/learning/${ws.courseId}">${t('Open course')}</a><a class="btn" href="#/learning/${ws.courseId}/edit">${t('Edit texts')}</a>` : ''}
      ${can('settings.manage') ? `<button class="btn ${ws.installed ? '' : 'primary'}" id="ws-inst">${ws.installed ? t('Add to all plans again') : t('Add welcome module')}</button>` : ''}</div></div>
    <div class="card section"><h3>${t('Hotel defaults for the first day')}</h3><p class="muted small">${t('Shown to every new starter. You can change time, place and contact person per person under People → First day.')}</p>
      <div class="stack">
        <div class="form-grid"><label class="f"><span>${t('Time')}</span><input type="text" id="c-time" value="${esc(cfg.time)}" placeholder="08:00"></label>
        <label class="f"><span>${t('Where to report')}</span><input type="text" id="c-place" value="${esc(cfg.place)}" placeholder="${esc(t('e.g. staff entrance, then front desk'))}"></label></div>
        <label class="f"><span>${t('Who meets them (if no contact person is set)')}</span><input type="text" id="c-meet" value="${esc(cfg.meet)}" placeholder="${esc(t('e.g. the front office manager'))}"></label>
        <div class="form-grid"><label class="f"><span>${t('What to bring')}</span><textarea id="c-bring" rows="3" placeholder="${esc(t('ID card, bank details, social security number, black shoes'))}">${esc(cfg.bring)}</textarea></label>
        <label class="f"><span>${t('What to wear')}</span><textarea id="c-dress" rows="3" placeholder="${esc(t('Uniform is provided. Please come in neat clothes.'))}">${esc(cfg.dress)}</textarea></label></div>
        <label class="f"><span>${t('Other notes')}</span><textarea id="c-notes" rows="2" placeholder="${esc(t('e.g. Staff parking behind the building, staff meal at 12:30'))}">${esc(cfg.notes)}</textarea></label>
        <label class="f"><span>${t('Welcome video from the general manager')}</span><select id="c-video">${opts(cfg.videos.map(v => [v.id, v.title]), cfg.videoId, t('— none —'))}</select><small>${t('Add the video under Training videos first (a YouTube/Vimeo link or an upload).')}</small></label>
      </div></div>
    <div class="card section"><div class="card-head"><h3>${t('Important numbers')}</h3><button class="btn sm" id="ph-add">+ ${t('Add')}</button></div><div id="ph-list" class="stack"></div></div>
    <div class="card section"><div class="card-head"><h3>${t('Where is what')}</h3><button class="btn sm" id="pl-add">+ ${t('Add')}</button></div><p class="muted small">${t('Staff entrance, locker room, staff canteen, linen room … with a photo each.')}</p><div id="pl-list" class="fw-edit-places"></div></div>
    <div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn primary" id="c-save">${t('Save')}</button></div>
  </div>`;
  const phones = cfg.phones.map(p => ({ ...p })), places = cfg.places.map(p => ({ ...p }));
  const sync = () => {
    $$('[data-ph]', page).forEach(r => { const i = +r.dataset.ph; phones[i].label = $('[data-l]', r).value; phones[i].number = $('[data-n]', r).value; });
    $$('[data-pl]', page).forEach(r => { const i = +r.dataset.pl; places[i].title = $('[data-l]', r).value; places[i].text = $('[data-n]', r).value; });
  };
  const draw = () => {
    $('#ph-list', page).innerHTML = phones.length ? phones.map((p, i) => `<div class="row" data-ph="${i}" style="gap:8px;flex-wrap:nowrap"><input type="text" data-l value="${esc(p.label)}" placeholder="${esc(t('e.g. Front desk'))}" style="flex:1;min-width:0"><input type="text" inputmode="tel" data-n value="${esc(p.number)}" placeholder="+43 …" style="flex:1;min-width:0"><button class="btn ghost sm" data-rm-ph="${i}" aria-label="${esc(t('Remove'))}">✕</button></div>`).join('') : `<p class="muted small">${t('e.g. Front desk, your head of department, emergency 144 / fire 122.')}</p>`;
    $('#pl-list', page).innerHTML = places.map((p, i) => `<div class="card fw-place-edit" data-pl="${i}"><div class="fw-ph" style="${p.photo ? `background-image:url('${esc(p.photo)}')` : ''}">${p.photo ? '' : '📷'}</div>
      <input type="text" data-l value="${esc(p.title)}" placeholder="${esc(t('e.g. Staff entrance'))}"><textarea data-n rows="2" placeholder="${esc(t('Short description'))}">${esc(p.text)}</textarea>
      <div class="row" style="gap:6px">${mayUpload ? `<button class="btn sm" data-up-pl="${i}">${t('Photo')}</button>` : ''}<button class="btn ghost sm" data-rm-pl="${i}">${t('Remove')}</button></div></div>`).join('');
    $$('[data-rm-ph]', page).forEach(b => b.onclick = () => { sync(); phones.splice(+b.dataset.rmPh, 1); draw(); });
    $$('[data-rm-pl]', page).forEach(b => b.onclick = () => { sync(); places.splice(+b.dataset.rmPl, 1); draw(); });
    $$('[data-up-pl]', page).forEach(b => b.onclick = async () => { sync(); const url = await uploadBrand('place', { max: 1400 }); if (url) { places[+b.dataset.upPl].photo = url; draw(); } });
  };
  draw();
  $('#ph-add', page).onclick = () => { sync(); phones.push({ label: '', number: '' }); draw(); $$('[data-ph] [data-l]', page).at(-1)?.focus(); };
  $('#pl-add', page).onclick = () => { sync(); places.push({ title: '', text: '', photo: '' }); draw(); $$('[data-pl] [data-l]', page).at(-1)?.focus(); };
  $('#c-save', page).onclick = act(async () => {
    sync();
    await PUT('/api/first-day/settings', { time: $('#c-time').value, place: $('#c-place').value, meet: $('#c-meet').value, bring: $('#c-bring').value, dress: $('#c-dress').value, notes: $('#c-notes').value, videoId: $('#c-video').value, phones, places });
    toast(t('Saved')); router();
  });
  $('#ws-inst', page) && ($('#ws-inst', page).onclick = act(async () => {
    const a = await POST('/api/welcome/install');
    toast(t('Welcome module added ({0} plan steps)', a.steps)); router();
  }));
  $$('[data-inv]', page).forEach(b => b.onclick = act(() => inviteDialog(list.find(x => x.id === b.dataset.inv))));
  $$('[data-fd]', page).forEach(b => b.onclick = act(() => firstDayDialog(list.find(x => x.id === b.dataset.fd), list)));
});
