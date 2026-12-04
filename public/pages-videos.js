/* Training videos – YouTube-style library: grid of videos, watch page with the player next to the notes. */

// coloured placeholder underneath; the picture covers it and removes itself if it cannot load
const vidThumb = v => `<div class="vid-ph"><span>${esc((v.title || '?').slice(0, 1).toUpperCase())}</span></div>`
  + (v.thumb ? `<img src="${esc(v.thumb.startsWith('/api/') ? fileUrl(v.thumb) : v.thumb)}" alt="" loading="lazy" onerror="this.remove()">` : '');
const secToTs = s => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
const tsToSec = ts => ts.split(':').map(Number).reduce((a, n) => a * 60 + n, 0);

/* ---------------- library ---------------- */
route('videos', async (page, vid) => {
  if (vid) return videoWatch(page, vid);
  let cat = sessionStorage.getItem('hh-vid-cat') || '', q = '';
  const list = await GET('/api/videos');
  const mayEdit = can('content.edit', 'content.central');
  const cats = [...new Set(list.map(v => v.category).filter(Boolean))].sort();
  if (cat && !cats.includes(cat)) cat = '';
  page.innerHTML = `<div class="page">
    <div class="page-head"><div><h1>${t('Training videos')}</h1><p>${t('Watch, pause and rewind – with notes for every video. Write your own notes next to the video.')}</p></div>
      ${mayEdit ? `<button class="btn primary" id="vid-new">+ ${t('Add video')}</button>` : ''}</div>
    <div class="row vid-tools"><input type="search" id="vid-q" placeholder="${esc(t('Search videos…'))}">
      <div class="vid-chips" id="vid-cats"></div></div>
    <div id="vid-grid"></div></div>`;
  const draw = () => {
    $('#vid-cats').innerHTML = ['', ...cats].map(c => `<button class="vid-chip ${c === cat ? 'on' : ''}" data-c="${esc(c)}">${esc(c || t('All'))}</button>`).join('');
    $$('#vid-cats [data-c]').forEach(b => b.onclick = () => { cat = b.dataset.c; sessionStorage.setItem('hh-vid-cat', cat); draw(); });
    const n = q.toLowerCase();
    const shown = list.filter(v => (!cat || v.category === cat) && (!n || (v.title + ' ' + v.description + ' ' + v.category).toLowerCase().includes(n)));
    $('#vid-grid').innerHTML = shown.length ? `<div class="vid-grid">${shown.map(v => `<a class="vid-card" href="#/videos/${v.id}">
        <div class="vid-thumb">${vidThumb(v)}<span class="vid-play">▶</span>${v.duration ? `<span class="vid-dur">${esc(v.duration)}</span>` : ''}${v.watched ? `<span class="vid-seen">✓ ${t('Watched')}</span><i class="vid-bar"></i>` : ''}</div>
        <div class="vid-info"><b>${esc(v.title)}</b><span class="muted small">${[...new Set([v.category, ...(v.departments || [])].filter(Boolean))].map(esc).join(' · ')}${v.viewCount != null ? ` · ${t('{0} watched', v.viewCount)}` : ''}</span></div></a>`).join('')}</div>`
      : emptyState(list.length ? t('No video matches') : t('No videos yet'), list.length ? t('Try another word or category.') : mayEdit ? t('Add your first training video – a YouTube link is enough.') : t('Your trainers add videos here.'));
  };
  let qt; $('#vid-q').oninput = e => { clearTimeout(qt); qt = setTimeout(() => { q = e.target.value.trim(); draw(); }, 200); };
  if (mayEdit) $('#vid-new').onclick = () => videoForm(null, cats, v => { location.hash = '#/videos/' + v.id; });
  draw();
});

/* ---------------- watch page ---------------- */
let vidMsg = null;
async function videoWatch(page, vid) {
  const [v, all] = await Promise.all([GET('/api/videos/' + vid), GET('/api/videos')]);
  const next = [...all.filter(x => x.id !== v.id && x.category === v.category), ...all.filter(x => x.id !== v.id && x.category !== v.category)].slice(0, 8);
  const src = v.source;
  const player = src.type === 'youtube'
    ? `<iframe id="vw-frame" src="https://www.youtube-nocookie.com/embed/${esc(src.ref)}?enablejsapi=1&rel=0&modestbranding=1&playsinline=1&origin=${encodeURIComponent(location.origin)}" title="${esc(v.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
    : src.type === 'vimeo'
      ? `<iframe id="vw-frame" src="https://player.vimeo.com/video/${esc(src.ref)}?dnt=1" title="${esc(v.title)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`
      : `<video id="vw-video" src="${fileUrl(src.ref)}" controls playsinline preload="metadata" ${v.thumb ? `poster="${esc(v.thumb.startsWith('/api/') ? fileUrl(v.thumb) : v.thumb)}"` : ''}></video>`;
  let tab = v.notes ? 'notes' : 'mine';
  page.innerHTML = `<div class="page vw">
    <a class="muted small vw-back" href="#/videos">← ${t('All videos')}</a>
    <div class="vw-layout">
      <div class="vw-left">
        <div class="vw-player">${player}</div>
        <h1 class="vw-title">${esc(v.title)}</h1>
        <div class="row vw-meta">
          <span class="row" style="gap:6px;flex-wrap:wrap">${v.category ? `<span class="pill accent">${esc(v.category)}</span>` : ''}${(v.departments || []).map(d => `<span class="pill">${esc(d)}</span>`).join('')}${v.duration ? `<span class="pill">⏱ ${esc(v.duration)}</span>` : ''}${v.viewCount != null ? `<span class="pill">👁 ${t('{0} watched', v.viewCount)}</span>` : ''}</span>
          <span class="row" style="gap:6px">${v.mayEdit ? `<button class="btn sm" id="vw-edit">${t('Edit')}</button>` : ''}
            <button class="btn sm ${v.watched ? '' : 'primary'}" id="vw-seen">${v.watched ? '✓ ' + t('Watched') : t('Mark as watched')}</button></span></div>
        ${v.description ? `<div class="vw-desc">${esc(v.description).replace(/\n/g, '<br>')}</div>` : ''}
        ${v.watchedBy ? `<details class="vw-who"><summary class="muted small">${t('Who has watched it ({0})', v.watchedBy.length)}</summary><p class="small">${v.watchedBy.map(w => esc(w.name)).join(', ') || '–'}</p></details>` : ''}
      </div>
      <aside class="vw-side">
        <div class="vw-notes card">
          <div class="vw-tabs"><button data-tab="notes">${t('Notes')}</button><button data-tab="mine">${t('My notes')}</button></div>
          <div class="vw-panel" id="vw-panel"></div>
        </div>
        ${next.length ? `<h3 class="vw-next-h">${t('Up next')}</h3><div class="vw-next">${next.map(x => `<a class="vw-next-i" href="#/videos/${x.id}">
          <div class="vid-thumb sm">${vidThumb(x)}${x.duration ? `<span class="vid-dur">${esc(x.duration)}</span>` : ''}${x.watched ? '<i class="vid-bar"></i>' : ''}</div>
          <div><b>${esc(x.title)}</b><span class="muted small">${esc(x.category || '')}${x.watched ? ' · ✓ ' + t('Watched') : ''}</span></div></a>`).join('')}</div>` : ''}
      </aside>
    </div></div>`;

  /* player control: jump to a time and read the current time */
  const frame = $('#vw-frame'), video = $('#vw-video');
  let now = 0;
  if (vidMsg) window.removeEventListener('message', vidMsg);
  vidMsg = e => {
    if (!frame || e.source !== frame.contentWindow) return;
    let d = e.data; try { if (typeof d === 'string') d = JSON.parse(d); } catch { return; }
    if (d?.event === 'infoDelivery' && d.info && typeof d.info.currentTime === 'number') now = d.info.currentTime; // YouTube
    if (d?.event === 'timeupdate' && d.data) now = d.data.seconds; // Vimeo
    if (d?.event === 'ready' && src.type === 'vimeo') frame.contentWindow.postMessage({ method: 'addEventListener', value: 'timeupdate' }, '*');
  };
  window.addEventListener('message', vidMsg);
  if (frame && src.type === 'youtube') frame.addEventListener('load', () => frame.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'hh' }), '*'));
  const current = () => video ? video.currentTime : now;
  const seek = s => {
    if (video) { video.currentTime = s; video.play().catch(() => {}); }
    else if (src.type === 'youtube') { const w = frame.contentWindow; w.postMessage(JSON.stringify({ event: 'command', func: 'seekTo', args: [s, true] }), '*'); w.postMessage(JSON.stringify({ event: 'command', func: 'playVideo', args: [] }), '*'); }
    else if (src.type === 'vimeo') { frame.contentWindow.postMessage({ method: 'setCurrentTime', value: s }, '*'); frame.contentWindow.postMessage({ method: 'play' }, '*'); }
    $('.vw-player').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  /* notes: official (with clickable 02:15 timestamps) and my own (saved automatically) */
  const linkTimes = root => {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('code,a,button') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (walk.nextNode()) if (/\b(?:\d{1,2}:)?\d{1,2}:\d{2}\b/.test(walk.currentNode.nodeValue)) nodes.push(walk.currentNode);
    for (const n of nodes) {
      const span = document.createElement('span');
      span.innerHTML = esc(n.nodeValue).replace(/\b((?:\d{1,2}:)?\d{1,2}:\d{2})\b/g, '<button type="button" class="ts" data-ts="$1">▶ $1</button>');
      n.replaceWith(...span.childNodes);
    }
    $$('.ts', root).forEach(b => b.onclick = () => seek(tsToSec(b.dataset.ts)));
  };
  let saveT, myText = v.myNote;
  const drawTab = () => {
    $$('.vw-tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
    const p = $('#vw-panel');
    if (tab === 'notes') {
      p.innerHTML = v.notes ? `<div class="md vw-md">${md(v.notes)}</div><p class="muted small" style="margin:10px 0 0">${t('Updated by {0}', esc(v.updatedByName || ''))} · ${ago(v.updatedAt)}</p>`
        : `<p class="muted">${t('No notes for this video yet.')}</p>`;
      linkTimes(p);
    } else {
      p.innerHTML = `<p class="muted small" style="margin:0 0 8px">${t('Only you can see these notes. They are saved automatically.')}</p>
        <textarea id="vw-my" rows="12" placeholder="${esc(t('What do you want to remember? Tap “Add time” to mark the moment in the video.'))}">${esc(myText)}</textarea>
        <div class="row between" style="margin-top:8px"><button class="btn sm" id="vw-ts">⏱ ${t('Add time')}</button><span class="muted small" id="vw-saved"></span></div>
        <div id="vw-my-times" class="vw-my-times"></div>`;
      const ta = $('#vw-my');
      const times = () => { const box = $('#vw-my-times'); const found = [...new Set(ta.value.match(/\b(?:\d{1,2}:)?\d{1,2}:\d{2}\b/g) || [])];
        box.innerHTML = found.length ? `<span class="muted small">${t('Jump to')}:</span> ${found.map(x => `<button type="button" class="ts" data-ts="${x}">▶ ${x}</button>`).join(' ')}` : '';
        $$('.ts', box).forEach(b => b.onclick = () => seek(tsToSec(b.dataset.ts))); };
      const store = () => { clearTimeout(saveT); $('#vw-saved').textContent = t('Saving…'); saveT = setTimeout(act(async () => { await PUT('/api/videos/' + v.id + '/mynote', { text: myText }); if ($('#vw-saved')) $('#vw-saved').textContent = '✓ ' + t('Saved'); }), 700); };
      ta.oninput = () => { myText = ta.value; times(); store(); };
      $('#vw-ts').onclick = () => { const st = ta.selectionStart ?? ta.value.length, ins = (st && ta.value[st - 1] !== '\n' ? '\n' : '') + secToTs(current()) + ' – ';
        ta.value = ta.value.slice(0, st) + ins + ta.value.slice(st); ta.focus(); ta.selectionStart = ta.selectionEnd = st + ins.length; myText = ta.value; times(); store(); };
      times();
    }
  };
  $$('.vw-tabs button').forEach(b => b.onclick = () => { tab = b.dataset.tab; drawTab(); });
  drawTab();
  $('#vw-seen').onclick = act(async () => { await POST('/api/videos/' + v.id + '/watched', { done: !v.watched }); v.watched = !v.watched;
    $('#vw-seen').className = 'btn sm ' + (v.watched ? '' : 'primary'); $('#vw-seen').textContent = v.watched ? '✓ ' + t('Watched') : t('Mark as watched'); toast(v.watched ? t('Marked as watched') : t('Saved')); });
  if (video) video.addEventListener('ended', () => { if (!v.watched) $('#vw-seen').click(); });
  if (v.mayEdit) $('#vw-edit').onclick = () => videoForm(v, [...new Set(all.map(x => x.category).filter(Boolean))], () => router(), () => { location.hash = '#/videos'; });
}

/* ---------------- add / edit ---------------- */
function videoForm(v, cats, done, gone) {
  const x = v || { title: '', description: '', notes: '', category: '', departments: [], hotels: [], duration: '', thumb: '', source: null };
  const url = x.source ? (x.source.type === 'youtube' ? 'https://www.youtube.com/watch?v=' + x.source.ref : x.source.type === 'vimeo' ? 'https://vimeo.com/' + x.source.ref : x.source.ref) : '';
  let thumb = x.thumb && !x.thumb.startsWith('https://i.ytimg.com/') ? x.thumb : '';
  modal(v ? t('Edit video') : t('Add video'), `<div class="stack">
    <label class="f"><span>${t('YouTube or Vimeo link')}</span><div class="row" style="gap:8px"><input type="text" id="vf-url" value="${esc(url)}" placeholder="https://www.youtube.com/watch?v=…" style="flex:1">
      <button type="button" class="btn" id="vf-up">⬆ ${t('Upload video')}</button></div><small class="muted" id="vf-src"></small></label>
    <label class="f"><span>${t('Title')}</span><input type="text" id="vf-title" value="${esc(x.title)}" placeholder="${esc(t('e.g. Check-in in Shiji step by step'))}"></label>
    <label class="f"><span>${t('Short description')}</span><textarea id="vf-desc" rows="2">${esc(x.description)}</textarea></label>
    <div class="form-grid"><label class="f"><span>${t('Category')}</span><input type="text" id="vf-cat" list="vf-cats" value="${esc(x.category)}" placeholder="${esc(t('e.g. Shiji, Check-in, Housekeeping'))}"><datalist id="vf-cats">${cats.map(c => `<option value="${esc(c)}">`).join('')}</datalist></label>
      <label class="f"><span>${t('Length (e.g. 7:30)')}</span><input type="text" id="vf-dur" value="${esc(x.duration)}" placeholder="7:30"></label></div>
    <div class="f"><span>${t('For departments')}</span><div class="chip-pick">${S.settings.departments.map(d => `<label class="chip-opt"><input type="checkbox" value="${esc(d)}" ${(x.departments || []).includes(d) ? 'checked' : ''}><span>${esc(d)}</span></label>`).join('')}</div>
      <small class="muted">${t('Nothing ticked = everyone.')}</small></div>
    ${multiHotel() ? `<div class="f"><span>${t('Hotels')}</span>${hotelPickHtml(x.hotels)}</div>` : ''}
    <div class="f"><span>${t('Own thumbnail (optional)')}</span><div class="row" style="gap:8px"><button type="button" class="btn sm" id="vf-thumb">${t('Upload picture')}</button><span class="muted small" id="vf-thumb-n">${thumb ? '✓ ' + t('Picture added') : t('YouTube videos get their picture automatically')}</span></div></div>
    <div class="f"><span>${t('Notes for this video')}</span><small class="muted" style="display:block;margin-bottom:6px">${t('Key points, steps, links. Write a time like 02:15 and it becomes a button that jumps to that moment.')}</small><div id="vf-notes"></div></div>
  </div>`, { wide: true, actions: [
    ...(v ? [{ label: t('Delete'), danger: true, onClick: async () => { if (!(await confirmBox(t('Delete this video?'), t('Notes and "watched" marks are deleted too.')))) return false; await DEL('/api/videos/' + v.id); toast(t('Deleted')); gone && gone(); } }] : []),
    { label: 'Cancel' },
    { label: t('Save'), primary: true, onClick: async b => {
      const body = { url: $('#vf-url', b).value, title: $('#vf-title', b).value, description: $('#vf-desc', b).value, category: $('#vf-cat', b).value, duration: $('#vf-dur', b).value,
        departments: $$('.chip-pick input:checked', b).map(i => i.value), hotels: multiHotel() ? readHotelPick(b) : [], thumb, notes: ed.value };
      const r = v ? await PUT('/api/videos/' + v.id, body) : await POST('/api/videos', body);
      toast(t('Saved')); done(r);
    } }] });
  const b = modal.last;
  const ed = mdEditor($('#vf-notes', b), x.notes, { rows: 10, preview: false });
  const detect = () => { const u = $('#vf-url', b).value.trim();
    $('#vf-src', b).textContent = /youtu\.?be/.test(u) ? '✓ YouTube' : /vimeo\.com/.test(u) ? '✓ Vimeo' : /^\/api\/files\//.test(u) ? '✓ ' + t('Uploaded video') : u ? t('Not recognised – paste a YouTube or Vimeo link') : ''; };
  $('#vf-url', b).oninput = detect; detect();
  $('#vf-up', b).onclick = async () => { const f = await uploadFile(); if (!f) return; if (f.kind !== 'video') return toast(t('Please choose a video file (mp4, webm, mov)'), true);
    $('#vf-url', b).value = f.url; if (!$('#vf-title', b).value) $('#vf-title', b).value = f.name.replace(/\.\w+$/, ''); detect(); };
  $('#vf-thumb', b).onclick = async () => { const f = await uploadFile(); if (!f) return; if (f.kind !== 'image') return toast(t('Please choose a picture'), true); thumb = f.url; $('#vf-thumb-n', b).textContent = '✓ ' + t('Picture added'); };
}
