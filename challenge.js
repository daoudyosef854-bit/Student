/* من سيربح المليون — فريقين مع دردشة وصوت */
(() => {
document.head.insertAdjacentHTML('beforeend', `<style>#chCard,#abCard{display:block;width:100%;margin:14px 0;padding:20px;border:2px solid #ffd76a;border-radius:26px;background:radial-gradient(circle at 50% 0,#3a2aa8,#0b0d33);color:#ffd76a;font:900 1.3rem inherit;font-family:inherit;cursor:pointer;box-shadow:0 12px 30px #1b2a7866}#chCard small,#abCard small{display:block;color:#fff;font-size:.85rem}
#ch{position:fixed;inset:0;z-index:150000;overflow:auto;padding:calc(12px + env(safe-area-inset-top,0px)) 12px 24px;background:radial-gradient(circle at 50% 0,#2e2590,#05061a 70%);color:#fff;text-align:center;direction:rtl}#ch>div{max-width:520px;margin:auto}
#ch::before{content:"";position:fixed;inset:0;pointer-events:none;background:conic-gradient(from 160deg at 15% -5%,transparent,#6f7bff30 20deg,transparent 40deg),conic-gradient(from 160deg at 85% -5%,transparent,#ffd76a26 20deg,transparent 40deg);animation:sw 5s ease-in-out infinite alternate}@keyframes sw{to{opacity:.4}}#ch>div{position:relative}
#ch h2{color:#ffd76a;text-shadow:0 0 18px #ffb020;margin:6px}#ch .ghx{clip-path:polygon(7% 0,93% 0,100% 50%,93% 100%,7% 100%,0 50%);border:0;border-radius:0}
#ch .tm{background:linear-gradient(#16307a,#080c2c);box-shadow:0 0 18px #3aa0ff66}#ch .tm+.tm{background:linear-gradient(#6b4508,#1d1204);box-shadow:0 0 18px #ffb02066}#ch .hr{font-size:1.2rem;letter-spacing:3px}
#ch .clk{display:inline-grid;place-items:center;width:64px;height:64px;border-radius:50%;border:5px solid #ffd76a;font-size:1.4rem;font-weight:900;background:#05061a;box-shadow:0 0 22px #ffd76a88}#ch .clk.hot{border-color:#ff4d6d;animation:sw .5s infinite alternate}
#ch button,#ch input{font:700 1rem inherit;font-family:inherit;border-radius:40px;border:2px solid #7d8cff;background:#10144a;color:#fff;padding:11px 16px;margin:4px}#ch button.g{background:#ffd76a;color:#14123a;border-color:#ffd76a}#ch button:disabled{opacity:.35}
#ch .row{display:flex;gap:8px;align-items:stretch}#ch .row>*{flex:1;min-width:0}#ch .tm{border:2px solid;border-radius:18px;padding:8px;border-color:#3aa0ff}#ch .tm+.tm{border-color:#ffb020}
#ch .q{margin:12px 0;padding:26px 9%;clip-path:polygon(6% 0,94% 0,100% 50%,94% 100%,6% 100%,0 50%);background:linear-gradient(#232c8f,#0a0d38 45%,#232c8f);font-size:1.25rem;font-weight:800;box-shadow:0 0 24px #5b6cff77}#ch .gop{width:calc(50% - 8px);min-height:58px}#ch .gop.sel{background:#d98200;border-color:#ffd76a}#ch .gop.ok{background:#0d9a55;border-color:#6dffb0}#ch .gop.no{background:#a3243b}
#ch h2{font-size:1.8rem;letter-spacing:1px}#ch .tm{border-width:1px;backdrop-filter:blur(8px);padding:12px 8px}#ch .tm .pl{display:inline-flex;align-items:center;gap:6px;margin:3px;padding:3px 10px 3px 4px;border-radius:30px;background:#ffffff14;font-size:.85rem}#ch .pl i{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:linear-gradient(135deg,#ffd76a,#ff8a3d);color:#14123a;font-style:normal;font-weight:900}
#ch .lad{display:flex;gap:3px;direction:ltr;margin:12px 0}#ch .lad s{flex:1;height:8px;border-radius:9px;background:#ffffff22;text-decoration:none}#ch .lad s.d{background:#6f7bff}#ch .lad s.s{box-shadow:0 0 0 1px #fff}#ch .lad s.c{background:#ffd76a;box-shadow:0 0 12px #ffd76a}
#ch button{transition:transform .15s,background .25s;box-shadow:inset 0 1px 0 #fff3,0 6px 16px #0006}#ch button:active{transform:scale(.96)}#ch .gop{animation:gin .45s both;background:linear-gradient(#1d2670,#0b0f3a)}#ch .gop:nth-of-type(2){animation-delay:.08s}#ch .gop:nth-of-type(3){animation-delay:.16s}#ch .gop:nth-of-type(4){animation-delay:.24s}#ch .q{animation:gin .4s both}#ch .gop.sel{background:linear-gradient(#ffb020,#b96800)}#ch .gop.ok{background:linear-gradient(#17c06c,#08703c);animation:win .5s 3 alternate}#ch .gop.no{background:linear-gradient(#d0405c,#7d1a2e)}@keyframes gin{from{opacity:0;transform:translateY(14px) scale(.96)}}@keyframes win{to{filter:brightness(1.6)}}
#ch .log{height:130px;overflow:auto;text-align:start;background:#0007;border-radius:16px;padding:8px;margin-top:10px}#ch .pz{color:#ffd76a;font-size:1.5rem;font-weight:900}</style>`);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let abq = false, box, timer, S = {}, stream = null, ice, peers = {}, busy = false;
const api = async b => { try { return await (await fetch('/api/game', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) })).json(); } catch (e) { return null; } };
const act = async b => { const x = await api(b); if (x) draw(x); };
const names = ['🔵 الفريق الأزرق', '🟡 الفريق الذهبي'];
function open() {
  box = document.createElement('div'); box.id = 'ch'; document.body.appendChild(box);
  box.innerHTML = `<div><button data-g="x">✕ خروج</button><h2>🧠 تحدي العباقرة</h2><div style="color:#cfd4ff;font-weight:800;margin-bottom:8px">✦ من إنشاء يوسف محمد ✦</div><div id="gm"></div><div id="gc" hidden><div class="log" id="gl"></div><div class="row"><input id="gi" maxlength="200" placeholder="اكتب رسالة..."><button data-g="send" class="g" style="flex:0 0 auto">إرسال</button></div><button data-g="mic" id="gmic">🎙️ افتح المايك</button></div></div>`;
  box.onclick = click; box.onkeydown = e => { if (e.key === 'Enter' && e.target.id === 'gi') send(); };
  act({ a: 'state' }); timer = setInterval(async () => { if (busy) return; busy = true; await act({ a: 'state' }); busy = false; }, 1000);
}
function send() { const i = box.querySelector('#gi'), text = i.value.trim(); if (text) { i.value = ''; act({ a: 'chat', text }); } }
function hang() { Object.values(peers).forEach(p => { p.pc.close(); p.au.remove(); }); peers = {}; if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; }
async function click(e) {
  const b = e.target.closest('[data-g]'); if (!b) return; const k = b.dataset.g, v = +b.dataset.v;
  Object.values(peers).forEach(p => p.au.play().catch(() => {}));
  if (k === 'x') { clearInterval(timer); hang(); api({ a: 'leave' }); box.remove(); box = null; }
  else if (k === 'new') act({ a: 'create', abq });
  else if (k === 'buzz') act({ a: 'buzz', i: S.i });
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
    const k = box.querySelector('#gk'), typed = k ? k.value : '', h = JSON.stringify(x.rooms);
    if (h !== last) { last = h; gm.innerHTML = `<button class="g" data-g="new">➕ اعمل غرفة</button><div class="row"><input id="gk" placeholder="كود الغرفة أو الفريق"><button data-g="join" style="flex:0 0 auto">دخول</button></div>${(x.rooms || []).map(r => `<button data-g="join" data-v="${r.code}">🚪 غرفة ${esc(r.host)} (${r.n}) — انضم</button>`).join('')}`; if (typed) box.querySelector('#gk').value = typed; }
    return;
  }
  S = x; gc.hidden = false; voice(x);
  const team = t => `<div class="tm"><b>${names[t]}${x.me.t === t ? ' (فريقك)' : ''}</b><div class="hr" ${x.abq ? 'hidden' : ''}>${'❤️'.repeat(Math.max(0, x.lives[t]))}${'🖤'.repeat(3 - Math.max(0, x.lives[t]))}</div><div class="pz">${x.score[t].toLocaleString('en')}</div>${x.players.filter(p => p.t === t).map(p => `<span class="pl"><i>${esc([...p.n][0] || '؟')}</i>${esc(p.n)} ${p.mic ? '🎙️' : ''}${x.phase === 'q' && p.done ? '✅' : ''}</span>`).join('')}</div>`;
  let h = `<div class="row">${x.phase !== 'lobby' && x.solo ? team(x.me.t) : team(0) + team(1)}</div>`;
  if (x.phase === 'lobby') h += `<p>كود الغرفة: <span class="pz">${x.code}</span></p><div class="row"><div class="tm">كود الأزرق<div class="pz">${x.codes[0]}</div></div><div class="tm">كود الذهبي<div class="pz">${x.codes[1]}</div></div></div><button data-g="team" data-v="0">انضم للأزرق</button><button data-g="team" data-v="1">انضم للذهبي</button><p>${x.host ? `<button class="g" data-g="go" >▶ ابدأ المسابقة</button><br><small>تقدر تبدأ بأي عدد</small>` : 'مستنيين صاحب الغرفة يبدأ...'}</p>`;
  else if (x.phase === 'over') { const [a, b] = x.lives[0] > 0 === x.lives[1] > 0 ? x.score : x.lives.map(l => l > 0 ? 1 : 0); h += `<div class="q">🏆 ${x.solo ? 'انتهت الجولة! نقاطك ' + x.score[x.me.t].toLocaleString('en') : a === b ? 'تعادل!' : 'الفائز: ' + names[a > b ? 0 : 1]}</div>${x.host ? '<button class="g" data-g="go">🔁 العب تاني</button>' : ''}`; }
  else {
    const sp = x.i >= 5 && x.i < 10, mine = !sp || x.buzz === x.me.t;
    h += `<p class="pz">${x.i < 5 ? '🌍 جولة المعلومات العامة · +10' : sp ? '⚡ جولة السرعة · +20 / −10' : '🔥 التحدي الأخير · +30'}</p><p>سؤال ${x.i + 1} من 15</p>${x.phase === 'q' ? '<div class="clk"></div>' : ''}<div class="q">${esc(x.q.q)}</div>${sp && x.phase === 'q' ? (x.buzz == null ? '<button class="g" data-g="buzz" style="width:70%;font-size:1.4rem">🔔 اضغط الجرس</button>' : `<p>${names[x.buzz]} ضغط الجرس</p>`) : ''}${x.q.o.map((o, j) => { const cl = x.phase === 'reveal' ? (j === x.q.c ? 'ok' : j === x.pick[x.me.t] ? 'no' : '') : j === x.my ? 'sel' : ''; return `<button class="gop ghx ${cl}" data-g="v" data-v="${j}" ${x.phase === 'q' && !mine ? 'disabled' : ''}>${'أبجد'[j]}) ${esc(o)}</button>`; }).join('')}`;
  }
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
    const t = st.open ? '🟢 لعبة العباقرة مفتوحة — اضغط للقفل' : '🔴 لعبة العباقرة مقفولة — اضغط للفتح';
    if (p.textContent !== t) { p.textContent = t; p.style.background = st.open ? '#0d7a47' : '#8f1f36'; }
  } else if (p) p.remove();
  const m = document.querySelector('#main .nh'), old = document.getElementById('chCard');
  if (old && !st.open) return old.remove();
  if (!m || old || !st.open) return;
  const el = document.createElement('button'); el.id = 'chCard'; el.type = 'button';
  el.innerHTML = '🧠 تحدي العباقرة<small>1000+ سؤال · جرس السرعة · فردي أو فريقين<br>✦ من إنشاء يوسف محمد ✦</small>';
  el.onclick = () => { last = lastChat = ''; abq = true; if (!box) open(); };
  const at = m.querySelector('.motto'); if (at) at.after(el); else m.prepend(el);
}
async function status() { if (document.hidden || document.querySelector('.mp.pl')) return; const x = await api({ a: 'status' }); if (x && x.status) { st = x; card(); } }
new MutationObserver(card).observe(document.body, { childList: true, subtree: true }); setInterval(status, 8000); status();
})();
