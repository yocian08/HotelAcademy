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
    <p class="muted" style="margin:0">${t('CSV from a survey tool or a review export. The first row needs column names. Recognised: Date, Rating (1–5 or 1–10), Text / Comment, Title, Platform, ID, Department, Type, Reservation. Rows with the same platform and ID are updated, not added twice.')}</p>
    <label class="btn" style="align-self:flex-start;cursor:pointer"><input type="file" accept=".csv,text/csv,.txt" id="gi-f" hidden>${t('Choose CSV file')}</label>
    <textarea id="gi-t" rows="7" placeholder="Datum;Bewertung;Plattform;ID;Kommentar&#10;2026-11-02;2;Booking.com;r-881;Check-in hat 30 Minuten gedauert"></textarea>
    ${m.hotels.length > 1 ? `<label class="f"><span>${t('Hotel')}</span><select id="gi-h">${opts(m.hotels.map(h => [h.id, h.name]), m.home)}</select></label>` : ''}
    <p class="muted small" style="margin:0">${t('Only import data you are allowed to use (your own surveys, review exports from your accounts).')}</p>
  </div>`, { actions: [{ label: 'Cancel' }, { label: t('Import'), primary: true, onClick: async b => {
    const r = await POST('/api/feedback/import', { csv: $('#gi-t', b).value, hotelId: $('#gi-h', b) ? $('#gi-h', b).value : m.home });
    toast(t('{0} added, {1} updated, {2} skipped', r.added, r.updated, r.skipped)); router();
  } }] });
  const b = modal.last || document;
  $('#gi-f', b).onchange = async e => { const f = e.target.files[0]; if (!f) return; const buf = await f.arrayBuffer(); let txt = new TextDecoder('utf-8').decode(buf); if (txt.includes('�')) txt = new TextDecoder('windows-1252').decode(buf); $('#gi-t', b).value = txt; };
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
      <dt>${t('Relevant SOP')}</dt><dd>${r.sop ? `<a href="#/wiki/${esc(r.sop.id)}">${esc(r.sop.title)}</a>` : `<span class="muted">${t('No matching SOP found – worth writing one')}</span>`}</dd>
      <dt>${t('Recommended training')}</dt><dd>${r.course ? `<a href="#/learning/${esc(r.course.id)}">${esc(r.course.title)}</a>` : `<span class="muted">${t('No matching course yet')}</span>`}</dd>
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
    <div class="row" style="gap:8px;margin-top:10px"><button class="btn sm" data-issue="${esc(i.key)}">${t('Evidence ({0})', i.ids.length)}</button>
      ${i.action ? `<span class="pill ok">${t('Action planned')}</span>` : m.may.manage ? `<button class="btn primary sm" data-act="${esc(i.key)}">${t('Create action')}</button>` : ''}</div></div>`;
  const maxM = 100;
  const trend = ins.months.slice(-12);
  const lastWith = [...trend].reverse().find(x => x.satisfaction != null);
  const aiBlock = () => {
    if (!m.ai.available) return m.may.settings ? `<p class="muted small" style="margin:0">${t('Optional: AI analysis with Claude finds patterns in the text and explains them. It needs an Anthropic API key on the server (ANTHROPIC_API_KEY).')}</p>` : '';
    if (!m.ai.enabled) return `<p class="muted small" style="margin:0 0 8px">${t('AI analysis is available but switched off. Only anonymised text is sent – no reservation numbers, emails, phone numbers or names.')}</p>
      ${m.may.settings ? `<button class="btn sm" id="ai-on">${t('Switch AI analysis on')}</button>` : ''}`;
    const a = ins.ai;
    return `${m.may.manage ? `<div class="row" style="gap:8px;margin-bottom:10px"><button class="btn primary sm" id="ai-run">${a ? t('Analyse again') : t('Analyse with AI')}</button>${m.may.settings ? `<button class="btn ghost sm" id="ai-off">${t('Switch off')}</button>` : ''}</div>` : ''}
      ${a ? `<p style="margin:0 0 10px">${esc(a.summary)}</p>
        <div class="gx-ai">${a.themes.map((x, n) => `<div class="gx-ai-t"><div class="row between"><b>${x.sentiment === 'positive' ? '👍 ' : ''}${esc(x.label)}</b><button type="button" class="btn ghost sm" data-ai="${n}">${t('Evidence ({0})', x.ids.length)}</button></div>
          <span class="muted small">${t('Cause')}: ${esc((m.causes.find(c => c.key === x.cause) || { label: t('unclear') }).label)}</span>
          <p class="small" style="margin:4px 0 0">${esc(x.explanation)}</p>${x.recommendation ? `<p class="small" style="margin:4px 0 0"><b>${t('Next step')}:</b> ${esc(x.recommendation)}</p>` : ''}</div>`).join('')}</div>
        <p class="muted small" style="margin:8px 0 0">${t('AI result from {0} ({1} records, last {2} days, by {3}). Check it against the records – it is a suggestion, not a decision.', fmtDate(a.at), a.count, a.days, esc(a.by || ''))}</p>`
      : `<p class="muted small" style="margin:0">${t('No AI analysis yet. Only anonymised text is sent.')}</p>`}`;
  };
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
    ${m.ai.available || m.may.settings ? `<div class="card section"><div class="card-head"><h3>${t('AI analysis')}</h3><span class="pill">${t('optional')}</span></div>${aiBlock()}</div>` : ''}
    <div class="section" id="gx-actions"><div class="row between"><h2>${t('Improvement actions')}</h2>${m.may.manage ? `<button class="btn sm" id="ga-new">+ ${t('New action')}</button>` : ''}</div>
      ${acts.length ? `<div class="stack">${acts.map(a => gxActionCard(a, m)).join('')}</div>` : `<p class="muted">${t('No actions yet. Create one from a recurring issue above.')}</p>`}</div>
  </div>`;

  $$('#gx-days [data-d]', page).forEach(b => b.onclick = () => { sessionStorage.setItem('hh-gx-days', b.dataset.d); router(); });
  $('#gx-add', page).onclick = () => gxEdit(m, null, reload);
  $('#gx-open', page).onclick = () => gxEvidence(m, t('Open complaints'), k.openIds, reload);
  const byKey = (list, key) => list.find(x => x.key === key);
  $$('[data-ev]', page).forEach(b => b.onclick = () => { const x = byKey(b.dataset.set === 'neg' ? ins.complaints : ins.compliments, b.dataset.ev); gxEvidence(m, x.label, x.ids, reload); });
  $$('[data-issue]', page).forEach(b => b.onclick = () => { const x = byKey(issues, b.dataset.issue); gxEvidence(m, x.label, x.ids, reload); });
  $$('[data-em]', page).forEach(b => b.onclick = () => { const x = byKey(ins.emerging, b.dataset.em); gxEvidence(m, x.label, x.ids, reload); });
  $$('[data-dep]', page).forEach(b => b.onclick = () => { const x = ins.departments[b.dataset.dep]; gxEvidence(m, x.name, x.ids, reload); });
  $$('[data-ai]', page).forEach(b => b.onclick = () => { const x = ins.ai.themes[b.dataset.ai]; gxEvidence(m, x.label, x.ids, reload); });
  $$('[data-act]', page).forEach(b => b.onclick = () => {
    const i = byKey(issues, b.dataset.act), r = i.recommendation;
    gxAction(m, null, { title: r.action, themeKey: i.key, kind: i.kind, cause: i.cause, department: r.department, feedbackIds: i.ids, sopId: r.sop?.id || '', courseId: r.course?.id || '',
      assessment: i.kind === 'training' ? r.assessment : '', ownerId: r.owner?.id || '', hotelId: m.home });
  });
  $('#ga-new', page) && ($('#ga-new', page).onclick = () => gxAction(m, null, { kind: 'training', hotelId: m.home }));
  const setAi = async on => { await PUT('/api/guest/ai', { enabled: on }); router(); };
  $('#ai-on', page) && ($('#ai-on', page).onclick = act(() => setAi(true)));
  $('#ai-off', page) && ($('#ai-off', page).onclick = act(() => setAi(false)));
  $('#ai-run', page) && ($('#ai-run', page).onclick = act(async e => {
    e.target.disabled = true; e.target.textContent = t('Analysing… this can take a minute');
    try { await POST('/api/guest/ai/analyse', { days }); toast(t('AI analysis ready')); router(); } finally { e.target.disabled = false; }
  }));
  gxActionBind(page, acts, m);
});

function gxActionCard(a, m) {
  const im = a.impact;
  return `<div class="card gx-action ${a.status}">
    <div class="card-head"><div><span class="pill ${a.kind === 'training' ? 'accent' : 'warn'}">${a.kind === 'training' ? t('Training') : t('Management')}</span> <span class="pill ${a.status === 'done' ? 'ok' : a.status === 'in_progress' ? 'warn' : ''}">${esc(gxL(GX_ASTATUS, a.status))}</span>
      <h3 style="margin:6px 0 0">${esc(a.title)}</h3></div>
      ${a.mayEdit ? `<div class="row" style="gap:4px">${a.kind === 'training' && a.status !== 'done' && m.may.daily ? `<button class="btn sm" data-rf="${esc(a.id)}">${t('Start refresher')}</button>` : ''}<button class="btn ghost sm" data-ae="${esc(a.id)}">${t('Edit')}</button></div>` : ''}</div>
    <p class="muted small" style="margin:0">${[a.themeLabel, a.department, a.ownerName && t('Responsible: {0}', a.ownerName), a.due && t('due {0}', fmtDate(a.due))].filter(Boolean).map(esc).join(' · ')}</p>
    ${a.sop || a.course || a.assessment ? `<p class="small" style="margin:6px 0 0">${[a.sop && `${t('SOP')}: <a href="#/wiki/${esc(a.sop.id)}">${esc(a.sop.title)}</a>`, a.course && `${t('Training')}: <a href="#/learning/${esc(a.course.id)}">${esc(a.course.title)}</a>`, a.assessment && a.assessment !== '—' && `${t('Assessment')}: ${esc(a.assessment)}`].filter(Boolean).join('<br>')}</p>` : ''}
    ${im ? `<div class="gx-impact"><span>${t('Complaints on this topic')}</span><b>${t('{0} in the 30 days before', im.before)}</b><b>${t('{0} since ({1} days)', im.after, im.days)}</b>${im.per30 != null ? `<span class="pill ${im.per30 < im.before ? 'ok' : im.per30 > im.before ? 'bad' : ''}">${im.per30 < im.before ? t('fewer') : im.per30 > im.before ? t('more') : t('unchanged')}</span>` : `<span class="muted small">${t('measurable after 14 days')}</span>`}</div>` : ''}
    ${a.refreshers.length ? `<p class="small" style="margin:6px 0 0">${t('Refresher')}: ${a.refreshers.map(r => `<a href="#/daily/${esc(r.id)}">${esc(r.name)}</a> <span class="muted">(${r.approved ? t('approved') : r.submitted ? t('submitted') : t('open')})</span>`).join(', ')}</p>` : ''}
    ${a.feedbackIds.length ? `<button type="button" class="btn ghost sm" data-af="${esc(a.id)}" style="margin-top:6px">${t('Evidence ({0})', a.feedbackIds.length)}</button>` : ''}
    ${a.note ? `<p class="small" style="margin:6px 0 0;white-space:pre-wrap">${esc(a.note)}</p>` : ''}</div>`;
}
function gxActionBind(root, acts, m) {
  $$('[data-ae]', root).forEach(b => b.onclick = () => gxAction(m, acts.find(a => a.id === b.dataset.ae)));
  $$('[data-rf]', root).forEach(b => b.onclick = () => gxRefresher(acts.find(a => a.id === b.dataset.rf)));
  $$('[data-af]', root).forEach(b => b.onclick = () => { const a = acts.find(x => x.id === b.dataset.af); gxEvidence(m, a.title, a.feedbackIds, () => router()); });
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
    <label class="f"><span>${t('Notes')}</span><textarea id="ga-n" rows="3">${esc(x.note || '')}</textarea></label>
  </div>`, { wide: true, actions: [
    ...(a ? [{ label: t('Delete'), onClick: async () => { if (!await confirmBox(t('Delete this action?'), a.title)) return false; await DEL('/api/guest/actions/' + a.id); toast(t('Deleted')); router(); } }] : []),
    { label: 'Cancel' },
    { label: 'Save', primary: true, onClick: async b => {
      const body = { title: $('#ga-t', b).value, kind: $('#ga-k', b).value, themeKey: $('#ga-th', b).value, department: $('#ga-d', b).value, ownerId: $('#ga-o', b).value,
        due: $('#ga-du', b).value, status: $('#ga-s', b).value, sopId: $('#ga-sop', b).value, courseId: $('#ga-c', b).value, assessment: $('#ga-as', b).value, note: $('#ga-n', b).value,
        cause: x.cause, feedbackIds: x.feedbackIds, hotelId: x.hotelId };
      if (a) await PUT('/api/guest/actions/' + a.id, body); else await POST('/api/guest/actions', body);
      toast(t('Saved')); router();
    } }] });
}

async function gxRefresher(a) {
  const staff = await GET('/api/guest/staff');
  const pre = u => a.department && u.department === a.department;
  const depts = [...new Set(staff.map(u => u.department || t('No department')))];
  modal(t('Start refresher'), `<div class="stack">
    <p class="muted" style="margin:0">${t('Each person gets a daily task list: read the SOP, do the course, practise. A trainer approves it as usual. It is framed as a team refresher – not as blame.')}</p>
    <label class="f"><span>${t('Date')}</span><input type="date" id="rf-d" value="${gxDay(0)}"></label>
    <div class="gx-people">${depts.map(d => `<div><b class="small">${esc(d)}</b>${staff.filter(u => (u.department || t('No department')) === d).map(u => `<label class="toggle"><input type="checkbox" value="${esc(u.id)}" ${pre(u) ? 'checked' : ''}> ${esc(u.name)}</label>`).join('')}</div>`).join('')}</div>
  </div>`, { actions: [{ label: 'Cancel' }, { label: t('Send refresher'), primary: true, onClick: async b => {
    const ids = $$('.gx-people input:checked', b).map(i => i.value);
    if (!ids.length) throw new Error(t('Choose at least one person'));
    await POST('/api/guest/actions/' + a.id + '/refresher', { userIds: ids, date: $('#rf-d', b).value });
    toast(t('Refresher sent to {0} people', ids.length)); router();
  } }] });
}
