/* Practice screen: a simplified copy of the Shiji reception dashboard with fictional guests,
   and the Live Shiji page (link to the hotel's Shiji test system). */

const PRACTICE = [
  { id: 't1', title: { de: 'Anna Berger einchecken', en: 'Check in Anna Berger' }, tab: 'arr',
    brief: { de: 'Anna Berger reist heute an. Checke sie ein und erstelle die Schlüsselkarte.', en: 'Anna Berger arrives today. Check her in and create her key card.' },
    hint: { de: 'Reiter Anreisen, Anna wählen, Einchecken, dann Schlüsselkarte erstellen.', en: 'Arrivals tab, select Anna, Check in, then Create key card.' },
    ok: s => s.g[0].st === 'in' && s.g[0].key },
  { id: 't2', title: { de: 'Ein Zimmer, das nicht fertig ist', en: 'Handle a room that is not ready' }, tab: 'arr',
    brief: { de: 'Marko Novak ist angereist, aber Zimmer 118 ist schmutzig. Sorge dafür, dass er das erste fertige Zimmer bekommt.', en: 'Marko Novak has arrived but room 118 is dirty. Make sure he gets the first finished room.' },
    hint: { de: 'Nicht einchecken. Zur Warteschlange hinzufügen, dann Setzen.', en: 'Do not check him in. Use Add to queue, then Set.' },
    ok: s => s.g[1].q && s.g[1].st === 'arr' },
  { id: 't3', title: { de: 'Lena Weber in Zimmer 307 umziehen', en: 'Move Lena Weber to room 307' }, tab: 'in',
    brief: { de: 'Lena (Zimmer 305) beschwert sich über Lärm. Zieh sie in Zimmer 307 um.', en: 'Lena (room 305) complains about noise. Move her to room 307.' },
    hint: { de: 'Reiter Im Haus, Zimmerwechsel. Zuerst den Schalter „Do not move“ prüfen.', en: 'In house tab, Room change. Check the Do not move switch first.' },
    ok: s => s.g[2].room === 307 },
  { id: 't4', title: { de: 'Paul Horvat auschecken', en: 'Check out Paul Horvat' }, tab: 'dep',
    brief: { de: 'Paul reist heute ab. Rechne sein Folio mit Karte ab und schick die Rechnung per E-Mail.', en: 'Paul leaves today. Settle his folio by card and email the invoice.' },
    hint: { de: 'Reiter Abreisen, Auschecken, Karte wählen, „Rechnung per E-Mail“ anhaken, Begleichen und Erzeugen.', en: 'Departures tab, Check out, choose Card, tick Email invoice, Settle and generate.' },
    ok: s => s.g[3].st === 'out' && s.g[3].pay === 'Card' && s.g[3].mail },
];

route('practice', async page => {
  const done = S.me.practice || {};
  page.innerHTML = `<div class="page narrow">
    <div class="page-head"><div><h1>${t('Practice screen')}</h1><p>${t('A simplified copy of the Shiji reception dashboard with fictional guests. Nothing here touches real hotel data.')}</p></div></div>
    ${PRACTICE.map(p => `<div class="card" style="margin-bottom:10px"><div class="row between"><div><div class="row"><span class="pill ${done[p.id] ? 'ok' : ''}">${done[p.id] ? t('Done') : t('Task')}</span><b>${esc(L(p.title))}</b></div>
      <p class="muted" style="margin:6px 0 0">${esc(L(p.brief))}</p></div><button class="btn ${done[p.id] ? '' : 'primary'}" data-task="${p.id}">${done[p.id] ? t('Practise again') : t('Start')}</button></div></div>`).join('')}
    <div id="sim" class="section"></div></div>`;
  $$('[data-task]', page).forEach(b => b.onclick = () => simStart(PRACTICE.find(p => p.id === b.dataset.task)));
});

function simStart(task) {
  const st = { task, tab: task.tab, sel: null, panel: null, msg: null, done: false,
    g: [{ n: 'Anna Berger', room: 214, st: 'arr', rs: 'clean' }, { n: 'Marko Novak', room: 118, st: 'arr', rs: 'dirty' },
      { n: 'Lena Weber', room: 305, st: 'in', rs: 'clean', dnm: true }, { n: 'Paul Horvat', room: 222, st: 'dep', rs: 'clean', bal: 184 }] };
  simDraw(st);
  $('#sim').scrollIntoView({ behavior: 'smooth' });
}

function simDraw(st) {
  const tabs = { arr: t('Arrivals'), in: t('In house'), dep: t('Departures') };
  const rows = st.g.map((g, i) => ({ g, i })).filter(x => x.g.st === st.tab);
  const g = st.sel !== null ? st.g[st.sel] : null;
  let panel = `<p class="muted" style="margin:0">${t('Select a guest to see the actions.')}</p>`;
  if (g) {
    panel = `<b>${esc(g.n)}</b><span class="muted">${t('Room')} ${g.room}</span>`;
    if (st.panel === 'key') panel += `<p style="margin:0">${t('Create the key card for the guest.')}</p><button class="btn primary sm" data-a="key">${t('Create key card')}</button>`;
    else if (st.panel === 'queue') panel += `<p style="margin:0">${t('Add to the queue and notify the guest when the room is ready?')}</p><button class="btn primary sm" data-a="set">${t('Set')}</button>`;
    else if (st.panel === 'move') panel += `<label class="f"><span>${t('Choose a room')}</span><select id="sim-room"><option value="">—</option><option value="307">307</option><option value="309">309 (${t('dirty')})</option><option value="311">311</option></select></label>
      <label class="toggle"><input type="checkbox" id="sim-dnm" ${g.dnm ? 'checked' : ''}> Do not move</label><button class="btn primary sm" data-a="assign">${t('Assign')}</button>`;
    else if (st.panel === 'bill') panel += `<p style="margin:0">${t('Folio total')}: € ${g.bal}</p><select id="sim-pay"><option value="">${t('Payment method…')}</option><option value="Cash">${t('Cash')}</option><option value="Card">${t('Card')}</option><option value="Open">${t('Open account')}</option></select>
      <label class="toggle"><input type="checkbox" id="sim-mail"> ${t('Email invoice')}</label><button class="btn primary sm" data-a="settle">${t('Settle and generate')}</button>`;
    else if (g.st === 'arr') panel += `<button class="btn primary sm" data-a="ci">${t('Check in')}</button><button class="btn sm" data-a="q">${t('Add to queue')}</button>`;
    else if (g.st === 'in') panel += `<button class="btn sm" data-a="mv">${t('Room change')}</button>`;
    else if (g.st === 'dep') panel += `<button class="btn primary sm" data-a="co">${t('Check out')}</button>`;
  }
  $('#sim').innerHTML = `<h2>${esc(L(st.task.title))}</h2>
    <div class="card" style="margin:10px 0"><b>${t('Your task')}:</b> ${esc(L(st.task.brief))}<details style="margin-top:6px"><summary class="muted small" style="cursor:pointer">${t('Show a hint')}</summary>${esc(L(st.task.hint))}</details></div>
    <div class="sim"><div class="sim-head">${t('Reception dashboard')} · ${t('Training house')}</div><div class="sim-warn">${t('Training mode: your actions do not change live data.')}</div>
      <div style="padding:10px 12px;border-bottom:1px solid var(--line)"><div class="tabs">${Object.entries(tabs).map(([k, l]) => `<button data-tab="${k}" class="${st.tab === k ? 'on' : ''}">${l}</button>`).join('')}</div></div>
      <div class="sim-body"><div><table><tr><th>${t('Guest')}</th><th>${t('Room')}</th><th>${t('Room status')}</th></tr>
        ${rows.map(x => `<tr class="r ${st.sel === x.i ? 's' : ''}" data-i="${x.i}"><td>${esc(x.g.n)}${x.g.q ? ` <span class="pill warn">${t('Queue')}</span>` : ''}</td><td>${x.g.room}</td><td>${x.g.rs === 'dirty' ? 'Schmutzig' : 'Zimmer sauber'}</td></tr>`).join('') || `<tr><td colspan="3" class="muted">${t('No guests in this list.')}</td></tr>`}
      </table></div><div class="sim-panel">${panel}</div></div></div>
    ${st.msg ? `<div class="explain ${st.msg.ok ? 'ok' : 'bad'}">${esc(st.msg.text)}</div>` : ''}
    <div class="row" style="margin-top:10px"><button class="btn" id="sim-reset">${t('Reset task')}</button></div>`;
  const re = () => simDraw(st);
  $$('#sim [data-tab]').forEach(b => b.onclick = () => { st.tab = b.dataset.tab; st.sel = null; st.panel = null; st.msg = null; re(); });
  $$('#sim [data-i]').forEach(r => r.onclick = () => { st.sel = +r.dataset.i; st.panel = null; st.msg = null; re(); });
  $('#sim-reset').onclick = () => simStart(st.task);
  $$('#sim [data-a]').forEach(b => b.onclick = () => simAct(st, b.dataset.a));
}

function simAct(st, a) {
  const g = st.g[st.sel];
  const fail = text => { st.msg = { ok: false, text }; simDraw(st); };
  st.msg = null;
  if (a === 'ci') { if (g.rs !== 'clean') return fail(t('Room {0} is “Schmutzig”. A guest can only be checked in when the room is “Zimmer sauber”. Add the guest to the queue instead.', g.room)); st.panel = 'key'; }
  else if (a === 'key') { g.st = 'in'; g.key = 1; st.panel = null; st.sel = null; }
  else if (a === 'q') { if (g.rs === 'clean') return fail(t('The room is clean, so no queue is needed. Check the guest in.')); st.panel = 'queue'; }
  else if (a === 'set') { g.q = 1; st.panel = null; }
  else if (a === 'mv') st.panel = 'move';
  else if (a === 'assign') {
    const v = $('#sim-room').value;
    if ($('#sim-dnm').checked) return fail(t('“Do not move” is active. Switch it off before you assign a new room.'));
    if (!v) return fail(t('Choose a room first.'));
    g.dnm = false; g.room = parseInt(v); g.rs = v === '309' ? 'dirty' : 'clean'; st.panel = null;
  }
  else if (a === 'co') st.panel = 'bill';
  else if (a === 'settle') {
    if (!$('#sim-pay').value) return fail(t('Choose a payment method (Zahlweg) first.'));
    g.pay = $('#sim-pay').value; g.mail = $('#sim-mail').checked; g.st = 'out'; st.panel = null; st.sel = null;
  }
  if (!st.done && st.task.ok(st)) {
    st.done = true;
    st.msg = { ok: true, text: t('Task completed. Well done! It is saved in your progress.') };
    POST('/api/practice/' + st.task.id).then(p => { S.me.practice = p; }).catch(() => {});
  } else if (st.done === false && a === 'settle' && g.pay !== 'Card') {
    st.msg = { ok: false, text: t('Paul wants to pay by card and receive the invoice by email. Reset and try again.') };
  } else if (a === 'assign' && g.room !== 307) {
    st.msg = { ok: false, text: t('Lena should move to room 307. Room 309 is still dirty.') };
  }
  simDraw(st);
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
