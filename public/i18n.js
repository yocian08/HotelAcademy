/* Languages: German (de) and English (en).
   - Interface text is written in English in the code and translated here automatically.
   - Content (wiki, courses, checklists, tours…) is stored as { de: '…', en: '…' }; L() picks the right one. */
const LANG = () => (typeof S !== "undefined" && S && S.me && S.me.lang) || (typeof S !== "undefined" && S && S.settings && S.settings.defaultLang) || localStorage.getItem('hh-lang') || 'en';
const OTHER = () => (LANG() === 'de' ? 'en' : 'de');

/** Pick the current language from a content value (string or {de,en}). */
function L(v) {
  if (v && typeof v === 'object' && !Array.isArray(v)) return v[LANG()] ?? v[OTHER()] ?? '';
  return v ?? '';
}
/** Is the current-language version missing (so we're showing the other language)? */
const isFallback = v => !!(v && typeof v === 'object' && !Array.isArray(v) && !v[LANG()] && v[OTHER()]);
/** Return the value of the current language only (for editors), '' if not written yet. */
const Lonly = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[LANG()] ?? '') : (LANG() === ((typeof S !== "undefined" && S && S.settings && S.settings.defaultLang) || 'en') ? (v ?? '') : '');
/** Write a value into the current language, keeping the other language. */
function setL(old, val) {
  let o;
  if (old && typeof old === 'object' && !Array.isArray(old)) o = { ...old };
  else { o = {}; if (old) o[(typeof S !== "undefined" && S && S.settings && S.settings.defaultLang) || 'en'] = old; }
  if (String(val ?? '').trim()) o[LANG()] = val; else delete o[LANG()];
  return o;
}

/** Translate an interface string (English key). Supports {0}, {1} placeholders. */
function t(key, ...args) {
  let s = LANG() === 'de' && DE[key] !== undefined ? DE[key] : key;
  args.forEach((a, i) => { s = s.split('{' + i + '}').join(a); });
  return s;
}

/* ---- automatic translation of the rendered page ---- */
const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE', 'PRE']);
const missing = new Set();
function trText(raw) {
  const s = raw.trim();
  if (!s) return null;
  if (LANG() === 'en') return EN[s] !== undefined ? raw.replace(s, EN[s]) : null;
  if (DE[s] !== undefined) return raw.replace(s, DE[s]);
  const sep = s.match(/^([\/·]\s*)(.+)$/); // breadcrumb pieces like "/ Edit page"
  if (sep && DE[sep[2]] !== undefined) return raw.replace(s, sep[1] + DE[sep[2]]);
  for (const [re, fn] of DE_PATTERNS) { const m = s.match(re); if (m) return raw.replace(s, typeof fn === 'function' ? fn(...m.slice(1)) : fn); }
  if (/[a-z]{3}/i.test(s)) missing.add(s);
  return null;
}
const doneText = new WeakMap(), doneAttr = new WeakMap(); // remember our own output so it isn't translated twice
function translateNode(root) {
  if (!root) return;
  if (root.nodeType === 3) {
    const p = root.parentElement;
    if (!p || SKIP.has(p.tagName) || p.closest('.md,[data-notr]')) return;
    if (doneText.get(root) === root.nodeValue) return;
    const r = trText(root.nodeValue);
    if (r !== null && r !== root.nodeValue) { doneText.set(root, r); root.nodeValue = r; }
    return;
  }
  if (root.nodeType !== 1 || (root.tagName !== 'TEXTAREA' && SKIP.has(root.tagName)) || root.closest?.('.md,[data-notr]')) return;
  for (const a of ['placeholder', 'title', 'aria-label']) {
    const v = root.getAttribute?.(a);
    if (v) {
      const d = doneAttr.get(root) || {};
      if (d[a] === v) continue;
      const r = trText(v);
      if (r !== null && r !== v) { d[a] = r; doneAttr.set(root, d); root.setAttribute(a, r); }
    }
  }
  if (root.tagName === 'TEXTAREA') return; // only its placeholder, never what people typed
  for (const c of root.childNodes) translateNode(c);
}
const observer = new MutationObserver(muts => {
  for (const m of muts) {
    if (m.type === 'characterData') translateNode(m.target);
    else if (m.type === 'attributes') translateNode(m.target);
    else m.addedNodes.forEach(translateNode);
  }
});
document.addEventListener('DOMContentLoaded', () => {
  observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title'] });
});
window.__missingTranslations = () => [...missing].sort();

/* ---- German dictionary (English → German) ---- */
const DE = {};
const DE_PATTERNS = [];
// German list values (departments, shifts, categories) shown in English
const EN = {};
