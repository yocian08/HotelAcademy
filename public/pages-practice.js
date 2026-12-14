/* Practice: exercises done in the hotel's real Shiji test system. At the end of each exercise the person
   types the confirmation, account or room number they worked on, so a trainer can open it in the test
   system and mark the work as correct or not correct. */

const prStars = n => `<span class="sc-stars">${[1, 2, 3].map(i => `<i class="${n >= i ? 'on' : ''}">★</i>`).join('')}</span>`;
const PR_REFS = ['confirmation', 'account', 'room', 'none'];
const prRefLabel = k => ({ confirmation: t('Confirmation number'), account: t('Account number'), room: t('Room number'), none: t('No number') })[k] || t('Confirmation number');
const prRefHelp = k => ({ confirmation: t('You find it at the top of the reservation in Shiji.'), account: t('You find it on the account (profile) in Shiji.'), room: t('The room you changed in Shiji.') })[k] || '';
/** what the trainer said about the last try */
const prReview = last => !last || !last.ref ? ''
  : !last.review ? `<span class="pill">${t('Waiting for trainer check')}</span>`
  : last.review.status === 'ok' ? `<span class="pill ok">${t('Checked: correct')}</span>`
  : `<span class="pill warn">${t('Please fix')}</span>`;

/** the box with the link to the Shiji test system, tenant and where to get the login */
function prShijiBox() {
  const url = S.settings.shijiUrl, tenant = S.settings.shijiTenant;
  if (!url) return `<div class="card pr-shiji"><p class="muted">${t('Your hotel has not added a link to the Shiji test system yet. Ask your manager – you can still read the steps.')}</p></div>`;
  return `<div class="card pr-shiji">
    <div class="grow"><b>${t('Shiji test system')}</b>
      <dl class="pr-login">${tenant ? `<dt>${t('Tenant ID')}</dt><dd><code>${esc(tenant)}</code></dd>` : ''}<dt>${t('Login details')}</dt><dd>${t('Ask your manager')}</dd></dl>
      <p class="muted small">${t('This is a test system: nothing you do there changes real guests or bookings. Never type passwords into this training platform.')}</p></div>
    <a class="btn primary lg" id="pr-open" href="${esc(url)}" target="_blank" rel="noopener">${t('Test Shiji')} ↗</a></div>`;
}

route('practice', async (page, a, b, c) => {
  if (a === 'drill' && b === 'new') return drEdit(page, null);
  if (a === 'drill' && b && c === 'edit') return drEdit(page, b);
  if (a === 'drill' && b) return drPlay(page, b);
  if (a === 'team') return prTeam(page);
  const dr = await GET('/api/drills').catch(() => ({ list: [], mayEdit: false }));
  const drDone = dr.list.filter(x => x.done).length;
  page.innerHTML = `<div class="page pr">
    <section class="kb-hero pr-hero">
      <div class="kb-hero-art">${obxCoverArt('', 'shiji practice')}</div>
      <div class="kb-hero-txt">
        <div class="row between kb-hero-top"><p class="obx-kicker">${t('Starter kit · Shiji')}</p>
          ${can('people.view') ? `<a class="btn sm" href="#/practice/team">${t('Check the team')}</a>` : ''}</div>
        <h1>${t('Practice screen')}</h1>
        <p>${t('Practise in the Shiji test system. Open it next to this page and follow the steps. At the end you type the confirmation or account number, so your trainer can check your work.')}</p>
        <div class="lx-prog sc-prog"><div class="obx-bar"><i style="width:${pct(drDone, dr.list.length)}%"></i></div><span>${t('{0} of {1} done', drDone, dr.list.length)}</span></div>
      </div>
    </section>
    ${prShijiBox()}
    <div class="row between pr-sec"><h2>${t('Exercises')}</h2>
      ${dr.mayEdit ? `<span class="row" style="gap:6px"><button class="btn sm" id="dr-starter">${t('Add starter exercises')}</button><a class="btn sm primary" href="#/practice/drill/new">+ ${t('New exercise')}</a></span>` : ''}</div>
    ${dr.list.length ? `<div class="sc-grid">${dr.list.map((x, i) => `<a class="sc-card" href="#/practice/drill/${x.id}">
      <div class="sc-art obx-art">${obxArt(x.id, KB_TYPES[(i + 2) % 4], L(x.title), { hint: 'shiji practice' })}${x.stars ? `<span class="sc-best">${prStars(x.stars)}</span>` : ''}</div>
      <div class="sc-b"><span class="obx-kicker">${x.ref !== 'none' ? esc(t('Ends with: {0}', prRefLabel(x.ref))) : t('Shiji test system')}</span><h3>${esc(L(x.title))}</h3><p>${esc(mdPlain(L(x.goal), 120))}</p>
        <div class="sc-meta">${scLevel(x.level)}<span>${OBX_I.clock}${t('~{0} min', x.mins)}</span><span>${t('{0} steps', x.steps)}</span></div>
        ${prReview(x.last) ? `<div class="pr-rev">${prReview(x.last)}</div>` : ''}</div>
      <span class="sc-go">${x.last?.review?.status === 'fix' ? t('Fix and try again') : x.done ? t('Do it again') : x.tries ? t('Try again') : t('Start')} →</span></a>`).join('')}</div>` : emptyState(t('No exercises yet'), dr.mayEdit ? t('Add the starter exercises or write your own.') : '')}
  </div>`;
  if (dr.mayEdit) $('#dr-starter').onclick = act(async () => { const r = await POST('/api/drills/starter'); toast(r.added || r.updated ? t('{0} starter exercises added, {1} updated', r.added, r.updated || 0) : t('All starter exercises are already there')); if (r.added || r.updated) router(); });
});

/* ---------------- one exercise ---------------- */
async function drPlay(page, did) {
  const dr = await GET('/api/drills/' + did);
  const url = S.settings.shijiUrl, kind = dr.ref || 'confirmation';
  let i = -1, stuck = new Set(), answer = null, ref = '';
  const head = () => `<div class="row between sc-top"><a class="muted small" href="#/practice">← ${t('Practice screen')}</a>
    <span class="row" style="gap:6px">${url ? `<a class="btn sm" href="${esc(url)}" target="_blank" rel="noopener">${t('Test Shiji')} ↗</a>` : ''}${dr.mayEdit ? `<a class="btn sm ghost" href="#/practice/drill/${dr.id}/edit">${t('Edit')}</a>` : ''}</span></div>`;
  const lastNote = () => dr.last?.review?.status === 'fix' ? `<div class="sc-fb no"><b>${t('Your trainer wrote')}</b><p>${esc(dr.last.review.note)}</p><p class="muted small">${esc(dr.last.review.byName)} · ${fmtTime(dr.last.review.at)}</p></div>`
    : dr.last?.review?.status === 'ok' ? `<div class="sc-fb ok"><p>${t('Your trainer checked {0} in Shiji: correct.', esc(dr.last.ref))}</p></div>` : '';
  const intro = () => {
    page.innerHTML = `<div class="page sc-play dr">${head()}
      <div class="sc-stage"><div class="sc-stage-art obx-art">${obxArt(dr.id, 'course', L(dr.title), { hint: 'shiji practice' })}</div>
        <div class="sc-stage-b"><span class="obx-kicker">${scLevel(dr.level)} · ${t('~{0} min', dr.mins)} · ${t('{0} steps', dr.steps.length)}</span><h1>${esc(L(dr.title))}</h1>
          <div class="sc-scene"><b>${t('Your goal')}</b><p>${esc(L(dr.goal))}</p></div>
          ${lastNote()}
          ${prShijiBox()}
          <p class="muted">${t('Do each step in the Shiji test system, then tap "Done".')}${kind !== 'none' ? ' ' + esc(t('At the end you type the {0}.', prRefLabel(kind).toLowerCase())) : ''}</p>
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
        <div id="dr-hint">${stuck.has(i) && L(s.hint) ? `<div class="dr-hint"><b>${t('Hint')}</b><p>${esc(L(s.hint))}</p></div>` : ''}</div>
        <div class="row dr-act">${i > 0 ? `<button class="btn" id="dr-back">← ${t('Back')}</button>` : ''}
          ${L(s.hint) && !stuck.has(i) ? `<button class="btn" id="dr-stuck">${t("I'm stuck")}</button>` : ''}<span class="grow"></span>
          <button class="btn primary" id="dr-next">${t('Done')} – ${i + 1 < dr.steps.length ? t('next step') : t('check yourself')}</button></div>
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
        ${kind !== 'none' ? `<label class="f pr-ref"><span><b>${esc(prRefLabel(kind))}</b> ${t('(required)')}</span>
          <input type="text" id="dr-ref" maxlength="40" autocomplete="off" inputmode="${kind === 'account' ? 'text' : 'numeric'}" value="${esc(ref)}" placeholder="${esc(prRefLabel(kind))}">
          <span class="muted small">${esc(prRefHelp(kind))} ${t('Your trainer opens it in Shiji to check your work.')}</span></label>` : ''}
        <div class="sc-bubble">${esc(L(dr.check.q))}</div>
        <div class="sc-choices" style="margin-top:14px">${dr.check.options.map((o, k) => `<button type="button" class="sc-ch" data-k="${k}"><span class="sc-ch-n">${'ABCDE'[k]}</span><span class="grow">${esc(L(o))}</span></button>`).join('')}</div>
        <div id="dr-fb"></div>
        <div class="row" style="margin-top:12px"><button class="btn ghost sm" id="dr-back">← ${t('Back to the steps')}</button></div></div></div>`;
    const inp = $('#dr-ref');
    if (inp) { inp.oninput = () => { ref = inp.value; inp.classList.remove('bad'); }; inp.focus({ preventScroll: true }); }
    $('#dr-back').onclick = () => { i = dr.steps.length - 1; step(); };
    $$('.sc-ch', page).forEach(b => b.onclick = act(async () => {
      ref = inp ? inp.value.trim() : '';
      if (inp && !ref) { inp.classList.add('bad'); inp.focus(); return toast(t('Please enter the {0} first.', prRefLabel(kind).toLowerCase()), true); }
      answer = +b.dataset.k;
      $$('.sc-ch', page).forEach(x => x.disabled = true);
      try { result(await POST(`/api/drills/${dr.id}/finish`, { answer, stuck: stuck.size, ref })); }
      catch (e) { $$('.sc-ch', page).forEach(x => x.disabled = false); throw e; }
    }));
  };
  const result = r => {
    page.innerHTML = `<div class="page sc-play dr">${head()}
      <div class="sc-result"><div class="sc-score ${r.stars === 3 ? 'top' : ''}">${prStars(r.stars)}</div>
        <h2>${r.right ? t('Right – exercise done!') : t('Not quite.')}</h2>
        <div class="sc-choices">${dr.check.options.map((o, k) => `<div class="sc-ch ${k === r.right_answer ? 'ok' : k === answer ? 'no' : 'dim'}"><span class="sc-ch-n">${'ABCDE'[k]}</span><span class="grow">${esc(L(o))}</span></div>`).join('')}</div>
        ${L(r.explain) ? `<div class="sc-fb ${r.right ? 'ok' : 'no'}"><p>${esc(L(r.explain))}</p></div>` : ''}
        ${ref ? `<div class="card pr-sent"><b>${esc(prRefLabel(kind))}: <code>${esc(ref)}</code></b><p class="muted small">${t('Sent to your trainer. They open it in the Shiji test system and tell you if everything is correct.')}</p></div>` : ''}
        <p class="muted">${stuck.size ? t('You needed {0} hints. Do it again without hints for 3 stars.', stuck.size) : r.right ? t('No hints needed – great.') : ''}</p>
        <div class="row sc-res-act"><button class="btn" id="dr-again">${t('Do it again')}</button><a class="btn primary" href="#/practice">${t('All exercises')} →</a></div></div></div>`;
    $('#dr-again').onclick = () => { stuck = new Set(); answer = null; ref = ''; i = 0; step(); };
  };
  intro();
}

async function drEdit(page, did) {
  const dr = did ? await GET('/api/drills/' + did + '?edit=1') : null;
  const x = dr ? JSON.parse(JSON.stringify(dr)) : { title: '', goal: '', level: 1, mins: 5, steps: [{ do: '', hint: '', see: '' }], check: { q: '', options: ['', ''], right: -1, explain: '' } };
  const read = () => {
    x.title = setL(x.title, $('#de-title').value.trim()); x.goal = setL(x.goal, $('#de-goal').value.trim());
    x.level = +$('#de-lvl').value; x.ref = $('#de-ref').value; x.mins = +$('#de-min').value || 5;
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
        <label class="f"><span>${t('At the end, ask for')}</span><select id="de-ref">${PR_REFS.map(k => `<option value="${k}" ${k === (x.ref || 'confirmation') ? 'selected' : ''}>${esc(prRefLabel(k))}</option>`).join('')}</select>
          <span class="muted small">${t('The trainer opens this number in the Shiji test system to check the work.')}</span></label>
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
          <input type="text" class="grow" value="${esc(Lonly(o))}" placeholder="${esc(t('Answer'))}">${x.check.options.length > 2 ? `<button class="btn ghost sm" data-rmo="${k}">${t('Remove')}</button>` : ''}</div>`).join('')}</div>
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

/* ---------------- trainers: check the work in the Shiji test system ---------------- */
async function prTeam(page) {
  let d = await GET('/api/practice/team'), only = true;
  const draw = () => {
    const rows = d.rows.filter(r => !only || r.toCheck);
    const runRow = (r, x) => { const v = r.drills[x.id], l = v.last; if (!l) return '';
      if (only && (!l.ref || l.review)) return '';
      return `<div class="li pr-run" data-run="${l.id}"><div class="grow"><b>${esc(L(x.title))}</b>
        <div class="small">${l.ref ? `${esc(prRefLabel(x.ref))}: <code class="pr-refno">${esc(l.ref)}</code> · ` : ''}${prStars(l.stars)} · ${l.right ? t('check question right') : t('check question wrong')} · ${fmtTime(l.at)}</div>
        ${l.review ? `<div class="small">${prReview(l)} ${l.review.note ? esc(l.review.note) + ' · ' : ''}<span class="muted">${esc(l.review.byName)}</span></div>` : ''}</div>
        ${l.ref && r.id !== S.me.id ? `<span class="row" style="gap:6px"><button class="btn sm" data-ok="${l.id}">${t('Correct')}</button><button class="btn sm" data-fix="${l.id}">${t('Not correct')}</button></span>` : ''}</div>`; };
    page.innerHTML = `<div class="page"><a class="muted small" href="#/practice">← ${t('Practice screen')}</a>
      <div class="page-head"><div><h1>${t('Check the team')}</h1><p>${t('Open each number in the Shiji test system and check the work. Then tap Correct, or Not correct and write what to fix.')}</p></div>
        ${S.settings.shijiUrl ? `<a class="btn" href="${esc(S.settings.shijiUrl)}" target="_blank" rel="noopener">${t('Test Shiji')} ↗</a>` : ''}</div>
      <div class="row pr-filter"><label class="toggle"><input type="checkbox" id="pr-only" ${only ? 'checked' : ''}> ${t('Only show what still needs checking')}</label></div>
      ${rows.length ? rows.map(r => `<div class="card pr-person"><div class="row between"><div><b>${esc(r.name)}</b> <span class="muted small">${esc(r.department)}</span></div>
          <span class="small">${r.toCheck ? `<span class="pill warn">${t('{0} to check', r.toCheck)}</span> ` : ''}${t('{0} of {1} done', r.done, d.drills.length)}</span></div>
        <div class="list">${d.drills.map(x => runRow(r, x)).join('') || `<p class="muted small">${t('Nothing tried yet.')}</p>`}</div></div>`).join('')
      : emptyState(only ? t('Nothing to check right now') : t('Nobody here can use the practice screen yet'), only ? t('When someone finishes an exercise, it shows up here.') : '')}</div>`;
    $('#pr-only').onchange = e => { only = e.target.checked; draw(); };
    const send = async (rid, status, note) => { await POST(`/api/drills/runs/${rid}/review`, { status, note }); d = await GET('/api/practice/team'); toast(t('Saved')); draw(); };
    $$('[data-ok]', page).forEach(b => b.onclick = act(() => send(b.dataset.ok, 'ok', '')));
    $$('[data-fix]', page).forEach(b => b.onclick = act(async () => {
      await modal(t('Not correct'), `<label class="f"><span>${t('What needs to be fixed?')}</span><textarea id="pr-note" rows="3" maxlength="500"></textarea></label>`,
        { actions: [{ label: t('Cancel') }, { label: t('Send'), primary: true, onClick: async back => {
          const note = $('#pr-note', back).value.trim(); if (!note) { toast(t('Please write what needs to be fixed'), true); return false; }
          await send(b.dataset.fix, 'fix', note); } }] });
    }));
  };
  draw();
}
