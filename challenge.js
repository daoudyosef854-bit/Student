/* تحدي العباقرة: فردي أو جماعي */
(() => {
const css = `#chCard{display:flex;align-items:center;gap:14px;width:100%;margin:14px 0;padding:18px;border:1px solid #ffd76a99;border-radius:26px;background:linear-gradient(130deg,#1b2a78,#4b2a9c 60%,#0f5f86);color:#fff;font-family:inherit;text-align:start;cursor:pointer;box-shadow:0 12px 30px #1b2a7855;position:relative;overflow:hidden}
#chCard::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 40%,#ffffff30 50%,transparent 60%);transform:translateX(-100%);animation:chS 3.5s infinite}
@keyframes chS{40%,100%{transform:translateX(100%)}}
#chCard{flex-wrap:wrap;cursor:default}#chCard .bt{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;position:relative;z-index:1}#chCard .bt button{padding:14px;border:0;border-radius:18px;font:800 1.05rem inherit;font-family:inherit;cursor:pointer;background:#ffd76a;color:#1b1540;box-shadow:0 5px 0 #0004}#chCard .bt button+button{background:#fff}#chCard::after{pointer-events:none}
#chCard i{font-style:normal;font-size:2.4rem}#chCard span{flex:1}#chCard b{display:block;font-size:1.3rem;color:#ffd76a}#chCard small{opacity:.85}#chCard em{font-style:normal;background:#ffd76a;color:#1b1540;font-weight:800;padding:8px 16px;border-radius:99px}
#ch{position:fixed;inset:0;z-index:150000;overflow:auto;display:grid;place-items:center;padding:16px;background:radial-gradient(circle at 50% 0,#2a2275,#080b22 70%);color:#fff;text-align:center;direction:rtl}
#ch .w{width:min(100%,430px)}#ch h2{color:#ffd76a}#ch button,#ch input{width:100%;box-sizing:border-box;margin:6px 0;padding:15px;border-radius:18px;border:1px solid #ffffff33;background:#ffffff14;color:#fff;font:800 1.15rem inherit;font-family:inherit;text-align:center}
#ch button{cursor:pointer}#ch button.g{background:#ffd76a;color:#1b1540;border:0}#ch button.ok{background:#16a368}#ch button.no{background:#d63b5c}
#ch .r{display:flex;justify-content:space-between;gap:8px;padding:10px 14px;margin:5px 0;border-radius:14px;background:#ffffff12}#ch .r.me{border:1px solid #7dffa8}
#ch .q{margin:14px 0;padding:30px 8px;border-radius:26px;border:2px solid #5be7ff;box-shadow:0 0 30px #5be7ff55;font:800 2.4rem Georgia,serif;direction:ltr}
#ch .o{display:grid;grid-template-columns:1fr 1fr;gap:10px;direction:ltr}#ch .code{font:800 2rem monospace;letter-spacing:6px;color:#ffd76a}
#ch{background:radial-gradient(circle at 15% 10%,#5b3fd155,transparent 45%),radial-gradient(circle at 85% 90%,#0fa3b144,transparent 45%),#080b22}
#ch .w{padding:20px 16px;border-radius:32px;background:linear-gradient(170deg,#ffffff17,#ffffff08);border:1px solid #ffffff26;box-shadow:0 30px 70px #0008}
#ch button{transition:transform .12s}#ch button:active{transform:scale(.96)}
#ch button.g{background:linear-gradient(135deg,#ffe39a,#ffc933);box-shadow:0 10px 24px #ffc93344}
#ch #solo{background:linear-gradient(135deg,#ff8a3d,#e0447c);color:#fff}#ch #grp{background:linear-gradient(135deg,#2f7cf6,#7a3fd1)}
#ch .o button{min-height:84px;font-size:1.8rem;border-radius:24px;background:linear-gradient(160deg,#ffffff24,#ffffff0d);box-shadow:0 6px 0 #0005}
#ch .o button.ok{background:#16a368}#ch .o button.no{background:#d63b5c;animation:chX .3s}
@keyframes chX{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
#ch .bar{height:10px;border-radius:9px;background:#ffffff1c;overflow:hidden;margin:10px 0}#ch .bar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#7dffa8,#ffc933,#ff5470);transition:width .2s linear}
#ch .q{background:linear-gradient(160deg,#1b2a78,#10164a);animation:chP .25s}@keyframes chP{from{opacity:.4;transform:scale(.95)}}`;
document.head.insertAdjacentHTML('beforeend', '<style>' + css + '</style>');
let box, clock, poll, code = '', mode = '', game = null, seed = 0, invited = '';
const api = async o => { try { const r = await fetch('/api/game', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o) }); return r.ok ? await r.json() : null; } catch (e) { return null; } };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const $ = s => box && box.querySelector(s);
const rows = p => p.map((x, i) => `<div class="r${x.me ? ' me' : ''}"><span>${['🥇', '🥈', '🥉'][i] || i + 1} ${esc(x.n)}</span><b>${x.s}</b></div>`).join('');
function close() { clearInterval(clock); clearInterval(poll); if (box) box.remove(); box = null; game = null; if (mode === 'group') api({ a: 'leave' }); mode = ''; }
function screen(name, html) {
  if (!box) { box = document.createElement('div'); box.id = 'ch'; box.setAttribute('role', 'dialog'); document.body.appendChild(box); }
  box.dataset.s = name; box.innerHTML = `<div class="w">${html}<button data-x>خروج</button></div>`; $('[data-x]').onclick = close;
}
const on = (s, f) => { const e = $(s); if (e) e.onclick = f; };
function menu() {
  clearInterval(poll); mode = '';
  screen('menu', `<h2>🧠 تحدي العباقرة</h2><p>حل أكبر عدد من المسائل في 60 ثانية</p><button class="g" id="solo">🎯 العب فردي</button><button id="grp">👥 تحدي مع أصحابك</button><p>معرّفك</p><div class="code">${code || '...'}</div>`);
  on('#solo', () => { mode = 'solo'; play(Math.floor(Math.random() * 1e9) + 1, 3000); });
  on('#grp', async () => { const d = await api({ a: 'create' }); if (d && d.room) group(d); });
}
function group(d) {
  mode = 'group'; lobby(d); clearInterval(poll);
  poll = setInterval(async () => { const x = await api({ a: 'state' }); if (x && x.room && mode === 'group') update(x); }, 1000);
}
function lobby(d) {
  screen('lobby', `<h2>👥 غرفة التحدي</h2><p>معرّفك: <b>${code}</b></p><input id="code" inputmode="numeric" maxlength="6" placeholder="اكتب معرّف صاحبك"><button id="inv">📨 ابعت دعوة</button><p id="msg"></p><div id="list"></div><button class="g" id="go"></button>`);
  on('#inv', async () => { const x = await api({ a: 'invite', code: $('#code').value.trim() }); if ($('#msg')) $('#msg').textContent = x ? x.error || x.msg : 'مفيش اتصال'; });
  on('#go', async () => { const x = await api({ a: 'start' }); if (x && x.room) update(x); });
  update(d);
}
function update({ room }) {
  if (room.startIn > -60000 && room.startIn !== null && room.seed !== seed) return play(room.seed, room.startIn);
  if ($('#list')) $('#list').innerHTML = rows(room.players);
  if ($('#board')) $('#board').innerHTML = rows(room.players.slice(0, box.dataset.s === 'play' ? 3 : 8));
  const g = $('#go'); if (g) { g.disabled = !room.host || room.players.length < 2; g.textContent = room.players.length < 2 ? 'مستني أصحابك...' : room.host ? '🚀 ابدأ التحدي' : 'مستني صاحب الغرفة يبدأ'; }
}
function play(s, wait) {
  seed = s; let n = 0, score = 0, streak = 0, ans;
  let st = s; const R = m => { st = st * 48271 % 2147483647; return 1 + st % m; };
  const begin = Date.now() + wait, end = begin + 60000; game = s;
  screen('play', `<div class="r"><span>⏱ <b id="t">60</b></span><span>⭐ <b id="s">0</b></span><span>🔥 <b id="k">0</b></span></div><div class="bar"><i id="bar"></i></div><div class="q" id="q">استعد!</div><div class="o" id="o"></div><div id="board"></div>`);
  function next() {
    const L = Math.min(4, Math.floor(n++ / 5)), op = '+−×÷'[R(Math.min(4, L + 2)) - 1]; let a = R(10 + L * 10), b = R(10 + L * 8);
    if (op === '+') ans = a + b; else if (op === '−') { if (b > a) [a, b] = [b, a]; ans = a - b; } else { a = R(6 + L * 2); b = R(9); if (op === '×') ans = a * b; else { ans = a; a *= b; } }
    const set = new Set([ans]); while (set.size < 4) { const v = ans + R(11) - 6; if (v >= 0) set.add(v); }
    const opts = [...set]; for (let i = 3; i > 0; i--) { const j = R(i + 1) - 1; [opts[i], opts[j]] = [opts[j], opts[i]]; }
    const qe = $('#q'); qe.textContent = `${a} ${op} ${b}`; qe.style.animation = 'none'; void qe.offsetWidth; qe.style.animation = ''; $('#o').innerHTML = opts.map(v => `<button>${v}</button>`).join('');
    let lock = false;
    [...$('#o').children].forEach(t => t.onclick = () => {
      if (lock || Date.now() >= end) return; lock = true; const ok = +t.textContent === ans;
      if (ok) { streak++; score += 10 + Math.min(streak, 5); } else { streak = 0; [...$('#o').children].find(c => +c.textContent === ans).className = 'ok'; }
      t.className = ok ? 'ok' : 'no'; $('#s').textContent = score; $('#k').textContent = streak;
      if (mode === 'group') api({ a: 'score', s: score });
      setTimeout(() => { if (game === s && box && box.dataset.s === 'play') next(); }, ok ? 250 : 800);
    });
  }
  let started = false; clearInterval(clock);
  clock = setInterval(() => {
    const now = Date.now();
    if (now < begin) { $('#q').textContent = Math.ceil((begin - now) / 1000); return; }
    if (!started) { started = true; next(); }
    if (now < end) { $('#t').textContent = Math.ceil((end - now) / 1000); $('#bar').style.width = (end - now) / 600 + '%'; return; }
    clearInterval(clock); finish(score);
  }, 200);
}
function finish(score) {
  let best = 0; try { best = +localStorage.getItem('chBest') || 0; if (score > best) localStorage.setItem('chBest', score); } catch (e) {}
  screen('end', `<h2>${score > best ? '🎉 رقم قياسي جديد!' : '👏 برافو!'}</h2><div class="code">${score}</div>${mode === 'group' ? '<h3>🏆 الترتيب</h3><div id="board"></div>' : `<p>أعلى نتيجة ليك: ${Math.max(best, score)}</p>`}<button class="g" id="again">العب تاني</button>`);
  on('#again', async () => { if (mode !== 'group') return menu(); const d = await api({ a: 'state' }); if (d && d.room) lobby(d); else menu(); });
}
const card = () => {
  const m = document.querySelector('#main .nh'); if (!m || document.getElementById('chCard')) return;
  const el = document.createElement('section'); el.id = 'chCard';
  el.innerHTML = '<i>🏆</i><span><b>تحدي العباقرة</b><small>60 ثانية · مسائل بتصعب كل شوية</small></span><div class="bt"><button type="button" data-m="solo">🎯 لعب فردي</button><button type="button" data-m="group">👥 لعب جماعي</button></div>';
  el.onclick = async e => {
    const t = e.target.closest('[data-m]'); if (!t) return;
    menu(); const d = await api({ a: 'state' }); if (!d || !box || box.dataset.s !== 'menu') return; code = d.code;
    if (d.room) return group(d); menu(); $(t.dataset.m === 'solo' ? '#solo' : '#grp').click();
  };
  const at = m.querySelector('.motto'); if (at) at.after(el); else m.prepend(el);
};
new MutationObserver(card).observe(document.body, { childList: true, subtree: true }); card();
// استقبال الدعوات على الرئيسية
setInterval(async () => {
  if (box || document.hidden || !document.querySelector('#main .nh')) return;
  const d = await api({ a: 'state' }); if (!d || box) return; code = d.code; const i = d.invite; if (!i || invited === i.id) return; invited = i.id;
  screen('invite', `<h2>⚔️ دعوة تحدي</h2><p>${esc(i.from)} بيتحداك!</p><button class="g" id="yes">قبول التحدي</button>`);
  on('#yes', async () => { const x = await api({ a: 'join', id: i.id }); if (x && x.room) group(x); else close(); });
  on('[data-x]', () => { api({ a: 'decline', id: i.id }); close(); });
}, 4000);
})();
