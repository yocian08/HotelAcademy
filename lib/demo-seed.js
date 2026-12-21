// Sample team and activity for the public demo (/demo), so trainer and manager screens are not empty.
// Everything goes through the app's own API, so the demo data is checked exactly like real entries.
// All names are made up.
const crypto = require('crypto');

const TEAM = [
  { name: 'Lena Berger', username: 'lena', role: 'receptionist', department: 'Rezeption', startDays: 3, progress: 0.25 },
  { name: 'Jonas Wimmer', username: 'jonas', role: 'receptionist', department: 'Rezeption', startDays: 12, progress: 0.6 },
  { name: 'Aylin Demir', username: 'aylin', role: 'receptionist', department: 'Rezeption', startDays: 40, progress: 1 },
  { name: 'Tobias Gruber', username: 'tobias', role: 'receptionist', department: 'Nachtaudit', startDays: 25, progress: 0.8 },
  { name: 'Sofia Novak', username: 'sofia', role: 'trainer', department: 'Rezeption', startDays: 400, progress: 1 },
];
const NOTICES = [
  { level: 'mustread', title: 'Neue Kurtaxe ab 1. Jänner', body: 'Ab 1.1.2027 beträgt die Ortstaxe in Salzburg 3,50 € plus 0,50 € Mobilitätsbeitrag pro Person und Nacht. Bitte Gäste bei Anfragen richtig informieren.', from: 0, to: 14 },
  { level: 'update', title: 'Lift 2 wird gewartet', body: 'Heute von 10 bis 12 Uhr ist Lift 2 außer Betrieb. Gäste mit Gepäck bitte zu Lift 1 schicken.', from: 0, to: 0 },
];
const EVENTS = [
  { date: 0, start: '09:00', end: '17:00', title: 'Seminar Musikschule', room: 'Seminarraum 1', pax: 24, organiser: 'Musikschule Salzburg' },
  { date: 0, start: '18:30', end: '21:00', title: 'Geburtstagsfeier Familie Huber', room: 'Restaurant', pax: 18 },
  { date: 1, start: '08:00', end: '12:00', title: 'Schulgruppe Anreise', room: 'Lobby', pax: 46, organiser: 'BG Linz' },
];
const HANDOVER = { shift: 'Nacht', department: 'Nachtaudit', sections: {
  open: 'Zimmer 214: Gast möchte um 6 Uhr geweckt werden – erledigt. Rechnung Firma Berger noch offen, bitte heute nachfassen.',
  arrivals: 'Schulgruppe morgen 8 Uhr, Schlüssel vorbereiten.', cash: 'Kassa gezählt, alles stimmt.' } };
const FEEDBACK = [
  ['complaint', 'Check-in dauerte lange, nur eine Person an der Rezeption', 6, 2],
  ['complaint', 'Zimmer nicht ganz sauber, Haare im Bad', 9, 2],
  ['complaint', 'Heizung im Zimmer funktionierte nicht', 15, 2],
  ['compliment', 'Sehr freundliches Personal an der Rezeption, super hilfsbereit', 3, 5],
  ['compliment', 'Frühstück toll und die Kinder wurden sehr nett empfangen', 11, 5],
  ['comment', 'WLAN im Zimmer war langsam', 20, 3],
];
// the made-up sample hotel of the Shiftora demo
const GENERIC = {
  dept: { Rezeption: 'Front Desk', Nachtaudit: 'Night audit' },
  notices: [
    { level: 'mustread', title: 'New breakfast times from Monday', body: 'From Monday breakfast is served from 06:30 to 10:30, at weekends until 11:00. Please tell guests at check-in.', from: 0, to: 14 },
    { level: 'update', title: 'Lift 2 out of service this morning', body: 'Lift 2 is being serviced today from 10:00 to 12:00. Please send guests with luggage to lift 1.', from: 0, to: 0 },
  ],
  events: [
    { date: 0, start: '09:00', end: '17:00', title: 'Sales workshop', room: 'Meeting room 1', pax: 24, organiser: 'Northwind Ltd.' },
    { date: 0, start: '18:30', end: '21:00', title: 'Birthday dinner, Miller family', room: 'Restaurant', pax: 18 },
    { date: 1, start: '08:00', end: '12:00', title: 'School group arrival', room: 'Lobby', pax: 46, organiser: 'Lakeside High School' },
  ],
  handover: { shift: 'Night', department: 'Night audit', sections: {
    open: 'Room 214: wake-up call at 06:00 – done. Invoice for Berger & Co. still open, please follow up today.',
    arrivals: 'School group tomorrow at 08:00, prepare the keys.', cash: 'Float counted, all correct.' } },
  feedback: [
    ['complaint', 'Check-in took a long time, only one person at the desk', 6, 2],
    ['complaint', 'Room not quite clean, hair in the bathroom', 9, 2],
    ['complaint', 'Heating in the room did not work', 15, 2],
    ['compliment', 'Very friendly front desk team, really helpful', 3, 5],
    ['compliment', 'Great breakfast and the children were welcomed so nicely', 11, 5],
    ['comment', 'Wi-Fi in the room was slow', 20, 3],
  ],
};
const day = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);

/**
 * Fill a freshly reset demo with sample people and activity.
 * base: address of the demo API (e.g. http://127.0.0.1:3000/demo)
 * newSession(userId): makes a sign-in for that person and returns its token
 * managerId: the sample manager who writes notices, events and feedback
 */
async function seedDemo(base, newSession, managerId, { generic = false } = {}) {
  // generic: the Shiftora sample hotel – English, no real place or hotel group
  const G = generic ? GENERIC : null;
  const call = async (token, method, p, body) => {
    const r = await fetch(base + p, { method, headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token }, body: body ? JSON.stringify(body) : undefined });
    const out = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(`${method} ${p}: ${out.error || r.status}`);
    return out;
  };
  const M = newSession(managerId);

  // the team
  const people = [];
  for (const p of TEAM) {
    const u = await call(M, 'POST', '/api/users', { name: p.name, username: p.username, password: crypto.randomBytes(12).toString('hex'),
      role: p.role, department: G ? G.dept[p.department] : p.department, startDate: day(-p.startDays) });
    people.push({ ...p, id: u.id, token: newSession(u.id) });
  }

  // their progress: onboarding tasks, pages read, lessons done
  const courses = await call(M, 'GET', '/api/courses');
  for (const p of people) {
    const ob = await call(p.token, 'GET', '/api/onboarding').catch(() => null);
    const steps = ob?.steps || [];
    const upto = Math.round(steps.length * p.progress);
    for (const s of steps.slice(0, upto)) {
      if (s.type === 'task') await call(p.token, 'POST', '/api/onboarding/' + encodeURIComponent(s.id)).catch(() => {});
      else if (s.type === 'wiki' && s.refId) await call(p.token, 'POST', `/api/wiki/${s.refId}/read`).catch(() => {});
    }
    for (const c of courses.slice(0, Math.round(courses.length * p.progress))) {
      const full = await call(p.token, 'GET', '/api/courses/' + c.id).catch(() => null);
      for (const l of (full?.lessons || []).slice(0, p.progress >= 1 ? undefined : 2)) await call(p.token, 'POST', `/api/courses/${c.id}/lessons/${l.id}`).catch(() => {});
    }
  }

  // today: daily information and events
  for (const n of G ? G.notices : NOTICES) await call(M, 'POST', '/api/notices', { ...n, from: day(n.from), to: day(n.to) });
  for (const e of G ? G.events : EVENTS) await call(M, 'POST', '/api/events', { ...e, date: day(e.date) });

  // shift handover from the night
  const night = people.find(p => p.department === 'Nachtaudit');
  const ho = G ? G.handover : HANDOVER;
  if (night) await call(night.token, 'POST', '/api/handovers', { ...ho, date: day(0) }).catch(() => {});

  // guest feedback, so the feedback overview shows something
  for (const [type, description, ago, rating] of G ? G.feedback : FEEDBACK) await call(M, 'POST', '/api/feedback', { type, description, date: day(-ago), rating }).catch(() => {});
  return people.length;
}

module.exports = { seedDemo, TEAM };
