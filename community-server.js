const fs = require('fs'), path = require('path'), crypto = require('crypto'), bad = require('./moderation');
module.exports = ({ db, DIR, who, json, big, save, notify, isBack }) => {
  const IMG = path.join(DIR, 'posts'), R = ['👍', '❤️', '😂', '😮', '😢'];
  const id = () => crypto.randomBytes(8).toString('hex');
  return async (req, res, url) => {
    if (url === '/community') { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' }); res.end(fs.readFileSync(path.join(__dirname, 'community.html'))); return true; }
    if (url.startsWith('/community-img/')) {
      if (!who(req)) { json(res, 401, {}); return true; }
      fs.readFile(path.join(IMG, path.basename(url)), (e, b) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': 'image/jpeg', 'Cache-Control': 'private, max-age=604800' }); res.end(b); });
      return true;
    }
    if (url !== '/api/community') return false;
    const DB = db(), uid = who(req), admin = uid === 'admin1', u = uid && DB.c.users[uid];
    if (!uid || (!admin && (!u || u.banned))) { json(res, 401, {}); return true; }
    const P = DB.posts = DB.posts || [], N = DB.pn = DB.pn || {};
    const name = admin ? 'المنسق يوسف محمد' : String(u.name || 'طالب');
    const tell = (to, text, post) => {
      if (to === uid) return;
      (N[to] = N[to] || []).unshift({ id: id(), ts: Date.now(), text: name + ' ' + text, post, read: false }); N[to].length = Math.min(N[to].length, 50);
      // نوع test: إشعار على الجهاز بس، من غير نافذة «تمام» الإجبارية
      notify('test', 'مجتمع المنصة', name + ' ' + text, '/community#' + post, false, to);
    };
    // حذف تلقائي لأي منشور أو تعليق مسيء قديم
    for (let i = P.length - 1; i >= 0; i--) {
      if (bad(P[i].text)) { if (P[i].img) fs.unlink(path.join(IMG, P[i].img), () => {}); P.splice(i, 1); save(); continue; }
      const gone = P[i].comments.filter(x => bad(x.text)).map(x => x.id);
      if (gone.length) { P[i].comments = P[i].comments.filter(x => !gone.includes(x.id) && !gone.includes(x.parent)); save(); }
    }
    if (req.method === 'POST') {
      if (isBack(req)) { json(res, 403, { error: 'ارجع لحساب الأدمن الأول' }); return true; }
      const b = await big(req), a = b.a, p = P.find(x => x.id === b.post), text = String(b.text || '').trim().slice(0, 3000);
      const c = p && p.comments.find(x => x.id === b.comment);
      if (['post', 'comment', 'share'].includes(a) && bad(text)) { json(res, 400, { error: 'اتمسح تلقائيًا: فيه ألفاظ مسيئة' }); return true; }
      if (a === 'read') (N[uid] || []).forEach(n => n.read = true);
      else if (u && u.muted && ['post', 'comment', 'share'].includes(a)) { json(res, 403, { error: 'حسابك مكتوم حاليًا' }); return true; }
      else if (a === 'post') {
        let img = ''; const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(b.img || '');
        if (m && m[1].length < 1500000) { fs.mkdirSync(IMG, { recursive: true }); img = id() + '.jpg'; fs.writeFileSync(path.join(IMG, img), Buffer.from(m[1], 'base64')); }
        if (text || img) P.unshift({ id: id(), uid, name, ts: Date.now(), text, img, likes: {}, comments: [], shares: 0 });
      } else if (!p) { json(res, 404, { error: 'المنشور اتمسح' }); return true; }
      else if (a === 'react') {
        const t = c || p, r = R.includes(b.r) ? b.r : R[0];
        if (t.likes[uid] === r) delete t.likes[uid]; else { if (!t.likes[uid]) tell(t.uid, c ? 'تفاعل مع تعليقك ' + r : 'تفاعل مع منشورك ' + r, p.id); t.likes[uid] = r; }
      } else if (a === 'comment' && text) {
        const par = c ? (c.parent || c.id) : '';
        p.comments.push({ id: id(), uid, name, ts: Date.now(), text: text.slice(0, 1000), parent: par, likes: {} });
        if (c) tell(c.uid, 'رد على تعليقك', p.id);
        if (!c || c.uid !== p.uid) tell(p.uid, 'علّق على منشورك', p.id);
      } else if (a === 'share') {
        const o = p.of ? P.find(x => x.id === p.of) : p;
        if (o) { o.shares++; P.unshift({ id: id(), uid, name, ts: Date.now(), text, img: '', of: o.id, likes: {}, comments: [], shares: 0 }); tell(o.uid, 'شارك منشورك', o.id); }
      } else if (a === 'del') {
        if (c) { if (admin || c.uid === uid) p.comments = p.comments.filter(x => x.id !== c.id && x.parent !== c.id); }
        else if (admin || p.uid === uid) { P.splice(P.indexOf(p), 1); if (p.img) fs.unlink(path.join(IMG, p.img), () => {}); }
      }
      P.length = Math.min(P.length, 500); save();
    }
    const view = x => ({ id: x.id, name: x.name, ts: x.ts, text: x.text, mine: admin || x.uid === uid, my: x.likes[uid] || '', n: Object.keys(x.likes).length, top: [...new Set(Object.values(x.likes))].slice(0, 3).join('') });
    const full = p => { const o = p.of && P.find(x => x.id === p.of); return { ...view(p), img: p.img, shares: p.shares, shared: p.of ? (o ? { name: o.name, text: o.text, img: o.img } : { name: '', text: 'المنشور الأصلي اتمسح', img: '' }) : null, comments: p.comments.map(c => ({ ...view(c), parent: c.parent })) }; };
    json(res, 200, { name, posts: P.slice(0, 50).map(full), notes: N[uid] || [] });
    return true;
  };
};
