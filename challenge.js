/* من سيربح المليون — فريقين مع دردشة وصوت */
(() => {
document.head.insertAdjacentHTML('beforeend', `<style>#chCard{display:block;width:100%;margin:14px 0;padding:20px;border:2px solid #ffd76a;border-radius:26px;background:radial-gradient(circle at 50% 0,#3a2aa8,#0b0d33);color:#ffd76a;font:900 1.3rem inherit;font-family:inherit;cursor:pointer;box-shadow:0 12px 30px #1b2a7866}#chCard small{display:block;color:#fff;font-size:.85rem}
#ch{position:fixed;inset:0;z-index:150000;overflow:auto;padding:calc(12px + env(safe-area-inset-top,0px)) 12px 24px;background:radial-gradient(circle at 50% 0,#2e2590,#05061a 70%);color:#fff;text-align:center;direction:rtl}#ch>div{max-width:520px;margin:auto}
#ch::before{content:"";position:fixed;inset:0;pointer-events:none;background:conic-gradient(from 160deg at 15% -5%,transparent,#6f7bff30 20deg,transparent 40deg),conic-gradient(from 160deg at 85% -5%,transparent,#ffd76a26 20deg,transparent 40deg);animation:sw 5s ease-in-out infinite alternate}@keyframes sw{to{opacity:.4}}#ch>div{position:relative}
#ch h2{color:#ffd76a;text-shadow:0 0 18px #ffb020;margin:6px}#ch .hx{clip-path:polygon(7% 0,93% 0,100% 50%,93% 100%,7% 100%,0 50%);border:0;border-radius:0}
#ch .tm{background:linear-gradient(#16307a,#080c2c);box-shadow:0 0 18px #3aa0ff66}#ch .tm+.tm{background:linear-gradient(#6b4508,#1d1204);box-shadow:0 0 18px #ffb02066}#ch .hr{font-size:1.2rem;letter-spacing:3px}
#ch .clk{display:inline-grid;place-items:center;width:64px;height:64px;border-radius:50%;border:5px solid #ffd76a;font-size:1.4rem;font-weight:900;background:#05061a;box-shadow:0 0 22px #ffd76a88}#ch .clk.hot{border-color:#ff4d6d;animation:sw .5s infinite alternate}
#ch button,#ch input{font:700 1rem inherit;font-family:inherit;border-radius:40px;border:2px solid #7d8cff;background:#10144a;color:#fff;padding:11px 16px;margin:4px}#ch button.g{background:#ffd76a;color:#14123a;border-color:#ffd76a}#ch button:disabled{opacity:.35}
#ch .row{display:flex;gap:8px;align-items:stretch}#ch .row>*{flex:1;min-width:0}#ch .tm{border:2px solid;border-radius:18px;padding:8px;border-color:#3aa0ff}#ch .tm+.tm{border-color:#ffb020}
#ch .q{margin:12px 0;padding:26px 9%;clip-path:polygon(6% 0,94% 0,100% 50%,94% 100%,6% 100%,0 50%);background:linear-gradient(#232c8f,#0a0d38 45%,#232c8f);font-size:1.25rem;font-weight:800;box-shadow:0 0 24px #5b6cff77}#ch .op{display:block;width:100%;margin:8px 0;min-height:52px}#ch .op.sel{background:#d98200;border-color:#ffd76a}#ch .op.ok{background:#0d9a55;border-color:#6dffb0}#ch .op.no{background:#a3243b}
#ch h2{font-size:1.8rem;letter-spacing:1px}#ch .tm{border-width:1px;backdrop-filter:blur(8px);padding:12px 8px}#ch .tm .pl{display:inline-flex;align-items:center;gap:6px;margin:3px;padding:3px 10px 3px 4px;border-radius:30px;background:#ffffff14;font-size:.85rem}#ch .pl i{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:linear-gradient(135deg,#ffd76a,#ff8a3d);color:#14123a;font-style:normal;font-weight:900}
#ch .lad{display:flex;gap:3px;direction:ltr;margin:12px 0}#ch .lad s{flex:1;height:8px;border-radius:9px;background:#ffffff22;text-decoration:none}#ch .lad s.d{background:#6f7bff}#ch .lad s.s{box-shadow:0 0 0 1px #fff}#ch .lad s.c{background:#ffd76a;box-shadow:0 0 12px #ffd76a}
#ch button{transition:transform .15s,background .25s;box-shadow:inset 0 1px 0 #fff3,0 6px 16px #0006}#ch button:active{transform:scale(.96)}#ch .op{animation:in .45s both;background:linear-gradient(#1d2670,#0b0f3a)}#ch .op:nth-of-type(2){animation-delay:.08s}#ch .op:nth-of-type(3){animation-delay:.16s}#ch .op:nth-of-type(4){animation-delay:.24s}#ch .q{animation:in .4s both}#ch .op.sel{background:linear-gradient(#ffb020,#b96800)}#ch .op.ok{background:linear-gradient(#17c06c,#08703c);animation:win .5s 3 alternate}#ch .op.no{background:linear-gradient(#d0405c,#7d1a2e)}@keyframes in{from{opacity:0;transform:translateY(14px) scale(.96)}}@keyframes win{to{filter:brightness(1.6)}}
#ch .log{height:130px;overflow:auto;text-align:start;background:#0007;border-radius:16px;padding:8px;margin-top:10px}#ch .pz{color:#ffd76a;font-size:1.5rem;font-weight:900}</style>`);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let box, timer, S = {}, stream = null, ice, peers = {}, busy = false;
const api = async b => { try { return await (await fetch('/api/game', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) })).json(); } catch (e) { return null; } };
const act = async b => { const x = await api(b); if (x) draw(x); };
const names = ['🔵 الفريق الأزرق', '🟡 الفريق الذهبي'];
function open() {
  box = document.createElement('div'); box.id = 'ch'; document.body.appendChild(box);
  box.innerHTML = `<div><button data-g="x">✕ خروج</button><h2>🏆 تحدي المليون</h2><div style="color:#cfd4ff;font-weight:800;margin-bottom:8px">✦ من إنشاء يوسف محمد ✦</div><div id="gm"></div><div id="gc" hidden><div class="log" id="gl"></div><div class="row"><input id="gi" maxlength="200" placeholder="اكتب رسالة..."><button data-g="send" class="g" style="flex:0 0 auto">إرسال</button></div><button data-g="mic" id="gmic">🎙️ افتح المايك</button></div></div>`;
  box.onclick = click; box.onkeydown = e => { if (e.key === 'Enter' && e.target.id === 'gi') send(); };
  act({ a: 'state' }); timer = setInterval(async () => { if (busy) return; busy = true; await act({ a: 'state' }); busy = false; }, 1000);
}
function send() { const i = box.querySelector('#gi'), text = i.value.trim(); if (text) { i.value = ''; act({ a: 'chat', text }); } }
function hang() { Object.values(peers).forEach(p => { p.pc.close(); p.au.remove(); }); peers = {}; if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; }
async function click(e) {
  const b = e.target.closest('[data-g]'); if (!b) return; const k = b.dataset.g, v = +b.dataset.v;
  Object.values(peers).forEach(p => p.au.play().catch(() => {}));
  if (k === 'x') { clearInterval(timer); hang(); api({ a: 'leave' }); box.remove(); box = null; }
  else if (k === 'new') act({ a: 'create', rounds: +box.querySelector('#gr').value });
  else if (k === 'join') act({ a: 'join', code: b.dataset.v || box.querySelector('#gk').value });
  else if (k === 'team') act({ a: 'team', t: v });
  else if (k === 'go') act({ a: 'start' });
  else if (k === 'v') act({ a: 'vote', c: v, i: S.i });
  else if (k === 'half') act({ a: 'half' });
  else if (k === 'send') send();
  else if (k === 'mic') {
    try {
      if (!stream) stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      else { const t = stream.getAudioTracks()[0]; t.enabled = !t.enabled; }
      const t = stream.getAudioTracks()[0];
      Object.values(peers).forEach(p => p.tx && p.tx.sender.replaceTrack(t));
      b.textContent = t.enabled ? '🔇 اقفل المايك' : '🎙️ افتح المايك'; act({ a: 'mic', on: t.enabled });
    } catch (err) { b.textContent = '🚫 اسمح بالمايك من إعدادات المتصفح'; }
  }
}
function peer(pid) {
  if (peers[pid]) return peers[pid];
  const pc = new RTCPeerConnection({ iceServers: ice }), au = document.createElement('audio'); au.autoplay = true; box.appendChild(au);
  pc.ontrack = e => { au.srcObject = e.streams[0] || new MediaStream([e.track]); au.play().catch(() => {}); };
  return peers[pid] = { pc, au };
}
async function sdp(pid, pc) {
  await new Promise(ok => { if (pc.iceGatheringState === 'complete') return ok(); pc.onicegatheringstatechange = () => pc.iceGatheringState === 'complete' && ok(); setTimeout(ok, 2500); });
  act({ a: 'sig', to: pid, d: pc.localDescription });
}
async function voice(x) {
  if (!window.RTCPeerConnection) return;
  if (!ice) { try { ice = (await (await fetch('/api/live/ice')).json()).ice; } catch (e) {} ice = ice || [{ urls: 'stun:stun.l.google.com:19302' }]; }
  if (!box) return;
  for (const p of x.players) if (p.pid > x.me.pid && !peers[p.pid]) {
    const n = peer(p.pid); n.tx = n.pc.addTransceiver('audio', { direction: 'sendrecv' });
    if (stream) n.tx.sender.replaceTrack(stream.getAudioTracks()[0]);
    await n.pc.setLocalDescription(await n.pc.createOffer()); sdp(p.pid, n.pc);
  }
  for (const m of x.inbox || []) try {
    const n = peer(m.from); await n.pc.setRemoteDescription(m.d);
    if (m.d.type === 'offer') {
      n.tx = n.pc.getTransceivers()[0]; n.tx.direction = 'sendrecv';
      if (stream) await n.tx.sender.replaceTrack(stream.getAudioTracks()[0]);
      await n.pc.setLocalDescription(await n.pc.createAnswer()); sdp(m.from, n.pc);
    }
  } catch (e) {}
  for (const id in peers) if (!x.players.some(p => p.pid == id)) { peers[id].pc.close(); peers[id].au.remove(); delete peers[id]; }
}
let last = '', lastChat = '';
function draw(x) {
  if (!box) return;
  const gm = box.querySelector('#gm'), gc = box.querySelector('#gc');
  if (x.status) { if (!x.open && !x.adm) { gm.innerHTML = '<div class="q">🔒 اللعبة مقفولة حاليًا</div>'; gc.hidden = true; last = ''; hang(); } return; }
  if (x.error) { alert(x.error); return; }
  if (!x.code) {
    gc.hidden = true; if (Object.keys(peers).length) hang();
    if (last !== 'home') { last = 'home'; gm.innerHTML = `<div class="q">لعب فريقين</div><label>عدد الجولات <select id="gr"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></label><br><button class="g" data-g="new">➕ اعمل مسابقة</button><div class="row"><input id="gk" inputmode="numeric" placeholder="كود فريقك"><button data-g="join" style="flex:0 0 auto">دخول</button></div>`; }
    return;
  }
  S = x; gc.hidden = false; voice(x);
  const team = t => `<div class="tm"><b>${names[t]}${x.me.t === t ? ' (فريقك)' : ''}</b><div class="pz">${x.score[t]}</div>${x.players.filter(p => p.t === t).map(p => `<span class="pl">${esc(p.n)} ${p.mic ? '🎙️' : ''}</span>`).join('')}</div>`;
  let h = `<div class="row">${team(0)}${team(1)}</div>`;
  if (x.phase === 'lobby') h += (x.host ? x.codes.map((c, t) => `<p>كود ${names[t]}: <span class="pz">${c}</span></p>`).join('') + '<button class="g" data-g="go">▶ ابدأ</button>' : `<p>كود فريقك: <span class="pz">${x.codes[0]}</span><br>مستنيين البداية...</p>`) + `<p><small>من 1 لـ 3 أعضاء في كل فريق · ${x.rounds} جولات</small></p>`;
  else if (x.phase === 'over') { const [a, b] = x.score; h += `<div class="q">🏆 ${a === b ? 'تعادل!' : 'الفائز: ' + names[a > b ? 0 : 1]}<br>${a} - ${b}</div>${x.host ? '<button class="g" data-g="go">🔁 العب تاني</button>' : ''}`; }
  else { const mine = x.me.t === x.turn; h += `<p>الجولة ${Math.floor(x.i / 2) + 1} من ${x.rounds} · ${x.steal ? '🔁 السؤال اتحول لـ' : 'سؤال'} ${names[x.turn]}${mine ? ' (دوركم)' : ''}</p>${x.phase === 'q' ? '<div class="clk"></div>' : `<p class="pz">${x.ok ? '🎉 إجابة صحيحة' : x.steal ? '❌ محدش جاوب صح' : '❌ غلط، السؤال هيتحول'}</p>`}<div class="q">${esc(x.q.q)}</div>${x.q.o.map((o, j) => { const cl = x.phase === 'reveal' ? (j === x.q.c ? 'ok' : j === x.pick ? 'no' : '') : j === x.my ? 'sel' : ''; return `<button class="op hx ${cl}" data-g="v" data-v="${j}" ${x.phase !== 'q' || !mine ? (cl ? '' : 'disabled') : ''}><bdi>${esc(o)}</bdi></button>`; }).join('')}`; }
  h = h.replace('clk hot', 'clk');
  if (h !== last) { last = h; gm.innerHTML = h; }
  const t = gm.querySelector('.clk'); if (t) { t.textContent = x.left; t.classList.toggle('hot', x.left <= 10); }
  const c = x.chat.map(m => `<div>${m.t ? '🟡' : '🔵'} <b>${esc(m.n)}:</b> ${esc(m.x)}</div>`).join('');
  if (c !== lastChat) { lastChat = c; const l = box.querySelector('#gl'); l.innerHTML = c; l.scrollTop = l.scrollHeight; }
}
let st = { open: false, adm: false };
function card() {
  const adm = document.body.classList.contains('adm'), main = document.querySelector('#main');
  let p = document.getElementById('gmAdm');
  if (adm && st.adm && main) {
    if (!p) { p = document.createElement('button'); p.id = 'gmAdm'; p.type = 'button'; p.onclick = async () => { const x = await api({ a: 'toggle' }); if (x) { st = x; card(); } }; main.prepend(p); p.style.cssText = 'display:block;width:100%;margin:10px 0;padding:16px;border:0;border-radius:18px;color:#fff;font:800 1.05rem inherit;cursor:pointer'; }
    const t = st.open ? '🟢 لعبة المليون مفتوحة — اضغط للقفل' : '🔴 لعبة المليون مقفولة — اضغط للفتح';
    if (p.textContent !== t) { p.textContent = t; p.style.background = st.open ? '#0d7a47' : '#8f1f36'; }
  } else if (p) p.remove();
  const m = document.querySelector('#main .nh'), old = document.getElementById('chCard');
  if (old && !st.open) return old.remove();
  if (!m || old || !st.open) return;
  const el = document.createElement('button'); el.id = 'chCard'; el.type = 'button';
  el.innerHTML = '🏆 تحدي المليون<small>فريقين · أكواد خاصة · دردشة ومايك<br>✦ من إنشاء يوسف محمد ✦</small>';
  el.onclick = () => { last = lastChat = ''; if (!box) open(); };
  const at = m.querySelector('.motto'); if (at) at.after(el); else m.prepend(el);
}
async function status() { if (document.hidden || document.querySelector('.mp.pl')) return; const x = await api({ a: 'status' }); if (x && x.status) { st = x; card(); } }
new MutationObserver(card).observe(document.body, { childList: true, subtree: true }); setInterval(status, 8000); status();
})();

/* تحدي الرياضيات: لاعب واحد، 12 سؤال */
(() => {
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), NZ = n => R(1, n) * (Math.random() < .5 ? -1 : 1);
const S = n => n < 0 ? ' − ' + -n : ' + ' + n, M = s => `<bdi dir="ltr">${s}</bdi>`;
const line = (m, c) => `y = ${m}x${c ? S(c) : ''}`;
const circ = (h, k, r) => `(x${S(-h)})² + (y${S(-k)})² = ${r * r}`;
const gen = [
  () => { const p = R(2, 9), q = R(2, 9); return [`مجموع جذري المعادلة ${M(`x² − ${p+q}x + ${p*q} = 0`)}`, p + q, [p * q, -(p + q), p + q + 2]] },
  () => { const a = R(2, 12); return [`قيمة النهاية عندما x تؤول إلى ${a} للدالة ${M(`(x² − ${a*a}) ÷ (x − ${a})`)}`, 2 * a, [a, 0, a * a]] },
  () => { const a = R(2, 9), d = R(2, 7), n = R(10, 25); return [`مجموع أول ${n} حدًا من متتابعة حسابية حدها الأول ${a} وأساسها ${d}`, n * (2*a + (n-1)*d) / 2, [a + (n-1)*d, n * (a + d), n * (2*a + n*d) / 2]] },
  () => { const [x, y, z] = [[3,4,5],[5,12,13],[8,15,17],[7,24,25]][R(0, 3)], k = R(1, 5), p = R(1, 9); return [`المسافة بين النقطتين ${M(`(${p}, ${p})`)} و ${M(`(${p+x*k}, ${p+y*k})`)}`, z * k, [(x + y) * k, z * k + 1, y * k]] },
  () => { const b = R(2, 5), n = R(2, 6); return [`قيمة ${M(`log ${b**n}`)} للأساس ${b}`, n, [n + 1, n - 1, b]] },
  () => { const a = N(9), b = N(9), c = N(9), d = N(9); return [`محدد المصفوفة التي صفها الأول ${M(`(${a} , ${b})`)} وصفها الثاني ${M(`(${c} , ${d})`)}`, a*d - b*c, [a*d + b*c, a*c - b*d, b*c - a*d]] },
  () => { const n = R(6, 12); return [`بكم طريقة نختار لجنة من 3 طلاب من بين ${n} طلاب؟`, n*(n-1)*(n-2)/6, [n*(n-1)*(n-2), n*(n-1)/2, 3*n]] },
  () => { const a = N(5), b = N(8), x = R(1, 5); return [`المشتقة الثانية للدالة ${M(`f(x) = ${a}x⁴${S(b)}x²`)} عند ${M(`x = ${x}`)}`, 12*a*x*x + 2*b, [4*a*x**3 + 2*b*x, 12*a*x + 2*b, 12*a*x*x + b]] },
  () => { const x = R(3, 15), y = R(2, x - 1); return [`إذا كان ${M(`x + y = ${x+y}`)} و ${M(`x − y = ${x-y}`)} فما قيمة ${M('x × y')}؟`, x*y, [x*y + x, x + y, x*x - y*y]] },
  () => { const a = NZ(6), b = NZ(8), c = NZ(9), x = NZ(4); return [`إذا كانت ${M(`f(x) = ${a}x³${S(b)}x²${S(c)}x`)} فما قيمة ${M(`f′(${x})`)}؟`, 3*a*x*x + 2*b*x + c, [3*a*x*x + b*x + c, a*x*x + 2*b*x + c, 3*a*x*x - 2*b*x + c]] },
  () => { const m = NZ(5), c = NZ(7), x = NZ(4), d = R(1, 4); return [`معادلة المستقيم المار بالنقطتين ${M(`(${x}, ${m*x+c})`)} و ${M(`(${x+d}, ${m*(x+d)+c})`)}`, line(m, c), [line(-m, c), line(m, -c), line(m, c + m)]] },
  () => { const h = NZ(6), k = NZ(6), r = R(3, 9); return [`معادلة الدائرة التي مركزها ${M(`(${h}, ${k})`)} ونصف قطرها ${r}`, circ(h, k, r), [circ(-h, -k, r), circ(k, h, r), circ(h, k, r + 1)]] },
  () => { const h = NZ(7), k = NZ(7), r = R(3, 9); return [`مركز الدائرة ${M(`x² + y²${S(-2*h)}x${S(-2*k)}y${S(h*h+k*k-r*r)} = 0`)}`, `(${h}, ${k})`, [`(${-h}, ${-k})`, `(${2*h}, ${2*k})`, `(${k}, ${h})`]] },
  () => { const h = NZ(7), k = NZ(7), r = R(4, 12); return [`نصف قطر الدائرة ${M(`x² + y²${S(-2*h)}x${S(-2*k)}y${S(h*h+k*k-r*r)} = 0`)}`, r, [r + 1, r - 1, r * r]] },
  () => { const a = R(13, 48), b = R(12, 39), c = R(6, 19), d = R(11, 60); return [`احسب ${M(`${a} × ${b} − ${c}² + ${d*c} ÷ ${c}`)}`, a*b - c*c + d, [a*b - c*c + d + 10, a*b - c*2 + d, a*b + c*c + d]] },
  () => { const a = R(1, 5), b = NZ(6), n = R(2, 5); return [`قيمة التكامل من 0 إلى ${n} للدالة ${M(`${3*a}x²${S(2*b)}x`)}`, a*n**3 + b*n*n, [a*n**3 - b*n*n, 3*a*n*n + 2*b*n, a*n**3 + 2*b*n]] },
];
let lv, q, t, left, used, bag = [];
const css = document.createElement('style');
css.textContent = `#mgc{display:block;width:100%;margin:12px 0;padding:18px;border:2px solid #ffd76a;border-radius:24px;background:linear-gradient(135deg,#141a48,#4a2fa0);color:#ffe9a8;font:900 1.2rem inherit;cursor:pointer}
#mg{position:fixed;inset:0;z-index:100500;overflow:auto;direction:rtl;background:radial-gradient(circle at 50% 0,#33268a,#070a22 70%);color:#fff;text-align:center;padding:calc(14px + env(safe-area-inset-top,0px)) 14px 30px;box-sizing:border-box}
#mg>div{max-width:640px;margin:auto}#mg .q{margin:16px 0;padding:22px 14px;border:2px solid #ffd76a;border-radius:28px;background:#10163f;font:800 1.15rem/2 inherit}
#mg button{display:block;width:100%;margin:10px 0;padding:14px;border:2px solid #5b6ee8;border-radius:40px;background:#141a48;color:#fff;font:800 1.05rem inherit;cursor:pointer}
#mg .ok{background:#168a55;border-color:#4dffac}#mg .no{background:#a52b3b;border-color:#ff8a98}#mg .top{display:flex;justify-content:space-between;font-weight:900;color:#ffd76a}#mg .half{width:auto;display:inline-block;padding:8px 20px}`;
document.head.appendChild(css);
const $ = s => document.querySelector(s);
const close = () => { clearInterval(t); $('#mg')?.remove(); document.body.style.overflow = '' };
function end(msg) { clearInterval(t); $('#mg>div').innerHTML = `<div class="q">${msg}<br>وصلت للمستوى ${lv} من 12<br>رصيدك ${(lv * lv * 1000).toLocaleString('ar-EG')} نقطة</div><button data-g="new">العب تاني</button><button data-g="x">خروج</button>` }
function ask() {
  const [text, ans, wrong] = (bag.length ? bag : (bag = [...gen].sort(() => Math.random() - .5))).pop()();
  const opts = [...new Set([ans, ...wrong].map(String))];
  for (let i = 1; opts.length < 4; i++) opts.push(String(typeof ans === 'number' ? ans + 7 * i : ans + ' + ' + i));
  opts.sort(() => Math.random() - .5); q = { a: String(ans), opts, done: false }; left = 120;
  $('#mg>div').innerHTML = `<div class="top"><span>السؤال ${lv + 1} / 12</span><span id="mgt"></span></div><div class="q">${text}</div>${opts.map((o, i) => `<button data-i="${i}">${M(o)}</button>`).join('')}${used ? '' : '<button class="half" data-g="half">50 : 50</button>'} <button class="half" data-g="x">خروج</button>`;
  clearInterval(t); const tick = () => { $('#mgt').textContent = '⏱️ ' + left; if (left-- <= 0) end('⌛ الوقت خلص') }; tick(); t = setInterval(tick, 1000);
}
function start() { close(); lv = 0; used = false; const d = document.createElement('div'); d.id = 'mg'; d.innerHTML = '<div></div>'; document.body.appendChild(d); document.body.style.overflow = 'hidden';
  d.onclick = e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.g === 'x') return close(); if (b.dataset.g === 'new') return start();
    if (b.dataset.g === 'half') { used = true; b.remove(); [...d.querySelectorAll('[data-i]')].filter(x => q.opts[x.dataset.i] !== q.a).sort(() => Math.random() - .5).slice(0, 2).forEach(x => x.style.visibility = 'hidden'); return }
    if (q.done) return; q.done = true; clearInterval(t); const good = q.opts[b.dataset.i] === q.a;
    b.className = good ? 'ok' : 'no'; if (!good) d.querySelectorAll('[data-i]').forEach(x => { if (q.opts[x.dataset.i] === q.a) x.className = 'ok' });
    setTimeout(() => { if (!d.isConnected) return; if (!good) return end('❌ إجابة غلط'); if (++lv === 12) return end('🏆 مبروك! كسبت المليون'); ask() }, 1400) };
  ask();
}
new MutationObserver(() => { const h = $('#main .nh'); if (h && !$('#mgc')) { const b = document.createElement('button'); b.id = 'mgc'; b.type = 'button'; b.textContent = '🎯 لعب فردي: تحدي المليون'; b.onclick = start; h.appendChild(b) } }).observe(document.body, { childList: true, subtree: true });
})();
