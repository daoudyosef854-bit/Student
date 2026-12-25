// من سيربح المليون — فريقين (الغرف في الذاكرة)
const crypto = require('crypto');
const bank = require('./questions');
const rooms = new Map();
const newCode = () => String(crypto.randomInt(100000, 999999));
module.exports = ({ uid, b, DB, adminName, save }) => {
  const adm = uid === 'admin1';
  if (b.a === 'toggle' && adm) { DB.gameOpen = DB.gameOpen === false; save(); if (!DB.gameOpen) rooms.clear(); }
  const open = DB.gameOpen !== false;
  if (b.a === 'status' || b.a === 'toggle' || (!open && !adm)) return { status: true, open, adm };
  const now = Date.now();
  const name = uid === 'admin1' ? adminName : String((DB.c.users[uid] || {}).name || 'طالب').split(/\s+/).slice(0, 2).join(' ');
  for (const [k, r] of rooms) {
    for (const [id, p] of Object.entries(r.p)) if (now - p.ts > 20000) delete r.p[id];
    if (!Object.keys(r.p).length) rooms.delete(k);
  }
  let r = [...rooms.values()].find(x => x.p[uid]);
  const leave = () => { if (r) { delete r.p[uid]; r = null; } };
  const small = t => Object.values(r.p).filter(p => p.t === t).length;
  const join = (x, t) => { x.p[uid] = { pid: ++x.n, n: name, t, ts: now, in: [], mic: false }; r = x; };
  if (b.a === 'create') {
    leave(); let code, c2; const used = () => [...rooms.values()].flatMap(x => x.codes);
    do code = newCode(); while (used().includes(code)); do c2 = newCode(); while (c2 === code || used().includes(c2));
    const x = { code, codes: [code, c2], rounds: [5, 10, 15, 20].includes(+b.rounds) ? +b.rounds : 10, p: {}, n: 0, chat: [], phase: 'lobby', i: 0, score: [0, 0] }; rooms.set(code, x); join(x, 0);
  } else if (b.a === 'join') {
    const k = String(b.code), x = [...rooms.values()].find(v => v.codes.includes(k));
    if (!x) return { error: 'الكود غير صحيح' };
    const t = x.codes.indexOf(k);
    if (Object.entries(x.p).filter(([id, p]) => id !== uid && p.t === t).length >= 3) return { error: 'الفريق مكتمل (٣ أعضاء)' };
    leave(); join(x, t);
  } else if (b.a === 'leave') leave();
  if (!r) return { rooms: [] };
  const me = r.p[uid]; me.ts = now;
  const host = () => Object.keys(r.p)[0] === uid;
  const open2 = (t, steal) => { r.turn = t; r.steal = steal; r.phase = 'q'; r.end = now + (steal ? 30000 : 60000); r.votes = {}; r.pick = -1; };
  const ask = () => { r.q = bank(); open2(r.i % 2, false); };
  if (b.a === 'mic') me.mic = !!b.on;
  if (b.a === 'chat' && String(b.text || '').trim()) { r.chat.push({ n: name, t: me.t, x: String(b.text).trim().slice(0, 200) }); r.chat = r.chat.slice(-40); }
  if (b.a === 'sig') { const to = Object.values(r.p).find(p => p.pid === b.to); if (to && to.in.length < 30) to.in.push({ from: me.pid, d: b.d }); }
  if (b.a === 'start' && host() && ['lobby', 'over'].includes(r.phase)) { if (!small(0) || !small(1)) return { error: 'لازم عضو على الأقل في كل فريق' }; r.i = 0; r.score = [0, 0]; ask(); }
  if (b.a === 'vote' && r.phase === 'q' && b.i === r.i && me.t === r.turn && [0, 1, 2, 3].includes(b.c)) r.votes[uid] = b.c;
  if (r.phase === 'q') {
    const ids = Object.keys(r.p).filter(id => r.p[id].t === r.turn);
    if (now >= r.end || (ids.length && ids.every(id => id in r.votes))) {
      const c = [0, 0, 0, 0]; ids.forEach(id => { if (id in r.votes) c[r.votes[id]]++; });
      const m = Math.max(...c); r.pick = m && c.filter(v => v === m).length === 1 ? c.indexOf(m) : -1;
      r.ok = r.pick === r.q.c; if (r.ok) r.score[r.turn] += r.steal ? 5 : 10;
      r.phase = 'reveal'; r.end = now + 4000;
    }
  } else if (r.phase === 'reveal' && now >= r.end) {
    if (!r.ok && !r.steal) open2(1 - r.turn, true);
    else if (++r.i >= r.rounds * 2) r.phase = 'over'; else ask();
  }
  const inbox = me.in.splice(0);
  return { code: r.code, codes: host() ? r.codes : [r.codes[me.t]], rounds: r.rounds, host: host(), me: { pid: me.pid, t: me.t, mic: me.mic }, phase: r.phase, i: r.i, turn: r.turn, steal: r.steal, ok: r.ok, score: r.score,
    left: Math.max(0, Math.ceil((r.end - now) / 1000) || 0),
    q: r.q && r.phase !== 'lobby' ? { q: r.q.q, o: r.q.o, c: r.phase === 'reveal' && (r.ok || r.steal) ? r.q.c : null } : null,
    my: r.votes ? r.votes[uid] : null, pick: r.phase === 'reveal' ? r.pick : -1,
    players: Object.entries(r.p).map(([id, p]) => ({ pid: p.pid, n: p.n, t: p.t, mic: p.mic, done: !!(r.votes && id in r.votes) })), chat: r.chat, inbox };
};
