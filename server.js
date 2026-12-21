// خادم بسيط بدون مكتبات خارجية — جاهز لـ Railway
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
let cache = {};

const PORT = process.env.PORT || 3000;
const INDEX = path.join(__dirname, 'index.html');
const ADMIN_KEY = process.env.ADMIN_KEY || '';            // اختياري: يحمي إعدادات الأدمن
const AI_KEY = process.env.ANTHROPIC_API_KEY || '';       // اختياري: لتوليد أسئلة الكويز تلقائيًا
const crypto = require('crypto');
const ADMIN_PHONE = String(process.env.ADMIN_PHONE || '').replace(/\D/g, '');   // رقم دخول الأدمن (من Railway Variables)
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';                    // كلمة سر الأدمن (من Railway Variables)
const ADMIN_NAME = process.env.ADMIN_NAME || 'المشرف';
const SUP = process.env.SUPERVISOR_NAME || 'يوسف داود';
const PLATFORM = process.env.PLATFORM_NAME || SUP + ' — مشرف المنصة';   // الاسم اللي بيظهر في الإشعارات
const safeEq = (a, b) => { const x = crypto.createHash('sha256').update(String(a)).digest(), y = crypto.createHash('sha256').update(String(b)).digest(); return crypto.timingSafeEqual(x, y); };
const tries = new Map();   // حماية من تخمين كلمة السر
const AI_MODEL = process.env.QUIZ_MODEL || 'claude-sonnet-4-6';

/* ---- المتواجدون الآن (في الذاكرة) ---- */
const TTL = 45000;
const online = new Map();            // id -> {name, ts}
const cfg = { presenceOn: true };
const ann = [];                      // إعلانات شاشة الدخول (في الذاكرة)    // الأدمن يتحكم في ظهورهم
const live = () => { const t = Date.now(); for (const [k, v] of online) if (t - v.ts > TTL) online.delete(k); return online; };

const json = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(obj)); };
const body = req => new Promise(r => { let s = ''; req.on('data', c => { s += c; if (s.length > 300000) req.destroy(); }); req.on('end', () => { try { r(JSON.parse(s || '{}')); } catch (e) { r({}); } }); });
const isAdmin = req => who(req) === 'admin1' || (!!ADMIN_KEY && req.headers['x-admin-key'] === ADMIN_KEY);
const view = () => { const m = live(); return { on: cfg.presenceOn, count: m.size, users: cfg.presenceOn ? [...m].slice(0, 40).map(([id, v]) => ({ id, name: v.name })) : [] }; };

async function genQuiz(text, n) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': AI_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({
      model: AI_MODEL, max_tokens: 4000,
      system: 'أنت مدرّس رياضيات. اكتب أسئلة اختيار من متعدد بالعربية من نص المحاضرة فقط، لكل سؤال 4 اختيارات وإجابة صحيحة واحدة. رجّع JSON فقط بدون أي شرح: {"qs":[{"q":"...","o":["","","",""],"a":0}]} حيث a رقم الإجابة الصحيحة من 0 إلى 3.',
      messages: [{ role: 'user', content: 'عدد الأسئلة: ' + n + '\n\nنص المحاضرة:\n' + text }],
    }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error((j.error && j.error.message) || 'AI error');
  const raw = (j.content || []).map(c => c.text || '').join('').replace(/```json|```/g, '').trim();
  const qs = (JSON.parse(raw).qs || [])
    .filter(x => x && x.q && Array.isArray(x.o) && x.o.length === 4 && x.a >= 0 && x.a <= 3)
    .map(x => ({ q: String(x.q), o: x.o.map(String), a: +x.a, img: '' }));
  if (!qs.length) throw new Error('مفيش أسئلة صالحة');
  return qs;
}

/* ---- قاعدة البيانات المشتركة ---- */
const DIR = process.env.DATA_DIR || process.env.RAILWAY_VOLUME_MOUNT_PATH || path.join(__dirname, 'data');
const FILE = path.join(DIR, 'db.json');
const UP = path.join(DIR, 'uploads');
const MAXUP = (+process.env.MAX_UPLOAD_MB || 2048) * 1048576;
const MIME = { '.mp4': 'video/mp4', '.m4v': 'video/mp4', '.mov': 'video/quicktime', '.webm': 'video/webm', '.mkv': 'video/x-matroska', '.pdf': 'application/pdf', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp' };
const COLS = ['answers','views','admins','users','codes','results','quizzes','likes','comments','announcements','summaries','settings','subjects','items','live','schedule','chat','typing','msgs','bcast','recs'];
let DB;
if (fs.existsSync(FILE)) DB = JSON.parse(fs.readFileSync(FILE));
else DB = { secret: crypto.randomBytes(32).toString('hex'), auth: {}, c: { settings: { site: { title: 'منصة الطلاب', sub: 'رياضيات: حساب، جبر، حساب مثلثات', notice: '', chatOpen: true, links: [], ad: { on: false } } },
  subjects: { a: { name: 'الحساب', icon: '🔢', ord: 1 }, b: { name: 'الجبر والمعادلات', icon: '🧮', ord: 2 }, c: { name: 'حساب المثلثات', icon: '📐', ord: 3 } } } };
let wp = null; try { wp = require('web-push'); } catch (e) {}
DB.push = DB.push || {};
if (wp) { DB.vapid = DB.vapid || wp.generateVAPIDKeys(); wp.setVapidDetails('mailto:admin@students.app', DB.vapid.publicKey, DB.vapid.privateKey); }
// إرسال إشعار لكل أجهزة الطلاب المشتركين (الأدمن مستثنى إلا لو NOTIFY_ADMIN=1 أو إشعار تجريبي)
function notify(kind, title, text, url, withAdmin, only) {
  if (!wp) return;
  const p = JSON.stringify({ title, body: (text ? text + '\n' : '') + PLATFORM, url: url || '/', tag: kind + '-' + Date.now(), kind, ts: Date.now() });
  for (const [k, sub] of Object.entries(DB.push)) {
    if (only && sub.u !== only) continue;
    if (sub.u === 'admin1' && !withAdmin && process.env.NOTIFY_ADMIN !== '1') continue;
    wp.sendNotification(sub.s, p, { TTL: 86400, urgency: 'high' }).catch(e => { if (e.statusCode === 404 || e.statusCode === 410) { delete DB.push[k]; save(); } });
  }
}
// الأحداث اللي بتبعت إشعار للطلاب: محاضرة، ملف، كويز، إعلان، مادة، ملخص، بث، صيانة
function triggers(c, i, d, old) {
  if (!d) return;
  const t = String(d.title || d.name || '').slice(0, 80), q = t ? '«' + t + '»' : '';
  if (c === 'items' && !old) {
    if (d.kind === 'video') return notify('lec', '🎥 محاضرة جديدة من ' + SUP, 'أضاف مشرف المنصة ' + SUP + ' محاضرة جديدة ' + q + ' — ادخل شوفها وذاكر معانا 📖', '/#/s/' + (d.sid || ''));
    if (!d.lid) return notify('file', '📎 ملف جديد', 'أضاف مشرف المنصة ' + SUP + ' ملف جديد ' + q + ' — حمّله وراجع منه', '/#/s/' + (d.sid || ''));
  }
  if (c === 'quizzes' && !old) { const it = DB.c.items[i]; return notify('quiz', '📝 كويز جديد', 'أضاف مشرف المنصة ' + SUP + ' كويز جديد ' + (it && it.title ? '«' + String(it.title).slice(0, 80) + '»' : q) + ' — اختبر نفسك دلوقتي ✍️', '/#/q/' + i); }
  if (c === 'announcements' && !old) return notify('ann', ({important:'⭐',lecture:'🎥',quiz:'📝',congrats:'🎉',alert:'⚠️',date:'📅'}[d.kind] || '📢') + ' ' + (t || 'إعلان جديد'), SUP + ' (مشرف المنصة): ' + String(d.text || '').slice(0, 120), '/');
  if (c === 'subjects' && !old) return notify('sub', '📚 مادة جديدة', q, '/#/s/' + i);
  if (c === 'summaries' && !old) return notify('sum', '📄 ملخص جديد', q, '/#/sum');
  if (c === 'live' && d.on && (!old || !old.on || old.url !== d.url)) return notify('live', '🔴 بث مباشر الآن', String(d.title || '').slice(0, 100), '/');
  if (c === 'settings') {
    const was = !!(old && old.nologin), now = !!d.nologin;
    if (!was && now) notify('mnt', '🛠️ المنصة في صيانة', 'هنرجعلك في أقرب وقت، شكرًا لصبرك', '/');
    else if (was && !now) notify('mnt', '✅ انتهت الصيانة', 'المنصة رجعت تشتغل، ادخل كمّل مذاكرتك', '/');
    if (d.ad && d.ad.on && d.ad.text && (!old || !old.ad || old.ad.id !== d.ad.id)) notify('ad', '📢 ' + (d.ad.title || 'إعلان جديد'), String(d.ad.text).slice(0, 140), '/');
  }
}
for (const c of COLS) DB.c[c] = DB.c[c] || {};
const ver = Object.fromEntries(COLS.map(c => [c, Date.now()]));
let timer;
/* ===== تذكير تلقائي للطلاب المتأخرين في المحاضرات ===== */
function remCheck() {
  try {
    const S = DB.c.settings.site || {};
    if (S.remOn === false) return;
    const max = Number.isFinite(+S.remMax) && S.remMax !== '' ? Math.max(0, +S.remMax) : 2, now = Date.now();
    const vids = Object.entries(DB.c.items).filter(([k, v]) => v && v.kind === 'video' && now - (v.ts || 0) > 86400000).map(([k]) => k);
    DB.rem = DB.rem || {}; let ch = false;
    for (const [id, m] of Object.entries(DB.c.msgs)) if (m.kind === 'rem' && now - m.ts > 3 * 86400000) { delete DB.c.msgs[id]; ch = true; }
    for (const [uid, u] of Object.entries(DB.c.users)) {
      if (!u || u.banned || now - (DB.rem[uid] || 0) < 86400000) continue;
      const pend = vids.filter(id => { const v = DB.c.views[id + '_' + uid], r = DB.c.results[id + '_' + uid]; return !(v && v.pct >= 90) && !r; });
      if (pend.length <= max) continue;
      DB.rem[uid] = now; ch = true;
      const nm = String(u.name || '').trim().split(/\s+/)[0] || 'يا بطل';
      const text = nm + '، لاحظنا إنك متأخر في ' + pend.length + ' محاضرات لسه ما شفتهاش. ادخل كمّلهم النهارده علشان ما يتراكموش عليك 💪 — ' + SUP + ' مشرف المنصة';
      DB.c.msgs['r' + now.toString(36) + uid.slice(-4)] = { uid, text, ts: now, kind: 'rem' };
      notify('rem', '📚 تذكير بالمحاضرات', text, '/', false, uid);
    }
    if (ch) { ver.msgs = Date.now(); save(); }
  } catch (e) { console.error('remCheck', e.message); }
}
setInterval(remCheck, 30 * 60 * 1000); setTimeout(remCheck, 60 * 1000);

/* ===== البث المباشر + التسجيل التلقائي ===== */
const LIVE = {}; // id -> {rec, ext, last}
const extOf = m => /mp4/.test(m || '') ? 'mp4' : /ogg/.test(m || '') ? 'ogg' : 'webm';
const ATT = {};
function attPing(key, uid, evt) {
  const A = ATT[key] = ATT[key] || { users: {}, log: [] }, u = DB.c.users[uid], nm = (u && u.name) || 'طالب', now = Date.now();
  let r = A.users[uid];
  if (evt === 'leave') { if (r && r.on) { r.on = false; r.total += now - r.since; A.log.push({ t: now, uid, name: nm, e: 'leave' }); } return; }
  if (!r) r = A.users[uid] = { name: nm, first: now, total: 0, joins: 0, on: false, since: 0, last: now };
  if (!r.on) { r.on = true; r.since = now; r.joins++; A.log.push({ t: now, uid, name: nm, e: 'join' }); }
  r.last = now;
}
function attSweep() {
  const now = Date.now();
  for (const A of Object.values(ATT)) for (const [uid, r] of Object.entries(A.users)) if (r.on && now - r.last > 50000) { r.on = false; r.total += r.last + 5000 - r.since; A.log.push({ t: r.last + 5000, uid, name: r.name, e: 'leave' }); }
  const w = DB.c.bcast.now;
  if (w && w.wait && !w.n5 && w.at - now <= 300000 && w.at - now > 0) { w.n5 = 1; notify('live', '⏳ البث هيبدأ بعد 5 دقايق', SUP + ' (مشرف المنصة): «' + (w.title || 'بث مباشر') + '» — جهّز نفسك وادخل غرفة الانتظار', '/#/live'); }
}
setInterval(attSweep, 15000);
function liveEnd(id, why) {
  const L = LIVE[id], now = DB.c.bcast.now;
  if (!L) return;
  delete LIVE[id];
  try { fs.rmSync(path.join(UP, 'live', id), { recursive: true, force: true }); } catch (e) {}
  const title = (now && now.sid === id && now.title) || 'بث مباشر', mode = now && now.mode;
  let url = '';
  try {
    const f = path.join(UP, 'rec-' + id + '.' + L.ext);
    if (fs.existsSync(f) && fs.statSync(f).size > 20000) url = '/files/rec-' + id + '.' + L.ext;
  } catch (e) {}
  const A = ATT[id]; let att = [];
  if (A) { attSweep(); for (const r of Object.values(A.users)) { if (r.on) { r.on = false; r.total += Date.now() - r.since; } } att = Object.entries(A.users).map(([uid, r]) => ({ uid, name: r.name, first: r.first, total: r.total, joins: r.joins })).sort((a, b) => b.total - a.total).slice(0, 300); delete ATT[id]; }
  if (url) DB.c.recs['r' + id] = { title, url, mode: mode || 'video', ts: Date.now(), start: L.start || Date.now(), att };
  if (now && now.sid === id) DB.c.bcast.now = { on: false, sid: id, ts: Date.now() };
  ver.bcast = Date.now(); ver.recs = Date.now(); save();
}
setInterval(() => { for (const [id, L] of Object.entries(LIVE)) if (Date.now() - L.last > 75000) liveEnd(id, 'timeout'); }, 15000);
const save = () => { clearTimeout(timer); timer = setTimeout(() => { fs.mkdirSync(DIR, { recursive: true }); fs.writeFileSync(FILE + '.tmp', JSON.stringify(DB)); fs.renameSync(FILE + '.tmp', FILE); }, 300); };
const sign = u => crypto.createHmac('sha256', DB.secret + (u === 'admin1' ? ADMIN_PASSWORD : '')).update(u).digest('hex');
const who = req => { const m = /(?:^|; )s=([\w-]+)\.(\w+)/.exec(req.headers.cookie || ''); return m && safeEq(m[2], sign(m[1])) ? m[1] : null; };
const cookie = (res, u) => res.setHeader('Set-Cookie', 's=' + (u ? u + '.' + sign(u) : '') + '; Path=/; HttpOnly; SameSite=Lax; Max-Age=' + (u ? 2592000 : 0));
const big = req => new Promise(r => { const a = []; let n = 0; req.on('data', d => { n += d.length; if (n > 8e6) req.destroy(); else a.push(d); }); req.on('end', () => { try { r(JSON.parse(Buffer.concat(a))); } catch (e) { r({}); } }); });
const hash = (p, salt) => crypto.scryptSync(String(p), salt, 32).toString('hex');
function write(uid, { c, i, d }) {
  if (!COLS.includes(c) || !/^[A-Za-z0-9][\w-]{0,80}$/.test(i)) return false;
  const col = DB.c[c], old = col[i];
  if (uid !== 'admin1') {
    const u = DB.c.users[uid];
    if (!u || u.banned) return false;
    if (c === 'users') { if (i !== uid || !d) return false; d = { ...d }; for (const k of ['banned','code','phone','createdAt']) d[k] = u[k]; }
    else if (c === 'typing') { if (i !== uid) return false; }
    else if (c === 'likes') { if (!i.endsWith('_' + uid) || (d && d.uid !== uid)) return false; }
    else if (['chat','comments','summaries','results'].includes(c)) {
      if (c === 'chat' && DB.c.settings.site.chatOpen === false) return false;
      if (c === 'results' && old) return false;   // محاولة واحدة فقط
      if (old && old.uid !== uid && !(c === 'results' && i.endsWith('_' + uid))) return false;
      if (d) { d = { ...d, uid }; if ('name' in d) d.name = u.name; }
    } else if (c === 'answers') {
      if (!i.endsWith('_' + uid) || !d || old) return false;   // الإجابة تتسلّم مرة واحدة
      d = { qid: String(d.qid || ''), qi: +d.qi || 0, uid, name: u.name, text: String(d.text || '').slice(0, 5000), img: /^data:image\//.test(d.img || '') ? d.img : '', ts: Date.now(), score: old ? old.score : null, fb: old ? old.fb : '' };
    } else if (c === 'views') {
      if (!i.endsWith('_' + uid) || !d) return false;
      d = { iid: String(d.iid || ''), uid, name: u.name, pct: Math.min(100, +d.pct || 0), sec: Math.max(0, +d.sec || 0), dur: Math.max(0, +d.dur || 0), ts: Date.now() };
    } else return false;
  }
  if (d && c === 'typing') d.ts = Date.now();
  if (d && c === 'msgs') d.ts = Date.now();
  if (c === 'msgs' && uid === 'admin1' && d && !old && d.kind !== 'rem' && d.uid) setImmediate(() => notify('msg', '📩 رسالة من ' + SUP + ' (مشرف المنصة)', String(d.text || '').slice(0, 160), '/', false, String(d.uid)));
  if (uid === 'admin1' && d) { const oc = old ? JSON.parse(JSON.stringify(old)) : old, dc = JSON.parse(JSON.stringify(d)); setImmediate(() => triggers(c, i, dc, oc)); }
  if (d) col[i] = d; else delete col[i];
  ver[c] = Math.max(Date.now(), ver[c] + 1); save(); return true;
}

const SW_JS = `
const NAME = ${JSON.stringify(PLATFORM)};
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (_) {}
  e.waitUntil(self.registration.showNotification(d.title || NAME, {
    body: d.body || '', icon: '/icon-192.png', badge: '/badge.png', dir: 'rtl', lang: 'ar',
    tag: d.tag || 'msg', renotify: true, vibrate: [120, 60, 120], timestamp: d.ts || Date.now(),
    data: { url: d.url || '/' }, actions: [{ action: 'open', title: 'افتح المنصة' }]
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const u = (e.notification.data && e.notification.data.url) || '/';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => {
    for (const c of l) { if ('focus' in c) { c.focus(); if ('navigate' in c) c.navigate(u).catch(() => {}); return; } }
    return clients.openWindow(u);
  }));
});
`;
const ICONS = { '/icon-192.png': 'icon-192.png', '/icon-512.png': 'icon-512.png', '/apple-touch-icon.png': 'apple-touch-icon.png', '/badge.png': 'badge.png' };
const server = http.createServer(async (req, res) => {
  const url = (req.url || '/').split('?')[0];
  if (url === '/api/db' && req.method === 'GET') {
    const uid = who(req), seen = new URLSearchParams(req.url.split('?')[1] || ''), out = {}, adm = uid === 'admin1';
    for (const c of COLS) {
      if (+seen.get(c) === ver[c]) continue;
      let d = DB.c[c];
      if (!uid && !['settings','announcements'].includes(c)) d = {};
      else if (!adm && c === 'users') d = d[uid] ? { [uid]: d[uid] } : {};
      else if (!adm && c === 'codes') d = {};
      else if (!adm && c === 'msgs') d = Object.fromEntries(Object.entries(d).filter(([k, v]) => v.uid === uid));
      else if (!adm && c === 'answers') d = Object.fromEntries(Object.entries(d).filter(([k, v]) => v.uid === uid));
      else if (!adm && c === 'views') d = Object.fromEntries(Object.entries(d).map(([k, v]) => [k, v.uid === uid ? { iid: v.iid, uid: v.uid, pct: v.pct, sec: v.sec, dur: v.dur } : { iid: v.iid, uid: v.uid, pct: v.pct }]));
      out[c] = { v: ver[c], d };
    }
    return json(res, 200, { uid, phone: uid && (DB.c.users[uid] || {}).phone, now: Date.now(), out });
  }
  if (url === '/api/db' && req.method === 'POST') { const uid = who(req), b = await big(req); const ok = uid && write(uid, b); return json(res, ok ? 200 : 403, { ok: !!ok }); }
  if (url === '/api/push/key') return json(res, 200, { key: wp ? DB.vapid.publicKey : '' });
  if (url === '/api/push/sub' && req.method === 'POST') { const uid = who(req), b = await big(req); if (!uid || !wp || !b.endpoint) return json(res, 400, {}); DB.push[crypto.createHash('sha1').update(b.endpoint).digest('hex')] = { u: uid, s: b }; save(); return json(res, 200, { ok: true }); }
  if (url === '/api/push/broadcast' && req.method === 'POST') {
    if (!isAdmin(req)) return json(res, 401, { error: 'unauthorized' });
    const b = await big(req), text = String(b.text || '').trim().slice(0, 300), title = String(b.title || '').trim().slice(0, 80) || 'رسالة من ' + SUP;
    if (!text) return json(res, 400, { error: 'اكتب نص الإشعار' });
    const only = b.uid ? String(b.uid) : '';
    const n = Object.values(DB.push).filter(x => x.u !== 'admin1' && (!only || x.u === only)).length;
    notify('msg', '📣 ' + title, SUP + ' (مشرف المنصة): ' + text, '/', false, only);
    return json(res, 200, { ok: !!wp, devices: n });
  }
  if (url === '/api/push/test' && req.method === 'POST') { if (!isAdmin(req)) return json(res, 401, { error: 'unauthorized' }); notify('test', '🔔 إشعار تجريبي', 'كده شكل الرسالة اللي هتوصل للطلاب', '/', true); return json(res, 200, { ok: !!wp }); }
  if (ICONS[url]) { return fs.readFile(path.join(__dirname, 'public', ICONS[url]), (e, buf) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=604800' }); res.end(buf); }); }
  if (url === '/api/logout') { cookie(res); Object.keys(ver).forEach(c => ver[c]++); return json(res, 200, {}); }
  if (url === '/api/auth' && req.method === 'POST') {
    const b = await body(req), ph = String(b.phone || '').replace(/\D/g, ''), pw = String(b.password || '');
    const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0] + ph, t = tries.get(ip) || { n: 0, ts: Date.now() };
    if (Date.now() - t.ts > 600000) { t.n = 0; t.ts = Date.now(); }
    if (t.n >= 8) return json(res, 429, { code: 'auth/too-many-requests' });
    let a = DB.auth[ph];
    if (b.mode === 'up') {
      if (a || ph === ADMIN_PHONE) return json(res, 409, { code: 'auth/email-already-in-use' });
      if (ph.length < 8 || pw.length < 6) return json(res, 400, { code: 'auth/invalid-credential' });
      const salt = crypto.randomBytes(16).toString('hex'), uid = 'u' + crypto.randomBytes(6).toString('hex');
      a = DB.auth[ph] = { uid, salt, h: hash(pw, salt) };
      DB.c.users[uid] = { name: String(b.name || 'طالب').slice(0, 40), phone: ph, code: String(crypto.randomInt(1000, 10000)), banned: false, createdAt: { seconds: Math.floor(Date.now() / 1000) } };
      ver.users++; save();
    } else if (!a || !safeEq(hash(pw, a.salt), a.h)) { t.n++; tries.set(ip, t); return json(res, 401, { code: 'auth/invalid-credential' }); }
    else if (b.newPassword) { if (who(req) !== a.uid || String(b.newPassword).length < 6) return json(res, 403, {}); a.h = hash(b.newPassword, a.salt); save(); }
    cookie(res, a.uid); Object.keys(ver).forEach(c => ver[c]++); return json(res, 200, { uid: a.uid });
  }
  if (url === '/api/upload' && req.method === 'PUT') {
    if (!isAdmin(req)) { req.resume(); return json(res, 401, { error: 'للأدمن فقط' }); }
    const q = new URLSearchParams(req.url.split('?')[1] || '');
    const nm = String(q.get('name') || 'file').replace(/[^\w.\-]/g, '_').slice(-80) || 'file';
    const fn = Date.now() + '-' + crypto.randomBytes(3).toString('hex') + '-' + nm;
    fs.mkdirSync(UP, { recursive: true });
    const ws = fs.createWriteStream(path.join(UP, fn)); let n = 0, bad = false;
    req.on('data', d => { n += d.length; if (n > MAXUP && !bad) { bad = true; ws.destroy(); fs.unlink(path.join(UP, fn), () => {}); json(res, 413, { error: 'الملف كبير' }); req.destroy(); } });
    req.pipe(ws);
    ws.on('finish', () => { if (!bad) json(res, 200, { url: '/files/' + fn }); });
    ws.on('error', () => { if (!bad) json(res, 500, { error: 'تعذّر حفظ الملف' }); });
    return;
  }
  if (url.startsWith('/files/') && (req.method === 'GET' || req.method === 'HEAD')) {
    if (!who(req)) { res.writeHead(401, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('سجّل الدخول الأول'); }
    const fn = path.basename(decodeURIComponent(url.slice(7))), fp = path.join(UP, fn);
    fs.stat(fp, (err, st) => {
      if (err || !st.isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('الملف غير موجود'); }
      const h = { 'Content-Type': MIME[path.extname(fn).toLowerCase()] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Cache-Control': 'private, max-age=86400', 'X-Content-Type-Options': 'nosniff' };
      const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
      let a = 0, b = st.size - 1, code = 200;
      if (m && (m[1] || m[2])) {
        if (m[1] === '') a = Math.max(0, st.size - +m[2]); else { a = +m[1]; if (m[2]) b = Math.min(b, +m[2]); }
        if (a > b || a >= st.size) { res.writeHead(416, { 'Content-Range': 'bytes */' + st.size }); return res.end(); }
        code = 206; h['Content-Range'] = 'bytes ' + a + '-' + b + '/' + st.size;
      }
      h['Content-Length'] = b - a + 1; res.writeHead(code, h);
      if (req.method === 'HEAD') return res.end();
      const rs = fs.createReadStream(fp, { start: a, end: b }); rs.on('error', () => res.destroy()); rs.pipe(res); res.on('close', () => rs.destroy());
    });
    return;
  }
  if (url === '/api/live/start' && req.method === 'POST') {
    if (!isAdmin(req)) return json(res, 401, { error: 'unauthorized' });
    const b = await big(req);
    for (const id of Object.keys(LIVE)) liveEnd(id, 'new');
    const id = Date.now().toString(36), mode = b.mode === 'audio' ? 'audio' : b.mode === 'board' || b.mode === 'boardcam' ? 'board' : 'video', ext = extOf(b.mime);
    LIVE[id] = { ext, last: Date.now(), start: Date.now() };
    fs.mkdirSync(path.join(UP, 'live', id), { recursive: true });
    const title = String(b.title || '').trim().slice(0, 100) || 'بث مباشر';
    DB.c.bcast.now = { on: true, sid: id, title, mode, mime: String(b.mime || '').slice(0, 80), ext, n: 0, ts: Date.now() };
    ver.bcast = Date.now(); save();
    const msg = String(b.msg || '').trim().slice(0, 200);
    notify('live', '🔴 بث مباشر الآن' + (mode === 'audio' ? ' (صوت)' : ''), SUP + ' (مشرف المنصة): ' + (msg || 'بدأ بث مباشر «' + title + '» — ادخل شوفه دلوقتي'), '/#/live');
    return json(res, 200, { id, ok: true });
  }
  if (url === '/api/live/seg' && req.method === 'PUT') {
    if (!isAdmin(req)) { req.resume(); return json(res, 401, { error: 'unauthorized' }); }
    const q = new URLSearchParams(req.url.split('?')[1] || ''), id = String(q.get('id') || ''), kind = q.get('kind') === 'rec' ? 'rec' : 'seg', n = Math.max(0, parseInt(q.get('n')) || 0);
    const L = LIVE[id];
    if (!L) { req.resume(); return json(res, 404, { error: 'no live' }); }
    L.last = Date.now();
    const chunks = []; let sz = 0, bad = false;
    req.on('data', d => { sz += d.length; if (sz > 40 * 1048576) { bad = true; req.destroy(); } else chunks.push(d); });
    req.on('end', () => {
      if (bad) return;
      const buf = Buffer.concat(chunks);
      try {
        if (kind === 'rec') { fs.mkdirSync(UP, { recursive: true }); fs.appendFileSync(path.join(UP, 'rec-' + id + '.' + L.ext), buf); }
        else {
          const dir = path.join(UP, 'live', id); fs.mkdirSync(dir, { recursive: true });
          fs.writeFileSync(path.join(dir, 'seg-' + n + '.' + L.ext), buf);
          const now = DB.c.bcast.now; if (now && now.sid === id && n > now.n) { now.n = n; ver.bcast = Date.now(); }
          if (n > 8) fs.unlink(path.join(dir, 'seg-' + (n - 8) + '.' + L.ext), () => {});
        }
        json(res, 200, { ok: true });
      } catch (e) { json(res, 500, { error: 'write failed' }); }
    });
    return;
  }
  if (url === '/api/live/seg' && req.method === 'GET') {
    if (!who(req)) { res.writeHead(401); return res.end(); }
    const q = new URLSearchParams(req.url.split('?')[1] || ''), id = String(q.get('id') || '').replace(/[^\w]/g, ''), n = parseInt(q.get('n')) || 0, now = DB.c.bcast.now;
    const ext = now && now.sid === id ? now.ext : 'webm', f = path.join(UP, 'live', id, 'seg-' + n + '.' + ext);
    fs.readFile(f, (err, buf) => {
      if (err) { res.writeHead(404, { 'Cache-Control': 'no-store' }); return res.end(); }
      res.writeHead(200, { 'Content-Type': ext === 'mp4' ? 'video/mp4' : ext === 'ogg' ? 'audio/ogg' : 'video/webm', 'Content-Length': buf.length, 'Cache-Control': 'no-store' }); res.end(buf);
    });
    return;
  }
  if (url === '/api/live/ping' && req.method === 'POST') {
    const uid = who(req); if (!uid) return json(res, 401, { error: 'login' });
    const b = await big(req), now = DB.c.bcast.now, sid = String(b.sid || '');
    if (uid !== 'admin1' && now && ((now.on && now.sid === sid) || (now.wait && !sid))) attPing(sid || 'wait', uid, b.evt === 'leave' ? 'leave' : 'join');
    return json(res, 200, { ok: true });
  }
  if (url.startsWith('/api/live/att') && req.method === 'GET') {
    if (!isAdmin(req)) return json(res, 401, { error: 'unauthorized' });
    const key = new URLSearchParams(req.url.split('?')[1] || '').get('key') || 'wait', A = ATT[key] || { users: {}, log: [] };
    attSweep();
    return json(res, 200, { users: Object.entries(A.users).map(([uid, r]) => ({ uid, name: r.name, on: r.on, first: r.first, total: r.total + (r.on ? Date.now() - r.since : 0), joins: r.joins })), log: A.log.slice(-80) });
  }
  if (url === '/api/live/wait' && req.method === 'POST') {
    if (!isAdmin(req)) return json(res, 401, { error: 'unauthorized' });
    const b = await big(req), mins = Math.max(1, Math.min(600, parseInt(b.mins) || 10)), title = String(b.title || '').trim().slice(0, 100) || 'بث مباشر', msg = String(b.msg || '').trim().slice(0, 200);
    delete ATT.wait;
    DB.c.bcast.now = { on: false, wait: true, sid: '', title, msg, mode: b.mode === 'audio' ? 'audio' : b.mode === 'board' || b.mode === 'boardcam' ? 'board' : 'video', at: Date.now() + mins * 60000, ts: Date.now() };
    ver.bcast = Date.now(); save();
    notify('live', '⏳ بث مباشر قريباً', SUP + ' (مشرف المنصة): ' + (msg || '«' + title + '» هيبدأ بعد ' + mins + ' دقيقة — ادخل غرفة الانتظار'), '/#/live');
    return json(res, 200, { ok: true });
  }
  if (url === '/api/live/cancel' && req.method === 'POST') {
    if (!isAdmin(req)) return json(res, 401, { error: 'unauthorized' });
    const n = DB.c.bcast.now; if (n && n.wait) { DB.c.bcast.now = { on: false, ts: Date.now() }; delete ATT.wait; ver.bcast = Date.now(); save(); }
    return json(res, 200, { ok: true });
  }
  if (url === '/api/live/stop' && req.method === 'POST') {
    if (!isAdmin(req)) return json(res, 401, { error: 'unauthorized' });
    const b = await big(req); liveEnd(String(b.id || ''), 'stop'); return json(res, 200, { ok: true });
  }
  if (url === '/health') { res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end('ok'); }

  if (url === '/api/admin-login' && req.method === 'POST') {
    const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0], t = tries.get(ip) || { n: 0, ts: Date.now() };
    if (Date.now() - t.ts > 600000) { t.n = 0; t.ts = Date.now(); }
    if (t.n >= 8) return json(res, 429, { ok: false, error: 'محاولات كتير، جرّب بعد شوية' });
    const b = await body(req);
    if (!ADMIN_PHONE || !ADMIN_PASSWORD) return json(res, 503, { ok: false, error: 'ضيف ADMIN_PHONE و ADMIN_PASSWORD في Variables على Railway' });
    const ok = safeEq(String(b.phone || '').replace(/\D/g, ''), ADMIN_PHONE) & safeEq(b.password || '', ADMIN_PASSWORD);
    if (!ok) { t.n++; tries.set(ip, t); return json(res, 401, { ok: false }); }
    tries.delete(ip); DB.c.admins.admin1 = { ok: true }; DB.c.users.admin1 = { code: '1001', banned: false, ...DB.c.users.admin1, name: ADMIN_NAME, phone: ADMIN_PHONE }; save(); cookie(res, 'admin1'); Object.keys(ver).forEach(c => ver[c]++); return json(res, 200, { ok: true, name: ADMIN_NAME });
  }
  if (url === '/manifest.webmanifest') { res.writeHead(200, { 'Content-Type': 'application/manifest+json; charset=utf-8', 'Cache-Control': 'no-cache' }); return res.end(JSON.stringify({ name: PLATFORM, short_name: 'المنسق يوسف', start_url: '/', scope: '/', display: 'standalone', orientation: 'any', dir: 'rtl', lang: 'ar', background_color: '#0a1230', theme_color: '#1b2a78', icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }, { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }] })); }
  if (url === '/sw.js') { res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-cache' }); return res.end(SW_JS); }
  if (url === '/icon.svg') { res.writeHead(200, { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=86400' }); return res.end('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc933"/><stop offset=".5" stop-color="#ff6ad5"/><stop offset="1" stop-color="#3ddcff"/></linearGradient></defs><rect width="100" height="100" fill="#1b2a78"/><circle cx="50" cy="50" r="30" fill="#2a1a9a" stroke="url(#g)" stroke-width="3"/><ellipse cx="50" cy="50" rx="44" ry="15" fill="none" stroke="url(#g)" stroke-width="3"/><ellipse cx="50" cy="50" rx="44" ry="15" fill="none" stroke="url(#g)" stroke-width="3" transform="rotate(60 50 50)"/><text x="50" y="63" text-anchor="middle" font-size="38" font-weight="700" fill="#fff">π</text></svg>'); }
  if (url === '/api/ping' && req.method === 'POST') {
    const b = await body(req);
    if (b.id) online.set(String(b.id).slice(0, 40), { name: String(b.name || 'طالب').slice(0, 30), ts: Date.now() });
    return json(res, 200, view());
  }
  if (url === '/api/leave' && req.method === 'POST') { const b = await body(req); online.delete(String(b.id || '')); return json(res, 200, { ok: 1 }); }
  if (url === '/api/online') return json(res, 200, view());
  if (url === '/api/presence-config' && req.method === 'POST') {
    if (!isAdmin(req)) return json(res, 401, { error: 'unauthorized' });
    const b = await body(req); cfg.presenceOn = !!b.on; return json(res, 200, view());
  }
  if (url === '/api/announce' && req.method === 'GET') return json(res, 200, { list: ann.slice(-5).reverse() });
  if (url === '/api/announce' && req.method === 'POST') {
    if (!isAdmin(req)) return json(res, 401, { error: 'unauthorized' });
    const b = await body(req); const text = String(b.text || '').slice(0, 600);
    if (!text) return json(res, 400, { error: 'empty' });
    ann.push({ ts: +b.ts || Date.now(), title: String(b.title || '').slice(0, 80), text }); if (ann.length > 20) ann.shift();
    return json(res, 200, { ok: 1 });
  }
  if (url === '/api/announce-del' && req.method === 'POST') {
    if (!isAdmin(req)) return json(res, 401, { error: 'unauthorized' });
    const b = await body(req); const i = ann.findIndex(x => x.ts === +b.ts); if (i >= 0) ann.splice(i, 1);
    return json(res, 200, { ok: 1 });
  }
  if (url === '/api/quiz-gen' && req.method === 'POST') {
    if (!isAdmin(req)) return json(res, 401, { error: 'unauthorized' });
    if (!AI_KEY) return json(res, 501, { error: 'ضيف ANTHROPIC_API_KEY في Variables على Railway' });
    const b = await body(req);
    const text = String(b.text || '').slice(0, 12000), n = Math.min(15, Math.max(1, +b.n || 5));
    if (text.length < 40) return json(res, 400, { error: 'النص قصير' });
    try { return json(res, 200, { qs: await genQuiz(text, n) }); } catch (e) { return json(res, 502, { error: 'فشل التوليد: ' + e.message }); }
  }

  fs.stat(INDEX, (err, st) => {
    if (err) { res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('index.html غير موجود'); }
    if (cache.m !== st.mtimeMs) {
      const raw = fs.readFileSync(INDEX);
      cache = { m: st.mtimeMs, raw, gz: zlib.gzipSync(raw, { level: 9 }), br: zlib.brotliCompressSync(raw), tag: '"' + st.mtimeMs + '-' + raw.length + '"' };
    }
    const h = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache', 'ETag': cache.tag, 'Vary': 'Accept-Encoding', 'X-Content-Type-Options': 'nosniff' };
    if (req.headers['if-none-match'] === cache.tag) { res.writeHead(304, h); return res.end(); }
    const ae = String(req.headers['accept-encoding'] || '');
    let out = cache.raw;
    if (/\bbr\b/.test(ae)) { h['Content-Encoding'] = 'br'; out = cache.br; }
    else if (/\bgzip\b/.test(ae)) { h['Content-Encoding'] = 'gzip'; out = cache.gz; }
    res.writeHead(200, h);
    res.end(out);
  });
});

server.requestTimeout = 0; server.headersTimeout = 60000; server.keepAliveTimeout = 65000;
server.listen(PORT, '0.0.0.0', () => { console.log('Server running on port ' + PORT); console.log(ADMIN_PHONE && ADMIN_PASSWORD ? 'Admin login: configured (ADMIN_PHONE=' + ADMIN_PHONE.slice(0, 3) + '*******)' : 'WARNING: set ADMIN_PHONE and ADMIN_PASSWORD in Railway Variables to enable admin login'); });
