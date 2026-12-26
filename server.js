// Shiftora – onboarding, wiki, training, checklists and team chat for hotels and other shift-based companies.
// The product name and default colour come from lib/brand.js; each company's own name, logo and colour from Settings.
// Run:  npm install  then  npm start  →  open http://localhost:3000
const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { db: getDb, save, id, now, pdfDir, uploadDir, currentStore, isDemo, main, demoStore, trialStore, runIn, dataVer } = require('./lib/db');
const { submissionPdf, blankPdf } = require('./lib/pdf');
const { defaultSettings, starterContent } = require('./lib/starter');
const { seedDemo } = require('./lib/demo-seed');
const brand = require('./lib/brand');

const app = express();
const PORT = process.env.PORT || 3000;
// ---------- hosting: behind a proxy (Render, Railway, Caddy …) set TRUST_PROXY=1 so HTTPS and client IPs are detected ----------
if (process.env.TRUST_PROXY) app.set('trust proxy', /^\d+$/.test(process.env.TRUST_PROXY) ? Number(process.env.TRUST_PROXY) : process.env.TRUST_PROXY);
// Setup key: a brand-new installation can only be set up or restored with it. Without SETUP_TOKEN in the
// environment a random key is made at start-up, written to the server log and to setup-key.txt in the data folder.
const SETUP_TOKEN = process.env.SETUP_TOKEN || (() => {
  if (main.data.settings) return require('crypto').randomBytes(18).toString('base64url'); // already set up: never needed
  const key = require('crypto').randomBytes(9).toString('hex');
  try { fs.writeFileSync(path.join(main.dir || process.env.DATA_DIR || path.join(__dirname, 'data'), 'setup-key.txt'), key + '\n', { mode: 0o600 }); } catch {}
  console.log(`\n  Setup key for this new installation: ${key}\n  (also saved in setup-key.txt in the data folder; set SETUP_TOKEN to choose your own)\n`);
  return key;
})();
const sameSecret = (a, b) => { const x = Buffer.from(String(a || '')), y = Buffer.from(String(b || '')); return x.length === y.length && crypto.timingSafeEqual(x, y); };
// health check for the host: 503 when saving to disk keeps failing (disk full, no permission …), so someone is alerted
app.get('/healthz', (req, res) => main.lastError ? res.status(503).type('text').send('saving failed – see the app log') : res.type('text').send('ok'));
// smaller downloads on phones (scripts, pages, lists): gzip everything bigger than 1 KB
app.use(require('compression')({ threshold: 1024 }));
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'same-origin');
  if (req.secure) res.setHeader('Strict-Transport-Security', 'max-age=15552000');
  next();
});
// ---------- website embedding & demo sandbox ----------
const ORIGIN_RE = /^https?:\/\/[a-z0-9.-]+(:\d+)?$/i;
// One-time design update: JUFA installs still on the old letter logo get the real logo and JUFA yellow.
if (main.data.settings && !main.data.settings.themeV) {
  const s = main.data.settings;
  if (/jufa/i.test(s.hotelName || '') && (!s.logo || s.logo.length <= 2)) { s.logo = '/img/jufa-logo.png'; s.accent = '#fbc71e'; }
  s.themeV = 2; main.save();
}
// Installs from before the template was remembered: JUFA installs keep the JUFA demo, all others get the general example.
if (main.data.settings && main.data.settings.template === undefined) {
  main.data.settings.template = /jufa/i.test(main.data.settings.hotelName || '') ? 'jufa' : 'example'; main.save();
}
// Improved help pages: pages nobody edited get the new text (edited pages are left alone).
if (main.data.settings && Array.isArray(main.data.wiki)) {
  const n = require('./lib/templates/jufa-house').refreshPages(main.data, new Date().toISOString());
  if (n) { main.save(); console.log('Help pages updated:', n); }
}
// Logos saved as embedded image text (older versions) become a real image file; a cut-off (broken) one is replaced.
if (main.data.settings && /^data:image\//.test(main.data.settings.logo || '')) {
  const s = main.data.settings;
  const m = /^data:image\/(png|jpe?g|webp);base64,(.+)$/.exec(s.logo);
  const buf = m ? Buffer.from(m[2], 'base64') : null;
  const ext = m && (m[1] === 'png' ? 'png' : m[1] === 'webp' ? 'webp' : 'jpg');
  const complete = buf && buf.length > 100 && (ext === 'png' ? buf.includes(Buffer.from('IEND')) : ext === 'jpg' ? buf[buf.length - 2] === 0xff && buf[buf.length - 1] === 0xd9 : buf.length === buf.readUInt32LE(4) + 8);
  if (complete) {
    const file = `brand-logo-${crypto.randomBytes(5).toString('hex')}.${ext}`;
    fs.writeFileSync(path.join(main.uploadDir, file), buf);
    s.logo = '/brand/' + file;
  } else s.logo = /jufa/i.test(s.hotelName || '') ? '/img/jufa-logo.png' : brand.initial(s.hotelName); // JUFA: legacy installs before the template set the logo
  main.save();
  console.log('Logo repaired →', s.logo);
}
// New help pages (common sense at the desk): JUFA hotels get the ones they are missing.
if (main.data.settings && Array.isArray(main.data.wiki)) {
  const house = require('./lib/templates/jufa-house'), howto = require('./lib/templates/jufa-howto');
  const n = house.addPages(main.data, new Date().toISOString(), id, [...house.wiki(), ...howto.wiki()]);
  if (n) { main.save(); console.log('New help pages added:', n); }
}
const embedCfg = () => main.data.settings?.embed || { demo: false, shiftora: false, origins: [], resetHours: 24 };
// Two public sandboxes, each with its own data:
//  /demo/ – the company's own demo (its content, logo and colour), e.g. for its website
//  /try/  – the Shiftora sales demo for other hotels: a made-up sample hotel in Shiftora blue
const SANDBOXES = {
  demo: { base: '/demo', store: () => demoStore(), on: () => !!embedCfg().demo },
  try: { base: '/try', store: () => trialStore(), on: () => !!embedCfg().shiftora || process.env.SHIFTORA_DEMO === '1', shiftora: true },
};
const sandboxOf = url => Object.values(SANDBOXES).find(s => url === s.base || url.startsWith(s.base + '/') || url.startsWith(s.base + '?'));
app.use((req, res, next) => {
  const cfg = embedCfg();
  // Only the hotel itself and the websites listed in Settings may show the platform in a frame.
  // Scripts only from this server (no inline script), no plug-ins; video frames only from YouTube/Vimeo.
  res.setHeader('Content-Security-Policy', [
    "default-src 'self'", "script-src 'self'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob: https:",
    "media-src 'self' blob: https:", "font-src 'self' data:", "connect-src 'self'", "worker-src 'self'", "manifest-src 'self'",
    "frame-src 'self' https://www.youtube-nocookie.com https://player.vimeo.com", "object-src 'none'", "base-uri 'self'", "form-action 'self'",
    `frame-ancestors 'self' ${(cfg.origins || []).filter(o => ORIGIN_RE.test(o)).join(' ')}`.trim(),
  ].join('; '));
  // the Shiftora product page is only there while the Shiftora demo is switched on
  if (/^\/shiftora(\/|$)/.test(req.url) && !SANDBOXES.try.on()) return res.status(404).send('Not found');
  const box = sandboxOf(req.url);
  if (box) {
    const rest = req.url.slice(box.base.length);
    if (!rest || rest[0] === '?') return res.redirect(302, box.base + '/' + rest);
    if (!box.on()) return res.status(404).send('<!doctype html><meta charset="utf-8"><body style="font-family:system-ui;display:grid;place-items:center;height:90vh;color:#555"><div>Die Demo ist derzeit deaktiviert. / The demo is currently switched off.</div>');
    req.url = rest;
    req.isDemo = true;
    req.demoBase = box.base;
    req.sandbox = box;
    const store = box.store();
    if (!store.data.settings) resetDemo(box);
    if (!store.data.settings.demoSeeded) seedDemoOnce(box);
    return runIn(store, next);
  }
  runIn(main, next);
});
// The Shiftora sample hotel: made up, so other hotels see the product without any customer's content.
const SHIFTORA_SAMPLE = { hotelName: 'Hotel Seeblick', logo: '/shiftora/mark.svg', accent: '#1f5fd6', productName: 'Shiftora', template: 'example',
  tagline: { de: 'Beispiel-Hotel · Demo von Shiftora', en: 'Sample hotel · Shiftora demo' } };
function resetDemo(box = SANDBOXES.demo) {
  const store = box.store();
  runIn(store, () => {
    store.wipe();
    const d = db();
    const m = box.shiftora ? SHIFTORA_SAMPLE : main.data.settings || {};
    d.settings = defaultSettings(m.hotelName);
    // the sample hotel's content is the general English example; the app itself can be switched to German
    if (box.shiftora) Object.assign(d.settings, { defaultLang: 'en', tagline: m.tagline, departments: [...d.settings.departments, 'Night audit'] });
    const sys = { id: id('u'), name: brand.productName(m), username: '__system', pass: '', role: 'admin', department: '', createdAt: now(), active: false };
    d.users.push(sys);
    // the demo shows the content of the template the company chose (Settings → Website & demo)
    applyTemplate(demoTemplateOf(m), sys.id);
    // the sample manager writes the demo's notices, events and feedback (no password: nobody signs in as her directly)
    d.users.push({ id: id('u'), name: 'Maria Huber', username: '__demo_manager', pass: '', role: 'admin', department: demoDepts(d.settings).mgmt, startDate: now().slice(0, 10), createdAt: now(), active: true });
    Object.assign(d.settings, { hotelName: m.hotelName || d.settings.hotelName, logo: m.logo || d.settings.logo, accent: m.accent || d.settings.accent,
      productName: m.productName || '', demoCreatedAt: now(), demoSeeded: false });
    store.flush();
  });
}
/** which template fills the demo: the one chosen for the demo, else the one the company started with */
function demoTemplateOf(m) {
  return [m.embed?.template, m.template].find(t => t && TEMPLATES.some(x => x.id === t)) || 'example';
}
/** the demo company's own departments for the sample people (German or English templates) */
function demoDepts(s) {
  const deps = (s && s.departments) || [], find = re => deps.find(x => re.test(x));
  const front = find(/rezeption|front|empfang|reception/i) || deps[0] || '';
  return { front, night: find(/nacht|night/i) || front, mgmt: find(/leitung|manage/i) || deps[deps.length - 1] || '' };
}
// Sample team and activity are added through the demo's own API once the demo is reachable (lib/demo-seed.js).
const seeding = new Map();
function seedDemoOnce(box = SANDBOXES.demo) {
  if (seeding.has(box.base)) return seeding.get(box.base);
  const store = box.store(), created = store.data.settings?.demoCreatedAt;
  const mgr = store.data.users.find(u => u.username === '__demo_manager');
  const newSession = userId => { const t = crypto.randomBytes(32).toString('hex'); store.data.sessions[t] = { userId, exp: Date.now() + 36e5 }; return t; };
  const p = new Promise(r => setImmediate(r))
    .then(() => mgr && seedDemo(`http://127.0.0.1:${server.address().port}${box.base}`, newSession, mgr.id, demoDepts(store.data.settings), { generic: !!box.shiftora }))
    .catch(e => console.error('Demo sample data:', e.message))
    // tried once per reset, also after an error (no endless retries)
    .finally(() => { if (store.data.settings?.demoCreatedAt === created) { store.data.settings.demoSeeded = true; store.save(); } seeding.delete(box.base); });
  seeding.set(box.base, p);
  return p;
}
setInterval(() => {
  const hours = Number(embedCfg().resetHours) || 24;
  for (const box of Object.values(SANDBOXES)) {
    const created = box.on() && box.store().data.settings?.demoCreatedAt;
    if (created && Date.now() - new Date(created) > hours * 36e5) resetDemo(box);
  }
}, 10 * 60 * 1000).unref();

const jsonSmall = express.json({ limit: '15mb' }), jsonBig = express.json({ limit: '300mb' });
app.use((req, res, next) => (req.path === '/api/backup/restore' ? jsonBig : jsonSmall)(req, res, next));

// ---------- cross-site check: changes (POST/PUT/DELETE) only from pages of this server ----------
// Browsers say where a request comes from (Sec-Fetch-Site, Origin). The platform inside a hotel website's frame is
// still this server's page, so it is "same-origin". Tools without a browser (scripts, curl) send neither and pass.
const hostOf = req => String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim().toLowerCase();
app.use('/api', (req, res, next) => {
  if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') return next();
  const site = String(req.headers['sec-fetch-site'] || '');
  if (site && site !== 'same-origin' && site !== 'none') return bad(res, 'Blocked: this request came from another website', 403);
  const origin = req.headers.origin;
  if (origin !== undefined) {
    let host = '';
    try { host = new URL(origin).host.toLowerCase(); } catch { /* "null" or broken */ }
    if (!host || (host !== hostOf(req) && host !== String(req.headers.host || '').toLowerCase())) return bad(res, 'Blocked: this request came from another website', 403);
  }
  next();
});

// ---------- last seen and last activity of each person (for trainers and managers) ----------
app.use('/api', require('./lib/checkin').activity({ db: getDb, save, pick }));

// ---------- audit log: every change made through the API is recorded (who, what, when – never the content) ----------
const AUDIT_SKIP = [/^\/api\/tours\/[^/]+\/seen$/, /^\/api\/me\/lang$/, /^\/api\/courses\/[^/]+\/lessons\//];
app.use('/api', (req, res, next) => {
  if (req.method === 'GET') return next();
  const store = currentStore();
  const p = ('/api' + req.path).replace(/^(\/api\/invite\/)[^/]+/, '$1…');
  res.on('finish', () => {
    if (AUDIT_SKIP.some(re => re.test(p))) return;
    const ok = res.statusCode < 400;
    if (!ok && !((p === '/api/login' || p === '/api/login/2fa') && res.statusCode >= 400 && res.statusCode < 500)) return;
    const d = store.data;
    d.audit = d.audit || [];
    d.audit.push({ at: new Date().toISOString(), userId: req.user?.id || '', userName: req.user?.name || (p === '/api/login' ? String(req.body?.username || '').slice(0, 60) : ''),
      method: req.method, path: p, ok, ip: req.ip, hotelId: req.hotel || '' });
    if (d.audit.length > 20000) d.audit.splice(0, d.audit.length - 20000);
    store.save();
  });
  next();
});
// Install on the phone (web app manifest) and the offline helper. The helper must always be fresh.
app.get('/sw.js', (req, res) => { res.setHeader('Cache-Control', 'no-cache'); res.setHeader('Content-Type', 'text/javascript; charset=utf-8'); res.sendFile(path.join(__dirname, 'public', 'sw.js')); });
app.get('/manifest.webmanifest', (req, res) => {
  const demo = !!req.isDemo, s = (demo ? getDb() : main.data)?.settings || {};
  const name = String(s.hotelName || brand.productName(s)).slice(0, 60), accent = brand.accentOf(s);
  res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
  res.json({ name: demo ? name + ' Demo' : name, short_name: name.length > 12 ? name.split(/\s+/)[0].slice(0, 12) : name, start_url: demo ? req.demoBase + '/' : '/',
    scope: demo ? req.demoBase + '/' : '/', display: 'standalone', background_color: '#f6f6f4', theme_color: accent, lang: s.defaultLang || 'de',
    icons: [{ src: '/img/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' }, { src: '/img/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }] });
});
app.use(express.static(path.join(__dirname, 'public')));
app.get('/vendor/marked.js', (req, res) => res.sendFile(path.join(__dirname, 'node_modules', 'marked', 'lib', 'marked.umd.js')));

const db = getDb;

// ---------- helpers ----------
// ---------- permission groups (see lib/permissions.js) ----------
const { PERMISSIONS, PERM_KEYS, migrate } = require('./lib/permissions');
const look = require('./lib/lookup');
const groups = () => db().settings?.groups || [];
const groupOf = u => groups().find(g => g.id === u.role);
const permsOf = u => new Set(groupOf(u)?.perms || []);
/** can(user, 'perm') – or several: can(user, 'a', 'b') = any of them */
const can = (u, ...ps) => { const p = permsOf(u); return ps.some(x => p.has(x)); };
function hash(pw, salt = crypto.randomBytes(16).toString('hex')) {
  return salt + ':' + crypto.scryptSync(pw, salt, 64).toString('hex');
}
function verify(pw, stored) {
  const [salt, h] = (stored || '').split(':');
  if (!salt || !h) return false;
  const a = Buffer.from(h, 'hex');
  const b = crypto.scryptSync(pw, salt, 64);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
const publicUser = u => u && ({ id: u.id, name: u.name, username: u.username, role: u.role, department: u.department, startDate: u.startDate, active: u.active !== false, pathId: u.pathId || '', lang: u.lang || '', hotels: u.hotels || [], email: u.email || '', mailOff: !!u.mailOff, techLevel: u.techLevel || '', simpleMenu: typeof u.simpleMenu === 'boolean' ? u.simpleMenu : null, invited: !!(u.invite && u.invite.exp > Date.now() && u.invite.purpose !== 'reset'), noPassword: !u.pass, joinedAt: u.joinedAt || '' });

// ---------- languages ----------
// Content text can be a plain string or { de: '...', en: '...' }.
const LANGS = ['de', 'en'];
function tx(v, max = 20000) {
  if (v && typeof v === 'object' && !Array.isArray(v)) {
    const o = {};
    for (const l of LANGS) if (v[l] != null && String(v[l]).trim() !== '') o[l] = String(v[l]).slice(0, max);
    return o;
  }
  return String(v ?? '').slice(0, max);
}
function pick(v, lang) {
  if (v && typeof v === 'object' && !Array.isArray(v)) return v[lang] ?? v.de ?? v.en ?? Object.values(v)[0] ?? '';
  return v ?? '';
}
const hasText = v => !!String(pick(v, 'de') || pick(v, 'en')).trim();
const langOf = u => (u && u.lang) || db().settings?.defaultLang || 'en';
const cookie = (req, name) => (req.headers.cookie || '').split(';').map(s => s.trim().split('=')).find(([k]) => k === name)?.[1];
const bad = (res, msg, code = 400) => res.status(code).json({ error: msg });
const str = (v, max = 20000) => String(v ?? '').slice(0, max);
const userName = uid => db().users.find(u => u.id === uid)?.name || 'Former staff';

/** auth() = any signed-in user; auth('perm') or auth('a', 'b') = needs one of these permissions */
let sec = null; // lib/security.js, wired below
const TFA_OPEN = [/^\/api\/me$/, /^\/api\/me\/2fa/, /^\/api\/me\/lang$/, /^\/api\/logout$/, /^\/api\/groups$/];
const migrated = new WeakMap(); // data → change counter when migrate() last ran
function auth(...perms) {
  return (req, res, next) => {
    // groups/hotels repair: only needed again after something changed (it walks all users and records)
    const d = db();
    if (migrated.get(d) !== dataVer()) { if (migrate(d)) save(); migrated.set(d, dataVer()); }
    const s = d.sessions[tokenOf(req)];
    if (!s || s.exp < Date.now()) return bad(res, 'Please sign in', 401);
    const u = look(d).user(s.userId);
    if (!u || u.active === false) return bad(res, 'Please sign in', 401);
    if (perms.length && !can(u, ...perms)) return bad(res, 'You do not have permission for this', 403);
    // the hotel requires two-step sign-in for this person and it isn't set up yet: only the setup works
    if (sec && sec.must(u) && !TFA_OPEN.some(re => re.test(req.path))) return res.status(403).json({ error: 'Please turn on two-step sign-in first', code: '2fa_required' });
    req.user = u;
    req.hotel = resolveHotel(req, u);
    Object.defineProperty(u, '_hotel', { value: req.hotel, writable: true, configurable: true, enumerable: false });
    next();
  };
}
const canEdit = u => can(u, 'content.edit');

// ---------- several hotels ----------
// Every request works in one hotel (header X-Hotel, or ?hotel= for file links). '*' = all hotels (head office only).
const hotelList = () => db().settings?.hotels || [];
const hotelIds = () => hotelList().map(h => h.id);
const hotelName = hid => hotelList().find(h => h.id === hid)?.name || '';
const userHotels = u => can(u, 'hotels.all') ? hotelIds() : (u.hotels || []).filter(h => hotelIds().includes(h));
/** content (wiki page, checklist) visible in this hotel? empty list = all hotels */
const hotelOk = (hotel, list) => !hotel || hotel === '*' || !list || !list.length || list.includes(hotel);
/** person works in this hotel? */
const userHere = (hotel, u) => !hotel || hotel === '*' || (u.hotels || []).includes(hotel);
/** record (submission, handover, thread) belongs to this hotel? empty = all hotels */
const recordHere = (hotel, hid) => !hotel || hotel === '*' || !hid || hid === hotel;
function resolveHotel(req, u) {
  const all = can(u, 'hotels.all'), mine = userHotels(u);
  const h = String(req.headers['x-hotel'] || req.query.hotel || '');
  if (h === '*' ? all : mine.includes(h)) return h;
  const home = (u.hotels || []).find(x => mine.includes(x));
  return home || (all ? '*' : mine[0] || '');
}
/** hotel a new record is saved for */
const homeOf = req => req.hotel && req.hotel !== '*' ? req.hotel : ((req.user.hotels || []).find(h => hotelIds().includes(h)) || hotelIds()[0] || '');
/** hotels a wiki page / checklist applies to. Without content.central only one's own hotels – never "all hotels". */
function scopeHotels(req, wanted) {
  let list = (Array.isArray(wanted) ? wanted : []).map(String).filter(h => hotelIds().includes(h));
  if (can(req.user, 'content.central')) return [...new Set(list)];
  const mine = userHotels(req.user);
  list = list.filter(h => mine.includes(h));
  return [...new Set(list.length ? list : [homeOf(req)].filter(Boolean))];
}
const mayEditItem = (req, item) => can(req.user, 'content.central') || ((item.hotels || []).length > 0 && item.hotels.every(h => userHotels(req.user).includes(h)));
/** settings sent to the browser: never the mail password; mail settings only for admins */
// JUFA's Shiji test system was set up before the tenant field existed: show its tenant until an admin sets one
const withTenant = s => (s.shijiTenant === undefined && /\.abovecloud\.io\//i.test(s.shijiUrl || '') ? { ...s, shijiTenant: 'JUFAUAT' } : s);
const settingsOut = (s, u) => { const { mail, ...rest } = { ...withTenant(s || {}), product: brand.productName(s) }; return can(u, 'settings.manage') && mail ? { ...rest, mail: { ...mail, pass: '', hasPass: !!mail.pass } } : rest; };

// Sign-in token: from the Authorization header (works inside embedded frames, where browsers often block cookies)
// or from the cookie. Links to files (PDFs, pictures, CSV) carry ?fk= – a separate key of the same sign-in that
// only opens files (GET), never other API calls, the full backup or the data exports.
const FILE_KEY_OK = /^\/api\/(files|sopimg|certificates|submissions\/[^/]+\/pdf|checklists\/[^/]+\/blank\.pdf|handovers\/pdf|compliance\/pdf|qr|qr\.svg|qr\/pdf|reports|contacts)(\/|\.|\?|$)/;
const FILE_KEY_NEVER = /^\/api\/(backup|export|me\/export)(\/|\?|$)/;
const fileKeys = new WeakMap();   // sessions object → Map(file key → token)
function tokenByFileKey(fk) {
  const sessions = db().sessions;
  let m = fileKeys.get(sessions);
  if (!m || (m.has(fk) && !sessions[m.get(fk)]) || !m.has(fk)) {
    m = new Map(); for (const [t, s] of Object.entries(sessions)) if (s.fk) m.set(s.fk, t);
    fileKeys.set(sessions, m);
  }
  return m.get(fk) || '';
}
function tokenOf(req) {
  const h = /^Bearer (\w+)$/.exec(req.headers.authorization || '');
  if (h) return h[1];
  const c = cookie(req, 'hh_session');
  if (c) return c;
  const p = '/api' + (req.path.startsWith('/api/') ? req.path.slice(4) : req.path);
  if (req.method === 'GET' && typeof req.query.fk === 'string' && /^[a-f0-9]{32}$/.test(req.query.fk) && FILE_KEY_OK.test(p) && !FILE_KEY_NEVER.test(p)) return tokenByFileKey(req.query.fk);
  return '';
}
/** the file key of this sign-in (made once, kept with the session) */
function fileKeyOf(req) {
  const t = /^Bearer (\w+)$/.exec(req.headers.authorization || '')?.[1] || cookie(req, 'hh_session');
  const s = t && db().sessions[t];
  if (!s) return '';
  if (!s.fk) { s.fk = crypto.randomBytes(16).toString('hex'); save(); }
  return s.fk;
}
function login(req, res, user) {
  const token = crypto.randomBytes(32).toString('hex');
  db().sessions[token] = { userId: user.id, exp: Date.now() + 1000 * 60 * 60 * 24 * 14, fk: crypto.randomBytes(16).toString('hex') };
  save();
  res.setHeader('Set-Cookie', `hh_session=${token}; HttpOnly; SameSite=Lax; Path=${req.isDemo ? req.demoBase : '/'}; Max-Age=${60 * 60 * 24 * 14}${req.secure ? '; Secure' : ''}`);
  return token;
}

// ---------- setup & auth ----------
app.get('/api/status', (req, res) => {
  const s = db().settings;
  res.json({ demo: !!req.isDemo, shiftora: !!req.sandbox?.shiftora, resetHours: Number(embedCfg().resetHours) || 24, setup: !!s, setupKey: !s && !req.isDemo, product: brand.productName(s), productLogo: brand.PRODUCT_LOGO, settings: s && { hotelName: s.hotelName, tagline: s.tagline, accent: s.accent, logo: s.logo, defaultLang: s.defaultLang || 'en', product: brand.productName(s) }, templates: req.isDemo ? [] : TEMPLATES.map(t => ({ id: t.id, name: t.name })) });
});
const TEMPLATES = [
  { id: 'example', name: { de: 'Beispiel-Hotel (allgemein)', en: 'Example hotel (general)' }, build: adminId => starterContent(adminId) },
  { id: 'jufa', name: { de: 'JUFA Hotels – Rezeption & Shiji/Daylight', en: 'JUFA Hotels – Front office & Shiji/Daylight' }, build: require('./lib/templates/jufa') },
];
function applyTemplate(tid, adminId) {
  const t = TEMPLATES.find(x => x.id === tid);
  if (!t) return false;
  const c = t.build(adminId);
  const d = db();
  const old = { wiki: d.wiki || [], courses: d.courses || [], checklists: d.checklists || [], paths: d.paths || [], competencies: d.competencies || [] };
  Object.assign(d, { wiki: c.wiki, courses: c.courses, checklists: c.checklists, paths: c.paths, tours: c.tours, competencies: c.competencies || [] });
  // New content gets new ids. Carry people's assignments and progress over by matching titles,
  // so loading the template again doesn't lose plans, read confirmations, exam results or sign-offs.
  const key = v => String(v && typeof v === 'object' ? (v.de || v.en || '') : (v || '')).trim().toLowerCase();
  const match = (oldArr, newArr, f = 'title') => { const by = new Map(newArr.map(x => [key(x[f]), x])); const m = new Map(); for (const o of oldArr) { const n = by.get(key(o[f])); if (n) m.set(o.id, n); } return m; };
  const mW = match(old.wiki, d.wiki), mC = match(old.courses, d.courses), mK = match(old.checklists, d.checklists), mP = match(old.paths, d.paths, 'name'), mM = match(old.competencies, d.competencies);
  const mL = new Map(), mS = new Map();
  for (const o of old.courses) { const n = mC.get(o.id); if (n) for (const [a, b] of match(o.lessons || [], n.lessons || [])) mL.set(a, b.id); }
  for (const o of old.paths) {
    const n = mP.get(o.id); if (!n) continue;
    if (o.department !== n.department) n.department = o.department; // keep the department you chose for the plan
    const tasks = new Map((n.steps || []).filter(s => s.type === 'task').map(s => [key(s.text), s.id]));
    for (const s of o.steps || []) if (s.type === 'task' && tasks.has(key(s.text))) mS.set(s.id, tasks.get(key(s.text)));
  }
  for (const r of d.wikiReads) if (mW.has(r.pageId)) r.pageId = mW.get(r.pageId).id;
  for (const p of d.progress) if (mC.has(p.courseId)) { p.courseId = mC.get(p.courseId).id; p.lessonsDone = (p.lessonsDone || []).map(l => mL.get(l) || l); delete p.pendingDraw; }
  for (const s of d.submissions || []) if (mK.has(s.checklistId)) s.checklistId = mK.get(s.checklistId).id;
  for (const r of d.compRecords || []) if (mM.has(r.compId)) r.compId = mM.get(r.compId).id;
  for (const x of d.pathDone || []) if (mS.has(x.stepId)) x.stepId = mS.get(x.stepId);
  for (const u of d.users) if (u.pathId && mP.has(u.pathId)) u.pathId = mP.get(u.pathId).id;
  look.reset(); // ids inside records changed
  d.compRecords = (d.compRecords || []).filter(r => d.competencies.some(x => x.id === r.compId));
  // template threads replace earlier copies with the same title (loading a template twice doesn't duplicate them)
  if (c.threads) d.threads = [...c.threads, ...d.threads.filter(x => !c.threads.some(n => n.title === x.title))];
  if (c.settings) d.settings = { ...d.settings, ...c.settings, modules: { ...d.settings.modules, ...(c.settings.modules || {}) } };
  if (d.settings) d.settings.template = tid; // remembered so the website demo can show the same content
  // drop progress that pointed at removed content
  d.wikiReads = d.wikiReads.filter(r => d.wiki.some(w => w.id === r.pageId));
  d.progress = d.progress.filter(p => d.courses.some(x => x.id === p.courseId));
  for (const u of d.users) if (u.pathId && !d.paths.some(p => p.id === u.pathId)) u.pathId = '';
  return true;
}
app.post('/api/templates/:id', auth('settings.manage'), (req, res) => {
  if (req.isDemo) return bad(res, 'Not allowed', 403);
  if (!applyTemplate(req.params.id, req.user.id)) return bad(res, 'Unknown template');
  save();
  res.json({ ok: true });
});

app.post('/api/setup', (req, res) => {
  if (db().settings || req.isDemo) return bad(res, 'Already set up');
  if (!sameSecret(req.body?.setupKey, SETUP_TOKEN)) return bad(res, 'Wrong setup key. You find it in your hosting settings (SETUP_TOKEN) or in the server log.', 403);
  const { hotelName, name, username, password, template, lang } = req.body || {};
  if (!name || !username || !password || password.length < 6) return bad(res, 'Fill in every field. Password needs at least 6 characters.');
  const d = db();
  d.settings = defaultSettings(str(hotelName, 100));
  if (LANGS.includes(lang)) d.settings.defaultLang = lang;
  const admin = { id: id('u'), name: str(name, 100), username: str(username, 60).toLowerCase(), pass: hash(password), role: 'admin', department: '', startDate: now().slice(0, 10), createdAt: now(), active: true, lang: LANGS.includes(lang) ? lang : '' };
  d.users.push(admin);
  if (!template || !applyTemplate(template, admin.id)) d.tours = starterContent(admin.id).tours;
  if (str(hotelName).trim()) d.settings.hotelName = str(hotelName, 100);
  admin.department = d.settings.departments.includes('Hausleitung') ? 'Hausleitung' : (d.settings.departments.includes('Management') ? 'Management' : '');
  res.json({ ok: true, token: login(req, res, admin) });
});

app.post('/api/demo/start', (req, res) => {
  if (!req.isDemo) return bad(res, 'Not found', 404);
  const d = db();
  if (d.users.length > 500) { resetDemo(req.sandbox); return res.status(409).json({ error: 'The demo was just reset – please try again.' }); }
  // three ways in: new employee, trainer, manager (the manager sees the sample team, feedback and settings that are safe in the demo)
  const as = ['trainer', 'manager'].includes(req.body?.as) ? req.body.as : 'staff';
  const n = String(Math.floor(1000 + Math.random() * 9000));
  const lang = LANGS.includes(req.body?.lang) ? req.body.lang : d.settings.defaultLang;
  const NAME = req.sandbox?.shiftora ? { staff: 'Demo guest ', trainer: 'Demo trainer ', manager: 'Demo manager ' } : { staff: 'Demo-Gast ', trainer: 'Demo-Trainer:in ', manager: 'Demo-Leitung ' }, ROLE = { staff: 'trainee', trainer: 'trainer', manager: 'admin' };
  const u = { id: id('u'), name: NAME[as] + n, username: 'demo' + n + id(), pass: '', role: ROLE[as],
    department: as === 'manager' ? demoDepts(d.settings).mgmt : demoDepts(d.settings).front, startDate: now().slice(0, 10), createdAt: now(), active: true, lang, demo: true };
  d.users.push(u);
  res.json({ ok: true, token: login(req, res, u) });
});
app.post('/api/demo/reset', auth('settings.manage'), (req, res) => {
  if (req.isDemo) return bad(res, 'Not allowed', 403);
  resetDemo();
  res.json({ ok: true });
});
app.get('/api/embed', auth('settings.manage'), (req, res) => {
  if (req.isDemo) return bad(res, 'Not allowed', 403);
  const store = demoStore();
  res.json({ ...embedCfg(), demoCreatedAt: store.data.settings?.demoCreatedAt || null, demoUsers: store.data.users.filter(u => u.demo).length });
});
app.put('/api/embed', auth('settings.manage'), (req, res) => {
  if (req.isDemo) return bad(res, 'Not allowed', 403);
  const b = req.body || {};
  const origins = (Array.isArray(b.origins) ? b.origins : []).map(o => String(o).trim().replace(/\/+$/, '')).filter(Boolean);
  const badOrigin = origins.find(o => !ORIGIN_RE.test(o));
  if (badOrigin) return bad(res, `"${badOrigin}" is not a website address. Use the form https://www.example.com`);
  db().settings.embed = { demo: !!b.demo, shiftora: !!b.shiftora, origins, resetHours: Math.min(720, Math.max(1, Number(b.resetHours) || 24)),
    template: TEMPLATES.some(x => x.id === b.template) ? b.template : '' };
  save();
  res.json(db().settings.embed);
});

// Password guessing: after 8 wrong attempts for one username from one address, wait 15 minutes;
// one address trying many usernames is stopped after 100 wrong attempts. Unknown usernames take as long
// as known ones (a dummy password check), so the answer time does not tell whether a username exists.
const loginFails = new Map(), ipFails = new Map();
const LOGIN_LOCK_MS = 15 * 60 * 1000, IP_FAILS_MAX = 100;
const DUMMY_HASH = hash(crypto.randomBytes(12).toString('hex'));
setInterval(() => { const n = Date.now(); for (const m of [loginFails, ipFails]) for (const [k, v] of m) if (v.until < n) m.delete(k); }, 10 * 60 * 1000).unref();
const bump = (m, k) => { const f = m.get(k), cur = f && f.until > Date.now() ? f : { count: 0 }; m.set(k, { count: cur.count + 1, until: Date.now() + LOGIN_LOCK_MS }); };
app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {};
  const k = req.ip + '|' + str(username).toLowerCase();
  const f = loginFails.get(k), fi = ipFails.get(req.ip);
  if ((f && f.count >= 8 && f.until > Date.now()) || (fi && fi.count >= IP_FAILS_MAX && fi.until > Date.now())) return bad(res, 'Too many wrong attempts. Please wait 15 minutes and try again.', 429);
  const u = db().users.find(x => x.username === str(username).toLowerCase() && x.active !== false);
  const ok = verify(str(password), u && u.pass ? u.pass : DUMMY_HASH) && !!u && !!u.pass;
  if (!ok) {
    bump(loginFails, k); bump(ipFails, req.ip);
    return bad(res, 'Wrong username or password', 401);
  }
  loginFails.delete(k);
  if (sec && sec.enabled(u)) return res.json({ ok: true, twoFactor: true, ticket: sec.startSecondStep(u) });
  req.user = u;
  res.json({ ok: true, token: login(req, res, u) });
});
app.post('/api/logout', (req, res) => {
  delete db().sessions[tokenOf(req)];
  save();
  res.setHeader('Set-Cookie', `hh_session=; Path=${req.isDemo ? req.demoBase : '/'}; Max-Age=0`);
  res.json({ ok: true });
});
// Permission groups: list (everyone needs the names) and edit (settings.manage)
app.get('/api/groups', auth(), (req, res) => {
  res.json({ groups: groups().map(g => ({ ...g, members: db().users.filter(u => u.role === g.id && u.active !== false).length })), permissions: PERMISSIONS });
});
app.put('/api/groups', auth('settings.manage'), (req, res) => {
  const list = Array.isArray(req.body?.groups) ? req.body.groups : null;
  if (!list || !list.length) return bad(res, 'At least one group is needed');
  const seen = new Set();
  const out = [];
  for (const g of list) {
    const gid = String(g.id || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 30) || id('g');
    if (seen.has(gid)) return bad(res, 'Two groups have the same id');
    seen.add(gid);
    if (!hasText(g.name)) return bad(res, 'Every group needs a name');
    out.push({ id: gid, name: tx(g.name, 60), description: tx(g.description, 300), locked: gid === 'admin',
      perms: gid === 'admin' ? [...PERM_KEYS] : [...new Set((g.perms || []).filter(p => PERM_KEYS.includes(p)))] });
  }
  if (!out.some(g => g.id === 'admin')) return bad(res, 'The Manager / Admin group cannot be deleted');
  const removed = groups().filter(g => !seen.has(g.id));
  const inUse = removed.find(g => db().users.some(u => u.role === g.id && u.active !== false));
  if (inUse) return bad(res, `Move the people in “${pick(inUse.name, langOf(req.user))}” to another group before deleting it`);
  for (const u of db().users) if (!seen.has(u.role)) u.role = out.find(g => g.id === 'receptionist') ? 'receptionist' : out[out.length - 1].id;
  db().settings.groups = out;
  save();
  res.json(out);
});
// New starters (until the end of week 2) get the "My first week" page as their start page.
// Managers only when they came in through an invite link (the admin who set up the hotel is no new starter).
const isNewHire = u => { const n = require('./lib/onboard').dayNumber(u.startDate); return n !== null && n <= 14 && n >= -60 && (!!u.joinedAt || !can(u, 'people.manage')) && !!onboardingFor(u); };
// Pages with nothing in them yet are left out of the menu (people who fill them still see them).
const emptyPages = u => ({
  videos: !canEdit(u) && !(app.locals.videoCount ? app.locals.videoCount(u) : 1),
  daily: !can(u, 'daily.manage') && !db().dailyTasks.some(t => t.userId === u.id),
});
app.get('/api/me', auth(), (req, res) => {
  const seen = db().tourSeen.filter(x => x.userId === req.user.id).map(x => x.tourId);
  res.json({ user: { ...publicUser(req.user), practice: req.user.practice || {}, perms: [...permsOf(req.user)], newHire: isNewHire(req.user), empty: emptyPages(req.user), twoFactor: sec.enabled(req.user), must2fa: sec.must(req.user) }, settings: settingsOut(db().settings, req.user), toursSeen: seen,
    hotel: req.hotel, hotels: hotelList().filter(h => userHotels(req.user).includes(h.id)), fileKey: fileKeyOf(req) });
});
app.put('/api/me/prefs', auth(), (req, res) => {
  const b = req.body || {};
  if ('email' in b) { const e = str(b.email, 200).trim(); if (e && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(e)) return bad(res, 'Please enter a valid email address'); req.user.email = e; }
  if ('mailOff' in b) req.user.mailOff = !!b.mailOff;
  // short menu: true / false, or null = automatic (on for new starters)
  if ('simpleMenu' in b) { if (b.simpleMenu === null) delete req.user.simpleMenu; else req.user.simpleMenu = !!b.simpleMenu; }
  // asked at first sign-in: how sure the person is with computers and phones
  if ('techLevel' in b) { if (!['beginner', 'confident'].includes(b.techLevel)) return bad(res, 'Choose beginner or confident'); req.user.techLevel = b.techLevel; }
  save(); res.json(publicUser(req.user));
});
app.put('/api/me/lang', auth(), (req, res) => {
  if (!LANGS.includes(req.body?.lang)) return bad(res, 'Unknown language');
  req.user.lang = req.body.lang;
  save();
  res.json({ ok: true });
});
app.post('/api/me/password', auth(), (req, res) => {
  const { current, next } = req.body || {};
  if (!verify(str(current), req.user.pass)) return bad(res, 'Current password is wrong');
  if (!next || next.length < 8) return bad(res, 'New password needs at least 8 characters');
  if (String(next).toLowerCase().includes(req.user.username)) return bad(res, 'Your password must not contain your username');
  req.user.pass = hash(next);
  // other devices are signed out; this one stays signed in
  const mine = tokenOf(req);
  for (const [k, v] of Object.entries(db().sessions)) if (v.userId === req.user.id && k !== mine) delete db().sessions[k];
  save(); sec.notify(req.user, 'password');
  res.json({ ok: true });
});

// ---------- brand images (logo, page photos, course covers) ----------
// Stored with the uploads (so they are in the full backup) but served publicly: the logo must show on the login page too.
const BRAND_RE = /^brand-[a-z0-9]{1,30}-[a-f0-9]{10}\.(png|jpg|webp)$/;
const BRAND_TYPES = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp' };
app.post('/api/brand/:slot', auth('settings.manage', 'content.edit'), express.raw({ type: () => true, limit: '15mb' }), (req, res) => {
  if (req.isDemo) return bad(res, 'Not allowed', 403);
  const b = req.body;
  if (!Buffer.isBuffer(b) || b.length < 8) return bad(res, 'The file is empty');
  const ext = b[0] === 0x89 && b[1] === 0x50 ? 'png' : b[0] === 0xff && b[1] === 0xd8 ? 'jpg' : b.slice(0, 4).toString() === 'RIFF' && b.slice(8, 12).toString() === 'WEBP' ? 'webp' : '';
  if (!ext) return bad(res, 'Please use a PNG, JPG or WebP image');
  const slot = String(req.params.slot).toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 30) || 'img';
  const file = `brand-${slot}-${crypto.randomBytes(5).toString('hex')}.${ext}`;
  fs.writeFileSync(path.join(main.uploadDir, file), b);
  res.json({ url: '/brand/' + file });
});
app.get('/brand/:file', (req, res) => {
  const f = req.params.file;
  if (!BRAND_RE.test(f) || !fs.existsSync(path.join(main.uploadDir, f))) return res.status(404).end();
  res.setHeader('Content-Type', BRAND_TYPES[f.split('.').pop()]);
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.sendFile(path.join(main.uploadDir, f));
});
const imgPath = v => (typeof v === 'string' && /^\/(brand|img)\/[\w./-]{1,200}$/.test(v) && !v.includes('..')) ? v : '';

// ---------- settings ----------
app.put('/api/settings', auth('settings.manage'), (req, res) => {
  if (req.isDemo) return bad(res, 'Not allowed', 403);
  const s = db().settings, b = req.body || {};
  if ('hotelName' in b) s.hotelName = str(b.hotelName, 100).trim() || s.hotelName;
  if ('productName' in b) s.productName = str(b.productName, 60).trim();
  if ('accent' in b) { if (!brand.HEX.test(String(b.accent || ''))) return bad(res, 'The brand colour must look like #1a2b3c'); s.accent = String(b.accent).toLowerCase(); }
  if ('logo' in b) {
    const l = str(b.logo, 500).trim();
    if (l.startsWith('data:')) return bad(res, 'Please use the “Upload image” button for the logo');
    if (l.length > 4 && !imgPath(l) && !/^https:\/\/[^\s"'<>]+$/.test(l)) return bad(res, 'The logo must be an uploaded image, an image address or 1–2 letters / an emoji');
    s.logo = l;
  }
  if (b.pagePhotos && typeof b.pagePhotos === 'object') s.pagePhotos = Object.fromEntries(Object.entries(b.pagePhotos).filter(([k, v]) => /^[a-z]{2,20}$/.test(k) && imgPath(v)).map(([k, v]) => [k, imgPath(v)]));
  for (const k of ['tagline', 'welcome']) if (k in b) s[k] = tx(b[k], 2000);
  if (LANGS.includes(b.defaultLang)) s.defaultLang = b.defaultLang;
  for (const k of ['departments', 'shifts', 'wikiCategories', 'threadCategories'])
    if (Array.isArray(b[k])) s[k] = b[k].map(x => str(x, 80).trim()).filter(Boolean);
  if (b.modules) for (const k of Object.keys(s.modules)) if (k in b.modules) s.modules[k] = !!b.modules[k];
  if ('requireAllItems' in b) s.requireAllItems = !!b.requireAllItems;
  if (Array.isArray(b.hotels)) {
    const old = new Map(hotelList().map(h => [h.id, h]));
    const next = b.hotels.slice(0, 500).map(h => ({ id: old.has(h?.id) ? h.id : id('h'), name: str(h?.name, 120).trim(), city: str(h?.city, 80).trim(), region: str(h?.region, 80).trim() })).filter(h => h.name);
    if (!next.length) return bad(res, 'Keep at least one hotel');
    const gone = [...old.keys()].filter(k => !next.some(h => h.id === k));
    const busy = gone.filter(k => db().users.some(u => u.active !== false && (u.hotels || []).length === 1 && u.hotels[0] === k));
    if (busy.length) return bad(res, 'Move the staff of “' + old.get(busy[0]).name + '” to another hotel before removing it');
    s.hotels = next;
    for (const u of db().users) u.hotels = (u.hotels || []).filter(h => !gone.includes(h));
  }
  if (b.mail && typeof b.mail === 'object') {
    const m = b.mail, o = s.mail || {};
    s.mail = { enabled: !!m.enabled, host: str(m.host, 200).trim(), port: Math.max(1, Math.min(65535, Number(m.port) || 587)), secure: !!m.secure, user: str(m.user, 200).trim(),
      pass: m.pass ? str(m.pass, 500) : (o.pass || ''), from: str(m.from, 200).trim(), hour: Math.max(0, Math.min(23, Number(m.hour ?? 7))), appUrl: str(m.appUrl, 300).trim().replace(/\/+$/, ''), lastRun: o.lastRun || '' };
  }
  if (Array.isArray(b.wikiAreas)) s.wikiAreas = b.wikiAreas.slice(0, 20).map(a => ({ name: str(a?.name, 80).trim(), desc: a?.desc ? tx(a.desc, 300) : '', categories: (Array.isArray(a?.categories) ? a.categories : []).map(x => str(x, 80).trim()).filter(Boolean) })).filter(a => a.name);
  if ('shijiUrl' in b) { const u = str(b.shijiUrl, 500).trim(); if (u && !/^https:\/\/[^\s"'<>]+$/i.test(u)) return bad(res, 'The Shiji address must start with https://'); s.shijiUrl = u; }
  if ('shijiTenant' in b) { const v = str(b.shijiTenant, 60).trim(); if (!/^[A-Za-z0-9_-]*$/.test(v)) return bad(res, 'The tenant ID may only contain letters, numbers, - and _'); s.shijiTenant = v; }
  save();
  res.json(settingsOut(s, req.user));
});

// Export / import all configuration and content (not users or history)
const CONFIG_KEYS = ['wiki', 'courses', 'checklists', 'paths', 'tours', 'competencies'];
// ---------- full backup: everything incl. staff, results, shift history, PDFs and uploads ----------
const fileSafe = n => /^[\w.-]+$/.test(n) && !n.startsWith('.');
function readFiles(dir) { const out = {}; for (const n of fs.readdirSync(dir)) if (fileSafe(n) && fs.statSync(path.join(dir, n)).isFile()) out[n] = fs.readFileSync(path.join(dir, n)).toString('base64'); return out; }
app.get('/api/backup', auth('settings.manage'), (req, res) => {
  if (req.isDemo) return bad(res, 'Not allowed', 403);
  const out = { format: 'hotelhub-backup', version: 1, createdAt: now(), hotelName: db().settings?.hotelName || '', db: { ...db(), sessions: {} }, files: { pdfs: readFiles(pdfDir()), uploads: readFiles(uploadDir()) } };
  res.setHeader('Content-Disposition', `attachment; filename="hotelhub-backup-${now().slice(0, 10)}.json"`);
  res.json(out);
});
app.post('/api/backup/restore', (req, res, next) => {
  // before setup (moving to a new server): only with the setup key, if one is configured
  if (!db().settings && !req.isDemo) {
    if (!sameSecret(req.body?.setupKey, SETUP_TOKEN)) return bad(res, 'Wrong setup key. You find it in your hosting settings (SETUP_TOKEN) or in the server log.', 403);
    return restoreBackup(req, res);
  }
  auth('settings.manage')(req, res, () => restoreBackup(req, res));
});
function restoreBackup(req, res) {
  if (req.isDemo) return bad(res, 'Not allowed', 403);
  const b = req.body?.backup;
  if (!b || b.format !== 'hotelhub-backup' || !b.db || !b.db.settings || !Array.isArray(b.db.users)) return bad(res, 'This is not a full backup file.');
  const store = currentStore();
  // safety copy of the current state
  const safeDir = path.join(store.dir, 'backups'); fs.mkdirSync(safeDir, { recursive: true });
  if (store.data.settings) fs.writeFileSync(path.join(safeDir, `before-restore-${now().replace(/[:.]/g, '-')}.json`), JSON.stringify(store.data));
  for (const [dir, files] of [[store.pdfDir, b.files?.pdfs || {}], [store.uploadDir, b.files?.uploads || {}]]) {
    for (const n of fs.readdirSync(dir)) if (fileSafe(n)) fs.unlinkSync(path.join(dir, n));
    for (const [n, data] of Object.entries(files)) if (fileSafe(n)) fs.writeFileSync(path.join(dir, n), Buffer.from(String(data), 'base64'));
  }
  store.data = { ...b.db };
  for (const k of ['users', 'wiki', 'wikiReads', 'wikiFeedback', 'courses', 'progress', 'threads', 'checklists', 'submissions', 'paths', 'pathDone', 'tours', 'tourSeen', 'competencies', 'compRecords', 'dailyTasks', 'audit']) if (!Array.isArray(store.data[k])) store.data[k] = [];
  // everyone signs in again after a restore (old sign-ins from the file are not used)
  store.data.sessions = {};
  store.flush();
  res.json({ ok: true, users: store.data.users.length });
}
app.get('/api/export', auth('settings.manage'), (req, res) => {
  // never the mail password (the file is often emailed or kept on a laptop)
  const settings = JSON.parse(JSON.stringify(db().settings || {}));
  if (settings.mail) settings.mail.pass = '';
  const out = { exportedAt: now(), settings };
  for (const k of CONFIG_KEYS) out[k] = db()[k];
  res.setHeader('Content-Disposition', 'attachment; filename="hotelhub-config.json"');
  res.json(out);
});
app.post('/api/import', auth('settings.manage'), (req, res) => {
  const b = req.body || {};
  if (b.settings && typeof b.settings === 'object') {
    const keepPass = db().settings?.mail?.pass || '';
    db().settings = { ...db().settings, ...b.settings };
    // the export has no mail password: keep the one this server already has
    if (db().settings.mail && typeof db().settings.mail === 'object') db().settings.mail = { ...db().settings.mail, pass: keepPass };
  }
  for (const k of CONFIG_KEYS) if (Array.isArray(b[k])) db()[k] = b[k];
  save();
  res.json({ ok: true });
});

// ---------- users ----------
app.get('/api/users', auth(), (req, res) => {
  // everyone gets names (for lists); details only with people.view / people.manage
  const list = db().users.filter(u => u.username !== '__system' && userHere(req.hotel, u)).map(publicUser);
  res.json(can(req.user, 'people.view', 'people.manage') ? list : list.map(u => ({ id: u.id, name: u.name, department: u.department, role: u.role })));
});
/** hotels a person may be put into by this manager (head office: any; others: only their own hotels) */
function userHotelsFrom(req, wanted) {
  const allowed = userHotels(req.user);
  const list = (Array.isArray(wanted) ? wanted : []).map(String).filter(h => allowed.includes(h));
  return list.length ? [...new Set(list)] : [homeOf(req)].filter(Boolean);
}
// Only people with settings.manage may put someone into a group that has settings.manage.
// Nobody can hand out rights they don't have themselves: a group may only be given by someone who holds all its permissions.
const mayAssign = (actor, gid) => { const g = groups().find(x => x.id === gid); if (!g) return false; const mine = permsOf(actor); return g.perms.every(p => mine.has(p)); };
// …and nobody can change (password, group, invite, two-step reset) a person who has rights they don't have.
const mayActOn = (actor, u) => { const mine = permsOf(actor); return [...permsOf(u)].every(p => mine.has(p)); };
app.post('/api/users', auth('people.manage'), (req, res) => {
  const b = req.body || {};
  // no password = the new hire sets their own through an invite link
  if (!b.name || !b.username || (!b.password && !b.invite)) return bad(res, 'Name, username and a temporary password are required');
  const username = str(b.username, 60).toLowerCase().trim();
  if (db().users.some(u => u.username === username)) return bad(res, 'That username is taken');
  const role = mayAssign(req.user, b.role) ? b.role : (groups().find(g => g.id === 'trainee') ? 'trainee' : 'receptionist');
  const hs = userHotelsFrom(req, b.hotels);
  const email = str(b.email, 200).trim();
  if (email && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) return bad(res, 'Please enter a valid email address');
  const u = { id: id('u'), name: str(b.name, 100), username, pass: b.password ? hash(str(b.password)) : '', role, department: str(b.department, 80), startDate: str(b.startDate, 10) || now().slice(0, 10), pathId: str(b.pathId, 40), createdAt: now(), active: true, hotels: hs, email };
  db().users.push(u);
  save();
  res.json(publicUser(u));
});
app.put('/api/users/:id', auth('people.manage'), (req, res) => {
  const u = db().users.find(x => x.id === req.params.id);
  if (!u) return bad(res, 'Not found', 404);
  if (!mayActOn(req.user, u)) return bad(res, 'You can’t change someone who has more rights than you', 403);
  if (!can(req.user, 'hotels.all') && !(u.hotels || []).some(h => userHotels(req.user).includes(h))) return bad(res, 'This person works in another hotel', 403);
  const b = req.body || {};
  if (Array.isArray(b.hotels)) {
    // keep hotels the manager can't see, change only the ones they manage
    const allowed = userHotels(req.user), keep = (u.hotels || []).filter(h => !allowed.includes(h));
    const next = [...new Set([...keep, ...b.hotels.map(String).filter(h => allowed.includes(h))])];
    if (next.length) u.hotels = next;
  }
  if ('email' in b) { const e = str(b.email, 200).trim(); if (e && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(e)) return bad(res, 'Please enter a valid email address'); u.email = e; }
  if ('mailOff' in b) u.mailOff = !!b.mailOff;
  for (const k of ['name', 'department', 'startDate', 'pathId']) if (k in b) u[k] = str(b[k], 100);
  if (b.role && b.role !== u.role) {
    if (!mayAssign(req.user, b.role)) return bad(res, 'You cannot assign this group', 403);
    if (u.id === req.user.id && can(u, 'settings.manage') && !groups().find(g => g.id === b.role)?.perms.includes('settings.manage')) return bad(res, "You can't remove your own admin role");
    u.role = b.role;
  }
  if ('active' in b) {
    if (u.id === req.user.id) return bad(res, "You can't deactivate yourself");
    u.active = !!b.active;
  }
  if (b.password) { u.pass = hash(str(b.password)); delete u.invite; for (const [k, v] of Object.entries(db().sessions)) if (v.userId === u.id) delete db().sessions[k]; }
  save();
  res.json(publicUser(u));
});

// ---------- wiki ----------
const canSeePage = (p, u) => (!p.managersOnly || can(u, 'wiki.trainer', 'content.edit')) && hotelOk(u._hotel, p.hotels); // trainer-only pages, own hotel
app.get('/api/wiki', auth('wiki.view'), (req, res) => {
  const reads = new Set(look(db()).readsOf(req.user.id).map(r => r.pageId));
  const lang = langOf(req.user);
  const readCount = {}; for (const w of db().wiki) readCount[w.id] = look(db()).readsOfPage(w.id).length;
  const mins = b => readMins(b, lang);
  res.json(db().wiki.filter(p => canSeePage(p, req.user)).map(p => ({ id: p.id, mins: mins(p.body), reads: readCount[p.id] || 0, cover: firstImage(p.body), title: p.title, category: p.category, departments: p.departments, hotels: p.hotels || [], mayEdit: mayEditItem(req, p), updatedAt: p.updatedAt, requireRead: p.requireRead, managersOnly: !!p.managersOnly, order: p.order || 0, read: reads.has(p.id),
    excerpt: wikiExcerpt(p.body, lang) })));
});
// Full-text search over the wiki, course lessons and checklists. A result matches if ANY search word appears
// (pages that contain more of the words rank first). Each result carries the matching passages – the
// actual sentences, list items or table rows with their section heading – not just the page title.
// Umlauts and accents are ignored (Gaste = Gäste, Ubergabe = Übergabe).
const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss');
const inline = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim();
/** Split markdown into searchable blocks: { heading, text } – one per paragraph, list item, table row or quote. */
function mdBlocks(md) {
  const out = []; let heading = '', para = [], header = null;
  const flush = () => { if (para.length) out.push({ heading, text: inline(para.join(' ')) }); para = []; };
  for (const raw of String(md || '').split('\n')) {
    const line = raw.trim();
    if (!line) { flush(); header = null; continue; }
    const h = line.match(/^#{1,6}\s+(.*)/);
    if (h) { flush(); header = null; heading = inline(h[1]); continue; }
    if (/^\|/.test(line)) {
      flush();
      if (/^\|[\s:|-]+\|?$/.test(line)) continue; // separator row
      const cells = line.replace(/^\||\|$/g, '').split('|').map(inline);
      if (!header) { header = cells; continue; }
      out.push({ heading, text: cells.map((c, i) => header[i] && i ? `${header[i]}: ${c}` : c).filter(Boolean).join(' · ') });
      continue;
    }
    header = null;
    const li = line.match(/^(?:[-*+]|\d+[.)])\s+(?:\[[ xX]\]\s+)?(.*)/);
    if (li) { flush(); out.push({ heading, text: inline(li[1]) }); continue; }
    para.push(line.replace(/^>\s?/, ''));
  }
  flush();
  return out.filter(b => b.text);
}
function trimAround(text, wordsF, max = 280) {
  if (text.length <= max) return text;
  const f = fold(text);
  const pos = Math.min(...wordsF.map(w => f.indexOf(w)).filter(i => i >= 0), text.length);
  const start = Math.max(0, Math.min(pos - 90, text.length - max));
  return (start > 0 ? '…' : '') + text.slice(start, start + max).trim() + (start + max < text.length ? '…' : '');
}
/** Score blocks against the words; return the best passages (in page order) and stats. */
function passagesFor(blocks, words, limit = 4, has = (f, w) => f.includes(w)) {
  const hits = [];
  blocks.forEach((b, i) => {
    const f = fold(b.text), hf = fold(b.heading);
    const found = words.filter(w => has(f, w));
    if (!found.length) return;
    const score = found.length * 10 + found.reduce((n, w) => n + f.split(w).length - 1, 0) + words.filter(w => has(hf, w)).length * 3;
    hits.push({ i, heading: b.heading, text: trimAround(b.text, found), score, found });
  });
  const most = Math.max(0, ...hits.map(h => h.found.length)); // prefer passages that contain the most search words
  const best = hits.filter(h => h.found.length === most).sort((a, b) => b.score - a.score).slice(0, limit).sort((a, b) => a.i - b.i);
  return { count: hits.length, found: new Set(hits.flatMap(h => h.found)), passages: best.map(({ heading, text }) => ({ heading, text })) };
}
// Search modes (?mode=): 'any' (default) – any of the words; 'exact' – the whole phrase as typed, as whole words
// (also when the search is in "quotes"); 'title' – main subject: every word must be in the page title.
const searchWords = q => [...new Set(fold(q).split(/[^a-z0-9€.,:/-]+/).map(w => w.replace(/^[.,:/-]+|[.,:/-]+$/g, '')).filter(w => w.length >= 2))].slice(0, 8);
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
app.get('/api/wiki/search', auth('wiki.view'), (req, res) => {
  const raw = str(req.query.q, 300).trim();
  const quoted = /^".+"$/.test(raw);
  const mode = quoted ? 'exact' : ['exact', 'title'].includes(req.query.mode) ? req.query.mode : 'any';
  let words, has = (f, w) => f.includes(w);
  if (mode === 'exact') {
    const phrase = fold(raw.replace(/^"|"$/g, '')).replace(/\s+/g, ' ').trim();
    if (phrase.length < 2) return res.json([]);
    const re = new RegExp('(^|[^a-z0-9])' + reEsc(phrase) + '(?![a-z0-9])');
    words = [phrase]; has = (f, w) => re.test(f.replace(/\s+/g, ' '));
  } else words = searchWords(raw);
  if (!words.length) return res.json([]);
  const lang = langOf(req.user), other = lang === 'de' ? 'en' : 'de';
  const reads = new Set(look(db()).readsOf(req.user.id).map(r => r.pageId));
  const otherOf = v => (v && typeof v === 'object' ? v[other] || '' : '');
  const out = [];
  // one searchable item: title, markdown body (reader's language, falls back to the other language for passages)
  const consider = (item, title, mdMine, mdOther, extraTitle = '') => {
    const titleF = fold(pick(title, 'de') + ' ' + pick(title, 'en') + ' ' + extraTitle);
    if (mode === 'title') {
      // main subject: the page is ABOUT these words – all of them in its title (either language)
      const tF = fold(pick(title, 'de') + ' ' + pick(title, 'en'));
      if (!words.every(w => tF.includes(w))) return;
    }
    let r = passagesFor(mdBlocks(mdMine), words, 4, has);
    if (!r.count && mdOther) r = passagesFor(mdBlocks(mdOther), words, 4, has);
    const inTitle = words.filter(w => has(titleF, w));
    const matched = new Set([...inTitle, ...r.found]);
    if (!matched.size) return;
    const titleMine = fold(pick(title, lang));
    const starts = words.length && titleMine.replace(/^[a-z]?\d+\s*·\s*/, '').startsWith(words.join(' ')) ? 50 : 0; // title starts with the search
    const score = matched.size * 100 + inTitle.length * 20 + starts + Math.min(r.count, 20) * 2 - (mode === 'title' ? titleMine.length / 10 : 0);
    out.push({ ...item, title, score, matched: matched.size, of: words.length, hitCount: r.count, passages: r.passages, inTitle: inTitle.length > 0 });
  };
  for (const p of db().wiki.filter(p => canSeePage(p, req.user)))
    consider({ kind: 'wiki', id: p.id, category: p.category, requireRead: p.requireRead, read: reads.has(p.id), managersOnly: !!p.managersOnly },
      p.title, pick(p.body, lang), otherOf(p.body), p.category || '');
  if (can(req.user, 'training.view', 'content.edit'))
    for (const c of db().courses.filter(c => c.published || canEdit(req.user)))
      for (const l of c.lessons)
        consider({ kind: 'lesson', id: l.id, courseId: c.id, course: c.title, category: '' }, l.title, pick(l.body, lang), otherOf(l.body));
  if (can(req.user, 'checklists.use', 'content.edit'))
    for (const k of db().checklists.filter(k => hotelOk(req.hotel, k.hotels))) {
      const toMd = lg => [pick(k.description, lg), ...k.sections.flatMap(s => [`## ${pick(s.title, lg)}`, ...s.items.map(i => `- ${pick(i.text, lg)}`)])].join('\n');
      consider({ kind: 'checklist', id: k.id, category: k.department || '' }, k.title, toMd(lang), toMd(other));
    }
  res.json(out.sort((a, b) => b.score - a.score).slice(0, 60).map(({ score, ...r }) => ({ ...r, mode })));
});
// "Where do I click?" picture cards: every picture with a caption in the wiki pages this person may read
// (the SOP screenshots with their numbered markers, and any picture a hotel adds with a caption).
const PIC_RE = /!\[([^\]]{3,})\]\((\/api\/(?:sopimg|files)\/[\w.-]+)\)/g;
app.get('/api/picture-cards', auth('wiki.view'), (req, res) => {
  const lang = langOf(req.user), out = [];
  for (const p of db().wiki.filter(p => canSeePage(p, req.user))) {
    const body = String(pick(p.body, lang) || ''), title = pick(p.title, lang);
    let n = 0;
    for (const m of body.matchAll(PIC_RE)) out.push({ id: p.id + '-' + n++, pageId: p.id, page: title, category: p.category || '', src: m[2], caption: m[1].trim(), _o: p.order });
  }
  // the order of the wiki: category as listed in Settings, then the page order, then the title (numbers in order);
  // pictures of one page stay in page order (the sort is stable)
  const cats = (db().settings?.wikiCategories || []), ci = c => { const i = cats.indexOf(c); return i < 0 ? cats.length : i; };
  const key = s => String(s).replace(/(\d+)/g, d => d.padStart(4, '0'));
  const ord = x => Number.isFinite(x._o) ? x._o : 1e9;
  out.sort((a, b) => ci(a.category) - ci(b.category) || ord(a) - ord(b) || key(a.page).localeCompare(key(b.page)));
  res.json(out.map(({ _o, ...r }) => r));
});
app.get('/api/wiki/:id', auth('wiki.view'), (req, res) => {
  const p = db().wiki.find(x => x.id === req.params.id);
  if (!p || !canSeePage(p, req.user)) return bad(res, 'Page not found', 404);
  const reads = db().wikiReads.filter(r => r.pageId === p.id);
  const fb = (db().wikiFeedback || []).filter(f => f.pageId === p.id);
  const mine = fb.find(f => f.userId === req.user.id);
  res.json({ ...p, mayEdit: mayEditItem(req, p), updatedByName: userName(p.updatedBy), read: reads.some(r => r.userId === req.user.id), readCount: reads.length,
    myVote: mine ? (mine.up ? 'up' : 'down') : '',
    helpful: can(req.user, 'content.edit') ? { up: fb.filter(f => f.up).length, down: fb.filter(f => !f.up).length, comments: fb.filter(f => f.text).map(f => ({ text: f.text, up: f.up, at: f.at })).sort((a, b) => b.at.localeCompare(a.at)).slice(0, 30) } : undefined,
    readers: can(req.user, 'people.view', 'content.edit') ? reads.map(r => ({ name: userName(r.userId), at: r.at })) : undefined });
});
// "Was this helpful?" – one vote per person and page, with an optional note for the authors
app.post('/api/wiki/:id/helpful', auth('wiki.view'), (req, res) => {
  const p = db().wiki.find(x => x.id === req.params.id);
  if (!p || !canSeePage(p, req.user)) return bad(res, 'Page not found', 404);
  const b = req.body || {};
  if (typeof b.up !== 'boolean') return bad(res, 'Please choose yes or no');
  const d = db(); d.wikiFeedback = d.wikiFeedback || [];
  let f = d.wikiFeedback.find(x => x.pageId === p.id && x.userId === req.user.id);
  if (!f) { f = { pageId: p.id, userId: req.user.id }; d.wikiFeedback.push(f); }
  f.up = b.up; f.at = now();
  if (b.text !== undefined) f.text = str(b.text, 1000).trim();
  save(); res.json({ ok: true, vote: f.up ? 'up' : 'down' });
});
function wikiFields(b, user) {
  return { title: hasText(b.title) ? tx(b.title, 200) : 'Untitled', category: str(b.category, 80), departments: Array.isArray(b.departments) ? b.departments.map(x => str(x, 80)) : [], body: tx(b.body, 200000), requireRead: !!b.requireRead, managersOnly: !!b.managersOnly, order: Number(b.order) || 0, updatedAt: now(), updatedBy: user.id };
}
app.post('/api/wiki', auth('content.edit'), (req, res) => {
  const p = { id: id('w'), ...wikiFields(req.body || {}, req.user), hotels: scopeHotels(req, req.body?.hotels) };
  db().wiki.push(p); save(); res.json(p);
});
app.put('/api/wiki/:id', auth('content.edit'), (req, res) => {
  const p = db().wiki.find(x => x.id === req.params.id);
  if (!p) return bad(res, 'Not found', 404);
  if (!mayEditItem(req, p)) return bad(res, 'This page is managed by head office', 403);
  Object.assign(p, wikiFields(req.body || {}, req.user), { hotels: scopeHotels(req, req.body?.hotels) });
  if (req.body.resetReads) db().wikiReads = db().wikiReads.filter(r => r.pageId !== p.id);
  save(); res.json(p);
});
app.delete('/api/wiki/:id', auth('content.edit'), (req, res) => {
  const p = db().wiki.find(x => x.id === req.params.id);
  if (p && !mayEditItem(req, p)) return bad(res, 'This page is managed by head office', 403);
  db().wiki = db().wiki.filter(x => x.id !== req.params.id); save(); res.json({ ok: true });
});
app.post('/api/wiki/:id/read', auth('wiki.view'), (req, res) => {
  if (!look(db()).hasRead(req.user.id, req.params.id))
    db().wikiReads.push({ pageId: req.params.id, userId: req.user.id, at: now() });
  save(); res.json({ ok: true });
});

// ---------- learning ----------
function progressFor(uid, cid) {
  let p = db().progress.find(x => x.userId === uid && x.courseId === cid);
  if (!p) { p = { userId: uid, courseId: cid, lessonsDone: [], attempts: [] }; db().progress.push(p); }
  return p;
}
const passed = p => p && p.attempts.some(a => a.passed);
const bestScore = p => (p && p.attempts.length ? Math.max(...p.attempts.map(a => a.score)) : null);

app.get('/api/courses', auth('training.view', 'content.edit'), (req, res) => {
  const editor = canEdit(req.user);
  res.json(db().courses.filter(c => editor || c.published).map(c => {
    const p = look(db()).progress(req.user.id, c.id);
    return { id: c.id, title: c.title, description: c.description, departments: c.departments, published: c.published,
      lessonCount: c.lessons.length, questionCount: c.exam?.drawCount || c.exam?.questions?.length || 0,
      lessonsDone: p ? p.lessonsDone.filter(l => c.lessons.some(x => x.id === l)).length : 0, passed: passed(p), best: bestScore(p),
      mandatory: !!c.mandatory, micro: !!c.micro, compliance: c.compliance ? { area: c.compliance.area } : null, cover: c.cover || '', validMonths: c.validMonths || 0, passedAt: p ? (p.attempts.filter(a => a.passed).map(a => a.at).sort().pop() || null) : null };
  }));
});
app.get('/api/courses/:id', auth('training.view', 'content.edit'), (req, res) => {
  const c = db().courses.find(x => x.id === req.params.id);
  if (!c || (!c.published && !canEdit(req.user))) return bad(res, 'Course not found', 404);
  const p = look(db()).progress(req.user.id, c.id) || { lessonsDone: [], attempts: [] };
  const out = JSON.parse(JSON.stringify(c));
  const retryAt = retryAtFor(c, p);
  if (!(canEdit(req.user) && req.query.edit)) {
    if (retryAt && req.query.exam) { out.exam.questions = []; return res.json({ ...out, retryAt, progress: { lessonsDone: p.lessonsDone, attempts: p.attempts.map(a => ({ score: a.score, passed: a.passed, at: a.at })) } }); }
    // Question bank: draw a random set for this attempt and remember it, so grading uses exactly these questions.
    const n = c.exam.drawCount;
    if (n && n < out.exam.questions.length && req.query.exam) {
      const pool = [...out.exam.questions];
      for (let k = pool.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [pool[k], pool[j]] = [pool[j], pool[k]]; }
      out.exam.questions = pool.slice(0, n);
      progressFor(req.user.id, c.id).pendingDraw = out.exam.questions.map(q => q.id);
      save();
    }
    out.exam.questions.forEach(q => { delete q.answer; delete q.explain; });
  }
  res.json({ ...out, retryAt, progress: { lessonsDone: p.lessonsDone, attempts: p.attempts.map(a => ({ score: a.score, passed: a.passed, at: a.at })) } });
});
// Retake wait: after a failed attempt, the next one opens only after the course's waiting time (0 = straight away).
function retryAtFor(c, p) {
  const wait = c.exam && c.exam.retakeWaitMins || 0, last = p && p.attempts && p.attempts[p.attempts.length - 1];
  if (!wait || !last || last.passed) return null;
  const at = new Date(Date.parse(last.at) + wait * 60000);
  return at > new Date() ? at.toISOString() : null;
}
function courseFields(b) {
  const lessons = (b.lessons || []).map(l => ({ id: l.id || id('l'), title: hasText(l.title) ? tx(l.title, 200) : 'Lesson', body: tx(l.body, 200000) }));
  const questions = (b.exam?.questions || []).map(q => {
    const type = ['single', 'multi', 'truefalse'].includes(q.type) ? q.type : 'single';
    const options = type === 'truefalse' ? [{ de: 'Richtig', en: 'True' }, { de: 'Falsch', en: 'False' }] : (q.options || []).map(o => tx(o, 500)).filter(hasText);
    return { id: q.id || id('q'), text: tx(q.text, 1000), type, options, answer: (q.answer || []).map(Number).filter(i => i >= 0 && i < options.length), explain: tx(q.explain, 1000) };
  }).filter(q => hasText(q.text) && q.options.length >= 2);
  return { title: hasText(b.title) ? tx(b.title, 200) : 'Untitled course', description: tx(b.description, 2000), departments: (b.departments || []).map(x => str(x, 80)), published: !!b.published,
    lessons, exam: { passMark: Math.min(100, Math.max(0, Number(b.exam?.passMark) || 70)), drawCount: Math.max(0, Math.min(questions.length, Number(b.exam?.drawCount) || 0)), retakeWaitMins: Math.max(0, Math.min(10080, Math.round(Number(b.exam?.retakeWaitMins) || 0))), questions },
    mandatory: !!b.mandatory, validMonths: Math.max(0, Math.min(120, Number(b.validMonths) || 0)), cover: imgPath(b.cover), noDaily: !!b.noDaily };
}
app.post('/api/courses', auth('content.central'), (req, res) => {
  const c = { id: id('c'), createdAt: now(), ...courseFields(req.body || {}) };
  db().courses.push(c); save(); res.json(c);
});
app.put('/api/courses/:id', auth('content.central'), (req, res) => {
  const c = db().courses.find(x => x.id === req.params.id);
  if (!c) return bad(res, 'Not found', 404);
  Object.assign(c, courseFields(req.body || {})); save(); res.json(c);
});
app.delete('/api/courses/:id', auth('content.central'), (req, res) => {
  db().courses = db().courses.filter(x => x.id !== req.params.id); save(); res.json({ ok: true });
});
app.post('/api/courses/:id/lessons/:lid', auth('training.view'), (req, res) => {
  const c = db().courses.find(x => x.id === req.params.id);
  if (!c || (!c.published && !canEdit(req.user)) || !c.lessons.some(l => l.id === req.params.lid)) return bad(res, 'Lesson not found', 404);
  const p = progressFor(req.user.id, req.params.id);
  if (!p.lessonsDone.includes(req.params.lid)) p.lessonsDone.push(req.params.lid);
  save(); res.json({ ok: true });
});
app.post('/api/courses/:id/exam', auth('training.view'), (req, res) => {
  const c = db().courses.find(x => x.id === req.params.id);
  if (!c || (!c.published && !canEdit(req.user))) return bad(res, 'Not found', 404);
  if (!c.exam.questions.length) return bad(res, 'This course has no exam');
  const answers = req.body?.answers && typeof req.body.answers === 'object' ? req.body.answers : {};
  const prog = progressFor(req.user.id, c.id);
  const wait = retryAtFor(c, prog);
  if (wait) return res.status(429).json({ error: 'You can try again later', retryAt: wait });
  const drawn = c.exam.drawCount && prog.pendingDraw ? c.exam.questions.filter(q => prog.pendingDraw.includes(q.id)) : null;
  if (c.exam.drawCount && c.exam.drawCount < c.exam.questions.length && !drawn?.length) return bad(res, 'Please open the exam again');
  delete prog.pendingDraw;
  const results = (drawn || c.exam.questions).map(q => {
    const given = [...new Set((Array.isArray(answers[q.id]) ? answers[q.id] : []).map(Number).filter(i => Number.isInteger(i) && i >= 0 && i < q.options.length))].sort();
    const correct = [...q.answer].sort();
    return { id: q.id, correct: given.length === correct.length && given.every((v, i) => v === correct[i]), answer: q.answer, given, explain: q.explain || '' };
  });
  const score = results.length ? Math.round(100 * results.filter(r => r.correct).length / results.length) : 100;
  const attempt = { score, passed: score >= c.exam.passMark, at: now(), results };
  progressFor(req.user.id, c.id).attempts.push(attempt);
  save();
  // Real exams (kept out of the daily 2 minutes): say which questions were wrong, never the right answers –
  // otherwise the answers could simply be copied for the next attempt or passed on to colleagues.
  const secret = !!c.noDaily;
  res.json({ score, passed: attempt.passed, at: attempt.at, secret, retryAt: retryAtFor(c, prog),
    results: secret ? results.map(r => ({ id: r.id, correct: r.correct, given: r.given })) : results });
});

// ---------- threads ----------
app.get('/api/threads', auth('threads.view'), (req, res) => {
  res.json(db().threads.filter(t => recordHere(req.hotel, t.hotelId)).map(t => ({ id: t.id, title: t.title, category: t.category, pinned: t.pinned, locked: t.locked, authorName: userName(t.authorId), hotelId: t.hotelId || '', hotelName: hotelName(t.hotelId),
    createdAt: t.createdAt, replies: t.posts.length - 1, lastAt: t.posts[t.posts.length - 1]?.createdAt || t.createdAt }))
    .sort((a, b) => (b.pinned - a.pinned) || b.lastAt.localeCompare(a.lastAt)));
});
// A thread is reachable only from its own hotel (or everywhere when it was posted for all hotels).
const threadHere = (req, tid) => db().threads.find(x => x.id === tid && recordHere(req.hotel, x.hotelId));
// Pinning, locking or deleting an all-hotels thread is for head office only (once there are several hotels).
const mayModerate = (req, t) => !!t && (t.hotelId || !hotelIds().length || can(req.user, 'hotels.all'));
app.get('/api/threads/:id', auth('threads.view'), (req, res) => {
  const t = threadHere(req, req.params.id);
  if (!t) return bad(res, 'Not found', 404);
  res.json({ ...t, authorName: userName(t.authorId), posts: t.posts.map(p => ({ ...p, authorName: userName(p.authorId), mine: p.authorId === req.user.id })) });
});
app.post('/api/threads', auth('threads.post'), (req, res) => {
  const b = req.body || {};
  if (!str(b.title).trim() || !str(b.body).trim()) return bad(res, 'Add a title and a message');
  const allHotels = !!b.allHotels && can(req.user, 'hotels.all'); // posting to every hotel is for head office only
  const t = { id: id('h'), title: str(b.title, 200), category: str(b.category, 80), authorId: req.user.id, createdAt: now(), pinned: false, locked: false, hotelId: allHotels || req.hotel === '*' ? '' : req.hotel,
    posts: [{ id: id('r'), authorId: req.user.id, body: str(b.body, 20000), createdAt: now() }] };
  db().threads.push(t); save(); res.json(t);
});
app.post('/api/threads/:id/posts', auth('threads.post'), (req, res) => {
  const t = threadHere(req, req.params.id);
  if (!t) return bad(res, 'Not found', 404);
  if (t.locked && !can(req.user, 'threads.moderate')) return bad(res, 'This thread is locked');
  if (!str(req.body?.body).trim()) return bad(res, 'Write a message first');
  t.posts.push({ id: id('r'), authorId: req.user.id, body: str(req.body.body, 20000), createdAt: now() });
  save(); res.json({ ok: true });
});
app.put('/api/threads/:id', auth('threads.moderate'), (req, res) => {
  const t = threadHere(req, req.params.id);
  if (!t) return bad(res, 'Not found', 404);
  if (!mayModerate(req, t)) return bad(res, 'Only head office can change a thread for all hotels', 403);
  if ('pinned' in req.body) t.pinned = !!req.body.pinned;
  if ('locked' in req.body) t.locked = !!req.body.locked;
  save(); res.json({ ok: true });
});
app.delete('/api/threads/:id', auth('threads.moderate'), (req, res) => {
  const t = threadHere(req, req.params.id);
  if (!t) return bad(res, 'Not found', 404);
  if (!mayModerate(req, t)) return bad(res, 'Only head office can delete a thread for all hotels', 403);
  db().threads = db().threads.filter(x => x !== t); save(); res.json({ ok: true });
});
app.delete('/api/threads/:id/posts/:pid', auth('threads.post', 'threads.moderate'), (req, res) => {
  const t = threadHere(req, req.params.id);
  const p = t?.posts.find(x => x.id === req.params.pid);
  if (!p) return bad(res, 'Not found', 404);
  if (p.authorId !== req.user.id && !can(req.user, 'threads.moderate')) return bad(res, 'Not allowed', 403);
  if (t.posts[0] === p) return bad(res, 'Delete the whole thread instead');
  t.posts = t.posts.filter(x => x !== p); save(); res.json({ ok: true });
});

// ---------- checklists ----------
function checklistFields(b) {
  return { title: hasText(b.title) ? tx(b.title, 200) : 'Untitled checklist', description: tx(b.description, 2000), department: str(b.department, 80), shift: str(b.shift, 80), trainer: !!b.trainer, widget: ['freiplatz'].includes(b.widget) ? b.widget : '',
    sections: (b.sections || []).map(s => ({ title: tx(s.title, 200), items: (s.items || []).map(i => ({ id: i.id || id('i'), text: tx(i.text, 1000), required: !!i.required })).filter(i => hasText(i.text)) })).filter(s => s.items.length) };
}
app.get('/api/checklists', auth('checklists.use', 'history.view', 'content.edit'), (req, res) => {
  res.json(db().checklists.filter(c => hotelOk(req.hotel, c.hotels)).map(c => {
    const subs = db().submissions.filter(s => s.checklistId === c.id && recordHere(req.hotel, s.hotelId));
    const last = subs[subs.length - 1];
    return { ...c, hotels: c.hotels || [], mayEdit: mayEditItem(req, c), itemCount: c.sections.reduce((n, s) => n + s.items.length, 0), submissions: subs.length, last: last && { date: last.date, userName: last.userName, shift: last.shift } };
  }));
});
// a checklist is only reachable from the hotels it is meant for (empty list = all hotels)
const checklistHere = (req, cid) => db().checklists.find(x => x.id === cid && hotelOk(req.hotel, x.hotels));
app.get('/api/checklists/:id', auth('checklists.use', 'content.edit'), (req, res) => {
  const c = checklistHere(req, req.params.id);
  c ? res.json(c) : bad(res, 'Not found', 404);
});
app.get('/api/checklists/:id/blank.pdf', auth('checklists.use', 'content.edit'), (req, res) => {
  const c = checklistHere(req, req.params.id);
  if (!c) return bad(res, 'Not found', 404);
  res.setHeader('Content-Type', 'application/pdf');
  const lang = LANGS.includes(req.query.lang) ? req.query.lang : langOf(req.user);
  res.setHeader('Content-Disposition', `inline; filename*=UTF-8''${encodeURIComponent(pick(c.title, lang) + '.pdf')}`);
  blankPdf(c, db().settings, res, lang);
});
app.post('/api/checklists', auth('content.edit'), (req, res) => {
  const c = { id: id('k'), createdAt: now(), ...checklistFields(req.body || {}), hotels: scopeHotels(req, req.body?.hotels) };
  db().checklists.push(c); save(); res.json(c);
});
app.put('/api/checklists/:id', auth('content.edit'), (req, res) => {
  const c = checklistHere(req, req.params.id);
  if (!c) return bad(res, 'Not found', 404);
  if (!mayEditItem(req, c)) return bad(res, 'This checklist is managed by head office', 403);
  Object.assign(c, checklistFields(req.body || {}), { hotels: scopeHotels(req, req.body?.hotels) }); save(); res.json(c);
});
app.delete('/api/checklists/:id', auth('content.edit'), (req, res) => {
  const c = checklistHere(req, req.params.id);
  if (!c) return bad(res, 'Not found', 404);
  if (!mayEditItem(req, c)) return bad(res, 'This checklist is managed by head office', 403);
  db().checklists = db().checklists.filter(x => x !== c); save(); res.json({ ok: true });
});

// ---------- submissions (signed shift records) ----------
/** people may correct what they signed themselves for 24 hours; after that the record is final */
const EDIT_MS = 24 * 36e5;
const inEditWindow = s => Date.now() - new Date(s.createdAt) < EDIT_MS;
const mayEditSubmission = (u, s) => s.userId === u.id && can(u, 'checklists.use') && inEditWindow(s);
/** first problem with a sign-off (date, name, signature, required items, photo) or '' */
function signOffProblem(b, mode, sections, lang) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.date || '')) return 'Pick the date of the shift';
  if (!str(b.signedName).trim()) return 'Type your name next to the signature';
  if (!/^data:image\/png;base64,/.test(b.signature || '')) return 'Please sign in the signature box';
  if (mode === 'online') {
    const missing = sections.flatMap(s => s.items).filter(i => (i.required || db().settings.requireAllItems) && !i.checked);
    if (missing.length) return (lang === 'de' ? 'Bitte abhaken: ' : 'Please tick: ') + missing.map(i => i.text).join(', ');
  }
  if (mode === 'paper' && b.scan && !/^data:image\/(png|jpe?g);base64,/.test(b.scan)) return 'Scan must be a JPG or PNG photo';
  return '';
}
/** put the ticks and item notes into the sections of a checklist */
const fillSections = (sections, ticks, mode, lang) => sections.map(s => ({ title: pick(s.title, lang), items: s.items.map(i => ({ ...i, text: pick(i.text, lang), checked: mode === 'online' && !!ticks[i.id]?.checked, note: str(ticks[i.id]?.note, 1000) })) }));
/** write the PDF next to the old one and swap it in, so a failed or half-written PDF never replaces a good one */
async function writeSubmissionPdf(sub) {
  const file = path.join(pdfDir(), sub.id + '.pdf'), tmp = path.join(pdfDir(), `${sub.id}.${id('t')}.tmp`);
  try { await submissionPdf(sub, db().settings, tmp); await fs.promises.rename(tmp, file); }
  catch (e) { await fs.promises.unlink(tmp).catch(() => {}); throw e; }
}
// The photo of a paper checklist is kept as a file while the record can still be edited (a new PDF needs it again).
const scanPath = sub => path.join(pdfDir(), sub.id + '.scan');
async function keepScan(sub, scan) { await fs.promises.writeFile(scanPath(sub), scan); sub.hasScan = true; }
const readScan = sub => sub.hasScan ? fs.promises.readFile(scanPath(sub), 'utf8').catch(() => '') : '';
function dropOldScans() {
  for (const s of db().submissions) if (s.hasScan && !inEditWindow(s)) { delete s.hasScan; fs.promises.unlink(scanPath(s)).catch(() => {}); }
}

app.post('/api/submissions', auth('checklists.use'), async (req, res) => {
  const b = req.body || {};
  const c = checklistHere(req, b.checklistId);
  if (!c) return bad(res, 'Checklist not found');
  const mode = b.mode === 'paper' ? 'paper' : 'online';
  const lang = langOf(req.user);
  const sections = fillSections(c.sections, b.items || {}, mode, lang);
  const problem = signOffProblem(b, mode, sections, lang);
  if (problem) return bad(res, problem);
  const sub = { id: id('s'), lang, checklistId: c.id, title: pick(c.title, lang), department: c.department, mode, date: b.date, shift: str(b.shift, 80), notes: str(b.notes, 10000),
    signedName: str(b.signedName, 120), signature: b.signature, scan: mode === 'paper' ? (b.scan || '') : '', userId: req.user.id, userName: req.user.name, createdAt: now(), sections, hotelId: homeOf(req) };
  try {
    await writeSubmissionPdf(sub);
    if (sub.scan) await keepScan(sub, sub.scan);
  } catch (e) {
    console.error(e);
    return bad(res, 'Could not create the PDF', 500);
  }
  delete sub.scan; // the scan lives inside the PDF; keep the database small
  db().submissions.push(sub);
  dropOldScans();
  save();
  res.json({ id: sub.id });
});
// correct one's own signed checklist (24 hours): same items as signed, new signature, new PDF under the same record
app.put('/api/submissions/:id', auth('checklists.use'), async (req, res) => {
  const s = db().submissions.find(x => x.id === req.params.id);
  if (!s || !maySee(req, s)) return bad(res, 'Not found', 404);
  if (s.userId !== req.user.id) return bad(res, 'You can only edit checklists you signed yourself', 403);
  if (!inEditWindow(s)) return bad(res, 'A signed checklist can only be edited for 24 hours', 403);
  const b = req.body || {};
  // the checklist may have been changed or deleted since: the signed copy stays the basis
  const sections = fillSections(s.sections, b.items || {}, s.mode, s.lang);
  const problem = signOffProblem(b, s.mode, sections, langOf(req.user));
  if (problem) return bad(res, problem);
  const next = { ...s, date: b.date, shift: str(b.shift, 80), notes: str(b.notes, 10000), signedName: str(b.signedName, 120), signature: b.signature, sections, editedAt: now() };
  try {
    const newScan = s.mode === 'paper' ? b.scan || '' : '';
    await writeSubmissionPdf({ ...next, scan: newScan || await readScan(s) });
    if (newScan) await keepScan(next, newScan);
  } catch (e) {
    console.error(e);
    return bad(res, 'Could not create the PDF', 500);
  }
  // only the edited fields: a colleague may have confirmed the takeover while the PDF was written
  for (const k of ['date', 'shift', 'notes', 'signedName', 'signature', 'sections', 'editedAt', 'hasScan']) if (next[k] !== undefined) s[k] = next[k];
  look.reset(); // the shift date is part of the lookup index
  save();
  res.json({ id: s.id });
});
app.get('/api/submissions', auth(), (req, res) => {
  const { checklistId, userId, from, to, q } = req.query;
  // without history.view people only see what they signed themselves
  let list = (can(req.user, 'history.view') ? db().submissions : db().submissions.filter(s => s.userId === req.user.id)).filter(s => recordHere(req.hotel, s.hotelId));
  if (req.query.editable) list = list.filter(s => mayEditSubmission(req.user, s));
  if (checklistId) list = list.filter(s => s.checklistId === checklistId);
  if (userId) list = list.filter(s => s.userId === userId);
  if (from) list = list.filter(s => s.date >= from);
  if (to) list = list.filter(s => s.date <= to);
  if (q) { const n = String(q).toLowerCase(); list = list.filter(s => (s.notes + ' ' + s.signedName + ' ' + s.title).toLowerCase().includes(n)); }
  res.json(list.slice().sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)).map(s => {
    const items = s.sections.flatMap(x => x.items);
    return { id: s.id, checklistId: s.checklistId, title: s.title, department: s.department, hotelName: hotelName(s.hotelId), date: s.date, shift: s.shift, mode: s.mode, userName: s.userName, signedName: s.signedName, createdAt: s.createdAt, editedAt: s.editedAt || '', editable: mayEditSubmission(req.user, s),
      ticked: items.filter(i => i.checked).length, total: items.length, notes: s.notes };
  }));
});
// the next shift may open the previous shift's checklist of its own department (shift takeover)
// (always only records of the current hotel – except what the person signed themselves)
const maySee = (req, s) => { const u = req.user; return !!s && (s.userId === u.id || (recordHere(req.hotel, s.hotelId) && (can(u, 'history.view', 'people.view')
  || (!!u.department && s.department === u.department && Date.now() - new Date(s.createdAt) < 48 * 36e5)))); };
app.get('/api/submissions/:id', auth(), (req, res) => {
  const s = db().submissions.find(x => x.id === req.params.id);
  maySee(req, s) ? res.json(s) : bad(res, 'Not found', 404);
});
app.get('/api/submissions/:id/pdf', auth(), (req, res) => {
  const s = db().submissions.find(x => x.id === req.params.id);
  if (!maySee(req, s)) return bad(res, 'Not found', 404);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `${req.query.download ? 'attachment' : 'inline'}; filename*=UTF-8''${encodeURIComponent(`${s.title} ${s.date} ${s.signedName}.pdf`)}`);
  res.sendFile(path.join(pdfDir(), s.id + '.pdf'));
});

// ---------- onboarding paths ----------
function pathFields(b) {
  return { name: hasText(b.name) ? tx(b.name, 200) : 'Onboarding plan', department: str(b.department, 80),
    steps: (b.steps || []).map(s => ({ id: s.id || id('s'), day: s.day === '' || s.day == null || !Number.isFinite(Number(s.day)) ? 1 : Math.max(0, Math.round(Number(s.day))) /* 0 = before day 1 */, type: ['wiki', 'course', 'checklist', 'task'].includes(s.type) ? s.type : 'task', refId: str(s.refId, 40), text: tx(s.text, 500) }))
      .sort((a, b) => a.day - b.day) };
}
app.get('/api/paths', auth('content.edit', 'people.view', 'people.manage'), (req, res) => res.json(db().paths));
/** Plan editor can name people who get this plan (needs people.manage). */
function assignPath(req, p) {
  const ids = req.body?.assign;
  if (!Array.isArray(ids) || !can(req.user, 'people.manage')) return;
  for (const u of db().users.filter(u => userHere(req.hotel, u))) {
    if (ids.includes(u.id)) u.pathId = p.id;
    else if (u.pathId === p.id) u.pathId = '';
  }
}
app.post('/api/paths', auth('content.central'), (req, res) => { const p = { id: id('p'), ...pathFields(req.body || {}) }; db().paths.push(p); assignPath(req, p); save(); res.json(p); });
app.put('/api/paths/:id', auth('content.central'), (req, res) => {
  const p = db().paths.find(x => x.id === req.params.id);
  if (!p) return bad(res, 'Not found', 404);
  Object.assign(p, pathFields(req.body || {})); assignPath(req, p); save(); res.json(p);
});
app.delete('/api/paths/:id', auth('content.central'), (req, res) => { db().paths = db().paths.filter(x => x.id !== req.params.id); save(); res.json({ ok: true }); });

function pathForUser(u) {
  return db().paths.find(p => p.id === u.pathId) || db().paths.find(p => p.department && p.department === u.department) || null;
}
/** remember results of text work (teasers, reading time) per text – texts change rarely, pages are opened all the time */
const textMemo = (fn) => { const objs = new WeakMap(), strs = new Map();
  return (v, ...rest) => { const k = rest.join('|'); const m = v && typeof v === 'object' ? (objs.get(v) || (objs.set(v, new Map()), objs.get(v))) : null;
    const key = m ? k : String(v ?? '') + '\u0000' + k, store = m || strs;
    if (store.has(key)) return store.get(key);
    const r = fn(v, ...rest); if (!m && strs.size > 5000) strs.clear(); store.set(key, r); return r; }; };
const readMins = textMemo((b, lang) => { const m = String(pick(b, lang) || '').match(/(?:ca\.?|~|about)\s*(\d{1,3})\s*min/i); return m ? +m[1] : Math.max(1, Math.round(wordCount(b) / 180)); });
const wikiExcerpt = textMemo((b, lang) => String(pick(b, lang)).replace(/^#.*$/m, '').replace(/[#>*_`|\-\[\]]/g, '').replace(/\s+/g, ' ').trim().slice(0, 160));
/** Plain-text teaser of a (Markdown) text, per language. */
const teaser = textMemo(teaserRaw);
function teaserRaw(v, n = 150) {
  const one = x => String(x || '').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').split('\n').filter(l => !/^\s*(#|>|\||---|```)/.test(l)).join(' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`~]+/g, '').replace(/^\s*[-•\d.]+\s+/gm, '').replace(/\s+/g, ' ').trim();
  const cut = x => { const s = one(x); return s.length > n ? s.slice(0, n).replace(/\s+\S*$/, '') + ' …' : s; };
  return v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, cut(x)])) : cut(v);
}
const firstImage = textMemo(v => { const m = JSON.stringify(v || '').match(/!\[[^\]]*\]\((\/(?:brand|img|api\/sopimg)\/[\w./-]{1,200}\.(?:png|jpe?g|webp))\)/i); return m && !m[1].includes('..') ? m[1] : ''; });
const wordCount = textMemo(v => String((v && typeof v === 'object' ? (v.de || Object.values(v)[0]) : v) || '').split(/\s+/).filter(Boolean).length);
function onboardingFor(u) {
  const p = pathForUser(u);
  if (!p) return null;
  const d = db(), L = look(d);
  const steps = p.steps.map(s => {
    let title = s.text, done = false, link = '', desc = '', cover = '', mins = 0, count = 0;
    if (s.type === 'wiki') { const w = L.wikiPage(s.refId); title = w?.title || '?'; done = L.hasRead(u.id, s.refId); link = '#/wiki/' + s.refId;
      if (w) { desc = teaser(w.body); cover = firstImage(w.body); mins = Math.max(1, Math.round(wordCount(w.body) / 180)); } }
    if (s.type === 'course') { const c = L.course(s.refId); title = c?.title || '?'; done = passed(L.progress(u.id, s.refId)); link = '#/learning/' + s.refId;
      if (c) { desc = teaser(c.description); cover = c.cover || ''; count = (c.lessons || []).length; } }
    if (s.type === 'checklist') { const c = L.checklist(s.refId); title = c?.title || '?'; done = L.hasSubmitted(u.id, s.refId); link = '#/checklists/' + s.refId;
      if (c) { desc = teaser(c.description); count = (c.sections || []).reduce((n, x) => n + (x.items || []).length, 0); } }
    if (s.type === 'task') done = L.stepDone(u.id, s.id);
    return { ...s, title, done, link, desc, cover, mins, count };
  });
  return { id: p.id, name: p.name, startDate: u.startDate, steps, done: steps.filter(s => s.done).length, total: steps.length };
}
app.get('/api/onboarding', auth(), (req, res) => res.json(onboardingFor(req.user)));
// "Your next step": the one thing to do now. Onboarding plan first, then pages that must be read, then the daily questions.
app.get('/api/next-step', auth(), (req, res) => {
  const u = req.user, d = db(), ob = onboardingFor(u);
  const s = ob && ob.steps.find(x => !x.done);
  if (s) return res.json({ kind: 'onboarding', type: s.type, title: s.title, day: s.day, link: s.link || '#/onboarding', done: ob.done, total: ob.total });
  const w = can(u, 'wiki.view') && d.wiki.find(w => w.requireRead && canSeePage(w, u) && !look(d).hasRead(u.id, w.id));
  if (w) return res.json({ kind: 'read', title: w.title, link: '#/wiki/' + w.id });
  const q = app.locals.quizToday ? app.locals.quizToday(u) : null;
  if (q && q.available && !q.doneToday) return res.json({ kind: 'quiz', link: '#/quiz' });
  res.json({ kind: 'done', link: '' });
});
// Practice screen results: lib/drills.js
app.post('/api/onboarding/:stepId', auth(), (req, res) => {
  const d = db();
  // only "task" steps of the person's own plan are ticked by hand; the rest tick themselves
  const p = pathForUser(req.user), step = p && p.steps.find(s => s.id === req.params.stepId);
  if (!step) return bad(res, 'Step not found', 404);
  if (step.type !== 'task') return bad(res, 'This step ticks itself off when it is done');
  const i = d.pathDone.findIndex(x => x.userId === req.user.id && x.stepId === req.params.stepId);
  if (i >= 0) d.pathDone.splice(i, 1); else d.pathDone.push({ userId: req.user.id, stepId: req.params.stepId, at: now() });
  save(); res.json({ ok: true, done: i < 0 });
});

// ---------- guided tours (coachmarks) ----------
app.get('/api/tours', auth(), (req, res) => res.json(db().tours));
function tourFields(b) {
  return { name: hasText(b.name) ? tx(b.name, 200) : 'Tour', route: str(b.route, 80), audience: ['all', 'staff', 'manager'].includes(b.audience) ? b.audience : 'all', autoStart: !!b.autoStart,
    steps: (b.steps || []).map(s => ({ selector: str(s.selector, 500), title: tx(s.title, 200), body: tx(s.body, 2000) })) };
}
app.post('/api/tours', auth('content.central'), (req, res) => { const t = { id: id('t'), ...tourFields(req.body || {}) }; db().tours.push(t); save(); res.json(t); });
app.put('/api/tours/:id', auth('content.central'), (req, res) => {
  const t = db().tours.find(x => x.id === req.params.id);
  if (!t) return bad(res, 'Not found', 404);
  Object.assign(t, tourFields(req.body || {}));
  if (req.body.resetSeen) db().tourSeen = db().tourSeen.filter(x => x.tourId !== t.id);
  save(); res.json(t);
});
app.delete('/api/tours/:id', auth('content.central'), (req, res) => { db().tours = db().tours.filter(x => x.id !== req.params.id); save(); res.json({ ok: true }); });
app.post('/api/tours/:id/seen', auth(), (req, res) => {
  if (!db().tourSeen.some(x => x.userId === req.user.id && x.tourId === req.params.id)) db().tourSeen.push({ userId: req.user.id, tourId: req.params.id });
  save(); res.json({ ok: true });
});

// ---------- statistics ----------
app.get('/api/stats', auth('dashboard.view'), (req, res) => {
  const d = db();
  const staff = d.users.filter(u => u.active !== false && u.username !== '__system' && userHere(req.hotel, u));
  const L = look(d), staffIds = new Set(staff.map(u => u.id));
  const subsHere = d.submissions.filter(s => recordHere(req.hotel, s.hotelId));
  const wc = d.settings?.privacy?.worksCouncil, minGroup = d.settings?.privacy?.minGroup || 5;
  const courses = d.courses.filter(c => c.published).map(c => {
    const ps = L.progressFor(c.id).filter(p => staffIds.has(p.userId));
    const attempts = ps.flatMap(p => p.attempts);
    const audience = staff.filter(u => !c.departments.length || c.departments.includes(u.department));
    return { id: c.id, title: c.title, audience: audience.length, started: ps.filter(p => p.lessonsDone.length || p.attempts.length).length,
      passed: ps.filter(passed).length, attempts: attempts.length,
      avgScore: attempts.length && (!wc || ps.filter(p => p.attempts.length).length >= minGroup) ? Math.round(attempts.reduce((n, a) => n + a.score, 0) / attempts.length) : null,
      firstTryPass: ps.filter(p => p.attempts[0]?.passed).length };
  });
  const people = staff.map(u => {
    const ob = onboardingFor(u);
    const ps = L.progressOf(u.id);
    const scores = ps.map(bestScore).filter(x => x !== null);
    return { id: u.id, name: u.name, department: u.department, role: u.role, startDate: u.startDate,
      onboarding: ob ? Math.round(100 * ob.done / Math.max(1, ob.total)) : null,
      coursesPassed: ps.filter(passed).length, avgBest: scores.length && !wc ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null,
      wikiRead: L.readsOf(u.id).length, checklists: L.submissionsOf(u.id).length,
      // works council setting on: no tracking of when someone was online or what they did
      lastSeen: wc ? null : u.lastSeen || null, lastActivity: wc ? null : u.lastActivity || null };
  });
  // checklist submissions per day, last 14 days
  const days = [];
  for (let i = 13; i >= 0; i--) {
    const day = new Date(Date.now() - i * 864e5).toISOString().slice(0, 10);
    days.push({ day, count: L.submissionsOn(day).filter(s => recordHere(req.hotel, s.hotelId)).length });
  }
  const mustRead = d.wiki.filter(w => w.requireRead && !w.managersOnly).map(w => ({ id: w.id, title: w.title, read: L.readsOfPage(w.id).filter(r => staffIds.has(r.userId)).length, of: staff.length }));
  // exam questions most often wrong
  const wrong = {};
  for (const c of d.courses) for (const p of L.progressFor(c.id)) for (const a of p.attempts) for (const r of a.results || []) {
    if (!r.correct) { const q = c.exam.questions.find(x => x.id === r.id); if (q) { wrong[q.id] = wrong[q.id] || { text: q.text, course: c.title, count: 0 }; wrong[q.id].count++; } }
  }
  res.json({ totals: { staff: staff.length, courses: courses.length, wiki: d.wiki.length, submissions: subsHere.length, threads: d.threads.length },
    worksCouncil: !!wc, courses, people, days, mustRead, hardest: Object.values(wrong).sort((a, b) => b.count - a.count).slice(0, 5) });
});

// ---------- home dashboard ----------
app.get('/api/home', auth(), (req, res) => {
  const d = db();
  const today = now().slice(0, 10);
  const u = req.user;
  const mine = can(u, 'checklists.use') ? d.checklists.filter(c => !c.trainer && hotelOk(req.hotel, c.hotels) && (!c.department || c.department === u.department || canEdit(u))) : [];
  const subsHere = d.submissions.filter(s => recordHere(req.hotel, s.hotelId));
  res.json({
    onboarding: onboardingFor(u),
    mustRead: can(u, 'wiki.view') ? d.wiki.filter(w => w.requireRead && canSeePage(w, u) && !look(d).hasRead(u.id, w.id)).map(w => ({ id: w.id, title: w.title })) : [],
    todayChecklists: mine.map(c => ({ id: c.id, title: c.title, shift: c.shift, doneToday: subsHere.some(s => s.checklistId === c.id && s.date === today) })),
    recentThreads: can(u, 'threads.view') ? d.threads.filter(t => recordHere(req.hotel, t.hotelId)).sort((a, b) => (b.posts.at(-1)?.createdAt || '').localeCompare(a.posts.at(-1)?.createdAt || '')).slice(0, 4).map(t => ({ id: t.id, title: t.title, replies: t.posts.length - 1 })) : null,
    recentSubmissions: can(u, 'history.view') ? subsHere.slice(-5).reverse().map(s => ({ id: s.id, title: s.title, date: s.date, userName: s.userName, shift: s.shift })) : null,
  });
});

require('./lib/academy')(app, { db, save, id, now, auth, bad, str, tx, pick, hasText, langOf, canEdit, can, publicUser, passed, bestScore, onboardingFor, uploadDir, isDemo, userHere });
const extraNotes = []; // reminders other modules add to the bell
require('./lib/hub')(app, { extraNotes, db, save, id, now, auth, bad, str, pick, langOf, can, canSeePage, onboardingFor, passed, hotelName, homeOf, recordHere, userHere, main });
require('./lib/info')(app, { db, save, id, now, auth, bad, str, can, homeOf, recordHere });
require('./lib/videos')(app, { db, save, id, now, auth, bad, str, can });
require('./lib/today')(app, { db, save, id, now, auth, bad, str, can, homeOf, recordHere, userHere });
sec = require('./lib/security')(app, { db, save, now, auth, bad, str, can, verify, hash, login, langOf, userHotels, mayActOn });
app.get('/api/users/2fa', auth('people.manage'), (req, res) => res.json(Object.fromEntries(db().users.filter(u => userHere(req.hotel, u)).map(u => [u.id, sec.enabled(u)]))));
const onb = require('./lib/onboard')(app, { db, save, id, now, auth, bad, str, can, langOf, publicUser, onboardingFor, hash, login, userHotels, hotelName, sec, userHere, mayActOn });
require('./lib/contacts')(app, { db, save, id, now, auth, bad, str, can, homeOf, hotelName, hotelIds });
require('./lib/oncall')(app, { db, save, id, now, auth, bad, str, can, homeOf, hotelName, hotelIds });
require('./lib/guestexp')(app, { db, save, id, now, auth, bad, str, can, userHotels, langOf });
require('./lib/assistant')(app, { db, save, id, now, auth, bad, str, can, pick, langOf, canSeePage, userHotels, homeOf });
require('./lib/glossary')(app, { db, save, id, now, auth, bad, str, tx, hasText });
require('./lib/phrases')(app, { db, save, id, now, auth, bad, str, tx, hasText });
require('./lib/scenarios')(app, { db, save, id, now, auth, bad, str, tx, hasText, can, userHere });
const survivalSheet = require('./lib/survival')(app, { db, save, now, auth, bad, str, tx, hasText, can });
require('./lib/checkin')(app, { db, save, id, now, auth, bad, str, can, homeOf, userHere, recordHere, pick });
require('./lib/asks')(app, { db, save, id, now, auth, bad, str, can, homeOf, recordHere, userHere, extraNotes, sheet: survivalSheet });
require('./lib/drills')(app, { db, save, id, now, auth, bad, str, tx, hasText, can, userHere });
require('./lib/fivestar')(app, { db, save, id, now, auth, bad, str, tx, hasText, can, homeOf, recordHere });
require('./lib/quiz')(app, { db, save, id, now, auth, bad, can });
require('./lib/compliance')(app, { db, save, id, now, auth, bad, str, can, langOf, userHere, publicUser });

app.use('/api', (req, res) => bad(res, 'Unknown API route', 404));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

// unexpected errors in a route: log them, answer with a short message (no stack traces to the browser)
app.use((err, req, res, next) => {
  if (err?.type === 'entity.too.large') return bad(res, 'This upload is too large', 413);
  if (err?.type === 'entity.parse.failed') return bad(res, 'The request could not be read', 400);
  console.error('Error in', req.method, req.path, err);
  if (res.headersSent) return next(err);
  bad(res, 'Something went wrong on the server. Please try again.', 500);
});

// signed-in sessions that ran out are removed (at start and every hour), so the list does not grow forever
function pruneSessions(store) {
  const s = store?.data?.sessions; if (!s) return;
  let n = 0; for (const [k, v] of Object.entries(s)) if (!v || v.exp < Date.now()) { delete s[k]; n++; }
  if (n) store.save();
}
pruneSessions(main);
setInterval(() => { pruneSessions(main); pruneSessions(demoStore()); pruneSessions(trialStore()); }, 60 * 60 * 1000).unref();

const server = app.listen(PORT, () => console.log(`${brand.PRODUCT.name} running → http://localhost:${PORT}${main.loadedFrom.startsWith('backup') ? '  (started from ' + main.loadedFrom + ')' : ''}`));
server.keepAliveTimeout = 65000; server.headersTimeout = 66000; // longer than typical load balancer idle timeouts
