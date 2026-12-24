// غرف تحدي الرياضيات (في الذاكرة)
const crypto = require('crypto');
const rooms = new Map(), seen = new Map();
module.exports = ({ uid, b, DB, adminName }) => {
  const now = Date.now();
  const codeOf = id => String(parseInt(crypto.createHmac('sha256', DB.secret).update(id).digest('hex').slice(0, 10), 16) % 900000 + 100000);
  const nameOf = id => id === 'admin1' ? adminName : String((DB.c.users[id] || {}).name || 'طالب').split(/\s+/).slice(0, 2).join(' ');
  for (const [k, r] of rooms) if (now - r.ts > 15 * 60000) rooms.delete(k);
  seen.set(uid, now);
  const leave = () => { for (const [k, r] of rooms) { delete r.p[uid]; if (!Object.keys(r.p).length) rooms.delete(k); else if (r.host === uid) r.host = Object.keys(r.p)[0]; } };
  const playing = r => r.start && now < r.start + 62000;
  let r = [...rooms.values()].find(x => x.p[uid]);
  if (b.a === 'create') { leave(); r = { id: crypto.randomBytes(5).toString('hex'), host: uid, p: { [uid]: { s: 0 } }, inv: new Set(), start: 0, seed: 0, ts: now }; rooms.set(r.id, r); }
  else if (b.a === 'invite') {
    if (!r) return { error: 'اعمل غرفة الأول' };
    const to = [...Object.keys(DB.c.users), 'admin1'].find(id => codeOf(id) === String(b.code));
    if (!to || to === uid) return { error: 'المعرّف ده مش موجود' };
    r.inv.add(to);
    if (now - (seen.get(to) || 0) > 20000) return { ...view(r), msg: 'اتبعتت الدعوة، بس ' + nameOf(to) + ' مش على الرئيسية دلوقتي' };
    return { ...view(r), msg: 'اتبعتت الدعوة لـ ' + nameOf(to) };
  }
  else if (b.a === 'join') {
    const t = rooms.get(String(b.id));
    if (!t || !t.inv.has(uid) || playing(t) || Object.keys(t.p).length >= 8) return { error: 'التحدي مش متاح' };
    leave(); t.p[uid] = { s: 0 }; t.inv.delete(uid); r = t;
  }
  else if (b.a === 'start' && r && r.host === uid && !playing(r) && Object.keys(r.p).length > 1) {
    r.start = now + 4000; r.seed = crypto.randomInt(1, 1e9); for (const p of Object.values(r.p)) p.s = 0;
  }
  else if (b.a === 'score' && r && playing(r)) r.p[uid].s = Math.max(0, Math.min(2000, +b.s || 0));
  else if (b.a === 'decline') { const t = rooms.get(String(b.id)); if (t) t.inv.delete(uid); }
  else if (b.a === 'leave') { leave(); r = null; }
  if (r) { r.ts = now; return view(r); }
  const i = [...rooms.values()].find(x => x.inv.has(uid) && !playing(x));
  return { code: codeOf(uid), invite: i ? { id: i.id, from: nameOf(i.host) } : null };
  function view(r) {
    return { code: codeOf(uid), room: { host: r.host === uid, seed: r.seed, startIn: r.start ? r.start - now : null,
      players: Object.entries(r.p).map(([id, p]) => ({ n: nameOf(id), s: p.s, me: id === uid })).sort((a, b) => b.s - a.s) } };
  }
};
