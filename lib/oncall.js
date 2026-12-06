// On call: who to call right now – duty manager, maintenance on call, night reception …
// Managers plan shifts (from – to) per hotel; everyone sees who is on duty now and who comes next.
// A shift points to a contact or a listed colleague (numbers stay up to date), or has its own name and number.
module.exports = function oncall(app, h) {
  const { db, save, id, now, auth, bad, str, can, homeOf, hotelName, hotelIds } = h;
  const DAY = 864e5;
  const store = () => {
    const d = db();
    if (!Array.isArray(d.oncall)) d.oncall = [];
    return d.oncall;
  };
  const phone = v => str(v, 40).replace(/[^\d+()\/\s.-]/g, '').trim();
  const central = req => can(req.user, 'hotels.all', 'content.central');
  const sees = (req, s) => s.hotelId === '' || can(req.user, 'hotels.all') || (req.user.hotels || []).includes(s.hotelId) || s.hotelId === homeOf(req);
  const mayEdit = (req, s) => can(req.user, 'contacts.manage') && (s.hotelId === '' ? central(req) : (can(req.user, 'hotels.all') || (req.user.hotels || []).includes(s.hotelId)));
  // a shift's person: a contact book entry, a listed colleague, or a free name + number
  const who = s => {
    if (s.contactId && s.contactId.startsWith('u:')) {
      const u = db().users.find(x => x.id === s.contactId.slice(2) && x.active !== false);
      if (u && u.contact && u.contact.listed) return { name: u.name, phone: u.contact.phone || '', mobile: u.contact.mobile || '', ext: u.contact.ext || '' };
    } else if (s.contactId) {
      const c = (db().contacts || []).find(x => x.id === s.contactId);
      if (c) return { name: c.name, phone: c.phone, mobile: c.mobile, ext: c.ext };
    }
    return { name: s.name, phone: s.phone, mobile: '', ext: '' };
  };
  const out = (s, req) => ({ id: s.id, hotelId: s.hotelId, hotelName: s.hotelId ? hotelName(s.hotelId) : '', duty: s.duty, contactId: s.contactId || '', ownName: s.name, ownPhone: s.phone,
    ...who(s), from: s.from, to: s.to, note: s.note, mayEdit: mayEdit(req, s) });
  const clean = (b, req, old) => {
    const hid = str(b.hotelId ?? (old ? old.hotelId : homeOf(req)), 40);
    const hotelId = hid === '' && central(req) ? '' : (hotelIds().includes(hid) && (can(req.user, 'hotels.all') || (req.user.hotels || []).includes(hid)) ? hid : (old ? old.hotelId : homeOf(req)));
    const from = new Date(b.from), to = new Date(b.to);
    return { hotelId, duty: str(b.duty, 80).trim(), contactId: str(b.contactId, 60), name: str(b.name, 120).trim(), phone: phone(b.phone), note: str(b.note, 300).trim(),
      from: isNaN(from) ? '' : from.toISOString(), to: isNaN(to) ? '' : to.toISOString() };
  };
  const check = s => {
    if (!s.duty) return 'Please enter the duty, e.g. Duty manager';
    if (!s.from || !s.to) return 'Please enter start and end';
    if (new Date(s.to) <= new Date(s.from)) return 'The end must be after the start';
    if (new Date(s.to) - new Date(s.from) > 31 * DAY) return 'One shift can be at most 31 days';
    if (s.contactId) { if (!(s.contactId.startsWith('u:') ? db().users.some(u => 'u:' + u.id === s.contactId) : (db().contacts || []).some(c => c.id === s.contactId))) return 'Contact not found'; }
    else if (!s.name || !s.phone) return 'Please choose a contact or enter name and phone number';
    return '';
  };
  // who is on duty right now (used by the assistant to say whom to call)
  app.locals.oncallNow = req => { const t = Date.now();
    return store().filter(s => sees(req, s) && new Date(s.from).getTime() <= t && new Date(s.to).getTime() > t).map(s => ({ duty: s.duty, ...who(s), hotelName: s.hotelId ? hotelName(s.hotelId) : '' })); };
  // old shifts are removed after 90 days
  const tidy = () => { const cut = Date.now() - 90 * DAY, l = store(), n = l.filter(s => new Date(s.to).getTime() > cut); if (n.length !== l.length) { db().oncall = n; save(); } };

  app.get('/api/oncall', auth('contacts.view', 'contacts.manage'), (req, res) => {
    tidy();
    const t0 = Date.now() - DAY, t1 = Date.now() + 62 * DAY;
    const list = store().filter(s => sees(req, s) && new Date(s.to).getTime() > t0 && new Date(s.from).getTime() < t1)
      .sort((a, b) => a.from.localeCompare(b.from)).map(s => out(s, req));
    const duties = [...new Set(store().filter(s => sees(req, s)).map(s => s.duty))].sort();
    res.json({ shifts: list, duties, mayAdd: can(req.user, 'contacts.manage'), home: homeOf(req), now: now() });
  });
  app.post('/api/oncall', auth('contacts.manage'), (req, res) => {
    const s = clean(req.body || {}, req), err = check(s);
    if (err) return bad(res, err);
    const weeks = Math.max(0, Math.min(26, Number(req.body.repeatWeeks) || 0)), made = [];
    for (let w = 0; w <= weeks; w++) {
      const shift = w * 7 * DAY;
      const rec = { id: id('oc'), ...s, from: new Date(new Date(s.from).getTime() + shift).toISOString(), to: new Date(new Date(s.to).getTime() + shift).toISOString(), by: req.user.name, at: now() };
      store().push(rec); made.push(rec);
    }
    save(); res.json({ added: made.length });
  });
  app.put('/api/oncall/:id', auth('contacts.manage'), (req, res) => {
    const s = store().find(x => x.id === req.params.id);
    if (!s) return bad(res, 'Not found', 404);
    if (!mayEdit(req, s)) return bad(res, 'This shift belongs to another hotel', 403);
    const n = clean(req.body || {}, req, s), err = check(n);
    if (err) return bad(res, err);
    Object.assign(s, n, { by: req.user.name, at: now() }); save(); res.json(out(s, req));
  });
  app.delete('/api/oncall/:id', auth('contacts.manage'), (req, res) => {
    const s = store().find(x => x.id === req.params.id);
    if (!s) return bad(res, 'Not found', 404);
    if (!mayEdit(req, s)) return bad(res, 'This shift belongs to another hotel', 403);
    db().oncall = store().filter(x => x !== s); save(); res.json({ ok: true });
  });
};
