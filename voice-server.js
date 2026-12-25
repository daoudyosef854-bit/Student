// الرسائل الصوتية + المكتبات + ملف التطبيق
const fs = require('fs'), path = require('path');
const AUDIO = { 'audio/webm': 'webm', 'audio/mp4': 'm4a', 'audio/x-m4a': 'm4a', 'audio/mpeg': 'mp3', 'audio/mp3': 'mp3', 'audio/ogg': 'ogg', 'audio/wav': 'wav', 'audio/x-wav': 'wav', 'audio/aac': 'aac' };
const NAMES = { voice: 'رسالة صوتية', audio: 'ملف صوتي', book: 'كتاب', general: 'كتاب في المكتبة العامة', apk: 'تطبيق' };
module.exports = ({ db, DIR, who, isAdmin, json, save, addNotice, notify, inMaint }) => {
  const dir = path.join(DIR, 'voice');
  const send = (req, res, v, download) => {
    const f = path.join(dir, v.id);
    if (!fs.existsSync(f)) return json(res, 404, {});
    const size = fs.statSync(f).size, m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
    let a = 0, b = size - 1;
    if (m && m[1]) { a = +m[1]; if (m[2]) b = Math.min(+m[2], b); } else if (m && m[2]) a = Math.max(0, size - +m[2]);
    if (a > b) { res.writeHead(416, { 'Content-Range': 'bytes */' + size }); return res.end(); }
    const h = { 'Content-Type': v.type, 'Accept-Ranges': 'bytes', 'Content-Length': b - a + 1, 'X-Content-Type-Options': 'nosniff' };
    if (download) h['Content-Disposition'] = "attachment; filename*=UTF-8''" + encodeURIComponent(v.title).replace(/'/g, '%27') + '.' + (v.type === 'application/pdf' ? 'pdf' : v.kind === 'apk' ? 'apk' : AUDIO[v.type]);
    if (m) h['Content-Range'] = `bytes ${a}-${b}/${size}`;
    res.writeHead(m ? 206 : 200, h); fs.createReadStream(f, { start: a, end: b }).pipe(res);
  };
  const track = (v, uid) => {
    if (!uid || uid === 'admin1') return;
    v.seen = v.seen || {};
    v.seen[uid] = { name: String((((db().c || {}).users || {})[uid] || {}).name || 'طالب'), ts: Date.now() };
    save();
  };
  return (req, res, url) => {
    if (url === '/voice.js') { res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-cache' }); fs.createReadStream(path.join(__dirname, 'voice.js')).pipe(res); return true; }
    if (url !== '/app.apk' && !url.startsWith('/api/voice')) return false;
    const DB = db(), list = DB.voice = DB.voice || [], id = url.split('/')[3], q = new URLSearchParams(req.url.split('?')[1] || '');
    const apk = list.find(x => x.kind === 'apk');
    if (url === '/app.apk') { apk ? send(req, res, apk, true) : json(res, 404, {}); return true; }
    const adm = isAdmin(req);
    if (!who(req) && !adm) { json(res, 401, {}); return true; }
    if (req.method === 'GET') {
      const hide = !adm && inMaint();
      if (!id) json(res, 200, { admin: adm, apk: !!apk && !hide, list: hide ? [] : list.filter(x => x.kind !== 'apk' && (adm || !x.hidden)).map(x => { const { seen, ...r } = x; return adm ? x : r; }).reverse() });
      else { const v = !hide && list.find(x => x.id === id && (adm || !x.hidden)); if (v && q.has('dl')) track(v, who(req)); v ? send(req, res, v, q.has('dl')) : json(res, 404, {}); }
      return true;
    }
    if (req.method === 'POST' && url.endsWith('/view')) {
      const v = list.find(x => x.id === id && !x.hidden);
      if (v && !inMaint()) track(v, who(req));
      req.resume(); json(res, 200, {}); return true;
    }
    if (!adm || req.headers['x-up'] !== '1') { json(res, 401, {}); return true; }
    const remove = v => { list.splice(list.indexOf(v), 1); fs.rm(path.join(dir, v.id), { force: true }, () => {}); };
    if (req.method === 'DELETE') {
      const v = list.find(x => x.id === id);
      if (!v) { json(res, 404, {}); return true; }
      remove(v); save(); addNotice('del', 'تم حذف ' + NAMES[v.kind || 'voice'] + ' 🗑️', '«' + v.title + '»', '/'); json(res, 200, { ok: true }); return true;
    }
    if (req.method === 'PATCH') {
      const v = list.find(x => x.id === id);
      if (!v) { json(res, 404, {}); return true; }
      const t = String(q.get('title') || '').trim().slice(0, 100);
      if (t) v.title = t;
      if (q.has('hidden')) v.hidden = q.get('hidden') === '1';
      save(); json(res, 200, { ok: true }); return true;
    }
    if (req.method !== 'POST') { json(res, 405, {}); return true; }
    const kind = q.get('kind'), ct = String(req.headers['content-type'] || '').split(';')[0];
    const type = kind === 'apk' ? 'application/vnd.android.package-archive' : kind === 'book' || kind === 'general' ? 'application/pdf' : AUDIO[ct] ? ct : '';
    if (!NAMES[kind] || !type) { req.resume(); json(res, 400, {}); return true; }
    fs.mkdirSync(dir, { recursive: true });
    const v = { id: 'v' + Date.now().toString(36), ts: Date.now(), kind, type, title: String(q.get('title') || '').trim().slice(0, 100) || NAMES[kind] };
    const f = path.join(dir, v.id), out = fs.createWriteStream(f);
    let n = 0, done = false;
    const fail = code => { if (done) return; done = true; req.unpipe(out); req.resume(); out.destroy(); fs.rm(f, { force: true }, () => {}); if (!res.headersSent) json(res, code, {}); };
    req.on('data', d => { n += d.length; if (n > 500e6) fail(413); });
    req.on('aborted', () => fail(400)); out.on('error', () => fail(500));
    out.on('finish', () => {
      if (done) return;
      const head = Buffer.alloc(4), fd = fs.openSync(f, 'r'); fs.readSync(fd, head, 0, 4, 0); fs.closeSync(fd);
      if (!n || (type === 'application/pdf' && head.toString() !== '%PDF') || (kind === 'apk' && head.toString('latin1', 0, 2) !== 'PK')) return fail(400);
      done = true;
      if (kind === 'apk') { const old = list.find(x => x.kind === 'apk'); if (old) remove(old); }
      list.push(v); save();
      if (kind !== 'apk') notify('msg', 'جديد: ' + NAMES[kind] + ' ✨', v.title, '/');
      json(res, 200, { ok: true });
    });
    req.pipe(out); return true;
  };
};
