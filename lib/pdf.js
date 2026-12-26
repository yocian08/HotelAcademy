// PDF generation for checklists: signed shift reports and blank paper copies.
const PDFDocument = require('pdfkit');
const fs = require('fs');

const INK = '#1a1a1a';
const MUTED = '#6b6b6b';
const LINE = '#dcdcdc';

const niceDate = (d, lang) => new Date(d + 'T12:00:00').toLocaleDateString(lang === 'de' ? 'de-AT' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const pick = (v, lang) => (v && typeof v === 'object') ? (v[lang] ?? v.de ?? v.en ?? '') : (v ?? '');
const L = {
  en: { checklist: 'checklist', Checklist: 'Checklist', date: 'Date', shift: 'Shift', by: 'Completed by', method: 'Method', paper: 'Paper (scanned)', online: 'Online',
    ticked: (a, b) => `${a} of ${b} items ticked`, note: 'Note', scan: 'Scanned paper checklist', notes: 'Shift notes', none: 'No notes.', signoff: 'Sign-off',
    signed: 'Signed', edited: 'Edited. First signed', shiftDate: 'Date of shift', record: 'Record', page: (a, b) => `Page ${a} of ${b}`, name: 'Name', signature: 'Signature',
    paperFoot: 'Paper copy – scan or photograph and upload when done', blankDate: '____ / ____ / ______' },
  de: { checklist: 'Checkliste', Checklist: 'Checkliste', date: 'Datum', shift: 'Schicht', by: 'Erledigt von', method: 'Methode', paper: 'Papier (eingescannt)', online: 'Online',
    ticked: (a, b) => `${a} von ${b} Punkten abgehakt`, note: 'Notiz', scan: 'Eingescannte Papier-Checkliste', notes: 'Schichtnotizen', none: 'Keine Notizen.', signoff: 'Abzeichnung',
    signed: 'Unterschrieben am', edited: 'Bearbeitet. Zuerst unterschrieben am', shiftDate: 'Datum der Schicht', record: 'Datensatz', page: (a, b) => `Seite ${a} von ${b}`, name: 'Name', signature: 'Unterschrift',
    paperFoot: 'Papierkopie – nach dem Ausfüllen fotografieren oder scannen und hochladen', blankDate: '____ . ____ . ______' },
};

function dataUrlToBuffer(url) {
  const m = /^data:image\/(png|jpe?g);base64,(.+)$/.exec(url || '');
  return m ? Buffer.from(m[2], 'base64') : null;
}

function header(doc, settings, title, subtitle) {
  const accent = settings.accent || '#4f46e5';
  doc.rect(0, 0, doc.page.width, 6).fill(accent);
  doc.fillColor(MUTED).font('Helvetica').fontSize(9).text(settings.hotelName || 'Hotel', 50, 28);
  doc.fillColor(INK).font('Helvetica-Bold').fontSize(20).text(title, 50, 44);
  if (subtitle) doc.fillColor(MUTED).font('Helvetica').fontSize(10).text(subtitle);
  doc.moveDown(0.8);
}

function ensureSpace(doc, h) {
  if (doc.y + h > doc.page.height - 60) doc.addPage();
}

function box(doc, x, y, checked) {
  doc.lineWidth(1).strokeColor('#888').rect(x, y, 11, 11).stroke();
  if (checked) {
    doc.lineWidth(1.8).strokeColor('#0a7a3d')
      .moveTo(x + 2, y + 6).lineTo(x + 4.5, y + 9).lineTo(x + 9.5, y + 2).stroke();
  }
}

function meta(doc, rows) {
  const startY = doc.y;
  const colW = (doc.page.width - 100) / rows.length;
  rows.forEach(([k, v], i) => {
    const x = 50 + i * colW;
    doc.fillColor(MUTED).font('Helvetica').fontSize(8).text(k.toUpperCase(), x, startY, { width: colW - 10 });
    doc.fillColor(INK).font('Helvetica-Bold').fontSize(11).text(v || '-', x, startY + 11, { width: colW - 10 });
  });
  doc.y = startY + 34;
  doc.x = 50;
  doc.moveTo(50, doc.y).lineTo(doc.page.width - 50, doc.y).strokeColor(LINE).lineWidth(1).stroke();
  doc.moveDown(0.8);
}

function footer(doc, text, t = L.en) {
  const range = doc.bufferedPageRange();
  for (let i = range.start; i < range.start + range.count; i++) {
    doc.switchToPage(i);
    const bottom = doc.page.margins.bottom;
    doc.page.margins.bottom = 0;
    doc.fillColor(MUTED).font('Helvetica').fontSize(8)
      .text(`${text}   ·   ${t.page(i + 1, range.count)}`, 50, doc.page.height - 35, { width: doc.page.width - 100, align: 'center' });
    doc.page.margins.bottom = bottom;
  }
}

function sectionTitle(doc, t) {
  ensureSpace(doc, 40);
  doc.moveDown(0.4);
  doc.fillColor(INK).font('Helvetica-Bold').fontSize(12).text(t, 50);
  doc.moveDown(0.3);
}

/** Signed report for a completed checklist submission. */
function submissionPdf(sub, settings, outFile) {
  const t = L[sub.lang] || L.en, lang = sub.lang || 'en';
  const stamp = d => new Date(d).toLocaleString(lang === 'de' ? 'de-AT' : 'en-GB');
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 50, bufferPages: true, info: { Title: sub.title } });
    const stream = fs.createWriteStream(outFile);
    doc.pipe(stream);

    header(doc, settings, sub.title, sub.department ? `${t.Checklist} · ${sub.department}` : t.Checklist);
    meta(doc, [
      [t.date, niceDate(sub.date, lang)],
      [t.shift, sub.shift],
      [t.by, sub.userName],
      [t.method, sub.mode === 'paper' ? t.paper : t.online],
    ]);

    const total = sub.sections.reduce((n, s) => n + s.items.length, 0);
    const done = sub.sections.reduce((n, s) => n + s.items.filter(i => i.checked).length, 0);
    if (sub.mode !== 'paper') {
      doc.fillColor(MUTED).font('Helvetica').fontSize(10).text(t.ticked(done, total), 50);
      doc.moveDown(0.4);
    }

    for (const sec of sub.sections) {
      if (sec.title) sectionTitle(doc, sec.title);
      for (const it of sec.items) {
        ensureSpace(doc, 30);
        const y = doc.y;
        if (sub.mode !== 'paper') box(doc, 52, y + 1, it.checked);
        doc.fillColor(INK).font('Helvetica').fontSize(10.5)
          .text(it.text + (it.required ? ' *' : ''), sub.mode !== 'paper' ? 72 : 52, y, { width: doc.page.width - 130 });
        if (it.note) {
          doc.fillColor(MUTED).font('Helvetica-Oblique').fontSize(9).text(t.note + ': ' + it.note, 72, doc.y + 1, { width: doc.page.width - 130 });
        }
        doc.moveDown(0.45);
      }
    }

    // Shift notes
    sectionTitle(doc, t.notes);
    ensureSpace(doc, 60);
    const nTop = doc.y;
    doc.fillColor(INK).font('Helvetica').fontSize(10.5)
      .text(sub.notes || t.none, 60, nTop + 8, { width: doc.page.width - 120 });
    const nBottom = Math.max(doc.y + 8, nTop + 40);
    doc.roundedRect(50, nTop, doc.page.width - 100, nBottom - nTop, 4).strokeColor(LINE).stroke();
    doc.y = nBottom + 10;

    // Signature
    sectionTitle(doc, t.signoff);
    ensureSpace(doc, 130);
    const sTop = doc.y;
    const sig = dataUrlToBuffer(sub.signature);
    if (sig) { try { doc.image(sig, 50, sTop, { fit: [240, 90] }); } catch { /* ignore */ } }
    doc.moveTo(50, sTop + 95).lineTo(300, sTop + 95).strokeColor('#999').stroke();
    doc.fillColor(INK).font('Helvetica-Bold').fontSize(10.5).text(sub.signedName, 50, sTop + 101);
    doc.fillColor(MUTED).font('Helvetica').fontSize(9)
      .text(`${t.signed} ${stamp(sub.editedAt || sub.createdAt)}`, 50, doc.y + 1);
    if (sub.editedAt) doc.text(`${t.edited} ${stamp(sub.createdAt)}`, 50, doc.y + 1);
    doc.fillColor(MUTED).fontSize(9).text(t.shiftDate, 340, sTop + 60)
      .fillColor(INK).font('Helvetica-Bold').fontSize(14).text(niceDate(sub.date, lang), 340, sTop + 73);

    if (sub.mode === 'paper' && sub.scan) {
      const buf = dataUrlToBuffer(sub.scan);
      if (buf) {
        doc.addPage();
        doc.fillColor(INK).font('Helvetica-Bold').fontSize(12).text(t.scan, 50, 50);
        try { doc.image(buf, 50, 75, { fit: [doc.page.width - 100, doc.page.height - 150], align: 'center' }); } catch { /* bad image */ }
      }
    }

    footer(doc, `${settings.hotelName || 'Hotel'} · ${t.record} ${sub.id}`, t);
    doc.end();
    stream.on('finish', resolve);
    stream.on('error', reject);
  });
}

/** Blank printable copy so staff can fill it in by hand. */
function blankPdf(cl, settings, res, lang = 'en') {
  const t = L[lang] || L.en;
  const doc = new PDFDocument({ size: 'A4', margin: 50, bufferPages: true, info: { Title: cl.title } });
  doc.pipe(res);
  header(doc, settings, pick(cl.title, lang), pick(cl.description, lang) || (cl.department ? `${t.Checklist} · ${cl.department}` : ''));
  meta(doc, [[t.date, t.blankDate], [t.shift, '______________'], [t.name, '_____________________']]);
  for (const sec of cl.sections || []) {
    if (pick(sec.title, lang)) sectionTitle(doc, pick(sec.title, lang));
    for (const it of sec.items) {
      ensureSpace(doc, 24);
      const y = doc.y;
      box(doc, 52, y + 1, false);
      doc.fillColor(INK).font('Helvetica').fontSize(10.5).text(pick(it.text, lang) + (it.required ? ' *' : ''), 72, y, { width: doc.page.width - 130 });
      doc.moveDown(0.55);
    }
  }
  sectionTitle(doc, t.notes);
  ensureSpace(doc, 120);
  doc.roundedRect(50, doc.y, doc.page.width - 100, 100, 4).strokeColor(LINE).stroke();
  doc.y += 115;
  sectionTitle(doc, t.signoff);
  ensureSpace(doc, 70);
  const y = doc.y + 40;
  doc.moveTo(50, y).lineTo(280, y).strokeColor('#999').stroke();
  doc.moveTo(320, y).lineTo(545, y).stroke();
  doc.fillColor(MUTED).font('Helvetica').fontSize(9).text(t.signature, 50, y + 5).text(t.date, 320, y + 5);
  footer(doc, `${settings.hotelName || 'Hotel'} · ${t.paperFoot}`, t);
  doc.end();
}

/** Shift handovers as one printable report (one or many, newest first). */
const HO = {
  en: { title: 'Shift handover', titleMany: 'Shift handover history', all: 'All departments', period: 'Period', dept: 'Department', count: 'Handovers', created: 'Printed',
    by: 'Written by', important: 'IMPORTANT', confirmed: 'Read & confirmed by', notConfirmed: 'Not confirmed yet', none: 'No handovers in this period.',
    sec: { open: 'Open issues', arrivals: 'Arrivals, VIPs & groups', rooms: 'Rooms & technical', cash: 'Cash & payments', other: 'Other notes' } },
  de: { title: 'Schichtübergabe', titleMany: 'Verlauf der Schichtübergaben', all: 'Alle Abteilungen', period: 'Zeitraum', dept: 'Abteilung', count: 'Übergaben', created: 'Gedruckt',
    by: 'Geschrieben von', important: 'WICHTIG', confirmed: 'Gelesen & bestätigt von', notConfirmed: 'Noch nicht bestätigt', none: 'Keine Übergaben in diesem Zeitraum.',
    sec: { open: 'Offene Punkte', arrivals: 'Anreisen, VIPs & Gruppen', rooms: 'Zimmer & Technik', cash: 'Kasse & Zahlungen', other: 'Sonstiges' } },
};
const stamp = (iso, lang) => new Date(iso).toLocaleString(lang === 'de' ? 'de-AT' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

function handoverPdf(list, settings, res, { lang = 'en', from = '', to = '', department = '', single = false } = {}) {
  const t = L[lang] || L.en, h = HO[lang] || HO.en;
  const doc = new PDFDocument({ size: 'A4', margin: 50, bufferPages: true, info: { Title: single ? h.title : h.titleMany } });
  doc.pipe(res);
  const W = doc.page.width - 100;
  if (single && list[0]) {
    const x = list[0];
    header(doc, settings, h.title, [niceDate(x.date, lang), x.shift, x.department].filter(Boolean).join(' · '));
  } else {
    header(doc, settings, h.titleMany, '');
    const period = from || to ? `${from ? niceDate(from, lang) : '…'} – ${to ? niceDate(to, lang) : '…'}` : '-';
    meta(doc, [[h.period, period], [h.dept, department || h.all], [h.count, String(list.length)]]);
  }
  if (!list.length) doc.fillColor(MUTED).font('Helvetica').fontSize(11).text(h.none, 50);
  list.forEach((x, n) => {
    ensureSpace(doc, 90);
    if (n) doc.moveDown(0.6);
    const top = doc.y;
    // heading bar
    doc.rect(50, top, W, 24).fill(x.important ? '#fde8e8' : '#f4f1ea');
    const head = [niceDate(x.date, lang), x.shift, x.department].filter(Boolean).join('  ·  ');
    doc.fillColor(INK).font('Helvetica-Bold').fontSize(11).text(head, 58, top + 7, { width: W - 120, lineBreak: false });
    if (x.important) doc.fillColor('#b42318').font('Helvetica-Bold').fontSize(9).text(h.important, 50, top + 8, { width: W - 8, align: 'right', lineBreak: false });
    doc.y = top + 30; doc.x = 50;
    doc.fillColor(MUTED).font('Helvetica').fontSize(9).text(`${h.by} ${x.authorName} · ${stamp(x.createdAt, lang)}${x.hotelName && !single ? ' · ' + x.hotelName : ''}`, 50);
    doc.moveDown(0.4);
    for (const k of Object.keys(h.sec)) {
      const v = (x.sections || {})[k];
      if (!v) continue;
      ensureSpace(doc, 34);
      const y = doc.y;
      doc.fillColor(INK).font('Helvetica-Bold').fontSize(9.5).text(h.sec[k], 50, y, { width: 140 });
      const yl = doc.y;
      doc.font('Helvetica').fontSize(10).text(v, 200, y, { width: W - 150 });
      doc.y = Math.max(doc.y, yl) + 4; doc.x = 50;
    }
    ensureSpace(doc, 20);
    const reads = x.reads || [];
    doc.fillColor(MUTED).font('Helvetica-Oblique').fontSize(8.5)
      .text(reads.length ? `${h.confirmed}: ${reads.map(r => `${r.name} (${stamp(r.at, lang)})`).join(', ')}` : h.notConfirmed, 50, doc.y, { width: W });
    doc.moveDown(0.5);
    doc.moveTo(50, doc.y).lineTo(50 + W, doc.y).strokeColor(LINE).lineWidth(1).stroke();
  });
  footer(doc, `${settings.hotelName || 'Hotel'} · ${h.created} ${stamp(new Date().toISOString(), lang)}`, t);
  doc.end();
}

module.exports = { submissionPdf, blankPdf, handoverPdf, header, footer, meta, ensureSpace, sectionTitle, INK, MUTED, LINE };
