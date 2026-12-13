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
      <div class="kb-hero-art">${obxCoverArt('', 'glossar')}</div>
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
    $('#gl-list').classList.toggle('gl-compact', !searching && !mine);
    if (searching) { $('#gl-list').innerHTML = `<div class="gl-grid">${shown.map(g => glossCard(g, { edit: mayEdit })).join('')}</div>`; }
    else {
      const by = {}; shown.forEach(g => (by[glossLetter(g)] = by[glossLetter(g)] || []).push(g));
      $('#gl-list').innerHTML = Object.keys(by).sort().map(l => `<section class="gl-sec"><h2 class="gl-L" id="gl-L-${l}">${l}</h2><div class="gl-grid">${by[l].map(g => glossCard(g, { edit: mayEdit, open: g.id === want })).join('')}</div></section>`).join('');
    }
    wire();
  };
  const wire = () => {
    // compact list on phones: tap a word to see its example and wiki link
    $$('#gl-list.gl-compact .gl-card').forEach(c => c.onclick = e => { if (!e.target.closest('button, a')) c.classList.toggle('is-open'); });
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
    $('#gl-starter').onclick = act(async () => { const r = await POST('/api/glossary/starter'); toast(r.added || r.updated ? t('{0} starter words added, {1} updated', r.added, r.updated || 0) : t('All starter words are already there')); if (r.added || r.updated) { await glossLoad(true); router(); } });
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

/* ================= "What do I say?" – phrase cards ================= */
const PH_ICON = { welcome: 'first-day', phone: 'phone', problem: 'info', money: 'checklists', goodbye: 'handover' };
const canSpeak = () => 'speechSynthesis' in window && typeof SpeechSynthesisUtterance === 'function';
/** Read a sentence aloud with the browser's own voice (placeholders in [brackets] are skipped). */
function phSpeak(text, lang) {
  if (!canSpeak()) return;
  const u = new SpeechSynthesisUtterance(String(text).replace(/\([^)]*\)/g, '').replace(/\[[^\]]*\]/g, ' … '));
  u.lang = lang === 'de' ? 'de-AT' : 'en-GB'; u.rate = 0.95;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
const phLine = (l, i) => `<div class="ph-line">
  ${['de', 'en'].map(lg => l[lg] ? `<div class="ph-say" lang="${lg}"><span class="ph-lang">${lg === 'de' ? 'DE' : 'EN'}</span><span class="grow">${esc(l[lg])}</span>${canSpeak() ? `<button type="button" class="ph-spk" data-say="${i}" data-lang="${lg}" title="${esc(t('Listen'))}" aria-label="${esc(t('Listen'))}">🔊</button>` : ''}</div>` : '').join('')}</div>`;
function phBody(p) {
  return `<div class="ph-body">
    <h4 class="ph-h ok">${t('Say it like this')}</h4>${p.say.map(phLine).join('')}
    ${p.avoid.length ? `<h4 class="ph-h no">${t('Better not')}</h4><ul class="ph-avoid">${p.avoid.map(l => `<li>${esc(L(l))}</li>`).join('')}</ul>` : ''}
    ${L(p.tip) ? `<p class="ph-tip">💡 ${esc(L(p.tip))}</p>` : ''}</div>`;
}
const phWireSpeak = (root, cards) => $$('[data-say]', root).forEach(b => b.onclick = e => {
  e.stopPropagation();
  const card = cards.find(c => c.id === b.closest('[data-id]').dataset.id);
  phSpeak(card.say[+b.dataset.say][b.dataset.lang], b.dataset.lang);
});

route('phrases', async (page, sub) => {
  const data = await GET('/api/phrases');
  if (sub === 'practice') return phPractice(page, data);
  const mayEdit = can('content.edit', 'content.central');
  let q = '', cat = '';
  const done = () => data.cards.filter(c => c.practised).length;
  page.innerHTML = `<div class="page kb ph">
    <section class="kb-hero">
      <div class="kb-hero-art">${obxCoverArt('', 'phrase')}</div>
      <div class="kb-hero-txt">
        <div class="row between kb-hero-top"><p class="obx-kicker">${t('Starter kit · {0} situations', data.cards.length)}</p>
          ${mayEdit ? `<span class="row" style="gap:6px"><button class="btn sm" id="ph-starter">${t('Add starter cards')}</button><button class="btn sm primary" id="ph-new">+ ${t('New situation')}</button></span>` : ''}</div>
        <h1>${t('What do I say?')}</h1>
        <p>${t('The right words for the moments that feel difficult at first – in German and English. Tap 🔊 to hear a sentence.')}</p>
        <div class="ph-cta"><a class="btn primary lg" href="#/phrases/practice">${t('Practise now')} →</a>
          <div class="lx-prog ph-prog"><div class="obx-bar"><i style="width:${pct(done(), data.cards.length)}%"></i></div><span id="ph-n">${t('{0} of {1} practised', done(), data.cards.length)}</span></div></div>
        <label class="kb-search">${OBX_I.search}<input type="search" id="ph-q" placeholder="${esc(t('Search, e.g. complaint, phone, card …'))}" autocomplete="off"></label>
        <div class="kb-chips" id="ph-cats"></div>
      </div>
    </section>
    <div id="ph-list"></div></div>`;
  const draw = () => {
    $('#ph-cats').innerHTML = [['', t('All')], ...data.cats.map(c => [c.key, L(c.label)])].map(([k, l]) => `<button type="button" data-c="${k}" class="${cat === k ? 'on' : ''}">${esc(l)}</button>`).join('');
    $$('#ph-cats [data-c]').forEach(b => b.onclick = () => { cat = b.dataset.c; draw(); });
    const n = glossKey(q.trim());
    const hit = c => !n || glossKey([L(c.title), L(c.when), L(c.tip), ...c.say.flatMap(l => [l.de, l.en])].join(' ')).includes(n);
    const groups = data.cats.filter(c => !cat || c.key === cat).map(c => [c, data.cards.filter(x => x.category === c.key && hit(x))]).filter(g => g[1].length);
    $('#ph-list').innerHTML = groups.length ? groups.map(([c, cards]) => `<section class="ph-sec"><h2 class="obx-h">${esc(L(c.label))}</h2>
      ${cards.map(p => `<details class="ph-card" data-id="${p.id}" ${n ? 'open' : ''}>
        <summary><span class="kb-ico">${navIcon(PH_ICON[p.category] || 'phrases')}</span>
          <span class="grow"><b>${esc(L(p.title))}</b><span class="muted small">${esc(L(p.when))}</span></span>
          ${p.practised ? `<span class="pill ok">✓ ${t('Practised')}</span>` : ''}<span class="chev" aria-hidden="true"></span></summary>
        ${phBody(p)}
        <div class="ph-foot"><button type="button" class="btn sm ${p.practised ? '' : 'primary'}" data-done="${p.id}">${p.practised ? '✓ ' + t('I can say this') : t('I can say this')}</button>
          <span class="grow"></span>${mayEdit ? `<button type="button" class="btn ghost sm" data-edit="${p.id}">${t('Edit')}</button>` : ''}</div>
      </details>`).join('')}</section>`).join('')
      : emptyState(t('No situation matches'), t('Try another word – or ask the assistant.'));
    phWireSpeak($('#ph-list'), data.cards);
    $$('#ph-list [data-done]').forEach(b => b.onclick = act(async () => {
      const p = data.cards.find(x => x.id === b.dataset.done);
      await POST(`/api/phrases/${p.id}/practised`, { on: !p.practised });
      p.practised = !p.practised;
      const open = $$('#ph-list details[open]').map(d => d.dataset.id);
      draw(); open.forEach(id => { const d = $(`#ph-list details[data-id="${id}"]`); if (d) d.open = true; });
      $('#ph-n').textContent = t('{0} of {1} practised', done(), data.cards.length);
      $('.ph-prog i').style.width = pct(done(), data.cards.length) + '%';
      if (p.practised && done() === data.cards.length) { obConfetti(); toast(t('All situations practised – great!')); }
    }));
    $$('#ph-list [data-edit]').forEach(b => b.onclick = () => phForm(data.cards.find(x => x.id === b.dataset.edit), data.cats, () => router()));
  };
  let tm; $('#ph-q').oninput = e => { clearTimeout(tm); tm = setTimeout(() => { q = e.target.value; draw(); }, 150); };
  if (mayEdit) {
    $('#ph-new').onclick = () => phForm(null, data.cats, () => router());
    $('#ph-starter').onclick = act(async () => { const r = await POST('/api/phrases/starter'); toast(r.added ? t('{0} starter cards added', r.added) : t('All starter cards are already there')); if (r.added) router(); });
  }
  draw();
});

/** Practice: see the situation, think (or say it out loud), then show the wording. */
function phPractice(page, data) {
  const shuffle = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const deck = [...shuffle(data.cards.filter(c => !c.practised)), ...shuffle(data.cards.filter(c => c.practised))].slice(0, 8);
  let i = 0, known = 0;
  const show = () => {
    if (i >= deck.length) {
      if (known) obConfetti();
      page.innerHTML = `<div class="page ph-pr"><div class="ph-pr-card ph-pr-end"><span class="lx-end-ico">${OB_TICK}</span>
        <h1>${t('Well done!')}</h1><p>${t('You went through {0} situations – {1} you can already say.', deck.length, known)}</p>
        <div class="row" style="justify-content:center"><a class="btn" href="#/phrases">${t('All situations')}</a><button class="btn primary" id="ph-again">${t('Practise again')}</button></div></div></div>`;
      $('#ph-again').onclick = () => router();
      return;
    }
    const p = deck[i];
    page.innerHTML = `<div class="page ph-pr">
      <div class="row between ph-pr-top"><a class="muted small" href="#/phrases">← ${t('What do I say?')}</a><span class="muted small">${i + 1} / ${deck.length}</span></div>
      <div class="obx-bar ph-pr-bar"><i style="width:${pct(i, deck.length)}%"></i></div>
      <div class="ph-pr-card" data-id="${p.id}">
        <span class="obx-kicker">${esc(L(data.cats.find(c => c.key === p.category)?.label))}</span>
        <h1>${esc(L(p.title))}</h1><p class="muted">${esc(L(p.when))}</p>
        <div id="ph-hide" class="ph-think"><p>${t('What would you say? Think for a moment – or say it out loud.')}</p><button class="btn primary lg" id="ph-show">${t('Show the wording')}</button></div>
        <div id="ph-ans" hidden>${phBody(p)}
          <div class="ph-pr-act"><button class="btn lg" id="ph-later">↻ ${t('Practise again later')}</button><button class="btn primary lg" id="ph-know">${OB_TICK}<span>${t('I can say this')}</span></button></div></div>
      </div></div>`;
    $('#ph-show').onclick = () => { $('#ph-hide').hidden = true; $('#ph-ans').hidden = false; };
    phWireSpeak(page, deck);
    $('#ph-later').onclick = () => { i++; show(); };
    $('#ph-know').onclick = act(async () => { if (!p.practised) await POST(`/api/phrases/${p.id}/practised`, { on: true }); p.practised = true; known++; i++; show(); });
  };
  show();
}

function phForm(p, cats, done) {
  const x = p || { title: '', when: '', tip: '', category: cats[0].key, say: [{ de: '', en: '' }], avoid: [] };
  const rows = (arr, kind) => arr.map((l, i) => `<div class="ph-ed-row" data-k="${kind}"><textarea rows="2" data-l="de" placeholder="Deutsch">${esc(l.de || '')}</textarea><textarea rows="2" data-l="en" placeholder="English">${esc(l.en || '')}</textarea><button type="button" class="btn ghost sm" data-rm title="${esc(t('Remove'))}">✕</button></div>`).join('');
  modal(p ? t('Edit situation') : t('New situation'), `<div class="stack">
    <div class="form-grid"><label class="f"><span>${t('Situation')}</span><input type="text" id="pf-title" value="${esc(Lonly(x.title))}" placeholder="${esc(t('e.g. A guest asks for a late check-out'))}"></label>
      <label class="f"><span>${t('Topic')}</span><select id="pf-cat">${cats.map(c => `<option value="${c.key}" ${c.key === x.category ? 'selected' : ''}>${esc(L(c.label))}</option>`).join('')}</select></label></div>
    <label class="f"><span>${t('When does it happen?')}</span><input type="text" id="pf-when" value="${esc(Lonly(x.when))}"></label>
    <div class="f"><span>${t('Say it like this (German and English)')}</span><div id="pf-say">${rows(x.say, 'say')}</div><button type="button" class="btn sm" data-add="say">+ ${t('Sentence')}</button></div>
    <div class="f"><span>${t('Better not')}</span><div id="pf-avoid">${rows(x.avoid, 'avoid')}</div><button type="button" class="btn sm" data-add="avoid">+ ${t('Sentence')}</button></div>
    <label class="f"><span>${t('Tip')}</span><textarea id="pf-tip" rows="2">${esc(Lonly(x.tip))}</textarea></label>
  </div>`, { wide: true, actions: [
    ...(p ? [{ label: t('Delete'), danger: true, onClick: async () => { if (!(await confirmBox(t('Delete this situation?'), t('“{0}” will be removed for everyone.', L(p.title))))) return false; await DEL('/api/phrases/' + p.id); toast(t('Deleted')); done(); } }] : []),
    { label: 'Cancel' },
    { label: t('Save'), primary: true, onClick: async b => {
      const read = k => $$(`#pf-${k} .ph-ed-row`, b).map(r => ({ de: $('[data-l=de]', r).value.trim(), en: $('[data-l=en]', r).value.trim() }));
      const body = { title: setL(x.title, $('#pf-title', b).value.trim()), when: setL(x.when, $('#pf-when', b).value.trim()), tip: setL(x.tip, $('#pf-tip', b).value.trim()), category: $('#pf-cat', b).value, say: read('say'), avoid: read('avoid') };
      p ? await PUT('/api/phrases/' + p.id, body) : await POST('/api/phrases', body);
      toast(t('Saved')); done();
    } }] });
  const b = modal.last;
  const wireRm = () => $$('[data-rm]', b).forEach(x => x.onclick = () => x.closest('.ph-ed-row').remove());
  $$('[data-add]', b).forEach(btn => btn.onclick = () => { $('#pf-' + btn.dataset.add, b).insertAdjacentHTML('beforeend', rows([{ de: '', en: '' }], btn.dataset.add)); wireRm(); });
  wireRm();
}

/* ================= Situation training (choose-your-path stories) ================= */
const SC_Q = { 2: ['ok', 'Very good'], 1: ['mid', 'Okay'], 0: ['no', 'Better not'] };
const scStars = s => s == null ? '' : `<span class="sc-stars" title="${s} %">${[1, 2, 3].map(i => `<i class="${(s >= 85 ? 3 : s >= 60 ? 2 : 1) >= i ? 'on' : ''}">★</i>`).join('')}</span>`;
const scLevel = l => `<span class="sc-lvl" title="${esc(t(['', 'Easy', 'Medium', 'Hard'][l] || 'Easy'))}">${[1, 2, 3].map(i => `<i class="${i <= l ? 'on' : ''}"></i>`).join('')}<span>${t(['', 'Easy', 'Medium', 'Hard'][l] || 'Easy')}</span></span>`;

route('scenarios', async (page, sid, sub) => {
  if (sid === 'new' || sub === 'edit') return scEdit(page, sid === 'new' ? null : sid);
  if (sid && sub === 'results') return scResults(page, sid);
  if (sid) return scPlay(page, sid);
  const data = await GET('/api/scenarios');
  const mayEdit = can('content.edit', 'content.central'), trainer = can('people.view');
  const done = data.list.filter(s => s.best != null).length;
  page.innerHTML = `<div class="page kb sc">
    <section class="kb-hero">
      <div class="kb-hero-art">${obxCoverArt('', 'situation')}</div>
      <div class="kb-hero-txt">
        <div class="row between kb-hero-top"><p class="obx-kicker">${t('Starter kit · {0} stories', data.list.length)}</p>
          ${mayEdit ? `<span class="row" style="gap:6px"><button class="btn sm" id="sc-starter">${t('Add starter stories')}</button><a class="btn sm primary" href="#/scenarios/new">+ ${t('New story')}</a></span>` : ''}</div>
        <h1>${t('Situation training')}</h1>
        <p>${t('Real moments from the front desk. You decide what to do – and see right away what works and why. No risk, try as often as you like.')}</p>
        <div class="lx-prog sc-prog"><div class="obx-bar"><i style="width:${pct(done, data.list.length)}%"></i></div><span>${t('{0} of {1} stories done', done, data.list.length)}</span></div>
      </div>
    </section>
    ${data.list.length ? `<div class="sc-grid">${data.list.map((s, i) => `
      <a class="sc-card" href="#/scenarios/${s.id}">
        <div class="sc-art obx-art">${obxArt(s.id, KB_TYPES[(i + 1) % 4], L(s.title), { hint: 'guest situation' })}${s.best != null ? `<span class="sc-best">${scStars(s.best)}<b>${s.best} %</b></span>` : ''}</div>
        <div class="sc-b"><span class="obx-kicker">${esc(L(data.cats.find(c => c.key === s.category)?.label))}</span><h3>${esc(L(s.title))}</h3><p>${esc(mdPlain(L(s.intro), 120))}</p>
          <div class="sc-meta">${scLevel(s.level)}<span>${OBX_I.clock}${t('~{0} min', s.mins)}</span>${s.team ? `<span class="sc-team" data-res="${s.id}">${t('Team: {0} people · avg {1}', s.team.people, s.team.avg == null ? '–' : s.team.avg + ' %')}</span>` : ''}</div></div>
        <span class="sc-go">${s.best != null ? t('Try again') : t('Start')} →</span></a>`).join('')}</div>` : emptyState(t('No stories yet'), mayEdit ? t('Add the starter stories or write your own.') : '')}
  </div>`;
  if (trainer) $$('[data-res]', page).forEach(x => x.onclick = e => { e.preventDefault(); location.hash = '#/scenarios/' + x.dataset.res + '/results'; });
  if (mayEdit) $('#sc-starter').onclick = act(async () => { const r = await POST('/api/scenarios/starter'); toast(r.added ? t('{0} starter stories added', r.added) : t('All starter stories are already there')); if (r.added) router(); });
});

async function scPlay(page, sid) {
  const sc = await GET('/api/scenarios/' + sid);
  const path = [], log = [];
  let node = sc.start;
  const head = () => `<div class="row between sc-top"><a class="muted small" href="#/scenarios">← ${t('Situation training')}</a>
    <span class="row" style="gap:8px">${sc.mayEdit ? `<a class="btn ghost sm" href="#/scenarios/${sc.id}/edit">${t('Edit')}</a>` : ''}${sc.team ? `<a class="btn ghost sm" href="#/scenarios/${sc.id}/results">${t('Team results')}</a>` : ''}</span></div>`;
  const intro = () => {
    page.innerHTML = `<div class="page sc-play">${head()}
      <div class="sc-stage"><div class="sc-stage-art obx-art">${obxArt(sc.id, 'course', L(sc.title), { hint: 'guest situation' })}</div>
        <div class="sc-stage-b"><span class="obx-kicker">${scLevel(sc.level)} · ${t('~{0} min', sc.mins)}</span><h1>${esc(L(sc.title))}</h1>
          <div class="sc-scene"><b>${t('The situation')}</b><p>${esc(L(sc.intro))}</p></div>
          ${sc.best != null ? `<p class="muted small">${t('Your best so far: {0} %', sc.best)} ${scStars(sc.best)}</p>` : ''}
          <button class="btn primary lg" id="sc-go">${t("Let's go")} →</button></div></div></div>`;
    $('#sc-go').onclick = step;
  };
  const step = () => {
    const n = sc.nodes[node];
    page.innerHTML = `<div class="page sc-play">${head()}
      <div class="obx-bar sc-bar"><i style="width:${Math.min(95, path.length * 30 + 5)}%"></i></div>
      <div class="sc-step">
        <p class="obx-kicker">${t('Step {0}', path.length + 1)}</p>
        <div class="sc-bubble">${esc(L(n.text))}</div>
        <p class="sc-ask">${t('What do you do?')}</p>
        <div class="sc-choices">${n.choices.map((c, i) => `<button type="button" class="sc-ch" data-i="${i}"><span class="sc-ch-n">${'ABCDE'[i]}</span><span class="grow">${esc(L(c.text))}</span></button>`).join('')}</div>
        <div id="sc-fb"></div></div></div>`;
    $$('.sc-ch', page).forEach(b => b.onclick = () => {
      const i = +b.dataset.i, c = n.choices[i], [cls, label] = SC_Q[c.q];
      path.push(i); log.push({ n, c, i });
      $$('.sc-ch', page).forEach(x => { x.disabled = true; x.classList.add(+x.dataset.i === i ? 'picked' : 'dim'); });
      b.classList.add(cls);
      $('#sc-fb').innerHTML = `<div class="sc-fb ${cls}"><b>${cls === 'ok' ? '✓' : cls === 'mid' ? '~' : '✕'} ${t(label)}</b><p>${esc(L(c.feedback))}</p>
        <button class="btn primary" id="sc-next">${c.next ? t('Continue') : t('See my result')} →</button></div>`;
      $('#sc-fb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      $('#sc-next').onclick = act(async () => { if (c.next) { node = c.next; step(); } else await finish(); });
      $('#sc-next').focus({ preventScroll: true });
    });
  };
  const finish = async () => {
    const r = await POST(`/api/scenarios/${sc.id}/run`, { path });
    if (r.stars === 3) obConfetti();
    page.innerHTML = `<div class="page sc-play">${head()}
      <div class="sc-result"><div class="sc-score ${r.stars === 3 ? 'top' : ''}"><span>${r.score} %</span>${scStars(r.score)}</div>
        <h1>${r.stars === 3 ? t('Excellent – that is top service!') : r.stars === 2 ? t('Good job – a few things to polish.') : t('Good that you practised – try it once more.')}</h1>
        ${r.best > r.score ? `<p class="muted">${t('Your best so far: {0} %', r.best)}</p>` : ''}
        <div class="row sc-res-act"><button class="btn" id="sc-again">↻ ${t('Try again')}</button>${sc.sop ? `<a class="btn" href="#/wiki?q=${encodeURIComponent(sc.sop)}">${t('Read the SOP')} →</a>` : ''}<a class="btn primary" href="#/scenarios">${t('Next story')} →</a></div></div>
      <h2 class="obx-h">${t('Your decisions')}</h2>
      <div class="sc-recap">${log.map((x, k) => { const [cls, label] = SC_Q[x.c.q]; const best = x.n.choices.find(c => c.q === 2);
        return `<div class="sc-rc ${cls}"><span class="sc-rc-n">${k + 1}</span><div class="grow"><p class="muted small">${esc(L(x.n.text))}</p>
          <p><b>${t('You:')}</b> ${esc(L(x.c.text))}</p><p class="sc-rc-fb"><b>${t(label)}:</b> ${esc(L(x.c.feedback))}</p>
          ${x.c.q < 2 && best ? `<p class="sc-rc-best"><b>${t('Better:')}</b> ${esc(L(best.text))}</p>` : ''}</div></div>`; }).join('')}</div></div>`;
    $('#sc-again').onclick = () => router();
  };
  intro();
}

async function scResults(page, sid) {
  const [sc, r] = await Promise.all([GET('/api/scenarios/' + sid), GET(`/api/scenarios/${sid}/results`)]);
  const steps = Object.entries(sc.nodes);
  page.innerHTML = `<div class="page sc-play">
    <a class="muted small" href="#/scenarios/${sid}">← ${esc(L(sc.title))}</a>
    <div class="page-head"><div><h1>${t('Team results')}</h1><p>${t('Best try per person – lowest first, so you see who could use some coaching.')}</p></div></div>
    ${r.rows.length ? `<div class="list card">${r.rows.map(x => `<div class="li"><div class="grow"><b>${esc(x.name)}</b><span class="muted small"> ${esc(x.department)} · ${t('{0} tries', x.tries)} · ${fmtDate(x.last.slice(0, 10))}</span></div>${scStars(x.best)}<b class="sc-pct">${x.best} %</b></div>`).join('')}</div>` : emptyState(t('Nobody has tried this story yet'), '')}
    ${r.rows.length ? `<h2 class="obx-h">${t('What people choose')}</h2>${steps.filter(([k]) => r.picks[k]).map(([k, n]) => { const tot = Object.values(r.picks[k]).reduce((a, b) => a + b, 0);
      return `<div class="card sc-pick"><p><b>${esc(L(n.text))}</b></p>${n.choices.map((c, i) => { const v = r.picks[k][i] || 0, [cls] = SC_Q[c.q];
        return `<div class="sc-pick-r"><span class="sc-dot ${cls}"></span><span class="grow">${esc(L(c.text))}</span><span class="sc-pick-bar"><i class="${cls}" style="width:${pct(v, tot)}%"></i></span><b>${pct(v, tot)} %</b></div>`; }).join('')}</div>`; }).join('')}` : ''}
  </div>`;
}

/** Story editor: steps with choices; each choice is rated and leads to another step or ends the story. */
async function scEdit(page, sid) {
  const [cats, sc] = await Promise.all([GET('/api/scenarios').then(d => d.cats), sid ? GET('/api/scenarios/' + sid) : null]);
  const x = sc ? JSON.parse(JSON.stringify(sc)) : { title: '', intro: '', sop: '', category: cats[0].key, level: 1, mins: 3, start: 'a',
    nodes: { a: { text: '', choices: [{ text: '', q: 2, feedback: '', next: '' }, { text: '', q: 0, feedback: '', next: '' }] } } };
  const keys = () => Object.keys(x.nodes);
  const stepName = k => t('Step {0}', keys().indexOf(k) + 1);
  const read = () => {
    x.title = setL(x.title, $('#se-title').value.trim()); x.intro = setL(x.intro, $('#se-intro').value.trim()); x.sop = $('#se-sop').value.trim();
    x.category = $('#se-cat').value; x.level = +$('#se-lvl').value; x.mins = +$('#se-min').value || 3;
    for (const k of keys()) {
      const box = $(`[data-node="${k}"]`); if (!box) continue;
      const n = x.nodes[k]; n.text = setL(n.text, $('[data-f=text]', box).value.trim());
      $$('.se-ch', box).forEach((row, i) => { const c = n.choices[i];
        c.text = setL(c.text, $('[data-f=ctext]', row).value.trim()); c.feedback = setL(c.feedback, $('[data-f=fb]', row).value.trim());
        c.q = +$('[data-f=q]', row).value; c.next = $('[data-f=next]', row).value; });
    }
  };
  const draw = () => {
    page.innerHTML = `<div class="page sc-edit"><a class="muted small" href="#/scenarios${sid ? '/' + sid : ''}">← ${t('Back')}</a>
      <div class="page-head"><div><h1>${sc ? t('Edit story') : t('New story')}</h1><p>${t('Write a real moment from the desk. Every step has 2–5 choices; mark at least one as best. A choice leads to another step or ends the story.')}</p></div></div>
      <div class="card stack">
        <div class="form-grid"><label class="f"><span>${t('Title')}</span><input type="text" id="se-title" value="${esc(Lonly(x.title))}"></label>
          <label class="f"><span>${t('Topic')}</span><select id="se-cat">${cats.map(c => `<option value="${c.key}" ${c.key === x.category ? 'selected' : ''}>${esc(L(c.label))}</option>`).join('')}</select></label></div>
        <label class="f"><span>${t('The situation (what happens at the start)')}</span><textarea id="se-intro" rows="3">${esc(Lonly(x.intro))}</textarea></label>
        <div class="form-grid"><label class="f"><span>${t('Level')}</span><select id="se-lvl">${[1, 2, 3].map(l => `<option value="${l}" ${l === x.level ? 'selected' : ''}>${t(['', 'Easy', 'Medium', 'Hard'][l])}</option>`).join('')}</select></label>
          <label class="f"><span>${t('Minutes')}</span><input type="number" id="se-min" min="1" max="30" value="${x.mins}"></label>
          <label class="f"><span>${t('Matching wiki page (search word)')}</span><input type="text" id="se-sop" value="${esc(x.sop)}" placeholder="${esc(t('e.g. complaint'))}"></label></div>
      </div>
      ${keys().map(k => { const n = x.nodes[k]; return `<div class="card stack se-node" data-node="${k}">
        <div class="row between"><h3>${stepName(k)}${k === x.start ? ` <span class="pill accent">${t('Start')}</span>` : ''}</h3>${k !== x.start ? `<button class="btn ghost sm danger" data-rmnode="${k}">${t('Remove step')}</button>` : ''}</div>
        <label class="f"><span>${t('What happens / what the guest says')}</span><textarea data-f="text" rows="2">${esc(Lonly(n.text))}</textarea></label>
        ${n.choices.map((c, i) => `<div class="se-ch">
          <div class="se-ch-h"><b>${'ABCDE'[i]}</b><select data-f="q"><option value="2" ${c.q === 2 ? 'selected' : ''}>✓ ${t('Very good')}</option><option value="1" ${c.q === 1 ? 'selected' : ''}>~ ${t('Okay')}</option><option value="0" ${c.q === 0 ? 'selected' : ''}>✕ ${t('Better not')}</option></select>
            <select data-f="next"><option value="">🏁 ${t('End of story')}</option>${keys().filter(o => o !== k).map(o => `<option value="${o}" ${c.next === o ? 'selected' : ''}>→ ${stepName(o)}</option>`).join('')}</select>
            ${n.choices.length > 2 ? `<button class="btn ghost sm" data-rmch="${k}:${i}" title="${esc(t('Remove'))}">✕</button>` : ''}</div>
          <input type="text" data-f="ctext" value="${esc(Lonly(c.text))}" placeholder="${esc(t('What you do or say'))}">
          <textarea data-f="fb" rows="2" placeholder="${esc(t('Feedback: why this is good or not'))}">${esc(Lonly(c.feedback))}</textarea></div>`).join('')}
        ${n.choices.length < 5 ? `<button class="btn sm" data-addch="${k}">+ ${t('Choice')}</button>` : ''}</div>`; }).join('')}
      ${keys().length < 20 ? `<button class="btn" id="se-addnode">+ ${t('Step')}</button>` : ''}
      <div class="sticky-save row">${sc ? `<button class="btn danger" id="se-del">${t('Delete')}</button>` : ''}<span class="grow"></span><button class="btn primary" id="se-save">${t('Save')}</button></div></div>`;
    $$('[data-addch]', page).forEach(b => b.onclick = () => { read(); x.nodes[b.dataset.addch].choices.push({ text: '', q: 0, feedback: '', next: '' }); draw(); });
    $$('[data-rmch]', page).forEach(b => b.onclick = () => { read(); const [k, i] = b.dataset.rmch.split(':'); x.nodes[k].choices.splice(+i, 1); draw(); });
    $$('[data-rmnode]', page).forEach(b => b.onclick = () => { read(); const k = b.dataset.rmnode; delete x.nodes[k]; for (const n of Object.values(x.nodes)) n.choices.forEach(c => { if (c.next === k) c.next = ''; }); draw(); });
    $('#se-addnode').onclick = () => { read(); let k = 's' + (keys().length + 1); while (x.nodes[k]) k += 'x'; x.nodes[k] = { text: '', choices: [{ text: '', q: 2, feedback: '', next: '' }, { text: '', q: 0, feedback: '', next: '' }] }; draw(); $(`[data-node="${k}"]`)?.scrollIntoView({ block: 'center' }); };
    $('#se-save').onclick = act(async () => { read(); const r = sc ? await PUT('/api/scenarios/' + sc.id, x) : await POST('/api/scenarios', x); toast(t('Saved')); location.hash = '#/scenarios/' + r.id; });
    $('#se-del') && ($('#se-del').onclick = act(async () => { if (await confirmBox(t('Delete this story?'), t('“{0}” and everyone\'s results will be removed.', L(x.title)))) { await DEL('/api/scenarios/' + sc.id); location.hash = '#/scenarios'; } }));
  };
  draw();
}

/* ---------------- first-shift cheat sheet ---------------- */
/** text with [gaps] the hotel still has to fill in shown as marked boxes */
const svText = v => esc(L(v)).replace(/\[([^\]\n]{1,60})\]/g, '<mark class="sv-gap" title="' + esc(t('Your hotel still has to fill this in')) + '">$1</mark>');
const svGaps = s => [...s.rules.flatMap(r => [r.title, r.text]), ...s.questions.flatMap(q => [q.q, q.a])]
  .reduce((n, v) => n + ((typeof v === 'string' ? v : L(v)).match(/\[[^\]\n]{1,60}\]/g) || []).length, 0);

route('survival', async (page, sub) => {
  if (sub === 'edit') return svEdit(page);
  const s = await GET('/api/survival');
  const gaps = svGaps(s);
  page.innerHTML = `<div class="page kb sv">
    <section class="kb-hero sv-hero">
      <div class="kb-hero-art">${obxCoverArt('', '5-star quality')}</div>
      <div class="kb-hero-txt">
        <div class="row between kb-hero-top"><p class="obx-kicker">${t('Starter kit · keep it open on your first shifts')}</p>
          ${s.mayEdit ? `<a class="btn sm primary" href="#/survival/edit">${t('Edit')}</a>` : ''}</div>
        <h1>${t('First shift')}</h1>
        <p>${t('What to do when you are unsure, and quick answers to what guests ask most.')}</p>
        <label class="kb-search">${OBX_I.search}<input type="search" id="sv-q" placeholder="${esc(t('Search, e.g. Wi-Fi, breakfast, parking …'))}" autocomplete="off"></label>
        <div class="kb-chips"><button type="button" data-jump="sv-rules">${t('If you are unsure')}</button><button type="button" data-jump="sv-qs">${t('Guests often ask')}</button></div>
      </div>
    </section>
    ${s.mayEdit && gaps ? `<div class="help sv-help">⚠ ${t('{0} gaps are still open (marked yellow). Fill them in for your hotel.', gaps)} <a href="#/survival/edit">${t('Fill in now')} →</a></div>` : ''}
    <section class="sv-sec" id="sv-rules"><h2>${t('If you are unsure')}</h2>
      <div class="sv-rules">${s.rules.map((r, i) => `<article class="sv-rule" data-f="${esc(L(r.title) + ' ' + L(r.text))}"><span class="sv-n">${i + 1}</span><div><h3>${svText(r.title)}</h3>${L(r.text) ? `<p>${svText(r.text)}</p>` : ''}</div></article>`).join('')}</div></section>
    <section class="sv-sec" id="sv-qs"><h2>${t('Guests often ask')}</h2>
      <div class="sv-qs">${s.questions.map(q => `<details class="sv-q" data-f="${esc(L(q.q) + ' ' + L(q.a))}"><summary>${svText(q.q)}</summary><p>${svText(q.a)}</p></details>`).join('')}</div></section>
    <p class="muted sv-none" hidden>${t('Nothing found. Ask a colleague – and tell your trainer, so it gets added.')} <a href="#/ask" id="sv-ask">${t('Ask a question')} →</a></p>
    <div class="sv-foot">${s.read ? `<span class="pill ok">✓ ${t('You have read it')}</span>` : `<button class="btn primary" id="sv-read">✓ ${t('I have read it')}</button>`}
      ${S.me.newHire ? `<a class="btn" href="#/first-week">${t('Where is what')} →</a>` : ''}<a class="btn" href="#/phrases">${t('What do I say?')} →</a></div>
    ${s.updatedAt ? `<p class="muted small">${t('Last changed by {0}, {1}', esc(s.updatedByName), fmtDate(s.updatedAt))}</p>` : ''}
  </div>`;
  $$('[data-jump]', page).forEach(a => a.onclick = () => $('#' + a.dataset.jump)?.scrollIntoView({ behavior: 'smooth' }));
  $('#sv-q').oninput = e => {
    const q = glossKey(e.target.value.trim()); let shown = 0;
    $$('[data-f]', page).forEach(el => { const hit = !q || glossKey(el.dataset.f).includes(q); el.hidden = !hit; if (hit) shown++; if (el.tagName === 'DETAILS') el.open = !!q && hit; });
    $$('.sv-sec', page).forEach(sec => sec.hidden = !!q && !$$('[data-f]', sec).some(el => !el.hidden));
    $('.sv-none', page).hidden = shown > 0;
    $('#sv-ask').href = '#/ask?q=' + encodeURIComponent(e.target.value.trim());
  };
  $('#sv-read') && ($('#sv-read').onclick = act(async () => { await POST('/api/survival/read', {}); toast(t('Great – it stays here whenever you need it.')); router(); }));
});

async function svEdit(page) {
  const s = await GET('/api/survival');
  if (!s.mayEdit) return (location.hash = '#/survival');
  const x = { rules: s.rules, questions: s.questions };
  const LISTS = {
    rules: { label: t('If you are unsure'), blank: { title: '', text: '' }, fields: [['title', t('Rule'), 'input'], ['text', t('Explanation'), 'textarea']] },
    questions: { label: t('Guests often ask'), blank: { q: '', a: '' }, fields: [['q', t('Question'), 'input'], ['a', t('Answer'), 'textarea']] },
  };
  const read = () => {
    for (const [k, cfg] of Object.entries(LISTS)) $$(`[data-list="${k}"] .sv-ed-row`, page).forEach((row, i) => {
      for (const [f, , kind] of cfg.fields) { const v = $(`[data-f="${f}"]`, row).value.trim(); x[k][i][f] = kind === 'plain' ? v : setL(x[k][i][f], v); }
    });
  };
  const draw = () => {
    page.innerHTML = `<div class="page sc-edit sv-edit"><a class="muted small" href="#/survival">← ${t('First shift')}</a>
      <div class="page-head"><div><h1>${t('Edit the first-shift cheat sheet')}</h1><p>${t('Write it for someone on their very first shift: short, concrete, with real numbers. Text in [square brackets] shows as a gap still to fill in.')}</p></div></div>
      ${Object.entries(LISTS).map(([k, cfg]) => `<div class="card stack" data-list="${k}"><div class="row between"><h3>${cfg.label}</h3><span class="muted small">${x[k].length}</span></div>
        ${x[k].map((it, i) => `<div class="sv-ed-row"><div class="sv-ed-f">${cfg.fields.map(([f, lab, kind]) => `<label class="f"><span>${lab}</span>${kind === 'textarea' ? `<textarea data-f="${f}" rows="2">${esc(Lonly(it[f]))}</textarea>` : `<input type="text" data-f="${f}" value="${esc(kind === 'plain' ? it[f] : Lonly(it[f]))}">`}</label>`).join('')}</div>
          <div class="sv-ed-b"><button class="btn ghost sm" data-up="${k}:${i}" ${i ? '' : 'disabled'} title="${esc(t('Move up'))}">↑</button><button class="btn ghost sm" data-rm="${k}:${i}" title="${esc(t('Remove'))}">✕</button></div></div>`).join('')}
        <button class="btn sm" data-add="${k}">+ ${t('Add')}</button></div>`).join('')}
      <div class="sticky-save row">${!s.isStarter ? `<button class="btn" id="sv-reset">${t('Back to the starter sheet')}</button>` : ''}<span class="grow"></span><button class="btn primary" id="sv-save">${t('Save')}</button></div></div>`;
    $$('[data-add]', page).forEach(b => b.onclick = () => { read(); x[b.dataset.add].push({ ...LISTS[b.dataset.add].blank }); draw(); $$(`[data-list="${b.dataset.add}"] .sv-ed-row`, page).pop()?.querySelector('input,textarea')?.focus(); });
    $$('[data-rm]', page).forEach(b => b.onclick = () => { read(); const [k, i] = b.dataset.rm.split(':'); x[k].splice(+i, 1); draw(); });
    $$('[data-up]', page).forEach(b => b.onclick = () => { read(); const [k, i] = b.dataset.up.split(':'); const a = x[k]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; draw(); });
    $('#sv-save').onclick = act(async () => { read(); await PUT('/api/survival', x); toast(t('Saved')); location.hash = '#/survival'; });
    $('#sv-reset') && ($('#sv-reset').onclick = act(async () => { if (await confirmBox(t('Back to the starter sheet?'), t('Your hotel\'s own text is removed and the starter sheet is shown again.'))) { await DEL('/api/survival'); location.hash = '#/survival'; } }));
  };
  draw();
}

/* ---------------- ask a question (buddy / trainers) ---------------- */
const askAgo = iso => { const m = Math.round((Date.now() - new Date(iso)) / 60000); return m < 1 ? t('just now') : m < 60 ? t('{0} min ago', m) : m < 1440 ? t('{0} h ago', Math.round(m / 60)) : fmtDate(iso); };

route('ask', async page => {
  const d = await GET('/api/asks');
  const pre = new URLSearchParams(location.hash.split('?')[1] || '').get('q') || '';
  let to = d.buddy ? 'buddy' : 'trainers';
  const thread = (a, answerer) => `<article class="ask-card ${a.solved ? 'solved' : a.waiting ? 'waiting' : 'answered'}" id="ask-${a.id}">
    <div class="ask-top">
      ${a.mine ? `<span class="pill ${a.solved ? 'ok' : a.waiting ? '' : 'accent'}">${a.solved ? '✓ ' + t('Solved') : a.waiting ? t('Waiting for an answer') : t('Answered')}</span>` : `<b>${esc(a.askerName)}</b>${a.askerDept ? `<span class="muted small">${esc(a.askerDept)}</span>` : ''}${a.waiting ? `<span class="pill warn">${t('Waiting')}</span>` : a.solved ? `<span class="pill ok">✓ ${t('Solved')}</span>` : ''}`}
      <span class="grow"></span><span class="muted small">${a.to === 'buddy' ? (a.mine ? t('to {0}', esc(a.toName)) : t('to you as buddy')) : t('to the trainers')}</span></div>
    <div class="ask-msgs">${a.msgs.map(m => `<div class="ask-msg ${m.fromAsker ? 'ask-q' : 'ask-a'}"><div class="ask-bub">${nl2br(m.text)}</div><span class="muted small">${m.me ? t('You') : esc(m.name)} · ${askAgo(m.at)}</span></div>`).join('')}</div>
    ${a.solved ? '' : `<form class="ask-reply" data-reply="${a.id}"><textarea rows="1" placeholder="${esc(a.mine ? t('Ask a follow-up question …') : t('Your answer …'))}" maxlength="1500"></textarea><button class="btn ${a.mine ? '' : 'primary'} sm" type="submit">${a.mine ? t('Send') : t('Answer')}</button></form>`}
    <div class="ask-foot">${a.mine && !a.waiting && !a.solved ? `<button class="btn sm primary" data-solved="${a.id}">✓ ${t('Solved – thank you!')}</button>` : ''}
      ${answerer && d.mayAddToSheet && !a.waiting && !a.inSheet ? `<button class="btn sm" data-sheet="${a.id}">+ ${t('Add to the cheat sheet')}</button>` : ''}
      ${a.inSheet ? `<span class="pill ok">${t('In the cheat sheet')}</span>` : ''}
      ${a.mine || d.trainer ? `<button class="btn ghost sm" data-del="${a.id}">${t('Delete')}</button>` : ''}</div>
  </article>`;
  const open = d.forMe.filter(a => a.waiting).length;
  page.innerHTML = `<div class="page ask">
    <section class="kb-hero ask-hero">
      <div class="kb-hero-art">${obxCoverArt('', 'question')}</div>
      <div class="kb-hero-txt">
        <p class="obx-kicker">${t('Starter kit · no question is too small')}</p>
        <h1>${t('Ask a question')}</h1>
        <p>${d.buddy ? t('Ask your buddy or the trainers – in your own words. You get a note in the bell when someone answers.') : t('Ask the trainers – in your own words. You get a note in the bell when someone answers.')}</p>
      </div>
    </section>
    <form class="card ask-new" id="ask-form">
      <div class="seg" id="ask-to">${d.buddy ? `<button type="button" data-to="buddy">👋 ${t('My buddy: {0}', esc(d.buddy.name))}</button>` : ''}<button type="button" data-to="trainers">🎓 ${t('Trainers')}</button></div>
      ${d.buddy ? '' : `<p class="muted small" style="margin:0">${t('You have no buddy yet. Your manager can choose one under People → First day.')}</p>`}
      <textarea id="ask-text" rows="3" maxlength="1000" placeholder="${esc(t('e.g. What do I do if a guest wants to pay in two currencies?'))}">${esc(pre)}</textarea>
      <div class="row between"><span class="muted small">${t('Tip: first look in the')} <a href="#/survival">${t('First shift')}</a> · <a href="#/glossary">${t('Hotel ABC')}</a></span>
        ${d.buddy?.phone ? `<a class="btn sm" href="${telHref(d.buddy.phone)}">📞 ${t('Call')}</a>` : ''}<button class="btn primary" type="submit">${t('Send question')}</button></div>
    </form>
    ${d.buddyFor.length ? `<div class="help ask-buddyfor">👋 ${t('You are the buddy of {0}. Their questions to you show up below.', d.buddyFor.map(x => `<b>${esc(x.name)}</b>`).join(', '))}</div>` : ''}
    ${d.forMe.length ? `<section class="ask-sec"><h2>${d.trainer ? t('Questions from the team') : t('Questions for you')} ${open ? `<span class="pill warn">${t('{0} waiting', open)}</span>` : ''}</h2><div class="ask-list">${d.forMe.map(a => thread(a, true)).join('')}</div></section>` : ''}
    <section class="ask-sec"><h2>${t('My questions')}</h2>
      ${d.mine.length ? `<div class="ask-list">${d.mine.map(a => thread(a, false)).join('')}</div>` : `<p class="muted">${t('You have not asked anything yet. Go ahead – everyone was new once.')}</p>`}</section>
  </div>`;
  const seg = () => $$('#ask-to [data-to]', page).forEach(b => b.classList.toggle('on', b.dataset.to === to));
  seg(); $$('#ask-to [data-to]', page).forEach(b => b.onclick = () => { to = b.dataset.to; seg(); });
  $('#ask-form').onsubmit = act(async e => { e.preventDefault(); await POST('/api/asks', { text: $('#ask-text').value, to }); toast(t('Sent – you will get a note when someone answers.')); history.replaceState(null, '', '#/ask'); router(); });
  $$('[data-reply]', page).forEach(f => {
    const ta = $('textarea', f); ta.oninput = () => { ta.style.height = 'auto'; ta.style.height = Math.min(200, ta.scrollHeight) + 'px'; };
    f.onsubmit = act(async e => { e.preventDefault(); await POST(`/api/asks/${f.dataset.reply}/reply`, { text: ta.value }); router(); });
  });
  $$('[data-solved]', page).forEach(b => b.onclick = act(async () => { await POST(`/api/asks/${b.dataset.solved}/solved`, {}); toast(t('Great!')); router(); }));
  $$('[data-del]', page).forEach(b => b.onclick = act(async () => { if (await confirmBox(t('Delete this question?'), t('The question and all answers are removed.'))) { await DEL('/api/asks/' + b.dataset.del); router(); } }));
  $$('[data-sheet]', page).forEach(b => b.onclick = () => {
    const a = d.forMe.find(x => x.id === b.dataset.sheet), ans = [...a.msgs].reverse().find(m => !m.fromAsker);
    modal(t('Add to the cheat sheet'), `<p class="muted">${t('So the next new starter finds the answer under "Guests often ask" without asking.')}</p>
      <label class="f"><span>${t('Question')}</span><input type="text" id="as-q" maxlength="300" value="${esc(a.msgs[0].text.slice(0, 300))}"></label>
      <label class="f"><span>${t('Answer')}</span><textarea id="as-a" rows="4" maxlength="1500">${esc(ans?.text || '')}</textarea></label>`,
      { actions: [{ label: t('Cancel') }, { label: t('Add'), primary: true, onClick: async box => { await POST(`/api/asks/${a.id}/to-sheet`, { q: $('#as-q', box).value, a: $('#as-a', box).value }); toast(t('Added to the cheat sheet')); router(); } }] });
  });
  if (d.mine.some(a => a.unseen > 0)) POST('/api/asks/seen', {}).then(() => refreshBell()).catch(() => {});
});

/* ---------------- "Was it 5-star?" self-check ---------------- */
const fsStars = (n, big) => `<span class="fs-stars${big ? ' big' : ''}" role="img" aria-label="${esc(t('{0} of 5 stars', n))}">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'on' : ''}">★</i>`).join('')}</span>`;
const fsWeek = w => new Date(w + 'T00:00:00').toLocaleDateString(LANG() === 'de' ? 'de-AT' : 'en-GB', { day: 'numeric', month: 'short' });
/** weekly bars: average stars (0–5) per week, count below; empty weeks stay as a faint stub */
const fsBars = weeks => `<div class="fs-bars" role="img" aria-label="${esc(t('Average stars per week'))}">${weeks.map(w => `
  <div class="fs-bar" title="${esc(t('Week of {0}', fsWeek(w.week)) + ': ' + (w.avg == null ? (w.hidden ? t('hidden – too few people') : t('no checks')) : t('{0} stars on average, {1} checks', w.avg.toLocaleString(LANG()), w.n)))}">
    <b>${w.avg == null ? (w.hidden ? '🔒' : '') : w.avg.toLocaleString(LANG())}</b>
    <span class="fs-bar-col"><i class="${w.avg == null ? 'none' : ''}" style="height:${w.avg == null ? 3 : Math.max(4, w.avg / 5 * 100)}%"></i></span>
    <span class="fs-bar-n">${w.n || ''}</span><span class="fs-bar-w">${fsWeek(w.week)}</span></div>`).join('')}</div>`;

route('fivestar', async (page, sub, mid) => {
  if (sub === 'check' && mid) return fsCheck(page, mid);
  if (sub === 'team') return fsTeam(page);
  if (sub === 'edit') return fsEdit(page);
  const d = await GET('/api/fivestar');
  const m = d.mine, weekN = m.weeks.at(-1).n;
  page.innerHTML = `<div class="page kb fs">
    <section class="kb-hero">
      <div class="kb-hero-art">${obxCoverArt('', 'first shift')}</div>
      <div class="kb-hero-txt">
        <div class="row between kb-hero-top"><p class="obx-kicker">${t('Starter kit · 1 minute after a guest moment')}</p>
          <span class="row" style="gap:6px">${d.mayTeam ? `<a class="btn sm" href="#/fivestar/team">${t('Team trends')}</a>` : ''}${d.mayEdit ? `<a class="btn sm primary" href="#/fivestar/edit">${t('Edit standards')}</a>` : ''}</span></div>
        <h1>${t('Was it 5-star?')}</h1>
        <p>${t('Right after a check-in, a call or a complaint: tick honestly what you did. Only you see your answers – trainers see team trends without names.')}</p>
        ${m.total ? `<p class="fs-hero-n">${t('This week: {0} checks', weekN)} · ${t('{0} in total', m.total)}</p>` : ''}
      </div>
    </section>
    <h2 class="obx-h">${t('Which moment was it?')}</h2>
    <div class="fs-grid">${d.moments.map(x => `<a class="fs-mo" href="#/fivestar/check/${x.id}"><span class="fs-ico" aria-hidden="true">${esc(x.icon)}</span>
      <span class="grow"><b>${esc(L(x.title))}</b><span class="muted small">${t('{0} standards', x.checks.length)}</span></span>${x.best ? fsStars(x.best) : `<span class="fs-go">${t('Start')} →</span>`}</a>`).join('')}</div>
    ${m.total ? `<div class="fs-two">
      <div class="card"><div class="card-head"><h3>${t('My trend')}</h3><span class="muted small">${t('last 8 weeks')}</span></div>${fsBars(m.weeks)}</div>
      <div class="card"><div class="card-head"><h3>${t('Work on this next')}</h3></div>
        ${m.weakest.length ? m.weakest.map(c => `<div class="fs-weak"><div class="row between"><b>${esc(L(c.text))}</b><span class="pill ${c.pct < 50 ? 'warn' : ''}">${c.pct} %</span></div>
          <span class="muted small">${esc(c.icon)} ${esc(L(c.moment))} · ${t('met {0} of the last {1} times', Math.round(c.pct * c.n / 100), c.n)}</span>${L(c.tip) ? `<p class="fs-tip">💡 ${esc(L(c.tip))}</p>` : ''}</div>`).join('')
          : `<p class="muted">${t('Nothing stands out – you met your standards. Keep going!')}</p>`}</div>
    </div>
    <h2 class="obx-h">${t('My last checks')}</h2>
    <div class="list card fs-recent">${m.recent.map(r => `<div class="li"><span class="fs-ico sm" aria-hidden="true">${esc(r.icon)}</span><div class="grow"><b>${esc(L(r.title))}</b>
      <span class="muted small"> ${fmtDate(r.at)} · ${t('{0} of {1} standards', r.yes, r.of)}</span>${r.note ? `<div class="muted small fs-note">“${esc(r.note)}”</div>` : ''}</div>
      ${fsStars(r.stars)}<button class="btn ghost sm" data-del="${r.id}" title="${esc(t('Delete'))}" aria-label="${esc(t('Delete'))}">✕</button></div>`).join('')}</div>`
    : `<div class="help fs-first">⭐ ${t('Tip: do it right after the moment, while you still remember. Be honest – nobody sees your answers, and the tips only help when they fit.')}</div>`}
  </div>`;
  $$('[data-del]', page).forEach(b => b.onclick = act(async () => { if (await confirmBox(t('Delete this check?'), '')) { await DEL('/api/fivestar/' + b.dataset.del); router(); } }));
});

async function fsCheck(page, mid) {
  const d = await GET('/api/fivestar');
  const mo = d.moments.find(m => m.id === mid);
  if (!mo) return (location.hash = '#/fivestar');
  const yes = new Set();
  page.innerHTML = `<div class="page fs-play">
    <a class="muted small" href="#/fivestar">← ${t('Was it 5-star?')}</a>
    <div class="page-head"><div><h1><span aria-hidden="true">${esc(mo.icon)}</span> ${esc(L(mo.title))}</h1><p>${t('Tick what you really did. Leave it empty if you are not sure.')}</p></div></div>
    <form id="fs-form" class="stack">
      <div class="fs-list">${mo.checks.map((c, i) => `<div class="fs-item"><button type="button" class="fs-tick" data-c="${c.id}" aria-pressed="false"><span class="fs-box" aria-hidden="true"></span><span class="grow">${esc(L(c.text))}</span></button>
        ${L(c.tip) ? `<details class="fs-how"><summary>${t('How?')}</summary><p>${esc(L(c.tip))}</p></details>` : ''}</div>`).join('')}</div>
      <label class="f"><span>${t('What would I do differently next time? (optional, only for you)')}</span><textarea id="fs-note" rows="2" maxlength="500"></textarea></label>
      <div class="row between"><span class="muted" id="fs-count">${t('{0} of {1} ticked', 0, mo.checks.length)}</span><button class="btn primary" type="submit">${t('Done – how many stars?')}</button></div>
    </form>
  </div>`;
  $$('.fs-tick', page).forEach(b => b.onclick = () => {
    const on = !yes.has(b.dataset.c); on ? yes.add(b.dataset.c) : yes.delete(b.dataset.c);
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    $('#fs-count').textContent = t('{0} of {1} ticked', yes.size, mo.checks.length);
  });
  $('#fs-form').onsubmit = act(async e => {
    e.preventDefault();
    const r = await POST('/api/fivestar', { momentId: mo.id, yes: [...yes], note: $('#fs-note').value });
    if (r.stars === 5) obConfetti();
    page.innerHTML = `<div class="page fs-play"><a class="muted small" href="#/fivestar">← ${t('Was it 5-star?')}</a>
      <div class="card fs-result">
        <p class="obx-kicker">${esc(mo.icon)} ${esc(L(mo.title))}</p>
        ${fsStars(r.stars, true)}
        <h1>${r.stars === 5 ? t('5 stars – that was a moment guests remember!') : r.stars >= 4 ? t('Very good – almost 5 stars.') : r.stars >= 3 ? t('Good start – a few things to add.') : t('Every check helps – here is what to try next time.')}</h1>
        <p class="muted">${t('{0} of {1} standards met.', r.yes, r.of)}${r.newBest ? ' ' + t('Your best so far for this moment!') : ''}</p>
      </div>
      ${r.missed.length ? `<h2 class="obx-h">${t('Next time')}</h2><div class="stack">${r.missed.map(c => `<div class="card fs-miss"><b>${esc(L(c.text))}</b>${L(c.tip) ? `<p>💡 ${esc(L(c.tip))}</p>` : ''}</div>`).join('')}</div>` : ''}
      <div class="row fs-after"><a class="btn primary" href="#/fivestar">${t('Done')}</a><a class="btn" href="#/phrases">${t('What do I say?')} →</a><a class="btn" href="#/scenarios">${t('Situation training')} →</a></div>
    </div>`;
    scrollTo(0, 0);
  });
}

async function fsTeam(page, opt = {}) {
  const q = new URLSearchParams({ weeks: opt.weeks || 8, department: opt.department || '' });
  const r = await GET('/api/fivestar/team?' + q);
  const all = r.weeks.filter(w => w.avg != null);
  const overall = all.length ? Math.round(10 * all.reduce((n, w) => n + w.avg * w.n, 0) / all.reduce((n, w) => n + w.n, 0)) / 10 : null;
  page.innerHTML = `<div class="page fs-team">
    <a class="muted small" href="#/fivestar">← ${t('Was it 5-star?')}</a>
    <div class="page-head"><div><h1>${t('Team trends')}</h1><p>${t('How the team rates its own guest moments – week by week. No names: people only stay honest when nobody is watched.')}</p></div></div>
    <div class="row fs-filter">
      <select id="fs-weeks" aria-label="${esc(t('Period'))}">${[8, 12, 26].map(n => `<option value="${n}" ${n === (opt.weeks || 8) ? 'selected' : ''}>${t('last {0} weeks', n)}</option>`).join('')}</select>
      ${r.departments.length > 1 ? `<select id="fs-dep" aria-label="${esc(t('Department'))}"><option value="">${t('All departments')}</option>${r.departments.map(x => `<option ${x === opt.department ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>` : ''}
    </div>
    <div class="fs-kpis"><div class="card"><span class="muted small">${t('Self-checks')}</span><b>${r.total}</b></div><div class="card"><span class="muted small">${t('People taking part')}</span><b>${r.people}</b></div>
      <div class="card"><span class="muted small">${t('Average')}</span><b>${overall == null ? '–' : overall.toLocaleString(LANG()) + ' ★'}</b></div></div>
    ${r.hidden ? `<div class="help">🔒 ${t('Fewer than {0} people took part, so the results are hidden – otherwise you could tell whose answers they are.', r.minGroup)}</div>` : ''}
    ${!r.total ? emptyState(t('No self-checks yet'), t('Show the team the page "Was it 5-star?" – one minute after a check-in or a call is enough.')) : `
    <div class="card"><div class="card-head"><h3>${t('Average stars per week')}</h3><span class="muted small">${t('number = checks that week')}</span></div>${fsBars(r.weeks)}</div>
    ${r.checks.length ? `<div class="card"><div class="card-head"><h3>${t('Standards the team misses most')}</h3><span class="muted small">${t('good topics for the next team briefing')}</span></div>
      <div class="fs-rank">${r.checks.map(c => `<div class="fs-rank-r" title="${esc(t('met in {0} % of {1} checks', c.pct, c.n))}"><div class="fs-rank-t"><span>${esc(L(c.text))}</span><span class="muted small">${esc(c.icon)} ${esc(L(c.moment))} · ${t('{0} checks', c.n)}</span></div>
        <span class="fs-rank-bar"><i style="width:${c.pct}%"></i></span><b>${c.pct} %</b></div>`).join('')}</div></div>` : ''}
    ${r.moments.length ? `<div class="card"><div class="card-head"><h3>${t('By moment')}</h3></div><div class="list">${r.moments.map(m => `<div class="li"><span class="fs-ico sm" aria-hidden="true">${esc(m.icon)}</span><div class="grow"><b>${esc(L(m.title))}</b><span class="muted small"> ${t('{0} checks', m.n)}</span></div>${m.avg == null ? '<span class="muted">–</span>' : `<b>${m.avg.toLocaleString(LANG())} ★</b>`}</div>`).join('')}</div></div>` : ''}`}
  </div>`;
  const re = () => fsTeam(page, { weeks: +$('#fs-weeks').value, department: $('#fs-dep')?.value || '' });
  $('#fs-weeks').onchange = re; $('#fs-dep') && ($('#fs-dep').onchange = re);
}

async function fsEdit(page) {
  const d = await GET('/api/fivestar');
  if (!d.mayEdit) return (location.hash = '#/fivestar');
  const x = d.moments.map(m => ({ id: m.id, icon: m.icon, title: m.title, checks: m.checks.map(c => ({ ...c })) }));
  const read = () => $$('.fs-ed', page).forEach((box, i) => {
    x[i].icon = $('[data-f=icon]', box).value.trim(); x[i].title = setL(x[i].title, $('[data-f=title]', box).value.trim());
    $$('.sv-ed-row', box).forEach((row, j) => { const c = x[i].checks[j]; c.text = setL(c.text, $('[data-f=text]', row).value.trim()); c.tip = setL(c.tip, $('[data-f=tip]', row).value.trim()); });
  });
  const draw = () => {
    page.innerHTML = `<div class="page sc-edit sv-edit"><a class="muted small" href="#/fivestar">← ${t('Was it 5-star?')}</a>
      <div class="page-head"><div><h1>${t('Edit the standards')}</h1><p>${t('Write each standard so it can be answered with yes or no, right after the moment. Add a short tip for when it was missed.')}</p></div>
        <button class="btn sm" id="fs-starter">${t('Add missing starter moments')}</button></div>
      ${x.map((m, i) => `<div class="card stack fs-ed">
        <div class="row fs-ed-head"><label class="f fs-ed-icon"><span>${t('Icon')}</span><input type="text" data-f="icon" maxlength="8" value="${esc(m.icon)}"></label>
          <label class="f grow"><span>${t('Moment')}</span><input type="text" data-f="title" maxlength="80" value="${esc(Lonly(m.title))}"></label>
          <div class="sv-ed-b"><button class="btn ghost sm" data-mup="${i}" ${i ? '' : 'disabled'} title="${esc(t('Move up'))}">↑</button><button class="btn ghost sm" data-mrm="${i}" title="${esc(t('Remove'))}">✕</button></div></div>
        ${m.checks.map((c, j) => `<div class="sv-ed-row"><div class="sv-ed-f"><label class="f"><span>${t('Standard {0}', j + 1)}</span><input type="text" data-f="text" maxlength="300" value="${esc(Lonly(c.text))}"></label>
          <label class="f"><span>${t('Tip if missed')}</span><textarea data-f="tip" rows="2" maxlength="600">${esc(Lonly(c.tip))}</textarea></label></div>
          <div class="sv-ed-b"><button class="btn ghost sm" data-up="${i}:${j}" ${j ? '' : 'disabled'} title="${esc(t('Move up'))}">↑</button><button class="btn ghost sm" data-rm="${i}:${j}" title="${esc(t('Remove'))}">✕</button></div></div>`).join('')}
        <button class="btn sm" data-add="${i}">+ ${t('Add standard')}</button></div>`).join('')}
      <button class="btn" id="fs-addm">+ ${t('Add moment')}</button>
      <div class="sticky-save row"><span class="grow"></span><button class="btn primary" id="fs-save">${t('Save')}</button></div></div>`;
    $$('[data-add]', page).forEach(b => b.onclick = () => { read(); x[+b.dataset.add].checks.push({ text: '', tip: '' }); draw(); $$('.fs-ed', page)[+b.dataset.add].querySelectorAll('.sv-ed-row input').forEach((el, k, a) => k === a.length - 1 && el.focus()); });
    $$('[data-rm]', page).forEach(b => b.onclick = () => { read(); const [i, j] = b.dataset.rm.split(':').map(Number); x[i].checks.splice(j, 1); draw(); });
    $$('[data-up]', page).forEach(b => b.onclick = () => { read(); const [i, j] = b.dataset.up.split(':').map(Number); const a = x[i].checks; [a[j - 1], a[j]] = [a[j], a[j - 1]]; draw(); });
    $$('[data-mup]', page).forEach(b => b.onclick = () => { read(); const i = +b.dataset.mup; [x[i - 1], x[i]] = [x[i], x[i - 1]]; draw(); });
    $$('[data-mrm]', page).forEach(b => b.onclick = act(async () => { read(); if (await confirmBox(t('Remove this moment?'), t('Past self-checks stay, but this moment can no longer be chosen.'))) { x.splice(+b.dataset.mrm, 1); draw(); } }));
    $('#fs-addm').onclick = () => { read(); x.push({ icon: '⭐', title: '', checks: [{ text: '', tip: '' }] }); draw(); $$('.fs-ed', page).pop()?.querySelector('[data-f=title]')?.focus(); };
    $('#fs-save').onclick = act(async () => { read(); await PUT('/api/fivestar/moments', { moments: x }); toast(t('Saved')); location.hash = '#/fivestar'; });
    $('#fs-starter').onclick = act(async () => { const r = await POST('/api/fivestar/starter', {}); toast(r.added ? t('{0} starter moments added', r.added) : t('All starter moments are already there')); if (r.added) fsEdit(page); });
  };
  draw();
}
/* ---------------- daily 2 minutes (spaced repetition) ---------------- */
const qzFlame = (n, big) => `<span class="qz-flame${big ? ' big' : ''}${n ? '' : ' off'}" aria-label="${esc(t('{0} days in a row', n))}"><span aria-hidden="true">🔥</span><b>${n}</b></span>`;
const qzText = v => nl2br(L(v));

route('quiz', async page => {
  let d = await GET('/api/quiz');
  let feedback = null; // feedback = answer of the question just answered
  const next = () => d.items.findIndex(x => x.pick === undefined);
  const draw = () => {
    if (!d.main) {
      page.innerHTML = `<div class="page qz">${emptyState(t('No questions yet'), t('The daily questions come from the courses and the Hotel ABC. Once there are some, they show up here.'))}</div>`;
      return;
    }
    const n = feedback ? feedback.n : next(), x = n >= 0 ? d.items[n] : null;
    const main = d.items.slice(0, d.main), right = d.items.filter(i => i.ok).length, answered = d.items.filter(i => i.pick !== undefined).length;
    const dots = `<div class="qz-dots" aria-label="${esc(t('{0} of {1} answered', main.filter(i => i.pick !== undefined).length, d.main))}">${main.map((i, k) => `<i class="${i.pick === undefined ? (k === n ? 'cur' : '') : i.ok ? 'ok' : 'bad'}"></i>`).join('')}${d.items.length > d.main ? `<span class="muted small">+${d.items.length - d.main}</span>` : ''}</div>`;
    const head = `<div class="qz-head"><div><p class="obx-kicker">${t('Daily 2 minutes')}</p><h1>${x ? (x.extra ? t('Extra question') : t('Question {0} of {1}', n + 1, d.main)) : t('Done for today!')}</h1></div>${qzFlame(d.streak, true)}</div>${dots}`;
    if (x) {
      const done = x.pick !== undefined;
      page.innerHTML = `<div class="page qz">${head}
        <div class="card qz-card"><span class="pill">${x.kind === 'word' ? '📖 ' + t('Hotel ABC') : '🎓 ' + esc(L(x.source.title))}</span>
          <h2 class="qz-q">${qzText(x.text)}</h2>
          <div class="qz-opts" role="group">${x.options.map((o, i) => `<button class="qz-opt ${done ? (i === x.correct ? 'right' : i === x.pick ? 'wrong' : 'dim') : ''}" data-i="${i}" ${done ? 'disabled' : ''}>
            <span class="qz-letter" aria-hidden="true">${'ABCDEF'[i]}</span><span class="grow">${esc(L(o))}</span>${done && i === x.correct ? '<span aria-hidden="true">✓</span>' : done && i === x.pick ? '<span aria-hidden="true">✕</span>' : ''}</button>`).join('')}</div>
          ${done ? `<div class="qz-fb ${x.ok ? 'ok' : 'bad'}" role="status"><b>${x.ok ? t('Right!') : t('Not quite – the right answer is marked green.')}</b>
            ${L(x.explain) ? `<p>${qzText(x.explain)}</p>` : ''}<p class="small"><a href="${esc(x.source.link)}">${x.kind === 'word' ? t('Open in the Hotel ABC') : t('Open the course')} →</a></p>
            <p class="muted small">${x.ok ? t('This question comes back in a few days, to make it stick.') : t('This question comes back tomorrow.')}</p></div>
            <div class="row qz-go"><button class="btn primary" id="qz-next">${next() >= 0 ? t('Next question') : t('Finish')} →</button></div>` : ''}
        </div></div>`;
      $$('.qz-opt:not([disabled])', page).forEach(b => b.onclick = act(async () => {
        const r = await POST('/api/quiz/answer', { n, pick: +b.dataset.i });
        d = r; feedback = { n, finished: r.finished }; draw();
      }));
      $('#qz-next') && ($('#qz-next').onclick = () => { if (feedback?.finished && d.streak > 1 && d.streak === d.best) obConfetti(); feedback = null; draw(); scrollTo(0, 0); });
      return;
    }
    page.innerHTML = `<div class="page qz">${head}
      <div class="card qz-done"><div class="qz-done-flame">${qzFlame(d.streak, true)}</div>
        <h2>${d.streak > 1 ? t('{0} days in a row – keep it up!', d.streak) : t('Day 1 – come back tomorrow to start a streak.')}</h2>
        <p class="muted">${t('{0} of {1} right today.', right, answered)} ${d.best > d.streak ? t('Your best streak: {0} days.', d.best) : ''}</p>
        <div class="qz-stats"><div><b>${d.seen}</b><span class="muted small">${t('questions seen')}</span></div><div><b>${d.learned}</b><span class="muted small">${t('learned (right 3 times in a row)')}</span></div></div>
        <div class="row qz-go">${d.mayMore ? `<button class="btn" id="qz-more">+ ${t('3 more questions')}</button>` : ''}<a class="btn primary" href="#/today">${t('Back to Today')}</a></div></div>
      <h2 class="obx-h">${t('Today\'s questions')}</h2>
      <div class="list card">${d.items.map(i => `<div class="li"><span class="qz-mark ${i.ok ? 'ok' : 'bad'}" aria-label="${esc(i.ok ? t('Right') : t('Wrong'))}">${i.ok ? '✓' : '✕'}</span><div class="grow"><b>${esc(L(i.text))}</b><div class="muted small">${esc(L(i.options[i.correct]))}</div></div></div>`).join('')}</div>
    </div>`;
    $('#qz-more') && ($('#qz-more').onclick = act(async () => { d = await POST('/api/quiz/more', {}); draw(); scrollTo(0, 0); }));
  };
  draw();
});

/* ---------- "Where do I click?" picture cards ----------
   Every captioned picture from the wiki (the Shiji SOP screenshots with ①②③ markers) as a card.
   Tap a card: the picture big, the numbers explained as a list, and a link to the SOP step. */
const pcSplit = cap => {
  const i = cap.indexOf(':'), head = i > 0 && i < 70 ? cap.slice(0, i) : '', rest = head ? cap.slice(i + 1) : cap;
  const parts = rest.split(/\s+·\s+/).map(s => s.trim()).filter(Boolean);
  return { head, parts };
};
const pcTitle = c => { const s = pcSplit(c.caption); return s.head || (s.parts[0] || c.caption).replace(/\s*[①-⑳].*$/, '').slice(0, 80) || c.page; };
route('pictures', async page => {
  const cards = await GET('/api/picture-cards');
  const cats = [...new Set(cards.map(c => c.category).filter(Boolean))];
  let q = '', cat = '';
  try { cat = sessionStorage.getItem('hh-pc-cat') || ''; } catch { /* storage blocked */ }
  if (!cats.includes(cat)) cat = '';
  page.innerHTML = `<div class="page kb pc">
    <section class="kb-hero">
      <div class="kb-hero-art">${obxCoverArt('', 'picture click')}</div>
      <div class="kb-hero-txt">
        <p class="obx-kicker">${t('Starter kit · {0} pictures', cards.length)}</p>
        <h1>${t('Where do I click?')}</h1>
        <p>${t('Screens from Shiji with numbers: tap a picture to see it big and what each number means.')}</p>
        <label class="kb-search">${OBX_I.search}<input type="search" id="pc-q" placeholder="${esc(t('Search, e.g. check-in, cashier, room …'))}" autocomplete="off"></label>
        ${cats.length > 1 ? `<div class="kb-chips" id="pc-cats"></div>` : ''}
      </div>
    </section>
    <div id="pc-list"></div></div>`;
  let shown = [];
  const draw = () => {
    if ($('#pc-cats')) $('#pc-cats').innerHTML = [['', t('All')], ...cats.map(c => [c, t(c)])].map(([k, l]) => `<button type="button" data-c="${esc(k)}" class="${cat === k ? 'on' : ''}">${esc(l)}</button>`).join('');
    $$('#pc-cats [data-c]').forEach(b => b.onclick = () => { cat = b.dataset.c; try { sessionStorage.setItem('hh-pc-cat', cat); } catch { /* storage blocked */ } draw(); });
    const words = foldText(q).split(/\s+/).filter(w => w.length > 1);
    shown = cards.filter(c => (!cat || c.category === cat) && words.every(w => foldText(c.caption + ' ' + c.page).includes(w)));
    if (!shown.length) { $('#pc-list').innerHTML = emptyState(t('No pictures found'), cards.length ? t('Try another word, or look in the wiki.') : t('Pictures with a caption in the wiki appear here.')); return; }
    // grouped by SOP page, in SOP order
    const groups = []; for (const c of shown) { const g = groups.at(-1); if (g && g.pageId === c.pageId) g.items.push(c); else groups.push({ pageId: c.pageId, page: c.page, items: [c] }); }
    $('#pc-list').innerHTML = groups.map(g => `<section class="pc-group"><h2><a href="#/wiki/${esc(g.pageId)}">${esc(g.page)}</a></h2>
      <div class="pc-grid">${g.items.map(c => `<button type="button" class="pc-card" data-i="${shown.indexOf(c)}">
        <span class="pc-img"><img loading="lazy" alt="" src="${esc(fileUrl(c.src))}"></span>
        <span class="pc-t">${esc(pcTitle(c))}</span></button>`).join('')}</div></section>`).join('');
    $$('#pc-list .pc-card').forEach(b => b.onclick = () => pcView(shown, +b.dataset.i));
  };
  let tm; $('#pc-q').oninput = e => { clearTimeout(tm); tm = setTimeout(() => { q = e.target.value; draw(); }, 150); };
  draw();
});
function pcView(list, i) {
  $('.pc-view')?.remove();
  const box = document.createElement('div'); box.className = 'pc-view'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
  document.body.appendChild(box); document.body.classList.add('side-locked');
  const close = () => { box.remove(); document.body.classList.remove('side-locked'); removeEventListener('keydown', key); };
  const show = n => {
    i = (n + list.length) % list.length; const c = list[i], s = pcSplit(c.caption);
    box.innerHTML = `<div class="pc-bar"><span class="muted small">${i + 1} / ${list.length}</span><button type="button" class="pc-x" aria-label="${esc(t('Close'))}">✕</button></div>
      <a class="pc-big" href="${esc(fileUrl(c.src))}" target="_blank" title="${esc(t('Open the picture to zoom in'))}"><img alt="${esc(c.caption)}" src="${esc(fileUrl(c.src))}"></a>
      <div class="pc-info">
        ${s.head ? `<h2>${esc(s.head)}</h2>` : ''}
        ${s.parts.length > 1 ? `<ol class="pc-marks">${s.parts.map(p => `<li>${esc(p)}</li>`).join('')}</ol>` : `<p>${esc(s.parts[0] || c.caption)}</p>`}
        <a class="btn" href="#/wiki/${esc(c.pageId)}">${t('Open the SOP step')}: ${esc(c.page)} →</a>
      </div>
      <div class="pc-nav"><button type="button" class="btn" data-go="-1">← ${t('Back')}</button><button type="button" class="btn primary" data-go="1">${t('Next')} →</button></div>`;
    $('.pc-x', box).onclick = close;
    $$('[data-go]', box).forEach(b => b.onclick = () => show(i + +b.dataset.go));
    $('.pc-info a.btn', box).onclick = close;
  };
  const key = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); };
  addEventListener('keydown', key);
  let sx = null;
  box.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 60) show(i + (dx < 0 ? 1 : -1)); sx = null; }, { passive: true });
  addEventListener('hashchange', close, { once: true });
  show(i);
}
