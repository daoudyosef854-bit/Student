// من سيربح المليون — فريقين (الغرف في الذاكرة)
const crypto = require('crypto');
const bank = require('./questions');
const rooms = new Map();
const PRIZE = [100,200,300,500,1000,2000,4000,8000,16000,32000,64000,125000,250000,500000,1000000];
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
  const join = x => { x.p[uid] = { pid: ++x.n, n: name, t: 0, ts: now, in: [], mic: false }; r = x; r.p[uid].t = small(0) - 1 > small(1) ? 1 : 0; if (x.on) x.on[r.p[uid].t] = true; };
  if (b.a === 'create') {
    leave(); let code; do code = String(crypto.randomInt(100000, 999999)); while (rooms.has(code));
    let c0, c1; do { c0 = 'A' + crypto.randomInt(1000, 9999); c1 = 'B' + crypto.randomInt(1000, 9999); } while ([...rooms.values()].some(q => q.codes.includes(c0) || q.codes.includes(c1)));
    const x = { code, codes: [c0, c1], abq: true, p: {}, n: 0, chat: [], phase: 'lobby', i: 0, score: [0, 0], used: new Set() }; rooms.set(code, x); join(x);
  } else if (b.a === 'join') {
    const key = String(b.code || '').trim().toUpperCase(), x = rooms.get(key) || [...rooms.values()].find(q => q.codes.includes(key)), want = x ? x.codes.indexOf(key) : -1;
    if (!x) return { error: 'الكود غير صحيح' };
    if (x !== r) { if (Object.keys(x.p).length >= 12) return { error: 'الغرفة كاملة' }; leave(); join(x); }
    if (want >= 0 && (r.phase === 'lobby' || !r.p[uid].moved)) { r.p[uid].t = want; r.p[uid].moved = true; if (r.on) r.on[want] = true; }
  } else if (b.a === 'leave') leave();
  if (!r) return { rooms: [...rooms.values()].filter(x => x.phase === 'lobby').slice(0, 8).map(x => ({ code: x.code, n: Object.keys(x.p).length, host: Object.values(x.p)[0].n })) };
  const me = r.p[uid]; me.ts = now;
  const host = () => Object.keys(r.p)[0] === uid;
  const ask = () => { r.q = bank(r.i, r.used); r.buzz = null; r.phase = 'q'; r.end = now + 35000; r.votes = {}; r.cut = [null, null]; };
  if (b.a === 'team' && r.phase === 'lobby') me.t = b.t ? 1 : 0;
  if (b.a === 'mic') me.mic = !!b.on;
  if (b.a === 'chat' && String(b.text || '').trim()) { r.chat.push({ n: name, t: me.t, x: String(b.text).trim().slice(0, 200) }); r.chat = r.chat.slice(-40); }
  if (b.a === 'sig') { const to = Object.values(r.p).find(p => p.pid === b.to); if (to && to.in.length < 30) to.in.push({ from: me.pid, d: b.d }); }
  if (b.a === 'start' && host() && ['lobby', 'over'].includes(r.phase)) { r.on = [small(0) > 0, small(1) > 0]; r.i = 0; r.score = [0, 0]; r.lives = [3, 3]; r.half = [false, false]; ask(); }
  const speed = () => r.abq && r.i >= 5 && r.i < 10;
  if (b.a === 'buzz' && r.phase === 'q' && speed() && r.buzz == null && b.i === r.i) { r.buzz = me.t; r.end = now + 12000; r.votes = {}; }
  if (b.a === 'vote' && r.phase === 'q' && (!speed() || r.buzz === me.t) && b.i === r.i && [0, 1, 2, 3].includes(b.c)) r.votes[uid] = b.c;
  if (b.a === 'half' && r.phase === 'q' && !r.half[me.t]) { r.half[me.t] = true; r.cut[me.t] = [0, 1, 2, 3].filter(i => i !== r.q.c).sort(() => Math.random() - .5).slice(0, 2); }
  if (r.phase === 'q' && (now >= r.end || (speed() ? r.buzz != null && Object.keys(r.p).every(id => r.p[id].t !== r.buzz || id in r.votes) : Object.keys(r.p).every(id => id in r.votes)))) {
    r.pick = [0, 1].map(t => { const c = [0, 0, 0, 0]; for (const [id, v] of Object.entries(r.votes)) if (r.p[id] && r.p[id].t === t) c[v]++; const m = Math.max(...c); return m && c.filter(x => x === m).length === 1 ? c.indexOf(m) : -1; });
    r.pick.forEach((p, t) => { if (!r.on[t]) return; if (r.abq) { if (speed()) { if (r.buzz === t) r.score[t] += p === r.q.c ? 20 : -10; } else if (p === r.q.c) r.score[t] += r.i < 5 ? 10 : 30; return; } if (p === r.q.c) r.score[t] = PRIZE[r.i]; else { r.lives[t]--; r.score[t] = r.score[t] >= 32000 ? 32000 : r.score[t] >= 1000 ? 1000 : 0; } });
    r.phase = 'reveal'; r.end = now + 6000;
  } else if (r.phase === 'reveal' && now >= r.end) { if (r.i >= PRIZE.length - 1 || r.lives.some(l => l <= 0)) r.phase = 'over'; else { r.i++; ask(); } }
  const inbox = me.in.splice(0);
  return { code: r.code, host: host(), me: { pid: me.pid, t: me.t, mic: me.mic }, phase: r.phase, i: r.i, solo: !!r.on && !(r.on[0] && r.on[1]), abq: r.abq, buzz: r.buzz ?? null, codes: r.codes, score: r.score, lives: r.lives || [3, 3], prize: PRIZE[r.i],
    left: Math.max(0, Math.ceil((r.end - now) / 1000) || 0),
    q: r.q && r.phase !== 'lobby' ? { q: r.q.q, o: r.q.o, c: r.phase === 'q' ? null : r.q.c } : null,
    my: r.votes ? r.votes[uid] : null, cut: r.cut ? r.cut[me.t] : null, half: r.half ? r.half[me.t] : false, pick: r.phase === 'q' ? null : r.pick,
    players: Object.entries(r.p).map(([id, p]) => ({ pid: p.pid, n: p.n, t: p.t, mic: p.mic, done: !!(r.votes && id in r.votes) })), chat: r.chat, inbox };
};
