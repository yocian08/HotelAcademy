/* Sign-in security: the code step after the password, "Forgot password?", two-step sign-in setup
   (account menu and the forced setup when the hotel requires it), backup codes, and the admin page. */

/* ---------- sign-in: step 2 ---------- */
function renderCodeStep(ticket) {
  const card = $('#lf');
  card.innerHTML = `<div class="brand">${logoHtml(S.settings)}<div>${esc(S.settings.hotelName)}<small>${t('Two-step sign-in')}</small></div></div>
    <p style="margin:0">${t('Open your authenticator app and enter the 6-digit code for this account.')}</p>
    <label class="f"><span>${t('Code')}</span><input type="text" id="l-code" inputmode="numeric" autocomplete="one-time-code" maxlength="11" placeholder="123 456" class="code-input"></label>
    <button class="btn primary" style="width:100%;justify-content:center">${t('Confirm')}</button>
    <p class="muted small" style="text-align:center;margin:0">${t('No phone? Enter one of your backup codes instead (e.g. 3fa9-07b1-c2d4-9e10-55ab-0f3c).')}</p>
    <p class="small" style="text-align:center;margin:0"><a href="javascript:void 0" id="l-back">${t('Back to sign in')}</a></p>`;
  $('#l-code').focus();
  $('#l-back').onclick = () => renderAuth();
  card.onsubmit = act(async e => {
    e.preventDefault();
    const r = await POST('/api/login/2fa', { ticket, code: $('#l-code').value });
    setToken(r.token);
    if (r.backupLeft <= 2) setTimeout(() => toast(t('Only {0} backup codes left. Make new ones under ⋯ → Your account.', r.backupLeft), true), 1500);
    boot();
  });
}
/** called by the sign-in form */
async function signIn(username, password) {
  const r = await POST('/api/login', { username, password });
  if (r.twoFactor) return renderCodeStep(r.ticket);
  setToken(r.token); boot();
}

/* ---------- "Forgot password?" ---------- */
function renderForgot() {
  const card = $('#lf');
  card.innerHTML = `<div class="brand">${logoHtml(S.settings)}<div>${esc(S.settings.hotelName)}<small>${t('Forgot password?')}</small></div></div>
    <p style="margin:0">${t('Enter your username or email. If your account has an email address, we’ll send you a link to choose a new password.')}</p>
    <label class="f"><span>${t('Username or email')}</span><input type="text" id="fp-login" autocomplete="username"></label>
    <button class="btn primary" style="width:100%;justify-content:center">${t('Send link')}</button>
    <p class="muted small" style="text-align:center;margin:0">${t('No email address? Your manager can make you a reset link (People → Edit).')}</p>
    <p class="small" style="text-align:center;margin:0"><a href="javascript:void 0" id="fp-back">${t('Back to sign in')}</a></p>`;
  $('#fp-login').focus();
  $('#fp-back').onclick = () => renderAuth();
  card.onsubmit = act(async e => {
    e.preventDefault();
    const v = $('#fp-login').value.trim(); if (!v) return;
    await POST('/api/password/forgot', { login: v });
    card.innerHTML = `<div class="brand">${logoHtml(S.settings)}<div>${esc(S.settings.hotelName)}<small>${t('Forgot password?')}</small></div></div>
      <p style="margin:0">${t('If an account with an email address matches, we’ve sent a link. It works once, for 60 minutes. Also check your spam folder.')}</p>
      <p class="muted small" style="margin:0">${t('No email after a few minutes? Ask your manager for a reset link.')}</p>
      <button type="button" class="btn" id="fp-done" style="width:100%;justify-content:center">${t('Back to sign in')}</button>`;
    $('#fp-done').onclick = () => renderAuth();
  });
}

/* ---------- set up two-step sign-in (account menu and forced setup) ---------- */
async function twoFactorSetup(container, { onDone, needPassword = true } = {}) {
  const step1 = () => {
    container.innerHTML = `<div class="stack tfa">
      <ol class="tfa-steps"><li>${t('Install an authenticator app on your phone, e.g. Google Authenticator, Microsoft Authenticator or Authy.')}</li>
      <li>${t('Scan the QR code with the app.')}</li><li>${t('Type the 6-digit code the app shows.')}</li></ol>
      ${needPassword ? `<label class="f"><span>${t('Your password')}</span><input type="password" id="tf-pw" autocomplete="current-password"></label>` : ''}
      <button type="button" class="btn primary" id="tf-go" style="align-self:flex-start">${t('Show QR code')}</button></div>`;
    $('#tf-go', container).onclick = act(async () => step2(await POST('/api/me/2fa/setup', { password: $('#tf-pw', container)?.value || '' })));
  };
  const step2 = s => {
    container.innerHTML = `<div class="stack tfa">
      <div class="tfa-qr">${s.qr}</div>
      <details><summary class="small">${t('Can’t scan? Enter this key in the app')}</summary><code class="tfa-key">${esc(s.secret)}</code><a class="small" href="${esc(s.uri)}">${t('Open in the authenticator app on this phone')}</a></details>
      <label class="f"><span>${t('6-digit code from the app')}</span><input type="text" id="tf-code" inputmode="numeric" autocomplete="one-time-code" maxlength="7" placeholder="123 456" class="code-input"></label>
      <button type="button" class="btn primary" id="tf-ok" style="align-self:flex-start">${t('Turn on')}</button></div>`;
    $('#tf-code', container).focus();
    $('#tf-ok', container).onclick = act(async () => { const r = await POST('/api/me/2fa/enable', { code: $('#tf-code', container).value }); showBackupCodes(container, r.backupCodes, onDone); });
  };
  step1();
}
function showBackupCodes(container, codes, onDone) {
  const txt = `${S.settings.hotelName} – ${t('Backup codes')} (${S.me.username})\n${t('Each code works once.')}\n\n${codes.join('\n')}`;
  container.innerHTML = `<div class="stack tfa">
    <div class="help ok-help"><b>${t('Two-step sign-in is on.')}</b> ${t('Keep these backup codes somewhere safe (not on the same phone). Each code works once – use one if you lose your phone.')}</div>
    <div class="tfa-codes">${codes.map(c => `<code>${esc(c)}</code>`).join('')}</div>
    <div class="row" style="gap:8px"><button type="button" class="btn sm" id="bc-copy">${t('Copy')}</button><button type="button" class="btn sm" id="bc-dl">${t('Download')}</button><button type="button" class="btn sm" id="bc-print">${t('Print')}</button></div>
    <label class="toggle"><input type="checkbox" id="bc-saved"> ${t('I have saved my backup codes')}</label>
    <button type="button" class="btn primary" id="bc-done" disabled style="align-self:flex-start">${t('Done')}</button></div>`;
  $('#bc-copy', container).onclick = async () => { try { await navigator.clipboard.writeText(txt); toast(t('Copied')); } catch { toast(t('Copy did not work – please write them down'), true); } };
  $('#bc-dl', container).onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain' })); a.download = 'backup-codes.txt'; a.click(); };
  $('#bc-print', container).onclick = () => { const w = window.open('', '_blank'); if (!w) return; w.document.write(`<pre style="font:16px monospace">${esc(txt)}</pre>`); w.document.close(); w.print(); };
  $('#bc-saved', container).onchange = e => { $('#bc-done', container).disabled = !e.target.checked; };
  $('#bc-done', container).onclick = () => onDone && onDone();
}

/** section in "Your account" */
async function twoFactorSection(box) {
  const s = await GET('/api/me/2fa');
  box.innerHTML = `<h3>${t('Two-step sign-in')}</h3>
    ${s.enabled ? `<p style="margin:0"><span class="pill ok">${t('On')}</span> ${t('Since {0}. Backup codes left: {1}.', fmtDate(s.since), s.backupLeft)}</p>
      <div class="row" style="gap:8px"><button type="button" class="btn sm" id="tf-new">${t('New backup codes')}</button>${s.required ? `<span class="muted small">${t('Required by your hotel')}</span>` : `<button type="button" class="btn ghost sm" id="tf-off">${t('Turn off')}</button>`}</div>`
    : `<p class="muted" style="margin:0">${t('Protect your account: after your password you also enter a code from an app on your phone.')}</p><button type="button" class="btn sm" id="tf-on" style="align-self:flex-start">${t('Turn on two-step sign-in')}</button>`}
    <div id="tf-area"></div>`;
  const area = $('#tf-area', box);
  $('#tf-on', box) && ($('#tf-on', box).onclick = () => twoFactorSetup(area, { onDone: () => { S.me.twoFactor = true; twoFactorSection(box); } }));
  $('#tf-new', box) && ($('#tf-new', box).onclick = () => {
    area.innerHTML = `<div class="stack"><label class="f"><span>${t('Your password')}</span><input type="password" id="tn-pw"></label><button type="button" class="btn sm" id="tn-go" style="align-self:flex-start">${t('Make new backup codes')}</button><small class="muted">${t('The old codes stop working.')}</small></div>`;
    $('#tn-go', area).onclick = act(async () => { const r = await POST('/api/me/2fa/backup', { password: $('#tn-pw', area).value }); showBackupCodes(area, r.backupCodes, () => twoFactorSection(box)); });
  });
  $('#tf-off', box) && ($('#tf-off', box).onclick = () => {
    area.innerHTML = `<div class="stack"><div class="form-grid"><label class="f"><span>${t('Your password')}</span><input type="password" id="to-pw"></label>
      <label class="f"><span>${t('Code')}</span><input type="text" id="to-code" inputmode="numeric" autocomplete="one-time-code" placeholder="123 456"></label></div>
      <button type="button" class="btn danger sm" id="to-go" style="align-self:flex-start">${t('Turn off two-step sign-in')}</button></div>`;
    $('#to-go', area).onclick = act(async () => { await POST('/api/me/2fa/disable', { password: $('#to-pw', area).value, code: $('#to-code', area).value }); S.me.twoFactor = false; toast(t('Two-step sign-in is off')); twoFactorSection(box); });
  });
}

/** the hotel requires it and it isn't set up yet: nothing else works until it is */
function renderForce2fa() {
  $('#app').innerHTML = `<div class="auth"><div class="card stack" style="max-width:480px">
    <div class="brand">${logoHtml(S.settings)}<div>${esc(S.settings.hotelName)}<small>${t('Two-step sign-in')}</small></div></div>
    <p style="margin:0">${t('Hello {0}! Your hotel asks you to protect your account with two-step sign-in. It takes about 2 minutes.', esc(S.me.name.split(' ')[0]))}</p>
    <div id="ff-area"></div>
    <p class="small" style="text-align:center;margin:0"><a href="javascript:void 0" id="ff-out">${t('Sign out')}</a></p></div></div>`;
  twoFactorSetup($('#ff-area'), { onDone: () => boot() });
  $('#ff-out').onclick = async () => { await POST('/api/logout').catch(() => {}); setToken(''); boot(); };
}

/* ---------- manager: reset link and lost phone ---------- */
async function resetLinkDialog(u) {
  const r = await POST(`/api/users/${u.id}/invite`, { base: location.origin + BASE, purpose: 'reset' });
  modal(t('Reset link for {0}', u.name), `<div class="stack invite-box">
    <p class="muted" style="margin:0">${t('{0} opens this link and chooses a new password. It works once, until {1}. Their current password works until then.', esc(u.name), fmtDate(r.expiresAt))}</p>
    <div class="row" style="gap:8px;flex-wrap:nowrap"><input type="text" id="iv-url" value="${esc(r.url)}" readonly style="flex:1;min-width:0"><button class="btn" id="iv-copy" type="button">${t('Copy')}</button></div>
    ${u.email ? `<button class="btn" id="iv-mail" type="button" style="align-self:flex-start">${t('Send by email to {0}', esc(u.email))}</button>` : ''}
    <div class="iv-qr"><img alt="QR" src="${fileUrl('/api/qr.svg?text=' + encodeURIComponent(r.url))}"><span class="muted small">${t('Or let them scan this code.')}</span></div>
    <p class="muted small" style="margin:0">${t('Give the link only to {0} in person or by their own email.', esc(u.name))}</p></div>`);
  const b = modal.last || document;
  $('#iv-copy', b).onclick = async () => { const i = $('#iv-url', b); i.select(); try { await navigator.clipboard.writeText(i.value); } catch { document.execCommand('copy'); } toast(t('Link copied')); };
  $('#iv-mail', b) && ($('#iv-mail', b).onclick = act(async () => {
    const m = await POST(`/api/users/${u.id}/invite`, { base: location.origin + BASE, purpose: 'reset', send: true });
    $('#iv-url', b).value = m.url; $('.iv-qr img', b).src = fileUrl('/api/qr.svg?text=' + encodeURIComponent(m.url));
    if (m.emailed) toast(t('Email sent')); else throw new Error(t(m.mailError || 'Email is not set up'));
  }));
}
async function reset2faFor(u) {
  if (!await confirmBox(t('Reset two-step sign-in?'), t('{0} lost their phone? Two-step sign-in is switched off for them and they are signed out everywhere. They set it up again at the next sign-in.', u.name), t('Reset'))) return;
  await POST(`/api/users/${u.id}/2fa/reset`); toast(t('Two-step sign-in was reset'));
}

/* ---------- admin: Sign-in security ---------- */
route('security', async page => {
  if (!can('settings.manage')) return (location.hash = '#/home');
  const s = await GET('/api/security');
  const opt = (v, title, sub) => `<label class="sec-opt ${s.require2fa === v ? 'on' : ''}"><input type="radio" name="req" value="${v}" ${s.require2fa === v ? 'checked' : ''}><span><b>${t(title)}</b><span class="muted small">${t(sub)}</span></span></label>`;
  page.innerHTML = `<div class="page narrow">
    <div class="page-head"><div><h1>${t('Sign-in security')}</h1><p>${t('Two-step sign-in, password reset and what happens when someone loses their phone.')}</p></div></div>
    <div class="grid c2" style="margin-bottom:16px">
      <div class="card kpi"><div class="l">${t('Two-step sign-in on')}</div><div class="v">${s.counts.on} / ${s.counts.all}</div></div>
      <div class="card kpi"><div class="l">${t('Managers with two-step sign-in')}</div><div class="v">${s.counts.managersOn} / ${s.counts.managers}</div></div>
    </div>
    <div class="card section"><h3>${t('Who must use two-step sign-in?')}</h3>
      <div class="stack" style="margin-top:10px">
        ${opt('off', 'Everyone decides for themselves', 'Recommended to start. Anyone can turn it on under ⋯ → Your account.')}
        ${opt('managers', 'Managers and admins', 'Everyone who can add staff, change settings or see all hotels. Recommended.')}
        ${opt('all', 'Everyone', 'Every member of staff needs a smartphone with an authenticator app.')}
      </div>
      <p class="muted small">${t('People who must use it and haven’t set it up are asked to do so at their next sign-in. Nothing else works until they have.')}</p>
      <button class="btn primary" id="sec-save">${t('Save')}</button>
      ${s.changedAt ? `<p class="muted small">${t('Last changed {0} by {1}', fmtDate(s.changedAt), esc(s.changedBy || ''))}</p>` : ''}
    </div>
    <div class="card section"><h3>${t('Forgotten passwords')}</h3>
      <ul class="sec-list">
        <li>${s.mailReady ? `<span class="pill ok">${t('Ready')}</span> ${t('“Forgot password?” on the sign-in page sends a link by email (valid 60 minutes, works once).')}` : `<span class="pill warn">${t('Not ready')}</span> ${t('“Forgot password?” needs email sending and the platform address under Settings → Email reminders.')}`}</li>
        <li>${t('Staff without email: a manager makes a reset link under People → Edit → Reset link.')}</li>
        <li>${t('A reset link never gets past two-step sign-in: the code is still needed.')}</li>
        <li>${t('After a password change, other devices are signed out and the person gets an email.')}</li>
      </ul></div>
    <div class="card section"><h3>${t('Lost phone')}</h3>
      <p class="muted" style="margin:0">${t('The person signs in with a backup code. No backup codes left? A manager resets two-step sign-in under People → Edit, and the person sets it up again.')}</p></div>
  </div>`;
  $$('input[name="req"]', page).forEach(r => r.onchange = () => $$('.sec-opt', page).forEach(l => l.classList.toggle('on', l.contains(r) ? r.checked : false)));
  $('#sec-save', page).onclick = act(async () => {
    const v = $('input[name="req"]:checked', page).value;
    if (v !== 'off' && !S.me.twoFactor && !await confirmBox(t('Turn on for yourself too?'), t('You are an admin, so this includes you. You’ll be asked to set it up right away.'), t('Continue'))) return;
    await PUT('/api/security', { require2fa: v }); toast(t('Saved')); boot();
  });
});
