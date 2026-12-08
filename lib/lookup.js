// Fast lookups over the big record lists (course progress, wiki reads, checklist submissions …).
// Pages like the statistics ask "has person X done Y?" for every person and every item. Scanning
// 50 000 records each time made those pages take seconds with a few hundred staff. Here each list is
// indexed once and reused while the list is unchanged: same list, same length, same first and last
// record (records are only ever added at the end, removed, or the list is replaced). New records at
// the end are added to the index without rebuilding it. Code that changes the ids inside existing
// records must call reset().
let epoch = 0;
const cache = new WeakMap(); // list → { name → { len, first, last, epoch, value, add } }
function memo(arr, name, build, add) {
  arr = arr || [];
  let byName = cache.get(arr);
  if (!byName) cache.set(arr, (byName = {}));
  const c = byName[name], n = arr.length;
  if (c && c.epoch === epoch && c.first === arr[0]) {
    if (c.len === n && c.last === arr[n - 1]) return c.value;
    // only grew at the end: index the new records
    if (add && n > c.len && arr[c.len - 1] === c.last) { for (let i = c.len; i < n; i++) add(c.value, arr[i]); c.len = n; c.last = arr[n - 1]; return c.value; }
  }
  const value = build(arr);
  byName[name] = { len: n, first: arr[0], last: arr[n - 1], epoch, value };
  return value;
}
/** Map key → list of records */
const groupBy = (arr, name, key) => { const add = (m, x) => { const k = key(x); const l = m.get(k); if (l) l.push(x); else m.set(k, [x]); };
  return memo(arr, 'g:' + name, a => { const m = new Map(); for (const x of a) add(m, x); return m; }, add); };
/** Map key → first record with that key */
const firstBy = (arr, name, key) => { const add = (m, x) => { const k = key(x); if (!m.has(k)) m.set(k, x); };
  return memo(arr, 'f:' + name, a => { const m = new Map(); for (const x of a) add(m, x); return m; }, add); };
const NONE = Object.freeze([]);
const pair = (a, b) => a + '\u0000' + b;

/** lookups for one database object */
const make = d => ({
  /** course progress of a person in a course (or undefined) */
  progress: (userId, courseId) => firstBy(d.progress, 'uc', p => pair(p.userId, p.courseId)).get(pair(userId, courseId)),
  progressOf: userId => groupBy(d.progress, 'u', p => p.userId).get(userId) || NONE,
  progressFor: courseId => groupBy(d.progress, 'c', p => p.courseId).get(courseId) || NONE,
  /** has the person read the wiki page? */
  hasRead: (userId, pageId) => firstBy(d.wikiReads, 'up', r => pair(r.userId, r.pageId)).has(pair(userId, pageId)),
  readsOf: userId => groupBy(d.wikiReads, 'u', r => r.userId).get(userId) || NONE,
  readsOfPage: pageId => groupBy(d.wikiReads, 'p', r => r.pageId).get(pageId) || NONE,
  /** has the person ever sent this checklist? */
  hasSubmitted: (userId, checklistId) => firstBy(d.submissions, 'uc', s => pair(s.userId, s.checklistId)).has(pair(userId, checklistId)),
  submissionsOf: userId => groupBy(d.submissions, 'u', s => s.userId).get(userId) || NONE,
  submissionsOn: date => groupBy(d.submissions, 'd', s => s.date).get(date) || NONE,
  stepDone: (userId, stepId) => firstBy(d.pathDone, 'us', x => pair(x.userId, x.stepId)).has(pair(userId, stepId)),
  compRecord: (userId, compId) => firstBy(d.compRecords, 'uc', r => pair(r.userId, r.compId)).get(pair(userId, compId)),
  user: userId => firstBy(d.users, 'id', u => u.id).get(userId),
  checklist: id => firstBy(d.checklists, 'id', c => c.id).get(id),
  wikiPage: id => firstBy(d.wiki, 'id', w => w.id).get(id),
  course: id => firstBy(d.courses, 'id', c => c.id).get(id),
});
const perData = new WeakMap();
/** look(db()) → the lookups above */
module.exports = d => { let l = perData.get(d); if (!l) perData.set(d, (l = make(d))); return l; };
module.exports.memo = memo;
/** forget all indexes (after ids inside existing records were changed) */
module.exports.reset = () => { epoch++; };
