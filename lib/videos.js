// Training videos: a YouTube-style library. Each video has official notes (markdown, with clickable
// timestamps like 02:15) written by trainers/managers, and private notes for every viewer.
module.exports = function videos(app, h) {
  const { db, save, id, now, auth, bad, str, can } = h;
  const EDIT = ['content.edit', 'content.central'];
  const store = k => { if (!Array.isArray(db()[k])) db()[k] = []; return db()[k]; };

  /** YouTube / Vimeo link or an uploaded file → { type, ref } */
  function parseSource(url) {
    const u = String(url || '').trim();
    let m = /(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/.exec(u);
    if (m) return { type: 'youtube', ref: m[1] };
    m = /vimeo\.com\/(?:video\/)?(\d{6,12})/.exec(u);
    if (m) return { type: 'vimeo', ref: m[1] };
    m = /^\/api\/files\/([\w.-]+\.(?:mp4|webm|mov))$/i.exec(u);
    if (m) return { type: 'file', ref: '/api/files/' + m[1] };
    return null;
  }
  const isImg = u => /^\/api\/files\/[\w.-]+\.(?:jpe?g|png|webp|gif)$/i.test(u || '') || /^https:\/\/i\.ytimg\.com\//.test(u || '');
  const duration = v => { const m = /^(?:(\d{1,2}):)?(\d{1,3}):(\d{2})$/.exec(String(v || '').trim()); return m ? String(v).trim() : ''; };

  const visible = (v, u) => (!(v.departments || []).length || !u.department || v.departments.includes(u.department) || can(u, ...EDIT))
    && (!(v.hotels || []).length || (u.hotels || []).some(x => v.hotels.includes(x)) || can(u, 'hotels.all'));
  const views = () => store('videoViews');
  const out = (v, u, full = false) => {
    const mine = views().find(x => x.videoId === v.id && x.userId === u.id);
    const o = { id: v.id, title: v.title, description: v.description, category: v.category, departments: v.departments, hotels: v.hotels || [], source: v.source,
      thumb: v.thumb || (v.source.type === 'youtube' ? `https://i.ytimg.com/vi/${v.source.ref}/hqdefault.jpg` : ''), duration: v.duration, order: v.order || 0,
      createdAt: v.createdAt, updatedAt: v.updatedAt, updatedByName: v.updatedByName, watched: !!(mine && mine.done), mayEdit: can(u, ...EDIT) };
    if (can(u, ...EDIT, 'people.view')) o.viewCount = views().filter(x => x.videoId === v.id && x.done).length;
    if (full) {
      o.notes = v.notes || '';
      o.myNote = (store('videoNotes').find(x => x.videoId === v.id && x.userId === u.id) || {}).text || '';
      if (can(u, 'people.view')) o.watchedBy = views().filter(x => x.videoId === v.id && x.done).map(x => ({ name: x.name, at: x.at }));
    }
    return o;
  };
  const input = b => {
    const source = parseSource(b.url);
    return { source, title: str(b.title, 200).trim(), description: str(b.description, 2000), notes: str(b.notes, 100000), category: str(b.category, 80).trim(),
      departments: Array.isArray(b.departments) ? b.departments.map(x => str(x, 80)).filter(Boolean) : [],
      hotels: Array.isArray(b.hotels) ? b.hotels.map(x => str(x, 40)).filter(Boolean) : [],
      thumb: isImg(b.thumb) ? b.thumb : '', duration: duration(b.duration), order: Number(b.order) || 0 };
  };

  app.locals.videoCount = u => store('videos').filter(v => visible(v, u)).length;
  app.get('/api/videos', auth('training.view', ...EDIT), (req, res) => {
    res.json(store('videos').filter(v => visible(v, req.user)).sort((a, b) => (a.order - b.order) || b.createdAt.localeCompare(a.createdAt)).map(v => out(v, req.user)));
  });
  app.get('/api/videos/:id', auth('training.view', ...EDIT), (req, res) => {
    const v = store('videos').find(x => x.id === req.params.id);
    if (!v || !visible(v, req.user)) return bad(res, 'Not found', 404);
    res.json(out(v, req.user, true));
  });
  app.post('/api/videos', auth(...EDIT), (req, res) => {
    const x = input(req.body || {});
    if (!x.source) return bad(res, 'Paste a YouTube or Vimeo link, or upload a video file');
    if (!x.title) return bad(res, 'Give the video a title');
    const v = { id: id('v'), ...x, createdAt: now(), updatedAt: now(), updatedByName: req.user.name };
    store('videos').push(v); save(); res.json(out(v, req.user, true));
  });
  app.put('/api/videos/:id', auth(...EDIT), (req, res) => {
    const v = store('videos').find(x => x.id === req.params.id);
    if (!v) return bad(res, 'Not found', 404);
    const x = input(req.body || {});
    if (!x.source) return bad(res, 'Paste a YouTube or Vimeo link, or upload a video file');
    if (!x.title) return bad(res, 'Give the video a title');
    Object.assign(v, x, { updatedAt: now(), updatedByName: req.user.name }); save(); res.json(out(v, req.user, true));
  });
  app.delete('/api/videos/:id', auth(...EDIT), (req, res) => {
    db().videos = store('videos').filter(x => x.id !== req.params.id);
    db().videoNotes = store('videoNotes').filter(x => x.videoId !== req.params.id);
    db().videoViews = views().filter(x => x.videoId !== req.params.id);
    save(); res.json({ ok: true });
  });
  /** private notes – only the writer sees them */
  app.put('/api/videos/:id/mynote', auth('training.view', ...EDIT), (req, res) => {
    const v = store('videos').find(x => x.id === req.params.id);
    if (!v || !visible(v, req.user)) return bad(res, 'Not found', 404);
    const list = store('videoNotes'), text = str(req.body?.text, 50000);
    let n = list.find(x => x.videoId === v.id && x.userId === req.user.id);
    if (!n) list.push(n = { videoId: v.id, userId: req.user.id });
    Object.assign(n, { text, updatedAt: now() }); save(); res.json({ ok: true, updatedAt: n.updatedAt });
  });
  app.post('/api/videos/:id/watched', auth('training.view', ...EDIT), (req, res) => {
    const v = store('videos').find(x => x.id === req.params.id);
    if (!v || !visible(v, req.user)) return bad(res, 'Not found', 404);
    let w = views().find(x => x.videoId === v.id && x.userId === req.user.id);
    if (!w) views().push(w = { videoId: v.id, userId: req.user.id, name: req.user.name });
    Object.assign(w, { done: req.body?.done !== false, at: now() }); save(); res.json({ ok: true, watched: w.done });
  });
};
