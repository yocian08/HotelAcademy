/* Core: API, router, layout and shared UI helpers. */
const S = { me: null, settings: null, toursSeen: [], usersCache: null };
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Permission groups: every person is in one group; the group decides what they may do.
// can('perm') or can('a', 'b') = has at least one of them.
const can = (...ps) => !!(S.me && S.me.perms && ps.some(p => S.me.perms.includes(p)));
const isTrainer = () => can('daily.manage');
const isEditor = () => can('content.edit');
const isAdmin = () => can('settings.manage');
const isQualifier = () => can('qualification.approve');
// group id → display name (filled from the server at start and on language change)
const ROLE_NAMES = {};
function refreshGroupNames() { for (const k of Object.keys(ROLE_NAMES)) delete ROLE_NAMES[k]; for (const g of S.groups || []) ROLE_NAMES[g.id] = L(g.name); }
const initials = n => String(n || '?').split(/\s+/).map(x => x[0]).slice(0, 2).join('').toUpperCase();
const LOCALE = () => LANG() === 'de' ? 'de-AT' : 'en-GB';
const fmtDate = d => d ? new Date(d.length === 10 ? d + 'T12:00' : d).toLocaleDateString(LOCALE(), { day: 'numeric', month: 'short', year: 'numeric' }) : '';
const fmtTime = d => d ? new Date(d).toLocaleString(LOCALE(), { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
const ago = d => {
  const s = (Date.now() - new Date(d)) / 1000;
  const de = LANG() === 'de';
  if (s < 60) return de ? 'gerade eben' : 'just now';
  if (s < 3600) return de ? `vor ${Math.floor(s / 60)} Min.` : Math.floor(s / 60) + 'm ago';
  if (s < 86400) return de ? `vor ${Math.floor(s / 3600)} Std.` : Math.floor(s / 3600) + 'h ago';
  if (s < 86400 * 7) return de ? `vor ${Math.floor(s / 86400)} Tg.` : Math.floor(s / 86400) + 'd ago';
  return fmtDate(d);
};
const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
const uid = () => Math.random().toString(36).slice(2, 10);
const deepCopy = o => JSON.parse(JSON.stringify(o));

/* ---------- base path, sign-in token ---------- */
// The public demo lives under /demo/ with its own separate data.
// The Shiftora sales demo lives under /try/ the same way.
const BASE = (/^\/(demo|try)(?=\/|$)/.exec(location.pathname) || [''])[0];
const IS_DEMO = BASE !== '';
if (BASE === '/try') document.documentElement.classList.add('shiftora'); // Shiftora's own blue-and-white look
const EMBEDDED = window.top !== window;
const TOKEN_KEY = 'hh_token' + BASE;
const getToken = () => { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch { return ''; } };
const setToken = tok => {
  try { tok ? localStorage.setItem(TOKEN_KEY, tok) : localStorage.removeItem(TOKEN_KEY); } catch { /* storage blocked */ }
  // signed out: remove what was kept on this phone for offline use (shared front-desk phones)
  if (!tok) { try { navigator.serviceWorker?.controller?.postMessage('clear'); } catch { /* no offline helper */ } }
};
/** URL for links to files (PDFs, exports). Adds the sign-in token so it also works inside an embedded frame. */
const HOTEL_KEY = 'hh-hotel' + BASE;
const getHotel = () => { try { return localStorage.getItem(HOTEL_KEY) || ''; } catch { return ''; } };
// a cover picture: signed-in pictures (/api/…) need the access token, like any picture in a page
// an uploaded photo is used as a cover; a Shiji screenshot is not (it stays in the text, the title picture is the cover)
const ownPhoto = p => (p && !/^\/api\/sopimg\//.test(p) ? p : '');
const coverUrl = p => esc(/^\/api\//.test(p || '') ? fileUrl(p) : p || '');
// Links carry the file key of this sign-in (opens files only), never the sign-in token itself.
function fileUrl(p) {
  const fk = p.startsWith('/api/') ? (S.fileKey || '') : '', h = S.hotel || getHotel();
  return BASE + p + (fk ? (p.includes('?') ? '&' : '?') + 'fk=' + fk : '') + (h && p.startsWith('/api/') ? ((fk || p.includes('?')) ? '&' : '?') + 'hotel=' + encodeURIComponent(h) : '');
}
// Full backup and data exports: downloaded with the sign-in in the request, so no link can open them.
async function downloadFile(p, name) {
  const tok = getToken(), h = S.hotel || getHotel();
  const res = await fetch(BASE + p, { headers: { ...(tok ? { Authorization: 'Bearer ' + tok } : {}), ...(h ? { 'X-Hotel': h } : {}) } });
  if (!res.ok) { let m = res.statusText; try { m = (await res.json()).error || m; } catch { /* not JSON */ } throw new Error(t(m)); }
  const cd = res.headers.get('Content-Disposition') || '', file = /filename="([^"]+)"/.exec(cd)?.[1] || name;
  const url = URL.createObjectURL(await res.blob()), a = document.createElement('a');
  a.href = url; a.download = file; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

async function api(method, url, body) {
  const headers = body ? { 'Content-Type': 'application/json' } : {};
  if (getToken()) headers.Authorization = 'Bearer ' + getToken();
  if (S.hotel || getHotel()) headers['X-Hotel'] = S.hotel || getHotel();
  let r;
  try { r = await fetch(url.startsWith('/api') ? BASE + url : url, { method, headers, body: body ? JSON.stringify(body) : undefined }); }
  catch { setOffline(true); throw new Error(t(method === 'GET' ? 'No connection. This page was not saved on your phone yet.' : 'No connection – nothing was saved. Please try again when you are online.')); }
  const data = await r.json().catch(() => ({}));
  if (r.status === 503 && data.offline) { setOffline(true); throw new Error(t(method === 'GET' ? 'No connection. This page was not saved on your phone yet.' : 'No connection – nothing was saved. Please try again when you are online.')); }
  setOffline(r.headers.get('X-HH-Offline') === '1');
  if (r.status === 401 && !url.includes('/login')) { setToken(''); S.me = null; renderAuth(); throw new Error('Please sign in'); }
  // the hotel requires two-step sign-in and it isn't set up yet
  if (r.status === 403 && data.code === '2fa_required') { setTimeout(boot); throw new Error(data.error); }
  if (!r.ok) throw new Error(data.error || 'Something went wrong');
  return data;
}
/* ---------- offline: notice, saving for offline, installing the app ---------- */
let isOffline = false;
function setOffline(on) {
  on = !!on || navigator.onLine === false;
  if (on === isOffline && $('#offline-bar')?.hidden === !on) return;
  isOffline = on;
  const bar = $('#offline-bar'); if (bar) bar.hidden = !on;
}
addEventListener('online', () => setOffline(false));
addEventListener('offline', () => setOffline(true));
function registerOffline() {
  if (!('serviceWorker' in navigator) || EMBEDDED) return;
  if (location.protocol !== 'https:' && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
  navigator.serviceWorker.register('/sw.js').catch(() => {});
}
let installPrompt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installPrompt = e; });
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
/** Save the wiki (SOPs) and checklists, with their pictures, so they open without a connection. */
async function saveForOffline(progress = () => {}) {
  const urls = [], m = S.settings.modules;
  if (m.wiki && can('wiki.view')) urls.push(...(await GET('/api/wiki')).map(w => '/api/wiki/' + w.id));
  if (m.checklists && can('checklists.use', 'content.edit')) urls.push(...(await GET('/api/checklists')).map(c => '/api/checklists/' + c.id));
  for (const u of ['/api/contacts', '/api/oncall', '/api/glossary', '/api/phrases', '/api/survival', '/api/picture-cards']) urls.push(u);
  let done = 0; const pics = new Set();
  const step = async u => {
    const d = await GET(u).catch(() => null);
    if (d && typeof d.body === 'object') for (const v of Object.values(d.body || {})) for (const x of String(v).matchAll(/\/api\/(?:sopimg|files)\/[\w.-]+/g)) pics.add(x[0]);
    progress(++done, urls.length);
  };
  for (let i = 0; i < urls.length; i += 6) await Promise.all(urls.slice(i, i + 6).map(step));
  const list = [...pics];
  for (let i = 0; i < list.length; i += 6) await Promise.all(list.slice(i, i + 6).map(p => fetch(fileUrl(p)).catch(() => null)));
  try { localStorage.setItem('hh-offline-at' + BASE, new Date().toISOString()); } catch { /* storage blocked */ }
  return { pages: urls.length, pictures: list.length };
}
function phoneSection(host) {
  if (!host) return;
  const at = (() => { try { return localStorage.getItem('hh-offline-at' + BASE); } catch { return null; } })();
  const sw = 'serviceWorker' in navigator && !EMBEDDED;
  host.innerHTML = `<h3>${t('On your phone')}</h3>
    ${isStandalone() ? `<p class="muted small" style="margin:0">${t('The app is installed on this phone.')}</p>`
      : installPrompt ? `<button type="button" class="btn sm" id="pwa-install" style="align-self:flex-start">${t('Install the app')}</button>`
      : isIOS() ? `<p class="muted small" style="margin:0">${t('Install: tap the share button in Safari, then “Add to Home Screen”.')}</p>`
      : `<p class="muted small" style="margin:0">${t('Install: open the browser menu and choose “Install app” or “Add to Home screen”.')}</p>`}
    ${sw ? `<div class="row" style="gap:10px;flex-wrap:wrap"><button type="button" class="btn sm" id="pwa-save">${t('Save wiki & checklists for offline')}</button><span class="muted small" id="pwa-st">${at ? t('Last saved: {0}', fmtDate(at)) : ''}</span></div>
      <p class="muted small" style="margin:0">${t('Without a connection you can still read what is saved. Saving and sending needs a connection.')}</p>` : ''}`;
  $('#pwa-install', host) && ($('#pwa-install', host).onclick = async () => { installPrompt.prompt(); await installPrompt.userChoice.catch(() => null); installPrompt = null; phoneSection(host); });
  $('#pwa-save', host) && ($('#pwa-save', host).onclick = act(async () => {
    const st = $('#pwa-st', host), b = $('#pwa-save', host); b.disabled = true;
    try {
      const r = await saveForOffline((n, all) => { st.textContent = t('Saving… {0} of {1}', n, all); });
      st.textContent = t('Saved: {0} pages and {1} pictures', r.pages, r.pictures); toast(t('Saved for offline'));
    } finally { b.disabled = false; }
  }));
}
const GET = u => api('GET', u), POST = (u, b = {}) => api('POST', u, b), PUT = (u, b) => api('PUT', u, b), DEL = u => api('DELETE', u);

function toast(msg, bad = false) {
  const t = document.createElement('div');
  t.className = 'toast' + (bad ? ' bad' : '');
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}
// Wrap async UI actions: shows errors as a toast.
const act = fn => async (...a) => { try { await fn(...a); } catch (e) { toast(e.message, true); } };

/* ---------- language helpers for editors ---------- */
const LANG_NAME = { de: 'Deutsch', en: 'English' };
const otherText = v => (v && typeof v === 'object') ? (v[OTHER()] || '') : '';
function langBanner() {
  return `<div class="help row between" style="margin-bottom:16px" data-notr><span>${LANG() === 'de' ? 'Du bearbeitest die <b>deutsche</b> Fassung.' : 'You are editing the <b>English</b> version.'} ${LANG() === 'de' ? 'Für Englisch oben rechts auf <b>EN</b> klicken – leere Felder zeigen den Text der anderen Sprache als Vorlage.' : 'For German, click <b>DE</b> at the top right – empty fields show the other language as a guide.'}</span></div>`;
}
/** Under an editor, show the other language's text (read-only) as a translation guide. */
function showOther(host, v) {
  const o = otherText(v);
  if (!o) return;
  const d = document.createElement('details');
  d.style.marginTop = '6px';
  d.setAttribute('data-notr', '');
  d.innerHTML = `<summary class="muted small" style="cursor:pointer">${LANG() === 'de' ? 'Englische Fassung anzeigen' : 'Show German version'}</summary><pre style="white-space:pre-wrap;font-size:12px;background:#fafafa;border:1px solid var(--line);border-radius:8px;padding:10px;max-height:240px;overflow:auto">${esc(o)}</pre>`;
  host.appendChild(d);
}
/** Inline markdown (bold, italic, code) for one-line texts such as checklist items. */
const mdInline = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|\s)_(.+?)_(?=\s|$)/g, '$1<i>$2</i>').replace(/`(.+?)`/g, '<code>$1</code>');
// Empty inputs show the other language as placeholder
document.addEventListener('focusin', e => { const el = e.target; if (el.dataset && el.dataset.other && !el.value) el.placeholder = el.dataset.other; });

/* ---------- small interactive widgets inside wiki pages and checklists ---------- */
// In a wiki page or lesson write: <div data-widget="freiplatz"></div>
function mountWidgets(root) {
  $$('[data-widget="freiplatz"]', root).forEach(freiplatzCalc);
}

/* ---------- tables on phones ----------
   Plain lists (people, audit log, results …) become one card per row on small screens: every cell gets the
   column name as a label. Grids that only make sense as a grid (competencies, compliance, permissions,
   practice) stay a grid you swipe sideways, with the first column pinned and a hint above it. */
const GRID_TABLES = '.matrix, .perm-tbl, .cp-tbl, .pr-team table, .md table';
function fitTables(root) {
  $$('table.tbl', root).forEach(tb => {
    if (tb.matches(GRID_TABLES)) { tb.classList.add('tbl-grid'); return; }
    tb.classList.add('tbl-stack');
    const heads = $$('thead th', tb).map(th => th.textContent.trim());
    $$('tbody tr', tb).forEach(tr => {
      let col = 0;
      [...tr.cells].forEach(td => {
        if (!td.hasAttribute('data-label')) td.setAttribute('data-label', heads[col] || '');
        if (!td.textContent.trim() && !td.querySelector('button, a, input, select, img, svg')) td.classList.add('tbl-empty');
        col += td.colSpan || 1;
      });
    });
  });
  $$('table.tbl-grid', root).forEach(tb => {
    const wrap = tb.closest('.tbl-wrap, .pr-team'); if (!wrap) return;
    const wide = wrap.scrollWidth > wrap.clientWidth + 4;
    const prev = wrap.previousElementSibling, hint = prev && prev.classList.contains('tbl-hint') ? prev : null;
    if (wide && !hint) wrap.insertAdjacentHTML('beforebegin', `<div class="tbl-hint">${esc(t('Swipe sideways to see all columns'))} →</div>`);
    if (!wide && hint) hint.hidden = true; else if (hint) hint.hidden = false;
  });
}
let fitQueued = false;
new MutationObserver(() => {
  if (fitQueued) return; fitQueued = true;
  requestAnimationFrame(() => { fitQueued = false; const p = document.getElementById('page'); if (p) fitTables(p); });
}).observe(document.documentElement, { childList: true, subtree: true });
addEventListener('resize', () => { const p = document.getElementById('page'); if (p) fitTables(p); });
/** Free place calculator: accommodation share and meals, per person and night, and the Way B totals. */
function freiplatzCalc(host) {
  const P = { b: 9.5, l: 12, d: 14, q: 7.5 };
  host.innerHTML = `<div class="card stack calc">
    <h3>${t('Free place calculator')}</h3>
    <p class="muted small" style="margin:0">${t('School prices per person: breakfast 9.50, lunch 12.00, dinner 14.00, packed lunch 7.50 EUR.')}</p>
    <div class="row" style="gap:16px"><label class="f"><span>${t('Package price per person and night (EUR)')}</span><input type="number" data-c="p" step="0.01" value="52.30" style="width:130px"></label>
      <label class="f"><span>${t('Nights')}</span><input type="number" data-c="n" min="1" value="2" style="width:90px"></label></div>
    <div class="row" style="gap:14px"><span class="muted small">${t('Meals included:')}</span>
      <label class="toggle"><input type="checkbox" data-m="b" checked> ${t('Breakfast')}</label><label class="toggle"><input type="checkbox" data-m="l"> ${t('Lunch')}</label>
      <label class="toggle"><input type="checkbox" data-m="d" checked> ${t('Dinner')}</label><label class="toggle"><input type="checkbox" data-m="q"> ${t('Packed lunch')}</label></div>
    <div class="calc-out" data-out></div></div>`;
  const eur = x => (LANG() === 'de' ? x.toFixed(2).replace('.', ',') + ' €' : '€' + x.toFixed(2));
  const run = () => {
    const meals = $$('[data-m]', host).filter(c => c.checked).reduce((n, c) => n + P[c.dataset.m], 0);
    const price = parseFloat($('[data-c="p"]', host).value) || 0, nights = Math.max(1, parseInt($('[data-c="n"]', host).value) || 1);
    const acc = price - meals, out = $('[data-out]', host);
    out.className = 'calc-out ' + (acc < 0 ? 'bad' : 'ok');
    out.innerHTML = acc < 0 ? esc(t('The meals are more than the package price. Check the package.')) :
      `<div><b>${t('Accommodation')}:</b> −${eur(acc)} ${t('per person and night')} <span class="muted">(${t('code 100-112 school, 100-111 group')})</span><br>${t('Way B total for {0} night(s)', nights)}: <b>−${eur(acc * nights)}</b></div>
       <div style="margin-top:6px"><b>${t('Meals')}:</b> −${eur(meals)} ${t('per person and night')} <span class="muted">(${t('code 200-119')})</span><br>${t('Way B total for {0} night(s)', nights)}: <b>−${eur(meals * nights)}</b></div>`;
  };
  host.addEventListener('input', run);
  host.addEventListener('change', run);
  run();
}

/* ---------- search highlighting (ignores umlauts and case) ---------- */
const foldText = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 's');
/** Escape text and wrap the search words in <mark>. */
function highlight(text, words) {
  text = String(text || '');
  if (!words || !words.length) return esc(text);
  // fold character by character so positions stay aligned with the original text
  const f = [...text].map(ch => foldText(ch)[0] || ch).join('');
  const ws = words.map(foldText).filter(Boolean);
  const marks = new Array(text.length).fill(false);
  for (const w of ws) { let i = f.indexOf(w); while (i >= 0) { for (let k = i; k < i + w.length; k++) marks[k] = true; i = f.indexOf(w, i + w.length); } }
  let out = '', open = false;
  [...text].forEach((ch, k) => { if (marks[k] && !open) { out += '<mark>'; open = true; } if (!marks[k] && open) { out += '</mark>'; open = false; } out += esc(ch); });
  return out + (open ? '</mark>' : '');
}
/** Opened from a search result (#/…?q=words&h=section): highlight the words and scroll to the matching passage. */
function jumpToHit(root) {
  const qs = new URLSearchParams(location.hash.split('?')[1] || '');
  const q = qs.get('q'), h = qs.get('h');
  if (!q || !root) return;
  markWords(root, /^".+"$/.test(q.trim()) ? [q.trim().slice(1, -1)] : q.split(/\s+/).filter(w => w.length >= 2));
  const marks = $$('mark', root);
  let target = marks[0];
  if (h) {
    const head = [...root.querySelectorAll('h1,h2,h3,h4,h5,h6')].find(x => foldText(x.textContent.trim()) === foldText(h.trim()));
    if (head) target = marks.find(m => head.compareDocumentPosition(m) & Node.DOCUMENT_POSITION_FOLLOWING) || head;
  }
  if (target) setTimeout(() => { target.scrollIntoView({ block: 'center', behavior: 'smooth' }); target.classList.add('hit-flash'); }, 80);
}
/** Highlight words inside rendered HTML (text nodes only). Returns the number of matches. */
function markWords(root, words) {
  if (!root || !words.length) return 0;
  let n = 0;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    const html = highlight(node.nodeValue, words);
    if (!html.includes('<mark>')) continue;
    n += (html.match(/<mark>/g) || []).length;
    const span = document.createElement('span');
    span.innerHTML = html;
    node.replaceWith(...span.childNodes);
  }
  return n;
}

/* ---------- markdown ---------- */
// Markdown → safe HTML. Content can come from any editor, thread post or notice, so only harmless
// elements/attributes survive and links may only use safe schemes (allow-list, not block-list).
const MD_DROP = 'script,style,iframe,frame,frameset,object,embed,applet,form,input,button,select,textarea,link,meta,base,template,noscript,svg,math,portal';
const SAFE_URL = /^(https?:|mailto:|tel:|#|\/(?!\/)|\.{0,2}\/|[^:]*$)/i;
const SAFE_IMG_DATA = /^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=\s]+$/i;
function safeUrl(v, isSrc) {
  // browsers ignore control characters and whitespace inside a URL scheme ("java\tscript:" is javascript:)
  const norm = String(v || '').replace(/[\u0000- \u007f-\u009f]+/g, '');
  if (isSrc && SAFE_IMG_DATA.test(norm)) return true;
  return SAFE_URL.test(norm) && !/^\/\//.test(norm);
}
// One shared handler instead of inline onclick/onerror (the Content-Security-Policy forbids inline script).
document.addEventListener('click', e => {
  const dl = e.target.closest && e.target.closest('[data-dl]');
  if (dl) { e.preventDefault(); dl.disabled = true; downloadFile(dl.dataset.dl, 'download.json').catch(err => toast(err.message, true)).finally(() => { dl.disabled = false; }); return; }
  const el = e.target.closest && e.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act;
  if (act === 'print') print();
  else if (act === 'router') router();
  else if (act === 'click') document.getElementById(el.dataset.target)?.click();
  else if (act === 'close-modal') document.querySelector('.modal-back [data-x]')?.click();
  else if (act === 'stop') e.stopPropagation();
  else if (act === 'relogin') { location.hash = ''; setTimeout(boot); }
}, true);
document.addEventListener('error', e => {
  const el = e.target; if (!el || el.tagName !== 'IMG' || !el.dataset.fallback) return;
  if (el.dataset.fallback === 'remove') el.remove();
  else if (el.dataset.fallback === 'letter') { const d = document.createElement('div'); d.className = el.dataset.cls || 'logo'; d.textContent = el.dataset.letter || 'H'; el.replaceWith(d); }
}, true);
function md(src) {
  const html = marked.parse(String(src || ''), { gfm: true, breaks: true });
  // a separate, inert document: nothing in it loads or runs while it is cleaned
  const root = new DOMParser().parseFromString('<!doctype html><body>' + html, 'text/html').body;
  root.querySelectorAll(MD_DROP).forEach(n => n.remove());
  root.querySelectorAll('*').forEach(n => {
    for (const a of [...n.attributes]) {
      const name = a.name.toLowerCase();
      if (name.startsWith('on') || name === 'style' || name === 'srcset' || name === 'srcdoc' || name === 'formaction' || name === 'action'
        || name.includes(':') || name === 'background' || name === 'poster' || name === 'ping') { n.removeAttribute(a.name); continue; }
      if ((name === 'href' || name === 'src') && !safeUrl(a.value, name === 'src')) n.removeAttribute(a.name);
    }
    if (n.tagName === 'A' && /^https?:/i.test(n.getAttribute('href') || '')) { n.target = '_blank'; n.rel = 'noopener noreferrer'; }
    // uploaded files are protected: add the file key so they also load inside an embedded frame
    for (const a of ['src', 'href']) { const v = n.getAttribute(a); if (v && /^\/api\/(files|sopimg)\//.test(v)) n.setAttribute(a, fileUrl(v)); }
    if (n.tagName === 'VIDEO') { n.setAttribute('controls', ''); n.setAttribute('preload', 'metadata'); }
    if (n.tagName === 'A' && (n.getAttribute('href') || '').includes('/api/files/')) n.target = '_blank';
  });
  return root.innerHTML;
}

/** Pick a file and upload it (photos, screenshots, videos, PDFs). Resolves to { url, kind, name } or null. */
function uploadFile() {
  return new Promise(resolve => {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = 'image/*,video/mp4,video/webm,video/quicktime,application/pdf';
    inp.onchange = act(async () => {
      const file = inp.files[0];
      if (!file) return resolve(null);
      if (file.size > 200 * 1024 * 1024) throw new Error(t('The file is too big (max. 200 MB)'));
      toast(t('Uploading…'));
      const headers = { 'X-Filename': encodeURIComponent(file.name).slice(0, 200), 'Content-Type': 'application/octet-stream' };
      if (getToken()) headers.Authorization = 'Bearer ' + getToken();
      const r = await fetch(BASE + '/api/files', { method: 'POST', headers, body: file });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.error || 'Upload failed');
      data.name = file.name;
      toast(t('Uploaded'));
      resolve(data);
    });
    inp.click();
  });
}

/** Pick an image, shrink it in the browser (sharp but small) and upload it as a public brand image. Resolves to the URL or null. */
function uploadBrand(slot, { max = 1600, png = false } = {}) {
  return new Promise((resolve, reject) => {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'image/png,image/jpeg,image/webp';
    inp.onchange = act(async () => {
      const file = inp.files[0]; if (!file) return resolve(null);
      if (!/^image\/(png|jpeg|webp)$/.test(file.type)) throw new Error(t('Please use a PNG, JPG or WebP image'));
      toast(t('Uploading…'));
      const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(t('This image could not be read'))); i.src = URL.createObjectURL(file); });
      const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const cv = document.createElement('canvas'); cv.width = Math.round(img.naturalWidth * k); cv.height = Math.round(img.naturalHeight * k);
      const cx = cv.getContext('2d'); cx.imageSmoothingQuality = 'high'; cx.drawImage(img, 0, 0, cv.width, cv.height);
      const blob = await new Promise(ok => cv.toBlob(ok, png ? 'image/png' : 'image/jpeg', 0.88));
      const headers = { 'Content-Type': 'application/octet-stream' }; if (getToken()) headers.Authorization = 'Bearer ' + getToken();
      const r = await fetch(BASE + '/api/brand/' + slot, { method: 'POST', headers, body: blob });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.error || 'Upload failed');
      toast(t('Uploaded')); resolve(data.url);
    });
    inp.click();
  });
}

/** Turn the plain title of a main page into the photo header (photo from Settings → Page photos, otherwise an icon artwork). */
function pageHero(page, name, parts) {
  if (name === 'home' || parts.length > 1) return;
  const head = page.querySelector('.page > .page-head');
  if (!head || head.classList.contains('page-hero')) return;
  const photo = (S.settings.pagePhotos || {})[name];
  head.classList.add('page-hero');
  head.firstElementChild?.insertAdjacentHTML('beforeend', '<span class="hero-swoosh"></span>');
  head.insertAdjacentHTML('beforeend', photo ? `<div class="ph-art photo" style="background-image:url('${esc(photo)}')"></div>` : `<div class="ph-art"><span class="ph-ring"></span><span class="ph-icon">${navIcon(name)}</span></div>`);
}

/** Markdown editor with a beginner-friendly toolbar and live preview. */
function mdEditor(host, value, { rows = 16, preview = true } = {}) {
  host.innerHTML = `
    <div class="${preview ? 'split' : ''}">
      <div><div class="md-toolbar">
        <button type="button" data-w="**|**" title="Bold"><b>B</b></button>
        <button type="button" data-w="_|_" title="Italic"><i>I</i></button>
        <button type="button" data-l="## " title="Heading">H</button>
        <button type="button" data-l="- " title="Bullet list">• List</button>
        <button type="button" data-l="1. " title="Numbered list">1. List</button>
        <button type="button" data-l="> " title="Tip box">Tip</button>
        <button type="button" data-w="[|](https://)" title="Link">Link</button>
        <button type="button" data-img title="Image from URL">Image</button>
        ${can('files.upload', 'content.edit') ? '<button type="button" data-up title="Upload a photo, screenshot, video or PDF">Upload</button>' : ''}
      </div><textarea class="code" rows="${rows}">${esc(value)}</textarea></div>
      ${preview ? '<div class="preview md"></div>' : ''}
    </div>`;
  const ta = $('textarea', host), pv = $('.preview', host);
  const upd = () => pv && (pv.innerHTML = md(ta.value) || '<p class="muted">Preview appears here…</p>');
  ta.addEventListener('input', upd); upd();
  $$('.md-toolbar button', host).forEach(b => b.onclick = () => {
    const [s, e] = [ta.selectionStart, ta.selectionEnd], sel = ta.value.slice(s, e);
    let ins;
    if (b.dataset.w) { const [a, z] = b.dataset.w.split('|'); ins = a + (sel || 'text') + z; }
    else if (b.dataset.l) { ins = (sel || 'text').split('\n').map(l => b.dataset.l + l).join('\n'); if (s > 0 && ta.value[s - 1] !== '\n') ins = '\n' + ins; }
    else if (b.dataset.up !== undefined) {
      uploadFile().then(f => {
        if (!f) return;
        const snip = f.kind === 'image' ? `![${f.name}](${f.url})` : f.kind === 'video' ? `\n<video src="${f.url}" controls></video>\n` : `[${f.name}](${f.url})`;
        ta.setRangeText(snip, s, e, 'end'); ta.focus(); upd();
      });
      return;
    }
    else { const url = prompt(t('Paste the image address (URL):')); if (!url) return; ins = `![image](${url})`; }
    ta.setRangeText(ins, s, e, 'end'); ta.focus(); upd();
  });
  return { get value() { return ta.value; } };
}

/* ---------- small widgets ---------- */
function modal(title, bodyHtml, { wide = false, actions = [{ label: 'Close' }] } = {}) {
  return new Promise(resolve => {
    const back = document.createElement('div');
    back.className = 'modal-back';
    back.innerHTML = `<div class="modal ${wide ? 'wide' : ''}"><div class="modal-h"><h2>${esc(title)}</h2><button class="btn ghost sm" data-x>✕</button></div>
      <div class="modal-b">${bodyHtml}</div>
      <div class="modal-f">${actions.map((a, i) => `<button class="btn ${a.primary ? 'primary' : ''} ${a.danger ? 'danger' : ''}" data-i="${i}">${esc(a.label)}</button>`).join('')}</div></div>`;
    document.body.appendChild(back);
    const close = v => { back.remove(); resolve(v); };
    back.addEventListener('mousedown', e => { if (e.target === back) close(null); });
    $('[data-x]', back).onclick = () => close(null);
    $$('[data-i]', back).forEach(b => b.onclick = async () => {
      const a = actions[+b.dataset.i];
      if (a.onClick) { try { b.disabled = true; const r = await a.onClick(back); if (r === false) { b.disabled = false; return; } close(r ?? true); } catch (e) { b.disabled = false; toast(e.message, true); } }
      else close(a.value ?? (a.primary ? true : null));
    });
    setTimeout(() => $('input[type=text],input[type=password],textarea,select', back)?.focus(), 30);
    modal.last = back; // callers can read this right after modal() to wire up widgets inside
  });
}
const confirmBox = (title, text, label = 'Delete') => modal(title, `<p>${esc(text)}</p>`, { actions: [{ label: 'Cancel' }, { label, primary: true, danger: true }] });

function tagEditor(host, values, placeholder = 'Type and press Enter') {
  let list = [...values];
  const draw = () => {
    host.innerHTML = `<div class="tag-edit">${list.map((v, i) => `<span class="tg">${esc(v)}<button type="button" data-i="${i}" title="Remove">×</button></span>`).join('')}<input type="text" placeholder="${esc(placeholder)}"></div>`;
    $$('button', host).forEach(b => b.onclick = () => { list.splice(+b.dataset.i, 1); draw(); });
    const inp = $('input', host);
    inp.onkeydown = e => {
      if ((e.key === 'Enter' || e.key === ',') && inp.value.trim()) { e.preventDefault(); list.push(inp.value.trim()); inp.value = ''; inp.onblur = null; draw(); $('input', host).focus(); }
      if (e.key === 'Backspace' && !inp.value && list.length) { list.pop(); inp.onblur = null; draw(); $('input', host).focus(); }
    };
    inp.onblur = () => { const v = inp.value.trim(); if (v) { inp.value = ''; inp.onblur = null; list.push(v); setTimeout(draw); } };
  };
  draw();
  return { get value() { return list; } };
}
function chipSelect(host, options, selected, { single = false } = {}) {
  let sel = new Set(selected);
  const draw = () => {
    host.innerHTML = `<div class="chips">${options.map(o => `<button type="button" class="chip ${sel.has(o) ? 'on' : ''}">${esc(o)}</button>`).join('')}</div>`;
    $$('.chip', host).forEach((b, i) => b.onclick = () => {
      const o = options[i];
      if (single) sel = new Set(sel.has(o) ? [] : [o]); else sel.has(o) ? sel.delete(o) : sel.add(o);
      draw();
    });
  };
  draw();
  return { get value() { return [...sel]; } };
}
const opts = (list, cur, empty) => (empty !== undefined ? `<option value="">${esc(empty)}</option>` : '') + list.map(o => {
  const [v, l] = Array.isArray(o) ? o : [o, o];
  return `<option value="${esc(v)}" ${v === cur ? 'selected' : ''}>${esc(l)}</option>`;
}).join('');
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const progressBar = (p, ok) => `<div class="bar ${ok ? 'ok' : ''}"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></div>`;
const emptyState = (title, text, btn = '') => `<div class="empty"><b>${esc(title)}</b>${esc(text)}${btn ? `<div style="margin-top:14px">${btn}</div>` : ''}</div>`;

/** Signature pad. Returns { isEmpty(), toDataURL(), clear() } */
function signaturePad(host) {
  host.innerHTML = `<div class="sig-wrap"><canvas></canvas><div class="hint"></div></div>
    <div class="row between" style="margin-top:6px"><span class="muted small">Sign with your finger, stylus or mouse</span><button type="button" class="btn ghost sm" data-clear>Clear</button></div>`;
  const cv = $('canvas', host), ctx = cv.getContext('2d');
  let empty = true, drawing = false, last = null;
  const size = () => {
    const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    cv.width = r.width * dpr; cv.height = r.height * dpr;
    ctx.scale(dpr, dpr); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#111827'; ctx.lineWidth = 2.2;
  };
  requestAnimationFrame(size);
  const pos = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  cv.addEventListener('pointerdown', e => { drawing = true; last = pos(e); cv.setPointerCapture(e.pointerId); ctx.beginPath(); ctx.arc(last.x, last.y, 1, 0, 7); ctx.fillStyle = '#111827'; ctx.fill(); empty = false; });
  cv.addEventListener('pointermove', e => {
    if (!drawing) return;
    const p = pos(e);
    ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke();
    last = p; empty = false;
  });
  const stop = () => { drawing = false; };
  cv.addEventListener('pointerup', stop); cv.addEventListener('pointercancel', stop);
  $('[data-clear]', host).onclick = () => { ctx.clearRect(0, 0, cv.width, cv.height); empty = true; };
  return { isEmpty: () => empty, toDataURL: () => cv.toDataURL('image/png') };
}

/** Read an image file, shrink it so the upload stays small, return a JPEG data URL. */
function readImage(file, max = 1800) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = img.width * k; c.height = img.height * k;
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL('image/jpeg', 0.82));
      URL.revokeObjectURL(img.src);
    };
    img.onerror = () => reject(new Error('That file is not an image'));
    img.src = URL.createObjectURL(file);
  });
}

/* ---------- auth screens ---------- */
async function renderAuth() {
  const st = await GET('/api/status');
  window.__product = st.product;
  S.settings = st.settings || { defaultLang: 'de' };
  if (localStorage.getItem('hh-lang')) S.settings.defaultLang = localStorage.getItem('hh-lang');
  applyTheme(st.settings || {});
  const app = $('#app');
  if (st.demo) {
    const s = st.settings;
    app.innerHTML = `<div class="auth"><div class="card stack" style="max-width:480px">
      <div class="brand">${logoHtml(s)}<div>${esc(s.hotelName)} · Demo<small>${esc(L(s.tagline))}</small></div></div>
      <div class="row" style="justify-content:center"><div class="tabs" data-notr>${[['de', 'Deutsch'], ['en', 'English']].map(([v, l]) => `<button type="button" data-lang="${v}" class="${LANG() === v ? 'on' : ''}">${l}</button>`).join('')}</div></div>
      ${st.shiftora ? `<p class="small" style="text-align:center;margin:0">${t('A sample hotel to try {0}. All names and content are made up.', '<b>Shiftora</b>')} <a href="/shiftora/">${t('About Shiftora')}</a></p>` : ''}
      <p class="muted" style="text-align:center;margin:0">${t('Try the training platform – no account needed. Read the wiki, take the exams and sign a checklist.')}</p>
      <button class="btn primary" id="d-staff" style="width:100%;justify-content:center;height:42px">${t('Try as a new employee')}</button>
      <button class="btn" id="d-trainer" style="width:100%;justify-content:center;height:42px">${t('Try as a trainer (statistics, editing)')}</button>
      <button class="btn" id="d-manager" style="width:100%;justify-content:center;height:42px">${t('Try as a manager (team, guest feedback)')}</button>
      <p class="muted small" style="text-align:center;margin:0">${t('Test environment with sample content only. Everything you enter is deleted automatically every {0} hours. Please do not enter real guest or personal data.', st.resetHours)}</p>
    </div></div>`;
    $$('[data-lang]').forEach(b => b.onclick = () => { localStorage.setItem('hh-lang', b.dataset.lang); renderAuth(); });
    const go = as => act(async () => { const r = await POST('/api/demo/start', { as, lang: LANG() }); setToken(r.token); location.hash = ''; boot(); });
    $('#d-staff').onclick = go('staff');
    $('#d-trainer').onclick = go('trainer');
    $('#d-manager').onclick = go('manager');
    // direct link, e.g. /demo/?as=manager – starts that demo right away
    const as = new URLSearchParams(location.search).get('as');
    if (['staff', 'trainer', 'manager'].includes(as)) { history.replaceState(null, '', location.pathname + location.hash); go(as)(); }
    return;
  }
  if (!st.setup) {
    app.innerHTML = `<div class="auth"><div class="card stack">
      <div class="brand">${st.productLogo ? `<img class="logo img" src="${esc(st.productLogo)}" alt="">` : `<div class="logo">${esc((st.product || 'S').slice(0, 1).toUpperCase())}</div>`}<div>${t('Welcome to {0}', esc(st.product || ''))}<small>${t("Let's set up your company – takes 1 minute")}</small></div></div>
      ${st.setupKey ? `<label class="f"><span>${t('Setup key')}</span><input type="password" id="s-key" autocomplete="off"><small>${t('Protects a new installation. You find it in your hosting settings (SETUP_TOKEN) or in the server log.')}</small></label>` : ''}
      <label class="f"><span>${t('Company or hotel name')}</span><input type="text" id="s-hotel" placeholder="e.g. Grand Harbour Hotel"></label>
      <label class="f"><span>Your name</span><input type="text" id="s-name" placeholder="e.g. Maria Lopez"></label>
      <div class="form-grid"><label class="f"><span>Username</span><input type="text" id="s-user" autocomplete="username"></label>
      <label class="f"><span>Password</span><input type="password" id="s-pass" autocomplete="new-password"><small>At least 6 characters</small></label></div>
      <div class="form-grid"><label class="f"><span>Language</span><select id="s-lang">${opts([['de', 'Deutsch'], ['en', 'English']], LANG())}</select></label>
      <label class="f"><span>Start with</span><select id="s-tpl">${opts(st.templates.map(x => [x.id, L(x.name)]), 'example')}<option value="">${t('Empty')}</option></select></label></div>
      <button class="btn primary" id="s-go" style="width:100%;justify-content:center">${t('Create my workspace')}</button>
      <p class="muted small" style="text-align:center;margin:0">${t('Moving from another computer?')} <label style="cursor:pointer;text-decoration:underline"><input type="file" accept=".json" id="s-restore" hidden>${t('Restore a full backup')}</label></p></div></div>`;
    $('#s-restore').onchange = act(async e => {
      const f = e.target.files[0]; if (!f) return;
      const backup = JSON.parse(await f.text());
      await POST('/api/backup/restore', { backup, setupKey: $('#s-key')?.value || '' });
      toast(t('Backup restored – please sign in.')); renderAuth();
    });
    $('#s-lang').onchange = e => { localStorage.setItem('hh-lang', e.target.value); renderAuth(); };
    $('#s-go').onclick = act(async () => {
      const r = await POST('/api/setup', { hotelName: $('#s-hotel').value, name: $('#s-name').value, username: $('#s-user').value, password: $('#s-pass').value, template: $('#s-tpl').value, lang: $('#s-lang').value, setupKey: $('#s-key')?.value || '' });
      setToken(r.token);
      boot();
    });
    return;
  }
  const s = st.settings;
  app.innerHTML = `<div class="auth"><form class="card stack" id="lf">
    <div class="brand">${logoHtml(s)}<div>${esc(s.hotelName)}<small>${esc(L(s.tagline))}</small></div></div>
    <div class="row" style="justify-content:center"><div class="tabs" data-notr>${[['de', 'Deutsch'], ['en', 'English']].map(([v, l]) => `<button type="button" data-lang="${v}" class="${LANG() === v ? 'on' : ''}">${l}</button>`).join('')}</div></div>
    <label class="f"><span>Username</span><input type="text" id="l-user" autocomplete="username"></label>
    <label class="f"><span>Password</span><input type="password" id="l-pass" autocomplete="current-password"></label>
    <button class="btn primary" style="width:100%;justify-content:center">Sign in</button>
    <p class="small" style="text-align:center;margin:0"><a href="javascript:void 0" id="l-forgot">${t('Forgot password?')}</a></p></form></div>`;
  $$('[data-lang]').forEach(b => b.onclick = () => { localStorage.setItem('hh-lang', b.dataset.lang); renderAuth(); });
  $('#l-user').focus();
  $('#l-forgot').onclick = () => renderForgot();
  $('#lf').onsubmit = act(async e => { e.preventDefault(); await signIn($('#l-user').value, $('#l-pass').value); });
}

/** Logo: an image address (/img/…, https://…, data:…) or an emoji / letters. */
/** the hotel software staff are asked about: Shiji for houses that set up a Shiji test system (as the hotel template with Shiji does), else a general name */
const pmsName = (short = false) => (S.settings?.shijiUrl || S.settings?.shijiTenant) ? 'Shiji' : t(short ? 'Software' : 'the hotel software');
const isImgLogo = v => /^(\/|https?:|data:image)/.test(String(v || ''));
// a picture logo is shown large without the name, except the Shiftora demo's small square mark
const wideLogo = s => isImgLogo(s.logo) && BASE !== '/try';
const logoHtml = (s, cls = 'logo') => isImgLogo(s.logo) ? `<img class="${cls} img" src="${esc(s.logo)}" alt="${esc(s.hotelName || '')}" data-fallback="letter" data-cls="${esc(cls)}" data-letter="${esc((s.hotelName || 'H').slice(0, 1).toUpperCase())}">` : `<div class="${cls}">${esc(s.logo || (s.hotelName || 'H').slice(0, 1).toUpperCase())}</div>`;
function applyTheme(s) {
  if (s.accent) {
    const root = document.documentElement.style, h = s.accent.replace('#', '');
    root.setProperty('--accent', s.accent);
    const [r, g, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
    // dark text on light brand colours (e.g. yellow), white text on dark ones
    if (h.length === 6) root.setProperty('--on-accent', 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.55 ? '#1c1c1c' : '#ffffff');
  }
  const fav = document.querySelector('link[rel=icon]');
  if (fav && isImgLogo(s.logo)) fav.href = s.logo;
  const product = s.product || window.__product || 'Shiftora';
  document.title = s.hotelName ? s.hotelName + ' · ' + product : product;
  const tc = document.querySelector('meta[name=theme-color]');
  if (tc && s.accent) tc.content = s.accent;
}

/* ---------- layout & router ---------- */
// Menu order: Home, Today, then Shift, Learn, Starter kit, Assistant, My area. sec = section label ('' or '_…' = no label, shown as a plain link).
const NAV = [
  { id: 'home', label: 'Home', mod: null, sec: '' },
  { id: 'first-week', label: 'My first week', mod: null, newHire: true, sec: '' },
  { id: 'today', label: 'Today', mod: null, sec: '' },
  { id: 'feedback', label: 'Guest feedback', mod: null, perm: ['feedback.add', 'feedback.view', 'feedback.manage'], sec: 'Shift' },
  { id: 'checklists', label: 'Checklists', mod: 'checklists', perm: ['checklists.use', 'content.edit'], sec: 'Shift' },
  { id: 'handover', label: 'Shift handover', mod: null, perm: ['handover.use'], sec: 'Shift' },
  { id: 'history', label: 'Shift history', mod: 'checklists', perm: ['history.view'], sec: 'Shift' },
  { id: 'threads', label: 'Threads', mod: 'threads', perm: ['threads.view'], sec: 'Shift' },
  { id: 'wiki', label: 'Wiki', mod: 'wiki', perm: ['wiki.view'], sec: 'Learn' },
  { id: 'learning', label: 'Training', mod: 'learning', perm: ['training.view', 'content.edit'], sec: 'Learn' },
  { id: 'micro', label: 'Quick lessons', mod: 'learning', perm: ['training.view', 'content.edit'], sec: 'Learn' },
  { id: 'videos', label: 'Training videos', mod: 'learning', perm: ['training.view', 'content.edit'], sec: 'Learn' },
  { id: 'practice', label: 'Practice screen', mod: 'learning', perm: ['practice.use'], sec: 'Learn' },
  { id: 'survival', label: 'First shift', mod: null, sec: 'Starter kit' },
  { id: 'ask', label: 'Ask a question', mod: null, sec: 'Starter kit' },
  { id: 'fivestar', label: 'Was it 5-star?', mod: null, sec: 'Starter kit' },
  { id: 'quiz', label: 'Daily 2 minutes', mod: null, sec: 'Starter kit' },
  { id: 'scenarios', label: 'Situation training', mod: 'learning', perm: ['training.view', 'content.edit', 'content.central'], sec: 'Starter kit' },
  { id: 'phrases', label: 'What do I say?', mod: 'wiki', perm: ['wiki.view', 'content.edit', 'content.central'], sec: 'Starter kit' },
  { id: 'pictures', label: 'Where do I click?', mod: 'wiki', perm: ['wiki.view', 'content.edit', 'content.central'], sec: 'Starter kit' },
  { id: 'glossary', label: 'Hotel ABC', mod: 'wiki', perm: ['wiki.view', 'content.edit', 'content.central'], sec: 'Starter kit' },
  { id: 'assistant', label: 'Assistant', mod: 'wiki', perm: ['wiki.view'], sec: '_assistant' },
  { id: 'onboarding', label: 'My onboarding', mod: 'onboarding', sec: 'My area' },
  { id: 'daily', label: 'Daily tasks', mod: 'learning', perm: ['daily.view', 'daily.manage'], sec: 'My area' },
  { id: 'progress', label: 'My progress', mod: 'learning', perm: ['progress.view'], sec: 'My area' },
];
// Manage area, folded into three groups
const NAV_ADMIN = [
  { id: 'guest-insights', label: 'Guest experience', perm: ['feedback.view', 'feedback.manage'], sec: 'Insights' },
  { id: 'guest-actions', label: 'Action centre', perm: ['feedback.view', 'feedback.manage'], sec: 'Insights' },
  { id: 'stats', label: 'Training dashboard', perm: ['dashboard.view'], sec: 'Insights' },
  { id: 'compliance', label: 'Compliance & certificates', mod: 'learning', perm: ['reports.view', 'people.view'], sec: 'Insights' },
  { id: 'reports', label: 'Reports', perm: ['reports.view'], sec: 'Insights' },
  { id: 'audit', label: 'Audit log', perm: ['audit.view'], sec: 'Insights' },
  { id: 'people', label: 'People', perm: ['people.view', 'people.manage'], sec: 'Team' },
  { id: 'first-day', label: 'First day & invites', perm: ['people.manage', 'settings.manage'], sec: 'Team' },
  { id: 'competencies', label: 'Competencies', mod: 'learning', perm: ['competencies.signoff', 'people.view'], sec: 'Team' },
  { id: 'groups', label: 'Permission groups', perm: ['settings.manage'], sec: 'Team' },
  { id: 'paths', label: 'Onboarding plans', mod: 'onboarding', perm: ['content.central'], sec: 'Setup' },
  { id: 'tours', label: 'Guided tours', mod: 'tours', perm: ['content.central'], sec: 'Setup' },
  { id: 'qr', label: 'QR codes', mod: 'learning', perm: ['content.edit', 'people.view', 'info.manage'], sec: 'Setup' },
  { id: 'security', label: 'Sign-in security', perm: ['settings.manage'], sec: 'Setup' },
  { id: 'settings', label: 'Settings', perm: ['settings.manage'], sec: 'Setup' },
];
/** Icons for the menu groups. */
const NAV_GROUP_ICON = { 'Starter kit': 'first-week', 'My area': 'onboarding', Learn: 'learning', Shift: 'history', Insights: 'guest-insights', Team: 'people', Setup: 'settings' };
/** Compact menu: pinned items without a section, every other section is a fold-out group (one open at a time). */
function navGroups(items, item) {
  const secs = [...new Set(items.map(n => n.sec || ''))];
  return secs.map(sec => {
    const its = items.filter(n => (n.sec || '') === sec);
    if (!its.length) return '';
    if (!sec || sec.startsWith('_') || its.length === 1) return `<nav class="nav">${its.map(item).join('')}</nav>`;
    return `<details class="nav-grp" data-grp="${esc(sec)}"><summary><span class="ico">${navIcon(NAV_GROUP_ICON[sec] || 'home')}</span><span class="grow">${esc(t(sec))}</span><span class="chev" aria-hidden="true"></span></summary><nav class="nav">${its.map(item).join('')}</nav></details>`;
  }).join('');
}
/** Open the group that holds the current page, close the others. */
function navOpenCurrent(name) {
  const cur = $(`.side [data-nav="${name}"]`)?.closest('.nav-grp');
  $$('.side .nav-grp').forEach(d => { d.open = d === cur; });
}
// Trainees (the "Trainee" group) only learn and practise: no Today page for them.
const noToday = () => S.me?.role === 'trainee';
const navAllowed = n => (n.id !== 'today' || !noToday()) && (!n.perm || can(...n.perm));
/* Short menu for beginners: only the pages you need in your first weeks. On by default for new starters,
   everyone can switch it in the menu or under their account. */
const SIMPLE_NAV = ['first-week', 'today', 'home', 'onboarding', 'learning', 'wiki', 'ask'];
const simpleMenu = () => S.me.simpleMenu ?? !!S.me.newHire;
async function setSimpleMenu(on) {
  await PUT('/api/me/prefs', { simpleMenu: on }); S.me.simpleMenu = on;
  renderShell(); router();
}
/* "Your next step": one big button that says what to do now (onboarding plan, must-read page, daily questions). */
async function nextStepCard({ quiet = false } = {}) {
  const n = await GET('/api/next-step').catch(() => null);
  if (!n || (n.kind === 'done' && quiet)) return '';
  if (n.kind === 'done') return `<div class="next-step done"><span class="ns-k">${t('Your next step')}</span><b>${t('All done for now – well done!')}</b><span class="ns-s">${t('New steps appear here as soon as there is something to do.')}</span></div>`;
  const kind = { wiki: 'Reading', course: 'Course', checklist: 'Checklist', task: 'Task' };
  const title = n.kind !== 'quiz' ? L(n.title) : t('3 short questions from your work');
  const sub = n.kind === 'onboarding' ? [n.day != null ? (n.day <= 0 ? t('Before day 1') : t('Day {0}', n.day)) : '', t(kind[n.type] || 'Task'), t('{0} of {1} done', n.done, n.total)].filter(Boolean).join(' · ')
    : n.kind === 'read' ? t('Please read – your team asked everyone to') : t('Daily 2 minutes');
  return `<a class="next-step" href="${esc(n.link)}" data-tour="next-step"><span class="ns-k">${t('Your next step')}</span><b>${esc(title)}</b><span class="ns-s">${esc(sub)}</span><span class="btn primary ns-go">${t(n.kind === 'onboarding' && n.type === 'task' ? 'Open' : 'Start')} →</span></a>`;
}
/** Simple line icons for the menu (no emojis). */
const NAV_ICONS = {
  "pictures": "M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5M15 9h.01",
  "feedback": "M4 5h16v11H10l-5 4v-4H4zM12 7.5l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z",
  "assistant": "M4 5h16v11H9l-5 4zM8.5 9.5h.01M12 9.5h.01M15.5 9.5h.01",
  "guest-actions": "M9 11l2 2 4-4M5 4h14v16H5zM9 17h6",
  "guest-insights": "M4 20h16M7 16v-3M12 16V9M17 16v-5M6 8l5-4 3 3 4-3",
  "security": "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 15v2",
  "contacts": "M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM3 7h2M3 12h2M3 17h2M12 11a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM8 17c.6-2.2 2.1-3.5 4-3.5s3.4 1.3 4 3.5",
  "phone": "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  "first-week": "M4 5h16v15H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4",
  "first-day": "M12 21s-7-6.5-7-11a7 7 0 0 1 14 0c0 4.5-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
 "home": "M3 11l9-8 9 8M5 10v10h14V10",
 "onboarding": "M5 21V4h11l-2 4 2 4H5",
 "wiki": "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 5v16",
 "learning": "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5",
 "practice": "M4 4h16v12H4zM9 20h6M12 16v4M9 8l5 2-5 2z",
 "live": "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
 "checklists": "M9 11l2 2 4-4M4 4h16v16H4z",
 "history": "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
 "handover": "M7 7h11l-3-3M17 17H6l3 3M4 7h1M19 17h1",
 "bell": "M18 16V11a6 6 0 1 0-12 0v5l-2 2h16zM10 21h4",
 "info": "M12 3l10 18H2zM12 10v5M12 18h.01",
 "videos": "M3 5h18v14H3zM10 9l5 3-5 3z",
 "ask": "M4 5h16v11H9l-5 4zM10 9.5a2 2 0 1 1 2.5 1.9c-.3.1-.5.4-.5.7V13M12 15v.01",
  "survival": "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM9 12l2 2 4-4",
  "scenarios": "M6 4v6a6 6 0 0 0 6 6M18 4v6a6 6 0 0 1-6 6v5M4 4h4M16 4h4M9 21h6",
 "phrases": "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
 "fivestar": "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z",
 "quiz": "M13 2L4 14h7l-1 8 9-12h-7z",
 "glossary": "M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8l1.5-3h1L13 8M9.5 7h3",
 "micro": "M13 2L4 14h7l-1 8 9-12h-7z",
 "today": "M4 5h16v16H4zM4 9h16M8 3v4M16 3v4M8 14l2.5 2.5L16 12",
 "compliance": "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8 12h8M8 15h5",
 "qr": "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2",
 "privacy": "M6 11V8a6 6 0 0 1 12 0v3M5 11h14v10H5zM12 15v2",
 "events": "M4 6h16v15H4zM4 10h16M8 3v5M16 3v5M8 14h3v3H8z",
 "hotel": "M3 21h18M5 21V5l7-2 7 2v16M9 9h1M14 9h1M9 13h1M14 13h1M10 21v-4h4v4",
 "threads": "M4 5h16v11H8l-4 4z",
 "progress": "M3 17l6-6 4 4 8-8M15 7h6v6",
 "daily": "M9 3h6v4H9zM7 5H5v16h14V5h-2M9 12h6M9 16h4",
 "stats": "M4 20V10M10 20V4M16 20v-7M2 20h20",
 "competencies": "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14L7 22l5-3 5 3-1.5-8",
 "reports": "M12 3v12M7 10l5 5 5-5M4 21h16",
 "people": "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M17 11a3 3 0 1 0 0-6M22 21c0-3-2-5-5-5",
 "paths": "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14",
 "tours": "M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z",
 "audit": "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5",
 "groups": "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4",
 "settings": "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM4 12h2M18 12h2M12 4v2M12 18v2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4"
};
const navIcon = id => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${NAV_ICONS[id] || NAV_ICONS.home}"/></svg>`;
const ROUTES = {};
/** pages that are tabs on Today (see pages-today.js) */
const TODAY_TABS = ['info', 'events', 'contacts'];
// pages a group may not open show a friendly message instead of an error
const ROUTE_PERMS = Object.fromEntries([...NAV, ...NAV_ADMIN].filter(n => n.perm).map(n => [n.id, n.perm]));
const route = (name, fn) => { ROUTES[name] = fn; };

function renderShell() {
  const s = S.settings, m = s.modules, simple = simpleMenu();
  const item = n => `<a href="#/${n.id}" data-nav="${n.id}" data-tour="nav-${n.id}"><span class="ico">${navIcon(n.id)}</span>${esc(n.label)}</a>`;
  $('#app').innerHTML = `<div class="shell">
    <div class="side-backdrop" id="side-back" hidden></div>
    <aside class="side" id="side" aria-label="Menu">
      <button type="button" class="side-close" id="side-close" aria-label="${esc(t('Close menu'))}">✕</button>
      <a class="brand side-brand ${wideLogo(s) ? 'has-img' : ''}" href="#/home">${logoHtml(s)}${wideLogo(s) ? '' : `<div>${esc(s.hotelName)}<small>${esc(S.me.department || t(ROLE_NAMES[S.me.role] || S.me.role))}</small></div>`}</a>
      ${(navs => simple ? `<div class="nav-simple">${navGroups([...navs.filter(n => SIMPLE_NAV.includes(n.id)).sort((a, b) => SIMPLE_NAV.indexOf(a.id) - SIMPLE_NAV.indexOf(b.id)).map(n => ({ ...n, sec: '' })), ...navs.filter(n => n.sec === 'Starter kit')], item)}</div>` : navGroups(navs, item))(NAV.filter(n => (!n.mod || m[n.mod]) && (!n.needs || s[n.needs]) && (!n.newHire || S.me.newHire) && navAllowed(n) && !(S.me.empty || {})[n.id]))}
      ${(adm => adm.length ? `<div class="nav-div">${t('Manage')}</div>${navGroups(adm, item)}` : '')(NAV_ADMIN.filter(n => navAllowed(n) && (!n.mod || m[n.mod])))}
      <button type="button" class="nav-mode" id="nav-mode">${simple ? `${t('Show all pages')} →` : t('Short menu')}</button>
    </aside>
    <div class="main">${IS_DEMO ? `<div class="demo-bar" data-notr>${t('Demo – test environment. All entries are deleted automatically.')} <a href="javascript:void 0" id="demo-exit">${t('End demo')}</a></div>` : ''}
      <header class="topbar">
        <button class="btn ghost sm menu-btn" id="menu-btn" aria-label="Menu">☰</button><b class="top-hotel">${esc(s.hotelName)}</b>
        ${hotelSwitch()}
        <div class="top-right">
          ${noToday() ? '' : `<a class="btn sm top-events" href="#/today/events" title="${esc(t('Events'))}">${navIcon('events')}<span>${t('Events')}</span></a>`}
          <button class="bell" id="bell-btn" title="${esc(t('Reminders'))}" aria-label="${esc(t('Reminders'))}">${navIcon('bell')}<span class="bell-n" id="bell-n" hidden></span></button>
          <span class="top-role"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18h18l-2-10-5 4-2-6-2 6-5-4z"/></svg>${esc(t(ROLE_NAMES[S.me.role] || S.me.role))}</span>
          <button class="top-user" id="acct-btn" title="Account"><span class="avatar">${initials(S.me.name)}</span><span class="top-name">${esc(S.me.name)}</span><span class="caret">▾</span></button>
          <button class="btn ghost sm top-btn" id="lang-btn" data-notr title="Deutsch / English">${LANG() === 'de' ? 'EN' : 'DE'}</button>
          ${m.tours ? '<button class="btn ghost sm top-btn" id="help-btn" title="Show the guided tour for this page">?</button>' : ''}
        </div>
      </header><div id="offline-bar" class="offline-bar" role="status" ${isOffline ? '' : 'hidden'}>${t('Offline – you are seeing the version saved on this phone.')}</div><div id="notice-bar" class="notice-bar"></div><div id="page"></div></div>
  </div>`;
  $('#menu-btn').onclick = () => setSide(!$('#side').classList.contains('open'));
  $('#side-close').onclick = () => setSide(false);
  $('#side-back').onclick = () => setSide(false);
  // swipe the menu to the left to close it
  let sx = null;
  $('#side').addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  $('#side').addEventListener('touchend', e => { if (sx != null && e.changedTouches[0].clientX - sx < -60) setSide(false); sx = null; }, { passive: true });
  // one group open at a time
  $$('.side .nav-grp').forEach(d => d.addEventListener('toggle', () => { if (d.open) $$('.side .nav-grp').forEach(o => { if (o !== d) o.open = false; }); }));
  navOpenCurrent(currentRoute()[0]);
  $('#help-btn') && ($('#help-btn').onclick = () => Tours.startForRoute(currentRoute()[0], true));
  $('#acct-btn').onclick = accountMenu;
  $('#nav-mode').onclick = act(() => setSimpleMenu(!simple));
  $('#bell-btn').onclick = e => { e.stopPropagation(); toggleBell(); };
  refreshBell();
  if (typeof refreshNotices === 'function') refreshNotices();
  wireHotelSwitch();
  $('#demo-exit') && ($('#demo-exit').onclick = act(async () => { await POST('/api/logout').catch(() => {}); setToken(''); location.hash = ''; boot(); }));
  $('#lang-btn').onclick = act(async () => { const lang = LANG() === 'de' ? 'en' : 'de'; await PUT('/api/me/lang', { lang }); S.me.lang = lang; localStorage.setItem('hh-lang', lang); refreshGroupNames(); document.documentElement.lang = lang; Tours.invalidate(); renderShell(); router(); });
}

function accountMenu() {
  modal('Your account', `<div class="stack">
    <p class="muted" style="margin:0">Signed in as <b>${esc(S.me.username)}</b> · ${esc(t(ROLE_NAMES[S.me.role] || S.me.role))}</p>
    <div id="pwa-box" class="stack"></div>
    <h3>${t('Computer experience')}</h3>
    <div class="seg" id="pf-tech">${[['beginner', t('I am a beginner')], ['confident', t('I am confident')]].map(([v, l]) => `<button type="button" data-tech="${v}" class="${S.me.techLevel === v ? 'on' : ''}">${l}</button>`).join('')}</div>
    <small class="muted">${t('Beginners get the short menu with only the most important pages.')}</small>
    <h3>${t('Email reminders')}</h3>
    <label class="f"><span>${t('Email address')}</span><input type="text" id="pf-mail" value="${esc(S.me.email || '')}" placeholder="name@example.com"></label>
    <label class="toggle"><input type="checkbox" id="pf-on" ${S.me.mailOff ? '' : 'checked'}> ${t('Send me a short email each morning when something is due')}</label>
    <button class="btn sm" id="pf-save" type="button" style="align-self:flex-start">${t('Save email settings')}</button>
    <div id="tf-box" class="stack"></div>
    <h3>Change password</h3>
    <label class="f"><span>Current password</span><input type="password" id="pw-cur" autocomplete="current-password"></label>
    <label class="f"><span>New password</span><input type="password" id="pw-new" autocomplete="new-password"><small>${t('At least 8 characters')}</small></label></div>`, {
    actions: [
      { label: t('My data & privacy'), onClick: () => { location.hash = '#/privacy'; } },
      { label: 'Sign out', onClick: async () => { await POST('/api/logout').catch(() => {}); setToken(''); location.hash = ''; boot(); } },
      { label: 'Save password', primary: true, onClick: async b => { await POST('/api/me/password', { current: $('#pw-cur', b).value, next: $('#pw-new', b).value }); toast('Password changed'); } },
    ] });
  if (!IS_DEMO) twoFactorSection($('#tf-box')).catch(() => {});
  phoneSection($('#pwa-box'));
  $$('[data-tech]').forEach(b => b.onclick = act(async () => { await setTechLevel(b.dataset.tech); $$('[data-tech]').forEach(x => x.classList.toggle('on', x === b)); toast(t('Saved')); }));
  $('#pf-save').onclick = act(async () => { const u = await PUT('/api/me/prefs', { email: $('#pf-mail').value, mailOff: !$('#pf-on').checked }); S.me.email = u.email; S.me.mailOff = u.mailOff; toast(t('Saved')); });
}

/** Mobile menu: open/close with a backdrop that closes it when tapped. */
function setSide(open) {
  const side = $('#side'), back = $('#side-back');
  if (!side) return;
  side.classList.toggle('open', open);
  if (back) back.hidden = !open;
  document.body.classList.toggle('side-locked', open);
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#side')?.classList.contains('open')) setSide(false); });

const currentRoute = () => (location.hash.replace(/^#\/?/, '').split('?')[0] || 'home').split('/');
let routeToken = 0;
async function router() {
  if (!S.me) return;
  const parts = currentRoute();
  const name = parts[0];
  // Daily information, events and the contact book now live on Today: old links and bookmarks open the tab there
  if (TODAY_TABS.includes(name)) { location.replace(noToday() ? '#/home' : '#/today/' + name); return; }
  if (name === 'today' && noToday()) { location.replace('#/home'); return; }
  $$('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === name));
  navOpenCurrent(name);
  setSide(false);
  const page = $('#page');
  const my = ++routeToken;
  const fn = ROUTES[name] || ROUTES.home;
  page.innerHTML = '';
  if (ROUTE_PERMS[name] && !can(...ROUTE_PERMS[name]) && !(name === 'checklists' && parts[1] && can('checklists.use'))) {
    page.innerHTML = `<div class="page">${emptyState(t('Not available for your group'), t('Ask your manager if you need access.'))}</div>`;
    return;
  }
  try {
    await fn(page, ...parts.slice(1));
    if (my === routeToken) { pageHero(page, name, parts); mountWidgets(page); }
  } catch (e) {
    if (my === routeToken) page.innerHTML = `<div class="page">${emptyState(isOffline ? t('No connection') : 'Something went wrong', e.message)}</div>`;
  }
  if (my === routeToken) { window.scrollTo(0, 0); Tours.afterRender(name); refreshBell(); }
}
window.addEventListener('hashchange', router);

// Leave-page guard for editors with unsaved work
let dirtyGuard = null;
window.addEventListener('beforeunload', e => { if (dirtyGuard) { e.preventDefault(); e.returnValue = ''; } });

function renderOfflineStart() {
  $('#app').innerHTML = `<div class="auth"><div class="card stack" style="max-width:420px">
    <h2 style="margin:0">${t('No connection')}</h2>
    <p class="muted" style="margin:0">${t('This phone has nothing saved yet. Open the app once with a connection – after that the wiki and checklists also open offline.')}</p>
    <button class="btn primary" id="off-retry">${t('Try again')}</button></div></div>`;
  $('#off-retry').onclick = () => boot();
}
async function boot() {
  registerOffline();
  // invite link for a new starter: works without signing in
  const join = /^#\/join\/([\w-]{20,80})/.exec(location.hash);
  if (join && typeof renderJoin === 'function') return renderJoin(join[1]);
  try {
    const hdr = getToken() ? { Authorization: 'Bearer ' + getToken() } : {};
    if (getHotel()) hdr['X-Hotel'] = getHotel();
    const res = await fetch(BASE + '/api/me', { headers: hdr }).catch(() => null);
    if ((!res || res.status === 503) && getToken()) return renderOfflineStart();
    const me = res.ok ? await res.json() : null;
    if (!me) return renderAuth();
    setOffline(res.headers.get('X-HH-Offline') === '1');
    S.me = me.user; S.settings = me.settings; S.toursSeen = me.toursSeen; S.hotel = me.hotel; S.hotels = me.hotels || []; S.fileKey = me.fileKey || '';
    if (S.me.must2fa) { applyTheme(S.settings); return renderForce2fa(); }
    S.groups = (await GET('/api/groups')).groups; refreshGroupNames();
    applyTheme(S.settings);
    document.documentElement.lang = LANG();
    window.hhStartupBusy = true; // the guided tour waits for the sign-in pop-ups
    renderShell();
    // new starters land on "My first week" until the end of week 2
    if (S.me.newHire && !/^#\/./.test(location.hash) && !sessionStorage.getItem('hh-fw-seen')) { sessionStorage.setItem('hh-fw-seen', '1'); history.replaceState(null, '', '#/first-week'); }
    await router();
    if (typeof afterSignIn === 'function') afterSignIn().catch(() => {});
  } catch (e) {
    $('#app').innerHTML = `<div class="auth"><div class="card">${esc(e.message)}</div></div>`;
  }
}
async function users() { if (!S.usersCache) S.usersCache = await GET('/api/users'); return S.usersCache; }
