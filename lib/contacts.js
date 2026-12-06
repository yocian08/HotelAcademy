// Contact book: phone numbers within the group – colleagues, departments, other hotels, head office,
// outside services and emergency numbers. Everyone can search and call; managers keep it up to date.
// Staff can choose to list themselves (opt-in) with a work phone number.
const KINDS = ['person', 'department', 'hotel', 'service', 'emergency'];
const T = (de, en) => ({ de, en });
// Austria – checked against the official emergency numbers (BMI / oesterreich.gv.at)
const EMERGENCY = [
  ['Euro-Notruf', '112', T('Europaweiter Notruf, funktioniert auch ohne SIM-Guthaben', 'European emergency number, works without credit')],
  ['Feuerwehr / Fire brigade', '122', ''],
  ['Polizei / Police', '133', ''],
  ['Rettung / Ambulance', '144', ''],
  ['Ärztenotdienst / Doctor on call', '141', T('Nachts und am Wochenende, wenn die Hausärztin nicht erreichbar ist', 'Nights and weekends when no GP is available')],
  ['Gesundheitsberatung / Health advice', '1450', T('Telefonische Gesundheitsberatung', 'Health advice by phone')],
  ['Vergiftungsinformationszentrale / Poison control', '+43 1 406 43 43', ''],
];

module.exports = function contacts(app, h) {
  const { db, save, id, now, auth, bad, str, can, homeOf, hotelName, hotelIds } = h;
  const store = () => {
    const d = db();
    if (!Array.isArray(d.contacts)) d.contacts = [];
    if (d.settings && !d.settings.contactsSeeded) {
      d.settings.contactsSeeded = true;
      EMERGENCY.forEach(([name, phone, notes], i) => d.contacts.push({ id: id('ct'), hotelId: '', kind: 'emergency', name, role: '', department: '', phone, mobile: '', ext: '', email: '', notes, photo: '', order: i, updatedAt: now(), updatedBy: '' }));
      save();
    }
    return d.contacts;
  };
  const imgUrl = v => (typeof v === 'string' && /^\/(brand|img)\/[\w./-]{1,200}$/.test(v) && !v.includes('..')) ? v : '';
  const phone = v => str(v, 40).replace(/[^\d+()\/\s.-]/g, '').trim();
  const clean = (b, req, old) => {
    if (b.hotelId === undefined || b.hotelId === null) b = { ...b, hotelId: old ? old.hotelId : homeOf(req) };
    const hid = str(b.hotelId, 40);
    // '' = for all hotels (head office, emergency). Only head office (hotels.all) or central editors set that.
    const central = can(req.user, 'hotels.all', 'content.central');
    const hotelId = hid === '' && central ? '' : (hotelIds().includes(hid) && (central || (req.user.hotels || []).includes(hid)) ? hid : (old ? old.hotelId : homeOf(req)));
    const notes = typeof b.notes === 'object' && b.notes ? b.notes : str(b.notes, 1000);
    return { hotelId, kind: KINDS.includes(b.kind) ? b.kind : 'person', name: str(b.name, 120).trim(), role: str(b.role, 120).trim(), department: str(b.department, 80).trim(),
      phone: phone(b.phone), mobile: phone(b.mobile), ext: str(b.ext, 12).replace(/[^\d*#]/g, ''), email: /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(str(b.email, 200).trim()) ? str(b.email, 200).trim() : '',
      notes, photo: imgUrl(b.photo), order: Number(b.order) || 0 };
  };
  const mayEdit = (req, c) => can(req.user, 'contacts.manage') && (c.hotelId === '' ? can(req.user, 'hotels.all', 'content.central') : (can(req.user, 'hotels.all') || (req.user.hotels || []).includes(c.hotelId)));
  const out = (c, req) => ({ ...c, hotelName: c.hotelId ? hotelName(c.hotelId) : '', mayEdit: mayEdit(req, c) });
  // colleagues who chose to be listed
  const staffEntries = () => db().users.filter(u => u.active !== false && u.contact && u.contact.listed && (u.contact.phone || u.contact.mobile)).map(u => ({
    id: 'u:' + u.id, userId: u.id, hotelId: (u.hotels || [])[0] || '', kind: 'person', name: u.name, role: u.contact.role || '', department: u.department || '',
    phone: u.contact.phone || '', mobile: u.contact.mobile || '', ext: u.contact.ext || '', email: u.contact.showEmail ? u.email || '' : '', notes: '', photo: '', order: 0, self: true }));

  app.get('/api/contacts', auth('contacts.view', 'contacts.manage'), (req, res) => {
    const list = [...store().map(c => out(c, req)), ...staffEntries().map(c => ({ ...c, hotelName: c.hotelId ? hotelName(c.hotelId) : '', mayEdit: false }))];
    res.json({ contacts: list, hotels: (db().settings.hotels || []).map(x => ({ id: x.id, name: x.name, city: x.city || '' })), home: homeOf(req),
      mayAdd: can(req.user, 'contacts.manage'), mayCentral: can(req.user, 'hotels.all', 'content.central'),
      me: { ...(req.user.contact || { listed: false, phone: '', mobile: '', ext: '', role: '', showEmail: false }), email: req.user.email || '' } });
  });
  app.post('/api/contacts', auth('contacts.manage'), (req, res) => {
    const c = clean(req.body || {}, req);
    if (!c.name) return bad(res, 'Please enter a name');
    if (!c.phone && !c.mobile && !c.email) return bad(res, 'Please enter a phone number or email');
    const rec = { id: id('ct'), ...c, updatedAt: now(), updatedBy: req.user.name };
    store().push(rec); save(); res.json(out(rec, req));
  });
  app.put('/api/contacts/:id', auth('contacts.manage'), (req, res) => {
    const c = store().find(x => x.id === req.params.id);
    if (!c) return bad(res, 'Not found', 404);
    if (!mayEdit(req, c)) return bad(res, 'This contact belongs to another hotel', 403);
    const n = clean(req.body || {}, req, c);
    if (!n.name) return bad(res, 'Please enter a name');
    if (!n.phone && !n.mobile && !n.email) return bad(res, 'Please enter a phone number or email');
    Object.assign(c, n, { updatedAt: now(), updatedBy: req.user.name }); save(); res.json(out(c, req));
  });
  app.delete('/api/contacts/:id', auth('contacts.manage'), (req, res) => {
    const c = store().find(x => x.id === req.params.id);
    if (!c) return bad(res, 'Not found', 404);
    if (!mayEdit(req, c)) return bad(res, 'This contact belongs to another hotel', 403);
    db().contacts = store().filter(x => x !== c); save(); res.json({ ok: true });
  });
  // own entry: opt-in, work numbers only
  app.put('/api/me/contact', auth(), (req, res) => {
    const b = req.body || {};
    const c = { listed: !!b.listed, phone: phone(b.phone), mobile: phone(b.mobile), ext: str(b.ext, 12).replace(/[^\d*#]/g, ''), role: str(b.role, 120).trim(), showEmail: !!b.showEmail };
    if (c.listed && !c.phone && !c.mobile) return bad(res, 'Please enter a work phone number');
    req.user.contact = c;
    save(); res.json(req.user.contact);
  });

  /* ---------- import / export (CSV, e.g. from an existing Excel phone list) ---------- */
  const HEAD = { name: /^(name|kontakt|contact)$/i, role: /^(role|funktion|position|titel|title)$/i, department: /^(department|abteilung|bereich)$/i, phone: /^(phone|telefon|tel\.?|festnetz)$/i,
    mobile: /^(mobile|mobil|handy|mobiltelefon)$/i, ext: /^(ext|extension|durchwahl|dw|nebenstelle)$/i, email: /^(e-?mail|mail)$/i, hotel: /^(hotel|haus|standort|location)$/i, kind: /^(kind|typ|type|art)$/i, notes: /^(notes|notiz|notizen|hinweis|bemerkung)$/i };
  const KIND_WORDS = { person: /person|mitarbeit|staff/i, department: /abteil|depart|team/i, hotel: /hotel|haus/i, service: /dienst|service|firma|extern|partner/i, emergency: /notruf|notfall|emergenc/i };
  function parseCsv(text) {
    const lines = String(text).replace(/^﻿/, '').split(/\r?\n/).filter(l => l.trim());
    if (!lines.length) return [];
    const sep = (lines[0].match(/;/g) || []).length >= (lines[0].match(/,/g) || []).length ? ';' : ',';
    const split = l => { const o = []; let cur = '', q = false; for (let i = 0; i < l.length; i++) { const ch = l[i]; if (q) { if (ch === '"' && l[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; } else if (ch === '"') q = true; else if (ch === sep) { o.push(cur); cur = ''; } else cur += ch; } o.push(cur); return o.map(s => s.trim()); };
    const head = split(lines[0]).map(hd => Object.keys(HEAD).find(k => HEAD[k].test(hd.trim())) || '');
    if (!head.includes('name')) return null;
    return lines.slice(1, 2001).map(l => { const cells = split(l), o = {}; head.forEach((k, i) => { if (k) o[k] = cells[i] || ''; }); return o; });
  }
  app.post('/api/contacts/import', auth('contacts.manage'), (req, res) => {
    const rows = parseCsv(req.body?.csv || '');
    if (rows === null) return bad(res, 'The first row needs column names, at least "Name" and "Phone"');
    const hotels = db().settings.hotels || [];
    let added = 0, updated = 0, skipped = 0;
    for (const r of rows) {
      const hotel = r.hotel ? hotels.find(x => x.name.toLowerCase() === r.hotel.toLowerCase() || (x.city && x.city.toLowerCase() === r.hotel.toLowerCase())) : null;
      const kind = Object.keys(KIND_WORDS).find(k => KIND_WORDS[k].test(r.kind || '')) || 'person';
      const c = clean({ ...r, kind, hotelId: hotel ? hotel.id : (r.hotel ? homeOf(req) : (req.body?.central ? '' : homeOf(req))) }, req);
      if (!c.name || (!c.phone && !c.mobile && !c.email)) { skipped++; continue; }
      const twin = store().find(x => x.name.toLowerCase() === c.name.toLowerCase() && x.hotelId === c.hotelId);
      if (twin) { if (mayEdit(req, twin)) { Object.assign(twin, c, { updatedAt: now(), updatedBy: req.user.name }); updated++; } else skipped++; }
      else { store().push({ id: id('ct'), ...c, updatedAt: now(), updatedBy: req.user.name }); added++; }
    }
    save(); res.json({ added, updated, skipped });
  });
  const cell = v => /[;"\n]/.test(String(v ?? '')) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v ?? '');
  app.get('/api/contacts/export.csv', auth('contacts.manage'), (req, res) => {
    const lang = req.user.lang || db().settings.defaultLang || 'de';
    const pick = v => v && typeof v === 'object' ? (v[lang] || v.de || v.en || '') : (v || '');
    const rows = [['Name', 'Funktion', 'Abteilung', 'Hotel', 'Telefon', 'Durchwahl', 'Mobil', 'E-Mail', 'Typ', 'Notiz']];
    for (const c of [...store(), ...staffEntries()]) rows.push([c.name, c.role, c.department, c.hotelId ? hotelName(c.hotelId) : 'Alle', c.phone, c.ext, c.mobile, c.email, c.kind, pick(c.notes)]);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="kontakte.csv"');
    res.send('﻿' + rows.map(r => r.map(cell).join(';')).join('\r\n'));
  });
  // "save to my phone" – one contact as a vCard
  app.get('/api/contacts/:id/vcard', auth('contacts.view', 'contacts.manage'), (req, res) => {
    const c = [...store(), ...staffEntries()].find(x => x.id === req.params.id);
    if (!c) return bad(res, 'Not found', 404);
    const e = s => String(s || '').replace(/[\\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');
    const org = [...new Set([db().settings.hotelName, c.hotelId ? hotelName(c.hotelId) : ''].filter(Boolean))].join(' – ');
    const v = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${e(c.name)}`, `N:${e(c.name)};;;;`, org && `ORG:${e(org)}${c.department ? ';' + e(c.department) : ''}`, c.role && `TITLE:${e(c.role)}`,
      c.phone && `TEL;TYPE=WORK,VOICE:${c.phone}${c.ext ? ',' + c.ext : ''}`, c.mobile && `TEL;TYPE=CELL:${c.mobile}`, c.email && `EMAIL;TYPE=WORK:${c.email}`, 'END:VCARD'].filter(Boolean).join('\r\n');
    res.setHeader('Content-Type', 'text/vcard; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${String(c.name).replace(/[^\w.-]+/g, '_').slice(0, 60) || 'kontakt'}.vcf"`);
    res.send(v);
  });
};
