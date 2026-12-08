/* Starter kit – help for complete beginners. This file: the word list (Hotel-ABC) and tap-to-explain in wiki pages and lessons. */

/* ---------------- word list data, loaded once per session ---------------- */
let GLOSS = null;
async function glossLoad(force) {
  if (!GLOSS || force) { try { GLOSS = await GET('/api/glossary'); } catch { GLOSS = { cats: [], terms: [] }; } }
  return GLOSS;
}
const glossCat = key => L((GLOSS?.cats || []).find(c => c.key === key)?.label) || '';
/** Words without the bit in brackets or after a dash: "Außer Betrieb (OOO)" → ["Außer Betrieb", "OOO"]. */
const glossForms = g => [...new Set([L(g.term), ...g.aliases].flatMap(s => String(s || '').split(/\s+[–-]\s+|\s*[()]\s*/)).map(s => s.trim()).filter(s => s.length >= 3))];
const glossKey = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
/** Words matching a search, best first: the word itself, then other names, then the explanation. */
function glossFind(q, terms) {
  const n = glossKey(q.trim());
  if (!n) return terms;
  const score = g => {
    const forms = [L(g.term), ...g.aliases].map(glossKey);
    if (forms.some(f => f === n)) return 4;
    if (forms.some(f => f.startsWith(n))) return 3;
    if (forms.some(f => f.includes(n))) return 2;
    return glossKey(L(g.meaning) + ' ' + L(g.example)).includes(n) ? 1 : 0;
  };
  return terms.map(g => [g, score(g)]).filter(x => x[1]).sort((a, b) => b[1] - a[1] || L(a[0].term).localeCompare(L(b[0].term))).map(x => x[0]);
}
const glossLetter = g => { const c = glossKey(L(g.term)).replace(/^[^a-z0-9]+/, '')[0] || '#'; return /[a-z]/.test(c) ? c.toUpperCase() : '#'; };

function glossCard(g, { edit = false, open = false } = {}) {
  const others = g.aliases.filter(a => glossKey(a) !== glossKey(L(g.term)));
  return `<article class="gl-card ${open ? 'is-open' : ''}" id="gl-${g.id}" data-id="${g.id}">
    <div class="gl-top"><div class="grow"><h3>${esc(L(g.term))}</h3>
      ${others.length ? `<div class="gl-alias">${others.map(a => `<span>${esc(a)}</span>`).join('')}</div>` : ''}</div>
      <button type="button" class="gl-star ${g.starred ? 'on' : ''}" data-star="${g.id}" title="${esc(g.starred ? t('Remove from my words') : t('Keep in my words'))}" aria-pressed="${g.starred}">${g.starred ? '★' : '☆'}</button></div>
    <p class="gl-mean">${esc(L(g.meaning))}</p>
    ${L(g.example) ? `<p class="gl-ex"><b>${t('Example')}</b>${esc(L(g.example))}</p>` : ''}
    <div class="gl-foot"><span class="pill">${esc(glossCat(g.category))}</span>
      <span class="grow"></span>
      <a class="gl-more" href="#/wiki?q=${encodeURIComponent(glossForms(g).sort((a, b) => a.length - b.length)[0] || L(g.term))}">${t('In the wiki')} →</a>
      ${edit ? `<button type="button" class="btn ghost sm" data-edit="${g.id}">${t('Edit')}</button>` : ''}</div>
  </article>`;
}

/* ---------------- the word list page ---------------- */
route('glossary', async page => {
  const data = await glossLoad(true);
  const mayEdit = can('content.edit', 'content.central');
  const want = new URLSearchParams(location.hash.split('?')[1] || '').get('w');
  let q = '', cat = '', mine = false;
  page.innerHTML = `<div class="page kb gl">
    <section class="kb-hero gl-hero">
      <div class="kb-hero-art">${obxCoverArt('')}</div>
      <div class="kb-hero-txt">
        <div class="row between kb-hero-top"><p class="obx-kicker">${t('Starter kit · {0} words', data.terms.length)}</p>
          ${mayEdit ? `<span class="row" style="gap:6px"><button class="btn sm" id="gl-starter">${t('Add starter words')}</button><button class="btn sm primary" id="gl-new">+ ${t('New word')}</button></span>` : ''}</div>
        <h1>${t('Hotel ABC')}</h1>
        <p>${t('Every word you will hear in your first weeks – explained simply, with an example. Tap ☆ to keep a word in "My words".')}</p>
        <label class="kb-search">${OBX_I.search}<input type="search" id="gl-q" placeholder="${esc(t('Search, e.g. OOO, folio, no-show …'))}" autocomplete="off"></label>
        <div class="kb-chips" id="gl-cats"></div>
      </div>
    </section>
    <div class="gl-az" id="gl-az"></div>
    <div id="gl-list"></div></div>`;
  const drawCats = () => {
    const n = data.terms.filter(g => g.starred).length;
    $('#gl-cats').innerHTML = [['', t('All')], ...data.cats.filter(c => data.terms.some(g => g.category === c.key)).map(c => [c.key, L(c.label)])]
      .map(([k, l]) => `<button type="button" data-c="${esc(k)}" class="${!mine && cat === k ? 'on' : ''}">${esc(l)}</button>`).join('')
      + `<button type="button" data-mine class="${mine ? 'on' : ''}">★ ${t('My words')} (${n})</button>`;
    $$('#gl-cats [data-c]').forEach(b => b.onclick = () => { cat = b.dataset.c; mine = false; draw(); });
    $('#gl-cats [data-mine]').onclick = () => { mine = !mine; cat = ''; draw(); };
  };
  const draw = () => {
    drawCats();
    let shown = glossFind(q, data.terms).filter(g => (!cat || g.category === cat) && (!mine || g.starred));
    const searching = !!q.trim();
    if (!searching) shown.sort((a, b) => L(a.term).localeCompare(L(b.term), LANG()));
    const letters = [...new Set(data.terms.map(glossLetter))].sort();
    const have = new Set(shown.map(glossLetter));
    $('#gl-az').innerHTML = searching ? '' : letters.map(l => `<a href="javascript:void 0" data-l="${l}" class="${have.has(l) ? '' : 'off'}">${l}</a>`).join('');
    $$('#gl-az [data-l]').forEach(a => a.onclick = () => $('#gl-L-' + a.dataset.l)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    if (!shown.length) {
      $('#gl-list').innerHTML = emptyState(mine ? t('No words kept yet') : t('No word matches'), mine ? t('Tap ☆ on a word to keep it here – handy for learning.') : t('Try a shorter word or search the wiki.'))
        + (q.trim() ? `<p class="center"><a class="btn" href="#/wiki?q=${encodeURIComponent(q.trim())}">${t('Search the wiki for "{0}"', esc(q.trim()))} →</a></p>` : '');
      return;
    }
    if (searching) { $('#gl-list').innerHTML = `<div class="gl-grid">${shown.map(g => glossCard(g, { edit: mayEdit })).join('')}</div>`; }
    else {
      const by = {}; shown.forEach(g => (by[glossLetter(g)] = by[glossLetter(g)] || []).push(g));
      $('#gl-list').innerHTML = Object.keys(by).sort().map(l => `<section class="gl-sec"><h2 class="gl-L" id="gl-L-${l}">${l}</h2><div class="gl-grid">${by[l].map(g => glossCard(g, { edit: mayEdit, open: g.id === want })).join('')}</div></section>`).join('');
    }
    wire();
  };
  const wire = () => {
    $$('#gl-list [data-star]').forEach(b => b.onclick = act(async () => {
      const g = data.terms.find(x => x.id === b.dataset.star);
      await POST(`/api/glossary/${g.id}/star`, { on: !g.starred });
      g.starred = !g.starred; toast(g.starred ? t('Kept in my words') : t('Removed from my words')); draw();
    }));
    $$('#gl-list [data-edit]').forEach(b => b.onclick = () => glossForm(data.terms.find(x => x.id === b.dataset.edit), data.cats, async () => { await glossLoad(true); router(); }));
  };
  let tm; $('#gl-q').oninput = e => { clearTimeout(tm); tm = setTimeout(() => { q = e.target.value; draw(); }, 150); };
  if (mayEdit) {
    $('#gl-new').onclick = () => glossForm(null, data.cats, async g => { await glossLoad(true); location.hash = '#/glossary?w=' + g.id; router(); });
    $('#gl-starter').onclick = act(async () => { const r = await POST('/api/glossary/starter'); toast(r.added ? t('{0} starter words added', r.added) : t('All starter words are already there')); if (r.added) { await glossLoad(true); router(); } });
  }
  draw();
  if (want) setTimeout(() => $('#gl-' + want)?.scrollIntoView({ block: 'center' }), 60);
});

function glossForm(g, cats, done) {
  const x = g || { term: '', meaning: '', example: '', aliases: [], category: 'front' };
  modal(g ? t('Edit word') : t('New word'), `<div class="stack">
    <div class="form-grid"><label class="f"><span>${t('Word')}</span><input type="text" id="gf-term" value="${esc(Lonly(x.term))}" placeholder="${esc(t('e.g. No-show'))}"></label>
      <label class="f"><span>${t('Topic')}</span><select id="gf-cat">${cats.map(c => `<option value="${esc(c.key)}" ${c.key === x.category ? 'selected' : ''}>${esc(L(c.label))}</option>`).join('')}</select></label></div>
    <label class="f"><span>${t('Other names and abbreviations')}</span><div id="gf-alias"></div><small class="muted">${t('e.g. the English word, an abbreviation like OOO – they are found by the search and explained in wiki pages too.')}</small></label>
    <label class="row" style="gap:8px"><input type="checkbox" id="gf-inline" ${x.inline !== false ? 'checked' : ''}><span>${t('Explain it in wiki pages and lessons (dotted underline)')}</span></label>
    <label class="f"><span>${t('What it means (simple words)')}</span><textarea id="gf-mean" rows="3">${esc(Lonly(x.meaning))}</textarea></label>
    <label class="f"><span>${t('Example from daily work')}</span><textarea id="gf-ex" rows="2">${esc(Lonly(x.example))}</textarea></label>
    ${isFallback(x.term) || isFallback(x.meaning) ? `<div class="help">${t('This word is not translated yet – showing the other language.')} ${esc(L(x.term))}: ${esc(L(x.meaning))}</div>` : ''}
  </div>`, { wide: true, actions: [
    ...(g ? [{ label: t('Delete'), danger: true, onClick: async () => { if (!(await confirmBox(t('Delete this word?'), t('“{0}” will be removed for everyone.', L(g.term))))) return false; await DEL('/api/glossary/' + g.id); toast(t('Deleted')); done(null); } }] : []),
    { label: 'Cancel' },
    { label: t('Save'), primary: true, onClick: async b => {
      const body = { term: setL(x.term, $('#gf-term', b).value.trim()), meaning: setL(x.meaning, $('#gf-mean', b).value.trim()), example: setL(x.example, $('#gf-ex', b).value.trim()), category: $('#gf-cat', b).value, aliases: tags.value, inline: $('#gf-inline', b).checked };
      const r = g ? await PUT('/api/glossary/' + g.id, body) : await POST('/api/glossary', body);
      toast(t('Saved')); done(r);
    } }] });
  const tags = tagEditor($('#gf-alias', modal.last), x.aliases || [], t('Type and press Enter'));
}

/* ---------------- tap-to-explain in wiki pages and lessons ---------------- */
let glossRx = null;
function glossMatcher(terms) {
  const map = new Map(), parts = [];
  for (const g of terms.filter(x => x.inline !== false)) for (const f of glossForms(g)) {
    const exact = f === f.toUpperCase() && /[A-ZÄÖÜ]/.test(f); // abbreviations must match exactly (OOO, VCC)
    const k = exact ? f : glossKey(f);
    if (map.has(k)) continue;
    map.set(k, g); parts.push(f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  }
  if (!parts.length) return null;
  parts.sort((a, b) => b.length - a.length);
  return { rx: new RegExp(`(?<![\\p{L}\\p{N}])(${parts.join('|')})(?![\\p{L}\\p{N}])`, 'giu'), find: s => map.get(s) || map.get(glossKey(s)) };
}
/** Underline the first mention of each word-list word in an article; tapping it shows the meaning. */
async function glossLink(root) {
  if (!root || !can('wiki.view', 'content.edit', 'content.central')) return;
  const data = await glossLoad();
  if (!data.terms.length) return;
  if (!glossRx || glossRx.n !== data.terms) { glossRx = glossMatcher(data.terms); if (glossRx) glossRx.n = data.terms; }
  if (!glossRx) return;
  const seen = new Set(), SKIP = /^(A|H1|H2|H3|H4|CODE|PRE|BUTTON|ABBR|SCRIPT|STYLE|TEXTAREA|SUMMARY)$/;
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => {
    for (let p = n.parentElement; p && p !== root; p = p.parentElement) if (SKIP.test(p.tagName) || p.dataset.widget) return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT;
  } });
  const nodes = []; while (walk.nextNode()) nodes.push(walk.currentNode);
  for (const node of nodes) {
    const text = node.nodeValue; glossRx.rx.lastIndex = 0;
    let m, last = 0, frag = null;
    while ((m = glossRx.rx.exec(text))) {
      const g = glossRx.find(m[1]);
      const exactOk = !g ? false : glossForms(g).some(f => f === m[1] || (f !== f.toUpperCase() && glossKey(f) === glossKey(m[1])));
      if (!g || seen.has(g.id) || !exactOk || seen.size >= 8) continue;
      seen.add(g.id);
      frag = frag || document.createDocumentFragment();
      frag.append(text.slice(last, m.index));
      const a = document.createElement('button'); a.type = 'button'; a.className = 'gl-term'; a.dataset.g = g.id; a.textContent = m[1];
      frag.append(a); last = m.index + m[1].length;
    }
    if (frag) { frag.append(text.slice(last)); node.replaceWith(frag); }
  }
  root.addEventListener('click', e => { const b = e.target.closest('.gl-term'); if (b) { e.preventDefault(); glossPop(b); } });
}
function glossPop(el) {
  $('.gl-pop')?.remove();
  const g = GLOSS.terms.find(x => x.id === el.dataset.g); if (!g) return;
  const pop = document.createElement('div'); pop.className = 'gl-pop'; pop.setAttribute('role', 'dialog');
  pop.innerHTML = `<div class="row between"><b>${esc(L(g.term))}</b><button type="button" class="btn ghost sm" data-x aria-label="${esc(t('Close'))}">✕</button></div>
    <p>${esc(L(g.meaning))}</p>${L(g.example) ? `<p class="gl-ex"><b>${t('Example')}</b>${esc(L(g.example))}</p>` : ''}
    <a href="#/glossary?w=${g.id}">${t('Open in the Hotel ABC')} →</a>`;
  document.body.append(pop);
  const r = el.getBoundingClientRect(), w = Math.min(340, innerWidth - 24);
  pop.style.width = w + 'px';
  pop.style.left = Math.max(12, Math.min(r.left + scrollX, scrollX + innerWidth - w - 12)) + 'px';
  const below = r.bottom + 8 + pop.offsetHeight < innerHeight;
  pop.style.top = (below ? r.bottom + scrollY + 8 : r.top + scrollY - pop.offsetHeight - 8) + 'px';
  const close = e => { if (!e || (!pop.contains(e.target) && e.target !== el)) { pop.remove(); document.removeEventListener('mousedown', close); removeEventListener('hashchange', bye); } };
  const bye = () => close();
  $('[data-x]', pop).onclick = () => close();
  setTimeout(() => { document.addEventListener('mousedown', close); addEventListener('hashchange', bye); });
}
/** Word-list hits shown above wiki search results. */
function glossSearchHtml(q) {
  if (!GLOSS || q.trim().length < 2) return '';
  const hits = glossFind(q, GLOSS.terms).filter(g => [L(g.term), ...g.aliases].some(f => glossKey(f).includes(glossKey(q.trim())))).slice(0, 2);
  return hits.length ? `<div class="gl-hits"><span class="obx-kicker">${t('Hotel ABC')}</span>${hits.map(g => `<a class="gl-hit" href="#/glossary?w=${g.id}"><b>${esc(L(g.term))}</b><span>${esc(L(g.meaning))}</span></a>`).join('')}</div>` : '';
}
