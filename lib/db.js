// Tiny JSON-file database. Good for one hotel (hundreds of staff, thousands of records).
// Two separate stores: the real one (data/) and a public demo sandbox (data/demo/).
// Each request runs "inside" one store, so demo visitors can never touch real data.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { AsyncLocalStorage } = require('async_hooks');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');

const EMPTY = () => ({
  settings: null, users: [], sessions: {}, wiki: [], wikiReads: [], courses: [], progress: [], threads: [],
  checklists: [], submissions: [], paths: [], pathDone: [], tours: [], tourSeen: [],
  competencies: [], compRecords: [], dailyTasks: [], audit: [],
});

function openStore(dir, name) {
  const file = path.join(dir, 'db.json');
  const pdfDir = path.join(dir, 'pdfs');
  fs.mkdirSync(pdfDir, { recursive: true });
  const uploadDir = path.join(dir, 'uploads');
  fs.mkdirSync(uploadDir, { recursive: true });
  const store = { name, dir, pdfDir, uploadDir, data: null, timer: null };
  try { store.data = { ...EMPTY(), ...JSON.parse(fs.readFileSync(file, 'utf8')) }; } catch { store.data = EMPTY(); }
  store.flush = () => {
    clearTimeout(store.timer); store.timer = null;
    fs.writeFileSync(file + '.tmp', JSON.stringify(store.data, null, 1));
    fs.renameSync(file + '.tmp', file);
  };
  store.save = () => { clearTimeout(store.timer); store.timer = setTimeout(store.flush, 50); };
  store.wipe = () => {
    store.data = EMPTY();
    for (const d of [pdfDir, uploadDir]) for (const f of fs.readdirSync(d)) fs.unlinkSync(path.join(d, f));
    store.flush();
  };
  return store;
}

const main = openStore(DATA_DIR, 'main');
let demo = null;
const demoStore = () => (demo ||= openStore(path.join(DATA_DIR, 'demo'), 'demo'));
const als = new AsyncLocalStorage();
const current = () => als.getStore() || main;

process.on('exit', () => { for (const s of [main, demo]) if (s && s.timer) s.flush(); });

const id = (prefix = '') => prefix + crypto.randomBytes(6).toString('hex');
const now = () => new Date().toISOString();

module.exports = {
  db: () => current().data,
  save: () => current().save(),
  pdfDir: () => current().pdfDir,
  uploadDir: () => current().uploadDir,
  currentStore: current,
  isDemo: () => current() === demo,
  main, demoStore, runIn: (store, fn) => als.run(store, fn),
  id, now, DATA_DIR,
};
