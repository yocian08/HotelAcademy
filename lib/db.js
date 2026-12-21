// Tiny JSON-file database. Good for a hotel group (hundreds of staff, years of records).
// Two separate stores: the real one (data/) and a public demo sandbox (data/demo/).
// Each request runs "inside" one store, so demo visitors can never touch real data.
//
// Safety (see README "Running it for real"):
// - Changes are written at most once per second (SAVE_MS), in the background, compact, synced to disk
//   and swapped in atomically – so a busy hotel does not slow everyone down, and a crash loses at most ~1 s.
// - If db.json cannot be read at start, the app does NOT start empty (that would overwrite the data):
//   it takes the newest automatic backup instead and keeps the broken file, or stops with a clear message.
// - One automatic backup per day in data/backups (gzip, BACKUP_DAYS days kept, default 14).
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const crypto = require('crypto');
const { AsyncLocalStorage } = require('async_hooks');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
const SAVE_MS = Math.max(50, Number(process.env.SAVE_MS) || 1000);
const BACKUP_DAYS = Math.max(1, Number(process.env.BACKUP_DAYS) || 14);

const EMPTY = () => ({
  settings: null, users: [], sessions: {}, wiki: [], wikiReads: [], courses: [], progress: [], threads: [],
  checklists: [], submissions: [], paths: [], pathDone: [], tours: [], tourSeen: [],
  competencies: [], compRecords: [], dailyTasks: [], audit: [],
});

/** write text to file safely: temp file → fsync → rename (never a half-written db.json) */
function writeSafeSync(file, text, tmp = file + '.tmp') {
  const fd = fs.openSync(tmp, 'w');
  try { fs.writeSync(fd, text); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
  fs.renameSync(tmp, file);
}
async function writeSafe(file, text, tmp) {
  const fh = await fs.promises.open(tmp, 'w');
  try { await fh.writeFile(text); await fh.sync(); } finally { await fh.close(); }
}

const backupDir = dir => path.join(dir, 'backups');
const backupsOf = dir => { try { return fs.readdirSync(backupDir(dir)).filter(n => /^auto-\d{4}-\d{2}-\d{2}\.json\.gz$/.test(n)).sort().reverse(); } catch { return []; } };

/** Read db.json; if it is broken, fall back to the newest automatic backup. Never silently start empty. */
function load(dir, file, name) {
  if (!fs.existsSync(file)) return { data: EMPTY(), from: 'new' };
  try { return { data: { ...EMPTY(), ...JSON.parse(fs.readFileSync(file, 'utf8')) }, from: 'file' }; }
  catch (e) {
    const keep = file.replace(/\.json$/, `.broken-${new Date().toISOString().replace(/[:.]/g, '-')}.json`);
    try { fs.copyFileSync(file, keep); } catch { /* keep going */ }
    console.error(`\n!!! [${name}] ${file} cannot be read (${e.message}). Kept a copy as ${path.basename(keep)}.`);
    for (const b of backupsOf(dir)) {
      try {
        const data = { ...EMPTY(), ...JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(backupDir(dir), b))).toString('utf8')) };
        console.error(`!!! [${name}] Started from the automatic backup ${b}. Changes after that backup are missing – check the kept copy.\n`);
        return { data, from: 'backup ' + b };
      } catch { console.error(`!!! [${name}] Backup ${b} cannot be read either.`); }
    }
    // starting empty would overwrite the real data on the first save – stop instead
    throw new Error(`[${name}] ${file} is damaged and there is no readable automatic backup. The app was stopped so nothing is overwritten. Restore a backup file into ${dir} and start again.`);
  }
}

function openStore(dir, name) {
  const file = path.join(dir, 'db.json');
  const pdfDir = path.join(dir, 'pdfs');
  fs.mkdirSync(pdfDir, { recursive: true });
  const uploadDir = path.join(dir, 'uploads');
  fs.mkdirSync(uploadDir, { recursive: true });
  const store = { name, dir, pdfDir, uploadDir, data: null, timer: null, dirty: false, writing: false, gen: 0, ver: 0, lastSaved: '', lastError: '' };
  const loaded = load(dir, file, name);
  store.data = loaded.data; store.loadedFrom = loaded.from;

  /** write now, synchronously (restore, demo reset, shutdown) */
  store.flush = () => {
    clearTimeout(store.timer); store.timer = null; store.dirty = false; store.gen++;
    writeSafeSync(file, JSON.stringify(store.data), file + '.tmp-now');
    store.lastSaved = new Date().toISOString();
  };
  /** background write of the latest state; a newer synchronous flush wins */
  store.write = async () => {
    store.timer = null;
    if (store.writing) { store.timer = setTimeout(store.write, 100); return; }
    if (!store.dirty) return;
    store.dirty = false; store.writing = true;
    const gen = store.gen, text = JSON.stringify(store.data), tmp = file + '.tmp';
    try {
      await writeSafe(file, text, tmp);
      if (gen === store.gen) { await fs.promises.rename(tmp, file); store.lastSaved = new Date().toISOString(); store.lastError = ''; }
      else await fs.promises.unlink(tmp).catch(() => {});
    } catch (e) { store.dirty = true; store.lastError = e.message; console.error(`[${name}] saving failed, will retry:`, e.message); }
    store.writing = false;
    if (store.dirty) store.save();
    backupToday(store);
  };
  /** mark as changed; written at most once per SAVE_MS (the timer is never pushed back, so it always comes) */
  store.save = () => { store.ver++; store.dirty = true; if (!store.timer) store.timer = setTimeout(store.write, SAVE_MS); };
  store.wipe = () => {
    store.data = EMPTY(); store.ver++;
    for (const d of [pdfDir, uploadDir]) for (const f of fs.readdirSync(d)) fs.unlinkSync(path.join(d, f));
    store.flush();
  };
  return store;
}

/** one gzip backup per day of db.json; old ones are removed (uploads/PDFs are separate files and are not changed by the app) */
let backingUp = false;
async function backupToday(store) {
  if (store.name !== 'main' || backingUp || !store.data.settings) return;
  const day = new Date().toISOString().slice(0, 10), dir = backupDir(store.dir), name = `auto-${day}.json.gz`;
  if (store.lastBackupDay === day) return;
  backingUp = true;
  try {
    fs.mkdirSync(dir, { recursive: true });
    if (!fs.existsSync(path.join(dir, name))) {
      const gz = await new Promise((ok, no) => zlib.gzip(JSON.stringify(store.data), (e, b) => e ? no(e) : ok(b)));
      const tmp = path.join(dir, name + '.tmp');
      await writeSafe(null, gz, tmp); await fs.promises.rename(tmp, path.join(dir, name));
    }
    for (const old of backupsOf(store.dir).slice(BACKUP_DAYS)) await fs.promises.unlink(path.join(dir, old)).catch(() => {});
    store.lastBackupDay = day;
  } catch (e) { console.error('[main] automatic backup failed:', e.message); }
  backingUp = false;
}

const main = openStore(DATA_DIR, 'main');
let demo = null, trial = null;
const demoStore = () => (demo ||= openStore(path.join(DATA_DIR, 'demo'), 'demo'));
// the Shiftora sales demo (/try/): a made-up sample hotel, separate from the hotel's own demo
const trialStore = () => (trial ||= openStore(path.join(DATA_DIR, 'shiftora-demo'), 'shiftora-demo'));
const als = new AsyncLocalStorage();
const current = () => als.getStore() || main;

/** write everything still pending – on shutdown, restart or crash */
function flushAll() { for (const s of [main, demo, trial]) if (s && (s.dirty || s.timer || s.writing)) { try { s.flush(); } catch (e) { console.error(`[${s.name}] final save failed:`, e.message); } } }
process.on('exit', flushAll);
for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, () => { flushAll(); process.exit(0); });
process.on('uncaughtException', e => { console.error('Unexpected error – saving and stopping so the host restarts the app:', e); flushAll(); process.exit(1); });
process.on('unhandledRejection', e => console.error('Unhandled promise rejection:', e));
// first backup of the day right after start (e.g. before an update changes anything)
setTimeout(() => backupToday(main), 5000).unref();
setInterval(() => backupToday(main), 60 * 60 * 1000).unref();

const id = (prefix = '') => prefix + crypto.randomBytes(6).toString('hex');
const now = () => new Date().toISOString();

module.exports = {
  db: () => current().data,
  dataVer: () => current().ver,
  save: () => current().save(),
  pdfDir: () => current().pdfDir,
  uploadDir: () => current().uploadDir,
  currentStore: current,
  isDemo: () => current() === demo || current() === trial,
  main, demoStore, trialStore, runIn: (store, fn) => als.run(store, fn),
  backupsOf: () => backupsOf(DATA_DIR),
  id, now, DATA_DIR,
};
