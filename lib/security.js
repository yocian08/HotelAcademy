// Sign-in security: two-step sign-in (authenticator app, RFC 6238 TOTP) with backup codes,
// "Forgot password?" by email, reset links from a manager, the hotel's 2FA rule and security emails.
const crypto = require('crypto');
const QRCode = require('qrcode');

const STEP = 30;                 // seconds per code
const TICKET_MIN = 5;            // minutes to type the code after the password
const RESET_MIN = 60;            // "Forgot password?" link
const sha = s => crypto.createHash('sha256').update(String(s)).digest('hex');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- TOTP (works with Google/Microsoft Authenticator, Authy, 1Password, …) ---------- */
const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
function b32encode(buf) {
  let bits = 0, val = 0, out = '';
  for (const b of buf) { val = (val << 8) | b; bits += 8; while (bits >= 5) { out += B32[(val >>> (bits - 5)) & 31]; bits -= 5; } }
  if (bits > 0) out += B32[(val << (5 - bits)) & 31];
  return out;
}
function b32decode(s) {
  const clean = String(s).toUpperCase().replace(/[^A-Z2-7]/g, '');
  let bits = 0, val = 0; const out = [];
  for (const ch of clean) { val = (val << 5) | B32.indexOf(ch); bits += 5; if (bits >= 8) { out.push((val >>> (bits - 8)) & 255); bits -= 8; } }
  return Buffer.from(out);
}
function totp(secret, counter) {
  const msg = Buffer.alloc(8); msg.writeBigUInt64BE(BigInt(counter));
  const h = crypto.createHmac('sha1', b32decode(secret)).update(msg).digest();
  const o = h[h.length - 1] & 15;
  return String(((h.readUInt32BE(o) & 0x7fffffff) % 1e6)).padStart(6, '0');
}
/** step that matched (one step of clock drift either way), or -1; a step can only be used once */
function checkTotp(secret, code, lastStep = -1, at = Date.now()) {
  const c = String(code || '').replace(/\D/g, '');
  if (c.length !== 6) return -1;
  const now = Math.floor(at / 1000 / STEP);
  for (const s of [now, now - 1, now + 1]) {
    if (s <= lastStep) continue;
    if (crypto.timingSafeEqual(Buffer.from(totp(secret, s)), Buffer.from(c))) return s;
  }
  return -1;
}
// 10 codes of 96 random bits each, shown as 6 groups of 4 (e.g. 3fa9-07b1-c2d4-9e10-55ab-0f3c)
const newBackupCodes = () => Array.from({ length: 10 }, () => crypto.randomBytes(12).toString('hex').match(/.{4}/g).join('-'));
// stored only as a keyed hash with a salt per person; codes made before this change (no salt) still work
const codeHash = (tfa, c) => tfa.backupSalt ? crypto.createHmac('sha256', tfa.backupSalt).update(c).digest('hex') : sha(c);
const storeCodes = (tfa, codes) => { tfa.backupSalt = crypto.randomBytes(16).toString('hex'); tfa.backup = codes.map(c => codeHash(tfa, c.replace(/-/g, ''))); };

module.exports = function security(app, h) {
  const { db, save, now, auth, bad, str, can, verify, hash, login, langOf, userHotels, mayActOn } = h;
  const tickets = new Map();       // after the password: ticket → { userId, exp, tries }
  const forgotHits = new Map();    // "Forgot password?" per address
  // wrong codes per person across all tickets: signing in again with the password does not give new guesses
  const codeFails = new Map();     // userId → { count, until }
  const CODE_FAILS_MAX = 10, CODE_LOCK_MS = 15 * 60e3;
  setInterval(() => { const n = Date.now(); for (const [k, v] of tickets) if (v.exp < n) tickets.delete(k); for (const [k, v] of forgotHits) if (v.until < n) forgotHits.delete(k); for (const [k, v] of codeFails) if (v.until < n) codeFails.delete(k); }, 60e3).unref();

  /* ---------- the hotel's rule ---------- */
  const policy = () => ({ require2fa: 'off', ...(db().settings?.security || {}) });
  const isManager = u => can(u, 'people.manage', 'settings.manage', 'hotels.all');
  const required = u => { const p = policy().require2fa; return p === 'all' || (p === 'managers' && isManager(u)); };
  const enabled = u => !!(u && u.tfa && u.tfa.enabled);
  const must = u => required(u) && !enabled(u);

  /* ---------- code check: authenticator code or a backup code ---------- */
  function useCode(u, code) {
    if (!enabled(u)) return false;
    const c = String(code || '').trim().toLowerCase();
    if (/^\d{3}\s?\d{3}$/.test(c)) {
      const s = checkTotp(u.tfa.secret, c, u.tfa.lastStep ?? -1);
      if (s < 0) return false;
      u.tfa.lastStep = s; save(); return true;
    }
    const hb = Buffer.from(codeHash(u.tfa, c.replace(/[^a-f0-9]/g, '')));
    const i = (u.tfa.backup || []).findIndex(x => { const b = Buffer.from(String(x)); return b.length === hb.length && crypto.timingSafeEqual(b, hb); });
    if (i < 0) return false;
    u.tfa.backup.splice(i, 1); u.tfa.backupUsedAt = now(); save(); return true;
  }

  /* ---------- emails ---------- */
  const mailCfg = () => { const m = db().settings?.mail; return m && m.host ? m : null; };
  async function sendMail(to, subject, lines, button) {
    const m = mailCfg(); if (!m || !to) return false;
    const text = lines.join('\n\n') + (button ? `\n\n${button.label}: ${button.url}` : '');
    const html = `<div style="font-family:Arial,sans-serif;max-width:520px">${lines.map(l => `<p>${esc(l)}</p>`).join('')}${button ? `<p><a href="${esc(button.url)}" style="display:inline-block;background:#222;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none">${esc(button.label)}</a></p>` : ''}</div>`;
    const tr = require('nodemailer').createTransport({ host: m.host, port: m.port || 587, secure: !!m.secure, auth: m.user ? { user: m.user, pass: m.pass } : undefined });
    await tr.sendMail({ from: m.from || m.user, to, subject, text, html });
    return true;
  }
  /** "Your password was changed" / "two-step sign-in turned off" – so a stranger's change doesn't go unnoticed */
  function notify(u, what) {
    const de = langOf(u) === 'de', hotel = db().settings?.hotelName || require('./brand').PRODUCT.name;
    const T = {
      password: de ? ['Dein Passwort wurde geändert', `Hallo ${u.name}, das Passwort deines Zugangs bei ${hotel} wurde soeben geändert.`] : ['Your password was changed', `Hello ${u.name}, the password of your ${hotel} account was just changed.`],
      tfaOff: de ? ['Zwei-Schritt-Anmeldung ausgeschaltet', `Hallo ${u.name}, bei deinem Zugang bei ${hotel} wurde die Zwei-Schritt-Anmeldung ausgeschaltet.`] : ['Two-step sign-in turned off', `Hello ${u.name}, two-step sign-in was turned off for your ${hotel} account.`],
      tfaOn: de ? ['Zwei-Schritt-Anmeldung eingeschaltet', `Hallo ${u.name}, bei deinem Zugang bei ${hotel} ist jetzt die Zwei-Schritt-Anmeldung eingeschaltet.`] : ['Two-step sign-in turned on', `Hello ${u.name}, two-step sign-in is now on for your ${hotel} account.`],
    }[what];
    const tail = de ? 'Warst du das nicht? Melde dich sofort bei deiner Leitung.' : 'Wasn’t you? Tell your manager straight away.';
    sendMail(u.email, T[0], [T[1], `${new Date().toLocaleString(de ? 'de-AT' : 'en-GB', { timeZone: 'Europe/Vienna' })}`, tail]).catch(e => console.error('Security email failed:', e.message));
  }

  /* ---------- sign-in, step 2 ---------- */
  function startSecondStep(u) {
    const ticket = crypto.randomBytes(24).toString('hex');
    tickets.set(sha(ticket), { userId: u.id, exp: Date.now() + TICKET_MIN * 60e3, tries: 0 });
    return ticket;
  }
  app.post('/api/login/2fa', (req, res) => {
    const k = sha(str(req.body?.ticket, 100)), tk = tickets.get(k);
    if (!tk || tk.exp < Date.now()) { tickets.delete(k); return bad(res, 'Please sign in again', 401); }
    const u = db().users.find(x => x.id === tk.userId && x.active !== false);
    if (!u) { tickets.delete(k); return bad(res, 'Please sign in again', 401); }
    const cf = codeFails.get(u.id);
    if (cf && cf.count >= CODE_FAILS_MAX && cf.until > Date.now()) { tickets.delete(k); return bad(res, 'Too many wrong codes. Please wait 15 minutes and try again.', 429); }
    if (!useCode(u, req.body?.code)) {
      const cur = cf && cf.until > Date.now() ? cf : { count: 0 };
      codeFails.set(u.id, { count: cur.count + 1, until: Date.now() + CODE_LOCK_MS });
      if (++tk.tries >= 5) { tickets.delete(k); return bad(res, 'Too many wrong codes. Please sign in again.', 401); }
      return bad(res, 'Wrong code. Check the time on your phone and try again.', 400);
    }
    codeFails.delete(u.id);
    tickets.delete(k);
    req.user = u;
    res.json({ ok: true, token: login(req, res, u), backupLeft: (u.tfa.backup || []).length });
  });

  /* ---------- your own two-step sign-in ---------- */
  const status = u => ({ enabled: enabled(u), since: enabled(u) ? u.tfa.at : '', backupLeft: enabled(u) ? (u.tfa.backup || []).length : 0, required: required(u), policy: policy().require2fa });
  app.get('/api/me/2fa', auth(), (req, res) => res.json(status(req.user)));
  app.post('/api/me/2fa/setup', auth(), async (req, res) => {
    if (req.isDemo) return bad(res, 'Not allowed', 403);
    if (enabled(req.user)) return bad(res, 'Two-step sign-in is already on');
    if (req.user.pass && !verify(str(req.body?.password), req.user.pass)) return bad(res, 'Current password is wrong');
    const secret = b32encode(crypto.randomBytes(20));
    req.user.tfaPending = { secret, exp: Date.now() + 15 * 60e3 };
    save();
    const issuer = (db().settings?.hotelName || require('./brand').PRODUCT.name).replace(/:/g, '');
    const uri = `otpauth://totp/${encodeURIComponent(issuer)}:${encodeURIComponent(req.user.username)}?secret=${secret}&issuer=${encodeURIComponent(issuer)}&algorithm=SHA1&digits=6&period=${STEP}`;
    const svg = await QRCode.toString(uri, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' });
    res.json({ secret: secret.match(/.{1,4}/g).join(' '), uri, qr: svg });
  });
  app.post('/api/me/2fa/enable', auth(), (req, res) => {
    const p = req.user.tfaPending;
    if (!p || p.exp < Date.now()) return bad(res, 'The setup took too long. Please start again.');
    const s = checkTotp(p.secret, req.body?.code);
    if (s < 0) return bad(res, 'Wrong code. Check the time on your phone and try again.');
    const codes = newBackupCodes();
    req.user.tfa = { enabled: true, secret: p.secret, at: now(), lastStep: s };
    storeCodes(req.user.tfa, codes);
    delete req.user.tfaPending;
    // other devices that were signed in with only the password are signed out
    const mine = (req.headers.authorization || '').replace(/^Bearer /, '');
    for (const [k, v] of Object.entries(db().sessions)) if (v.userId === req.user.id && k !== mine) delete db().sessions[k];
    save(); notify(req.user, 'tfaOn');
    res.json({ ...status(req.user), backupCodes: codes });
  });
  app.post('/api/me/2fa/backup', auth(), (req, res) => {
    if (!enabled(req.user)) return bad(res, 'Two-step sign-in is off');
    if (!verify(str(req.body?.password), req.user.pass)) return bad(res, 'Current password is wrong');
    const codes = newBackupCodes();
    storeCodes(req.user.tfa, codes); save();
    res.json({ ...status(req.user), backupCodes: codes });
  });
  app.post('/api/me/2fa/disable', auth(), (req, res) => {
    if (!enabled(req.user)) return res.json(status(req.user));
    if (required(req.user)) return bad(res, 'Your hotel requires two-step sign-in for your account', 403);
    if (!verify(str(req.body?.password), req.user.pass)) return bad(res, 'Current password is wrong');
    if (!useCode(req.user, req.body?.code)) return bad(res, 'Wrong code. Check the time on your phone and try again.');
    delete req.user.tfa; save(); notify(req.user, 'tfaOff');
    res.json(status(req.user));
  });

  /* ---------- manager: lost phone → switch it off so the person can set it up again ---------- */
  const mayManage = (actor, u) => can(actor, 'hotels.all') || (u.hotels || []).some(x => userHotels(actor).includes(x));
  app.post('/api/users/:id/2fa/reset', auth('people.manage'), (req, res) => {
    const u = db().users.find(x => x.id === req.params.id);
    if (!u) return bad(res, 'Not found', 404);
    if (u.id === req.user.id) return bad(res, 'You can’t do this for your own account. Ask another manager.', 403);
    if (!mayActOn(req.user, u)) return bad(res, 'You can’t change someone who has more rights than you', 403);
    if (!mayManage(req.user, u)) return bad(res, 'This person works in another hotel', 403);
    delete u.tfa; delete u.tfaPending;
    for (const [k, v] of Object.entries(db().sessions)) if (v.userId === u.id) delete db().sessions[k];
    save(); notify(u, 'tfaOff');
    res.json({ ok: true });
  });

  /* ---------- the hotel's rule ---------- */
  app.get('/api/security', auth('settings.manage'), (req, res) => {
    const staff = db().users.filter(u => u.active !== false && u.username !== '__system');
    res.json({ ...policy(), mailReady: !!(mailCfg() && mailCfg().appUrl), counts: { all: staff.length, on: staff.filter(enabled).length, managers: staff.filter(isManager).length, managersOn: staff.filter(u => isManager(u) && enabled(u)).length } });
  });
  app.put('/api/security', auth('settings.manage'), (req, res) => {
    if (req.isDemo) return bad(res, 'Not allowed', 403);
    const v = ['off', 'managers', 'all'].includes(req.body?.require2fa) ? req.body.require2fa : 'off';
    db().settings.security = { ...(db().settings.security || {}), require2fa: v, changedAt: now(), changedBy: req.user.name };
    save(); res.json(policy());
  });

  /* ---------- "Forgot password?" ---------- */
  // Always the same answer, so nobody can find out which usernames or emails exist.
  app.post('/api/password/forgot', async (req, res) => {
    if (req.isDemo) return bad(res, 'Not allowed', 403);
    const k = req.ip, f = forgotHits.get(k);
    if (f && f.count >= 5 && f.until > Date.now()) return bad(res, 'Too many requests. Please wait 15 minutes and try again.', 429);
    forgotHits.set(k, { count: (f && f.until > Date.now() ? f.count : 0) + 1, until: Date.now() + 15 * 60e3 });
    const q = str(req.body?.login, 200).trim().toLowerCase();
    const m = mailCfg();
    // the link must point to the address set by the admin – never to whatever host the request names
    const base = m && m.appUrl ? m.appUrl.replace(/\/+$/, '') : '';
    if (q && base) {
      const hits = db().users.filter(u => u.active !== false && u.email && u.username !== '__system' && (u.username === q || u.email.toLowerCase() === q));
      for (const u of hits.slice(0, 5)) {
        const token = crypto.randomBytes(24).toString('base64url');
        u.invite = { hash: sha(token), exp: Date.now() + RESET_MIN * 60e3, createdAt: now(), by: 'self', purpose: 'reset' };
        const de = langOf(u) === 'de';
        sendMail(u.email, de ? 'Passwort zurücksetzen' : 'Reset your password', [
          de ? `Hallo ${u.name},` : `Hello ${u.name},`,
          de ? `jemand (hoffentlich du) möchte das Passwort für den Benutzernamen „${u.username}“ zurücksetzen. Der Link gilt ${RESET_MIN} Minuten und funktioniert einmal.` : `someone (hopefully you) asked to reset the password for the username "${u.username}". The link works once, for ${RESET_MIN} minutes.`,
          de ? 'Warst du das nicht? Dann ignoriere diese E-Mail – dein Passwort bleibt gleich.' : 'Wasn’t you? Ignore this email – your password stays the same.',
        ], { label: de ? 'Neues Passwort wählen' : 'Choose a new password', url: `${base}/#/join/${token}` }).catch(e => console.error('Reset email failed:', e.message));
      }
      if (hits.length) save();
    }
    res.json({ ok: true });
  });

  /** a manager's reset link, sent by email */
  function mailReset(u, url) {
    const de = langOf(u) === 'de';
    return sendMail(u.email, de ? 'Neues Passwort wählen' : 'Choose a new password', [de ? `Hallo ${u.name},` : `Hello ${u.name},`,
      de ? `deine Leitung hat dir einen Link geschickt, mit dem du ein neues Passwort wählst (Benutzername: ${u.username}). Er funktioniert einmal.` : `your manager sent you a link to choose a new password (username: ${u.username}). It works once.`],
      { label: de ? 'Neues Passwort wählen' : 'Choose a new password', url });
  }
  return { required, enabled, must, useCode, startSecondStep, notify, mailReset };
};
module.exports.totp = totp;
module.exports.b32decode = b32decode;
