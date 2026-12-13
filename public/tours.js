/* Guided tours (coachmarks): dim the page, spotlight an element, show a tooltip card.
   Managers build tours in "Guided tours" and pick elements by clicking on the real page. */
const Tours = (() => {
  let list = null, active = null, picking = null;

  async function load() { if (!list) list = await GET('/api/tours'); return list; }
  function invalidate() { list = null; }
  const audienceOk = t => t.audience === 'all' || (t.audience === 'manager' ? isEditor() : !isEditor());

  const START = ['home', 'first-week', 'today'];
  async function afterRender(routeName) {
    if (picking) return startPicker();
    // wait while the sign-in pop-ups (daily information, shift takeover) are open
    // the person went to another page in the middle of a tour: close it and don't push it again until next sign-in
    if (active && !active.preview && active.route !== routeName) { stop(); try { sessionStorage.setItem('hh-tour-later', '1'); } catch {} }
    if (!S.settings.modules.tours || active || window.hhStartupBusy) return;
    let later = false; try { later = sessionStorage.getItem('hh-tour-later') === '1'; } catch {}
    if (later) return;
    const tours = await load();
    // a Home tour also starts on the other start pages (new staff land on "My first week" or "Today", not Home)
    const onRoute = t => t.route === routeName || (t.route === 'home' && START.includes(routeName));
    const t = tours.find(t => t.autoStart && onRoute(t) && audienceOk(t) && !S.toursSeen.includes(t.id));
    if (t) setTimeout(() => start(t), 350);
  }

  async function startForRoute(routeName, manual) {
    const tours = await load();
    const t = tours.find(t => t.route === routeName && audienceOk(t)) || tours.find(t => t.route === 'home' && audienceOk(t));
    if (!t) return toast('No guided tour for this page yet');
    if (t.route !== routeName) { location.hash = '#/' + t.route; setTimeout(() => start(t), 400); }
    else start(t);
  }

  function start(tour, { preview = false } = {}) {
    stop();
    if (!tour.steps.length) return;
    active = { tour, i: 0, preview, route: currentRoute()[0] };
    const spot = document.createElement('div'); spot.className = 'tour-spot';
    const card = document.createElement('div'); card.className = 'tour-card';
    document.body.append(spot, card);
    active.spot = spot; active.card = card;
    active.onKey = e => { if (e.key === 'Escape') finish(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    active.onResize = () => show();
    window.addEventListener('keydown', active.onKey);
    window.addEventListener('resize', active.onResize);
    show();
  }

  function go(d) {
    if (!active) return;
    const n = active.i + d;
    if (n >= active.tour.steps.length) return finish();
    if (n < 0) return;
    active.i = n; show();
  }

  function show() {
    const { tour, i, spot, card } = active;
    const step = tour.steps[i];
    let el = null;
    try { el = step.selector ? document.querySelector(step.selector) : null; } catch { el = null; }
    const grp = el && el.closest('details');
    if (grp && !grp.open) grp.open = true;
    // phone: menu items sit in the closed slide-in menu – open it for this step, close it again when the step is elsewhere
    const inSide = !!(el && el.closest('#side')), side = $('#side');
    if (side && inSide && !side.classList.contains('open') && side.getBoundingClientRect().right <= 1) {
      setSide(true); active.openedSide = true; return setTimeout(() => active && show(), 260);
    }
    if (side && !inSide && active.openedSide) { setSide(false); active.openedSide = false; }
    if (el) el.scrollIntoView({ block: 'center', behavior: 'instant' });
    const last = i === tour.steps.length - 1;
    card.innerHTML = `<h3>${esc(L(step.title))}</h3><p>${esc(L(step.body))}</p>
      <div class="row between"><div class="tour-dots">${tour.steps.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="row">${i > 0 ? '<button class="btn sm" data-b>Back</button>' : '<button class="btn ghost sm" data-s>Skip</button>'}
      <button class="btn primary sm" data-n>${last ? 'Done' : 'Next'}</button></div></div>`;
    $('[data-n]', card).onclick = () => go(1);
    $('[data-b]', card) && ($('[data-b]', card).onclick = () => go(-1));
    $('[data-s]', card) && ($('[data-s]', card).onclick = finish);
    requestAnimationFrame(() => {
      const cw = card.offsetWidth, ch = card.offsetHeight, vw = innerWidth, vh = innerHeight;
      if (!el || !el.getClientRects().length) {
        spot.className = 'tour-spot center'; spot.style.cssText = '';
        card.style.left = (vw - cw) / 2 + 'px'; card.style.top = Math.max(20, vh * 0.4 - ch / 2) + 'px';
        return;
      }
      const r = el.getBoundingClientRect(), pad = 6;
      spot.className = 'tour-spot';
      Object.assign(spot.style, { left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
      // place card: right, below, above or left – whichever fits
      let left, top;
      if (r.right + 16 + cw < vw) { left = r.right + 16; top = r.top; }
      else if (r.bottom + 16 + ch < vh) { left = r.left; top = r.bottom + 16; }
      else if (r.top - 16 - ch > 0) { left = r.left; top = r.top - 16 - ch; }
      else { left = r.left - 16 - cw; top = r.top; }
      card.style.left = Math.max(12, Math.min(vw - cw - 12, left)) + 'px';
      card.style.top = Math.max(12, Math.min(vh - ch - 12, top)) + 'px';
    });
  }

  function stop() {
    if (!active) return;
    if (active.openedSide) setSide(false);
    active.spot.remove(); active.card.remove();
    window.removeEventListener('keydown', active.onKey);
    window.removeEventListener('resize', active.onResize);
    active = null;
  }
  function finish() {
    if (active && !active.preview && !S.toursSeen.includes(active.tour.id)) {
      S.toursSeen.push(active.tour.id);
      POST(`/api/tours/${active.tour.id}/seen`).catch(() => {});
    }
    stop();
  }

  /* ----- element picker for the tour builder ----- */
  function pick(routeName, onPicked) {
    picking = { onPicked, returnHash: location.hash };
    if (currentRoute()[0] === routeName && currentRoute().length === 1) startPicker();
    else location.hash = '#/' + routeName;
  }
  function selectorFor(el) {
    const t = el.closest('[data-tour]');
    if (t) return `[data-tour="${t.dataset.tour}"]`;
    if (el.id) return '#' + CSS.escape(el.id);
    const parts = [];
    let n = el;
    while (n && n.id !== 'page' && n !== document.body && parts.length < 6) {
      let s = n.tagName.toLowerCase();
      const sib = [...(n.parentElement?.children || [])].filter(x => x.tagName === n.tagName);
      if (sib.length > 1) s += `:nth-of-type(${sib.indexOf(n) + 1})`;
      parts.unshift(s);
      if (n.parentElement?.id === 'page') { parts.unshift('#page'); break; }
      n = n.parentElement;
    }
    return parts.join(' > ');
  }
  function startPicker() {
    const p = picking;
    const bar = document.createElement('div'); bar.className = 'picker-bar';
    bar.innerHTML = `<span>Click the part of the page this step should point at</span><button class="btn sm">Cancel</button>`;
    const hl = document.createElement('div'); hl.className = 'picker-hl';
    document.body.append(bar, hl);
    const over = e => {
      if (bar.contains(e.target)) return;
      const r = e.target.getBoundingClientRect();
      Object.assign(hl.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    };
    const done = sel => {
      document.removeEventListener('mouseover', over, true);
      document.removeEventListener('click', click, true);
      bar.remove(); hl.remove();
      picking = null;
      location.hash = p.returnHash;
      setTimeout(() => p.onPicked(sel), 300);
    };
    const click = e => {
      if (bar.contains(e.target)) { e.preventDefault(); e.stopPropagation(); return done(null); }
      e.preventDefault(); e.stopPropagation();
      done(selectorFor(e.target));
    };
    document.addEventListener('mouseover', over, true);
    document.addEventListener('click', click, true);
  }

  return { afterRender, startForRoute, start, pick, invalidate, load };
})();
