// Compliance (mandatory trainings, certificates, inspection report), quick lessons for phones,
// QR codes for workstations and the data & privacy page (works-council mode, own data export).

const CP_ST = { valid: ['Valid', 'ok'], expiring: ['Expires soon', 'warn'], expired: ['Expired', 'bad'], open: ['Not done', 'bad'] };
const certUrl = (cid, uid) => fileUrl('/api/certificates/' + cid + (uid ? '?userId=' + encodeURIComponent(uid) : ''));

/* ---------------- Compliance overview ---------------- */
route('compliance', async page => {
  let dep = sessionStorage.getItem('hh-cp-dep') || '';
  const draw = async () => {
    const r = await GET('/api/compliance' + (dep ? '?department=' + encodeURIComponent(dep) : ''));
    const deps = S.settings.departments || [];
    const tile = (n, label, cls) => `<div class="cp-tile ${cls}"><b>${n}</b><span>${t(label)}</span></div>`;
    page.innerHTML = `<div class="page wide">
      <div class="page-head"><div><h1>${t('Compliance & certificates')}</h1><p>${t('Mandatory trainings with dated certificates and an inspection report for the authorities.')}</p></div>
        <div class="row no-print"><a class="btn primary" target="_blank" href="${fileUrl('/api/compliance/pdf' + (dep ? '?department=' + encodeURIComponent(dep) : ''))}">${t('Inspection report (PDF)')}</a>
        ${can('content.edit', 'people.view', 'info.manage') ? `<a class="btn" href="#/qr">${t('QR codes')}</a>` : ''}</div></div>
      ${!r.installed && isAdmin() ? `<div class="card cp-install"><div class="grow"><b>${t('Compliance pack')}</b><p class="muted small" style="margin:4px 0 0">${t('Adds courses for hygiene, allergens, fire safety, workplace safety (ASchG) and GDPR, 8 quick lessons for housekeeping and F&B, and onboarding tracks for housekeeping, F&B and seasonal staff. Existing content is not changed.')}</p></div><button class="btn primary" id="cp-inst">${t('Install')}</button></div>` : ''}
      <div class="cp-tiles">${tile(r.totals.valid, 'valid', 'ok')}${tile(r.totals.expiring, 'expire within 60 days', 'warn')}${tile(r.totals.expired, 'expired', 'bad')}${tile(r.totals.open, 'not done yet', 'bad')}</div>
      <div class="train-tools"><select id="cp-dep"><option value="">${t('All departments')}</option>${deps.map(d => `<option ${d === dep ? 'selected' : ''}>${esc(d)}</option>`).join('')}</select>
        <span class="muted small">${t('Tap a completed training to open the certificate.')}</span></div>
      ${r.courses.length ? `<div class="tbl-wrap"><table class="tbl cp-tbl"><thead><tr><th>${t('Name')}</th>${r.courses.map(c => `<th title="${esc(L(c.law))}">${esc(L(c.title).replace(/\s*\((Pflichtschulung|mandatory training|alle Mitarbeitenden|all staff)\)/i, ''))}<div class="muted small" style="font-weight:400">${esc(L(c.interval))}</div></th>`).join('')}</tr></thead><tbody>
        ${r.rows.map(row => `<tr><td><b>${esc(row.user.name)}</b><div class="muted small">${esc(row.user.department || '')}</div></td>${row.cells.map(c => !c.required ? '<td class="muted">–</td>' : `<td>${c.passedAt
          ? `<a class="cp-cell" target="_blank" href="${certUrl(c.courseId, row.user.id)}"><span class="pill ${CP_ST[c.status][1]}">${t(CP_ST[c.status][0])}</span><span class="small muted">${fmtDate(c.passedAt)}${c.expiresAt ? ' → ' + fmtDate(c.expiresAt) : ''}</span></a>`
          : `<span class="pill bad">${t('Not done')}</span>`}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
        : emptyState(t('No mandatory trainings yet'), isAdmin() ? t('Install the compliance pack above to get started.') : t('Ask your administrator to install the compliance pack.'))}
      <div class="card section cp-note"><h3>${t('Which trainings are mandatory in Austria?')}</h3>
        <ul class="small"><li><b>${t('Allergens')}</b> – ${t('Allergen Information Regulation: repeat every 3 years, keep proof on site (WKO).')}</li>
        <li><b>${t('Food hygiene')}</b> – ${t('Regulation (EC) 852/2004: everyone handling food must be instructed and trained.')}</li>
        <li><b>${t('Workplace safety')}</b> – ${t('ASchG §14: instruction when starting, after changes and regularly, in a language people understand.')}</li>
        <li><b>${t('Fire safety')}</b> – ${t('ASchG §25 and your permit: instruction, drills and a fire safety officer.')}</li>
        <li><b>${t('Data protection')}</b> – ${t('GDPR and §6 DSG: staff must be bound to data secrecy and informed about it.')}</li></ul>
        <p class="muted small" style="margin:0">${t('This is a working aid, not legal advice. Please confirm the list with your WKO chamber (hotel trade group), the labour inspectorate and the food inspection authority.')}</p></div>
    </div>`;
    $('#cp-dep').onchange = e => { dep = e.target.value; sessionStorage.setItem('hh-cp-dep', dep); draw(); };
    $('#cp-inst') && ($('#cp-inst').onclick = act(async () => {
      const a = await POST('/api/compliance/install');
      toast(t('Installed: {0} courses, {1} wiki pages, {2} onboarding plans', a.courses, a.wiki, a.paths)); draw();
    }));
  };
  await draw();
});

/* ---------------- Quick lessons (mobile first) ---------------- */
route('micro', async page => {
  const list = await GET('/api/micro');
  const mineDep = S.me.department || '';
  let dep = sessionStorage.getItem('hh-micro-dep') ?? (list.some(m => m.departments.includes(mineDep)) ? mineDep : '');
  const deps = [...new Set(list.flatMap(m => m.departments))];
  const draw = () => {
    const shown = list.filter(m => !dep || m.departments.includes(dep));
    page.innerHTML = `<div class="page">
      <div class="page-head"><div><h1>${t('Quick lessons')}</h1><p>${t('3–5 minutes on your phone – right where you work. Scan the QR code at your workstation or pick a lesson here.')}</p></div>
        ${can('content.edit', 'people.view', 'info.manage') ? `<a class="btn" href="#/qr">${t('Print QR codes')}</a>` : ''}</div>
      ${deps.length > 1 ? `<div class="tabs" id="mi-dep"><button data-d="" class="${!dep ? 'on' : ''}">${t('All')}</button>${deps.map(d => `<button data-d="${esc(d)}" class="${dep === d ? 'on' : ''}">${esc(d)}</button>`).join('')}</div>` : ''}
      ${shown.length ? `<div class="micro-list">${shown.map(m => `<a class="micro-card ${m.passed ? 'done' : ''}" href="#/learning/${m.id}">
          <span class="micro-time"><b>${m.minutes}</b>${t('min')}</span>
          <span class="grow"><b>${esc(L(m.title))}</b><span class="muted small">${esc(L(m.description))}</span>
            <span class="micro-meta">${m.departments.map(d => `<span class="pill">${esc(d)}</span>`).join('')}${m.questionCount ? `<span class="small muted">${t('{0} questions', m.questionCount)}</span>` : ''}</span></span>
          <span class="micro-go">${m.passed ? '✓' : '▶'}</span></a>`).join('')}</div>`
        : emptyState(t('No quick lessons yet'), isAdmin() ? t('Install the compliance pack under Compliance to get 8 ready-made lessons.') : '')}
    </div>`;
    $$('#mi-dep [data-d]').forEach(b => b.onclick = () => { dep = b.dataset.d; sessionStorage.setItem('hh-micro-dep', dep); draw(); });
  };
  draw();
});

/* ---------------- QR codes for workstations ---------------- */
route('qr', async page => {
  const [courses, wiki, lists, videos] = await Promise.all([
    GET('/api/courses').catch(() => []), GET('/api/wiki').catch(() => []), GET('/api/checklists').catch(() => []), GET('/api/videos').catch(() => []),
  ]);
  const GROUPS = [
    ['micro', 'Quick lessons', courses.filter(c => c.micro && c.published).map(c => ['course', c.id, L(c.title)])],
    ['course', 'Courses', courses.filter(c => !c.micro && c.published).map(c => ['course', c.id, L(c.title)])],
    ['wiki', 'Wiki', wiki.map(w => ['wiki', w.id, L(w.title)])],
    ['checklist', 'Checklists', lists.map(c => ['checklist', c.id, L(c.title)])],
    ['video', 'Training videos', videos.map(v => ['video', v.id, L(v.title)])],
  ].filter(g => g[2].length);
  let tab = GROUPS[0]?.[0] || 'micro', q = '', size = 'small';
  const picked = new Map();
  const ref = x => x[0] + ':' + x[1];
  const link = x => location.origin + '/#/' + ({ course: 'learning', wiki: 'wiki', checklist: 'checklists', video: 'videos' })[x[0]] + '/' + x[1];
  page.innerHTML = `<div class="page wide">
    <div class="crumbs"><a href="#/compliance">${t('Compliance & certificates')}</a> / ${t('QR codes')}</div>
    <div class="page-head"><div><h1>${t('QR codes for workstations')}</h1><p>${t('Print a QR code and stick it where the work happens – e.g. “Setting up the breakfast buffet” at the buffet. Staff scan it with the phone camera and the lesson opens.')}</p></div></div>
    <div class="qr-layout"><div class="card">
      <div class="tabs" id="qr-tabs">${GROUPS.map(g => `<button data-g="${g[0]}" class="${g[0] === tab ? 'on' : ''}">${t(g[1])} <span class="muted small">${g[2].length}</span></button>`).join('')}</div>
      <input type="search" id="qr-q" placeholder="${esc(t('Search…'))}" style="margin:10px 0">
      <div id="qr-list" class="qr-list"></div></div>
      <aside class="card qr-side"><h3>${t('Selected')} <span id="qr-n" class="pill">0</span></h3>
        <div id="qr-prev" class="qr-prev"></div>
        <label class="f"><span>${t('Size')}</span><select id="qr-size"><option value="small">${t('6 per page (A4)')}</option><option value="large">${t('1 per page (A4 poster)')}</option></select></label>
        <button class="btn primary" id="qr-go" disabled>${t('Create PDF')}</button>
        <p class="muted small" style="margin:0">${t('Staff must be signed in. On a shared phone they sign in once and the link then opens directly.')}</p></aside></div></div>`;
  const drawList = () => {
    const g = GROUPS.find(x => x[0] === tab);
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const items = (g ? g[2] : []).filter(x => words.every(w => x[2].toLowerCase().includes(w))).slice(0, 300);
    $('#qr-list').innerHTML = items.length ? items.map(x => `<label class="qr-item"><input type="checkbox" data-r="${esc(ref(x))}" ${picked.has(ref(x)) ? 'checked' : ''}><span>${esc(x[2])}</span></label>`).join('') : `<p class="muted">${t('Nothing found.')}</p>`;
    $$('#qr-list [data-r]').forEach(cb => cb.onchange = () => {
      const x = g[2].find(y => ref(y) === cb.dataset.r);
      cb.checked ? picked.set(cb.dataset.r, x) : picked.delete(cb.dataset.r);
      drawSide();
    });
  };
  const drawSide = () => {
    $('#qr-n').textContent = picked.size;
    $('#qr-go').disabled = !picked.size;
    $('#qr-prev').innerHTML = [...picked.values()].slice(0, 12).map(x => `<div class="qr-mini"><img alt="" src="${fileUrl('/api/qr.svg?text=' + encodeURIComponent(link(x)))}"><span>${esc(x[2])}</span><button type="button" class="link" data-x="${esc(ref(x))}" aria-label="${esc(t('Remove'))}">✕</button></div>`).join('')
      + (picked.size > 12 ? `<p class="muted small">+ ${picked.size - 12}</p>` : '');
    $$('#qr-prev [data-x]').forEach(b => b.onclick = () => { picked.delete(b.dataset.x); drawSide(); drawList(); });
  };
  $$('#qr-tabs [data-g]').forEach(b => b.onclick = () => { tab = b.dataset.g; $$('#qr-tabs [data-g]').forEach(x => x.classList.toggle('on', x === b)); drawList(); });
  $('#qr-q').oninput = e => { q = e.target.value; drawList(); };
  $('#qr-size').onchange = e => { size = e.target.value; };
  $('#qr-go').onclick = () => window.open(fileUrl('/api/qr/pdf?size=' + size + '&base=' + encodeURIComponent(location.origin) + '&refs=' + encodeURIComponent([...picked.keys()].join(','))), '_blank');
  drawList(); drawSide();
});

/* ---------------- Data & privacy (transparency + works council) ---------------- */
route('privacy', async page => {
  const p = await GET('/api/privacy');
  const wc = p.worksCouncil;
  const row = (what, who) => `<tr><td>${t(what)}</td><td>${t(who)}</td></tr>`;
  page.innerHTML = `<div class="page narrow">
    <div class="page-head"><div><h1>${t('My data & privacy')}</h1><p>${t('What this platform records about you, who can see it, and how to get a copy.')}</p></div></div>
    <div class="card stack"><div class="row between"><h2 style="margin:0">${t('Current mode')}</h2>${wc ? `<span class="pill ok">${t('Works-council mode')}</span>` : `<span class="pill">${t('Standard mode')}</span>`}</div>
      <p class="muted" style="margin:0">${wc ? t('Managers only see whether and when you completed a training – not your scores, failed attempts or practice results. Team statistics are only shown for groups of at least {0} people.', p.minGroup) : t('Managers and trainers with the right permission see your training progress including exam scores, so they can support you.')}</p>
      ${p.agreementNote ? `<p class="small" style="margin:0"><b>${t('Agreement')}:</b> ${esc(p.agreementNote)}</p>` : ''}
      ${p.retentionMonths ? `<p class="small" style="margin:0">${t('Individual exam answers and the activity log are deleted automatically after {0} months. Pass dates are kept as training records.', p.retentionMonths)}</p>` : ''}</div>
    <div class="card section"><h2>${t('What is recorded')}</h2><div class="tbl-wrap"><table class="tbl"><thead><tr><th>${t('Data')}</th><th>${t('Who can see it')}</th></tr></thead><tbody>
      ${row('Your name, department, role and start date', 'Managers and trainers of your hotel')}
      ${row('Completed courses and exam dates (training record)', 'You, managers and trainers – needed as proof for inspections')}
      ${wc ? row('Exam scores and number of attempts', 'Only you') : row('Exam scores and number of attempts', 'You, managers and trainers')}
      ${row('Wiki pages you confirmed as read', 'You and managers')}
      ${row('Checklists and shift handovers you signed', 'Your department and managers')}
      ${row('Your personal video notes', 'Only you')}
      ${row('Activity log (who changed what and when – never the content)', 'Administrators')}
      ${wc ? row('Practice screen results', 'Only you') : row('Practice screen results', 'You, managers and trainers')}
    </tbody></table></div>
    <p class="muted small">${t('This platform does not track where you are, how long you are online or what you type outside it. It is not used to measure work performance.')}</p>
    <a class="btn" href="${fileUrl('/api/me/export')}">${t('Download all my data (JSON)')}</a></div>
    ${isAdmin() ? `<div class="card stack section"><h2>${t('Settings for administrators')}</h2>
      <label class="toggle" style="justify-content:space-between;width:100%"><span><b>${t('Works-council mode')}</b><br><span class="muted small">${t('Recommended in Austria: hides individual scores and attempts from managers, only shows team averages for larger groups. Often a condition for works-council (Betriebsrat) approval.')}</span></span><input type="checkbox" id="pv-wc" ${wc ? 'checked' : ''}></label>
      <div class="form-grid"><label class="f"><span>${t('Minimum group size for team statistics')}</span><input type="number" id="pv-min" min="1" max="50" value="${p.minGroup}"></label>
      <label class="f"><span>${t('Delete exam answers and activity log after (months, 0 = keep)')}</span><input type="number" id="pv-ret" min="0" max="120" value="${p.retentionMonths}"></label></div>
      <label class="f"><span>${t('Note shown to staff (e.g. works agreement of 01.03.2026)')}</span><input type="text" id="pv-note" value="${esc(p.agreementNote || '')}"></label>
      <p class="muted small" style="margin:0">${t('Templates for a data processing agreement (AVV) and a works agreement (Betriebsvereinbarung) are in the docs folder of the project. Have them checked by a lawyer.')}</p>
      ${p.changedAt ? `<p class="muted small" style="margin:0">${t('Last changed by {0} on {1}', esc(p.changedBy || ''), fmtDate(p.changedAt))}</p>` : ''}
      <button class="btn primary" id="pv-save" style="align-self:flex-start">${t('Save')}</button></div>` : ''}
  </div>`;
  $('#pv-save') && ($('#pv-save').onclick = act(async () => {
    await PUT('/api/privacy', { worksCouncil: $('#pv-wc').checked, minGroup: $('#pv-min').value, retentionMonths: $('#pv-ret').value, agreementNote: $('#pv-note').value });
    toast(t('Saved')); ROUTES.privacy(page);
  }));
});
