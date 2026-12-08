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
      <div class="kb-hero-art">${obxCoverArt('')}</div>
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
