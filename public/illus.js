// Pictures made from titles: a flat drawing that fits the words (German or English) and the title written on it.
// Used for every card, cover and thumbnail that has no uploaded photo. Original artwork, drawn in the browser.
(() => {
  const Y = '#F6C318', YD = '#E2AC0B', D = '#262626', W = '#FFFFFF', C = '#FAF5E8', S = '#EDE4CC', B = '#3A6FD8', R = '#E2553D', G = '#3BA55C', O = '#F08A24', L = '#9AA3AE';
  const F = 'font-family="Inter, Arial, Helvetica, sans-serif" font-weight="800"';
  
  // ---------- shapes ----------
  const rect = (x, y, w, h, f, r = 14, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${extra}/>`;
  const circ = (x, y, r, f, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${extra}/>`;
  const line = (x1, y1, x2, y2, s = D, w = 10) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;
  const pathS = (d, s = D, w = 10, f = 'none') => `<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const pathF = (d, f = D) => `<path d="${d}" fill="${f}"/>`;
  const txt = (x, y, s, size, f = D, anchor = 'middle') => `<text x="${x}" y="${y}" font-size="${size}" fill="${f}" text-anchor="${anchor}" ${F}>${s}</text>`;
  const g = (x, y, sc, inner) => `<g transform="translate(${x} ${y}) scale(${sc})">${inner}</g>`;
  const shadow = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.12}" fill="${D}" opacity="0.10"/>`;
  
  // ---------- objects (drawn around 0,0, roughly 200 wide) ----------
  const doc = (lines = 5, f = W) => rect(-80, -105, 160, 210, f, 12, `stroke="${D}" stroke-width="8"`) + Array.from({ length: lines }, (_, i) => line(-50, -65 + i * 30, i === lines - 1 ? 10 : 50, -65 + i * 30, L, 9)).join('');
  const invoice = (mark = '€') => doc(4) + circ(45, 70, 26, Y) + txt(45, 82, mark, 34);
  const card = (f = B, stripe = true) => rect(-110, -70, 220, 140, f, 16) + (stripe ? rect(-110, -40, 220, 26, D, 0) : '') + rect(-85, 15, 46, 34, Y, 6) + line(-20, 40, 70, 40, W, 9);
  const bed = (f = B) => rect(-120, -10, 240, 60, f, 10) + rect(-120, -70, 26, 150, D, 6) + rect(94, -30, 26, 110, D, 6) + rect(-88, -34, 70, 30, W, 12) + rect(-12, -22, 106, 16, Y, 8) + line(-110, 80, -110, 95, D, 12) + line(110, 80, 110, 95, D, 12);
  const clock = (h = 11, m = 0, f = W) => { const ha = (h % 12 + m / 60) * 30 - 90, ma = m * 6 - 90, rad = a => a * Math.PI / 180;
    return circ(0, 0, 100, f, `stroke="${D}" stroke-width="12"`) + Array.from({ length: 12 }, (_, i) => { const a = rad(i * 30); return line(Math.cos(a) * 78, Math.sin(a) * 78, Math.cos(a) * 88, Math.sin(a) * 88, D, 6); }).join('')
      + line(0, 0, Math.cos(rad(ha)) * 50, Math.sin(rad(ha)) * 50, D, 12) + line(0, 0, Math.cos(rad(ma)) * 72, Math.sin(rad(ma)) * 72, R, 8) + circ(0, 0, 10, D); };
  const cup = () => pathF('M-60 -40 H60 V20 A50 50 0 0 1 -60 20 Z', W) + pathS('M-60 -40 H60 V20 A60 60 0 0 1 -60 20 Z', D, 9) + pathS('M60 -20 a26 26 0 0 1 0 50', D, 10) + pathS('M-25 -65 q10 -15 0 -30 M10 -65 q10 -15 0 -30', L, 7) + rect(-90, 72, 180, 14, D, 7);
  const croissant = () => pathF('M-90 20 Q-80 -50 0 -55 Q80 -50 90 20 Q60 0 40 10 Q20 -20 0 -15 Q-20 -20 -40 10 Q-60 0 -90 20 Z', YD) + pathS('M-45 8 Q-35 -25 -15 -30 M45 8 Q35 -25 15 -30', D, 6);
  const plate = () => `<ellipse cx="0" cy="0" rx="130" ry="40" fill="${W}" stroke="${D}" stroke-width="8"/><ellipse cx="0" cy="-4" rx="85" ry="24" fill="${S}"/>`;
  const wine = () => pathF('M-40 -100 H40 Q45 -30 0 -10 Q-45 -30 -40 -100 Z', W) + pathS('M-40 -100 H40 Q45 -30 0 -10 Q-45 -30 -40 -100 Z', D, 8) + pathF('M-36 -60 H36 Q30 -25 0 -16 Q-30 -25 -36 -60 Z', R) + line(0, -10, 0, 70, D, 9) + line(-35, 75, 35, 75, D, 10);
  const cutlery = () => line(-30, -90, -30, 90, D, 11) + pathS('M-48 -90 V-40 Q-30 -25 -12 -40 V-90', D, 8) + pathS('M30 90 V-90 Q60 -60 50 0 H30', D, 11, D);
  const car = (f = B) => pathF('M-150 20 Q-150 -20 -110 -25 L-75 -75 Q-65 -85 -45 -85 H55 Q75 -85 85 -70 L115 -25 Q150 -20 150 20 V45 H-150 Z', f) + pathF('M-62 -70 H-5 V-28 H-95 Z M10 -70 H60 L88 -28 H10 Z', '#BFD3F7') + circ(-90, 48, 32, D) + circ(90, 48, 32, D) + circ(-90, 48, 12, L) + circ(90, 48, 12, L) + rect(118, -8, 24, 14, Y, 5);
  const sign = (s, f = B) => line(0, 0, 0, 170, D, 14) + rect(-70, -140, 140, 140, f, 18) + txt(0, -42, s, 110, W);
  const paw = (f = D) => circ(0, 25, 34, f) + circ(-42, -18, 16, f) + circ(-15, -42, 16, f) + circ(18, -42, 16, f) + circ(44, -16, 16, f);
  const tag = (s, f = Y) => pathF('M-100 -45 H60 L100 0 L60 45 H-100 Z', f) + circ(55, 0, 10, W) + txt(-25, 18, s, 50);
  const spray = () => rect(-40, -40, 80, 140, B, 16) + rect(-22, -80, 44, 44, D, 6) + pathF('M-22 -80 H40 V-62 H-22 Z', D) + rect(-25, 0, 50, 60, W, 6) + pathS('M70 -80 l30 -10 M70 -64 l36 0 M70 -48 l30 10', L, 6);
  const sparkle = (f = Y) => pathF('M0 -40 Q6 -6 40 0 Q6 6 0 40 Q-6 6 -40 0 Q-6 -6 0 -40 Z', f);
  const terminal = () => rect(-80, -120, 160, 240, D, 22) + rect(-60, -100, 120, 70, '#BFD3F7', 8) + txt(0, -52, '€', 40, D) + Array.from({ length: 9 }, (_, i) => rect(-55 + (i % 3) * 40, -10 + Math.floor(i / 3) * 38, 30, 28, i === 8 ? G : L, 6)).join('');
  const skyline = (f = D) => pathF('M-130 60 V20 L-110 10 V-10 H-70 V-30 L-50 -55 L-30 -30 V-10 H10 V-40 H25 V-60 L40 -75 L55 -60 V-40 H75 V-10 H100 V10 L130 20 V60 Z', f);
  const bus = () => rect(-110, -110, 220, 210, Y, 26) + rect(-90, -85, 180, 90, '#BFD3F7', 10) + rect(-70, -130, 140, 26, D, 8) + circ(-65, 45, 14, W) + circ(65, 45, 14, W) + rect(-30, 35, 60, 18, D, 6) + rect(-90, 100, 40, 30, D, 6) + rect(50, 100, 40, 30, D, 6);
  const ticket = (s = 'TICKET', f = G) => pathF('M-110 -55 H110 V-18 A18 18 0 0 0 110 18 V55 H-110 V18 A18 18 0 0 0 -110 -18 Z', f) + txt(0, 14, s, 38, W);
  const plus = (f = G) => circ(0, 0, 44, f) + line(-20, 0, 20, 0, W, 11) + line(0, -20, 0, 20, W, 11);
  const check = (f = G) => circ(0, 0, 44, f) + pathS('M-20 0 L-5 16 L22 -16', W, 11);
  const cross = (f = R) => circ(0, 0, 44, f) + line(-16, -16, 16, 16, W, 11) + line(16, -16, -16, 16, W, 11);
  const warn = (f = O) => pathF('M0 -60 L60 45 H-60 Z', f) + rect(-6, -25, 12, 42, D, 6) + circ(0, 30, 7, D);
  const qmark = (f = B) => circ(0, 0, 50, f) + txt(0, 22, '?', 64, W);
  const pencil = () => `<g transform="rotate(-40)">${rect(-12, -100, 24, 150, Y, 4)}${pathF('M-12 50 L0 80 L12 50 Z', D)}${rect(-12, -110, 24, 18, R, 4)}</g>`;
  const calendar = (mark = '', f = W) => rect(-100, -90, 200, 180, f, 16, `stroke="${D}" stroke-width="8"`) + rect(-100, -90, 200, 50, R, 16) + rect(-100, -60, 200, 20, R, 0) + line(-55, -110, -55, -75, D, 12) + line(55, -110, 55, -75, D, 12) + Array.from({ length: 6 }, (_, i) => rect(-75 + (i % 3) * 55, -20 + Math.floor(i / 3) * 50, 40, 32, S, 6)).join('') + (mark ? txt(0, 70, mark, 60) : '');
  const envelope = (f = W) => rect(-120, -75, 240, 150, f, 12, `stroke="${D}" stroke-width="8"`) + pathS('M-115 -68 L0 15 L115 -68', D, 8);
  const headset = () => pathS('M-70 20 V-10 A70 70 0 0 1 70 -10 V20', D, 14) + rect(-90, 0, 40, 70, B, 12) + rect(50, 0, 40, 70, B, 12) + pathS('M70 60 Q70 100 20 100', D, 8) + circ(12, 100, 10, D);
  const key = (f = Y) => circ(-60, 0, 42, f, `stroke="${D}" stroke-width="8"`) + circ(-60, 0, 14, D) + rect(-20, -10, 140, 20, f, 6, `stroke="${D}" stroke-width="8"`) + rect(80, 6, 14, 32, D, 3) + rect(104, 6, 14, 24, D, 3);
  const clipboard = () => rect(-90, -110, 180, 230, YD, 14) + rect(-75, -90, 150, 195, W, 6) + rect(-40, -125, 80, 34, D, 10) + Array.from({ length: 4 }, (_, i) => pathS(`M-55 ${-55 + i * 40} l10 10 l18 -18`, G, 7) + line(-10, -50 + i * 40, 55, -50 + i * 40, L, 8)).join('');
  const plug = () => rect(-40, -30, 80, 70, D, 12) + line(-18, -30, -18, -65, D, 12) + line(18, -30, 18, -65, D, 12) + pathS('M0 40 Q0 90 60 90', D, 12);
  const socket = () => rect(-50, -50, 100, 100, W, 18, `stroke="${D}" stroke-width="8"`) + rect(-25, -15, 12, 30, D, 4) + rect(13, -15, 12, 30, D, 4);
  const person = (f = B, hf = '#F2C9A0') => circ(0, -70, 34, hf) + pathF('M-55 70 V0 Q-55 -30 -25 -30 H25 Q55 -30 55 0 V70 Z', f);
  const people = (n = 3) => [[-120, 20, B], [120, 20, G], [0, 0, R], [-60, 40, O], [60, 40, D]].slice(0, n).map(([x, y, f]) => g(x, y, 0.9, person(f))).join('');
  const door = (f = B) => rect(-70, -130, 140, 260, f, 8) + rect(-80, 130, 160, 12, D, 4) + circ(45, 10, 9, Y);
  const suitcase = (f = R) => rect(-75, -60, 150, 130, f, 16) + rect(-35, -90, 70, 34, 'none', 10, `stroke="${D}" stroke-width="10"`) + line(-40, -60, -40, 70, D, 8) + line(40, -60, 40, 70, D, 8) + circ(-50, 82, 11, D) + circ(50, 82, 11, D);
  const arrow = (dir = 'right', f = D, w = 14) => ({ right: pathS('M-60 0 H60 M30 -30 L60 0 L30 30', f, w), up: pathS('M0 60 V-60 M-30 -30 L0 -60 L30 -30', f, w), left: pathS('M60 0 H-60 M-30 -30 L-60 0 L-30 30', f, w) })[dir];
  const undo = (f = D) => pathS('M-50 -20 H30 A45 45 0 0 1 30 70 H-20', f, 16) + pathS('M-20 -55 L-55 -20 L-20 15', f, 16);
  const coins = () => [0, 1, 2].map(i => `<ellipse cx="0" cy="${40 - i * 28}" rx="70" ry="22" fill="${Y}" stroke="${D}" stroke-width="7"/>`).join('') + txt(0, -38, '€', 30);
  const printer = () => rect(-110, -40, 220, 110, D, 16) + rect(-70, -110, 140, 80, W, 6, `stroke="${D}" stroke-width="7"`) + rect(-70, 30, 140, 110, W, 6, `stroke="${D}" stroke-width="7"`) + line(-45, 70, 45, 70, L, 8) + line(-45, 100, 20, 100, L, 8) + circ(80, -10, 9, G);
  const shield = (f = B) => pathF('M0 -110 L90 -75 V0 Q90 80 0 115 Q-90 80 -90 0 V-75 Z', f) + rect(-35, -15, 70, 60, W, 10) + pathS('M-20 -15 V-35 A20 20 0 0 1 20 -35 V-15', W, 10);
  const drawer = () => rect(-140, -70, 280, 140, D, 16) + rect(-120, -50, 240, 70, '#4A4A4A', 8) + [-80, -20, 40, 95].map(x => rect(x - 22, -44, 44, 56, x > 60 ? Y : '#8FBF7F', 4)).join('') + rect(-40, 35, 80, 14, Y, 7);
  const keycap = (s, w = 110) => rect(-w / 2, -50, w, 100, W, 16, `stroke="${D}" stroke-width="8"`) + rect(-w / 2 + 8, 34, w - 16, 10, S, 4) + txt(0, 16, s, 44);
  const bubble = (s, f = B, flip = false) => pathF(`M-100 -60 H100 Q120 -60 120 -40 V30 Q120 50 100 50 H${flip ? 50 : -20} L${flip ? 70 : -50} 90 L${flip ? 30 : -40} 50 H-100 Q-120 50 -120 30 V-40 Q-120 -60 -100 -60 Z`, f) + txt(0, 10, s, 54, W);
  const chart = () => doc(0) + rect(-55, 10, 26, 60, B, 4) + rect(-15, -30, 26, 100, Y, 4) + rect(25, -60, 26, 130, G, 4) + line(-60, 75, 60, 75, D, 7) + line(-50, -75, 30, -75, L, 8);
  const note = (f = Y) => pathF('M-90 -90 H90 V50 L50 90 H-90 Z', f) + pathF('M50 90 V50 H90 Z', YD) + line(-60, -50, 55, -50, D, 8) + line(-60, -15, 55, -15, D, 8) + line(-60, 20, 20, 20, D, 8);
  const broom = () => line(0, -120, 0, 40, '#8B5A2B', 12) + pathF('M-50 40 H50 L70 120 H-70 Z', Y) + [-45, -15, 15, 45].map(x => line(x, 60, x * 1.25, 115, YD, 5)).join('');
  const grid = (cols = 6, rows = 4, fills = [B, Y, G, S]) => Array.from({ length: cols * rows }, (_, i) => rect(-150 + (i % cols) * 50, -100 + Math.floor(i / cols) * 50, 44, 44, fills[(i * 7 + Math.floor(i / cols)) % fills.length], 6)).join('');
  const bars = () => rect(-160, -110, 320, 220, W, 14, `stroke="${D}" stroke-width="8"`) + line(-160, -70, 160, -70, D, 5) + line(-100, -110, -100, 110, D, 5) + [[-80, -45, 120, B], [-20, 0, 150, G], [-90, 45, 80, Y], [10, 80, 110, R]].map(([x, y, w, f]) => rect(x, y - 14, w, 28, f, 8)).join('');
  const table = () => `<ellipse cx="0" cy="20" rx="150" ry="55" fill="#B07A4A"/><ellipse cx="0" cy="12" rx="150" ry="55" fill="#C99566"/>` + [[-150, -30], [-60, -60], [60, -60], [150, -30], [-150, 70], [150, 70]].map(([x, y]) => rect(x - 22, y - 22, 44, 44, B, 10)).join('');
  const flipchart = () => line(-50, 60, -70, 150, D, 10) + line(50, 60, 70, 150, D, 10) + rect(-80, -120, 160, 180, W, 8, `stroke="${D}" stroke-width="8"`) + rect(-90, -130, 180, 20, D, 6) + pathS('M-50 30 L-15 -10 L15 10 L50 -40', B, 10);
  const scissors = () => circ(-30, 60, 22, 'none', `stroke="${R}" stroke-width="12"`) + circ(30, 60, 22, 'none', `stroke="${R}" stroke-width="12"`) + line(-18, 42, 40, -80, D, 12) + line(18, 42, -40, -80, D, 12);
  const magnifier = () => circ(-15, -15, 55, '#DDE8FB', `stroke="${D}" stroke-width="14"`) + line(25, 25, 80, 80, D, 22);
  const list = (n = 5) => rect(-90, -115, 180, 230, W, 12, `stroke="${D}" stroke-width="8"`) + Array.from({ length: n }, (_, i) => circ(-55, -75 + i * 38, 9, i % 2 ? Y : B) + line(-35, -75 + i * 38, 60, -75 + i * 38, L, 8)).join('');
  const moon = (f = Y) => pathF('M30 -70 A75 75 0 1 0 70 40 A60 60 0 1 1 30 -70 Z', f);
  const building = () => rect(-150, -140, 300, 280, W, 8, `stroke="${D}" stroke-width="8"`) + rect(-150, -170, 300, 40, Y, 8) + txt(0, -138, 'HOTEL', 30) + Array.from({ length: 12 }, (_, i) => rect(-120 + (i % 4) * 65, -110 + Math.floor(i / 4) * 65, 44, 44, '#BFD3F7', 6)).join('') + rect(-35, 70, 70, 70, D, 6);
  const monitor = () => rect(-170, -120, 340, 220, D, 16) + rect(-155, -105, 310, 190, W, 6) + rect(-155, -105, 310, 30, B, 6) + rect(-140, -60, 90, 130, S, 6) + Array.from({ length: 4 }, (_, i) => line(-30, -50 + i * 32, 130, -50 + i * 32, L, 8)).join('') + rect(-30, 100, 60, 30, D, 0) + rect(-80, 128, 160, 14, D, 7);
  const bell = () => pathF('M-110 40 A110 110 0 0 1 110 40 Z', Y) + rect(-130, 40, 260, 22, D, 8) + rect(-10, -90, 20, 25, D, 6) + pathS('M-60 0 A70 70 0 0 1 -20 -50', W, 9);
  const cap = () => pathF('M0 -90 L160 -30 L0 30 L-160 -30 Z', D) + pathF('M-90 0 V60 Q0 110 90 60 V0 L0 30 Z', '#3A3A3A') + line(130, -30, 130, 50, Y, 8) + circ(130, 58, 12, Y);
  const signature = () => pathS('M-80 40 q20 -50 35 0 t35 -10 t30 5 q15 -20 35 0', B, 7);
  const wallet = (f = B) => rect(-80, -55, 160, 110, f, 16) + rect(20, -20, 70, 40, D, 12) + circ(45, 0, 8, Y);
  const dash = () => rect(-160, -110, 320, 220, W, 14, `stroke="${D}" stroke-width="8"`) + [[R, -60], [R, -15], [O, 30], [O, 75]].map(([f, y]) => circ(-120, y, 15, f) + line(-90, y, 120, y, L, 9)).join('') + rect(-160, -110, 320, 30, D, 14);
  const hotelbell = bell;
  

  const scene = (...parts) => parts.map(([fn, x = 600, y = 330, s = 1]) => g(x, y, s, fn)).join('');
  const L1 = (o, s = 1.25) => [o, 600, 330, s], LL = (o, s = 1) => [o, 470, 330, s], RR = (o, s = 0.9) => [o, 760, 340, s], BADGE = (o, s = 1.1) => [o, 790, 205, s];
  
  const PICS = {
    glance: scene(LL(building(), 0.95), RR(clock(11, 0), 0.9), BADGE(qmark(B), 0.9)),
    checkinout: scene(LL(clock(11, 0), 1.1), RR(suitcase(), 1), BADGE(tag('20 €'), 0.7)),
    food: scene(LL(cup(), 1.1), RR(wine(), 1), [cutlery(), 900, 330, 0.8]),
    parkdog: scene(LL(car(), 0.95), [sign('P'), 790, 330, 0.8], [paw(), 920, 420, 0.6]),
    cleaning: scene(LL(bed(), 1.05), RR(spray(), 0.95), [sparkle(), 900, 200, 1]),
    paycheckin: scene(LL(terminal(), 1.05), RR(card(), 0.85), BADGE(check(), 0.8)),
    salzcard: scene(L1(card(Y, false), 1.5), [skyline(D), 600, 300, 1.25], [txt(0, 0, 'SALZBURG CARD', 26), 600, 395, 1]),
    verkehr: scene(LL(bus(), 1), RR(ticket('GÄSTE'), 0.95)),
    breakfastadd: scene(LL(plate(), 1), [croissant(), 470, 300, 0.9], RR(cup(), 0.9), BADGE(plus(), 0.9)),
    fullstay: scene(LL(calendar(), 1), RR(invoice(), 1), [arrow('right', D, 12), 630, 330, 0.5]),
    invoiceaddr: scene(L1(invoice(), 1.3), [pencil(), 720, 300, 1]),
    aftercheckout: scene(LL(clock(11, 0), 1), RR(card(), 0.85), BADGE(check(), 0.9)),
    outage: scene(LL(clipboard(), 1), RR(key(), 0.85), [plug(), 820, 190, 0.55], [cross(), 900, 190, 0.5]),
    reporterr: scene(LL(envelope(), 1), RR(warn(), 1.2)),
    reportshiji: scene(LL(envelope(), 1), RR(headset(), 1)),
    roomrate: scene(LL(bed(), 1), RR(tag('€'), 0.9)),
    roomtypes: scene([bed(B), 380, 360, 0.7], [bed(G), 600, 360, 0.85], [bed(R), 840, 360, 1]),
    roomcodes: scene(LL(door(), 1), RR(tag('KCL'), 1)),
    rateplans: scene([tag('RO'), 600, 210, 0.9], [tag('BB'), 600, 330, 0.9], [tag('HB'), 600, 450, 0.9]),
    ratetypes: scene(LL(calendar(), 1), [tag('FLEX'), 790, 270, 0.75], [tag('NRF', R), 790, 400, 0.75]),
    refund: scene(LL(coins(), 1.2), RR(undo(), 1)),
    depositrecip: scene(LL(invoice(), 1.05), RR(person(), 0.9), BADGE(cross(), 0.7)),
    eodcolours: scene(L1(dash(), 1.2)),
    sleep: scene(LL(bed(), 1), RR(moon(), 1), BADGE(qmark(), 0.7)),
    signing: scene(LL(doc(4), 1.1), [signature(), 470, 350, 0.8], RR(pencil(), 0.9)),
    status: scene([circ(0, 0, 50, G), 420, 330], [circ(0, 0, 50, Y), 540, 330], [circ(0, 0, 50, R), 660, 330], [circ(0, 0, 50, B), 780, 330], [circ(0, 0, 50, L), 900, 330]),
    walkin: scene(LL(door(), 1), RR(person(G), 1.1), [arrow('left', D, 12), 640, 470, 0.5]),
    roomplanner: scene(L1(bars(), 1.2)),
    undocheckin: scene(LL(key(), 1), RR(undo(), 1.2)),
    addcharge: scene(LL(invoice('P'), 1.05), RR(plus(), 1.3)),
    takepay: scene(LL(coins(), 1.2), RR(card(), 0.9)),
    printinv: scene(L1(printer(), 1.2)),
    checkouts: scene(LL(door(), 1), RR(suitcase(), 1.1), [arrow('right', D, 12), 620, 470, 0.5]),
    cancel: scene(L1(calendar(), 1.15), [cross(), 700, 240, 0.9]),
    noshow: scene(LL(bed(), 1), RR(clock(23, 0), 0.8), BADGE(qmark(R), 0.7)),
    gdpr: scene(LL(shield(), 1.1), RR(person(), 1)),
    shiftend: scene(L1(drawer(), 1.25), [moon(), 820, 180, 0.6]),
    shortcuts: scene([keycap('Ctrl', 140), 430, 330], [keycap('F3'), 600, 330], [keycap('Enter', 170), 790, 330]),
    glossary: scene([bubble('DE', B), 480, 290, 0.95], [bubble('EN', R, true), 740, 380, 0.95]),
    reports: scene(L1(chart(), 1.3)),
    upgrade: scene(LL(bed(), 1), RR(arrow('up', G, 22), 1.2), [sparkle(), 880, 200, 0.9]),
    hknote: scene(LL(note(), 1.1), RR(broom(), 1)),
    groupconfirm: scene([people(3), 520, 340, 0.9], RR(envelope(), 0.7), BADGE(check(), 0.8)),
    groupquick: scene([people(3), 520, 340, 0.9], RR(pathF('M10 -100 L-50 10 H0 L-15 100 L55 -15 H5 Z', Y), 1.1)),
    groupblock: scene([grid(5, 4), 520, 330, 0.95], [plus(), 820, 270, 0.9], [circ(0, 0, 44, R) + line(-20, 0, 20, 0, W, 11), 820, 400, 0.9]),
    groupcheckin: scene([people(3), 500, 340, 0.85], [key(), 820, 290, 0.6], [key(B), 820, 400, 0.6]),
    whopays: scene([wallet(B), 450, 330, 1], [wallet(G), 770, 330, 1], [txt(0, 0, '€', 90), 610, 360, 1]),
    groupbills: scene([doc(4), 450, 350, 0.95], [doc(4), 500, 330, 0.95], RR(magnifier(), 1)),
    meeting: scene(LL(table(), 1), RR(flipchart(), 0.95)),
    meetingq: scene(LL(flipchart(), 1), RR(qmark(), 1.2)),
    groupcoprep: scene(LL(list(), 1), RR(moon(), 1)),
    groupco: scene([suitcase(R), 450, 360, 0.9], [suitcase(B), 600, 360, 1], [suitcase(G), 750, 360, 0.9]),
    cutoff: scene(LL(calendar(), 1), RR(scissors(), 1.1)),
    contract: scene(LL(doc(5), 1.1), [signature(), 470, 380, 0.8], RR(pencil(), 0.9)),
    gridlist: scene([grid(4, 4), 470, 330, 0.9], RR(list(), 0.9)),
    namelist: scene(LL(list(), 1.05), RR(magnifier(), 1)),
    answerkey: scene(LL(clipboard(), 1), RR(key(), 0.85)),
    // course covers
    'course-house': scene(L1(building(), 1.05), [bell(), 880, 420, 0.6]),
    'course-pms': scene(L1(monitor(), 1.2)),
    'course-desk': scene(LL(bell(), 1), RR(key(), 0.9)),
    'course-groups': scene([people(5), 600, 340, 1.1]),
    examhow: scene(LL(clipboard(), 1), RR(clock(1, 30), 0.85)),
    exampractice: scene(LL(monitor(), 0.8), RR(person(G), 1), BADGE(check(), 0.8)),
    'course-exam': scene(L1(cap(), 1.3), [check(), 820, 200, 0.9]),
  };

  // pictures for things that are not in the template content (a hotel's own pages, checklists, steps)
  Object.assign(PICS, {
    book: scene(LL(doc(5), 1.05), RR(pencil(), 0.9), [sparkle(), 860, 200, 0.8]),
    checklist: scene(L1(clipboard(), 1.15)),
    welcome: scene(LL(building(), 0.95), RR(bell(), 0.8)),
    buddy: scene([person(B), 500, 350, 1.05], [person(G), 700, 350, 1.05], [bubble('Hi!', R, true), 830, 180, 0.6]),
    phone: scene(L1(headset(), 1.25)),
    talk: scene([bubble('…', B), 490, 290, 0.95], [bubble('!', G, true), 740, 380, 0.95]),
    safety: scene(LL(shield(G), 1.05), RR(warn(), 1.2)),
    quality: scene([sparkle(), 480, 330, 1.6], [sparkle(Y), 680, 260, 1.1], [sparkle(YD), 760, 410, 0.9]),
    video: scene(L1(monitor(), 1.1), [pathF('M-30 -40 L45 0 L-30 40 Z', Y), 600, 320, 1.2]),
    practice: scene(LL(monitor(), 0.85), RR(keycap('F3'), 0.9)),
    pictures: scene(LL(monitor(), 0.85), RR(magnifier(), 1)),
    housekeeping: scene(LL(bed(), 1), RR(broom(), 0.95)),
    kitchen: scene(LL(plate(), 1), RR(cutlery(), 1)),
    task: scene(LL(list(), 1), BADGE(check(), 0.8), RR(pencil(), 0.8)),
    availability: scene(LL(calendar(), 1), RR(bars(), 0.6)),
    reservation: scene(LL(calendar(), 1.05), RR(plus(), 1.2)),
    checkin: scene(LL(bell(), 0.9), RR(key(), 0.85), [person(G), 600, 330, 0.7]),
    staychange: scene(LL(calendar(), 1), RR(arrow('right', G, 18), 1.1), [bed(), 900, 400, 0.5]),
    invoice: scene(LL(invoice(), 1.1), RR(magnifier(), 0.95)),
    shiftstart: scene(LL(clock(7, 0), 1), RR(key(), 0.85)),
    nightaudit: scene(LL(moon(), 1.1), RR(chart(), 0.95)),
    keycard: scene(LL(card(D), 0.95), RR(key(), 0.9)),
    note: scene(LL(note(), 1.05), RR(pencil(), 0.9)),
    alert: scene(LL(bell(), 1), RR(warn(R), 1.1)),
    babybed: scene(LL(bed(G), 0.8), RR(plus(), 1.1)),
    offer: scene(LL(calendar(), 1), RR(tag('€'), 0.9)),
    groupfind: scene([people(3), 500, 340, 0.85], RR(magnifier(), 0.9)),
    groupnew: scene([people(3), 500, 340, 0.85], RR(plus(), 1.1)),
    grouprooms: scene([people(3), 480, 340, 0.8], RR(bed(), 0.7)),
    groupedit: scene([grid(4, 4), 480, 330, 0.9], RR(pencil(), 1)),
    grouproute: scene(LL(invoice(), 1), RR(arrow('right', B, 18), 1), [people(2), 900, 380, 0.5]),
    meetingfind: scene(LL(table(), 0.9), RR(magnifier(), 0.9)),
    eventdetails: scene(LL(flipchart(), 1), RR(list(), 0.85)),
    eventrev: scene(LL(flipchart(), 1), RR(coins(), 1.1)),
    final: scene(LL(printer(), 1), RR(check(), 1.1)),
    ask: scene(LL(qmark(B), 1.3), RR(bubble('!', G, true), 0.8)),
    drawer: scene(L1(drawer(), 1.15), BADGE(key(), 0.5)),
    filter: scene(LL(bars(), 0.8), RR(pathF('M-80 -70 H80 L20 10 V70 L-20 90 V10 Z', B), 1)),
    assign: scene(LL(bed(), 0.95), RR(key(B), 0.85), BADGE(check(), 0.7)),
    groupavail: scene([people(3), 480, 340, 0.8], RR(calendar(), 0.75)),
    availcheck: scene(LL(calendar(), 1), RR(magnifier(), 0.9)),
    child: scene([person(B), 520, 330, 1.1], [person(G), 680, 380, 0.65], [plus(), 820, 220, 0.8]),
  });

  // which picture fits a title: the first rule whose words appear (German or English)
  const RULES = [
    [/startest du deine schicht|start your shift/, 'shiftstart'], [/night audit|nachtaudit/, 'nightaudit'], [/meldest du dich an der kasse|sign in to the cashier|log in to the cashier/, 'drawer'],
    [/findest du eine meeting|find a meeting/, 'meetingfind'], [/eventdetails|event details/, 'eventdetails'], [/event-umsatz|event revenue/, 'eventrev'],
    [/legst du eine aufgabe an|create a task/, 'task'], [/liest du den zimmerplaner|read the room planner/, 'roomplanner'], [/filterst|filter/, 'filter'],
    [/anreisen zimmer zu|assign rooms to today/, 'assign'], [/verfügbarkeit für gruppen|availability for groups/, 'groupavail'], [/nächsten wochen|next weeks/, 'availability'], [/verfügbarkeit|availability/, 'availcheck'],
    [/kind oder baby|child or baby/, 'child'], [/zimmer grid|room grid/, 'groupblock'], [/grid für viele nächte|grid for many nights/, 'groupedit'],
    [/fehler an shiji|error to shiji/, 'reportshiji'], [/fehler|report(ing)? an error/, 'reporterr'],
    [/ausfall|outage|shiji geht nicht|is down/, 'outage'], [/nach den check-outs|after the 11/, 'aftercheckout'],
    [/anzahlungsrechnung|deposit invoice|falsche empfänger|wrong recipient/, 'depositrecip'], [/teil der anzahlung|part of the deposit|erstatt|refund/, 'refund'],
    [/signing|signier|unterschr/, 'signing'], [/sleep discrepancy/, 'sleep'], [/rote und orange|red and orange|end-of-day-dashboard/, 'eodcolours'],
    [/frühstück als extra|breakfast as an add-on/, 'breakfastadd'], [/ganzen aufenthalt|full stay|tagesgebühr/, 'fullstay'],
    [/adresse auf einer rechnung|address on an invoice/, 'invoiceaddr'], [/leistung auf die rechnung|charge to a bill/, 'addcharge'],
    [/salzburg card/, 'salzcard'], [/salzburg.verkehr|feratel|ticket/, 'verkehr'], [/auf einen blick|at a glance/, 'glance'],
    [/late check-out|early check-in/, 'checkinout'], [/notiz für das housekeeping|note for housekeeping/, 'hknote'],
    [/zimmerreinigung|room cleaning|reinigung|cleaning/, 'cleaning'], [/zahlung beim check-in|payment at check-in/, 'paycheckin'],
    [/frühstück|breakfast|restaurant|\bbar\b/, 'food'], [/parken und hunde|parking and dogs|\bhund|\bdog/, 'parkdog'],
    [/zimmertyp und ratenplan|room type and rate plan/, 'roomrate'], [/zimmerkategorien|room types/, 'roomtypes'], [/zimmercodes|room codes/, 'roomcodes'],
    [/ratenpläne|rate plans/, 'rateplans'], [/arten von raten|types of rates/, 'ratetypes'], [/statuscodes|status codes/, 'status'],
    [/walk-in/, 'walkin'], [/upgrade|verlängerung|extension/, 'upgrade'], [/zimmerplan|room plan/, 'roomplanner'],
    [/check-out am vorabend|check-out the evening/, 'groupcoprep'], [/gruppe am abreisetag|group on departure/, 'groupco'],
    [/stichtag|cut-off/, 'cutoff'], [/vertrag|contract/, 'contract'], [/\bgrid\b/, 'gridlist'], [/namensliste|name list/, 'namelist'],
    [/bestätigst du eine gruppe|confirm a group/, 'groupconfirm'], [/schnelle gruppenbuchung|quick group/, 'groupquick'],
    [/kontingent|room block/, 'groupblock'], [/gruppe am anreisetag|group on arrival/, 'groupcheckin'], [/wer was zahlt|who pays/, 'whopays'],
    [/gruppenrechnung|group bills/, 'groupbills'], [/tagungsräum|meeting rooms/, 'meetingq'], [/meeting|event|tagung|veranstaltung|raumplaner/, 'meeting'],
    [/teilst du die rechnung|split the bill/, 'whopays'], [/findest du eine gruppe|find a group/, 'groupfind'], [/gruppenliste|group list/, 'gridlist'],
    [/gruppenbuchung an|create a group booking/, 'groupnew'], [/zimmer für eine gruppe|rooms for a group|zimmerliste|rooming/, 'grouprooms'],
    [/viele gruppenzimmer|many group rooms/, 'groupedit'], [/leistungen auf das gruppenkonto|charges to the group account/, 'grouproute'], [/gruppenkonto|group account/, 'groupbills'],
    [/verfügbarkeit|availability/, 'availability'], [/findest du eine meeting|find a meeting/, 'meetingfind'], [/eventdetails|event details/, 'eventdetails'], [/event-umsatz|event revenue/, 'eventrev'],
    [/rückgängig|\bundo\b/, 'undocheckin'], [/zahlung|payment|anzahlung|deposit/, 'takepay'], [/druck|print/, 'printinv'],
    [/check-out-arten|ways to check out|check-out|check out|abreise/, 'checkouts'], [/storn|cancel/, 'cancel'], [/no-show/, 'noshow'],
    [/gastprofil|guest profile|dsgvo|gdpr|datenschutz|data protection/, 'gdpr'], [/schicht|shift|kasse|cashier|tagesabschluss|end of day/, 'shiftend'],
    [/tastenkürzel|shortcut/, 'shortcuts'], [/begriffe|wörter|glossar|words|vokabel/, 'glossary'], [/bericht|report/, 'reports'],
    [/lösungen|answer key/, 'answerkey'], [/so läuft die prüfung|how the exam works/, 'examhow'], [/praxisteil|practical part/, 'exampractice'],
    [/prüfung|exam|quiz|\btest\b/, 'course-exam'], [/gruppe|group/, 'course-groups'], [/hotel-infos|house info/, 'course-house'],
    [/reservierung an|create a reservation|neue reservierung|new reservation/, 'reservation'], [/anreisen zimmer zu|assign rooms/, 'roomplanner'],
    [/checkst du einen gast ein|check in a guest|check a guest in/, 'checkin'], [/checkst du einen gast aus|check out a guest|check a guest out/, 'checkouts'],
    [/während des aufenthalts|during the stay/, 'staychange'], [/startest du deine schicht|start your shift/, 'shiftstart'],
    [/night audit|nachtaudit/, 'nightaudit'], [/proforma|endrechnung|final invoice/, 'final'], [/rechnung|invoice|\bbill|folio/, 'invoice'],
    [/schlüssel|\bkeys?\b|key card/, 'keycard'], [/alarm|alert/, 'alert'], [/babybett|baby|kind|child|cot/, 'babybed'],
    [/notiz|\bnote/, 'note'], [/aufgabe|\btask/, 'task'], [/preise für daten|offer|anbiet/, 'offer'], [/viele namen|many names/, 'namelist'],
    [/zimmer|room|bett|\bbed\b/, 'roomtypes'], [/check-in|schlüssel|\bkey|vip/, 'course-desk'], [/shiji|pms|daylight|system|üben|practi/, 'practice'],
    [/willkommen|welcome|erste[rn]? tag|first day|erste schicht|first shift|start/, 'welcome'], [/buddy|mentor|pat(e|in)\b|kolleg|colleague|team/, 'buddy'],
    [/telefon|phone|anruf|\bcall/, 'phone'], [/sicherheit|notfall|brand|feuer|fire|safety|emergency|erste hilfe|first aid/, 'safety'],
    [/5-sterne|5-star|qualität|quality|stern/, 'quality'], [/video/, 'video'], [/bild|picture|foto|photo|klick|click/, 'pictures'],
    [/gast|gäste|guest|beschwerde|complaint|feedback|sag|say|phrase|situation|scenario/, 'talk'], [/housekeeping|hausdame/, 'housekeeping'],
    [/küche|kitchen|f&b|service/, 'kitchen'], [/checkliste|checklist|liste|list/, 'checklist'], [/kurs|course|lern|learn|schulung|training/, 'course-exam'],
    [/aufgabe|task|to-?do/, 'task'], [/frage|question|\bask\b/, 'ask'],
  ];
  const pick = (...texts) => { for (const t of texts) { const x = String(t || '').toLowerCase(); if (!x) continue; const r = RULES.find(([re]) => re.test(x)); if (r) return r[1]; } return 'book'; };

  // the title as up to four lines on the left
  const wrap = (s, max) => { const out = []; let cur = ''; for (const w of String(s).split(/\s+/).filter(Boolean)) { if (cur && (cur + ' ' + w).length > max) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; } if (cur) out.push(cur); return out; };
  const TINTS = ['#F6C318', '#9DBCF2', '#9ED3A8', '#F5A98F'];
  const hash = s => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const enc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  /**
   * A picture made from a title: a drawing that fits the words, and (words !== false) the title written on it.
   * hint: more words to choose the drawing when the title alone does not decide (category, type).
   */
  function titleArt(title, { hint = '', words = true, cls = 'obx-svg' } = {}) {
    const name = pick(title, hint), tint = TINTS[hash(name + title) % TINTS.length];
    const bg = `<rect x="-400" y="-200" width="2000" height="1000" fill="${C}"/><circle cx="${words ? 1010 : 980}" cy="110" r="250" fill="${tint}" opacity="0.45"/><circle cx="120" cy="560" r="190" fill="${S}"/>`;
    if (!words || !String(title || '').trim()) return `<svg class="${cls} ta-svg" viewBox="0 0 1200 630" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${bg}<g transform="translate(600 330) scale(1.3) translate(-600 -330)">${PICS[name]}</g></svg>`;
    // words: real text over the drawing (fits any box); the drawing keeps to the right side
    return `<div class="${cls} ta-box" style="--ta-tint:${tint === '#F6C318' ? YD : tint}"><svg class="ta-svg" viewBox="0 0 1200 630" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">${bg}`
      + `<g transform="translate(900 315) scale(0.78) translate(-600 -330)">${PICS[name]}</g></svg><span class="ta-words">${enc(title)}</span></div>`;
  }
  window.titleArt = titleArt;
  window.titleArtName = pick;
})();
