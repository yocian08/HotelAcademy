/* ---------- Assistant: answers from the hotel's own SOPs and lessons (search-based, nothing is made up) ---------- */
const AS_KEY = 'hh-assistant';
const asLoad = () => { try { return JSON.parse(sessionStorage.getItem(AS_KEY) || '[]'); } catch { return []; } };
const asSave = l => { try { sessionStorage.setItem(AS_KEY, JSON.stringify(l.slice(-12))); } catch { /* private window */ } };
const asInline = s => md(s).replace(/^\s*<p>|<\/p>\s*$/g, '');
const asHref = r => r.kind === 'lesson' ? `#/learning/${encodeURIComponent(r.courseId)}/${encodeURIComponent(r.id)}` : `#/wiki/${encodeURIComponent(r.id)}`;
const asSrc = r => `<a href="${asHref(r)}">${esc(r.title)}${r.section && r.section !== r.title ? ` › ${esc(r.section)}` : ''}</a>${r.kind === 'lesson' ? ` <span class="pill">${t('Lesson')}${r.course ? ' · ' + esc(r.course) : ''}</span>` : ''}`;
const AS_EXAMPLES = {
  de: ['Wie läuft der Check-in ab?', 'Was mache ich bei einem Zimmerwechsel?', 'Gast hat seinen Schlüssel verloren', 'Ablauf Nachtaudit', 'Feueralarm – was tun?'],
  en: ['How do I check in a guest?', 'Room move procedure', 'Guest lost their key card', 'Night audit steps', 'What to do when the room is not ready?'],
};

function asOncall(list) {
  if (!list.length) return `<div class="as-oncall"><span class="small">${t('Nobody is entered as on duty right now.')} <a href="#/today/contacts">${t('Contact book')}</a></span></div>`;
  return `<div class="as-oncall"><b>${t('On duty now')}</b>${list.map(o => {
    const tel = o.mobile || o.phone;
    return `<div class="as-call"><span class="grow"><b>${esc(o.duty || '')}</b> ${esc(o.name || '')}${o.hotelName ? ` <span class="muted small">${esc(o.hotelName)}</span>` : ''}</span>${tel ? `<a class="btn sm" href="tel:${esc(tel.replace(/[^\d+]/g, ''))}">${esc(tel)}</a>` : ''}${o.ext ? `<span class="muted small">${t('Ext.')} ${esc(o.ext)}</span>` : ''}</div>`;
  }).join('')}</div>`;
}

function asCard(r) {
  const a = r.answer;
  const rate = r.rated != null ? `<span class="muted small">${r.rated ? t('Thanks – marked as helpful.') : t('Thanks – your feedback goes to the people who write the SOPs.')}</span>`
    : `<span class="muted small">${t('Did this help?')}</span><button type="button" class="btn sm ghost" data-rate="1" aria-label="${t('Helpful')}">${t('Yes')}</button><button type="button" class="btn sm ghost" data-rate="0" aria-label="${t('Not helpful')}">${t('No')}</button>`;
  const body = a ? `
      ${(r.fixed || []).length ? `<p class="muted small as-fixed">${t('Searched for')}: ${r.fixed.map(f => `<b>${esc(f.to)}</b>`).join(', ')}</p>` : ''}
      <div class="as-src">${t('From')}: ${asSrc(a)}${a.otherLang ? ` <span class="pill warn">${a.lang === 'de' ? t('only in German') : t('only in English')}</span>` : ''}</div>
      ${a.goal ? `<p class="as-goal">${asInline(a.goal)}</p>` : ''}
      ${a.steps.length ? `<ol class="as-steps">${a.steps.map(s => `<li>${asInline(s)}</li>`).join('')}</ol>` : ''}
      ${a.moreSteps ? `<p class="small"><a href="${asHref(a)}">${t('{0} more steps in the SOP', a.moreSteps)}</a></p>` : ''}
      ${a.notes.length ? `<div class="as-notes">${a.notes.map(s => `<p>${asInline(s)}</p>`).join('')}</div>` : ''}
      ${r.approval.length ? `<div class="as-approval"><b>${t('Approval or escalation')}</b>${r.approval.map(x => `<p>${asInline(x.text)}${x.heading && (!a || x.heading !== a.section) ? ` <span class="muted small">(${esc(x.heading)})</span>` : ''}</p>`).join('')}<p class="muted small">${t('If you are unsure, ask your manager or the person on duty before you act.')}</p></div>` : ''}
      ${r.sources.length ? `<div class="as-also"><span class="muted small">${t('Also see')}</span><ul>${r.sources.map(x => `<li>${asSrc(x)}</li>`).join('')}</ul></div>` : ''}`
    : `<div class="as-none"><b>${t('I could not find a reliable answer in the approved SOPs and lessons.')}</b>
      <p>${t('Please do not guess: ask your manager or the person on duty. Your question has been passed on so the team can add the missing SOP.')}</p></div>`;
  const tr = r.trainer, mg = r.manager;
  return `<div class="card as-card" data-id="${esc(r.id)}">
    <div class="as-q"><span class="avatar">${esc((S.me.name || '?').slice(0, 1))}</span><span>${esc(r.q)}</span></div>
    ${body}
    ${r.needsManager ? asOncall(r.oncall) : ''}
    ${tr && (tr.questions.length || tr.practice) ? `<div class="as-extra"><b>${t('For trainers')}</b>
      ${tr.questions.map(q => `<div class="as-exq"><p><b>${esc(q.text)}</b> <span class="muted small">${esc(q.course)}</span></p>
        ${q.answer.length ? `<p class="small">${t('Correct answer')}: ${q.answer.map(esc).join(', ')}</p>` : ''}${q.explain ? `<p class="small muted">${esc(q.explain)}</p>` : ''}
        ${q.wrongRate != null ? `<p class="small">${t('{0}% wrong in {1} answers', q.wrongRate, q.attempts)}</p>` : ''}</div>`).join('')}
      ${tr.practice ? `<p class="small"><a href="#/practice">${t('Practise this on the practice screen')}</a></p>` : ''}</div>` : ''}
    ${mg ? `<div class="as-extra"><b>${t('For managers')}</b><p class="small">${t('Guest complaints about “{0}” in the last 90 days: {1}.', esc(mg.theme), mg.complaints90)}${mg.training ? ` ${t('Matching training')}: ${esc(mg.training)}.` : ''}</p>
      <p class="small"><a href="#/guest-insights">${t('Guest experience')}</a> · <a href="#/guest-actions">${t('Action centre')}</a></p></div>` : ''}
    <div class="as-rate">${rate}</div></div>`;
}

route('assistant', async (page, sub) => {
  const info = await GET('/api/assistant/modes');
  if (sub === 'report' && info.report) return asReport(page, info);
  if (sub) { history.replaceState(null, '', '#/assistant'); }
  let list = asLoad();
  let mode = info.modes.includes(sessionStorage.getItem('hh-as-mode')) ? sessionStorage.getItem('hh-as-mode') : 'employee';
  const lang = LOCALE().startsWith('de') ? 'de' : 'en';
  const ML = { employee: t('Employee'), trainer: t('Trainer'), manager: t('Manager') };
  page.innerHTML = `<div class="page as-page">
    <div class="page-head"><div><h1>${t('Assistant')}</h1><p class="muted">${t('Ask how something is done. Answers come only from your hotel’s approved SOPs and lessons, with the source.')}</p></div>
      ${info.report ? `<a class="btn" href="#/assistant/report">${t('Questions from staff')}</a>` : ''}</div>
    ${info.modes.length > 1 ? `<div class="tabs as-modes" role="tablist">${info.modes.map(m => `<button type="button" data-mode="${m}" class="${m === mode ? 'on' : ''}">${ML[m]}</button>`).join('')}</div>` : ''}
    <div id="as-list"></div>
    <form id="as-form" class="as-form card">
      <input id="as-q" maxlength="300" autocomplete="off" placeholder="${t('e.g. How do I handle a room move?')}" aria-label="${t('Your question')}">
      <button class="btn primary" type="submit">${t('Ask')}</button>
    </form>
    <div class="chips as-chips">${AS_EXAMPLES[lang].map(x => `<button type="button" class="chip" data-ex="${esc(x)}">${esc(x)}</button>`).join('')}</div>
    <p class="muted small">${t('Your question is saved without your name so the team can see which SOPs are missing.')}${list.length ? ` <button type="button" class="linkish" id="as-clear">${t('Clear conversation')}</button>` : ''}</p>
  </div>`;
  const box = $('#as-list');
  const draw = () => { box.innerHTML = list.map(asCard).join(''); bind(); };
  const bind = () => $$('#as-list [data-rate]').forEach(b => b.onclick = act(async () => {
    const card = b.closest('.as-card'), r = list.find(x => x.id === card.dataset.id), helpful = b.dataset.rate === '1';
    let comment = '';
    if (!helpful) {
      const ok = await new Promise(res => modal(t('What was missing?'), `<label class="f"><span>${t('Optional – e.g. wrong SOP, steps out of date')}</span><textarea id="as-c" maxlength="300" rows="3"></textarea></label>`,
        { actions: [{ label: 'Cancel' }, { label: t('Send'), primary: true, onClick: () => { comment = $('#as-c', modal.last).value; res(true); } }] }).then(() => res(false)));
      if (!ok) return;
    }
    await POST(`/api/assistant/${r.id}/feedback`, { token: r.token, helpful, comment });
    r.rated = helpful; asSave(list); draw();
  }));
  draw();
  if (list.length) box.lastElementChild?.scrollIntoView({ block: 'nearest' });
  $$('.as-modes [data-mode]').forEach(b => b.onclick = () => { mode = b.dataset.mode; sessionStorage.setItem('hh-as-mode', mode); $$('.as-modes button').forEach(x => x.classList.toggle('on', x === b)); });
  const ask = act(async q => {
    q = String(q || '').trim();
    if (q.length < 3) return toast(t('Please type a question'));
    const btn = $('#as-form button'); btn.disabled = true;
    try {
      const r = await POST('/api/assistant/ask', { q, mode });
      list.push(r); asSave(list); draw(); $('#as-q').value = '';
      box.lastElementChild.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } finally { btn.disabled = false; }
  });
  $('#as-form').onsubmit = e => { e.preventDefault(); ask($('#as-q').value); };
  $$('.as-chips [data-ex]').forEach(b => b.onclick = () => ask(b.dataset.ex));
  const clr = $('#as-clear'); if (clr) clr.onclick = () => { list = []; asSave(list); draw(); clr.remove(); };
});

async function asReport(page, info) {
  let days = 30;
  const draw = async () => {
    const r = await GET('/api/assistant/report?days=' + days);
    const pct = r.rated ? Math.round(r.helpful / r.rated * 100) + ' %' : '–';
    const src = s => asSrc({ ...s, courseId: s.courseId || '' });
    page.innerHTML = `<div class="page as-page">
      <div class="page-head"><div><h1>${t('Questions from staff')}</h1><p class="muted">${t('What the team asked the assistant. Unanswered questions show which SOPs or lessons are missing. Names are not stored.')}</p></div>
        <a class="btn" href="#/assistant">${t('Assistant')}</a></div>
      <div class="row" style="margin-bottom:12px"><label class="muted small">${t('Period')} <select id="as-days">${[30, 90, 365].map(d => `<option value="${d}" ${d === days ? 'selected' : ''}>${t('{0} days', d)}</option>`).join('')}</select></label></div>
      <div class="grid c4">
        <div class="card kpi"><div class="l">${t('Questions')}</div><div class="v">${r.total}</div></div>
        <div class="card kpi"><div class="l">${t('Answered from an SOP')}</div><div class="v">${r.answered}</div></div>
        <div class="card kpi"><div class="l">${t('Without an answer')}</div><div class="v">${r.total - r.answered}</div></div>
        <div class="card kpi"><div class="l">${t('Rated helpful')}</div><div class="v">${pct}</div><div class="muted small">${t('{0} ratings', r.rated)}</div></div>
      </div>
      <div class="section"><h2>${t('Questions without an answer')}</h2>
        ${r.unanswered.length ? `<div class="as-rep">${r.unanswered.map(g => `<div class="card as-rep-row"><div class="grow">
          <b>${g.examples.map(esc).join(' · ')}</b>
          <div class="muted small">${t('{0}× asked', g.count)} · ${t('last {0}', fmtDate(g.last))}${g.departments.length ? ' · ' + g.departments.map(esc).join(', ') : ''}</div></div>
          ${r.mayHandle ? `<div class="as-rep-act"><a class="btn sm" href="#/wiki/new">${t('Write SOP')}</a><button type="button" class="btn sm ghost" data-key="${esc(g.key)}">${t('Handled')}</button></div>` : ''}</div>`).join('')}</div>`
          : `<p class="muted">${t('Every question found an answer.')}</p>`}</div>
      <div class="section"><h2>${t('Answers marked as not helpful')}</h2>
        ${r.unhelpful.length ? `<div class="as-rep">${r.unhelpful.map(g => `<div class="card as-rep-row"><div class="grow">
          <div>${src(g.source)}</div><div class="small">${g.examples.map(esc).join(' · ')}</div>
          ${g.comments.length ? `<div class="small muted">${g.comments.map(c => '„' + esc(c) + '“').join(' ')}</div>` : ''}
          <div class="muted small">${t('{0}× not helpful', g.count)}</div></div>
          ${r.mayHandle ? `<div class="as-rep-act"><button type="button" class="btn sm ghost" data-key="${esc(g.key)}">${t('Handled')}</button></div>` : ''}</div>`).join('')}</div>`
          : `<p class="muted">${t('No negative ratings.')}</p>`}</div>
      <div class="section"><h2>${t('Most used SOPs')}</h2>
        ${r.top.length ? `<div class="card"><ol class="as-top">${r.top.map(x => `<li>${src(x.source)} <span class="muted small">${t('{0}×', x.count)}</span></li>`).join('')}</ol></div>` : `<p class="muted">${t('No questions yet.')}</p>`}</div>
    </div>`;
    $('#as-days').onchange = e => { days = Number(e.target.value); draw(); };
    $$('[data-key]').forEach(b => b.onclick = act(async () => { await POST('/api/assistant/handled', { key: b.dataset.key }); toast(t('Marked as handled')); draw(); }));
  };
  await draw();
}
