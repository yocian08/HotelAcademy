// JUFA Academy manager portal: competencies & qualification, daily trainee task lists,
// training dashboard, reports (CSV), audit log and media uploads.
const express = require('express');
const drills = require('./drills');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const look = require('./lookup');

const COMP_STATUSES = ['not_started', 'in_training', 'supervised', 'pending', 'approved', 'retraining'];
const UPLOAD_TYPES = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp', mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', pdf: 'application/pdf' };
const DAY = 864e5;

module.exports = function academy(app, h) {
  const { db, save, id, now, auth, bad, str, tx, pick, hasText, langOf, canEdit, can, publicUser, passed, onboardingFor, uploadDir, userHere } = h;
  const staffList = req => db().users.filter(u => u.active !== false && u.username !== '__system' && (!req || userHere(req.hotel, u)));
  // A person (or a record about a person) is only reachable from the hotel that person works in.
  const userInHotel = (req, uid) => { const u = db().users.find(x => x.id === uid); return u && userHere(req.hotel, u) ? u : null; };
  const taskReachable = (req, t) => t && (t.userId === req.user.id || (can(req.user, 'daily.manage') && !!userInHotel(req, t.userId)));
  const forDept = (item, u) => !(item.departments || []).length || (item.departments || []).includes(u.department);
  const addMonths = (iso, m) => { const d = new Date(iso); d.setMonth(d.getMonth() + m); return d.toISOString(); };
  const expiryState = exp => !exp ? null : (new Date(exp) < new Date() ? 'expired' : (new Date(exp) - Date.now() < 30 * DAY ? 'expiring' : null));

  /* ---------- status calculations ---------- */
  function courseStatus(u, c) {
    const p = look(db()).progress(u.id, c.id);
    const passedAt = p ? p.attempts.filter(a => a.passed).map(a => a.at).sort().pop() || null : null;
    const best = p && p.attempts.length ? Math.max(...p.attempts.map(a => a.score)) : null;
    const expiresAt = passedAt && c.validMonths ? addMonths(passedAt, c.validMonths) : null;
    const exp = expiryState(expiresAt);
    const status = !passedAt ? (p && (p.attempts.length || p.lessonsDone.length) ? 'in_progress' : 'open') : (exp === 'expired' ? 'expired' : 'passed');
    return { courseId: c.id, title: c.title, mandatory: !!c.mandatory, required: !!c.mandatory && c.published && forDept(c, u), status, best, attempts: p ? p.attempts.length : 0, passedAt, expiresAt, expiring: exp === 'expiring' };
  }
  function compStatus(u, comp) {
    const r = look(db()).compRecord(u.id, comp.id);
    const approvedAt = r && r.status === 'approved' ? r.at : null;
    const expiresAt = approvedAt && comp.validMonths ? addMonths(approvedAt, comp.validMonths) : null;
    const exp = expiryState(expiresAt);
    const status = !r ? 'not_started' : (r.status === 'approved' && exp === 'expired' ? 'retraining' : r.status);
    return { compId: comp.id, title: comp.title, required: forDept(comp, u), status, by: r ? userName(r.by) : '', at: r ? r.at : null, note: r ? r.note : '', expiresAt, expiring: exp === 'expiring', expired: exp === 'expired' };
  }
  const userName = uid => look(db()).user(uid)?.name || '';
  function qualification(u) {
    const comps = db().competencies.map(c => compStatus(u, c)).filter(c => c.required);
    const courses = db().courses.map(c => courseStatus(u, c)).filter(c => c.required);
    const compsDone = comps.filter(c => c.status === 'approved').length;
    const coursesDone = courses.filter(c => c.status === 'passed').length;
    const total = comps.length + courses.length;
    const ready = total > 0 && compsDone === comps.length && coursesDone === courses.length;
    const q = u.qualification || null;
    const status = q?.status === 'approved' ? (ready ? 'approved' : 'approved_outdated') : (ready ? 'awaiting_approval' : 'in_training');
    return { status, ready, pct: total ? Math.round(100 * (compsDone + coursesDone) / total) : 0, compsDone, compsTotal: comps.length, coursesDone, coursesTotal: courses.length,
      approvedBy: q ? userName(q.by) : '', approvedAt: q?.at || null, note: q?.note || '' };
  }
  /** the person's last try per Shiji test-system exercise, with the number they gave and the trainer's check */
  function drillResults(d, uid) {
    const last = drills.latestRuns(d, uid);
    return (d.drills || []).filter(x => last[x.id]).map(x => ({ id: x.id, title: x.title, ref: drills.refOf(x), last: drills.runOut(last[x.id]) }));
  }
  function personReport(u) {
    const d = db();
    return {
      user: publicUser(u), qualification: qualification(u), onboarding: onboardingFor(u), practice: u.practice || {}, drills: drillResults(d, u.id),
      courses: d.courses.filter(c => c.published).map(c => courseStatus(u, c)),
      competencies: d.competencies.map(c => compStatus(u, c)),
      dailyTasks: d.dailyTasks.filter(t => t.userId === u.id).sort((a, b) => b.date.localeCompare(a.date)).map(dailyOut),
      practical: d.submissions.filter(s => s.userId === u.id || (d.checklists.find(c => c.id === s.checklistId)?.trainer && (s.notes || '').includes(u.name)))
        .map(s => ({ id: s.id, title: s.title, date: s.date, signedName: s.signedName, trainer: !!d.checklists.find(c => c.id === s.checklistId)?.trainer })),
      reads: d.wikiReads.filter(r => r.userId === u.id).map(r => ({ title: d.wiki.find(w => w.id === r.pageId)?.title || '?', at: r.at, required: !!d.wiki.find(w => w.id === r.pageId)?.requireRead })),
    };
  }

  /* ---------- competencies ---------- */
  function compFields(b) {
    return { title: hasText(b.title) ? tx(b.title, 200) : 'Competency', description: tx(b.description, 1000), departments: (b.departments || []).map(x => str(x, 80)),
      validMonths: Math.max(0, Math.min(120, Number(b.validMonths) || 0)), order: Number(b.order) || 0 };
  }
  app.get('/api/competencies', auth(), (req, res) => res.json(db().competencies.slice().sort((a, b) => (a.order || 0) - (b.order || 0))));
  app.post('/api/competencies', auth('content.central'), (req, res) => { const c = { id: id('m'), ...compFields(req.body || {}) }; db().competencies.push(c); save(); res.json(c); });
  app.put('/api/competencies/:id', auth('content.central'), (req, res) => {
    const c = db().competencies.find(x => x.id === req.params.id);
    if (!c) return bad(res, 'Not found', 404);
    Object.assign(c, compFields(req.body || {})); save(); res.json(c);
  });
  app.delete('/api/competencies/:id', auth('content.central'), (req, res) => {
    db().competencies = db().competencies.filter(x => x.id !== req.params.id);
    db().compRecords = db().compRecords.filter(x => x.compId !== req.params.id);
    save(); res.json({ ok: true });
  });

  app.get('/api/competency-matrix', auth('competencies.signoff', 'people.view'), (req, res) => {
    const dep = str(req.query.department, 80);
    const users = staffList(req).filter(u => !dep || u.department === dep);
    const comps = db().competencies.slice().sort((a, b) => (a.order || 0) - (b.order || 0));
    res.json({ comps, rows: users.map(u => ({ user: publicUser(u), qualification: qualification(u), cells: comps.map(c => compStatus(u, c)) })) });
  });
  // Set a competency status for one person. Trainers sign off; nobody signs off themselves.
  app.put('/api/competency-records', auth('competencies.signoff'), (req, res) => {
    const b = req.body || {};
    const u = userInHotel(req, b.userId);
    const comp = db().competencies.find(x => x.id === b.compId);
    if (!u || !comp) return bad(res, 'Not found', 404);
    if (!COMP_STATUSES.includes(b.status)) return bad(res, 'Unknown status');
    if (u.id === req.user.id && !can(req.user, 'settings.manage')) return bad(res, "You can't sign off your own competencies", 403);
    const d = db();
    let r = d.compRecords.find(x => x.userId === u.id && x.compId === comp.id);
    if (!r) { r = { userId: u.id, compId: comp.id, history: [] }; d.compRecords.push(r); }
    Object.assign(r, { status: b.status, by: req.user.id, at: now(), note: str(b.note, 1000) });
    r.history.push({ status: b.status, by: req.user.id, at: r.at, note: r.note });
    save();
    res.json(compStatus(u, comp));
  });
  app.get('/api/competency-records/:userId/:compId', auth('competencies.signoff', 'people.view'), (req, res) => {
    if (!userInHotel(req, req.params.userId)) return bad(res, 'Not found', 404);
    const r = db().compRecords.find(x => x.userId === req.params.userId && x.compId === req.params.compId);
    res.json((r?.history || []).map(x => ({ ...x, byName: userName(x.by) })).reverse());
  });

  // Final qualification approval – hotel manager or admin only.
  app.post('/api/qualification/:userId', auth('qualification.approve'), (req, res) => {
    const u = userInHotel(req, req.params.userId);
    if (!u) return bad(res, 'Not found', 404);
    if (u.id === req.user.id) return bad(res, "You can't approve your own qualification", 403);
    if (req.body?.revoke) { delete u.qualification; save(); return res.json(qualification(u)); }
    if (!qualification(u).ready && !req.body?.override) return bad(res, 'Not all required competencies and mandatory courses are completed yet');
    u.qualification = { status: 'approved', by: req.user.id, at: now(), note: str(req.body?.note, 1000) };
    save();
    res.json(qualification(u));
  });

  /* ---------- people progress ---------- */
  app.get('/api/academy/person/:id', auth(), (req, res) => {
    const uid = req.params.id === 'me' ? req.user.id : req.params.id;
    if (uid !== req.user.id ? !can(req.user, 'people.view') : !can(req.user, 'progress.view', 'people.view')) return bad(res, 'You do not have permission for this', 403);
    const u = db().users.find(x => x.id === uid);
    if (!u || (u.id !== req.user.id && !userHere(req.hotel, u))) return bad(res, 'Not found', 404);
    const r = personReport(u);
    // Works-council mode: others only see whether and when a training was completed, not scores or attempts.
    if (u.id !== req.user.id && db().settings?.privacy?.worksCouncil) {
      r.courses = r.courses.map(c => ({ ...c, best: null, attempts: null }));
      r.practice = {}; r.drills = r.drills.map(x => ({ ...x, last: { at: x.last.at, ref: x.last.ref, review: x.last.review && { status: x.last.review.status } } }));
      r.privacy = 'works-council';
    }
    res.json(r);
  });

  /* ---------- daily trainee task lists ---------- */
  function dailyOut(t) {
    return { ...t, userName: userName(t.userId), trainerName: userName(t.trainerId), approvedByName: t.approvedBy ? userName(t.approvedBy) : '' };
  }
  app.get('/api/daily', auth(), (req, res) => {
    let list = db().dailyTasks;
    if (!can(req.user, 'daily.manage')) list = list.filter(t => t.userId === req.user.id);
    else list = list.filter(t => userHere(req.hotel, db().users.find(u => u.id === t.userId) || {}));
    if (can(req.user, 'daily.manage') && req.query.userId) list = list.filter(t => t.userId === req.query.userId);
    if (req.query.open) list = list.filter(t => !t.approvedAt);
    res.json(list.slice().sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)).slice(0, 300).map(dailyOut));
  });
  app.get('/api/daily/:id', auth(), (req, res) => {
    const t = db().dailyTasks.find(x => x.id === req.params.id);
    if (!taskReachable(req, t)) return bad(res, 'Not found', 404);
    res.json(dailyOut(t));
  });
  const taskList = arr => (Array.isArray(arr) ? arr : []).map(x => ({ text: str(x.text, 500), done: !!x.done })).filter(x => x.text.trim()).slice(0, 50);
  app.post('/api/daily', auth('daily.manage'), (req, res) => {
    const b = req.body || {};
    const u = userInHotel(req, b.userId);
    if (!u) return bad(res, 'Choose the trainee');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(b.date || '')) return bad(res, 'Pick the date');
    const t = { id: id('d'), userId: u.id, trainerId: req.user.id, date: b.date, shift: str(b.shift, 80), department: str(b.department || u.department, 80),
      objective: str(b.objective, 2000), tasks: taskList(b.tasks), trainerComment: '', reflection: '', submittedAt: null, approvedBy: null, approvedAt: null, createdAt: now() };
    if (!t.tasks.length) return bad(res, 'Add at least one task');
    db().dailyTasks.push(t); save(); res.json(dailyOut(t));
  });
  app.put('/api/daily/:id', auth(), (req, res) => {
    const t = db().dailyTasks.find(x => x.id === req.params.id);
    const isTrainer = can(req.user, 'daily.manage');
    if (!taskReachable(req, t)) return bad(res, 'Not found', 404);
    const b = req.body || {};
    if (t.approvedAt && !b.reopen) return bad(res, 'This task list is already approved');
    if (t.userId === req.user.id && !isTrainer || (t.userId === req.user.id && b.approve)) {
      // trainee: tick tasks, write reflection, submit – never approve their own list
      if (Array.isArray(b.done)) t.tasks.forEach((x, k) => { x.done = !!b.done[k]; });
      if ('reflection' in b) t.reflection = str(b.reflection, 4000);
      if (b.submit) t.submittedAt = now();
      if (b.approve) return bad(res, "You can't approve your own task list", 403);
    }
    if (isTrainer && t.userId !== req.user.id) {
      if ('objective' in b) t.objective = str(b.objective, 2000);
      if ('shift' in b) t.shift = str(b.shift, 80);
      if (/^\d{4}-\d{2}-\d{2}$/.test(b.date || '')) t.date = b.date;
      if (Array.isArray(b.tasks)) t.tasks = taskList(b.tasks);
      else if (Array.isArray(b.done)) t.tasks.forEach((x, k) => { x.done = !!b.done[k]; });
      if ('trainerComment' in b) t.trainerComment = str(b.trainerComment, 4000);
      if (b.approve) { t.approvedBy = req.user.id; t.approvedAt = now(); }
      if (b.reopen) { t.approvedBy = null; t.approvedAt = null; }
    }
    save(); res.json(dailyOut(t));
  });
  app.delete('/api/daily/:id', auth('daily.manage'), (req, res) => {
    const t = db().dailyTasks.find(x => x.id === req.params.id);
    if (!t) return res.json({ ok: true });
    if (!taskReachable(req, t)) return bad(res, 'Not found', 404);
    db().dailyTasks = db().dailyTasks.filter(x => x !== t); save(); res.json({ ok: true });
  });

  /* ---------- training dashboard ---------- */
  app.get('/api/academy/dashboard', auth('dashboard.view'), (req, res) => {
    const d = db();
    const users = staffList(req), userIds = new Set(users.map(u => u.id));
    const q = users.map(u => ({ u, q: qualification(u) }));
    const expiring = [], outstanding = [];
    for (const u of users) {
      for (const c of d.courses.filter(c => c.published)) {
        const s = courseStatus(u, c);
        if (s.required && s.expiring) expiring.push({ userId: u.id, name: u.name, kind: 'course', title: c.title, expiresAt: s.expiresAt });
        if (s.required && s.status !== 'passed') outstanding.push({ userId: u.id, name: u.name, kind: 'course', title: c.title, status: s.status });
      }
      for (const c of d.competencies) {
        const s = compStatus(u, c);
        if (!s.required) continue;
        if (s.expiring || s.expired) expiring.push({ userId: u.id, name: u.name, kind: 'competency', title: c.title, expiresAt: s.expiresAt, expired: s.expired });
      }
    }
    const allCourse = users.flatMap(u => d.courses.filter(c => c.published).map(c => courseStatus(u, c)));
    const deps = [...new Set(users.map(u => u.department).filter(Boolean))];
    const pending = d.compRecords.filter(r => r.status === 'pending' && userIds.has(r.userId))
      .map(r => ({ userId: r.userId, name: userName(r.userId), title: d.competencies.find(c => c.id === r.compId)?.title || '?' }));
    res.json({
      totals: {
        employees: users.length,
        trainees: q.filter(x => x.q.status === 'in_training' || x.q.status === 'awaiting_approval').length,
        qualified: q.filter(x => x.q.status === 'approved').length,
        modulesCompleted: allCourse.filter(c => c.status === 'passed').length,
        modulesOutstanding: outstanding.length,
        examsPassed: allCourse.filter(c => c.status === 'passed').length,
        avgBest: (() => { const s = allCourse.map(c => c.best).filter(x => x !== null); return s.length && !(d.settings?.privacy?.worksCouncil && users.length < (d.settings.privacy.minGroup || 5)) ? Math.round(s.reduce((a, b) => a + b, 0) / s.length) : null; })(),
        practicalApproved: d.compRecords.filter(r => r.status === 'approved' && userIds.has(r.userId)).length,
        practicalRecords: d.submissions.filter(s => userIds.has(s.userId) && look(d).checklist(s.checklistId)?.trainer).length,
        openDaily: d.dailyTasks.filter(t => !t.approvedAt && userIds.has(t.userId)).length,
      },
      awaitingApproval: q.filter(x => x.q.status === 'awaiting_approval').map(x => ({ userId: x.u.id, name: x.u.name, department: x.u.department })),
      pendingAssessments: pending,
      expiring: expiring.sort((a, b) => String(a.expiresAt).localeCompare(String(b.expiresAt))),
      outstanding: outstanding.slice(0, 200),
      departments: deps.map(dep => { const qs = q.filter(x => x.u.department === dep); return { department: dep, people: qs.length, pct: qs.length ? Math.round(qs.reduce((n, x) => n + x.q.pct, 0) / qs.length) : 0, qualified: qs.filter(x => x.q.status === 'approved').length }; }),
    });
  });

  /* ---------- reports (CSV for Excel) ---------- */
  const csv = rows => '﻿' + rows.map(r => r.map(v => { const s = String(v ?? ''); return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }).join(';')).join('\r\n');
  const fmt = iso => iso ? String(iso).slice(0, 16).replace('T', ' ') : '';
  app.get('/api/reports/:type', auth('reports.view'), (req, res) => {
    const d = db();
    const lang = langOf(req.user);
    const de = lang === 'de';
    const L = v => pick(v, lang);
    const dep = str(req.query.department, 80);
    const users = staffList(req).filter(u => (!dep || u.department === dep) && (!req.query.userId || u.id === req.query.userId));
    const H = (en, ger) => (de ? ger : en);
    const ST = { not_started: H('Not started', 'Nicht begonnen'), in_training: H('In training', 'In Schulung'), supervised: H('Practised under supervision', 'Unter Aufsicht geübt'), pending: H('Assessment pending', 'Bewertung ausstehend'), approved: H('Approved', 'Freigegeben'), retraining: H('Retraining required', 'Nachschulung nötig'),
      awaiting_approval: H('Awaiting manager approval', 'Wartet auf Freigabe'), approved_outdated: H('Qualified – training expired', 'Qualifiziert – Schulung abgelaufen'), open: H('Not started', 'Nicht begonnen'), in_progress: H('In progress', 'In Bearbeitung'), passed: H('Passed', 'Bestanden'), expired: H('Expired', 'Abgelaufen'), expiring: H('Expires soon', 'Läuft bald ab'),
      staff: H('Employee', 'Mitarbeiter:in'), trainer: H('Trainer', 'Trainer:in'), manager: H('Front Office Manager', 'Front Office Manager:in'), hotelmanager: H('Hotel manager', 'Hotelmanager:in'), admin: 'Admin' };
    const S = k => ST[k] || k;
    const type = req.params.type.replace(/\.csv$/, '');
    let rows;
    if (type === 'people') {
      rows = [[H('Name', 'Name'), H('Department', 'Abteilung'), H('Role', 'Rolle'), H('Start date', 'Startdatum'), H('Qualification', 'Qualifikation'), H('Progress %', 'Fortschritt %'), H('Competencies approved', 'Kompetenzen freigegeben'), H('Mandatory courses passed', 'Pflichtkurse bestanden'), H('Approved by', 'Freigegeben von'), H('Approved at', 'Freigegeben am')]];
      for (const u of users) { const q = qualification(u); rows.push([u.name, u.department, S(u.role), u.startDate, S(q.status), q.pct, `${q.compsDone}/${q.compsTotal}`, `${q.coursesDone}/${q.coursesTotal}`, q.approvedBy, fmt(q.approvedAt)]); }
    } else if (type === 'departments') {
      rows = [[H('Department', 'Abteilung'), H('Employees', 'Mitarbeitende'), H('Qualified', 'Qualifiziert'), H('Average progress %', 'Ø Fortschritt %')]];
      for (const dp of [...new Set(users.map(u => u.department))]) { const us = users.filter(u => u.department === dp); const qs = us.map(qualification); rows.push([dp || '-', us.length, qs.filter(q => q.status === 'approved').length, qs.length ? Math.round(qs.reduce((n, q) => n + q.pct, 0) / qs.length) : 0]); }
    } else if (type === 'exams') {
      if (d.settings?.privacy?.worksCouncil) {
        // works-council mode: only completed trainings with their date (no scores, no failed attempts)
        rows = [[H('Name', 'Name'), H('Department', 'Abteilung'), H('Course', 'Kurs'), H('Passed on', 'Bestanden am')]];
        for (const p of d.progress) { const u = users.find(x => x.id === p.userId); const c = d.courses.find(x => x.id === p.courseId); const at = p.attempts.filter(a => a.passed).map(a => a.at).sort().pop(); if (u && c && at) rows.push([u.name, u.department, L(c.title), fmt(at)]); }
      } else {
      rows = [[H('Name', 'Name'), H('Department', 'Abteilung'), H('Course', 'Kurs'), H('Date', 'Datum'), H('Score %', 'Ergebnis %'), H('Passed', 'Bestanden')]];
      for (const p of d.progress) { const u = users.find(x => x.id === p.userId); const c = d.courses.find(x => x.id === p.courseId); if (!u || !c) continue; for (const a of p.attempts) rows.push([u.name, u.department, L(c.title), fmt(a.at), a.score, a.passed ? H('yes', 'ja') : H('no', 'nein')]); }
      }
    } else if (type === 'practical') {
      rows = [[H('Date', 'Datum'), H('Checklist', 'Checkliste'), H('Signed by', 'Unterschrieben von'), H('Items ticked', 'Punkte abgehakt'), H('Notes', 'Notizen'), H('Record', 'Datensatz')]];
      // only records of people in this hotel (and department / person filter)
      for (const s of d.submissions.filter(s => users.some(u => u.id === s.userId) && d.checklists.find(c => c.id === s.checklistId)?.trainer)) { const items = s.sections.flatMap(x => x.items); rows.push([s.date, s.title, s.signedName, `${items.filter(i => i.checked).length}/${items.length}`, s.notes, s.id]); }
    } else if (type === 'outstanding') {
      rows = [[H('Name', 'Name'), H('Department', 'Abteilung'), H('Type', 'Art'), H('Training', 'Schulung'), H('Status', 'Status'), H('Expires', 'Läuft ab')]];
      for (const u of users) {
        for (const c of d.courses.filter(c => c.published)) { const s = courseStatus(u, c); if (s.required && (s.status !== 'passed' || s.expiring)) rows.push([u.name, u.department, H('Course', 'Kurs'), L(c.title), S(s.expiring ? 'expiring' : s.status), fmt(s.expiresAt)]); }
        for (const c of d.competencies) { const s = compStatus(u, c); if (s.required && (s.status !== 'approved' || s.expiring)) rows.push([u.name, u.department, H('Competency', 'Kompetenz'), L(c.title), S(s.expiring ? 'expiring' : s.status), fmt(s.expiresAt)]); }
      }
    } else if (type === 'qualifications') {
      rows = [[H('Name', 'Name'), H('Department', 'Abteilung'), H('Competency', 'Kompetenz'), H('Status', 'Status'), H('By', 'Von'), H('Date', 'Datum'), H('Note', 'Notiz')]];
      for (const r of d.compRecords) { const u = users.find(x => x.id === r.userId); const c = d.competencies.find(x => x.id === r.compId); if (!u || !c) continue; for (const hh of r.history || []) rows.push([u.name, u.department, L(c.title), S(hh.status), userName(hh.by), fmt(hh.at), hh.note]); }
      for (const u of users.filter(u => u.qualification)) rows.push([u.name, u.department, H('FINAL QUALIFICATION', 'GESAMTQUALIFIKATION'), S(u.qualification.status), userName(u.qualification.by), fmt(u.qualification.at), u.qualification.note]);
    } else if (type === 'acknowledgements') {
      rows = [[H('Name', 'Name'), H('Department', 'Abteilung'), H('Document', 'Dokument'), H('Required reading', 'Pflichtlektüre'), H('Confirmed at', 'Bestätigt am')]];
      for (const r of d.wikiReads) { const u = users.find(x => x.id === r.userId); const w = d.wiki.find(x => x.id === r.pageId); if (u && w) rows.push([u.name, u.department, L(w.title), w.requireRead ? H('yes', 'ja') : H('no', 'nein'), fmt(r.at)]); }
      for (const s of d.submissions.filter(s => /acknowledg|bestätigung/i.test(s.title))) { const u = users.find(x => x.id === s.userId); if (u) rows.push([u.name, u.department, s.title + ': ' + (s.sections[0]?.items[0]?.note || ''), H('signed', 'unterschrieben'), s.date]); }
    } else if (type === 'daily') {
      rows = [[H('Date', 'Datum'), H('Trainee', 'Auszubildende:r'), H('Trainer', 'Trainer:in'), H('Shift', 'Schicht'), H('Objective', 'Lernziel'), H('Tasks done', 'Aufgaben erledigt'), H('Trainer comment', 'Kommentar Trainer:in'), H('Reflection', 'Reflexion'), H('Approved', 'Freigegeben')]];
      for (const t of d.dailyTasks.filter(t => users.some(u => u.id === t.userId))) rows.push([t.date, userName(t.userId), userName(t.trainerId), t.shift, t.objective, `${t.tasks.filter(x => x.done).length}/${t.tasks.length}`, t.trainerComment, t.reflection, t.approvedAt ? fmt(t.approvedAt) + ' ' + userName(t.approvedBy) : '']);
    } else return bad(res, 'Unknown report', 404);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${type}-${now().slice(0, 10)}.csv"`);
    res.send(csv(rows));
  });

  /* ---------- audit log ---------- */
  app.get('/api/audit', auth('audit.view'), (req, res) => {
    // only this hotel's entries (older entries without a hotel: by the person who made them)
    const byId = new Map(db().users.map(u => [u.id, u]));
    let list = (db().audit || []).filter(a => !req.hotel || (a.hotelId ? a.hotelId === req.hotel : (a.userId ? userHere(req.hotel, byId.get(a.userId) || {}) : can(req.user, 'hotels.all'))));
    if (req.query.userId) list = list.filter(a => a.userId === req.query.userId);
    if (req.query.q) { const n = String(req.query.q).toLowerCase(); list = list.filter(a => (a.userName + ' ' + a.path).toLowerCase().includes(n)); }
    res.json(list.slice(-1000).reverse());
  });

  /* ---------- uploads (photos, screenshots, videos, PDFs) ---------- */
  app.post('/api/files', auth('files.upload', 'content.edit'), express.raw({ type: () => true, limit: '200mb' }), (req, res) => {
    const name = String(req.headers['x-filename'] || 'file');
    const ext = (name.split('.').pop() || '').toLowerCase();
    if (!UPLOAD_TYPES[ext]) return bad(res, 'Only photos (jpg, png, gif, webp), videos (mp4, webm, mov) and PDFs can be uploaded');
    if (!req.body || !req.body.length) return bad(res, 'The file is empty');
    const file = crypto.randomBytes(12).toString('hex') + '.' + ext;
    fs.writeFileSync(path.join(uploadDir(), file), req.body);
    res.json({ url: '/api/files/' + file, kind: UPLOAD_TYPES[ext].split('/')[0], name: name.slice(0, 120) });
  });
  // Uploaded files are only served to signed-in staff.
  app.get('/api/files/:file', auth(), (req, res) => {
    const f = req.params.file;
    if (!/^[a-f0-9]{24}\.[a-z0-9]+$/.test(f)) return bad(res, 'Not found', 404);
    const p = path.join(uploadDir(), f);
    if (!fs.existsSync(p)) return bad(res, 'Not found', 404);
    res.setHeader('Content-Type', UPLOAD_TYPES[f.split('.').pop()] || 'application/octet-stream');
    res.setHeader('Cache-Control', 'private, max-age=86400');
    res.sendFile(p);
  });
  // Screenshots of the Shiji SOPs (part of the JUFA template): real system screens, so signed-in staff only.
  const sopImgDir = path.join(__dirname, 'templates', 'sop-img');
  app.get('/api/sopimg/:file', auth(), (req, res) => {
    const f = req.params.file;
    if (!/^(?:[a-z]+-p\d{2}-\d|pms-\d{2})\.jpg$/.test(f) || !fs.existsSync(path.join(sopImgDir, f))) return bad(res, 'Not found', 404);
    res.setHeader('Cache-Control', 'private, max-age=604800');
    res.sendFile(path.join(sopImgDir, f));
  });
};
