// HotelAcademy Assistant: answers staff questions only from approved content – the hotel's SOPs (wiki pages)
// and the lessons of published courses – always with the source. There is no language model and no cost:
// the question is matched against the sections of the pages (German and English, with hotel synonyms), and the
// answer is the steps of the best section, copied as written. Approval and escalation hints are lines that the
// SOP itself contains; nothing is guessed. If nothing fits well enough, the assistant says so, names who is on
// duty now, and logs the question (without the person) so content editors can see what is missing.
const G = require('./guest-themes');

const DAY = 864e5;
const STOP = new Set(`a an and are as at be by can do does for from get go has have how i if in is it me my of on or our
should so that the their them then there this to us was we what when where which who why will with you your
about after before during into must need needs per than up
der die das den dem des ein eine einen einem einer eines und oder ist sind war wie was wer wo wann warum welche welcher
welches ich du er sie es wir ihr mich mir mein meine dich dir uns unser unsere bei mit von zu zum zur im in am an auf aus
fur fuer nach vor uber ueber unter wenn dass soll sollte sollen muss mussen musst kann konnen darf mache machen tun tue
gibt geht gehe bitte noch schon auch nur mal man einem dann denn doch also hier dort etwas alles jemand jemandem
lauft laufen ab funktioniert funktionieren klappt richtig genau eigentlich does work works properly correctly
procedure procedures ablauf vorgehen vorgehensweise steps schritte handle handling process prozess verfahren richtig correct best standard
unser unsere unseren our way deal
bearbeite bearbeiten bearbeitet erledige erledigen mache machst macht reagiere reagieren verhalte verhalten umgehen gehe vorgehen
process manage react respond hat haben habe hatte seinen seine seiner ihren ihre ihrem his her him they their has had
someone something anything thing things gets got`.split(/\s+/));

// hotel vocabulary that differs between German and English (folded: lower case, no umlauts)
const SYN = [
  ['check-in', 'check in', 'checkin', 'einchecken', 'eincheck', 'anreise', 'arrival', 'ankunft'],
  ['check-out', 'check out', 'checkout', 'auschecken', 'abreise', 'departure'],
  ['zimmerwechsel', 'room move', 'room change', 'zimmer wechseln', 'umzug', 'umziehen', 'move room'],
  ['rechnung', 'invoice', 'bill', 'folio', 'abrechnung'],
  ['reklamation', 'reklamiert', 'reklamier', 'dispute', 'disputes', 'disputed', 'bestreitet', 'bestreit', 'einspruch', 'beanstand'],
  ['beschwerde', 'beschwer', 'complaint', 'complaints', 'unzufrieden', 'unhappy'],
  ['gruppe', 'gruppen', 'group', 'groups', 'reisegruppe'],
  ['nachtaudit', 'night audit', 'tagesabschluss', 'nachtabschluss', 'audit'],
  ['housekeeping', 'zimmerstatus', 'room status', 'hausdame'],
  ['abweichung', 'discrepancy', 'unstimmigkeit', 'differenz', 'discrepancies'],
  ['fruh', 'early', 'fruhanreise', 'early arrival', 'early check'],
  ['nicht fertig', 'not ready', 'bezugsfertig', 'nicht bereit', 'room ready'],
  ['zahlung', 'payment', 'kreditkarte', 'credit card', 'kasse', 'bezahlen', 'pay'],
  ['schlusselkarte', 'key card', 'keycard', 'schlussel', 'zimmerkarte'],
  ['no-show', 'no show', 'noshow', 'nichtanreise'],
  ['storno', 'stornierung', 'stornieren', 'cancel', 'cancellation'],
  ['fundsache', 'fundsachen', 'lost and found', 'lost property', 'vergessen'],
  ['reservierung', 'reservation', 'booking', 'buchung'],
  ['gast', 'gaste', 'guest', 'guests'],
  ['zimmer', 'room', 'rooms'],
  ['meldeschein', 'registration card', 'registration form'],
  ['kurtaxe', 'city tax', 'tourist tax', 'ortstaxe'],
  ['ubergabe', 'handover', 'shift handover', 'schichtubergabe'],
  ['notfall', 'emergency', 'notruf'],
  ['brand', 'fire', 'feuer', 'feueralarm', 'fire alarm'],
  ['beschadigung', 'damage', 'schaden', 'defekt', 'kaputt', 'broken'],
  ['fruhstuck', 'breakfast'],
  ['wlan', 'wifi', 'wi-fi', 'internet'],
  ['gutschein', 'voucher'],
  ['kaution', 'deposit', 'vorauszahlung', 'prepayment'],
  ['preis', 'preise', 'price', 'prices', 'kosten', 'kostet', 'cost', 'costs', 'tarif'],
  ['parken', 'parking', 'parkplatz', 'parkplatze', 'garage', 'tiefgarage', 'car park'],
  ['signatur', 'signature', 'signieren', 'signiert', 'signierung', 'signing', 'fiskal', 'fiscal', 'rksv', 'globaltrust'],
];
/* ---------- spelling mistakes ---------- */
// Edit distance with swapped neighbours (Damerau), stops early once it is above max.
function dist(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let p2 = null, p1 = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]; let low = i;
    for (let j = 1; j <= b.length; j++) {
      let v = Math.min(p1[j] + 1, cur[j - 1] + 1, p1[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (p2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
      cur.push(v); if (v < low) low = v;
    }
    if (low > max) return max + 1;
    p2 = p1; p1 = cur;
  }
  return p1[b.length];
}
// how many mistakes a word of this length may have: short words none, then one, long words two
const allowed = w => (w.length < 4 ? 0 : w.length < 7 ? 1 : 2);
const near = (w, v) => { const m = Math.min(allowed(w), allowed(v)); return m > 0 && w[0] === v[0] && dist(w, v, m) <= m; };
// lines in an SOP that say approval is needed or whom to involve
const APPROVAL = /(freigabe|genehmig|zustimmung|approv|authori[sz]|eskal|escalat|rucksprache|duty manager|manager on duty|\bmod\b|vorgesetzt|abteilungsleit|front office manager|fom\b|direktion|hoteldirekt|hausleitung|general manager|polizei|police|notruf|emergency|112\b|144\b|122\b|133\b|(sofort|umgehend)\b.{0,40}(inform|melden|verstandig)|immediately\b.{0,40}(inform|call|notify)|(informier|inform|melde|verstandig|tell)\w*\b.{0,40}(leitung|manager|vorgesetzt|direkt)|support@)/;

module.exports = function assistant(app, h) {
  const { db, save, id, now, auth, bad, str, can, pick, langOf, canSeePage, userHotels, homeOf } = h;
  const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss');
  const inline = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim();
  const store = () => { const d = db(); if (!Array.isArray(d.assistantLog)) d.assistantLog = []; return d.assistantLog; };
  const lang2 = u => langOf(u) === 'de' ? 'de' : 'en';
  const SYNF = SYN.map(g => g.map(fold));
  const SYNW = new Set(SYNF.flat().filter(v => !v.includes(' ') && !v.includes('-') && v.length >= 4));

  /* ---------- question → word groups ---------- */
  // Each group is a list of variants; a group counts as found when any variant appears.
  function groupsOf(question) {
    let q = ' ' + fold(question).replace(/[^a-z0-9\- ]+/g, ' ').replace(/\s+/g, ' ') + ' ';
    // misspelled hotel words first become the right word ("zimmerwechsl" → "zimmerwechsel", "rechnug" → "rechnung")
    q = q.split(' ').map(w => (w.length < 5 || SYNW.has(w) || STOP.has(w) ? w : [...SYNW].find(v => near(w, v)) || w)).join(' ');
    const groups = [];
    for (const g of SYNF) {
      const hit = g.filter(v => q.includes(' ' + v + ' ') || (v.length >= 5 && q.includes(' ' + v)) || (v.length >= 7 && q.includes(v)));
      if (!hit.length) continue;
      groups.push(g);
      for (const v of hit) q = q.split(v).join(' ');
    }
    for (const w of q.split(' ')) {
      if (w.length < 3 || STOP.has(w) || /^\d+$/.test(w)) continue;
      const stem = w.length > 5 ? w.replace(/(ungen|ung|en|er|es|ing|ed|e|s|n)$/, '') : w;
      groups.push([...new Set([w, stem].filter(x => x.length >= 3))]);
    }
    // the same word twice is one group
    const seen = new Set();
    return groups.filter(g => { const k = g.join('|'); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 16);
  }
  const has = (textF, g) => g.some(v => textF.includes(v));

  /* ---------- content → sections ---------- */
  // A section is everything under one heading: its steps (list items), notes (paragraphs, quotes) and table rows.
  function sections(md) {
    const out = []; let cur = { heading: '', level: 1, lines: [] };
    const push = () => { if (cur.lines.length) out.push(cur); };
    for (const raw of String(md || '').split('\n')) {
      const line = raw.trim();
      const hm = line.match(/^(#{1,6})\s+(.*)/);
      if (hm) { push(); cur = { heading: inline(hm[2]), level: hm[1].length, lines: [] }; continue; }
      if (!line || /^\|[\s:|-]+\|?$/.test(line)) continue;
      cur.lines.push(line);
    }
    push();
    return out.map(s => {
      const steps = [], notes = [];
      let header = null;
      for (const l of s.lines) {
        if (/^\|/.test(l)) {
          const cells = l.replace(/^\||\|$/g, '').split('|').map(inline);
          if (!header) { header = cells; continue; }
          steps.push(cells.map((c, i) => header[i] && i ? `${header[i]}: ${c}` : c).filter(Boolean).join(' · '));
          continue;
        }
        header = null;
        const li = l.match(/^(?:[-*+]|\d+[.)])\s+(?:\[[ xX]\]\s+)?(.*)/);
        if (li) steps.push(inline(li[1]));
        else notes.push(inline(l.replace(/^>\s?/, '')));
      }
      const text = [s.heading, ...steps, ...notes].join(' \n ');
      return { heading: s.heading, level: s.level, steps: steps.filter(Boolean), notes: notes.filter(Boolean), textF: fold(text), headF: fold(s.heading) };
    });
  }
  // cache parsed content per item and language (content changes rarely; key on updatedAt)
  const cache = new Map();
  const parsed = (key, stamp, md) => {
    const c = cache.get(key);
    if (c && c.stamp === stamp) return c.secs;
    const secs = sections(md);
    cache.set(key, { stamp, secs });
    if (cache.size > 3000) cache.delete(cache.keys().next().value);
    return secs;
  };

  // all approved content this person may read, both languages
  function corpus(u) {
    const items = [];
    for (const p of db().wiki.filter(p => canSeePage(p, u)))
      items.push({ kind: 'wiki', id: p.id, title: p.title, body: p.body, stamp: p.updatedAt || '', departments: p.departments || [], category: p.category || '' });
    if (can(u, 'training.view', 'content.edit'))
      for (const c of db().courses.filter(c => c.published))
        for (const l of c.lessons || [])
          items.push({ kind: 'lesson', id: l.id, courseId: c.id, course: c.title, title: l.title, body: l.body, stamp: c.updatedAt || c.createdAt || '', departments: c.departments || [] });
    return items;
  }

  // all words of the content this person may read (for spelling fixes), cached until content changes
  let vocabCache = { sig: '', words: null };
  function vocabOf(items) {
    const sig = items.length + ':' + items.map(x => x.it.id + x.it.stamp).join('|');
    if (vocabCache.sig === sig) return vocabCache.words;
    const words = new Map();
    const add = t => { for (const w of t.split(/[^a-z0-9]+/)) if (w.length >= 4 && !/^\d+$/.test(w)) words.set(w, (words.get(w) || 0) + 1); };
    for (const x of items) { add(x.titleF); for (const l of x.langs) for (const s of l.secs) add(s.textF); }
    vocabCache = { sig, words };
    return words;
  }
  // a question word that appears nowhere: the closest words of the content (a typo), or nothing (a name, a number)
  function fixSpelling(items, groups) {
    const vocab = vocabOf(items), out = [], fixed = [], unknown = [];
    for (const g of groups) {
      // a known hotel word stays even if no page has it: the topic is missing, so there is no answer (nothing is made up)
      if (SYNF.includes(g) || items.some(x => has(x.titleF, g) || x.langs.some(l => l.secs.some(s => has(s.textF, g))))) { out.push(g); continue; }
      const w = g[0];
      let best = [];
      for (const [v, n] of vocab) {
        if (!near(w, v)) continue;
        const d = dist(w, v, 2);
        best.push({ v, d, n });
      }
      best = best.sort((a, b) => a.d - b.d || b.n - a.n).filter((x, i, l) => x.d === l[0].d).slice(0, 3);
      if (best.length) { out.push(best.map(x => x.v)); fixed.push({ from: w, to: best[0].v }); continue; }
      // a long question (often a pasted system message) has names and numbers in it: those are left out.
      // In a short question an unknown word is usually the topic itself, so it stays and there is no answer.
      if (groups.length >= 6) unknown.push(w); else out.push(g);
    }
    return { groups: out, fixed, unknown };
  }

  /* ---------- scoring ---------- */
  // Words that appear on many pages ("guest", "room") count less than rare ones ("Zimmerwechsel"), so the
  // topic of the question decides. A page whose title names the topic beats a page that mentions it in passing,
  // and a section with steps beats an introduction.
  const PROC = /(ablauf|procedure|vorgehen|schritte|steps|durchfuhrung|so geht|how to|checkliste|checklist|was tun|what to do)/;
  function rank(u, groups) {
    const lang = lang2(u), other = lang === 'de' ? 'en' : 'de';
    const items = corpus(u).map(it => {
      const titleF = fold(pick(it.title, 'de') + ' ' + pick(it.title, 'en') + ' ' + (it.category || ''));
      const langs = [lang, other].map(lg => {
        const md = it.body && typeof it.body === 'object' ? it.body[lg] : (lg === lang ? it.body : '');
        return md ? { lg, secs: parsed(`${it.kind}:${it.id}:${lg}`, it.stamp, md) } : null;
      }).filter(Boolean);
      return { it, titleF, langs };
    });
    const sp = fixSpelling(items, groups);
    groups = sp.groups.slice(0, 10);
    const N = Math.max(1, items.length);
    const weight = groups.map(g => {
      const df = items.filter(x => has(x.titleF, g) || x.langs.some(l => l.secs.some(s => has(s.textF, g)))).length;
      return Math.max(0.3, Math.min(3, Math.log((N + 1) / (df + 1))));
    });
    const total = weight.reduce((a, b) => a + b, 0) || 1, maxW = Math.max(...weight, 0);
    const hits = [];
    for (const { it, titleF, langs } of items) for (const { lg, secs } of langs) secs.forEach((s, i) => {
      if (!(s.steps.length || s.notes.length)) return;
      if (i === 0 && s.level === 1 && s.steps.length < 2 && secs.length > 1) return; // the page's introduction (goal) – the answer is in its sections
      let wf = 0, found = 0, score = 0, strong = false;
      groups.forEach((g, k) => {
        const inH = has(s.headF, g), inT = has(titleF, g), inX = has(s.textF, g);
        if (!inH && !inT && !inX) return;
        found++; wf += weight[k]; if ((inH || inT) && weight[k] >= maxW * 0.5) strong = true;
        score += weight[k] * ((inX ? 10 : 0) + (inH ? 8 : 0) + (inT ? 12 : 0) + Math.min(5, g.reduce((n, v) => n + s.textF.split(v).length - 1, 0)));
      });
      if (!found) return;
      const coverage = wf / total;
      if (s.steps.length >= 2) score += 8; else if (s.notes.length <= 1) score -= 8;
      if (PROC.test(s.headF)) score += 6;
      if (lg !== lang) score -= 3; // prefer the reader's language
      if (it.kind === 'lesson') score -= 4; // the SOP is the reference, lessons teach it
      if (it.departments.length && u.department && it.departments.includes(u.department)) score += 2;
      hits.push({ it, lg, i, s, found, coverage, strong, score: score + coverage * 40 + (strong ? 10 : 0) });
    });
    hits.weight = weight; hits.groups = groups; hits.fixed = sp.fixed; hits.unknown = sp.unknown;
    return hits.sort((a, b) => b.score - a.score);
  }
  // good enough to answer: most of the question is covered and the page or section is about it (title or heading)
  const confident = (best, n) => best && best.strong && best.coverage >= 0.6 && (best.found >= 2 || n === 1);

  // lines of the page that say approval or escalation is needed – first from the answering section, then the rest
  const NOTE_HEAD = /(eskal|escalat|freigabe|approv|genehmig|wichtig|important|achtung|caution|notfall|emergency|gut zu wissen|good to know|hinweis|note|zustandig|responsib|wer hilft|who helps|klappt\b.{0,20}nicht|does not work|doesn.t work|not working|fails?\b)/;
  const secsOf = x => parsed(`${x.it.kind}:${x.it.id}:${x.lg}`, x.it.stamp, x.it.body && typeof x.it.body === 'object' ? x.it.body[x.lg] : x.it.body);
  function approvalLines(best) {
    const all = secsOf(best), out = [];
    const order = [best.i, ...all.map((_, k) => k).filter(k => k !== best.i && NOTE_HEAD.test(all[k].headF))];
    for (const k of order) for (const line of [...all[k].steps, ...all[k].notes]) {
      if (out.length >= 3) break;
      if (APPROVAL.test(fold(line)) && !out.some(o => o.text === line)) out.push({ heading: all[k].heading, text: line.length > 400 ? line.slice(0, 400) + '…' : line });
    }
    return out;
  }
  // the page's goal line ("Ziel: …") gives the answer its context
  const goalOf = x => { const s0 = secsOf(x)[0]; if (!s0 || s0.level !== 1 || x.i === 0) return ''; const g = s0.notes.find(n => /^(ziel|goal|zweck|purpose)\b/i.test(n)); return g || ''; };
  const ref = (x, lang) => ({ kind: x.it.kind, id: x.it.id, courseId: x.it.courseId || '', title: pick(x.it.title, lang), course: x.it.course ? pick(x.it.course, lang) : '', section: x.s.heading });

  /* ---------- modes ---------- */
  const modesOf = u => ['employee', ...(can(u, 'wiki.trainer', 'daily.manage', 'competencies.signoff', 'content.edit') ? ['trainer'] : []),
    ...(can(u, 'feedback.view', 'feedback.manage', 'dashboard.view') ? ['manager'] : [])];
  // trainer: exam questions on the topic with the correct answer, the explanation and how often teams get it wrong
  function trainerExtras(u, groups, weights, lang, practiceThemes) {
    const pv = db().settings.privacy || {};
    const tw = weights.reduce((a, b) => a + b, 0) || 1;
    const qs = [];
    for (const c of db().courses.filter(c => c.published && c.exam && (c.exam.questions || []).length))
      for (const q of c.exam.questions) {
        const f = fold(pick(q.text, 'de') + ' ' + pick(q.text, 'en') + ' ' + pick(q.explain, 'de') + ' ' + pick(q.explain, 'en'));
        const fw = groups.reduce((n, g, k) => n + (has(f, g) ? weights[k] : 0), 0);
        const top = weights.indexOf(Math.max(...weights));
        if (!groups.length || fw / tw < 0.6 || !has(f, groups[top])) continue;
        const found = fw;
        let tot = 0, wrong = 0; const people = new Set();
        for (const p of db().progress.filter(p => p.courseId === c.id)) for (const a of p.attempts || []) for (const r of a.results || [])
          if (r.id === q.id) { tot++; if (!r.correct) wrong++; people.add(p.userId); }
        const hidden = pv.worksCouncil && people.size < (pv.minGroup || 5);
        qs.push({ found, course: pick(c.title, lang), courseId: c.id, text: pick(q.text, lang), answer: (q.answer || []).map(i => pick((q.options || [])[i], lang)).filter(Boolean),
          explain: pick(q.explain, lang), wrongRate: !hidden && tot >= 3 ? Math.round(wrong / tot * 100) : null, attempts: hidden ? null : tot });
      }
    return { questions: qs.sort((a, b) => b.found - a.found || (b.wrongRate || 0) - (a.wrongRate || 0)).slice(0, 3).map(({ found, ...q }) => q),
      practice: can(u, 'practice.use') && practiceThemes };
  }
  function managerExtras(req, question, lang) {
    if (!can(req.user, 'feedback.view', 'feedback.manage')) return null;
    // complaint words first ("guests wait long at check-in"), else the topic the question is about ("how do I check in")
    let keys = G.suggestThemes(question);
    if (!keys.length) { const q = question.toLowerCase(); keys = G.THEMES.map(th => ({ k: th.key, n: (th.sop || []).filter(w => q.includes(w)).length })).filter(x => x.n).sort((x, y) => y.n - x.n).map(x => x.k); }
    if (!keys.length) return null;
    const th = G.theme(keys[0]), hs = req.hotel && req.hotel !== '*' ? [req.hotel] : userHotels(req.user);
    const from = new Date(Date.now() - 90 * DAY).toISOString().slice(0, 10);
    const n = (db().feedback || []).filter(f => hs.includes(f.hotelId) && f.date >= from && (f.themes || []).includes(th.key) && (f.sentiment === 'negative' || f.type === 'complaint')).length;
    return { theme: pick(th.label, lang), themeKey: th.key, complaints90: n, training: pick(th.training, lang) };
  }

  /* ---------- ask ---------- */
  const mask = s => String(s).replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email]').replace(/\+?\d[\d\s/-]{5,}\d/g, '[number]');
  const recent = new Map(); // simple per-person limit: 30 questions a minute
  app.post('/api/assistant/ask', auth('wiki.view'), (req, res) => {
    const u = req.user, lang = lang2(u);
    const question = str(req.body?.q, 300).trim();
    if (question.length < 3) return bad(res, 'Please type a question');
    const t = Date.now(), l = (recent.get(u.id) || []).filter(x => t - x < 60e3);
    if (l.length >= 30) return bad(res, 'Too many questions in a short time – please wait a minute', 429);
    l.push(t); recent.set(u.id, l);
    const modes = modesOf(u), mode = modes.includes(req.body?.mode) ? req.body.mode : 'employee';
    const asked = groupsOf(question);
    const hits = asked.length ? rank(u, asked) : [];
    const groups = hits.groups || [];
    const best = hits[0];
    // other words found nowhere (names, account numbers) are ignored – unless they are half the question or more
    const unknown = (hits.unknown || []).length;
    const ok = confident(best, groups.length) && (!unknown || groups.length > unknown);
    const oncall = (app.locals.oncallNow ? app.locals.oncallNow(req) : []).slice(0, 4);
    const themes = G.suggestThemes(question);
    const practiceThemes = themes.some(k => ['checkin_speed', 'billing', 'reservation', 'group_arrival'].includes(k));
    let answer = null, approval = [], sources = [];
    if (ok) {
      answer = { ...ref(best, lang), lang: best.lg, otherLang: best.lg !== lang, steps: best.s.steps.slice(0, 14), moreSteps: Math.max(0, best.s.steps.length - 14), notes: best.s.notes.slice(0, 4), goal: goalOf(best) };
      approval = approvalLines(best);
      // other places to read: different pages or lessons that also match well
      const seen = new Set([best.it.kind + best.it.id]);
      for (const x of hits.slice(1)) {
        if (sources.length >= 3) break;
        if (seen.has(x.it.kind + x.it.id) || !confident(x, groups.length)) continue;
        seen.add(x.it.kind + x.it.id); sources.push(ref(x, lang));
      }
    }
    const entry = { id: id('aq'), token: id(''), at: now(), hotelId: homeOf(req), department: u.department || '', lang, mode, q: mask(question), answered: !!ok,
      source: ok ? { kind: best.it.kind, id: best.it.id, title: pick(best.it.title, lang), section: best.s.heading } : null, helpful: null };
    const log = store();
    log.push(entry);
    const cut = new Date(Date.now() - 365 * DAY).toISOString();
    if (log.length > 20000 || (log[0] && log[0].at < cut)) db().assistantLog = log.filter(x => x.at >= cut).slice(-20000);
    save();
    res.json({ id: entry.id, token: entry.token, q: question, mode, modes, answered: !!ok, answer, approval, sources, oncall, fixed: ok ? (hits.fixed || []) : [],
      needsManager: !ok || approval.length > 0,
      trainer: mode === 'trainer' ? trainerExtras(u, groups, hits.weight || groups.map(() => 1), lang, practiceThemes) : null,
      manager: mode === 'manager' ? managerExtras(req, question, lang) : null });
  });
  app.get('/api/assistant/modes', auth('wiki.view'), (req, res) => res.json({ modes: modesOf(req.user), report: can(req.user, 'content.edit', 'dashboard.view') }));
  // was it helpful? one answer per question, only by whoever asked it (they hold the token)
  app.post('/api/assistant/:id/feedback', auth('wiki.view'), (req, res) => {
    const e = store().find(x => x.id === req.params.id);
    if (!e || !req.body?.token || e.token !== req.body.token) return bad(res, 'Not found', 404);
    if (e.helpful !== null) return res.json({ ok: true });
    e.helpful = !!req.body.helpful;
    e.comment = mask(str(req.body.comment, 300).trim());
    save(); res.json({ ok: true });
  });

  /* ---------- report for content editors and managers ---------- */
  const handled = () => { const d = db(); if (!Array.isArray(d.assistantHandled)) d.assistantHandled = []; return d.assistantHandled; };
  const keyOf = q => fold(q).replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(w => w.length >= 3 && !STOP.has(w)).sort().join(' ');
  app.get('/api/assistant/report', auth('content.edit', 'dashboard.view'), (req, res) => {
    const days = Math.max(7, Math.min(365, Number(req.query.days) || 30));
    const from = new Date(Date.now() - days * DAY).toISOString();
    const hs = req.hotel && req.hotel !== '*' ? [req.hotel] : userHotels(req.user);
    const list = store().filter(e => e.at >= from && (!e.hotelId || hs.includes(e.hotelId)));
    const done = new Map(handled().map(x => [x.key, x.at]));
    const groupBy = (l, f) => { const m = new Map(); for (const e of l) { const k = f(e); if (!k) continue; const g = m.get(k) || { key: k, count: 0, last: '', examples: [], departments: new Set() }; g.count++; if (e.at > g.last) g.last = e.at; if (g.examples.length < 3 && !g.examples.includes(e.q)) g.examples.push(e.q); if (e.department) g.departments.add(e.department); m.set(k, g); } return [...m.values()].map(g => ({ ...g, departments: [...g.departments] })).sort((a, b) => b.count - a.count || b.last.localeCompare(a.last)); };
    const unanswered = groupBy(list.filter(e => !e.answered), e => keyOf(e.q)).filter(g => !done.has(g.key) || done.get(g.key) < g.last);
    const unhelpful = groupBy(list.filter(e => e.helpful === false && e.source), e => `${e.source.kind}:${e.source.id}:${e.source.section}`)
      .map(g => { const e = list.find(x => x.source && `${x.source.kind}:${x.source.id}:${x.source.section}` === g.key); return { ...g, source: e.source, comments: list.filter(x => x.helpful === false && x.comment && x.source && `${x.source.kind}:${x.source.id}:${x.source.section}` === g.key).map(x => x.comment).slice(0, 3) }; })
      .filter(g => !done.has(g.key) || done.get(g.key) < g.last);
    const top = groupBy(list.filter(e => e.answered), e => e.source && `${e.source.kind}:${e.source.id}`).slice(0, 10)
      .map(g => { const e = list.find(x => x.source && `${x.source.kind}:${x.source.id}` === g.key); return { count: g.count, source: e.source }; });
    const rated = list.filter(e => e.helpful !== null);
    res.json({ days, total: list.length, answered: list.filter(e => e.answered).length, rated: rated.length, helpful: rated.filter(e => e.helpful).length,
      unanswered: unanswered.slice(0, 50), unhelpful: unhelpful.slice(0, 30), top, mayHandle: can(req.user, 'content.edit') });
  });
  app.post('/api/assistant/handled', auth('content.edit'), (req, res) => {
    const key = str(req.body?.key, 300).trim();
    if (!key) return bad(res, 'Not found', 404);
    const l = handled().filter(x => x.key !== key);
    l.push({ key, at: now(), by: req.user.name });
    db().assistantHandled = l.slice(-2000); save(); res.json({ ok: true });
  });
};
