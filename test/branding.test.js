// Branding per company: a neutral default product, each company's own name / logo / colour,
// and JUFA still working as one configured company. Run: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const brand = require('../lib/brand');

/** start the server with an empty data folder; tries another port if the random one is taken */
async function startServer(env = {}) {
  for (let attempt = 1; ; attempt++) {
    try { return await startOnce(env); } catch (e) { if (attempt >= 3) throw e; }
  }
}
async function startOnce(env) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-test-'));
  const port = 20000 + Math.floor(Math.random() * 20000);
  const child = spawn(process.execPath, ['server.js'], { cwd: ROOT, env: { ...process.env, DATA_DIR: dir, PORT: String(port), SETUP_TOKEN: 'test-key', SAVE_MS: '50', ...env }, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = '';
  child.stdout.on('data', d => { log += d; }); child.stderr.on('data', d => { log += d; });
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 200; i++) {
    try { if ((await fetch(base + '/healthz')).ok) break; } catch { /* not up yet */ }
    if (child.exitCode !== null) { fs.rmSync(dir, { recursive: true, force: true }); throw new Error('server stopped:\n' + log); }
    if (i === 199) { child.kill(); fs.rmSync(dir, { recursive: true, force: true }); throw new Error('server did not start:\n' + log); }
    await new Promise(r => setTimeout(r, 100));
  }
  let token = '';
  const call = async (method, p, body) => {
    const r = await fetch(base + p, { method, headers: { 'content-type': 'application/json', ...(token ? { authorization: 'Bearer ' + token } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const text = await r.text();
    let json; try { json = JSON.parse(text); } catch { json = text; }
    return { status: r.status, body: json };
  };
  const setup = async (hotelName, template) => {
    const r = await call('POST', '/api/setup', { setupKey: 'test-key', hotelName, name: 'Test Admin', username: 'admin', password: 'secret123', template, lang: 'en' });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    token = r.body.token;
  };
  const stop = () => { child.kill(); fs.rmSync(dir, { recursive: true, force: true }); };
  return { base, call, setup, stop, get log() { return log; } };
}

test('brand helpers: neutral default, per-company override', () => {
  assert.equal(brand.PRODUCT.name, 'Shiftora');
  assert.equal(brand.productName({}), 'Shiftora');
  assert.equal(brand.productName({ productName: ' Crewdesk ' }), 'Crewdesk');
  assert.equal(brand.accentOf({ accent: '#fbc71e' }), '#fbc71e');
  assert.equal(brand.accentOf({ accent: 'red' }), brand.PRODUCT.accent);
  assert.deepEqual(brand.fillHotel({ a: 'Welcome to [hotel name]!', b: ['[Hotelname] [Ort]'] }, 'Acme "Inn"'), { a: 'Welcome to Acme "Inn"!', b: ['Acme "Inn" [Ort]'] });
  assert.equal(brand.fillHotel('Hi [hotel name]', ''), 'Hi [hotel name]');
  const { defaultSettings } = require('../lib/starter');
  const s = defaultSettings('Acme Logistics');
  assert.equal(s.accent, brand.PRODUCT.accent);
  assert.equal(s.logo, 'A');
});

test('no JUFA branding in the shared app files or the starter packs', () => {
  for (const f of ['public/index.html', 'public/core.js', 'public/style.css', 'public/sw.js', 'public/illus.js', 'lib/templates/phrases.js', 'lib/templates/fivestar.js', 'lib/templates/glossary.js', 'lib/starter.js']) {
    assert.doesNotMatch(fs.readFileSync(path.join(ROOT, f), 'utf8'), /jufa/i, f);
  }
});

test('a new company gets the neutral theme and can set its own brand', async t => {
  const srv = await startServer();
  t.after(srv.stop);
  let st = await srv.call('GET', '/api/status');
  assert.equal(st.body.setup, false);
  assert.equal(st.body.product, 'Shiftora');
  assert.equal(st.body.productLogo, '/img/shiftora-mark.svg');
  assert.equal((await fetch(srv.base + st.body.productLogo)).status, 200);
  assert.equal(st.body.templates[0].id, 'example', 'the general template is offered first');
  let mf = await srv.call('GET', '/manifest.webmanifest');
  assert.equal(mf.body.name, 'Shiftora');
  assert.equal(mf.body.theme_color, brand.PRODUCT.accent);

  await srv.setup('Acme Logistics', 'example');
  st = await srv.call('GET', '/api/status');
  assert.equal(st.body.settings.hotelName, 'Acme Logistics');
  assert.equal(st.body.settings.accent, brand.PRODUCT.accent);
  assert.equal(st.body.settings.logo, 'A');

  // the company's own platform name and colour
  let r = await srv.call('PUT', '/api/settings', { productName: 'Crewdesk', accent: '#123ABC' });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.product, 'Crewdesk');
  assert.equal(r.body.accent, '#123abc');
  st = await srv.call('GET', '/api/status');
  assert.equal(st.body.product, 'Crewdesk');
  mf = await srv.call('GET', '/manifest.webmanifest');
  assert.equal(mf.body.theme_color, '#123abc');
  // a broken colour is refused and the old one kept
  r = await srv.call('PUT', '/api/settings', { accent: 'url(x)' });
  assert.equal(r.status, 400);
  assert.equal((await srv.call('GET', '/api/status')).body.settings.accent, '#123abc');
  // emptied platform name falls back to the product
  r = await srv.call('PUT', '/api/settings', { productName: '' });
  assert.equal(r.body.product, 'Shiftora');

  // starter phrase cards speak in the company's name, not JUFA's
  const ph = await srv.call('GET', '/api/phrases');
  assert.equal(ph.status, 200);
  const text = JSON.stringify(ph.body);
  assert.doesNotMatch(text, /jufa/i);
  assert.match(text, /Acme Logistics/);

  // the public demo shows the general example with this company's brand
  r = await srv.call('PUT', '/api/embed', { demo: true, origins: [], resetHours: 24 });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  const demo = await srv.call('GET', '/demo/api/status');
  assert.equal(demo.body.demo, true);
  assert.equal(demo.body.settings.hotelName, 'Acme Logistics');
  assert.equal(demo.body.settings.accent, '#123abc');
  const start = await srv.call('POST', '/demo/api/demo/start', { as: 'manager', lang: 'en' });
  assert.equal(start.status, 200, JSON.stringify(start.body));
});

test('JUFA keeps working as one configured company', async t => {
  const srv = await startServer();
  t.after(srv.stop);
  await srv.setup('JUFA Hotels', 'jufa');
  const st = await srv.call('GET', '/api/status');
  assert.equal(st.body.settings.hotelName, 'JUFA Hotels');
  assert.equal(st.body.settings.logo, '/img/jufa-logo.png');
  assert.equal(st.body.settings.accent, '#fbc71e');
  assert.equal(st.body.product, 'Shiftora');
  const me = await srv.call('GET', '/api/me');
  assert.equal(me.status, 200);
  assert.equal(me.body.settings.template, 'jufa');

  // its demo still shows the JUFA content
  await srv.call('PUT', '/api/embed', { demo: true, origins: [], resetHours: 24 });
  const demo = await srv.call('GET', '/demo/api/status');
  assert.equal(demo.body.settings.logo, '/img/jufa-logo.png');
  const start = await srv.call('POST', '/demo/api/demo/start', { as: 'staff', lang: 'de' });
  assert.equal(start.status, 200, JSON.stringify(start.body));
  const wiki = await fetch(srv.base + '/demo/api/wiki', { headers: { authorization: 'Bearer ' + start.body.token } }).then(r => r.json());
  assert.match(JSON.stringify(wiki), /Shiji/);

  // and the demo can be switched to the general example
  await srv.call('PUT', '/api/embed', { demo: true, origins: [], resetHours: 24, template: 'example' });
  assert.equal((await srv.call('GET', '/api/embed')).body.template, 'example');
});
