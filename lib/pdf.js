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
    signed: 'Signed', shiftDate: 'Date of shift', record: 'Record', page: (a, b) => `Page ${a} of ${b}`, name: 'Name', signature: 'Signature',
    paperFoot: 'Paper copy – scan or photograph and upload when done', blankDate: '____ / ____ / ______' },
  de: { checklist: 'Checkliste', Checklist: 'Checkliste', date: 'Datum', shift: 'Schicht', by: 'Erledigt von', method: 'Methode', paper: 'Papier (eingescannt)', online: 'Online',
    ticked: (a, b) => `${a} von ${b} Punkten abgehakt`, note: 'Notiz', scan: 'Eingescannte Papier-Checkliste', notes: 'Schichtnotizen', none: 'Keine Notizen.', signoff: 'Abzeichnung',
    signed: 'Unterschrieben am', shiftDate: 'Datum der Schicht', record: 'Datensatz', page: (a, b) => `Seite ${a} von ${b}`, name: 'Name', signature: 'Unterschrift',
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
      .text(`${t.signed} ${new Date(sub.createdAt).toLocaleString(lang === 'de' ? 'de-AT' : 'en-GB')}`, 50, doc.y + 1);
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

module.exports = { submissionPdf, blankPdf };
