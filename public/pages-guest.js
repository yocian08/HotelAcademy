/* Guest Experience Intelligence: record guest feedback, see the patterns, turn them into training or management actions. */

const GX_SOURCES = [['manual', 'Entered by staff'], ['complaint', 'Guest complaint'], ['compliment', 'Compliment'], ['survey', 'Satisfaction survey'], ['post_stay', 'Post-stay feedback'],
  ['review', 'Online review'], ['questionnaire', 'Internal questionnaire'], ['service_recovery', 'Service recovery']];
const GX_TYPES = [['complaint', 'Complaint'], ['compliment', 'Compliment'], ['comment', 'Comment / suggestion']];
const GX_SENT = [['negative', 'Negative'], ['neutral', 'Neutral'], ['positive', 'Positive']];
const GX_SEV = [['low', 'Low'], ['medium', 'Medium'], ['high', 'High'], ['critical', 'Critical']];
const GX_STATUS = [['open', 'Open'], ['in_progress', 'In progress'], ['resolved', 'Resolved'], ['closed', 'Closed']];
const GX_ASTATUS = [['planned', 'Planned'], ['in_progress', 'In progress'], ['done', 'Done']];
const gxL = (list, v) => t((list.find(x => x[0] === v) || [v, v || ''])[1]);
const gxOpts = (list, cur) => opts(list.map(([v, l]) => [v, t(l)]), cur);
const gxTheme = (m, k) => (m.themes.find(x => x.key === k) || {}).label || k;
const gxDot = s => `<span class="gx-dot ${esc(s)}" title="${esc(gxL(GX_SENT, s))}" aria-label="${esc(gxL(GX_SENT, s))}"></span>`;
const gxStatus = s => `<span class="pill ${s === 'open' ? 'bad' : s === 'in_progress' ? 'warn' : 'ok'}">${esc(gxL(GX_STATUS, s))}</span>`;
const gxStars = n => n ? `<span class="gx-stars" aria-label="${n}/5">${'★'.repeat(n)}<span>${'★'.repeat(5 - n)}</span></span>` : '';
const gxDay = n => { const d = new Date(Date.now() - n * 864e5); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };

function gxRow(f, m) {
  const head = f.title || (f.description.length > 110 ? f.description.slice(0, 110) + '…' : f.description);
  const meta = [fmtDate(f.date), gxL(GX_SOURCES, f.source) + (f.platform ? ' · ' + f.platform : ''), f.department].filter(Boolean);
  return `<button type="button" class="gx-row" data-fb="${esc(f.id)}">${gxDot(f.sentiment)}
    <span class="gx-txt"><b>${esc(head)}</b><span class="muted small">${meta.map(esc).join(' · ')} ${gxStars(f.rating)}</span>
      ${(f.themes || []).length ? `<span class="gx-tags">${f.themes.map(k => `<span class="pill">${esc(gxTheme(m, k))}</span>`).join('')}</span>` : ''}</span>
    <span class="gx-side">${f.type === 'compliment' ? `<span class="pill ok">${t('Compliment')}</span>` : gxStatus(f.status)}${f.assignedName ? `<span class="muted small">${esc(f.assignedName)}</span>` : ''}</span></button>`;
}
const gxBind = (root, list, m, after) => $$('[data-fb]', root).forEach(b => b.onclick = () => gxOpen(m, list.find(f => f.id === b.dataset.fb), after));

/** one record: edit for managers, read-only for everyone else */
function gxOpen(m, f, after) {
  if (f.mayEdit) return gxEdit(m, f, after);
  modal(t('Guest feedback'), `<div class="stack">
    <div class="row" style="gap:8px">${gxDot(f.sentiment)}<b>${esc(gxL(GX_TYPES, f.type))}</b> ${gxStars(f.rating)} ${f.type === 'compliment' ? '' : gxStatus(f.status)}</div>
    ${f.title ? `<h3 style="margin:0">${esc(f.title)}</h3>` : ''}<p style="margin:0;white-space:pre-wrap">${esc(f.description)}</p>
    <p class="muted small" style="margin:0">${[fmtDate(f.date), gxL(GX_SOURCES, f.source), f.platform, f.department, f.createdByName && t('recorded by {0}', f.createdByName)].filter(Boolean).map(esc).join(' · ')}</p>
    ${(f.themes || []).length ? `<div class="gx-tags">${f.themes.map(k => `<span class="pill">${esc(gxTheme(m, k))}</span>`).join('')}</div>` : ''}
    ${f.resolution ? `<div class="card" style="padding:10px 12px"><b class="small">${t('Resolution')}</b><p style="margin:4px 0 0">${esc(f.resolution)}</p></div>` : ''}
  </div>`);
}

/** record or edit feedback */
function gxEdit(m, f, after) {
  const x = f || { type: 'complaint', date: gxDay(0), source: 'manual', rating: 0, title: '', description: '', themes: [], department: '', severity: 'medium', sentiment: '', reservationRef: '', platform: '', hotelId: m.home, status: 'open', assignedTo: '', cause: '', sopId: '', courseId: '', resolution: '' };
  const mgr = m.may.manage;
  let themes = [...(x.themes || [])], touched = !!f, sentTouched = !!f, allThemes = false;
  modal(f ? t('Edit guest feedback') : t('Record guest feedback'), `<div class="stack">
    <div class="seg gx-type" id="gf-type">${GX_TYPES.map(([v, l]) => `<button type="button" data-t="${v}" class="${x.type === v ? 'on' : ''}">${t(l)}</button>`).join('')}</div>
    <label class="f"><span>${t('What happened?')}</span><textarea id="gf-d" rows="4" placeholder="${esc(t('Describe the situation in the guest\'s words – what, where, when. Please no names of colleagues.'))}">${esc(x.description)}</textarea></label>
    <label class="f"><span>${t('Short title (optional)')}</span><input type="text" id="gf-ti" value="${esc(x.title)}" placeholder="${esc(t('e.g. Long wait at check-in'))}"></label>
    <div><span class="small" style="font-weight:600">${t('Topic')}</span> <span class="muted small" id="gf-hint">${t('Suggested from the text – tap to change.')}</span>
      <div class="chips gx-chips" id="gf-th" style="margin-top:6px"></div></div>
    <div class="form-grid">
      <label class="f"><span>${t('Date')}</span><input type="date" id="gf-dt" value="${esc(x.date)}" max="${gxDay(0)}"></label>
      <label class="f"><span>${t('Rating')}</span><select id="gf-r">${opts([['0', '–'], ...[1, 2, 3, 4, 5].map(n => [String(n), '★'.repeat(n)])], String(x.rating || 0))}</select></label>
      <label class="f"><span>${t('Source')}</span><select id="gf-s">${gxOpts(GX_SOURCES, x.source)}</select></label>
      <label class="f"><span>${t('Platform (reviews)')}</span><input type="text" id="gf-p" value="${esc(x.platform || '')}" list="gf-pl" placeholder="Booking.com, Google …"><datalist id="gf-pl">${['Booking.com', 'Google', 'TripAdvisor', 'HolidayCheck', 'Expedia', 'TrustYou'].map(v => `<option value="${v}">`).join('')}</datalist></label>
      <label class="f"><span>${t('Department')}</span><select id="gf-dep">${opts(m.departments.map(d => [d, d]), x.department, t('– automatic –'))}</select></label>
      <label class="f"><span>${t('Severity')}</span><select id="gf-sev">${gxOpts(GX_SEV, x.severity)}</select></label>
      <label class="f"><span>${t('Guest mood')}</span><select id="gf-se">${opts(GX_SENT.map(([v, l]) => [v, t(l)]), x.sentiment, t('– automatic –'))}</select></label>
      ${m.hotels.length > 1 ? `<label class="f"><span>${t('Hotel')}</span><select id="gf-h">${opts(m.hotels.map(h => [h.id, h.name]), x.hotelId)}</select></label>` : ''}
      <label class="f"><span>${t('Reservation number (optional)')}</span><input type="text" id="gf-res" value="${esc(mgr ? x.reservationRef : '')}" placeholder="${esc(f && !mgr ? x.reservationRef : '')}" autocomplete="off"><small>${t('Only managers see it in full.')}</small></label>
    </div>
    ${mgr ? `<div class="gx-mgr stack"><h3 style="margin:4px 0 0">${t('Follow-up')}</h3>
      <div class="form-grid">
        <label class="f"><span>${t('Status')}</span><select id="gf-st">${gxOpts(GX_STATUS, x.status)}</select></label>
        <label class="f"><span>${t('Responsible')}</span><select id="gf-a">${opts(m.managers.map(u => [u.id, u.name + (u.department ? ' – ' + u.department : '')]), x.assignedTo, t('– nobody yet –'))}</select></label>
        <label class="f"><span>${t('Root cause')}</span><select id="gf-c">${opts(m.causes.map(c => [c.key, c.label]), x.cause, x.suggestedCause ? t('– not sure (suggested: {0}) –', (m.causes.find(c => c.key === x.suggestedCause) || {}).label || '') : t('– not sure –'))}</select>
          <small>${t('Training only helps when the cause is training. Staffing, equipment or processes are management topics.')}</small></label>
        <label class="f"><span>${t('Related SOP')}</span><select id="gf-sop">${opts(m.sops.map(p => [p.id, p.title]), x.sopId, '–')}</select></label>
        <label class="f"><span>${t('Related training')}</span><select id="gf-co">${opts(m.courses.map(c => [c.id, c.title]), x.courseId, '–')}</select></label>
      </div>
      <label class="f"><span>${t('Resolution / service recovery')}</span><textarea id="gf-rs" rows="2" placeholder="${esc(t('e.g. apologised, room changed, free breakfast'))}">${esc(x.resolution || '')}</textarea></label></div>` : ''}
  </div>`, { wide: true, actions: [
    ...(f && mgr ? [{ label: t('Delete'), onClick: async () => { if (!await confirmBox(t('Delete this feedback?'), f.title || f.description.slice(0, 80))) return false; await DEL('/api/feedback/' + f.id); toast(t('Deleted')); after && after(); } }] : []),
    { label: 'Cancel' },
    { label: 'Save', primary: true, onClick: async b => {
      const body = { type: $('#gf-type .on', b).dataset.t, description: $('#gf-d', b).value, title: $('#gf-ti', b).value, themes, date: $('#gf-dt', b).value,
        rating: Number($('#gf-r', b).value), source: $('#gf-s', b).value, platform: $('#gf-p', b).value, department: $('#gf-dep', b).value,
        severity: $('#gf-sev', b).value, sentiment: $('#gf-se', b).value, hotelId: $('#gf-h', b) ? $('#gf-h', b).value : x.hotelId };
      const res = $('#gf-res', b).value.trim();
      if (mgr || res) body.reservationRef = res;
      if (mgr) Object.assign(body, { status: $('#gf-st', b).value, assignedTo: $('#gf-a', b).value, cause: $('#gf-c', b).value, sopId: $('#gf-sop', b).value, courseId: $('#gf-co', b).value, resolution: $('#gf-rs', b).value });
      if (f) await PUT('/api/feedback/' + f.id, body); else await POST('/api/feedback', body);
      toast(f ? t('Saved') : t('Thank you – feedback recorded')); after && after();
    } }] });
  const b = modal.last || document;
  const drawThemes = () => {
    // the chosen topics first; the full list only on request (17 chips are a lot on a phone)
    const shown = allThemes ? m.themes : m.themes.filter(th => themes.includes(th.key));
    $('#gf-th', b).innerHTML = shown.map(th => `<button type="button" class="chip ${themes.includes(th.key) ? 'on' : ''}" data-k="${th.key}">${esc(th.label)}</button>`).join('')
      + (allThemes ? '' : `<button type="button" class="chip gx-more" id="gf-more">${themes.length ? t('Other topics…') : t('Choose a topic…')}</button>`);
    $('#gf-more', b) && ($('#gf-more', b).onclick = () => { allThemes = true; drawThemes(); });
    $$('#gf-th [data-k]', b).forEach(c => c.onclick = () => { touched = true; const k = c.dataset.k; themes = themes.includes(k) ? themes.filter(z => z !== k) : [...themes, k].slice(-3); drawThemes(); });
  };
  drawThemes();
  let timer;
  const suggest = () => { clearTimeout(timer); timer = setTimeout(async () => {
    const r = await POST('/api/guest/suggest', { title: $('#gf-ti', b).value, description: $('#gf-d', b).value, type: $('#gf-type .on', b).dataset.t, rating: $('#gf-r', b).value }).catch(() => null);
    if (!r) return;
    if (!touched) { themes = r.themes; drawThemes(); }
    if (!sentTouched) $('#gf-se', b).value = r.sentiment;
  }, 450); };
  $('#gf-d', b).oninput = suggest; $('#gf-ti', b).oninput = suggest; $('#gf-r', b).onchange = suggest;
  $('#gf-se', b).onchange = () => { sentTouched = true; };
  $$('#gf-type [data-t]', b).forEach(btn => btn.onclick = () => { $$('#gf-type [data-t]', b).forEach(z => z.classList.toggle('on', z === btn)); if (btn.dataset.t === 'compliment' && !f) $('#gf-sev', b).value = 'low'; suggest(); });
}

/** the records behind a number or an insight */
async function gxEvidence(m, title, ids, after) {
  if (!ids || !ids.length) return;
  const r = await GET('/api/feedback?ids=' + encodeURIComponent(ids.join(',')));
  modal(title, `<p class="muted small" style="margin-top:0">${t('{0} feedback records behind this result', r.total)}</p><div class="card ct-card gx-list" id="gx-ev">${r.items.map(f => gxRow(f, m)).join('')}</div>`, { wide: true });
  const back = modal.last;
  gxBind(back, r.items, m, after);
  // opening a record replaces the list, so the page underneath can refresh after saving
  $$('[data-fb]', back).forEach(b => b.addEventListener('click', () => back.remove()));
}

/* ---------- feedback list ---------- */
route('feedback', async page => {
  const m = await GET('/api/guest/meta');
  const st = JSON.parse(sessionStorage.getItem('hh-gx-f') || '{}');
  let days = st.days ?? 90, status = st.status ?? (m.may.view ? 'active' : ''), sentiment = st.sentiment || '', theme = st.theme || '', q = '';
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>${t('Guest feedback')}</h1><p>${m.may.view ? t('Complaints, compliments and reviews in one place – with follow-up and patterns.') : t('Heard something from a guest – good or bad? Record it here. It helps the whole team get better.')}</p></div>
      <div class="row">${m.may.view ? `<a class="btn" href="#/guest-insights">${t('Guest experience')}</a>` : ''}${m.may.manage ? `<button class="btn" id="gx-imp">${t('Import')}</button>` : ''}<button class="btn primary" id="gx-add">+ ${t('Record feedback')}</button></div></div>
    <div class="gx-filter">
      <div class="seg" id="gx-days">${[[30, '30 days'], [90, '90 days'], [365, '12 months'], [0, 'All']].map(([v, l]) => `<button type="button" data-d="${v}" class="${days === v ? 'on' : ''}">${t(l)}</button>`).join('')}</div>
      ${m.may.view ? `<div class="row gx-sel"><select id="gx-st"><option value="">${t('All')}</option>${opts([['active', t('Open & in progress')], ...GX_STATUS.map(([v, l]) => [v, t(l)])], status)}</select>
        <select id="gx-se"><option value="">${t('Every mood')}</option>${gxOpts(GX_SENT, sentiment)}</select>
        <select id="gx-th"><option value="">${t('All topics')}</option>${opts(m.themes.map(th => [th.key, th.label]), theme)}</select></div>
      <input type="search" id="gx-q" placeholder="${esc(t('Search text or platform…'))}">` : ''}
    </div>
    <div id="gx-list"></div></div>`;
  const draw = async () => {
    sessionStorage.setItem('hh-gx-f', JSON.stringify({ days, status, sentiment, theme }));
    const p = new URLSearchParams();
    if (days) p.set('from', gxDay(days - 1));
    if (status) p.set('status', status); if (sentiment) p.set('sentiment', sentiment); if (theme) p.set('theme', theme); if (q) p.set('q', q);
    const r = await GET('/api/feedback?' + p);
    $('#gx-list', page).innerHTML = r.items.length ? `<p class="muted small">${t('{0} entries', r.total)}</p><div class="card ct-card gx-list">${r.items.map(f => gxRow(f, m)).join('')}</div>`
      : emptyState(t('No feedback here yet'), m.may.view ? t('Record what guests tell you at the desk, or import survey and review exports.') : t('What you record appears here.'));
    gxBind(page, r.items, m, () => router());
  };
  $$('#gx-days [data-d]', page).forEach(b => b.onclick = () => { days = Number(b.dataset.d); $$('#gx-days [data-d]', page).forEach(z => z.classList.toggle('on', z === b)); draw(); });
  if (m.may.view) {
    $('#gx-st', page).onchange = e => { status = e.target.value; draw(); };
    $('#gx-se', page).onchange = e => { sentiment = e.target.value; draw(); };
    $('#gx-th', page).onchange = e => { theme = e.target.value; draw(); };
    let tm; $('#gx-q', page).oninput = e => { clearTimeout(tm); tm = setTimeout(() => { q = e.target.value.trim(); draw(); }, 250); };
  }
  $('#gx-add', page).onclick = () => gxEdit(m, null, () => router());
  $('#gx-imp', page) && ($('#gx-imp', page).onclick = () => gxImport(m));
  await draw();
});

function gxImport(m) {
  modal(t('Import guest feedback'), `<div class="stack">
    <p class="muted" style="margin:0">${t('Choose the CSV file exactly as you downloaded it (Booking.com, Google, a survey tool or your own list). The columns are recognised automatically – you see them before importing. Rows with the same platform and ID are updated, not added twice.')}</p>
    <label class="btn" style="align-self:flex-start;cursor:pointer"><input type="file" accept=".csv,text/csv,.txt,.tsv" id="gi-f" hidden>${t('Choose CSV file')}</label>
    <div id="gi-cols" class="small"></div>
    <textarea id="gi-t" rows="7" placeholder="Datum;Bewertung;Plattform;ID;Kommentar&#10;2026-11-02;2;Booking.com;r-881;Check-in hat 30 Minuten gedauert"></textarea>
    ${m.hotels.length > 1 ? `<label class="f"><span>${t('Hotel')}</span><select id="gi-h">${opts(m.hotels.map(h => [h.id, h.name]), m.home)}</select></label>` : ''}
    <p class="muted small" style="margin:0">${t('Only import data you are allowed to use (your own surveys, review exports from your accounts).')}</p>
  </div>`, { actions: [{ label: 'Cancel' }, { label: t('Import'), primary: true, onClick: async b => {
    const r = await POST('/api/feedback/import', { csv: $('#gi-t', b).value, fileName, hotelId: $('#gi-h', b) ? $('#gi-h', b).value : m.home });
    toast(t('{0} added, {1} updated, {2} skipped', r.added, r.updated, r.skipped)); router();
  } }] });
  const b = modal.last || document;
  let fileName = '', timer = 0;
  // shows what each column of the file will be used for, so nothing has to be renamed by hand
  const preview = async () => {
    const box = $('#gi-cols', b), csv = $('#gi-t', b).value;
    if (!csv.trim()) { box.innerHTML = ''; return; }
    try {
      const r = await POST('/api/feedback/import', { csv, fileName, preview: true });
      const used = r.columns.filter(c => c.field), unused = r.columns.filter(c => !c.field);
      box.innerHTML = `<div class="card gi-map" style="padding:10px 14px"><b>${t('{0} reviews found', r.rows)}${r.platform ? ' · ' + esc(r.platform) : ''}</b>
        <ul style="margin:6px 0;padding-left:18px">${used.map(c => `<li>${esc(c.name)} → <b>${esc(t(c.field))}</b></li>`).join('')}</ul>
        ${unused.length ? `<p class="muted">${t('Not used')}: ${unused.map(c => esc(c.name)).join(', ')}</p>` : ''}</div>`;
    } catch (e) { box.innerHTML = `<p style="color:var(--bad, #c0392b);margin:0">${esc(e.message)}</p>`; }
  };
  $('#gi-t', b).oninput = () => { clearTimeout(timer); timer = setTimeout(preview, 400); };
  $('#gi-f', b).onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    if (/\.xlsx?$/i.test(f.name)) return toast(t('This is an Excel file. In Excel choose “Save as” → “CSV UTF-8”, then choose that file.'), true);
    fileName = f.name;
    const buf = await f.arrayBuffer(), u8 = new Uint8Array(buf.slice(0, 2));
    // Excel's "Unicode text" is UTF-16; most exports are UTF-8; older Windows exports are Windows-1252
    let txt = u8[0] === 0xFF && u8[1] === 0xFE ? new TextDecoder('utf-16le').decode(buf) : u8[0] === 0xFE && u8[1] === 0xFF ? new TextDecoder('utf-16be').decode(buf) : new TextDecoder('utf-8').decode(buf);
    if (txt.includes('\uFFFD')) txt = new TextDecoder('windows-1252').decode(buf);
    $('#gi-t', b).value = txt; preview();
  };
}

/* ---------- Guest Experience Intelligence ---------- */
route('guest-insights', async page => {
  let days = Number(sessionStorage.getItem('hh-gx-days')) || 90;
  const [m, ins, acts] = await Promise.all([GET('/api/guest/meta'), GET('/api/guest/insights?days=' + days), GET('/api/guest/actions')]);
  const reload = () => router();
  const delta = (a, b, unit = '') => a == null || b == null ? '' : `<span class="gx-delta ${a > b ? 'up' : a < b ? 'down' : ''}">${a > b ? '▲' : a < b ? '▼' : '='} ${Math.abs(Math.round((a - b) * 10) / 10)}${unit}</span>`;
  const k = ins.kpi;
  const issues = ins.issues;
  const bar = (list, cls) => {
    const max = Math.max(1, ...list.map(x => x.count));
    return list.length ? `<div class="gx-bars">${list.slice(0, 8).map(x => `<button type="button" class="gx-bar" data-ev="${esc(x.key)}" data-set="${cls}" title="${esc(t('Show the {0} records', x.count))}">
      <span class="gx-bar-l">${esc(x.label)}</span><span class="gx-bar-t"><span class="gx-bar-f ${cls}" style="width:${Math.max(4, x.count / max * 100)}%"></span></span><span class="gx-bar-v">${x.count}</span></button>`).join('')}</div>`
      : `<p class="muted small">${t('Nothing in this period.')}</p>`;
  };
  const rec = i => {
    const r = i.recommendation;
    const owner = r.owner ? esc(r.owner.name) + ` <span class="muted">(${esc(r.ownerRole)})</span>` : esc(r.ownerRole);
    if (i.kind === 'training') return `<dl class="gx-rec">
      ${r.department ? `<dt>${t('Department')}</dt><dd>${esc(r.department)}</dd>` : ''}
      <dt>${t('Relevant SOP')}</dt><dd>${r.sop ? `<a href="#/wiki/${esc(r.sop.id)}">${esc(r.sop.title)}</a>` : `<span class="muted">${t('No matching SOP found – suggested new SOP: “{0}”', esc(r.sopName))}</span>`}${gxAlt(r.sopAlternatives, 'wiki')}</dd>
      <dt>${t('Recommended training')}</dt><dd>${esc(r.training)}<br>${r.course ? `${t('Course')}: <a href="#/learning/${esc(r.course.id)}">${esc(r.course.title)}</a>` : `<span class="muted">${t('No matching course yet – a lesson can be requested')}</span>`}${gxAlt(r.courseAlternatives, 'learning')}</dd>
      <dt>${t('Assessment')}</dt><dd>${esc(r.assessment)}${r.practice ? ` · <a href="#/practice">${t('Practice screen')}</a>` : ''}</dd>
      <dt>${t('Suggested action')}</dt><dd>${esc(r.action)}</dd>
      <dt>${t('Responsible')}</dt><dd>${owner}</dd></dl>`;
    return `<p class="gx-op">${t('Probably not a training issue: most of these records point to {0}. Training the team would not fix it.', `<b>${esc(i.causeLabel)}</b>`)}</p>
      <dl class="gx-rec"><dt>${t('Suggested action')}</dt><dd>${esc(r.action)}</dd><dt>${t('Responsible')}</dt><dd>${owner}</dd></dl>`;
  };
  const issueCard = i => `<div class="card gx-issue ${i.kind}">
    <div class="card-head"><div><span class="pill ${i.kind === 'training' ? 'accent' : 'warn'}">${i.kind === 'training' ? t('Training gap') : t('For management')}</span>
      <h3 style="margin:6px 0 0">${esc(i.label)}</h3></div>
      <button type="button" class="gx-count" data-issue="${esc(i.key)}" title="${esc(t('Show the records'))}"><b>${i.count}</b><span>${t('complaints')}</span>${delta(i.count, i.prev)}</button></div>
    <div class="gx-causes">${i.causes.map(c => `<span class="pill ${c.key === 'training' ? 'accent' : ''}">${esc(c.label)} · ${c.count}</span>`).join('')}
      <span class="muted small">${i.confirmed < i.count ? t('cause confirmed on {0} of {1}, rest suggested from the text', i.confirmed, i.count) : t('cause confirmed on all records')}</span></div>
    ${rec(i)}
    ${gxIssueFoot(i, m)}</div>`;
  const maxM = 100;
  const trend = ins.months.slice(-12);
  const lastWith = [...trend].reverse().find(x => x.satisfaction != null);
  page.innerHTML = `<div class="page gx">
    <div class="page-head"><div><h1>${t('Guest experience')}</h1><p>${t('What guests tell us – where training helps, where management needs to act, and whether it worked.')}</p></div>
      <div class="row"><a class="btn" href="#/feedback">${t('All feedback')}</a><button class="btn primary" id="gx-add">+ ${t('Record feedback')}</button></div></div>
    <div class="seg" id="gx-days" style="margin-bottom:14px">${[[30, '30 days'], [90, '90 days'], [180, '6 months'], [365, '12 months']].map(([v, l]) => `<button type="button" data-d="${v}" class="${days === v ? 'on' : ''}">${t(l)}</button>`).join('')}</div>
    <div class="grid c4">
      <div class="card kpi"><div class="l">${t('Feedback')}</div><div class="v">${k.total} ${delta(k.total, k.prevTotal)}</div><div class="muted small">${t('{0} positive · {1} negative', k.positive, k.negative)}</div></div>
      <div class="card kpi"><div class="l">${t('Satisfaction')}</div><div class="v">${k.satisfaction == null ? '–' : k.satisfaction + '%'} ${delta(k.satisfaction, k.prevSatisfaction, ' pts')}</div><div class="muted small">${t('share of positive feedback')}</div></div>
      <div class="card kpi"><div class="l">${t('Average rating')}</div><div class="v">${k.rating == null ? '–' : k.rating + ' ★'} ${delta(k.rating, k.prevRating)}</div><div class="muted small">${t('out of 5')}</div></div>
      <button type="button" class="card kpi gx-kpi-btn" id="gx-open"><div class="l">${t('Open complaints')}</div><div class="v">${k.open}</div><div class="muted small">${t('{0} high/critical · {1} without responsible', k.critical, k.unassigned)}</div></button>
    </div>
    ${!k.total ? `<div class="section">${emptyState(t('No feedback in this period'), t('Record what guests tell you, or import survey and review exports – the patterns appear here.'))}</div>` : ''}
    ${ins.emerging.length ? `<div class="card gx-emerging section"><b>${t('Emerging')}</b> ${ins.emerging.map(e => `<button type="button" class="pill bad" data-em="${esc(e.key)}">${esc(e.label)}: ${e.prev} → ${e.count}</button>`).join(' ')}
      <span class="muted small">${t('compared with the {0} days before', days)}</span></div>` : ''}
    <div class="section"><h2>${t('Recurring issues')}</h2>
      <p class="muted small" style="margin-top:0">${t('Topics with 3 or more complaints. A topic is only called a training gap when most records point to training – never to individual people.')}</p>
      ${issues.length ? `<div class="grid c2">${issues.map(issueCard).join('')}</div>` : `<p class="muted">${t('No topic came up 3 times or more in this period.')}</p>`}</div>
    <div class="grid c2 section">
      <div class="card"><div class="card-head"><h3>${t('Most common complaints')}</h3></div>${bar(ins.complaints, 'neg')}</div>
      <div class="card"><div class="card-head"><h3>${t('Most common compliments')}</h3></div>${bar(ins.compliments, 'pos')}</div>
    </div>
    <div class="grid c2 section">
      <div class="card"><div class="card-head"><h3>${t('Satisfaction by month')}</h3>${lastWith ? `<span class="muted small">${t('latest: {0}%', lastWith.satisfaction)}</span>` : ''}</div>
        <div class="gx-trend" role="img" aria-label="${esc(t('Share of positive feedback per month'))}">${trend.map(x => `<div class="gx-col" title="${esc(`${x.month}: ${x.satisfaction == null ? t('no feedback') : x.satisfaction + '% ' + t('positive')} (${x.total})`)}">
          <div class="gx-col-t">${x.satisfaction == null ? '<span class="gx-col-none"></span>' : `<span class="gx-col-f" style="height:${Math.max(3, x.satisfaction / maxM * 100)}%"></span>`}</div>
          <span class="gx-col-l">${new Date(x.month + '-15').toLocaleDateString(LOCALE(), { month: 'short' })}</span></div>`).join('')}</div>
        <details class="small" style="margin-top:8px"><summary class="muted">${t('Show as table')}</summary><table class="tbl small"><thead><tr><th>${t('Month')}</th><th>${t('Feedback')}</th><th>${t('Positive')}</th><th>${t('Negative')}</th><th>${t('Satisfaction')}</th><th>★</th></tr></thead>
          <tbody>${trend.map(x => `<tr><td>${x.month}</td><td>${x.total}</td><td>${x.positive}</td><td>${x.negative}</td><td>${x.satisfaction == null ? '–' : x.satisfaction + '%'}</td><td>${x.rating ?? '–'}</td></tr>`).join('')}</tbody></table></details></div>
      <div class="card"><div class="card-head"><h3>${t('Departments with complaints')}</h3></div>
        ${ins.departments.length ? ins.departments.map((d, n) => `<button type="button" class="gx-dep" data-dep="${n}"><span><b>${esc(d.name)}</b>${d.repeated ? ` <span class="pill warn">${t('repeated')}</span>` : ''}<br><span class="muted small">${d.themes.map(x => esc(x.label) + ' · ' + x.count).join(', ')}</span></span><b>${d.count}</b></button>`).join('') : `<p class="muted small">${t('Nothing in this period.')}</p>`}</div>
    </div>
    <div class="section" id="gx-actions"><div class="row between"><h2>${t('Improvement actions')}</h2><div class="row" style="gap:6px"><a class="btn ghost sm" href="#/guest-actions">${t('Action centre')}</a>${m.may.manage ? `<button class="btn sm" id="ga-new">+ ${t('New action')}</button>` : ''}</div></div>
      ${acts.length ? `<div class="stack">${acts.map(a => gxActionCard(a, m)).join('')}</div>` : `<p class="muted">${t('No actions yet. Create one from a recurring issue above.')}</p>`}</div>
  </div>`;

  $$('#gx-days [data-d]', page).forEach(b => b.onclick = () => { sessionStorage.setItem('hh-gx-days', b.dataset.d); router(); });
  $('#gx-add', page).onclick = () => gxEdit(m, null, reload);
  $('#gx-open', page).onclick = () => gxEvidence(m, t('Open complaints'), k.openIds, reload);
  const byKey = (list, key) => list.find(x => x.key === key);
  $$('[data-ev]', page).forEach(b => b.onclick = () => { const x = byKey(b.dataset.set === 'neg' ? ins.complaints : ins.compliments, b.dataset.ev); gxEvidence(m, x.label, x.ids, reload); });
  gxIssueBind(page, issues, m);
  $$('[data-em]', page).forEach(b => b.onclick = () => { const x = byKey(ins.emerging, b.dataset.em); gxEvidence(m, x.label, x.ids, reload); });
  $$('[data-dep]', page).forEach(b => b.onclick = () => { const x = ins.departments[b.dataset.dep]; gxEvidence(m, x.name, x.ids, reload); });
  $('#ga-new', page) && ($('#ga-new', page).onclick = () => gxAction(m, null, { kind: 'training', hotelId: m.home }));
  gxActionBind(page, acts, m);
});

const gxAlt = (list, kind) => list && list.length ? `<br><span class="muted small">${t('Also:')} ${list.map(x => `<a href="#/${kind}/${esc(x.id)}">${esc(x.title)}</a>`).join(', ')}</span>` : '';

/* ---------- suggestions: accept, reject, reconsider ---------- */
function gxIssueFoot(i, m) {
  const ev = `<button class="btn sm" data-issue="${esc(i.key)}">${t('Evidence ({0})', i.ids.length)}</button>`;
  const d = i.decision;
  if (i.state === 'action') return `<div class="row gx-foot">${ev}<button type="button" class="pill ok gx-pillbtn" data-ao="${esc(i.actionId)}">${t('Action planned')} ›</button></div>`;
  if (i.state === 'done') return `<div class="row gx-foot">${ev}<button type="button" class="pill ok gx-pillbtn" data-ao="${esc(i.actionId)}">${t('Action done')} ›</button><span class="muted small">${t('Suggested again if 3 new complaints come in.')}</span></div>`;
  if (i.state === 'rejected') return `<p class="muted small gx-decided">${t('Rejected by {0} on {1}: {2}', esc(d.byName), fmtDate(d.at), esc(d.reason))}</p>
    <div class="row gx-foot">${ev}${m.may.manage ? `<button class="btn ghost sm" data-reopen="${esc(i.key)}">${t('Reconsider')}</button>` : ''}</div>`;
  return `<div class="row gx-foot">${ev}${m.may.manage ? `<button class="btn primary sm" data-act="${esc(i.key)}">${t('Accept – create action')}</button><button class="btn ghost sm" data-rej="${esc(i.key)}">${t('Reject')}</button>` : ''}</div>`;
}
function gxIssueBind(root, issues, m) {
  const byKey = k => issues.find(x => x.key === k);
  $$('[data-issue]', root).forEach(b => b.onclick = () => { const x = byKey(b.dataset.issue); gxEvidence(m, x.label, x.ids, () => router()); });
  $$('[data-act]', root).forEach(b => b.onclick = () => {
    const i = byKey(b.dataset.act), r = i.recommendation;
    gxAction(m, null, { title: r.action, themeKey: i.key, kind: i.kind, cause: i.cause, department: r.department, feedbackIds: i.ids, sopId: r.sop?.id || '', courseId: r.course?.id || '',
      assessment: i.kind === 'training' ? r.assessment : '', ownerId: r.owner?.id || '', hotelId: m.home, fromSuggestion: true });
  });
  $$('[data-rej]', root).forEach(b => b.onclick = () => {
    const i = byKey(b.dataset.rej);
    modal(t('Reject suggestion'), `<div class="stack"><p class="muted" style="margin:0">${esc(i.label)} · ${t('{0} complaints', i.count)}</p>
      <label class="f"><span>${t('Why? (kept in the history)')}</span><textarea id="rj-r" rows="3" placeholder="${esc(t('e.g. renovation already planned, a one-off event, not something we can change'))}"></textarea></label>
      <p class="muted small" style="margin:0">${t('It comes back when 3 more complaints come in, or after 90 days.')}</p></div>`,
      { actions: [{ label: 'Cancel' }, { label: t('Reject'), primary: true, onClick: async bk => {
        await POST('/api/guest/decisions', { themeKey: i.key, decision: 'rejected', reason: $('#rj-r', bk).value, hotelId: m.home }); toast(t('Saved')); router();
      } }] });
  });
  $$('[data-reopen]', root).forEach(b => b.onclick = act(async () => { await POST('/api/guest/decisions', { themeKey: b.dataset.reopen, decision: 'reopened', hotelId: m.home }); router(); }));
  $$('[data-ao]', root).forEach(b => b.onclick = act(async () => { const acts = await GET('/api/guest/actions'); const a = acts.find(x => x.id === b.dataset.ao); if (a) gxActionView(m, a); }));
}

/* ---------- does it work? ---------- */
const GX_VERDICT = { waiting_training: ['', 'Waiting until the training is completed'], measuring: ['', 'Still measuring'], too_few: ['', 'Too few records to judge'],
  fewer: ['ok', 'Fewer complaints after the training'], more: ['bad', 'More complaints after the training'], same: ['', 'No change'] };
function gxVerdict(im) {
  const [cls, label] = GX_VERDICT[im.verdict] || ['', im.verdict];
  const extra = im.verdict === 'measuring' ? ` · ${t('{0} of {1} days', im.elapsed, im.windowDays)}` : im.change != null && (im.verdict === 'fewer' || im.verdict === 'more') ? ` · ${im.change > 0 ? '+' : ''}${im.change}%` : '';
  return `<span class="pill ${cls}">${t(label)}${extra}</span>`;
}
function gxImpactShort(a) {
  const im = a.impact;
  if (!im) return '';
  return `<div class="gx-impact"><span>${t('Complaints on this topic')}</span><b>${t('before: {0}', im.before.complaints)}</b>${im.after ? `<b>${t('after: {0}', im.after.complaints)}</b>` : ''}${gxVerdict(im)}</div>`;
}
function gxImpactFull(a) {
  const im = a.impact;
  if (!im) return `<p class="muted small">${t('Choose a topic for this action to measure its effect.')}</p>`;
  const box = (label, p, partial) => `<div class="gx-period"><span class="muted small">${label} · ${fmtDate(p.from)} – ${fmtDate(p.to)}${partial ? ` (${t('so far')})` : ''}</span>
    <b>${p.complaints}</b><span class="small">${t('complaints')}</span><span class="muted small">${t('of {0} feedback', p.total)}${p.rate == null ? '' : ' · ' + t('{0} per 100', p.rate.toLocaleString(LOCALE()))}</span></div>`;
  const tr = im.training, c = tr.course;
  return `<div class="row" style="gap:8px;align-items:center;flex-wrap:wrap">${gxVerdict(im)}
      ${a.mayEdit ? `<label class="small muted">${t('Compare')} <select id="av-win">${opts([30, 60, 90].map(n => [String(n), t('{0} days', n)]), String(im.windowDays))}</select></label>` : `<span class="muted small">${t('{0} days', im.windowDays)}</span>`}</div>
    <div class="gx-periods">${box(t('Before'), im.before)}${im.after ? box(t('After'), im.after, !im.complete) : `<div class="gx-period"><span class="muted small">${t('After')}</span><span class="muted small">${t('starts the day after the training is completed')}</span></div>`}</div>
    <p class="small" style="margin:8px 0 0">${t('Training')}: ${tr.assigned ? t('{0} assigned, {1} submitted, {2} approved', tr.assigned, tr.submitted, tr.approved) : t('none assigned')}${c ? ' · ' + (c.hidden ? t('course results not shown (small group)') : t('course passed by {0} of {1}', c.passed, c.people) + (c.avgBest != null ? ', ' + t('average best score {0}%', c.avgBest) : '')) : ''}</p>
    ${im.others.length ? `<p class="small" style="margin:6px 0 0">${t('Other actions on this topic at the same time:')} ${im.others.map(esc).join(', ')}</p>` : ''}
    <p class="muted small" style="margin:6px 0 0">${t('This shows a change at the same time as the training, not proof that the training caused it. Other changes (season, occupancy, staffing) can play a part.')}</p>`;
}

/* ---------- action cards and the action view ---------- */
function gxActionCard(a, m) {
  const tr = a.impact && a.impact.training;
  const bits = [tr && tr.assigned && t('Training: {0} of {1} approved', tr.approved, tr.assigned), a.tasks.length && t('Team tasks: {0}', a.tasks.length),
    a.requests.length && t('Content requests: {0}', a.requests.length), a.notes.length && t('Notes: {0}', a.notes.length)].filter(Boolean);
  return `<div class="card gx-action ${a.status}">
    <div class="card-head"><div><span class="pill ${a.kind === 'training' ? 'accent' : 'warn'}">${a.kind === 'training' ? t('Training') : t('Management')}</span> <span class="pill ${a.status === 'done' ? 'ok' : a.status === 'in_progress' ? 'warn' : ''}">${esc(gxL(GX_ASTATUS, a.status))}</span>
      <h3 style="margin:6px 0 0">${esc(a.title)}</h3></div><button class="btn sm" data-ao="${esc(a.id)}">${t('Open')}</button></div>
    <p class="muted small" style="margin:0">${[a.themeLabel, a.department, a.ownerName && t('Responsible: {0}', a.ownerName), a.due && t('due {0}', fmtDate(a.due))].filter(Boolean).map(esc).join(' · ')}</p>
    ${gxImpactShort(a)}
    ${bits.length ? `<p class="muted small" style="margin:6px 0 0">${bits.join(' · ')}</p>` : ''}</div>`;
}
function gxActionBind(root, acts, m) {
  $$('[data-ao]', root).forEach(b => b.onclick = () => { const a = acts.find(x => x.id === b.dataset.ao); if (a) gxActionView(m, a); });
}
const GX_HIST = { created: 'Created', status: 'Status', title: 'Title', kind: 'Kind', ownerId: 'Responsible', due: 'Due', sopId: 'SOP', courseId: 'Training', windowDays: 'Comparison period',
  note: 'Note added', task: 'Team task', training: 'Training assigned', request: 'Content requested', request_approved: 'Request approved', request_declined: 'Request declined',
  request_done: 'Content written', resolved_feedback: 'Linked feedback resolved' };
const GX_REQ = [['requested', 'Requested'], ['approved', 'Approved – being written'], ['declined', 'Declined'], ['done', 'Done']];

function gxActionView(m, a) {
  const done = modal(a.title, `<div class="stack gx-view">
    <div><span class="pill ${a.kind === 'training' ? 'accent' : 'warn'}">${a.kind === 'training' ? t('Training') : t('Management')}</span> <span class="pill ${a.status === 'done' ? 'ok' : a.status === 'in_progress' ? 'warn' : ''}">${esc(gxL(GX_ASTATUS, a.status))}</span>
      <p class="muted small" style="margin:6px 0 0">${[a.themeLabel, a.department, a.ownerName && t('Responsible: {0}', a.ownerName), a.due && t('due {0}', fmtDate(a.due))].filter(Boolean).map(esc).join(' · ')}</p>
      ${a.sop || a.course || a.assessment ? `<p class="small" style="margin:6px 0 0">${[a.sop && `${t('SOP')}: <a href="#/wiki/${esc(a.sop.id)}">${esc(a.sop.title)}</a>`, a.course && `${t('Training')}: <a href="#/learning/${esc(a.course.id)}">${esc(a.course.title)}</a>`, a.assessment && a.assessment !== '—' && `${t('Assessment')}: ${esc(a.assessment)}`].filter(Boolean).join('<br>')}</p>` : ''}
      ${a.note ? `<p class="small" style="margin:6px 0 0;white-space:pre-wrap">${esc(a.note)}</p>` : ''}
      ${a.feedbackIds.length ? `<button type="button" class="btn ghost sm" id="av-ev" style="margin-top:6px">${t('Evidence ({0})', a.feedbackIds.length)}</button>` : ''}</div>

    <section><h4>${t('Does it work?')}</h4>${gxImpactFull(a)}</section>

    <section><div class="row between"><h4>${t('Training')}</h4>${a.mayEdit && m.may.daily && a.status !== 'done' ? `<button class="btn sm" id="av-rf">${t('Assign training')}</button>` : ''}</div>
      ${a.refreshers.length ? `<ul class="gx-list2">${a.refreshers.map(r => `<li><a href="#/daily/${esc(r.id)}">${esc(r.name)}</a> <span class="muted small">${fmtDate(r.date)}</span> <span class="pill ${r.approved ? 'ok' : r.submitted ? 'warn' : ''}">${r.approved ? t('approved') : r.submitted ? t('submitted') : t('open')}</span></li>`).join('')}</ul>`
        : `<p class="muted small">${t('No training assigned yet. Assign it to people or a whole department – each person gets a short task list and a trainer approves it.')}</p>`}</section>

    <section><div class="row between"><h4>${t('Team tasks')}</h4>${a.mayEdit && a.status !== 'done' ? `<button class="btn sm" id="av-task">${t('New task for a team')}</button>` : ''}</div>
      ${a.tasks.length ? `<ul class="gx-list2">${a.tasks.map(x => `<li><b>${esc(x.toTeam)}</b>: ${esc(x.text)} <span class="pill ${x.doneAt ? 'ok' : ''}">${x.doneAt ? t('done') : x.kind === 'note' ? t('note on the board') : x.onBoard ? t('open') : t('archived')}</span>${x.doneBy ? ` <span class="muted small">${esc(x.doneBy)}</span>` : ''}</li>`).join('')}</ul>`
        : `<p class="muted small">${t('For things training cannot fix: the request appears on that team’s shift board and Today page.')}</p>`}</section>

    <section><div class="row between"><h4>${t('New SOP or lesson')}</h4>${a.mayEdit ? `<button class="btn sm" id="av-req">${t('Request new SOP / lesson')}</button>` : ''}</div>
      ${a.requests.length ? `<ul class="gx-list2">${a.requests.map(r => `<li><span class="pill">${r.type === 'sop' ? t('SOP') : t('Lesson')}</span> <b>${esc(r.title)}</b> <span class="pill ${r.status === 'done' ? 'ok' : r.status === 'declined' ? 'bad' : r.status === 'approved' ? 'warn' : ''}">${esc(gxL(GX_REQ, r.status))}</span>
          ${r.link ? ` → <a href="#/${r.type === 'sop' ? 'wiki' : 'learning'}/${esc(r.link.id)}">${esc(r.link.title)}</a>` : ''}
          <br><span class="muted small">${esc(r.byName)}, ${fmtDate(r.at)}${r.why ? ' – ' + esc(r.why) : ''}${r.answer ? ` · ${esc(r.decidedBy)}: ${esc(r.answer)}` : ''}</span>
          ${m.may.content && (r.status === 'requested' || r.status === 'approved') ? `<div class="row" style="gap:6px;margin-top:4px">${r.status === 'requested' ? `<button class="btn ghost sm" data-rq="${esc(r.id)}" data-st="approved">${t('Approve')}</button><button class="btn ghost sm" data-rq="${esc(r.id)}" data-st="declined">${t('Decline')}</button>` : ''}<button class="btn ghost sm" data-rq="${esc(r.id)}" data-st="done">${t('Mark as written')}</button></div>` : ''}</li>`).join('')}</ul>`
        : `<p class="muted small">${t('Nothing is written or published automatically. A content editor approves the request and writes the page.')}</p>`}</section>

    <section><h4>${t('Management notes')}</h4>
      ${a.notes.length ? `<ul class="gx-list2">${a.notes.map(n => `<li><span class="muted small">${esc(n.byName)}, ${fmtDate(n.at)}</span><br><span style="white-space:pre-wrap">${esc(n.text)}</span></li>`).join('')}</ul>` : ''}
      ${a.mayEdit ? `<div class="row" style="gap:6px;align-items:flex-end"><textarea id="av-note" rows="2" style="flex:1" placeholder="${esc(t('Add a note…'))}"></textarea><button class="btn sm" id="av-nb">${t('Add')}</button></div>` : ''}</section>

    ${a.history.length ? `<details><summary class="muted small">${t('History ({0})', a.history.length)}</summary><ul class="gx-list2 small">${a.history.slice().reverse().map(h => `<li><span class="muted">${fmtDate(h.at)} · ${esc(h.byName || '')}</span> – ${t(GX_HIST[h.what] || h.what)}${h.detail && h.what !== 'created' ? ': ' + esc(String(h.detail)) : h.what === 'created' && h.detail === 'suggestion' ? ': ' + t('accepted from a suggestion') : ''}</li>`).join('')}</ul></details>` : ''}
  </div>`, { wide: true, actions: [...(a.mayEdit ? [{ label: t('Edit'), onClick: () => { setTimeout(() => gxAction(m, a)); } }] : []), { label: 'Close' }] });
  const root = modal.last;
  done.then(() => router());
  // links inside (SOP, course, daily task) leave the page: close the view with it
  const onHash = () => root.remove();
  window.addEventListener('hashchange', onHash, { once: true });
  const redo = na => { window.removeEventListener('hashchange', onHash); root.remove(); gxActionView(m, na); };
  $('#av-ev', root) && ($('#av-ev', root).onclick = () => gxEvidence(m, a.title, a.feedbackIds, () => {}));
  $('#av-win', root) && ($('#av-win', root).onchange = act(async e => redo(await PUT('/api/guest/actions/' + a.id, { windowDays: Number(e.target.value) }))));
  $('#av-rf', root) && ($('#av-rf', root).onclick = () => gxRefresher(a, redo));
  $('#av-task', root) && ($('#av-task', root).onclick = () => gxTask(m, a, redo));
  $('#av-req', root) && ($('#av-req', root).onclick = () => gxRequest(m, a, redo));
  $('#av-nb', root) && ($('#av-nb', root).onclick = act(async () => redo(await POST('/api/guest/actions/' + a.id + '/notes', { text: $('#av-note', root).value }))));
  $$('[data-rq]', root).forEach(b => b.onclick = () => gxReqDecide(m, a, a.requests.find(r => r.id === b.dataset.rq), b.dataset.st, redo));
}
function gxTask(m, a, redo) {
  modal(t('New task for a team'), `<div class="stack">
    <label class="f"><span>${t('Team')}</span><select id="tk-t">${opts(m.departments.map(d => [d, d]), m.departments.find(d => /techn|maint|haus/i.test(d)) || '', t('– choose –'))}</select></label>
    <label class="f"><span>${t('What needs to be done?')}</span><textarea id="tk-x" rows="3">${esc(a.title)}</textarea></label>
    <label class="toggle"><input type="checkbox" id="tk-u"> ${t('Urgent')}</label></div>`,
  { actions: [{ label: 'Cancel' }, { label: t('Send to the team'), primary: true, onClick: async b => {
    const na = await POST('/api/guest/actions/' + a.id + '/task', { toTeam: $('#tk-t', b).value, text: $('#tk-x', b).value, urgent: $('#tk-u', b).checked });
    toast(t('Sent to the team')); setTimeout(() => redo(na));
  } }] });
}
function gxRequest(m, a, redo) {
  const th = m.themes.find(x => x.key === a.themeKey) || {};
  const type0 = a.sop ? 'lesson' : 'sop';
  const name = ty => ty === 'sop' ? th.sopName || '' : th.training || '';
  modal(t('Request new SOP / lesson'), `<div class="stack">
    <div class="seg" id="rq-ty">${[['sop', t('SOP')], ['lesson', t('Lesson')]].map(([v, l]) => `<button type="button" data-v="${v}" class="${v === type0 ? 'on' : ''}">${l}</button>`).join('')}</div>
    <label class="f"><span>${t('Title')}</span><input type="text" id="rq-t" value="${esc(name(type0))}"></label>
    <label class="f"><span>${t('Why is it needed?')}</span><textarea id="rq-w" rows="3">${esc(th.label ? t('Recurring guest feedback: {0} ({1} records). No matching content in the library.', th.label, a.feedbackIds.length) : '')}</textarea></label>
    <p class="muted small" style="margin:0">${t('A content editor approves the request and writes the page. Nothing is published automatically.')}</p></div>`,
  { actions: [{ label: 'Cancel' }, { label: t('Send request'), primary: true, onClick: async b => {
    const ty = ($('#rq-ty .on', b) || {}).dataset?.v || 'sop';
    const na = await POST('/api/guest/actions/' + a.id + '/requests', { type: ty, title: $('#rq-t', b).value, why: $('#rq-w', b).value });
    toast(t('Request sent')); setTimeout(() => redo(na));
  } }] });
  const back = modal.last;
  $$('#rq-ty [data-v]', back).forEach(x => x.onclick = () => {
    const before = ($('#rq-ty .on', back) || {}).dataset?.v;
    $$('#rq-ty [data-v]', back).forEach(y => y.classList.toggle('on', y === x));
    const inp = $('#rq-t', back); if (!inp.value || inp.value === name(before)) inp.value = name(x.dataset.v);
  });
}
function gxReqDecide(m, a, r, status, redo) {
  const list = r.type === 'sop' ? m.sops : m.courses;
  modal(status === 'done' ? t('Content written') : status === 'approved' ? t('Approve request') : t('Decline request'), `<div class="stack">
    <p style="margin:0"><b>${esc(r.title)}</b></p>
    ${status === 'done' ? `<label class="f"><span>${r.type === 'sop' ? t('Which wiki page was written?') : t('Which course contains the lesson?')}</span><select id="rd-l">${opts(list.map(x => [x.id, x.title]), '', t('– choose –'))}</select></label>` : ''}
    <label class="f"><span>${t('Comment (optional)')}</span><input type="text" id="rd-a"></label></div>`,
  { actions: [{ label: 'Cancel' }, { label: 'Save', primary: true, onClick: async b => {
    const na = await PUT('/api/guest/actions/' + a.id + '/requests/' + r.id, { status, linkId: $('#rd-l', b)?.value || '', answer: $('#rd-a', b).value });
    toast(t('Saved')); setTimeout(() => redo(na));
  } }] });
}

function gxAction(m, a, preset) {
  const x = a || { title: '', kind: 'training', themeKey: '', cause: '', department: '', ownerId: '', due: gxDay(-14), sopId: '', courseId: '', assessment: '', note: '', status: 'planned', feedbackIds: [], ...preset };
  modal(a ? t('Edit action') : t('New improvement action'), `<div class="stack">
    ${!a && x.feedbackIds.length ? `<p class="muted small" style="margin:0">${t('Based on {0} feedback records – they stay linked as evidence.', x.feedbackIds.length)}</p>` : ''}
    <label class="f"><span>${t('Title')}</span><input type="text" id="ga-t" value="${esc(x.title)}"></label>
    <div class="form-grid">
      <label class="f"><span>${t('Kind')}</span><select id="ga-k">${opts([['training', t('Training')], ['operational', t('Management / operations')]], x.kind)}</select></label>
      <label class="f"><span>${t('Topic')}</span><select id="ga-th">${opts(m.themes.map(th => [th.key, th.label]), x.themeKey, '–')}</select></label>
      <label class="f"><span>${t('Department')}</span><select id="ga-d">${opts(m.departments.map(d => [d, d]), x.department, '–')}</select></label>
      <label class="f"><span>${t('Responsible')}</span><select id="ga-o">${opts(m.managers.map(u => [u.id, u.name + (u.department ? ' – ' + u.department : '')]), x.ownerId, t('– choose –'))}</select></label>
      <label class="f"><span>${t('Due')}</span><input type="date" id="ga-du" value="${esc(x.due || '')}"></label>
      <label class="f"><span>${t('Status')}</span><select id="ga-s">${gxOpts(GX_ASTATUS, x.status)}</select></label>
      <label class="f"><span>${t('SOP')}</span><select id="ga-sop">${opts(m.sops.map(p => [p.id, p.title]), x.sopId, '–')}</select></label>
      <label class="f"><span>${t('Training')}</span><select id="ga-c">${opts(m.courses.map(c => [c.id, c.title]), x.courseId, '–')}</select></label>
    </div>
    <label class="f"><span>${t('Assessment')}</span><input type="text" id="ga-as" value="${esc(x.assessment === '—' ? '' : x.assessment)}"></label>
    <label class="f"><span>${t('Plan / details')}</span><textarea id="ga-n" rows="3">${esc(x.note || '')}</textarea></label>
    ${x.feedbackIds.length ? `<label class="toggle" id="ga-rs-w" ${x.status === 'done' ? '' : 'hidden'}><input type="checkbox" id="ga-rs" checked> ${t('Also mark the linked open feedback as resolved')}</label>` : ''}
  </div>`, { wide: true, actions: [
    ...(a ? [{ label: t('Delete'), onClick: async () => { if (!await confirmBox(t('Delete this action?'), a.title)) return false; await DEL('/api/guest/actions/' + a.id); toast(t('Deleted')); router(); } }] : []),
    { label: 'Cancel' },
    { label: 'Save', primary: true, onClick: async b => {
      const body = { title: $('#ga-t', b).value, kind: $('#ga-k', b).value, themeKey: $('#ga-th', b).value, department: $('#ga-d', b).value, ownerId: $('#ga-o', b).value,
        due: $('#ga-du', b).value, status: $('#ga-s', b).value, sopId: $('#ga-sop', b).value, courseId: $('#ga-c', b).value, assessment: $('#ga-as', b).value, note: $('#ga-n', b).value,
        cause: x.cause, feedbackIds: x.feedbackIds, hotelId: x.hotelId, fromSuggestion: !!x.fromSuggestion, resolveFeedback: !!($('#ga-rs', b) && $('#ga-rs', b).checked) };
      const na = a ? await PUT('/api/guest/actions/' + a.id, body) : await POST('/api/guest/actions', body);
      toast(t('Saved')); router(); setTimeout(() => gxActionView(m, na), 50);
    } }] });
  const back = modal.last;
  $('#ga-s', back).onchange = e => { const w = $('#ga-rs-w', back); if (w) w.hidden = e.target.value !== 'done'; };
}

async function gxRefresher(a, redo) {
  const staff = await GET('/api/guest/staff');
  const nod = t('No department');
  const depts = [...new Set(staff.map(u => u.department || nod))];
  modal(t('Assign training'), `<div class="stack">
    <p class="muted" style="margin:0">${t('Each person gets a daily task list: read the SOP, do the course, practise. A trainer approves it as usual. It is framed as a team refresher – not as blame.')}</p>
    <label class="f"><span>${t('Date')}</span><input type="date" id="rf-d" value="${gxDay(0)}"></label>
    <div class="gx-people">${depts.map(d => `<div><label class="toggle"><input type="checkbox" data-dept="${esc(d)}" ${a.department && d === a.department ? 'checked' : ''}> <b class="small">${esc(d)}</b> <span class="muted small">– ${t('whole department')}</span></label>
      ${staff.filter(u => (u.department || nod) === d).map(u => `<label class="toggle gx-ind"><input type="checkbox" value="${esc(u.id)}" data-in="${esc(d)}" ${a.department && u.department === a.department ? 'checked' : ''}> ${esc(u.name)}</label>`).join('')}</div>`).join('')}</div>
  </div>`, { actions: [{ label: 'Cancel' }, { label: t('Send'), primary: true, onClick: async b => {
    const departments = $$('[data-dept]:checked', b).map(i => i.dataset.dept).filter(d => d !== nod);
    const ids = $$('.gx-people input[value]:checked', b).map(i => i.value);
    if (!ids.length && !departments.length) throw new Error(t('Choose at least one person'));
    const na = await POST('/api/guest/actions/' + a.id + '/refresher', { userIds: ids, departments, date: $('#rf-d', b).value });
    toast(t('Training assigned to {0} people', na.refreshers.length)); if (redo) setTimeout(() => redo(na)); else router();
  } }] });
  const back = modal.last;
  $$('[data-dept]', back).forEach(x => x.onchange = () => $$('[data-in]', back).filter(i => i.dataset.in === x.dataset.dept).forEach(i => { i.checked = x.checked; }));
}

/* ---------- action centre ---------- */
route('guest-actions', async page => {
  const [m, c] = await Promise.all([GET('/api/guest/meta'), GET('/api/guest/centre')]);
  const reqs = await GET('/api/guest/requests').catch(() => []);
  const T = c.tiles;
  const pending = c.issues.filter(i => i.state === 'pending'), rejected = c.issues.filter(i => i.state === 'rejected');
  const open = c.actions.filter(a => a.status !== 'done'), closed = c.actions.filter(a => a.status === 'done');
  const measured = c.actions.filter(a => a.impact);
  const tile = (id, n, label, sub, cls = '') => `<button type="button" class="card kpi gx-kpi-btn ${cls}" data-tile="${id}"><div class="l">${label}</div><div class="v">${n}</div>${sub ? `<div class="muted small">${sub}</div>` : ''}</button>`;
  const sugCard = i => { const r = i.recommendation; return `<div class="card gx-issue ${i.kind}">
    <div class="card-head"><div><span class="pill ${i.kind === 'training' ? 'accent' : 'warn'}">${i.kind === 'training' ? t('Training gap') : t('For management')}</span><h3 style="margin:6px 0 0">${esc(i.label)}</h3></div>
      <button type="button" class="gx-count" data-issue="${esc(i.key)}"><b>${i.count}</b><span>${t('complaints')}</span></button></div>
    <p class="small" style="margin:0">${i.kind === 'training' ? `${t('Recommended training')}: <b>${esc(r.training)}</b><br>${t('Relevant SOP')}: ${r.sop ? `<a href="#/wiki/${esc(r.sop.id)}">${esc(r.sop.title)}</a>` : `<span class="muted">${t('none yet – suggested: “{0}”', esc(r.sopName))}</span>`}`
      : t('Probably not a training issue: most of these records point to {0}.', `<b>${esc(i.causeLabel)}</b>`)}<br>${t('Suggested action')}: ${esc(r.action)}<br>${t('Responsible')}: ${esc(r.owner ? r.owner.name : r.ownerRole)}</p>
    ${gxIssueFoot(i, m)}</div>`; };
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>${t('Action centre')}</h1><p class="muted">${t('Guest feedback that needs a decision, the actions that follow, and whether they work.')}</p></div>
      <a class="btn ghost" href="#/guest-insights">${t('Guest experience')}</a></div>
    <div class="grid c4 gx-tiles">
      ${tile('new', T.newFeedback.length, t('New feedback'), t('last 7 days'))}
      ${tile('critical', T.critical.length, t('Critical complaints'), t('open, high or critical'), T.critical.length ? 'gx-alert' : '')}
      ${tile('unassigned', T.unassigned.length, t('Without a responsible person'), t('open complaints'))}
      ${tile('sug', T.suggestions, t('Suggestions to decide'), t('recurring topics'))}
      ${tile('acts', T.openActions, t('Open actions'), t('{0} for management', T.operationalOpen))}
      ${tile('train', `${T.trainingDone}/${T.trainingAssigned}`, t('Training approved'), t('assigned through actions'))}
      ${tile('req', T.requestsOpen, t('Content requests'), t('SOPs and lessons to write'))}
      ${tile('eff', measured.filter(a => a.impact.verdict === 'fewer').length + '/' + measured.length, t('Actions with fewer complaints'), t('completed measurements only'))}
    </div>
    <div class="section" id="ac-sug"><h2>${t('Suggestions to decide')}</h2>
      ${pending.length ? `<div class="grid c2">${pending.map(sugCard).join('')}</div>` : `<p class="muted">${t('Nothing to decide right now.')}</p>`}
      ${rejected.length ? `<details style="margin-top:10px"><summary class="muted">${t('Rejected suggestions ({0})', rejected.length)}</summary><div class="grid c2" style="margin-top:8px">${rejected.map(sugCard).join('')}</div></details>` : ''}</div>
    <div class="section"><h2>${t('Critical complaints')}</h2>
      ${c.critical.length ? `<div class="card gx-list">${c.critical.map(f => gxRow(f, m)).join('')}</div>` : `<p class="muted">${t('No open critical complaints.')}</p>`}</div>
    <div class="section" id="ac-acts"><div class="row between"><h2>${t('Actions')}</h2>${m.may.manage ? `<button class="btn sm" id="ga-new">+ ${t('New action')}</button>` : ''}</div>
      ${open.length ? `<div class="stack">${open.map(a => gxActionCard(a, m)).join('')}</div>` : `<p class="muted">${t('No open actions.')}</p>`}
      ${closed.length ? `<details style="margin-top:10px"><summary class="muted">${t('Completed actions ({0})', closed.length)}</summary><div class="stack" style="margin-top:8px">${closed.map(a => gxActionCard(a, m)).join('')}</div></details>` : ''}</div>
    <div class="section" id="ac-eff"><h2>${t('Does the training work?')}</h2>
      <p class="muted small" style="margin-top:0">${t('Complaints on the topic in the same number of days before the training and after it was completed. A change at the same time is not proof that the training caused it.')}</p>
      ${measured.length ? `<div class="card tbl-wrap"><table class="tbl small"><thead><tr><th>${t('Action')}</th><th class="gx-hide-sm">${t('Topic')}</th><th>${t('Before')}</th><th>${t('After')}</th><th>${t('Result')}</th><th>${t('Training')}</th></tr></thead><tbody>
        ${measured.map(a => { const im = a.impact; return `<tr><td><button type="button" class="linkish" data-ao="${esc(a.id)}">${esc(a.title)}</button></td><td class="gx-hide-sm">${esc(a.themeLabel)}</td>
          <td>${im.before.complaints} <span class="muted">/ ${im.before.total}</span></td><td>${im.after ? `${im.after.complaints} <span class="muted">/ ${im.after.total}</span>` : '–'}</td><td>${gxVerdict(im)}</td>
          <td>${im.training.assigned ? `${im.training.approved}/${im.training.assigned}` : '–'}</td></tr>`; }).join('')}</tbody></table>
        <p class="muted small" style="margin:6px 0 0">${t('Numbers: complaints / all feedback in the period.')}</p></div>` : `<p class="muted">${t('Actions with a topic appear here.')}</p>`}</div>
    ${reqs.length ? `<div class="section" id="ac-req"><h2>${t('Content requests')}</h2><div class="card"><ul class="gx-list2">${reqs.map(r => `<li><span class="pill">${r.type === 'sop' ? t('SOP') : t('Lesson')}</span> <b>${esc(r.title)}</b> <span class="pill ${r.status === 'done' ? 'ok' : r.status === 'declined' ? 'bad' : r.status === 'approved' ? 'warn' : ''}">${esc(gxL(GX_REQ, r.status))}</span>
      <br><span class="muted small">${t('for')} <button type="button" class="linkish" data-ao="${esc(r.actionId)}">${esc(r.actionTitle)}</button> · ${esc(r.byName)}, ${fmtDate(r.at)}</span></li>`).join('')}</ul></div></div>` : ''}
  </div>`;
  const ev = (title, ids) => ids.length ? gxEvidence(m, title, ids, () => router()) : toast(t('Nothing here right now.'));
  const go = sel => { const el = $(sel, page); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  $$('[data-tile]', page).forEach(b => b.onclick = () => ({
    new: () => ev(t('New feedback'), T.newFeedback), critical: () => ev(t('Critical complaints'), T.critical), unassigned: () => ev(t('Without a responsible person'), T.unassigned),
    sug: () => go('#ac-sug'), acts: () => go('#ac-acts'), train: () => go('#ac-acts'), req: () => go(reqs.length ? '#ac-req' : '#ac-acts'), eff: () => go('#ac-eff') }[b.dataset.tile])());
  gxIssueBind(page, c.issues, m);
  gxBind(page, c.critical, m, () => router());
  $$('[data-ao]', page).forEach(b => b.onclick = () => { const a = c.actions.find(x => x.id === b.dataset.ao); if (a) gxActionView(m, a); });
  $('#ga-new', page) && ($('#ga-new', page).onclick = () => gxAction(m, null, { kind: 'training', hotelId: m.home }));
});
