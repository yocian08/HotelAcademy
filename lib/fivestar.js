// "Was it 5-star?" – a quick, honest self-check after a guest moment (check-in, phone call, complaint …).
// Staff tick which house standards they met; they get stars, a tip for each standard they missed,
// and their own trend. Trainers see weekly team trends and the standards the team misses most –
// never who ticked what: a self-check only works if people can be honest.
// Editors change the standards (one list for the whole group, like the other training content).
const starterRaw = require('./templates/fivestar');
const { fillHotel } = require('./brand');
const DAY = 864e5;
/** stars from the share of standards met */
const starsOf = (yes, of) => { const r = of ? yes / of : 0; return r >= 1 ? 5 : r >= 0.8 ? 4 : r >= 0.6 ? 3 : r >= 0.4 ? 2 : 1; };
/** Monday of the week (YYYY-MM-DD, UTC) */
const weekOf = iso => { const d = new Date(iso.slice(0, 10) + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); };
const avg = a => a.length ? Math.round(10 * a.reduce((x, y) => x + y, 0) / a.length) / 10 : null;
const KEEP = 300; // self-checks kept per person
const MIN_PEOPLE = 3; // team results only from at least this many people

module.exports = function fivestar(app, h) {
  const { db, save, id, now, auth, bad, str, tx, hasText, can, homeOf, recordHere } = h;
  const EDIT = ['content.edit', 'content.central'];
  const TEAM = ['people.view', 'dashboard.view'];
  const starter = () => fillHotel(starterRaw(), db().settings?.hotelName);
  const withIds = m => ({ id: id('fm'), key: m.key || '', icon: m.icon || '⭐', title: m.title, checks: m.checks.map(c => ({ id: id('fc'), text: c.text, tip: c.tip || '' })) });
  const moments = () => { const d = db(); if (!Array.isArray(d.fiveStarMoments)) { d.fiveStarMoments = starter().map(withIds); save(); } return d.fiveStarMoments; };
  const records = () => { if (!Array.isArray(db().fiveStarChecks)) db().fiveStarChecks = []; return db().fiveStarChecks; };
  const privacy = () => ({ worksCouncil: false, minGroup: 5, ...(db().settings?.privacy || {}) });

  /** per standard: how often met, from a list of self-checks */
  function perCheck(list) {
    const m = new Map();
    for (const r of list) for (const cid of r.all) { const x = m.get(cid) || { n: 0, yes: 0 }; x.n++; if (r.yes.includes(cid)) x.yes++; m.set(cid, x); }
    const out = [];
    for (const mo of moments()) for (const c of mo.checks) { const x = m.get(c.id); if (x) out.push({ id: c.id, momentId: mo.id, moment: mo.title, icon: mo.icon, text: c.text, tip: c.tip, n: x.n, pct: Math.round(100 * x.yes / x.n) }); }
    return out.sort((a, b) => a.pct - b.pct || b.n - a.n);
  }
  /** last n weeks, oldest first, with the self-checks of each */
  function weeks(list, n) {
    const out = [], start = weekOf(now());
    for (let i = n - 1; i >= 0; i--) { const w = new Date(Date.parse(start + 'T00:00:00Z') - i * 7 * DAY).toISOString().slice(0, 10); out.push({ week: w, list: list.filter(r => weekOf(r.at) === w) }); }
    return out;
  }
  const out = r => { const mo = moments().find(m => m.id === r.momentId);
    return { id: r.id, momentId: r.momentId, title: mo?.title || r.title, icon: mo?.icon || '⭐', stars: r.stars, yes: r.yes.length, of: r.all.length, note: r.note, at: r.at,
      missed: r.all.filter(c => !r.yes.includes(c)).map(cid => mo?.checks.find(c => c.id === cid)).filter(Boolean).map(c => ({ text: c.text, tip: c.tip })) }; };

  app.get('/api/fivestar', auth(), (req, res) => {
    const mine = records().filter(r => r.userId === req.user.id);
    const recent = mine.slice(-15).reverse().map(out);
    const since = new Date(Date.now() - 30 * DAY).toISOString();
    const best = {}; for (const r of mine) best[r.momentId] = Math.max(best[r.momentId] || 0, r.stars);
    res.json({
      moments: moments().map(m => ({ ...m, best: best[m.id] || null })),
      mine: { total: mine.length, recent, weeks: weeks(mine, 8).map(w => ({ week: w.week, n: w.list.length, avg: avg(w.list.map(r => r.stars)) })),
        // standards I missed most in the last 30 days (only if checked at least twice and not always met)
        weakest: perCheck(mine.filter(r => r.at >= since)).filter(c => c.n >= 2 && c.pct < 100).slice(0, 3) },
      mayEdit: can(req.user, ...EDIT), mayTeam: can(req.user, ...TEAM),
    });
  });

  app.post('/api/fivestar', auth(), (req, res) => {
    const b = req.body || {}, mo = moments().find(m => m.id === b.momentId);
    if (!mo) return bad(res, 'Please choose a moment');
    if (!Array.isArray(b.yes)) return bad(res, 'Please tick the standards you met');
    const all = mo.checks.map(c => c.id), yes = all.filter(cid => b.yes.includes(cid));
    const prevBest = Math.max(0, ...records().filter(r => r.userId === req.user.id && r.momentId === mo.id).map(r => r.stars));
    const r = { id: id('fs'), userId: req.user.id, hotelId: homeOf(req), department: req.user.department || '', momentId: mo.id, title: mo.title,
      all, yes, stars: starsOf(yes.length, all.length), note: str(b.note, 500).trim(), at: now() };
    records().push(r);
    // keep the newest KEEP per person
    const mineIds = records().filter(x => x.userId === r.userId);
    if (mineIds.length > KEEP) { const drop = new Set(mineIds.slice(0, mineIds.length - KEEP).map(x => x.id)); db().fiveStarChecks = records().filter(x => !drop.has(x.id)); }
    save();
    res.json({ ...out(r), newBest: r.stars > prevBest && prevBest > 0, first: prevBest === 0 });
  });

  app.delete('/api/fivestar/:id', auth(), (req, res) => {
    const r = records().find(x => x.id === req.params.id && x.userId === req.user.id);
    if (!r) return bad(res, 'Not found', 404);
    db().fiveStarChecks = records().filter(x => x !== r); save(); res.json({ ok: true });
  });

  /** team trends: anonymous. Groups of fewer than 3 people are always hidden (otherwise you could tell whose
   *  stars they are); with a works council agreement, groups smaller than its minimum group size. */
  app.get('/api/fivestar/team', auth(...TEAM), (req, res) => {
    const n = Math.min(26, Math.max(4, Number(req.query.weeks) || 8));
    const dep = str(req.query.department, 80);
    const from = new Date(Date.parse(weekOf(now()) + 'T00:00:00Z') - (n - 1) * 7 * DAY).toISOString();
    const list = records().filter(r => r.at >= from && recordHere(req.hotel, r.hotelId) && (!dep || r.department === dep));
    const pv = privacy(), min = pv.worksCouncil ? Math.max(MIN_PEOPLE, pv.minGroup || 5) : MIN_PEOPLE, tooFew = set => set.size < min;
    const people = new Set(list.map(r => r.userId)), hidden = tooFew(people);
    res.json({
      weeks: weeks(list, n).map(w => { const p = new Set(w.list.map(r => r.userId)), hide = tooFew(p);
        return { week: w.week, n: w.list.length, people: p.size, avg: hide ? null : avg(w.list.map(r => r.stars)), hidden: hide && w.list.length > 0 }; }),
      moments: hidden ? [] : moments().map(m => { const l = list.filter(r => r.momentId === m.id); return { id: m.id, icon: m.icon, title: m.title, n: l.length, avg: avg(l.map(r => r.stars)) }; }),
      checks: hidden ? [] : perCheck(list).filter(c => c.n >= 3).slice(0, 8),
      total: list.length, people: people.size, hidden, minGroup: min,
      departments: [...new Set(records().filter(r => recordHere(req.hotel, r.hotelId)).map(r => r.department).filter(Boolean))].sort(),
    });
  });

  /* ---------- editing the standards ---------- */
  app.put('/api/fivestar/moments', auth(...EDIT), (req, res) => {
    const old = moments(), list = Array.isArray(req.body?.moments) ? req.body.moments.slice(0, 12) : null;
    if (!list) return bad(res, 'Nothing to save');
    const next = [];
    for (const m of list) {
      const prev = old.find(x => x.id === m?.id);
      const checks = (Array.isArray(m?.checks) ? m.checks : []).slice(0, 12).filter(c => hasText(c?.text))
        .map(c => ({ id: prev?.checks.some(x => x.id === c.id) ? c.id : id('fc'), text: tx(c.text, 300), tip: tx(c.tip, 600) }));
      if (!hasText(m?.title)) { if (checks.length) return bad(res, 'Every moment needs a name'); continue; }
      if (!checks.length) return bad(res, 'Every moment needs at least one standard');
      next.push({ id: prev ? prev.id : id('fm'), key: prev?.key || '', icon: str(m.icon, 8).trim() || '⭐', title: tx(m.title, 80), checks });
    }
    if (!next.length) return bad(res, 'Keep at least one moment');
    db().fiveStarMoments = next; save();
    res.json({ moments: next });
  });
  /** put back starter moments that are missing (by key) */
  app.post('/api/fivestar/starter', auth(...EDIT), (req, res) => {
    const have = new Set(moments().map(m => m.key).filter(Boolean));
    const add = starter().filter(m => !have.has(m.key)).map(withIds);
    moments().push(...add); save();
    res.json({ added: add.length });
  });
};
module.exports.starsOf = starsOf;
module.exports.weekOf = weekOf;
