// Compliance: mandatory-training pack, dated certificates, inspection report (PDF),
// quick lessons for phones, QR codes for workstations and the works-council privacy mode.
const PDFDocument = require('pdfkit');
const QRCode = require('qrcode');
const crypto = require('crypto');
const pack = require('./templates/compliance');
const { header, footer, ensureSpace, INK, MUTED, LINE } = require('./pdf');

const DAY = 864e5;
const P = (v, lang) => (v && typeof v === 'object') ? (v[lang] ?? v.de ?? v.en ?? '') : (v ?? '');
// pdfkit's built-in fonts only cover Latin-1/WinAnsi: drop what they can't draw (emoji, arrows)
const safe = s => String(s || '').replace(/[→]/g, '->').replace(/[^\x09\x0A\x0D\x20-\x7E -ÿ–—‘’“”„•…€]/g, '').trim();
const fmtD = (iso, lang) => iso ? new Date(iso).toLocaleDateString(lang === 'de' ? 'de-AT' : 'en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '–';
const addMonths = (iso, m) => { const d = new Date(iso); d.setMonth(d.getMonth() + m); return d.toISOString(); };

module.exports = function compliance(app, h) {
  const { db, save, id, now, auth, bad, str, can, langOf, userHere, publicUser } = h;
  const forDept = (item, u) => !(item.departments || []).length || (item.departments || []).includes(u.department);
  const staff = req => db().users.filter(u => u.active !== false && u.username !== '__system' && userHere(req.hotel, u));
  const privacy = () => ({ worksCouncil: false, retentionMonths: 0, minGroup: 5, ...(db().settings?.privacy || {}) });

  function status(u, c) {
    const p = db().progress.find(x => x.userId === u.id && x.courseId === c.id);
    const passedAt = p ? p.attempts.filter(a => a.passed).map(a => a.at).sort().pop() || null : null;
    const expiresAt = passedAt && c.validMonths ? addMonths(passedAt, c.validMonths) : null;
    const left = expiresAt ? new Date(expiresAt) - Date.now() : null;
    const st = !passedAt ? 'open' : left !== null && left < 0 ? 'expired' : left !== null && left < 60 * DAY ? 'expiring' : 'valid';
    return { courseId: c.id, required: forDept(c, u), passedAt, expiresAt, status: st };
  }
  const complianceCourses = () => db().courses.filter(c => c.published && c.compliance);

  /* ---------- install / update the pack ---------- */
  // The pack uses JUFA's department names; map them onto this hotel's own list (e.g. "Food & Beverage").
  const ALIAS = { Gastronomie: /gastro|f\s*&\s*b|food|restaurant|service|küche|kitchen|bar/i, Rezeption: /rezeption|front|reception|empfang/i, Housekeeping: /housekeeping|etage|hauswirtschaft|zimmer/i };
  function mapDep(dep) {
    const list = db().settings?.departments || [];
    if (!dep || list.includes(dep)) return dep;
    return list.find(x => ALIAS[dep] && ALIAS[dep].test(x)) || dep;
  }
  function install(adminId) {
    const d = db(), t = now(), added = { courses: 0, wiki: 0, paths: 0 };
    const byKey = new Map(d.courses.filter(c => c.key).map(c => [c.key, c]));
    const same = (a, b) => String(P(a, 'de')).trim().toLowerCase() === String(P(b, 'de')).trim().toLowerCase();
    for (const c of pack.courses()) {
      const twin = !byKey.has(c.key) && d.courses.find(x => !x.key && same(x.title, c.title));
      if (twin) { twin.key = c.key; byKey.set(c.key, twin); }
      if (byKey.has(c.key)) { const ex = byKey.get(c.key); if (c.compliance && !ex.compliance) ex.compliance = c.compliance; if (c.micro) ex.micro = true; continue; }
      const nc = { id: id('c'), createdAt: t, ...c, departments: (c.departments || []).map(mapDep), lessons: c.lessons.map(l => ({ id: id('l'), ...l })), exam: { ...c.exam, questions: c.exam.questions.map(q => ({ id: id('q'), ...q })) } };
      d.courses.push(nc); byKey.set(c.key, nc); added.courses++;
    }
    for (const w of pack.wiki()) if (!d.wiki.some(x => x.key === w.key || same(x.title, w.title))) { d.wiki.push({ id: id('w'), departments: [], updatedAt: t, updatedBy: adminId, ...w }); added.wiki++; }
    const step = (day, type, refId, text) => ({ id: id('s'), day, type, refId: refId || '', text: text || '' });
    for (const p of pack.paths({ id, step, c: k => byKey.get(k)?.id || '' })) {
      if (d.paths.some(x => x.track === p.track || same(x.name, p.name))) continue;
      d.paths.push({ ...p, department: mapDep(p.department) }); added.paths++;
    }
    return added;
  }
  app.post('/api/compliance/install', auth('settings.manage'), (req, res) => {
    if (req.isDemo) return bad(res, 'Not allowed', 403);
    const added = install(req.user.id); save(); res.json(added);
  });

  /* ---------- compliance matrix ---------- */
  function matrix(req) {
    const dep = str(req.query.department, 80);
    const courses = complianceCourses();
    const users = staff(req).filter(u => !dep || u.department === dep).sort((a, b) => (a.department || '').localeCompare(b.department || '') || a.name.localeCompare(b.name));
    return { courses, users, rows: users.map(u => ({ user: u, cells: courses.map(c => status(u, c)) })) };
  }
  app.get('/api/compliance', auth('reports.view', 'people.view'), (req, res) => {
    const { courses, rows } = matrix(req);
    const cnt = st => rows.reduce((n, r) => n + r.cells.filter(c => c.required && c.status === st).length, 0);
    res.json({
      courses: courses.map(c => ({ id: c.id, title: c.title, law: c.compliance.law, interval: c.compliance.interval, area: c.compliance.area, validMonths: c.validMonths || 0 })),
      rows: rows.map(r => ({ user: publicUser(r.user), cells: r.cells })),
      totals: { valid: cnt('valid'), expiring: cnt('expiring'), expired: cnt('expired'), open: cnt('open') },
      installed: pack.courses().filter(c => c.compliance).every(c => db().courses.some(x => x.key === c.key || (x.compliance && x.compliance.area === c.compliance.area))),
    });
  });

  /* ---------- inspection report (PDF) ---------- */
  app.get('/api/compliance/pdf', auth('reports.view', 'people.view'), (req, res) => {
    const lang = langOf(req.user), de = lang === 'de', L = (a, b) => (de ? a : b);
    const { courses, rows } = matrix(req);
    const s = db().settings || {};
    const doc = new PDFDocument({ size: 'A4', layout: 'landscape', margin: 50, bufferPages: true, info: { Title: L('Schulungsnachweis', 'Training record') } });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `${req.query.download ? 'attachment' : 'inline'}; filename="${L('Schulungsnachweis', 'training-record')}-${now().slice(0, 10)}.pdf"`);
    doc.pipe(res);
    const dep = str(req.query.department, 80);
    header(doc, s, L('Schulungsnachweis – Pflichtschulungen', 'Training record – mandatory trainings'),
      safe(`${L('Stand', 'As of')} ${fmtD(now(), lang)} · ${dep || L('Alle Abteilungen', 'All departments')} · ${L('erstellt von', 'created by')} ${req.user.name}`));
    const W = doc.page.width - 100, cols = [0.30, 0.20, 0.17, 0.17, 0.16].map(f => f * W);
    const ST = { valid: L('gültig', 'valid'), expiring: L('läuft bald ab', 'expires soon'), expired: L('ABGELAUFEN', 'EXPIRED'), open: L('OFFEN', 'NOT DONE') };
    const COL = { valid: '#0a7a3d', expiring: '#b45309', expired: '#b91c1c', open: '#b91c1c' };
    const row = (cells, bold, colorLast) => {
      ensureSpace(doc, 18);
      const y = doc.y; let x = 50;
      cells.forEach((v, i) => {
        doc.fillColor(i === cells.length - 1 && colorLast ? colorLast : INK).font(bold || (i === cells.length - 1 && colorLast && colorLast !== COL.valid) ? 'Helvetica-Bold' : 'Helvetica').fontSize(9)
          .text(safe(v), x + 3, y + 4, { width: cols[i] - 6, lineBreak: false, ellipsis: true });
        x += cols[i];
      });
      doc.moveTo(50, y + 17).lineTo(50 + W, y + 17).strokeColor(LINE).lineWidth(0.6).stroke();
      doc.y = y + 18; doc.x = 50;
    };
    if (!courses.length) doc.fillColor(MUTED).fontSize(11).text(L('Noch keine Pflichtschulungen angelegt.', 'No mandatory trainings set up yet.'));
    for (const c of courses) {
      const list = rows.map(r => ({ u: r.user, st: r.cells[courses.indexOf(c)] })).filter(x => x.st.required);
      ensureSpace(doc, 80);
      doc.moveDown(0.6);
      doc.fillColor(INK).font('Helvetica-Bold').fontSize(12).text(safe(P(c.title, lang)), 50);
      doc.fillColor(MUTED).font('Helvetica').fontSize(8.5).text(safe(`${L('Rechtsgrundlage', 'Legal basis')}: ${P(c.compliance.law, lang)} · ${L('Intervall', 'Interval')}: ${P(c.compliance.interval, lang)}${c.validMonths ? ` · ${L('Gültigkeit', 'Valid for')} ${c.validMonths} ${L('Monate', 'months')}` : ''}`), 50);
      const done = list.filter(x => x.st.status === 'valid' || x.st.status === 'expiring').length;
      doc.text(safe(`${L('Lerninhalte', 'Topics')}: ${(c.lessons || []).map(l => P(l.title, lang)).join(' · ')}`), 50);
      doc.fillColor(INK).font('Helvetica-Bold').text(`${done} / ${list.length} ${L('gültig geschult', 'validly trained')}`, 50);
      doc.moveDown(0.3);
      row([L('Name', 'Name'), L('Abteilung', 'Department'), L('Abgeschlossen am', 'Completed on'), L('Gültig bis', 'Valid until'), L('Status', 'Status')], true);
      for (const x of list) row([x.u.name, x.u.department || '–', fmtD(x.st.passedAt, lang), x.st.expiresAt ? fmtD(x.st.expiresAt, lang) : (x.st.passedAt ? L('unbefristet', 'no expiry') : '–'), ST[x.st.status]], false, COL[x.st.status]);
      if (!list.length) doc.fillColor(MUTED).font('Helvetica').fontSize(9).text(L('Niemand in dieser Auswahl muss diese Schulung machen.', 'Nobody in this selection needs this training.'), 50);
    }
    ensureSpace(doc, 90);
    doc.moveDown(1.5);
    doc.fillColor(MUTED).font('Helvetica').fontSize(8.5).text(L('Nachweis: Online-Schulung mit abschließender Prüfung in HotelHub. Jede bestandene Prüfung ist mit Datum gespeichert; Einzelzertifikate können je Person erzeugt werden.', 'Evidence: online training with a final exam in HotelHub. Every passed exam is stored with its date; individual certificates can be created per person.'), 50, doc.y, { width: W });
    doc.moveDown(2.2);
    const y = doc.y;
    doc.moveTo(50, y).lineTo(280, y).strokeColor('#888').lineWidth(0.8).stroke();
    doc.moveTo(W - 180, y).lineTo(W + 50, y).stroke();
    doc.fontSize(8).text(L('Ort, Datum', 'Place, date'), 50, y + 4).text(L('Unterschrift Betriebsleitung', 'Signature of management'), W - 180, y + 4);
    footer(doc, safe(`${s.hotelName || 'Hotel'} · ${L('Schulungsnachweis', 'Training record')} · ${fmtD(now(), lang)}`), { page: (a, b) => L(`Seite ${a} von ${b}`, `Page ${a} of ${b}`) });
    doc.end();
  });

  /* ---------- certificates ---------- */
  app.get('/api/certificates/:courseId', auth(), (req, res) => {
    const uid = req.query.userId || req.user.id;
    if (uid !== req.user.id && !can(req.user, 'people.view', 'reports.view')) return bad(res, 'You do not have permission for this', 403);
    const u = db().users.find(x => x.id === uid);
    const c = db().courses.find(x => x.id === req.params.courseId.replace(/\.pdf$/, ''));
    if (!u || !c || (u.id !== req.user.id && !userHere(req.hotel, u))) return bad(res, 'Not found', 404);
    const st = status(u, c);
    if (!st.passedAt) return bad(res, 'This course has not been passed yet', 400);
    const lang = req.query.lang === 'en' || req.query.lang === 'de' ? req.query.lang : langOf(req.user), de = lang === 'de', L = (a, b) => (de ? a : b);
    const s = db().settings || {}, accent = /^#[0-9a-f]{6}$/i.test(s.accent || '') ? s.accent : '#4f46e5';
    const no = 'HH-' + crypto.createHash('sha1').update(u.id + '|' + c.id + '|' + st.passedAt).digest('hex').slice(0, 8).toUpperCase();
    const doc = new PDFDocument({ size: 'A4', layout: 'landscape', margin: 0, info: { Title: L('Zertifikat', 'Certificate') + ' – ' + safe(P(c.title, lang)) } });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `${req.query.download ? 'attachment' : 'inline'}; filename*=UTF-8''${encodeURIComponent(L('Zertifikat', 'Certificate') + ' ' + u.name + ' - ' + safe(P(c.title, lang)) + '.pdf')}`);
    doc.pipe(res);
    const Wd = doc.page.width, Ht = doc.page.height;
    doc.rect(18, 18, Wd - 36, Ht - 36).lineWidth(3).strokeColor(accent).stroke();
    doc.rect(26, 26, Wd - 52, Ht - 52).lineWidth(0.8).strokeColor(accent).stroke();
    const center = (text, y, font, size, color, opts = {}) => doc.fillColor(color).font(font).fontSize(size).text(safe(text), 70, y, { width: Wd - 140, align: 'center', ...opts });
    center(s.hotelName || 'Hotel', 62, 'Helvetica', 12, MUTED);
    center(c.compliance ? L('ZERTIFIKAT', 'CERTIFICATE') : L('TEILNAHMEBESTÄTIGUNG', 'CERTIFICATE OF COMPLETION'), 96, 'Helvetica-Bold', 30, accent, { characterSpacing: 3 });
    center(L('Hiermit wird bestätigt, dass', 'This is to certify that'), 156, 'Helvetica', 12, MUTED);
    center(u.name, 178, 'Helvetica-Bold', 26, INK);
    center(L('die Schulung', 'has successfully completed the training'), 220, 'Helvetica', 12, MUTED);
    center(P(c.title, lang), 242, 'Helvetica-Bold', 18, INK);
    center(de ? 'mit abschließender Prüfung erfolgreich abgeschlossen hat.' : 'including the final exam.', doc.y + 6, 'Helvetica', 12, MUTED);
    let y = doc.y + 18;
    if (c.compliance) { center(`${L('Rechtsgrundlage', 'Legal basis')}: ${P(c.compliance.law, lang)}`, y, 'Helvetica', 9.5, INK); y = doc.y + 4; }
    const topics = (c.lessons || []).map(l => P(l.title, lang).replace(/^\d+\.\s*/, '')).join(' · ');
    if (topics) { center(`${L('Inhalte', 'Topics')}: ${topics}`, y, 'Helvetica', 9, MUTED); y = doc.y; }
    // facts row
    const facts = [[L('Abgeschlossen am', 'Completed on'), fmtD(st.passedAt, lang)], [L('Gültig bis', 'Valid until'), st.expiresAt ? fmtD(st.expiresAt, lang) : L('unbefristet', 'no expiry')], [L('Abteilung', 'Department'), u.department || '–'], [L('Zertifikat-Nr.', 'Certificate no.'), no]];
    const fy = Math.max(y + 22, 392), fw = (Wd - 160) / facts.length;
    facts.forEach(([k, v], i) => {
      doc.fillColor(MUTED).font('Helvetica').fontSize(8).text(k.toUpperCase(), 80 + i * fw, fy, { width: fw - 10, align: 'center' });
      doc.fillColor(INK).font('Helvetica-Bold').fontSize(12).text(safe(v), 80 + i * fw, fy + 12, { width: fw - 10, align: 'center' });
    });
    const sy = Ht - 92;
    doc.moveTo(110, sy).lineTo(330, sy).strokeColor('#999').lineWidth(0.8).stroke();
    doc.moveTo(Wd - 330, sy).lineTo(Wd - 110, sy).stroke();
    doc.fillColor(MUTED).font('Helvetica').fontSize(8.5).text(L('Ort, Datum', 'Place, date'), 110, sy + 5, { width: 220, align: 'center' })
      .text(L('Betriebsleitung / Schulungsverantwortliche:r', 'Management / training lead'), Wd - 330, sy + 5, { width: 220, align: 'center' });
    doc.fontSize(7.5).text(L(`Online-Schulung mit Prüfung über HotelHub. Erstellt am ${fmtD(now(), lang)}.`, `Online training with exam via HotelHub. Created on ${fmtD(now(), lang)}.`), 70, Ht - 52, { width: Wd - 140, align: 'center' });
    doc.end();
  });

  /* ---------- quick lessons (3–5 minutes) ---------- */
  const minutesOf = c => {
    const body = (c.lessons || []).map(l => P(l.body, 'de')).join(' ');
    const m = /⏱\s*(?:ca\.\s*)?(\d+)/.exec(body);
    return m ? Number(m[1]) : Math.max(2, Math.min(8, Math.round(body.split(/\s+/).length / 160) + 1));
  };
  app.get('/api/micro', auth('training.view', 'content.edit'), (req, res) => {
    const d = db();
    res.json(d.courses.filter(c => c.published && c.micro).map(c => {
      const p = d.progress.find(x => x.userId === req.user.id && x.courseId === c.id);
      return { id: c.id, title: c.title, description: c.description, departments: c.departments || [], minutes: minutesOf(c), questionCount: c.exam?.questions?.length || 0,
        passed: !!(p && p.attempts.some(a => a.passed)), started: !!(p && (p.lessonsDone.length || p.attempts.length)) };
    }));
  });

  /* ---------- QR codes for workstations ---------- */
  const REF = {
    course: { list: () => db().courses, link: x => '#/learning/' + x.id, kind: ['Lern-Häppchen / Kurs', 'Quick lesson / course'] },
    wiki: { list: () => db().wiki, link: x => '#/wiki/' + x.id, kind: ['Anleitung (Wiki)', 'How-to (wiki)'] },
    checklist: { list: () => db().checklists, link: x => '#/checklists/' + x.id, kind: ['Checkliste', 'Checklist'] },
    video: { list: () => db().videos || [], link: x => '#/videos/' + x.id, kind: ['Video', 'Video'] },
  };
  const baseOf = req => {
    const b = String(req.query.base || '');
    if (/^https?:\/\/[a-z0-9.\-]+(:\d+)?$/i.test(b)) return b;
    return (req.headers['x-forwarded-proto'] || req.protocol || 'https').split(',')[0] + '://' + req.headers.host;
  };
  const resolve = (req, lang) => String(req.query.refs || '').split(',').slice(0, 60).map(r => {
    const [type, rid] = r.split(':');
    const R = REF[type]; const x = R && R.list().find(y => y.id === rid);
    return x ? { title: P(x.title, lang) || P(x.name, lang), sub: x.micro ? `${minutesOf(x)} min` : '', kind: R.kind[lang === 'de' ? 0 : 1], url: baseOf(req) + '/' + R.link(x) } : null;
  }).filter(Boolean);
  function drawQr(doc, text, x, y, size) {
    const qr = QRCode.create(text, { errorCorrectionLevel: 'M' });
    const n = qr.modules.size, quiet = 2, cell = size / (n + quiet * 2);
    doc.rect(x, y, size, size).fill('#ffffff');
    doc.fillColor('#000000');
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.modules.get(r, c)) doc.rect(x + (c + quiet) * cell, y + (r + quiet) * cell, cell + 0.15, cell + 0.15);
    doc.fill();
  }
  app.get('/api/qr.svg', auth(), async (req, res) => {
    const text = String(req.query.text || '').slice(0, 600);
    if (!/^https?:\/\//.test(text)) return bad(res, 'Unknown link');
    res.setHeader('Content-Type', 'image/svg+xml');
    res.send(await QRCode.toString(text, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' }));
  });
  app.get('/api/qr/pdf', auth('content.edit', 'people.view', 'info.manage'), (req, res) => {
    const lang = langOf(req.user), L = (a, b) => (lang === 'de' ? a : b);
    const items = resolve(req, lang);
    if (!items.length) return bad(res, 'Choose at least one item');
    const s = db().settings || {}, accent = /^#[0-9a-f]{6}$/i.test(s.accent || '') ? s.accent : '#4f46e5';
    const doc = new PDFDocument({ size: 'A4', margin: 0, info: { Title: 'QR codes' } });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `inline; filename="qr-codes-${now().slice(0, 10)}.pdf"`);
    doc.pipe(res);
    const big = req.query.size === 'large';
    const perRow = big ? 1 : 2, perCol = big ? 1 : 3;
    const cw = (doc.page.width - 60) / perRow, ch = (doc.page.height - 60) / perCol;
    items.forEach((it, i) => {
      const k = i % (perRow * perCol);
      if (i && !k) doc.addPage();
      const x = 30 + (k % perRow) * cw, y = 30 + Math.floor(k / perRow) * ch;
      doc.roundedRect(x + 8, y + 8, cw - 16, ch - 16, 14).lineWidth(1).dash(4, { space: 4 }).strokeColor('#bbbbbb').stroke().undash();
      doc.rect(x + 8, y + 8, cw - 16, 8).fill(accent);
      const qs = big ? 330 : 150;
      doc.fillColor(MUTED).font('Helvetica-Bold').fontSize(big ? 13 : 8.5).text(safe(it.kind).toUpperCase(), x + 24, y + 28, { width: cw - 48, align: 'center', characterSpacing: 1 });
      doc.fillColor(INK).font('Helvetica-Bold').fontSize(big ? 26 : 14).text(safe(it.title), x + 24, doc.y + 4, { width: cw - 48, align: 'center', height: big ? 100 : 40, ellipsis: true });
      const qy = Math.max(doc.y + 8, y + (big ? 140 : 80));
      drawQr(doc, it.url, x + (cw - qs) / 2, qy, qs);
      doc.fillColor(INK).font('Helvetica').fontSize(big ? 15 : 9).text(safe(L('Mit der Handykamera scannen', 'Scan with your phone camera') + (it.sub ? ' · ' + it.sub : '')), x + 24, qy + qs + 8, { width: cw - 48, align: 'center' });
      doc.fillColor(MUTED).fontSize(big ? 10 : 7).text(safe(s.hotelName || ''), x + 24, doc.y + 2, { width: cw - 48, align: 'center' });
    });
    doc.end();
  });

  /* ---------- privacy / works council ---------- */
  app.get('/api/privacy', auth(), (req, res) => res.json(privacy()));
  app.put('/api/privacy', auth('settings.manage'), (req, res) => {
    if (req.isDemo) return bad(res, 'Not allowed', 403);
    const b = req.body || {};
    db().settings.privacy = { worksCouncil: !!b.worksCouncil, retentionMonths: Math.max(0, Math.min(120, Number(b.retentionMonths) || 0)), minGroup: Math.max(1, Math.min(50, Number(b.minGroup) || 5)), agreementNote: str(b.agreementNote, 1000), changedAt: now(), changedBy: req.user.name };
    sweep(); save(); res.json(privacy());
  });
  // Everything stored about me, as a download (GDPR Art. 15 / 20)
  app.get('/api/me/export', auth(), (req, res) => {
    const d = db(), uid = req.user.id;
    const out = {
      exportedAt: now(), user: publicUser(req.user),
      courses: d.progress.filter(p => p.userId === uid).map(p => ({ course: P(d.courses.find(c => c.id === p.courseId)?.title, 'de'), lessonsDone: p.lessonsDone.length, attempts: p.attempts.map(a => ({ at: a.at, score: a.score, passed: a.passed })) })),
      wikiRead: d.wikiReads.filter(r => r.userId === uid).map(r => ({ page: P(d.wiki.find(w => w.id === r.pageId)?.title, 'de'), at: r.at })),
      wikiFeedback: (d.wikiFeedback || []).filter(f => f.userId === uid).map(f => ({ page: P(d.wiki.find(w => w.id === f.pageId)?.title, 'de'), helpful: f.up, note: f.text || '', at: f.at })),
      myWords: (d.glossaryStars || []).filter(f => f.userId === uid).map(f => ({ word: P((d.glossary || []).find(g => g.id === f.termId)?.term, 'de'), at: f.at })),
      situationTraining: (d.scenarioRuns || []).filter(f => f.userId === uid).map(f => ({ story: P((d.scenarios || []).find(g => g.id === f.scenarioId)?.title, 'de'), score: f.score, at: f.at })),
      questionsAsked: (d.asks || []).filter(f => f.userId === uid).map(f => ({ to: f.to, at: f.createdAt, solved: !!f.solved, messages: f.msgs.map(m => ({ mine: m.userId === uid, text: m.text, at: m.at })) })),
      firstShiftSheetRead: req.user.survivalRead || '',
      fiveStarSelfChecks: (d.fiveStarChecks || []).filter(f => f.userId === uid).map(f => ({ moment: P(f.title, 'de'), at: f.at, stars: f.stars, standardsMet: f.yes.length, standards: f.all.length, note: f.note })),
      dailyQuestions: { streak: req.user.quiz?.streak || 0, best: req.user.quiz?.best || 0, lastDone: req.user.quiz?.lastDone || '', cards: (d.quizCards || []).filter(f => f.userId === uid).map(f => ({ question: f.key, box: f.box, nextTime: f.due, right: f.right, wrong: f.wrong, last: f.last })) },
      practiceScreen: (d.practiceRuns || []).filter(f => f.userId === uid).map(f => ({ task: f.task, stars: f.stars, mistakes: f.mistakes, hints: f.hints, at: f.at })),
      shijiExercises: (d.drillRuns || []).filter(f => f.userId === uid).map(f => ({ exercise: P((d.drills || []).find(g => g.id === f.drillId)?.title, 'de'), right: f.right, stars: f.stars, number: f.ref || '', trainerCheck: f.review ? { status: f.review.status, note: f.review.note || '', by: f.review.byName || '' } : null, at: f.at })),
      phrasesPractised: (d.phraseDone || []).filter(f => f.userId === uid).map(f => ({ situation: P((d.phrases || []).find(g => g.id === f.phraseId)?.title, 'de'), at: f.at })),
      checklists: d.submissions.filter(s => s.userId === uid).map(s => ({ title: s.title, date: s.date, shift: s.shift, signedName: s.signedName })),
      competencies: d.compRecords.filter(r => r.userId === uid).map(r => ({ competency: P(d.competencies.find(c => c.id === r.compId)?.title, 'de'), status: r.status, at: r.at, note: r.note })),
      dailyTasks: (d.dailyTasks || []).filter(t => t.userId === uid),
      onboardingTasksDone: (d.pathDone || []).filter(x => x.userId === uid),
      videoNotes: (d.videoNotes || []).filter(x => x.userId === uid),
      videosWatched: (d.videoViews || []).filter(x => x.userId === uid),
      handoversWritten: (d.handovers || []).filter(x => x.userId === uid || x.authorId === uid),
      practice: req.user.practice || {},
      activityLog: (d.audit || []).filter(a => a.userId === uid),
    };
    res.setHeader('Content-Disposition', `attachment; filename="my-data-${now().slice(0, 10)}.json"`);
    res.json(out);
  });
  // Retention: after N months, drop per-question exam answers and activity-log entries.
  // Pass dates and scores stay (they are the training record inspectors ask for).
  function sweep() {
    const m = privacy().retentionMonths;
    if (!m) return false;
    const cut = addMonths(now(), -m);
    const d = db(); let changed = false;
    for (const p of d.progress) for (const a of p.attempts) if (a.at < cut && a.results) { delete a.results; changed = true; }
    const before = (d.audit || []).length;
    d.audit = (d.audit || []).filter(a => a.at >= cut);
    if (d.audit.length !== before) changed = true;
    return changed;
  }
  setTimeout(() => { try { if (sweep()) save(); } catch (e) { console.error('retention', e.message); } }, 5000).unref();
  setInterval(() => { try { if (sweep()) save(); } catch (e) { console.error('retention', e.message); } }, 6 * 3600e3).unref();

  return { install };
};
