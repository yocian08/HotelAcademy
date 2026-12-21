/* Offline helper (service worker).
   - The app itself (pages, scripts, styles) and what people have opened (wiki/SOPs, checklists, contacts, Today …)
     are kept on the phone, so they still open without a connection.
   - Always "network first": with a connection people get the newest version; the stored copy is only used offline.
   - Stored answers are kept per signed-in person (the sign-in token is part of the key) and are wiped on sign-out,
     so on a shared front-desk phone nobody sees someone else's data.
   - Nothing is ever sent while offline: saving needs a connection (checklists keep their ticks on the phone). */
const VERSION = 'hh-v7';
const SHELL = 'hh-shell-' + VERSION, API = 'hh-api', FILES = 'hh-files';
const SHELL_FILES = ['/', '/style.css', '/vendor/marked.js', '/i18n.js', '/i18n-de.js', '/i18n-de-portal.js', '/i18n-de-practice.js', '/core.js', '/illus.js', '/tours.js',
  '/pages-content.js', '/pages-ops.js', '/pages-admin.js', '/pages-academy.js', '/pages-practice.js', '/pages-hub.js', '/pages-info.js', '/pages-videos.js',
  '/pages-compliance.js', '/pages-today.js', '/pages-onboard.js', '/pages-contacts.js', '/pages-security.js', '/pages-guest.js', '/pages-assistant.js',
  '/pages-starter.js', '/start.js', '/img/icon-192.png', '/img/shiftora-icon.svg', '/img/shiftora-mark.svg'];
// answers worth keeping for offline reading (GET only; the path without /demo or /try and without the query)
const KEEP = [/^\/api\/me$/, /^\/api\/home$/, /^\/api\/today$/, /^\/api\/next-step$/, /^\/api\/onboarding$/, /^\/api\/wiki$/, /^\/api\/wiki\/[\w-]+$/,
  /^\/api\/checklists$/, /^\/api\/checklists\/[\w-]+$/, /^\/api\/contacts$/, /^\/api\/oncall$/, /^\/api\/survival$/, /^\/api\/glossary$/, /^\/api\/phrases$/,
  /^\/api\/courses$/, /^\/api\/courses\/[\w-]+$/, /^\/api\/groups$/, /^\/api\/notices$/, /^\/api\/events$/, /^\/api\/picture-cards$/];
const FILE_RE = /^\/api\/(sopimg|files)\//;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => Promise.all(SHELL_FILES.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('hh-shell-') && k !== SHELL).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => {
  if (e.data === 'clear') e.waitUntil(Promise.all([caches.delete(API), caches.delete(FILES)]));
});

async function who(req) {
  const tok = (req.headers.get('Authorization') || '') + '|' + (req.headers.get('X-Hotel') || '');
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(tok));
  return [...new Uint8Array(buf)].slice(0, 12).map(b => b.toString(16).padStart(2, '0')).join('');
}
const offlineJson = () => new Response(JSON.stringify({ error: 'No connection', offline: true }), { status: 503, headers: { 'Content-Type': 'application/json' } });
const marked = r => { const h = new Headers(r.headers); h.set('X-HH-Offline', '1'); return r.blob().then(b => new Response(b, { status: r.status, statusText: r.statusText, headers: h })); };

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const p = url.pathname.replace(/^\/(demo|try)(?=\/|$)/, '') || '/';
  if (FILE_RE.test(p)) return e.respondWith(fileFirst(req));
  if (p.startsWith('/api/')) {
    if (!KEEP.some(re => re.test(p))) return e.respondWith(fetch(req).catch(offlineJson));
    return e.respondWith(apiNetworkFirst(req));
  }
  if (req.mode === 'navigate') return e.respondWith(fetch(req).catch(() => caches.match('/', { cacheName: SHELL })));
  e.respondWith(fetch(req).then(r => { if (r.ok && !url.search) { const c = r.clone(); caches.open(SHELL).then(x => x.put(p, c)); } return r; })
    .catch(() => caches.match(p, { cacheName: SHELL }).then(r => r || Response.error())));
});

async function apiNetworkFirst(req) {
  const key = new URL(req.url); key.searchParams.set('__who', await who(req));
  try {
    const r = await fetch(req);
    if (r.ok) { const c = r.clone(); caches.open(API).then(x => x.put(key.href, c)); }
    else if (r.status === 401 || r.status === 403) caches.open(API).then(x => x.delete(key.href));
    return r;
  } catch {
    const hit = await caches.match(key.href, { cacheName: API });
    return hit ? marked(hit) : offlineJson();
  }
}
// pictures in SOPs: they do not change under the same address, so the stored copy is used first
async function fileFirst(req) {
  const hit = await caches.match(req.url, { cacheName: FILES });
  if (hit) return hit;
  // only pictures are kept (PDFs and videos can be big and are opened with a connection)
  try { const r = await fetch(req); if (r.ok && /^image\//.test(r.headers.get('Content-Type') || '')) { const c = r.clone(); caches.open(FILES).then(x => x.put(req.url, c)); } return r; }
  catch { return Response.error(); }
}
