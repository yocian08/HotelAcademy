/* Practice screen: a simplified copy of the Shiji reception dashboard with fictional guests – now guided
   step by step – plus exercises for the hotel's real Shiji test system, and the Live Shiji page. */

/* Each task has steps. A step counts as done once its check is true; "at" is the button to point at for "Show me". */
const PRACTICE = [
  { id: 't1', title: { de: 'Anna Berger einchecken', en: 'Check in Anna Berger' }, tab: 'arr',
    brief: { de: 'Anna Berger reist heute an. Checke sie ein und erstelle die Schlüsselkarte.', en: 'Anna Berger arrives today. Check her in and create her key card.' },
    hint: { de: 'Reiter Anreisen, Anna wählen, Einchecken, dann Schlüssel erstellen.', en: 'Arrivals tab, select Anna, Check in, then Make key.' },
    steps: [
      { t: { de: 'Öffne den Reiter „Anreisen“.', en: 'Open the "Arrivals" tab.' }, ok: s => s.tab === 'arr', at: '[data-tab="arr"]' },
      { t: { de: 'Tippe auf Anna Berger.', en: 'Tap Anna Berger.' }, ok: s => s.sel === 0, at: '[data-i="0"]' },
      { t: { de: 'Prüfe: Zimmer „Sauber“ oder „Inspiziert“? Dann „Einchecken“.', en: 'Check: room "Sauber" (clean) or "Inspiziert" (inspected)? Then "Check in".' }, ok: s => s.panel === 'key', at: '[data-a="ci"]' },
      { t: { de: 'Tippe auf „Schlüssel erstellen“.', en: 'Tap "Make key".' }, ok: s => !!s.g[0].key, at: '[data-a="key"]' },
    ],
    ok: s => s.g[0].st === 'in' && s.g[0].key },
  { id: 't2', title: { de: 'Ein Zimmer, das nicht fertig ist', en: 'Handle a room that is not ready' }, tab: 'arr',
    brief: { de: 'Marko Novak ist angereist, aber Zimmer 118 ist schmutzig. Sorge dafür, dass er das erste fertige Zimmer bekommt.', en: 'Marko Novak has arrived but room 118 is dirty. Make sure he gets the first finished room.' },
    hint: { de: 'Nicht einchecken. Zur Warteschlange hinzufügen, dann Setzen.', en: 'Do not check him in. Use Add to queue, then Set.' },
    steps: [
      { t: { de: 'Tippe im Reiter „Anreisen“ auf Marko Novak.', en: 'In the "Arrivals" tab, tap Marko Novak.' }, ok: s => s.sel === 1, at: '[data-i="1"]' },
      { t: { de: 'Schau auf den Zimmerstatus: „Schmutzig“. Darum nicht einchecken, sondern „Zur Warteschlange“.', en: 'Look at the room status: "Schmutzig" (dirty). So don\'t check in – use "Add to queue".' }, ok: s => s.panel === 'queue', at: '[data-a="q"]' },
      { t: { de: 'Bestätige mit „Setzen“. Housekeeping macht das Zimmer jetzt zuerst.', en: 'Confirm with "Set". Housekeeping now does this room first.' }, ok: s => !!s.g[1].q, at: '[data-a="set"]' },
    ],
    ok: s => s.g[1].q && s.g[1].st === 'arr' },
  { id: 't3', title: { de: 'Lena Weber in Zimmer 307 umziehen', en: 'Move Lena Weber to room 307' }, tab: 'in',
    brief: { de: 'Lena (Zimmer 305) beschwert sich über Lärm. Zieh sie in Zimmer 307 um.', en: 'Lena (room 305) complains about noise. Move her to room 307.' },
    hint: { de: 'Reiter Im Haus, Zimmerwechsel. Zuerst den Schalter „Do Not Move“ prüfen.', en: 'In house tab, Room change. Check the Do Not Move switch first.' },
    steps: [
      { t: { de: 'Öffne den Reiter „Im Haus“.', en: 'Open the "In house" tab.' }, ok: s => s.tab === 'in', at: '[data-tab="in"]' },
      { t: { de: 'Tippe auf Lena Weber.', en: 'Tap Lena Weber.' }, ok: s => s.sel === 2, at: '[data-i="2"]' },
      { t: { de: 'Wähle „Zimmerwechsel“.', en: 'Choose "Room change".' }, ok: s => s.panel === 'move', at: '[data-a="mv"]' },
      { t: { de: 'Schalte „Do Not Move“ aus – sonst blockiert das System den Umzug.', en: 'Switch off "Do Not Move" – otherwise the system blocks the move.' }, ok: s => s.f.dnm === false, at: '#sim-dnm' },
      { t: { de: 'Wähle Zimmer 307.', en: 'Choose room 307.' }, ok: s => s.f.room === '307', at: '#sim-room' },
      { t: { de: 'Tippe auf „Zuweisen“.', en: 'Tap "Assign".' }, ok: s => s.g[2].room === 307, at: '[data-a="assign"]' },
    ],
    ok: s => s.g[2].room === 307 },
  { id: 't4', title: { de: 'Paul Horvat auschecken', en: 'Check out Paul Horvat' }, tab: 'dep',
    brief: { de: 'Paul reist heute ab. Rechne sein Folio mit Karte ab und schick die Rechnung per E-Mail.', en: 'Paul leaves today. Settle his folio by card and email the invoice.' },
    hint: { de: 'Reiter Abreisen, Auschecken, Karte wählen, „Rechnung per E-Mail“ anhaken, Begleichung und Auschecken.', en: 'Departures tab, Check out, choose Card, tick Email invoice, Settle and check out.' },
    steps: [
      { t: { de: 'Öffne den Reiter „Abreisen“.', en: 'Open the "Departures" tab.' }, ok: s => s.tab === 'dep', at: '[data-tab="dep"]' },
      { t: { de: 'Tippe auf Paul Horvat.', en: 'Tap Paul Horvat.' }, ok: s => s.sel === 3, at: '[data-i="3"]' },
      { t: { de: 'Tippe auf „Auschecken“ und schau dir den Folio-Betrag an.', en: 'Tap "Check out" and look at the folio total.' }, ok: s => s.panel === 'bill', at: '[data-a="co"]' },
      { t: { de: 'Wähle den Zahlweg „Karte“.', en: 'Choose the payment method "Card".' }, ok: s => s.f.pay === 'Card', at: '#sim-pay' },
      { t: { de: 'Hake „Rechnung per E-Mail“ an.', en: 'Tick "Email invoice".' }, ok: s => s.f.mail === true, at: '#sim-mail' },
      { t: { de: 'Tippe auf „Begleichung und Auschecken“: Der Saldo geht auf 0,00 €, dann wird ausgecheckt.', en: 'Tap "Settle and check out": the balance goes to € 0.00, then the guest is checked out.' }, ok: s => s.g[3].st === 'out', at: '[data-a="settle"]' },
    ],
    ok: s => s.g[3].st === 'out' && s.g[3].pay === 'Card' && s.g[3].mail },
];
const PR_GUIDED_KEY = 'hh.practice.guided';
const prGuided = () => { try { return localStorage.getItem(PR_GUIDED_KEY) !== '0'; } catch { return true; } };
const prStars = n => `<span class="sc-stars">${[1, 2, 3].map(i => `<i class="${n >= i ? 'on' : ''}">★</i>`).join('')}</span>`;

route('practice', async (page, a, b, c) => {
  if (a === 'drill' && b === 'new') return drEdit(page, null);
  if (a === 'drill' && b && c === 'edit') return drEdit(page, b);
  if (a === 'drill' && b) return drPlay(page, b);
  if (a === 'team') return prTeam(page);
  const [mineSim, dr] = await Promise.all([GET('/api/practice/mine').catch(() => ({})), GET('/api/drills').catch(() => ({ list: [], mayEdit: false }))]);
  const done = S.me.practice || {};
  const simDone = PRACTICE.filter(p => done[p.id]).length, drDone = dr.list.filter(x => x.done).length;
  page.innerHTML = `<div class="page pr">
    <section class="kb-hero pr-hero">
      <div class="kb-hero-art">${obxCoverArt('', 'shiji practice')}</div>
      <div class="kb-hero-txt">
        <div class="row between kb-hero-top"><p class="obx-kicker">${t('Starter kit · Shiji')}</p>
          ${can('people.view') ? `<a class="btn sm" href="#/practice/team">${t('Team overview')}</a>` : ''}</div>
        <h1>${t('Practice screen')}</h1>
        <p>${t('Learn Shiji step by step. First on the practice screen with fictional guests, then in the real Shiji test system. Nothing here touches real hotel data.')}</p>
        <div class="lx-prog sc-prog"><div class="obx-bar"><i style="width:${pct(simDone + drDone, PRACTICE.length + dr.list.length)}%"></i></div><span>${t('{0} of {1} done', simDone + drDone, PRACTICE.length + dr.list.length)}</span></div>
      </div>
    </section>
    <div class="row between pr-sec"><h2>${t('1 · On the practice screen')}</h2>
      <label class="toggle pr-mode"><input type="checkbox" id="pr-guided" ${prGuided() ? 'checked' : ''}> ${t('Guide me step by step')}</label></div>
    <div class="pr-grid">${PRACTICE.map((p, i) => { const m = mineSim[p.id]; return `<button type="button" class="pr-card ${done[p.id] ? 'done' : ''}" data-task="${p.id}">
      <span class="pr-n">${done[p.id] ? '✓' : i + 1}</span>
      <span class="grow"><b>${esc(L(p.title))}</b><span class="muted small">${esc(L(p.brief))}</span>
        <span class="pr-meta">${t('{0} steps', p.steps.length)}${m ? ` · ${prStars(m.best)}` : ''}${m?.alone ? ` · <span class="pill ok">${t('Can do it alone')}</span>` : ''}</span></span>
      <span class="pr-go">${done[p.id] ? t('Practise again') : t('Start')} →</span></button>`; }).join('')}</div>
    <div id="sim" class="section"></div>
    <div class="row between pr-sec"><h2>${t('2 · In the real Shiji test system')}</h2>
      ${dr.mayEdit ? `<span class="row" style="gap:6px"><button class="btn sm" id="dr-starter">${t('Add starter exercises')}</button><a class="btn sm primary" href="#/practice/drill/new">+ ${t('New exercise')}</a></span>` : ''}</div>
    <p class="muted pr-note">${S.settings.shijiUrl ? t('Open the Shiji test system next to this page and follow the steps. At the end there is one question to check yourself.') : t('Your hotel has not added a link to the Shiji test system yet. Ask your trainer – you can still read the steps.')}</p>
    ${dr.list.length ? `<div class="sc-grid">${dr.list.map((x, i) => `<a class="sc-card" href="#/practice/drill/${x.id}">
      <div class="sc-art obx-art">${obxArt(x.id, KB_TYPES[(i + 2) % 4], L(x.title), { hint: 'shiji practice' })}${x.stars ? `<span class="sc-best">${prStars(x.stars)}</span>` : ''}</div>
      <div class="sc-b"><span class="obx-kicker">${t('Shiji test system')}</span><h3>${esc(L(x.title))}</h3><p>${esc(mdPlain(L(x.goal), 120))}</p>
        <div class="sc-meta">${scLevel(x.level)}<span>${OBX_I.clock}${t('~{0} min', x.mins)}</span><span>${t('{0} steps', x.steps)}</span></div></div>
      <span class="sc-go">${x.done ? t('Do it again') : x.tries ? t('Try again') : t('Start')} →</span></a>`).join('')}</div>` : emptyState(t('No exercises yet'), dr.mayEdit ? t('Add the starter exercises or write your own.') : '')}
  </div>`;
  $('#pr-guided').onchange = e => { try { localStorage.setItem(PR_GUIDED_KEY, e.target.checked ? '1' : '0'); } catch {} if (SIM) { SIM.guided = e.target.checked; simDraw(SIM); } };
  $$('[data-task]', page).forEach(btn => btn.onclick = () => simStart(PRACTICE.find(p => p.id === btn.dataset.task)));
  if (dr.mayEdit) $('#dr-starter').onclick = act(async () => { const r = await POST('/api/drills/starter'); toast(r.added || r.updated ? t('{0} starter exercises added, {1} updated', r.added, r.updated || 0) : t('All starter exercises are already there')); if (r.added || r.updated) router(); });
  SIM = null;
});

/* ---------------- the simulator ---------------- */
let SIM = null;
function simStart(task) {
  const st = SIM = { task, tab: task.tab, sel: null, panel: null, msg: null, done: false, guided: prGuided(), step: 0, mistakes: 0, hints: 0, hinted: false, show: false, t0: Date.now(),
    f: { room: '', dnm: true, pay: '', mail: false },
    g: [{ n: 'Anna Berger', room: 214, st: 'arr', rs: 'clean' }, { n: 'Marko Novak', room: 118, st: 'arr', rs: 'dirty' },
      { n: 'Lena Weber', room: 305, st: 'in', rs: 'clean', dnm: true }, { n: 'Paul Horvat', room: 222, st: 'dep', rs: 'clean', bal: 184 }] };
  $$('.pr-card').forEach(c => c.classList.toggle('on', c.dataset.task === task.id));
  simDraw(st);
  $('#sim').scrollIntoView({ behavior: 'smooth' });
}
/** move on past every step whose check is now true (steps stay done once reached) */
function simAdvance(st) {
  while (st.step < st.task.steps.length && st.task.steps[st.step].ok(st)) { st.step++; st.show = false; }
}

function simDraw(st) {
  simAdvance(st);
  const tabs = { arr: t('Arrivals'), in: t('In house'), dep: t('Departures') };
  const rows = st.g.map((g, i) => ({ g, i })).filter(x => x.g.st === st.tab);
  const g = st.sel !== null ? st.g[st.sel] : null;
  let panel = `<p class="muted" style="margin:0">${t('Select a guest to see the actions.')}</p>`;
  if (g) {
    panel = `<b>${esc(g.n)}</b><span class="muted">${t('Room')} ${g.room}</span>`;
    if (st.panel === 'key') panel += `<p style="margin:0">${t('Create the key card for the guest.')}</p><button class="btn primary sm" data-a="key">${t('Make key')}</button>`;
    else if (st.panel === 'queue') panel += `<p style="margin:0">${t('Add to the queue and notify the guest when the room is ready?')}</p><button class="btn primary sm" data-a="set">${t('Set')}</button>`;
    else if (st.panel === 'move') panel += `<label class="f"><span>${t('Choose a room')}</span><select id="sim-room"><option value="">—</option>${[['307', '307'], ['309', `309 (${t('dirty')})`], ['311', '311']].map(([v, l]) => `<option value="${v}" ${st.f.room === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <label class="toggle"><input type="checkbox" id="sim-dnm" ${st.f.dnm ? 'checked' : ''}> Do Not Move</label><button class="btn primary sm" data-a="assign">${t('Assign')}</button>`;
    else if (st.panel === 'bill') panel += `<p style="margin:0">${t('Folio total')}: € ${g.bal}</p><select id="sim-pay"><option value="">${t('Payment method…')}</option>${[['Cash', t('Cash')], ['Card', t('Card')], ['Open', t('Open account')]].map(([v, l]) => `<option value="${v}" ${st.f.pay === v ? 'selected' : ''}>${l}</option>`).join('')}</select>
      <label class="toggle"><input type="checkbox" id="sim-mail" ${st.f.mail ? 'checked' : ''}> ${t('Email invoice')}</label><button class="btn primary sm" data-a="settle">${t('Settle and check out')}</button>`;
    else if (g.st === 'arr') panel += `<button class="btn primary sm" data-a="ci">${t('Check in')}</button><button class="btn sm" data-a="q">${t('Add to queue')}</button>`;
    else if (g.st === 'in') panel += `<button class="btn sm" data-a="mv">${t('Room change')}</button>`;
    else if (g.st === 'dep') panel += `<button class="btn primary sm" data-a="co">${t('Check out')}</button>`;
  }
  const steps = st.task.steps, cur = steps[st.step];
  const guide = st.done ? '' : st.guided ? `<div class="pr-guide">
      <ol class="pr-steps">${steps.map((s, i) => `<li class="${i < st.step ? 'ok' : i === st.step ? 'now' : ''}"><span class="pr-dot">${i < st.step ? '✓' : i + 1}</span><span>${esc(L(s.t))}</span></li>`).join('')}</ol>
      ${cur ? `<button type="button" class="btn sm" id="sim-show">👆 ${t('Show me where')}</button>` : ''}</div>`
    : `<div class="card pr-alone"><b>${t('Your task')}:</b> ${esc(L(st.task.brief))}
      <details id="sim-hint" ${st.hinted ? 'open' : ''}><summary class="muted small">${t('Show a hint')}</summary>${esc(L(st.task.hint))}</details></div>`;
  const secs = Math.round((Date.now() - st.t0) / 1000);
  const result = st.done ? `<div class="pr-result ${st.res?.stars === 3 ? 'top' : ''}">
      <div class="pr-res-top">${prStars(st.res?.stars || 0)}<b>${t('Task completed. Well done!')}</b></div>
      <p class="muted">${t('{0} mistakes · {1} hints · {2}', st.mistakes, st.hints, secs < 60 ? t('{0} sec', secs) : t('{0} min', Math.round(secs / 60)))}${st.guided ? ' · ' + t('with guidance') : ' · ' + t('on your own')}</p>
      <p>${st.res?.stars === 3 && !st.guided ? t('Perfect – you can do this alone now.') : st.guided ? t('Next step: switch off the guidance and try it on your own.') : t('Try it once more – fewer mistakes and hints give more stars.')}</p>
      <div class="row"><button class="btn" id="sim-again">↻ ${t('Practise again')}</button>${PRACTICE[PRACTICE.indexOf(st.task) + 1] ? `<button class="btn primary" id="sim-next">${t('Next task')} →</button>` : ''}</div></div>` : '';
  $('#sim').innerHTML = `<div class="row between"><h2>${esc(L(st.task.title))}</h2><span class="muted small">${st.guided ? t('Step {0} of {1}', Math.min(st.step + 1, steps.length), steps.length) : t('On your own')}</span></div>
    ${st.guided && !st.done ? `<p class="pr-brief">${esc(L(st.task.brief))}</p>` : ''}
    ${guide}
    <div class="sim"><div class="sim-head">${t('Reception dashboard')} · ${t('Training house')}</div><div class="sim-warn">${t('Training mode: your actions do not change live data.')}</div>
      <div style="padding:10px 12px;border-bottom:1px solid var(--line)"><div class="tabs">${Object.entries(tabs).map(([k, l]) => `<button data-tab="${k}" class="${st.tab === k ? 'on' : ''}">${l}</button>`).join('')}</div></div>
      <div class="sim-body"><div><table><tr><th>${t('Guest')}</th><th>${t('Room')}</th><th>${t('Room status')}</th></tr>
        ${rows.map(x => `<tr class="r ${st.sel === x.i ? 's' : ''}" data-i="${x.i}"><td>${esc(x.g.n)}${x.g.q ? ` <span class="pill warn">${t('Queue')}</span>` : ''}</td><td>${x.g.room}</td><td>${x.g.rs === 'dirty' ? 'Schmutzig' : 'Sauber'}</td></tr>`).join('') || `<tr><td colspan="3" class="muted">${t('No guests in this list.')}</td></tr>`}
      </table></div><div class="sim-panel">${panel}</div></div></div>
    ${st.msg ? `<div class="explain ${st.msg.ok ? 'ok' : 'bad'}">${esc(st.msg.text)}</div>` : ''}
    ${result}
    <div class="row" style="margin-top:10px"><button class="btn" id="sim-reset">${t('Reset task')}</button></div>`;
  const re = () => simDraw(st);
  $$('#sim [data-tab]').forEach(b => b.onclick = () => { st.tab = b.dataset.tab; st.sel = null; st.panel = null; st.msg = null; re(); });
  $$('#sim [data-i]').forEach(r => r.onclick = () => { st.sel = +r.dataset.i; st.panel = null; st.msg = null; re(); });
  $('#sim-reset').onclick = () => simStart(st.task);
  $$('#sim [data-a]').forEach(b => b.onclick = () => simAct(st, b.dataset.a));
  const field = (sel, k, v) => { const el = $(sel); if (el) el.onchange = () => { st.f[k] = v(el); st.msg = null; re(); }; };
  field('#sim-room', 'room', el => el.value); field('#sim-dnm', 'dnm', el => el.checked);
  field('#sim-pay', 'pay', el => el.value); field('#sim-mail', 'mail', el => el.checked);
  $('#sim-show') && ($('#sim-show').onclick = () => { if (!st.show) st.hints++; st.show = true; re(); });
  $('#sim-hint') && ($('#sim-hint').ontoggle = e => { if (e.target.open && !st.hinted) { st.hinted = true; st.hints++; } });
  $('#sim-again') && ($('#sim-again').onclick = () => simStart(st.task));
  $('#sim-next') && ($('#sim-next').onclick = () => simStart(PRACTICE[PRACTICE.indexOf(st.task) + 1]));
  if (st.show && cur && !st.done) { const el = $('#sim ' + cur.at); if (el) { (el.closest('label') || el).classList.add('sim-pulse'); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } }
}

function simAct(st, a) {
  if (st.done) return;
  const g = st.g[st.sel];
  const fail = text => { st.mistakes++; st.msg = { ok: false, text }; simDraw(st); };
  st.msg = null;
  if (a === 'ci') { if (g.rs !== 'clean') return fail(t('Room {0} is “Schmutzig”. A guest can only be checked in when the room is “Sauber” or “Inspiziert”. Add the guest to the queue instead.', g.room)); st.panel = 'key'; }
  else if (a === 'key') { g.st = 'in'; g.key = 1; st.panel = null; st.sel = null; }
  else if (a === 'q') { if (g.rs === 'clean') return fail(t('The room is clean, so no queue is needed. Check the guest in.')); st.panel = 'queue'; }
  else if (a === 'set') { g.q = 1; st.panel = null; }
  else if (a === 'mv') st.panel = 'move';
  else if (a === 'assign') {
    if (st.f.dnm) return fail(t('“Do Not Move” is active. Switch it off before you assign a new room.'));
    if (!st.f.room) return fail(t('Choose a room first.'));
    if (st.f.room !== '307') return fail(t('Lena should move to room 307. Room 309 is still dirty.'));
    g.dnm = false; g.room = parseInt(st.f.room); st.panel = null;
  }
  else if (a === 'co') st.panel = 'bill';
  else if (a === 'settle') {
    if (!st.f.pay) return fail(t('Choose a payment method (Zahlweg) first.'));
    if (st.task.id === 't4' && (st.f.pay !== 'Card' || !st.f.mail)) return fail(t('Paul wants to pay by card and receive the invoice by email.'));
    g.pay = st.f.pay; g.mail = st.f.mail; g.st = 'out'; st.panel = null; st.sel = null;
  }
  // doing something that belongs to another task (e.g. checking in Anna during Paul's task) is fine, it just does not count
  if (st.task.ok(st)) {
    st.done = true; st.step = st.task.steps.length;
    const secs = Math.round((Date.now() - st.t0) / 1000);
    st.res = { stars: st.mistakes + st.hints === 0 ? 3 : st.mistakes + st.hints <= 2 ? 2 : 1 };
    POST('/api/practice/' + st.task.id, { mistakes: st.mistakes, hints: st.hints, secs, guided: st.guided }).then(p => {
      const { _result, ...done } = p; S.me.practice = done; if (_result) { st.res = _result; if (SIM === st) simDraw(st); }
      if (_result?.stars === 3) obConfetti();
    }).catch(() => {});
  }
  simDraw(st);
}

/* ---------------- exercises in the real Shiji test system ---------------- */
async function drPlay(page, did) {
  const dr = await GET('/api/drills/' + did);
  const url = S.settings.shijiUrl;
  let i = -1, stuck = new Set(), answer = null;
  const head = () => `<div class="row between sc-top"><a class="muted small" href="#/practice">← ${t('Practice screen')}</a>
    <span class="row" style="gap:6px">${url ? `<a class="btn sm" href="${esc(url)}" target="_blank" rel="noopener">${t('Open Shiji test system')} ↗</a>` : ''}${dr.mayEdit ? `<a class="btn sm ghost" href="#/practice/drill/${dr.id}/edit">${t('Edit')}</a>` : ''}</span></div>`;
  const intro = () => {
    page.innerHTML = `<div class="page sc-play dr">${head()}
      <div class="sc-stage"><div class="sc-stage-art obx-art">${obxArt(dr.id, 'course', L(dr.title), { hint: 'shiji practice' })}</div>
        <div class="sc-stage-b"><span class="obx-kicker">${scLevel(dr.level)} · ${t('~{0} min', dr.mins)} · ${t('{0} steps', dr.steps.length)}</span><h1>${esc(L(dr.title))}</h1>
          <div class="sc-scene"><b>${t('Your goal')}</b><p>${esc(L(dr.goal))}</p></div>
          <p class="muted">${url ? t('Open the Shiji test system in a second window and log in with your training user. Do each step there, then tap "Done".') : t('Your hotel has not added a link to the Shiji test system yet. Ask your trainer – you can still read the steps.')}</p>
          <p class="muted small">${t('Buttons can be named a little differently in your hotel. Your trainer can change these steps.')}</p>
          <button class="btn primary lg" id="dr-go">${t("Let's go")} →</button></div></div></div>`;
    $('#dr-go').onclick = () => { i = 0; step(); };
  };
  const step = () => {
    const s = dr.steps[i];
    page.innerHTML = `<div class="page sc-play dr">${head()}
      <div class="obx-bar sc-bar"><i style="width:${pct(i, dr.steps.length + 1)}%"></i></div>
      <div class="dr-step">
        <span class="obx-kicker">${t('Step {0} of {1}', i + 1, dr.steps.length)}</span>
        <div class="dr-do"><span class="dr-num">${i + 1}</span><p>${esc(L(s.do))}</p></div>
        ${L(s.see) ? `<div class="dr-see"><b>${t('You should now see')}</b><p>${esc(L(s.see))}</p></div>` : ''}
        <div id="dr-hint">${stuck.has(i) && L(s.hint) ? `<div class="dr-hint"><b>💡 ${t('Hint')}</b><p>${esc(L(s.hint))}</p></div>` : ''}</div>
        <div class="row dr-act">${i > 0 ? `<button class="btn" id="dr-back">← ${t('Back')}</button>` : ''}
          ${L(s.hint) && !stuck.has(i) ? `<button class="btn" id="dr-stuck">${t("I'm stuck")}</button>` : ''}<span class="grow"></span>
          <button class="btn primary" id="dr-next">✓ ${t('Done')} – ${i + 1 < dr.steps.length ? t('next step') : t('check yourself')}</button></div>
      </div></div>`;
    $('#dr-back') && ($('#dr-back').onclick = () => { i--; step(); });
    $('#dr-stuck') && ($('#dr-stuck').onclick = () => { stuck.add(i); step(); });
    $('#dr-next').onclick = () => { i++; i < dr.steps.length ? step() : check(); };
    $('#dr-next').focus({ preventScroll: true });
  };
  const check = () => {
    page.innerHTML = `<div class="page sc-play dr">${head()}
      <div class="obx-bar sc-bar"><i style="width:95%"></i></div>
      <div class="sc-step"><span class="obx-kicker">${t('Check yourself')}</span>
        <div class="sc-bubble">${esc(L(dr.check.q))}</div>
        <div class="sc-choices" style="margin-top:14px">${dr.check.options.map((o, k) => `<button type="button" class="sc-ch" data-k="${k}"><span class="sc-ch-n">${'ABCDE'[k]}</span><span class="grow">${esc(L(o))}</span></button>`).join('')}</div>
        <div id="dr-fb"></div>
        <div class="row" style="margin-top:12px"><button class="btn ghost sm" id="dr-back">← ${t('Back to the steps')}</button></div></div></div>`;
    $('#dr-back').onclick = () => { i = dr.steps.length - 1; step(); };
    $$('.sc-ch', page).forEach(b => b.onclick = act(async () => {
      answer = +b.dataset.k;
      $$('.sc-ch', page).forEach(x => x.disabled = true);
      const r = await POST(`/api/drills/${dr.id}/finish`, { answer, stuck: stuck.size });
      result(r);
    }));
  };
  const result = r => {
    page.innerHTML = `<div class="page sc-play dr">${head()}
      <div class="sc-result"><div class="sc-score ${r.stars === 3 ? 'top' : ''}"><span>${r.right ? '✓' : '✕'}</span>${prStars(r.stars)}</div>
        <h2>${r.right ? t('Right – exercise done!') : t('Not quite.')}</h2>
        <div class="sc-choices">${dr.check.options.map((o, k) => `<div class="sc-ch ${k === r.right_answer ? 'ok' : k === answer ? 'no' : 'dim'}"><span class="sc-ch-n">${'ABCDE'[k]}</span><span class="grow">${esc(L(o))}</span></div>`).join('')}</div>
        ${L(r.explain) ? `<div class="sc-fb ${r.right ? 'ok' : 'no'}"><p>${esc(L(r.explain))}</p></div>` : ''}
        <p class="muted">${stuck.size ? t('You needed {0} hints. Do it again without hints for 3 stars.', stuck.size) : r.right ? t('No hints needed – great.') : ''}</p>
        <div class="row sc-res-act"><button class="btn" id="dr-again">↻ ${t('Do it again')}</button><a class="btn primary" href="#/practice">${t('All exercises')} →</a></div></div></div>`;
    if (r.stars === 3) obConfetti();
    $('#dr-again').onclick = () => { stuck = new Set(); answer = null; i = 0; step(); };
  };
  intro();
}

async function drEdit(page, did) {
  const dr = did ? await GET('/api/drills/' + did + '?edit=1') : null;
  const x = dr ? JSON.parse(JSON.stringify(dr)) : { title: '', goal: '', level: 1, mins: 5, steps: [{ do: '', hint: '', see: '' }], check: { q: '', options: ['', ''], right: -1, explain: '' } };
  const read = () => {
    x.title = setL(x.title, $('#de-title').value.trim()); x.goal = setL(x.goal, $('#de-goal').value.trim());
    x.level = +$('#de-lvl').value; x.mins = +$('#de-min').value || 5;
    $$('.de-step', page).forEach((row, k) => { const s = x.steps[k];
      s.do = setL(s.do, $('[data-f=do]', row).value.trim()); s.hint = setL(s.hint, $('[data-f=hint]', row).value.trim()); s.see = setL(s.see, $('[data-f=see]', row).value.trim()); });
    x.check.q = setL(x.check.q, $('#de-q').value.trim()); x.check.explain = setL(x.check.explain, $('#de-ex').value.trim());
    $$('.de-opt', page).forEach((row, k) => { x.check.options[k] = setL(x.check.options[k], $('input[type=text]', row).value.trim()); });
    x.check.right = +($('input[name=de-right]:checked', page)?.value ?? -1);
  };
  const draw = () => {
    page.innerHTML = `<div class="page sc-edit"><a class="muted small" href="#/practice${dr ? '/drill/' + dr.id : ''}">← ${t('Back')}</a>
      <div class="page-head"><div><h1>${dr ? t('Edit exercise') : t('New exercise')}</h1><p>${t('Write the steps exactly as they work in your Shiji test system. One action per step; add a hint for people who get stuck.')}</p></div></div>
      <div class="card stack">
        <label class="f"><span>${t('Title')}</span><input type="text" id="de-title" value="${esc(Lonly(x.title))}"></label>
        <label class="f"><span>${t('Goal (what the person can do afterwards)')}</span><textarea id="de-goal" rows="2">${esc(Lonly(x.goal))}</textarea></label>
        <div class="form-grid"><label class="f"><span>${t('Level')}</span><select id="de-lvl">${[1, 2, 3].map(l => `<option value="${l}" ${l === x.level ? 'selected' : ''}>${t(['', 'Easy', 'Medium', 'Hard'][l])}</option>`).join('')}</select></label>
          <label class="f"><span>${t('Minutes')}</span><input type="number" id="de-min" min="1" max="60" value="${x.mins}"></label></div>
      </div>
      ${x.steps.map((s, k) => `<div class="card stack de-step">
        <div class="row between"><h3>${t('Step {0}', k + 1)}</h3>${x.steps.length > 1 ? `<button class="btn ghost sm danger" data-rm="${k}">${t('Remove step')}</button>` : ''}</div>
        <label class="f"><span>${t('What to do')}</span><textarea data-f="do" rows="2">${esc(Lonly(s.do))}</textarea></label>
        <div class="form-grid"><label class="f"><span>${t('Hint if stuck')}</span><input type="text" data-f="hint" value="${esc(Lonly(s.hint))}"></label>
          <label class="f"><span>${t('What you should see afterwards')}</span><input type="text" data-f="see" value="${esc(Lonly(s.see))}"></label></div></div>`).join('')}
      ${x.steps.length < 15 ? `<button class="btn" id="de-add">+ ${t('Step')}</button>` : ''}
      <div class="card stack" style="margin-top:14px"><h3>${t('Check question at the end')}</h3>
        <label class="f"><span>${t('Question')}</span><input type="text" id="de-q" value="${esc(Lonly(x.check.q))}"></label>
        <div class="stack">${x.check.options.map((o, k) => `<div class="row de-opt"><label class="row" title="${esc(t('Right answer'))}"><input type="radio" name="de-right" value="${k}" ${x.check.right === k ? 'checked' : ''}> ${'ABCDE'[k]}</label>
          <input type="text" class="grow" value="${esc(Lonly(o))}" placeholder="${esc(t('Answer'))}">${x.check.options.length > 2 ? `<button class="btn ghost sm" data-rmo="${k}">✕</button>` : ''}</div>`).join('')}</div>
        <div class="row">${x.check.options.length < 5 ? `<button class="btn sm" id="de-addo">+ ${t('Answer')}</button>` : ''}<span class="muted small">${t('Tick the right answer.')}</span></div>
        <label class="f"><span>${t('Explanation (shown after answering)')}</span><textarea id="de-ex" rows="2">${esc(Lonly(x.check.explain))}</textarea></label></div>
      <div class="sticky-save row">${dr ? `<button class="btn danger" id="de-del">${t('Delete')}</button>` : ''}<span class="grow"></span><button class="btn primary" id="de-save">${t('Save')}</button></div></div>`;
    $$('[data-rm]', page).forEach(b => b.onclick = () => { read(); x.steps.splice(+b.dataset.rm, 1); draw(); });
    $$('[data-rmo]', page).forEach(b => b.onclick = () => { read(); const k = +b.dataset.rmo; x.check.options.splice(k, 1); if (x.check.right === k) x.check.right = -1; else if (x.check.right > k) x.check.right--; draw(); });
    $('#de-add') && ($('#de-add').onclick = () => { read(); x.steps.push({ do: '', hint: '', see: '' }); draw(); $$('.de-step', page).pop()?.scrollIntoView({ block: 'center' }); });
    $('#de-addo') && ($('#de-addo').onclick = () => { read(); x.check.options.push(''); draw(); });
    $('#de-save').onclick = act(async () => { read(); const r = dr ? await PUT('/api/drills/' + dr.id, x) : await POST('/api/drills', x); toast(t('Saved')); location.hash = '#/practice/drill/' + r.id; });
    $('#de-del') && ($('#de-del').onclick = act(async () => { if (await confirmBox(t('Delete this exercise?'), t('“{0}” and everyone\'s results will be removed.', L(x.title)))) { await DEL('/api/drills/' + dr.id); location.hash = '#/practice'; } }));
  };
  draw();
}

/* ---------------- trainers: who has practised what ---------------- */
async function prTeam(page) {
  const d = await GET('/api/practice/team');
  const cell = v => v == null ? '<td class="pr-c">–</td>' : v === 0 ? `<td class="pr-c"><span class="pr-no">✕</span></td>` : `<td class="pr-c">${prStars(v)}</td>`;
  page.innerHTML = `<div class="page"><a class="muted small" href="#/practice">← ${t('Practice screen')}</a>
    <div class="page-head"><div><h1>${t('Shiji practice – team')}</h1><p>${t('Best result per person. Fewest done first, so you see who needs a hand.')} ${t('✕ = answered the check question wrong, – = not tried yet.')}</p></div></div>
    ${d.rows.length ? `<div class="card pr-team"><table class="tbl"><thead><tr><th>${t('Name')}</th>${d.sim.map(s => `<th class="pr-c" title="${esc(L(PRACTICE.find(p => p.id === s)?.title))}">${t('Screen')} ${s.slice(1)}</th>`).join('')}${d.drills.map((x, k) => `<th class="pr-c" title="${esc(L(x.title))}">${t('Shiji')} ${k + 1}</th>`).join('')}<th>${t('Done')}</th></tr></thead>
      <tbody>${d.rows.map(r => `<tr><td><b>${esc(r.name)}</b><div class="muted small">${esc(r.department)}</div></td>${d.sim.map(s => r.sim[s] ? cell(r.sim[s]) : '<td class="pr-c">–</td>').join('')}${d.drills.map(x => cell(r.drills[x.id])).join('')}<td><b>${r.done}</b> / ${d.sim.length + d.drills.length}</td></tr>`).join('')}</tbody></table></div>
      <div class="card"><h3>${t('Legend')}</h3><ol class="small">${d.sim.map(s => `<li>${t('Screen')} ${s.slice(1)}: ${esc(L(PRACTICE.find(p => p.id === s)?.title))}</li>`).join('')}${d.drills.map((x, k) => `<li>${t('Shiji')} ${k + 1}: ${esc(L(x.title))}</li>`).join('')}</ol></div>`
      : emptyState(t('Nobody here can use the practice screen yet'), '')}</div>`;
}

/* ---------------- LIVE SHIJI (test system) ---------------- */
route('live', async page => {
  const url = S.settings.shijiUrl;
  if (!url) return (location.hash = '#/home');
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>${t('Live Shiji (test system)')}</h1><p>${t('Practise in the real Shiji test system. Log in on the Shiji page with your own training user. Never type passwords into this training platform.')}</p></div>
      <a class="btn primary" href="${esc(url)}" target="_blank" rel="noopener">${t('Open Shiji in a new window')}</a></div>
    <iframe src="${esc(url)}" title="Shiji" style="width:100%;height:72vh;border:1px solid var(--line);border-radius:10px;background:#fff"></iframe>
    <p class="muted small">${t('If the frame stays blank, Shiji does not allow embedding. Use the new window, or ask Shiji support to allow this website as a frame parent.')}</p></div>`;
});
