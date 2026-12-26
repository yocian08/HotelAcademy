// Starts the real server on a throw-away data folder, for the tests in this folder.
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');

/** start the server with an empty data folder; tries another port if the random one is taken */
async function startServer(env = {}) {
  for (let attempt = 1; ; attempt++) {
    try { return await startOnce(env); } catch (e) { if (attempt >= 3) throw e; }
  }
}
async function startOnce(env) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-test-'));
  return boot(dir, env);
}
async function boot(dir, env) {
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
  const call = async (method, p, body, tok = token) => {
    const r = await fetch(base + p, { method, headers: { 'content-type': 'application/json', ...(tok ? { authorization: 'Bearer ' + tok } : {}) }, body: body ? JSON.stringify(body) : undefined });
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
  /** stop, change the saved data (e.g. make a record older) and start again on the same folder */
  const restart = async change => {
    const gone = new Promise(r => child.once('exit', r)); child.kill(); await gone;
    const file = path.join(dir, 'db.json'), data = JSON.parse(fs.readFileSync(file, 'utf8'));
    change(data); fs.writeFileSync(file, JSON.stringify(data));
    return boot(dir, env);
  };
  return { base, dir, call, restart, setup, stop, get log() { return log; } };
}

module.exports = { startServer };
