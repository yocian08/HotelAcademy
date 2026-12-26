// People may correct a checklist they signed themselves for 24 hours. Run: npm test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { startServer } = require('./helper');

const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const HOUR = 36e5;

test('edit your own signed checklist within 24 hours', async t => {
  let srv = await startServer();
  t.after(() => srv.stop());
  await srv.setup('Acme Hotel', '');
  const ok = (r, status = 200) => { assert.equal(r.status, status, JSON.stringify(r.body)); return r.body; };
  const login = async username => ok(await srv.call('POST', '/api/login', { username, password: 'secret123' }, '')).token;
  for (const n of ['anna', 'ben']) ok(await srv.call('POST', '/api/users', { name: n, username: n, password: 'secret123', role: 'receptionist' }));
  const admin = await login('admin'), anna = await login('anna'), ben = await login('ben');

  const list = ok(await srv.call('POST', '/api/checklists', { title: 'Closing', sections: [{ title: 'Desk', items: [{ text: 'Lock door', required: true }, { text: 'Lights off' }] }] }, admin));
  const [door, lights] = list.sections[0].items.map(i => i.id);
  const body = { checklistId: list.id, mode: 'online', date: '2026-01-05', shift: 'Late', notes: 'first', signedName: 'Anna', signature: PNG, items: { [door]: { checked: true } } };
  const { id } = ok(await srv.call('POST', '/api/submissions', body, anna));
  const pdf = path.join(srv.dir, 'pdfs', id + '.pdf'), firstPdf = fs.readFileSync(pdf);

  // the template changes afterwards: the signed copy stays the basis
  ok(await srv.call('DELETE', '/api/checklists/' + list.id, undefined, admin));
  const url = '/api/submissions/' + id;
  const edit = { ...body, date: '2026-01-06', notes: 'second', items: { [door]: { checked: true }, [lights]: { checked: true, note: 'done' } } };

  // only the person who signed it – not a colleague, not a manager
  ok(await srv.call('PUT', url, edit, admin), 403);
  assert.ok([403, 404].includes((await srv.call('PUT', url, edit, ben)).status));
  ok(await srv.call('PUT', url, edit, ''), 401);
  // same rules as signing: required items and a signature
  ok(await srv.call('PUT', url, { ...edit, items: {} }, anna), 400);
  ok(await srv.call('PUT', url, { ...edit, signature: '' }, anna), 400);
  assert.equal(ok(await srv.call('GET', url, undefined, anna)).notes, 'first');

  ok(await srv.call('PUT', url, edit, anna));
  const s = ok(await srv.call('GET', url, undefined, anna));
  assert.equal(s.notes, 'second'); assert.equal(s.date, '2026-01-06'); assert.ok(s.editedAt);
  assert.deepEqual(s.sections[0].items.map(i => i.checked), [true, true]);
  assert.ok(!fs.readFileSync(pdf).equals(firstPdf), 'the PDF is replaced');
  assert.equal(ok(await srv.call('GET', '/api/submissions?editable=1', undefined, anna)).length, 1);
  assert.equal(ok(await srv.call('GET', '/api/submissions?editable=1', undefined, admin)).length, 0);

  // paper: the photo stays in the PDF when only the notes change
  const list2 = ok(await srv.call('POST', '/api/checklists', { title: 'Paper', sections: [{ title: '', items: [{ text: 'A' }] }] }, admin));
  const paper = { ...body, checklistId: list2.id, mode: 'paper', items: {}, scan: PNG };
  const p = ok(await srv.call('POST', '/api/submissions', paper, anna));
  const paperPdf = path.join(srv.dir, 'pdfs', p.id + '.pdf');
  const pages = f => (fs.readFileSync(f, 'latin1').match(/\/Type \/Page\b/g) || []).length;
  assert.equal(pages(paperPdf), 2);
  ok(await srv.call('PUT', '/api/submissions/' + p.id, { ...paper, scan: undefined, notes: 'new' }, anna));
  assert.equal(pages(paperPdf), 2);
  assert.deepEqual(fs.readdirSync(path.join(srv.dir, 'pdfs')).filter(f => f.endsWith('.tmp')), []);
  await new Promise(r => setTimeout(r, 400)); // let the data be written

  // 23 hours: still allowed. 25 hours: final, and an earlier edit does not extend the time
  const age = h => d => { for (const x of d.submissions) x.createdAt = new Date(Date.now() - h * HOUR).toISOString(); };
  srv = await srv.restart(age(23));
  ok(await srv.call('PUT', url, edit, anna));
  await new Promise(r => setTimeout(r, 400));
  srv = await srv.restart(age(25));
  ok(await srv.call('PUT', url, edit, anna), 403);
  assert.equal(ok(await srv.call('GET', '/api/submissions?editable=1', undefined, anna)).length, 0);
  ok(await srv.call('GET', url, undefined, anna));
  // the kept photo is removed once nothing can be edited any more
  const list3 = ok(await srv.call('POST', '/api/submissions', { ...paper, scan: undefined }, anna));
  assert.ok(list3.id);
  await new Promise(r => setTimeout(r, 200));
  assert.deepEqual(fs.readdirSync(path.join(srv.dir, 'pdfs')).filter(f => f.endsWith('.scan')), []);
});
