/* Pages: checklists (fill online or on paper, sign off) and shift history (PDFs) */

route('checklists', async (page, cid, sub) => {
  if (cid === 'signed') return checklistRun(page, null, sub); // correct one's own signed checklist
  if (cid === 'new' || sub === 'edit') return checklistEdit(page, cid === 'new' ? null : cid);
  if (cid) return checklistRun(page, cid);
  const [list, recent] = await Promise.all([GET('/api/checklists'), can('checklists.use') ? GET('/api/submissions?editable=1').catch(() => []) : []]);
  const deps = ['', ...new Set(list.map(c => c.department).filter(Boolean))];
  let dep = S.me.department && deps.includes(S.me.department) ? S.me.department : '';
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>Checklists</h1><p>Tick items off here, or print a paper copy and fill it in by hand. Either way, you sign off at the end and a PDF is saved to the shift history.</p></div>
      ${isEditor() ? '<a class="btn primary" href="#/checklists/new" data-tour="checklist-new">+ New checklist</a>' : ''}</div>
    ${recent.length ? `<div class="card" id="recent" style="margin-bottom:18px"><h3>${t('Signed by you in the last 24 hours')}</h3>
      <p class="muted small" style="margin:4px 0 10px">${t('Something wrong or forgotten? You can still edit these. After 24 hours the record is final.')}</p>
      <div class="list">${recent.map(s => `<div class="li"><div class="grow"><div class="t" data-notr>${esc(s.title)}</div><div class="s">${fmtTime(s.createdAt)}${s.shift ? ' · ' + esc(s.shift) : ''}${s.editedAt ? ' · ' + t('edited') : ''}</div></div>
        <a class="btn ghost sm" href="${fileUrl(`/api/submissions/${s.id}/pdf`)}" target="_blank">PDF</a><a class="btn sm" href="#/checklists/signed/${s.id}">${t('Edit')}</a></div>`).join('')}</div></div>` : ''}
    <div class="tabs" id="dt" style="margin-bottom:16px"></div><div id="cl"></div></div>`;
  const draw = () => {
    $('#dt').innerHTML = deps.map(d => `<button class="${d === dep ? 'on' : ''}" data-d="${esc(d)}">${esc(d || 'All')}</button>`).join('');
    $$('#dt button').forEach(b => b.onclick = () => { dep = b.dataset.d; draw(); });
    const l = list.filter(c => !dep || c.department === dep);
    $('#cl').innerHTML = l.length ? `<div class="grid c3">${l.map(c => `<div class="card">
      <div class="row" style="margin-bottom:10px">${c.trainer ? '<span class="pill warn">Trainer sign-off</span>' : ''}${c.department ? `<span class="pill accent">${esc(c.department)}</span>` : ''}${c.shift ? `<span class="pill">${esc(c.shift)}</span>` : ''}</div>
      <h3>${esc(L(c.title))}</h3><p>${esc(L(c.description) || t('{0} items', c.itemCount))}</p>
      <p class="muted small" style="margin:10px 0 14px">${c.last ? t('Last: {0} by {1}', fmtDate(c.last.date), esc(c.last.userName)) : t('Not completed yet')} · ${t('{0} total', c.submissions)}</p>
      <div class="row"><a class="btn primary sm" href="#/checklists/${c.id}">Start</a><a class="btn sm" href="${fileUrl(`/api/checklists/${c.id}/blank.pdf?lang=${LANG()}`)}" target="_blank" title="Print a blank copy to fill in by hand">Print</a>
      ${can('history.view') ? `<a class="btn ghost sm" href="#/history?c=${c.id}" title="${t('Signed-off history')}">${t('History')}</a>` : ''}${isEditor() && c.mayEdit !== false ? `<a class="btn ghost sm" href="#/checklists/${c.id}/edit" title="${t('Edit checklist')}">${t('Edit')}</a>` : ''}</div></div>`).join('')}</div>`
      : emptyState('No checklists yet', isEditor() ? 'Build one in a minute: add sections and items.' : 'Your manager hasn’t added any checklists yet.', isEditor() ? '<a class="btn primary" href="#/checklists/new">Create a checklist</a>' : '');
  };
  draw();
});

/** Fill in a checklist and sign it. With editId: correct one's own signed checklist (allowed for 24 hours). */
async function checklistRun(page, cid, editId) {
  const rec = editId ? await GET('/api/submissions/' + editId) : null;
  // the signed copy is the basis, even if the checklist itself was changed since
  const c = rec ? { title: rec.title, description: '', sections: rec.sections } : await GET('/api/checklists/' + cid);
  const key = `hh-draft-${cid}-${S.me.id}`;
  const saved = rec ? { ...rec, items: Object.fromEntries(rec.sections.flatMap(s => s.items).map(i => [i.id, { checked: i.checked, note: i.note }])) }
    : JSON.parse(localStorage.getItem(key) || 'null') || {};
  const st = { mode: saved.mode || 'online', items: saved.items || {}, notes: saved.notes || '', date: saved.date || today(), shift: saved.shift ?? (c.shift || ''), scan: '' };
  const persist = () => rec || localStorage.setItem(key, JSON.stringify({ mode: st.mode, items: st.items, notes: st.notes, date: st.date, shift: st.shift }));
  const all = c.sections.flatMap(s => s.items);
  const reqAll = S.settings.requireAllItems;

  page.innerHTML = `<div class="page narrow">
    <div class="crumbs"><a href="#/checklists">Checklists</a> / ${esc(L(c.title))}</div>
    ${c.trainer ? `<div class="help" style="margin-bottom:14px">${t('Trainer sign-off: the trainer ticks each point once the trainee has shown it, then both sign. Use the notes box for the trainee name and results.')}</div>` : ''}
    <div class="page-head"><div><h1>${esc(L(c.title))}</h1><p>${rec ? t('Signed on {0}. Change what is needed and sign again – the PDF is replaced.', fmtTime(rec.createdAt)) : esc(L(c.description))}</p></div>${isEditor() && !rec ? `<a class="btn sm" href="#/checklists/${cid}/edit">Edit</a>` : ''}</div>
    <div class="row between" style="margin-bottom:16px"><div class="tabs${rec ? ' hidden' : ''}" data-tour="checklist-mode"><button data-m="online">Tick off online</button><button data-m="paper">Fill in on paper</button></div>
      <span class="muted small" id="cnt"></span></div>
    <div id="body"></div>
    ${c.widget ? `<div class="section" data-widget="${c.widget}"></div>` : ''}
    <div class="section card stack" data-tour="checklist-signoff">
      <h2>Sign off</h2>
      <div class="form-grid"><label class="f"><span>Date of shift</span><input type="date" id="dt" value="${st.date}"></label>
        <label class="f"><span>Shift</span><select id="sh">${opts(S.settings.shifts, st.shift, '— choose —')}</select></label></div>
      <label class="f"><span>Shift notes</span><textarea id="nt" rows="4" placeholder="Anything the next shift or your manager should know? e.g. Room 204 AC noisy – reported to maintenance.">${esc(st.notes)}</textarea></label>
      <div class="row" style="justify-content:flex-end"><button class="btn primary" id="sign">Sign off &amp; save PDF</button></div>
    </div></div>`;

  let jumped = false; // opened from a search result: highlight once
  const drawBody = () => {
    $$('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === st.mode));
    if (st.mode === 'online') {
      $('#body').innerHTML = c.sections.map((s, si) => `<div style="margin-bottom:16px">${L(s.title) ? `<h3 style="margin-bottom:8px">${esc(L(s.title))}</h3>` : ''}
        <div class="list">${s.items.map(i => {
          const v = st.items[i.id] || {};
          return `<div class="check-item ${v.checked ? 'done' : ''}" data-i="${i.id}"><input type="checkbox" ${v.checked ? 'checked' : ''} id="cb-${i.id}">
            <div style="flex:1"><label class="txt md-inline" for="cb-${i.id}">${mdInline(L(i.text))} ${i.required || reqAll ? '<span class="req" title="Required">*</span>' : ''}</label>
            ${v.noteOpen || v.note ? `<input type="text" class="note-in" placeholder="Add a note for this item…" value="${esc(v.note || '')}">` : ''}</div>
            ${v.noteOpen || v.note ? '' : '<button class="btn ghost sm" data-addnote title="Add a note to this item">+ note</button>'}</div>`;
        }).join('')}</div></div>`).join('') + `<div class="row"><button class="btn ghost sm" id="tickall">Tick all</button><button class="btn ghost sm" id="clear">Clear</button></div>`;
      $$('.check-item').forEach(row => {
        const id = row.dataset.i;
        const v = () => (st.items[id] = st.items[id] || {});
        $('input[type=checkbox]', row).onchange = e => { v().checked = e.target.checked; row.classList.toggle('done', e.target.checked); persist(); count(); };
        $('.note-in', row) && ($('.note-in', row).oninput = e => { v().note = e.target.value; persist(); });
        $('[data-addnote]', row) && ($('[data-addnote]', row).onclick = () => { v().noteOpen = true; drawBody(); $(`[data-i="${id}"] .note-in`)?.focus(); });
      });
      $('#tickall').onclick = () => { all.forEach(i => (st.items[i.id] = { ...(st.items[i.id] || {}), checked: true })); persist(); drawBody(); };
      $('#clear').onclick = () => { st.items = {}; persist(); drawBody(); };
      if (!jumped) { jumped = true; jumpToHit($('#body')); }
    } else {
      $('#body').innerHTML = rec ? `<div class="card stack"><h3>${t('Photo of the paper checklist')}</h3>
        <p class="muted small" style="margin:0">${rec.hasScan ? t('The photo you added is kept. Add a new one only to replace it.') : t('No photo is stored. If the paper copy had one, please add it again.')}</p>
        <div><label class="btn"><input type="file" accept="image/*" capture="environment" id="scan" hidden>${t('Add photo')}</label> <span id="scanname" class="muted small"></span>
          <img id="scanprev" class="hidden" style="display:block;max-width:220px;margin-top:10px;border-radius:8px;border:1px solid var(--line)"></div></div>` : `<div class="card stack">
        <div class="row" style="gap:14px;align-items:flex-start"><span style="font-size:28px">1</span><div style="flex:1"><h3>Print a blank copy</h3><p class="muted small" style="margin:4px 0 8px">Fill it in by hand during your shift.</p><a class="btn" href="${fileUrl(`/api/checklists/${cid}/blank.pdf?lang=${LANG()}`)}" target="_blank">Open printable PDF</a></div></div>
        <div class="row" style="gap:14px;align-items:flex-start"><span style="font-size:28px">2</span><div style="flex:1"><h3>Photograph or scan it <span class="muted small">(optional, recommended)</span></h3><p class="muted small" style="margin:4px 0 8px">The photo is attached to the PDF in the history.</p>
          <label class="btn"><input type="file" accept="image/*" capture="environment" id="scan" hidden>Add photo</label> <span id="scanname" class="muted small"></span>
          <img id="scanprev" class="hidden" style="display:block;max-width:220px;margin-top:10px;border-radius:8px;border:1px solid var(--line)"></div></div>
        <div class="row" style="gap:14px;align-items:flex-start"><span style="font-size:28px">3</span><div style="flex:1"><h3>Sign off below</h3><p class="muted small" style="margin:4px 0 0">Add the date, any shift notes and your signature.</p></div></div></div>`;
      $('#scan').onchange = act(async e => {
        const f = e.target.files[0]; if (!f) return;
        st.scan = await readImage(f);
        $('#scanname').textContent = f.name;
        $('#scanprev').src = st.scan; $('#scanprev').classList.remove('hidden');
      });
    }
    count(); persist();
  };
  const count = () => {
    const n = all.filter(i => st.items[i.id]?.checked).length;
    $('#cnt').textContent = st.mode === 'online' ? t('{0} of {1} done', n, all.length) : '';
  };
  $$('[data-m]').forEach(b => b.onclick = () => { st.mode = b.dataset.m; drawBody(); });
  $('#dt').onchange = e => { st.date = e.target.value; persist(); };
  $('#sh').onchange = e => { st.shift = e.target.value; persist(); };
  $('#nt').oninput = e => { st.notes = e.target.value; persist(); };
  drawBody();

  $('#sign').onclick = act(async () => {
    if (!st.date) throw new Error('Pick the date of the shift');
    if (st.mode === 'online') {
      const missing = all.filter(i => (i.required || reqAll) && !st.items[i.id]?.checked);
      if (missing.length) {
        $(`[data-i="${missing[0].id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        throw new Error(t('Please tick the required items first ({0} left)', missing.length));
      }
    }
    const ticked = all.filter(i => st.items[i.id]?.checked).length;
    let pad;
    const p = modal('Sign off', `<div class="stack">
      <div class="card" style="padding:12px 14px;background:#fafafa"><div class="row between"><b>${esc(L(c.title))}</b><span class="muted small">${fmtDate(st.date)}${st.shift ? ' · ' + esc(st.shift) : ''}</span></div>
      <div class="muted small" style="margin-top:4px">${st.mode === 'online' ? t('{0} of {1} items ticked', ticked, all.length) : t('Completed on paper') + (st.scan ? ' · ' + t('photo attached') : '')}${st.notes ? ' · ' + t('notes added') : ''}</div></div>
      <label class="f"><span>Your full name</span><input type="text" id="sg-name" value="${esc(rec ? rec.signedName : S.me.name)}"></label>
      <div class="f"><span style="display:block;font-weight:550;font-size:13px;margin-bottom:6px">Signature</span><div id="sg-pad"></div></div>
      <p class="muted small" style="margin:0">By signing you confirm the checklist above is accurate. A PDF record will be saved with your name, the date and time.</p></div>`,
    { actions: [{ label: 'Cancel' }, { label: 'Sign & save PDF', primary: true, onClick: async b => {
      if (pad.isEmpty()) { $('#sg-pad', b).scrollIntoView({ block: 'center', behavior: 'smooth' }); throw new Error('Please sign in the box'); }
      const r = await (rec ? PUT : POST)('/api/submissions' + (rec ? '/' + rec.id : ''), { checklistId: cid || undefined, mode: st.mode, items: st.items, notes: st.notes, date: st.date, shift: st.shift, signedName: $('#sg-name', b).value, signature: pad.toDataURL(), scan: st.scan || undefined });
      return r;
    } }] });
    pad = signaturePad($('#sg-pad', modal.last));
    const r = await p;
    if (!r || !r.id) return;
    localStorage.removeItem(key);
    page.innerHTML = `<div class="page narrow"><div class="card" style="text-align:center;padding:40px 24px">
      <h1 style="margin:10px 0 6px">Signed off</h1><p class="muted">${esc(L(c.title))} · ${fmtDate(st.date)}${st.shift ? ' · ' + esc(st.shift) : ''}. ${t('The PDF is saved in the shift history.')}</p>
      <div class="row" style="justify-content:center;margin-top:16px"><a class="btn primary" href="${fileUrl(`/api/submissions/${r.id}/pdf`)}" target="_blank">View PDF</a><a class="btn" href="#/history">Shift history</a><a class="btn ghost" href="#/checklists">Back to checklists</a></div></div></div>`;
  });
}

async function checklistEdit(page, cid) {
  if (!isEditor()) return (location.hash = '#/checklists');
  const c = cid ? await GET('/api/checklists/' + cid) : { title: '', description: '', department: S.me.department || '', shift: '', sections: [{ title: '', items: [{ text: '', required: false }] }] };
  const draft = deepCopy(c);
  page.innerHTML = `<div class="page narrow">
    <div class="crumbs"><a href="#/checklists">Checklists</a> / ${cid ? 'Edit' : 'New checklist'}</div>
    ${langBanner()}
    <div class="help" style="margin-bottom:18px"><b>Tip:</b> group items into sections (e.g. “Lobby”, “Desk”). Mark an item <b>required</b> if it must be ticked before signing off. Press <b>Enter</b> in an item to add the next one.</div>
    <div class="stack">
      <label class="f"><span>Checklist name</span><input type="text" id="t" value="${esc(Lonly(c.title))}" data-other="${esc(otherText(c.title))}" placeholder="e.g. Bar closing"></label>
      <label class="f"><span>Description</span><input type="text" id="d" value="${esc(Lonly(c.description))}" data-other="${esc(otherText(c.description))}" placeholder="When and how to use it"></label>
      <div class="form-grid"><label class="f"><span>Department</span><select id="dep">${opts(S.settings.departments, c.department, '— all —')}</select></label>
      <label class="f"><span>Usual shift</span><select id="sh">${opts(S.settings.shifts, c.shift, '— any —')}</select></label></div>
      ${multiHotel() ? `<div class="f"><span style="display:block;font-weight:550;font-size:13px;margin-bottom:6px">${t('For hotels')}</span>${hotelPickHtml(cid ? c.hotels : defaultHotels())}</div>` : ''}
      <label class="toggle"><input type="checkbox" id="tr" ${c.trainer ? 'checked' : ''}> Trainer sign-off checklist (training records – hidden from “Today's checklists”)</label>
    </div>
    <div class="section"><div id="secs"></div><button class="btn" id="addS" style="margin-top:10px">+ Add section</button></div>
    <div class="sticky-save">${cid ? '<button class="btn danger" id="del">Delete</button>' : ''}<a class="btn" href="#/checklists">Cancel</a><button class="btn primary" id="save">Save checklist</button></div></div>`;
  const sync = () => $$('[data-s]').forEach(box => {
    const s = draft.sections[+box.dataset.s];
    s.title = setL(s.title, $('[data-st]', box).value);
    s.items = $$('[data-it]', box).map((x, k) => ({ ...s.items[k], text: setL(s.items[k].text, x.value), required: $$('[data-rq]', box)[k].checked }));
  });
  const draw = (focus) => {
    $('#secs').innerHTML = draft.sections.map((s, si) => `<div class="builder-item" data-s="${si}">
      <div class="row" style="margin-bottom:10px"><input type="text" data-st value="${esc(Lonly(s.title))}" data-other="${esc(otherText(s.title))}" placeholder="Section title (optional)" style="flex:1;font-weight:600">
        <div class="handle-btns"><button class="btn sm" data-su title="Move section up">↑</button><button class="btn sm" data-sd title="Move down">↓</button><button class="btn sm danger" data-sr title="Remove section">✕</button></div></div>
      ${s.items.map((it, k) => `<div class="row" style="margin-top:6px"><span class="muted">☐</span><input type="text" data-it="${k}" value="${esc(Lonly(it.text))}" data-other="${esc(otherText(it.text))}" placeholder="Item to check" style="flex:1">
        <label class="toggle small" title="Must be ticked"><input type="checkbox" data-rq ${it.required ? 'checked' : ''}>Required</label>
        <div class="handle-btns"><button class="btn ghost sm" data-iu="${k}">↑</button><button class="btn ghost sm" data-id="${k}">↓</button><button class="btn ghost sm" data-ir="${k}">✕</button></div></div>`).join('')}
      <button class="btn ghost sm" data-ia style="margin-top:8px">+ Add item</button></div>`).join('');
    $$('[data-s]').forEach(box => {
      const si = +box.dataset.s, s = draft.sections[si];
      const swap = (arr, i, j) => { if (j < 0 || j >= arr.length) return; [arr[i], arr[j]] = [arr[j], arr[i]]; };
      $('[data-su]', box).onclick = () => { sync(); swap(draft.sections, si, si - 1); draw(); };
      $('[data-sd]', box).onclick = () => { sync(); swap(draft.sections, si, si + 1); draw(); };
      $('[data-sr]', box).onclick = () => { sync(); draft.sections.splice(si, 1); draw(); };
      $('[data-ia]', box).onclick = () => { sync(); s.items.push({ text: '', required: false }); draw([si, s.items.length - 1]); };
      $$('[data-iu]', box).forEach(b => b.onclick = () => { sync(); swap(s.items, +b.dataset.iu, +b.dataset.iu - 1); draw(); });
      $$('[data-id]', box).forEach(b => b.onclick = () => { sync(); swap(s.items, +b.dataset.id, +b.dataset.id + 1); draw(); });
      $$('[data-ir]', box).forEach(b => b.onclick = () => { sync(); s.items.splice(+b.dataset.ir, 1); draw(); });
      $$('[data-it]', box).forEach(inp => inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); sync(); s.items.splice(+inp.dataset.it + 1, 0, { text: '', required: false }); draw([si, +inp.dataset.it + 1]); } });
    });
    if (focus) $(`[data-s="${focus[0]}"] [data-it="${focus[1]}"]`)?.focus();
  };
  draw();
  $('#addS').onclick = () => { sync(); draft.sections.push({ title: '', items: [{ text: '', required: false }] }); draw([draft.sections.length - 1, 0]); };
  $('#save').onclick = act(async () => {
    sync();
    if (!draft.sections.some(s => s.items.some(i => L(i.text).trim()))) throw new Error(t('Add at least one item'));
    const body = { title: setL(c.title, $('#t').value), description: setL(c.description, $('#d').value), department: $('#dep').value, shift: $('#sh').value, trainer: $('#tr').checked, sections: draft.sections, hotels: multiHotel() ? readHotelPick(page) : c.hotels };
    cid ? await PUT('/api/checklists/' + cid, body) : await POST('/api/checklists', body);
    toast('Checklist saved'); location.hash = '#/checklists';
  });
  $('#del') && ($('#del').onclick = act(async () => { if (await confirmBox('Delete checklist?', 'The template is removed. Signed PDFs in the history are kept.')) { await DEL('/api/checklists/' + cid); location.hash = '#/checklists'; } }));
}

/* ---------------- SHIFT HISTORY ---------------- */
route('history', async page => {
  const qs = new URLSearchParams(location.hash.split('?')[1] || '');
  const [checklists, people] = await Promise.all([GET('/api/checklists'), users()]);
  const f = { checklistId: qs.get('c') || '', userId: '', from: '', to: '', q: '' };
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>Shift history</h1><p>Every signed-off checklist, with date, person, ticks, notes and signature. Click a row to view the PDF.</p></div></div>
    <div class="card" style="padding:12px;margin-bottom:14px" data-tour="history-filters"><div class="row">
      <select id="fc" style="width:auto;min-width:180px">${opts(checklists.map(c => [c.id, L(c.title)]), f.checklistId, 'All checklists')}</select>
      <select id="fu" style="width:auto;min-width:150px">${opts(people.map(u => [u.id, u.name]), '', 'Everyone')}</select>
      <input type="date" id="ff" style="width:auto" title="From"><span class="muted">to</span><input type="date" id="ft" style="width:auto" title="To">
      <input type="search" id="fq" placeholder="Search notes or names…" style="flex:1;min-width:160px"></div></div>
    <div id="hl"></div></div>`;
  const load = act(async () => {
    const p = new URLSearchParams(Object.entries(f).filter(([, v]) => v));
    const list = await GET('/api/submissions?' + p);
    $('#hl').innerHTML = list.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Date</th><th>Checklist</th><th>Shift</th><th>Signed by</th><th>Items</th><th>Notes</th><th></th></tr></thead><tbody>
      ${list.map(s => `<tr data-id="${s.id}" style="cursor:pointer"><td><b>${fmtDate(s.date)}</b><div class="muted small">${fmtTime(s.createdAt)}</div></td><td>${esc(s.title)}</td><td>${esc(s.shift || '–')}</td>
        <td><div class="row" style="flex-wrap:nowrap"><div class="avatar" style="width:24px;height:24px;font-size:10px">${initials(s.signedName)}</div>${esc(s.signedName)}</div></td>
        <td>${s.mode === 'paper' ? '<span class="pill">Paper</span>' : `<span class="pill ${s.ticked === s.total ? 'ok' : 'warn'}">${s.ticked}/${s.total}</span>`}</td>
        <td class="muted" style="max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${esc(s.notes)}">${esc(s.notes || '–')}</td>
        <td style="white-space:nowrap"><a class="btn ghost sm" href="${fileUrl(`/api/submissions/${s.id}/pdf?download=1`)}" title="Download PDF" data-act="stop">⬇</a></td></tr>`).join('')}
      </tbody></table></div><p class="muted small">${t(list.length === 1 ? '{0} record' : '{0} records', list.length)}</p>`
      : emptyState('No records found', 'Signed-off checklists will appear here.');
    $$('tr[data-id]').forEach(tr => tr.onclick = () => {
      const s = list.find(x => x.id === tr.dataset.id);
      modal(`${s.title} · ${fmtDate(s.date)}`, `<iframe src="${fileUrl(`/api/submissions/${s.id}/pdf`)}" style="width:100%;height:70vh;border:1px solid var(--line);border-radius:8px"></iframe>`,
        { wide: true, actions: [{ label: 'Open in new tab', onClick: () => { window.open(fileUrl(`/api/submissions/${s.id}/pdf`), '_blank'); } }, { label: 'Download', primary: true, onClick: () => { location.href = fileUrl(`/api/submissions/${s.id}/pdf?download=1`); } }] });
    });
  });
  const bind = (id, k, ev = 'change') => $(id).addEventListener(ev, e => { f[k] = e.target.value; load(); });
  bind('#fc', 'checklistId'); bind('#fu', 'userId'); bind('#ff', 'from'); bind('#ft', 'to'); bind('#fq', 'q', 'input');
  load();
});
