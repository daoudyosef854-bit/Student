/* منصة الطلاب — البث المباشر v8 (واجهة الطالب + استوديو الأدمن) */
(() => {
'use strict';
const Q = s => document.querySelector(s), esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0'), fmt = s => { s = Math.max(0, Math.round(s)); return (s >= 3600 ? pad(Math.floor(s / 3600)) + ':' : '') + pad(Math.floor(s % 3600 / 60)) + ':' + pad(s % 60) };
let ME = null, S = { state: 'idle' }, off = 0, recs = [], viewers = { n: 0, list: [] }, polling = 0;
const now = () => Date.now() + off;
const toast = t => { let e = Q('#lvtoast'); if (!e) { e = document.createElement('div'); e.id = 'lvtoast'; document.body.appendChild(e) } e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 3800) };

/* ---------- CSS ---------- */
const css = document.createElement('style');
css.textContent = `
#lvtoast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%) translateY(20px);background:#0d1330ee;color:#fff;padding:10px 18px;border-radius:14px;z-index:100000;opacity:0;pointer-events:none;transition:.3s;font-size:.92rem;max-width:90vw;text-align:center;backdrop-filter:blur(8px)}#lvtoast.on{opacity:1;transform:translateX(-50%)}
#lvpill{position:fixed;inset-inline-start:14px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:9000;display:none;align-items:center;gap:9px;border:0;cursor:pointer;color:#fff;padding:11px 18px 11px 16px;border-radius:999px;font:700 .95rem 'Readex Pro',Tahoma,sans-serif;background:linear-gradient(135deg,#ff3860,#c2185b);box-shadow:0 10px 30px #ff386066,0 0 0 0 #ff386088;animation:lvp 2s infinite}
#lvpill.on{display:flex}#lvpill i{width:10px;height:10px;border-radius:50%;background:#fff;animation:lvb 1s infinite}
@keyframes lvp{0%{box-shadow:0 10px 30px #ff386066,0 0 0 0 #ff386099}70%{box-shadow:0 10px 30px #ff386066,0 0 0 16px #ff386000}100%{box-shadow:0 10px 30px #ff386066,0 0 0 0 #ff386000}}@keyframes lvb{50%{opacity:.25}}
.lvov{position:fixed;inset:0;z-index:99000;background:#05081c;color:#fff;display:none;flex-direction:column;font-family:'IBM Plex Sans Arabic',Tahoma,sans-serif}.lvov.on{display:flex}
.lvbar{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:linear-gradient(180deg,#0b1240,#0b124000);position:absolute;top:0;inset-inline:0;z-index:6}
.lvbar b{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:700 1rem 'Readex Pro',Tahoma,sans-serif}
.lvchip{display:inline-flex;align-items:center;gap:6px;background:#ff3860;border-radius:999px;padding:3px 12px;font-size:.78rem;font-weight:700}.lvchip i{width:7px;height:7px;border-radius:50%;background:#fff;animation:lvb 1s infinite}
.lvx{background:#ffffff1f;border:0;color:#fff;width:40px;height:40px;border-radius:50%;font-size:1.15rem;cursor:pointer;backdrop-filter:blur(6px)}.lvx:hover{background:#ffffff38}
.lvst{flex:1;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;background:#000;touch-action:none}
.lvvw{width:100%;height:100%;display:flex;align-items:center;justify-content:center;transform-origin:center;will-change:transform}.lvvw video{width:100%;height:100%;object-fit:contain;background:#000}
.lvct{position:absolute;bottom:calc(14px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);display:flex;gap:8px;background:#0b1240cc;border:1px solid #ffffff22;padding:8px 12px;border-radius:999px;backdrop-filter:blur(10px);z-index:6}
.lvct button{background:#ffffff18;border:0;color:#fff;min-width:44px;height:44px;border-radius:50%;font-size:1.05rem;cursor:pointer}.lvct button:hover{background:#ffffff33}.lvct span{align-self:center;font-size:.8rem;opacity:.8;min-width:38px;text-align:center}
.lvhint{position:absolute;top:78px;inset-inline:0;text-align:center;font-size:.82rem;opacity:.8;z-index:5;pointer-events:none}
.lvw,.lvbrk,.lvend{position:absolute;inset:0;z-index:4;display:none;align-items:center;justify-content:center;padding:70px 16px 24px;overflow:hidden;background:radial-gradient(900px 600px at 20% 10%,#3a2a9a 0,transparent 60%),radial-gradient(800px 600px at 90% 90%,#0e7490 0,transparent 55%),#0b1240}.lvw.on,.lvbrk.on,.lvend.on{display:flex}
.lvsy i{position:absolute;font:700 2.4rem 'Readex Pro',serif;color:#fff;opacity:.08;animation:lvf 14s linear infinite;font-style:normal}.lvsy i:nth-child(1){left:8%;top:78%}.lvsy i:nth-child(2){left:24%;top:90%;animation-delay:-4s}.lvsy i:nth-child(3){left:46%;top:84%;animation-delay:-8s}.lvsy i:nth-child(4){left:66%;top:92%;animation-delay:-2s}.lvsy i:nth-child(5){left:82%;top:80%;animation-delay:-10s}.lvsy i:nth-child(6){left:92%;top:88%;animation-delay:-6s}
@keyframes lvf{to{transform:translateY(-110vh) rotate(260deg)}}
.lvcard{position:relative;max-width:520px;width:100%;text-align:center;background:#ffffff12;border:1px solid #ffffff2a;border-radius:30px;padding:26px 22px 22px;backdrop-filter:blur(14px);box-shadow:0 30px 80px #0008}
.lvbadge{display:inline-flex;align-items:center;gap:8px;background:#ffffff1f;border-radius:999px;padding:5px 16px;font-size:.82rem;margin-bottom:14px}.lvbadge i{width:8px;height:8px;border-radius:50%;background:#ffc933;animation:lvb 1.2s infinite}
.lvava{width:84px;height:84px;margin:0 auto 10px;border-radius:50%;display:grid;place-items:center;font:700 2.2rem 'Readex Pro',Tahoma,sans-serif;background:linear-gradient(135deg,#ffc933,#ff6ad5,#3ddcff);color:#1b1b4d;box-shadow:0 0 0 5px #ffffff22,0 12px 30px #0006}
.lvcard h2{margin:0;font:700 1.25rem 'Readex Pro',Tahoma,sans-serif}.lvcard .role{margin:2px 0 14px;opacity:.75;font-size:.9rem}.lvcard h1{margin:0 0 6px;font:800 1.55rem/1.4 'Readex Pro',Tahoma,sans-serif;background:linear-gradient(90deg,#ffd76a,#ff9bde,#8fe9ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.lvcard .note{margin:0 0 12px;opacity:.82;font-size:.95rem}.lvcard .msg{margin:14px 0 0;background:#ffffff14;border-radius:14px;padding:10px 14px;font-size:.92rem}
.lvring{position:relative;width:148px;height:148px;margin:8px auto 0}.lvring svg{width:100%;height:100%;transform:rotate(-90deg)}.lvring circle{fill:none;stroke-width:9;stroke-linecap:round}.lvring .bg{stroke:#ffffff20}.lvring .fg{stroke:url(#lvg);transition:stroke-dashoffset .3s linear}.lvring b{position:absolute;inset:0;display:grid;place-items:center;font:800 2rem 'Readex Pro',Tahoma,sans-serif;font-variant-numeric:tabular-nums}
.lvcn{position:absolute;inset:0;display:none;align-items:center;justify-content:center;flex-direction:column;gap:10px;background:#000c;z-index:3;text-align:center;padding:20px}.lvcn.on{display:flex}.lvcn button,.lvbtn{background:linear-gradient(135deg,#ffc933,#ff9f1c);color:#2a1a00;border:0;border-radius:14px;padding:11px 22px;font-weight:700;cursor:pointer}
/* ---- studio ---- */
.stx{position:fixed;inset:0;z-index:99500;background:#0a0f2c;color:#eef2ff;display:none;flex-direction:column;font-family:'IBM Plex Sans Arabic',Tahoma,sans-serif;overflow:auto}.stx.on{display:flex}
.sthd{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:linear-gradient(90deg,#1b2a78,#3a2a9a);position:sticky;top:0;z-index:3}.sthd b{flex:1;font:700 1.05rem 'Readex Pro',Tahoma,sans-serif}
.stbd{padding:14px;max-width:1100px;width:100%;margin:0 auto;display:grid;gap:14px}.stbox{background:#121a46;border:1px solid #ffffff1c;border-radius:20px;padding:16px}.stbox h3{margin:0 0 10px;font-size:1rem}
.stf{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}.stf label{display:grid;gap:5px;font-size:.84rem;opacity:.95}.stf input,.stf select,.stf textarea{background:#0a0f2c;border:1px solid #ffffff30;border-radius:12px;padding:10px 12px;color:#fff;width:100%}.stf .w2{grid-column:1/-1}
.stmodes{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.stmodes label{border:2px solid #ffffff26;border-radius:16px;padding:12px 6px;text-align:center;cursor:pointer;font-size:.88rem}.stmodes input{display:none}.stmodes label:has(input:checked){border-color:#ffc933;background:#ffc93322}
.stbtn{border:0;border-radius:14px;padding:11px 18px;font-weight:700;cursor:pointer;color:#fff;background:#ffffff1f}.stbtn.go{background:linear-gradient(135deg,#ff3860,#c2185b)}.stbtn.ok{background:linear-gradient(135deg,#2ecc71,#0f9d58)}.stbtn.y{background:linear-gradient(135deg,#ffc933,#ff9f1c);color:#2a1a00}.stbtn.on{outline:3px solid #ffc933}.stbtn:disabled{opacity:.5}
.stpv{position:relative;background:#000;border-radius:18px;overflow:hidden;aspect-ratio:16/9;width:100%}.stpv canvas{width:100%;height:100%;display:block}.stpv.board canvas{cursor:crosshair;touch-action:none}
.stpv .cnt{position:absolute;top:10px;inset-inline-start:10px;background:#000a;padding:5px 12px;border-radius:999px;font-size:.85rem}
.sttb{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.stcol{width:30px;height:30px;border-radius:50%;border:3px solid #ffffff55;cursor:pointer;padding:0}.stcol.on{border-color:#fff;transform:scale(1.15)}
.stvl{display:flex;flex-wrap:wrap;gap:6px;max-height:150px;overflow:auto}.stvl span{background:#ffffff14;border-radius:999px;padding:3px 12px;font-size:.82rem}
.lvrec{margin:18px 0}.lvrec h2{font:700 1.15rem 'Readex Pro',Tahoma,sans-serif;margin:0 0 10px}.lvrec>div{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}.lvrec a{display:flex;gap:12px;align-items:center;padding:14px;border-radius:18px;text-decoration:none;color:#fff;background:linear-gradient(135deg,#1b2a78,#6a3fd0);box-shadow:0 10px 26px #1b2a7840;transition:.2s}.lvrec a:hover{transform:translateY(-3px)}.lvrec a span{font-size:1.7rem}.lvrec a b{display:block;font-size:.95rem;line-height:1.4}.lvrec a small{opacity:.75}
`;
document.head.appendChild(css);

/* ---------- network helpers ---------- */
async function api(u) { try { const r = await fetch(u, { credentials: 'same-origin', cache: 'no-store' }); if (!r.ok) return null; return await r.json() } catch (e) { return null } }
function wsUrl(host) { return (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws/live' + (host ? '?role=host' : '') }
function setState(s) { if (s.now) off = s.now - Date.now(); S = s; renderAll() }

/* ---------- waiting screen (shared) ---------- */
const waitHTML = () => `<div class="lvsy"><i>π</i><i>∑</i><i>∫</i><i>√</i><i>θ</i><i>∞</i></div><div class="lvcard"><span class="lvbadge"><i></i>بث مباشر بعد لحظات</span><div class="lvava" data-k="ava"></div><h2 data-k="hn"></h2><p class="role" data-k="hr"></p><h1 data-k="tt"></h1><p class="note" data-k="hnote"></p><div class="lvring"><svg viewBox="0 0 120 120"><defs><linearGradient id="lvg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd76a"/><stop offset="1" stop-color="#ff6ad5"/></linearGradient></defs><circle class="bg" cx="60" cy="60" r="54"/><circle class="fg" cx="60" cy="60" r="54" stroke-dasharray="339.3" stroke-dashoffset="0"/></svg><b data-k="cd">00:00</b></div><p class="msg" data-k="msg" style="display:none"></p></div>`;
function fillWait(root) {
  const set = (k, v) => { const e = root.querySelector('[data-k=' + k + ']'); if (e && e.textContent !== v) e.textContent = v };
  set('ava', (S.hostName || 'م').trim().charAt(0)); set('hn', S.hostName || ''); set('hr', S.hostRole || ''); set('tt', S.title || ''); set('hnote', S.hostNote || '');
  const m = root.querySelector('[data-k=msg]'); if (m) { m.style.display = S.msg ? '' : 'none'; if (m.textContent !== S.msg) m.textContent = S.msg || '' }
  const left = Math.max(0, (S.startAt - now()) / 1000), tot = Math.max(1, S.wait || 1);
  set('cd', fmt(Math.ceil(left))); const fg = root.querySelector('.fg'); if (fg) fg.style.strokeDashoffset = String(339.3 * (1 - Math.min(1, left / tot)));
}

/* ---------- student overlay ---------- */
let ov = null, ws = null, ms = null, sb = null, q = [], pv = null, z = 1, px = 0, py = 0, started = false, closedByUser = false, wsRetry = 0;
function buildOv() {
  if (ov) return; ov = document.createElement('div'); ov.className = 'lvov'; ov.id = 'lvov';
  ov.innerHTML = `<div class="lvbar"><button class="lvx" data-x="close" aria-label="إغلاق">✕</button><b id="lvt"></b><span class="lvchip" id="lvch"><i></i>مباشر</span></div>
<div class="lvst" id="lvst"><div class="lvvw" id="lvvw"><video id="lvv" playsinline autoplay></video></div>
<div class="lvw" id="lvw">${waitHTML()}</div>
<div class="lvbrk" id="lvbrk"><div class="lvsy"><i>π</i><i>∑</i><i>∫</i></div><div class="lvcard"><span class="lvbadge"><i></i>فاصل قصير</span><h1>هنكمّل بعد لحظات ☕</h1><p class="note">المحاضر عمل وقفة قصيرة، خليك معانا.</p></div></div>
<div class="lvend" id="lvend"><div class="lvcard"><span class="lvbadge">انتهى البث</span><h1>شكرًا لحضورك 🌟</h1><p class="note">التسجيل بيتحفظ تلقائي وبينزل أسفل الصفحة الرئيسية خلال دقايق، لأي حد فاتته الحصة.</p><button class="lvbtn" data-x="close">رجوع للمنصة</button></div></div>
<div class="lvcn" id="lvcn"><div id="lvcm">جاري الاتصال بالبث…</div><button id="lvtap" style="display:none">▶ اضغط للتشغيل</button></div>
<div class="lvhint" id="lvhint">اسحب بإصبعين أو استخدم 🔍 لتكبير السبورة</div>
<div class="lvct" id="lvct"><button data-x="zo" aria-label="تصغير">➖</button><span id="lvz">100%</span><button data-x="zi" aria-label="تكبير">➕</button><button data-x="rz" aria-label="الحجم الأصلي">⟲</button><button data-x="fs" aria-label="ملء الشاشة">⛶</button><button data-x="mu" aria-label="الصوت">🔊</button></div></div>`;
  document.body.appendChild(ov); pv = Q('#lvv');
  ov.addEventListener('click', e => { const b = e.target.closest('[data-x]'); if (!b) return; ({ close: closeOv, zi: () => zoom(z * 1.3), zo: () => zoom(z / 1.3), rz: () => { z = 1; px = py = 0; applyZ() }, fs: fullscreen, mu: () => { pv.muted = !pv.muted; b.textContent = pv.muted ? '🔇' : '🔊' } })[b.dataset.x]() });
  Q('#lvtap').onclick = () => { pv.play().then(() => Q('#lvcn').classList.remove('on')).catch(() => { }) };
  const st = Q('#lvst'), pts = new Map(); let d0 = 0, z0 = 1, lx = 0, ly = 0, lt = 0;
  st.addEventListener('pointerdown', e => { if (e.target.closest('.lvct,.lvbar,button')) return; st.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) { const [a, b] = [...pts.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); z0 = z } lx = e.clientX; ly = e.clientY; if (Date.now() - lt < 300) { zoom(z > 1.2 ? 1 : 2.4); } lt = Date.now() });
  st.addEventListener('pointermove', e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) { const [a, b] = [...pts.values()]; zoom(z0 * Math.hypot(a[0] - b[0], a[1] - b[1]) / (d0 || 1)) } else if (z > 1) { px += e.clientX - lx; py += e.clientY - ly; lx = e.clientX; ly = e.clientY; applyZ() } });
  const up = e => pts.delete(e.pointerId); st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
  st.addEventListener('wheel', e => { if (!e.ctrlKey && z === 1 && e.deltaY > 0) return; e.preventDefault(); zoom(z * (e.deltaY < 0 ? 1.12 : .9)) }, { passive: false });
  setInterval(() => { if (!ov.classList.contains('on')) return; if (S.state === 'waiting') fillWait(Q('#lvw')); if (S.state === 'live') { const e = Q('#lvch'); if (e && S.started) e.lastChild.textContent = 'مباشر ' + fmt((now() - S.started) / 1000) } }, 250);
}
function zoom(v) { z = Math.max(1, Math.min(5, v)); if (z === 1) px = py = 0; applyZ() }
function applyZ() { const r = Q('#lvst').getBoundingClientRect(), mx = r.width * (z - 1) / 2, my = r.height * (z - 1) / 2; px = Math.max(-mx, Math.min(mx, px)); py = Math.max(-my, Math.min(my, py)); Q('#lvvw').style.transform = `translate(${px}px,${py}px) scale(${z})`; Q('#lvz').textContent = Math.round(z * 100) + '%' }
function fullscreen() { const e = Q('#lvst'); if (document.fullscreenElement) document.exitFullscreen(); else if (e.requestFullscreen) e.requestFullscreen().catch(() => { }); else if (pv.webkitEnterFullscreen) pv.webkitEnterFullscreen() }
function openOv() { buildOv(); closedByUser = false; ov.classList.add('on'); document.body.style.overflow = 'hidden'; connect(); renderAll(); if (pv && pv.paused && started) pv.play().catch(() => { }) }
function closeOv() { closedByUser = true; if (ov) ov.classList.remove('on'); document.body.style.overflow = ''; if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); disconnect() }
function disconnect() { try { if (ws) { ws.onclose = null; ws.close() } } catch (e) { } ws = null; closeMse() }
function closeMse() { try { if (pv) { pv.removeAttribute('src'); pv.load() } } catch (e) { } ms = sb = null; q = []; started = false }
function connect() {
  if (ws || !(window.WebSocket)) return; ws = new WebSocket(wsUrl(false)); ws.binaryType = 'arraybuffer';
  ws.onopen = () => { wsRetry = 0 };
  ws.onmessage = e => { if (typeof e.data === 'string') { let m; try { m = JSON.parse(e.data) } catch (x) { return } if (m.t === 'state') setState(m.s) } else { const u = new Uint8Array(e.data); if (u[0] === 1) feed(e.data.slice(1)) } };
  ws.onclose = () => { ws = null; if (!closedByUser && ov && ov.classList.contains('on') && S.state !== 'idle' && S.state !== 'ended') setTimeout(() => { if (!ws && !closedByUser) connect() }, Math.min(5000, 800 * ++wsRetry)) };
}
function mseOpen() {
  closeMse(); const MS = window.ManagedMediaSource || window.MediaSource; if (!MS) return noMse();
  const type = ['video/webm;codecs="vp8,opus"', 'video/webm;codecs="vp9,opus"', 'video/webm'].find(t => MS.isTypeSupported(t)); if (!type) return noMse();
  ms = new MS(); if (window.ManagedMediaSource) pv.disableRemotePlayback = true; pv.src = URL.createObjectURL(ms);
  ms.addEventListener('sourceopen', () => { if (sb) return; try { sb = ms.addSourceBuffer(type); sb.mode = 'sequence'; sb.addEventListener('updateend', () => { trim(); pump() }); pump() } catch (e) { noMse() } });
}
function noMse() { const c = Q('#lvcn'); c.classList.add('on'); Q('#lvcm').textContent = 'متصفحك مش بيدعم المشاهدة المباشرة. افتح المنصة من Chrome (أندرويد/كمبيوتر) أو حدّث متصفحك، أو شاهد التسجيل بعد انتهاء البث.'; Q('#lvtap').style.display = 'none' }
function feed(buf) { if (S.state !== 'live' && S.state !== 'paused') return; if (!ms) mseOpen(); q.push(buf); if (q.length > 14) q.splice(0, q.length - 6); pump() }
function pump() {
  if (!sb || sb.updating || !q.length || !ms || ms.readyState !== 'open') return;
  try { sb.appendBuffer(q.shift()) } catch (e) { if (e.name === 'QuotaExceededError') { try { sb.remove(0, Math.max(0, pv.currentTime - 2)) } catch (x) { } } return }
  if (!started) { started = true; pv.play().then(() => Q('#lvcn').classList.remove('on')).catch(() => { Q('#lvcn').classList.add('on'); Q('#lvcm').textContent = 'البث شغّال'; Q('#lvtap').style.display = '' }) }
}
function trim() {
  try { if (!pv.buffered.length) return; const end = pv.buffered.end(pv.buffered.length - 1), a = pv.buffered.start(0); Q('#lvcn').classList.remove('on');
    if (end - pv.currentTime > 5 && !pv.seeking) pv.currentTime = end - 1.2; else if (pv.paused && started && S.state === 'live' && !pv.ended && !document.hidden) { }
    if (pv.currentTime - a > 25 && !sb.updating) sb.remove(a, pv.currentTime - 10) } catch (e) { }
}
function renderOv() {
  if (!ov) return; const live = S.state === 'live', wt = S.state === 'waiting', pa = S.state === 'paused', en = S.state === 'ended';
  Q('#lvt').textContent = S.title || 'بث مباشر'; Q('#lvw').classList.toggle('on', wt); Q('#lvbrk').classList.toggle('on', pa); Q('#lvend').classList.toggle('on', en || S.state === 'idle');
  Q('#lvct').style.display = (live || pa) ? 'flex' : 'none'; Q('#lvhint').style.display = live ? '' : 'none'; Q('#lvch').style.display = (live || pa) ? '' : 'none';
  if (wt) fillWait(Q('#lvw')); if (live && !started && !ms) { Q('#lvcn').classList.add('on'); Q('#lvcm').textContent = 'جاري الاتصال بالبث…'; Q('#lvtap').style.display = 'none' } if (wt || en) { if (ms) closeMse() } if (live || pa) { setTimeout(() => { if (live && !started) { Q('#lvhint').style.display = '' } }, 0) }
}

/* ---------- pill + polling ---------- */
function pill() {
  let b = Q('#lvpill'); if (!b) { b = document.createElement('button'); b.id = 'lvpill'; b.innerHTML = '<i></i><span></span>'; b.onclick = () => (ME && ME.admin ? openStudio() : openOv()); document.body.appendChild(b) }
  const on = S.state === 'waiting' || S.state === 'live' || S.state === 'paused';
  b.classList.toggle('on', on && !(ME && ME.admin && stx && stx.classList.contains('on')) && !(ov && ov.classList.contains('on')));
  b.lastChild.textContent = ME && ME.admin ? 'استوديو البث' : S.state === 'waiting' ? 'البث هيبدأ — ادخل' : 'بث مباشر الآن — ادخل';
}
async function poll() {
  const j = await api('/api/live/now'); if (!j) return; const prev = S.state; if (j.s.now) off = j.s.now - Date.now(); S = (ws || (hws && hws.readyState === 1)) ? S : j.s; viewers.n = j.n || viewers.n;
  if (!ME || !ME.admin) { if ((prev === 'idle' || prev === 'ended') && (S.state === 'waiting' || S.state === 'live')) { toast('🔴 بدأ بث مباشر: ' + (S.title || '') + (S.msg ? ' — ' + S.msg : '')); if (!document.hidden) { } } }
  renderAll();
}
function renderAll() { pill(); renderOv(); renderStudio(); admBox() }

/* ---------- recordings below home ---------- */
async function loadRecs() { const j = await api('/api/live/recs'); if (j) { recs = j.list || []; injectRecs() } }
function injectRecs() {
  const nh = Q('#main .nh'); if (!nh || nh.querySelector('.lvrec') || !recs.length) return;
  const sec = document.createElement('section'); sec.className = 'lvrec';
  sec.innerHTML = '<h2>🎞️ تسجيلات البث المباشر</h2><div>' + recs.map(r => `<a href="#/s/${esc(r.sid)}"><span>▶️</span><div><b>${esc(r.title)}</b><small>${r.ts ? new Date(r.ts).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' }) : ''} · لمن فاتته الحصة</small></div></a>`).join('') + '</div>';
  nh.appendChild(sec);
}

/* ---------- admin: box in dashboard ---------- */
function admBox() {
  if (!ME || !ME.admin) return;
  for (const h of document.querySelectorAll('#main .box h3')) {
    if (h.textContent.trim() === 'الحصة المباشرة' && !h.dataset.v8) {
      const bx = h.closest('.box'); bx.dataset.v8 = 1; h.dataset.v8 = 1;
      bx.innerHTML = '<h3>🔴 مركز البث المباشر</h3><p class="empty" style="padding:0 0 10px">بث بالكاميرا أو صوت فقط، سبورة بالقلم، مشاركة شاشة، شاشة انتظار احترافية، إشعار للكل، وتسجيل تلقائي ينزل للطلاب.</p><div class="row"><span class="tag" id="lvst2">…</span><button class="btn bad" id="lvopen">🎬 فتح استوديو البث</button></div>';
      bx.querySelector('#lvopen').onclick = openStudio;
    }
  }
  const t = Q('#lvst2'); if (t) t.textContent = { idle: 'مفيش بث شغّال', waiting: 'شاشة الانتظار شغّالة', live: '🔴 بث مباشر — ' + viewers.n + ' حاضر', paused: 'فاصل', ended: 'انتهى' }[S.state] || '';
}

/* ---------- admin studio ---------- */
let stx = null, hws = null, W = 960, H = 540, cv, g, bl, bg, camV, scrV, ac, dest, micG, analyser, stream, mime, recA, segR, segT, mic, cam, scr, timer, wake;
const board = { on: false, color: '#ffffff', size: 4, erase: false, strokes: [], cur: null, light: false };
const mix = { mode: 'camera', micOn: true, camOn: true, facing: 'user' };
let running = false, subjects = [];
const setup0 = () => { try { return JSON.parse(localStorage.getItem('lvsetup') || '{}') } catch (e) { return {} } };
async function openStudio() {
  if (!stx) buildStudio();
  stx.classList.add('on'); document.body.style.overflow = 'hidden';
  const j = await api('/api/live/subjects'); if (j) { subjects = j.list; const sel = Q('#sf_sid'); if (sel) { const v = sel.value || setup0().sid; sel.innerHTML = subjects.map(s => `<option value="${esc(s.id)}">${esc(s.name)}</option>`).join(''); if (v) sel.value = v } }
  connectHost(); renderStudio(); pill();
}
function buildStudio() {
  const o = setup0(); stx = document.createElement('div'); stx.className = 'stx';
  stx.innerHTML = `<div class="sthd"><button class="lvx" data-s="min" aria-label="تصغير">⌄</button><b>🎬 استوديو البث المباشر</b><span class="lvchip" id="stchip" style="display:none"><i></i><span>مباشر</span></span></div>
<div class="stbd">
<div class="stbox" id="stsetup"><h3>إعداد البث</h3><div class="stf">
<label class="w2">عنوان البث<input id="sf_t" placeholder="مثال: مراجعة التفاضل — الفرقة الأولى" value="${esc(o.title || '')}"></label>
<label>المادة (يتسجّل فيها التسجيل)<select id="sf_sid"></select></label>
<label>ثواني شاشة الانتظار<input id="sf_w" type="number" min="0" max="600" value="${esc(o.wait == null ? 20 : o.wait)}"></label>
<label>اسمي على شاشة الانتظار<input id="sf_hn" value="${esc(o.hn || '')}" placeholder="الاسم"></label>
<label>صفتي<input id="sf_hr" value="${esc(o.hr || 'منسق الشعبة')}"></label>
<label class="w2">جملة ترحيب تحت اسمي (اختياري)<input id="sf_hnote" value="${esc(o.hnote || '')}" placeholder="مثال: ركّزوا معايا وجهّزوا ورقة وقلم ✍️"></label>
<label class="w2">رسالة الإشعار اللي هتوصل للكل<textarea id="sf_msg" rows="2" placeholder="مثال: بدأنا مراجعة الباب الأول — ادخلوا دلوقتي!">${esc(o.msg || '')}</textarea></label>
<label class="w2" style="grid-auto-flow:column;justify-content:start;align-items:center;gap:10px"><input type="checkbox" id="sf_n" ${o.notify === false ? '' : 'checked'} style="width:auto"> أرسل إشعار للطلاب أول ما أبدأ</label></div>
<div class="stmodes" style="margin:14px 0"><label><input type="radio" name="sf_m" value="camera" ${o.mode === 'audio' || o.mode === 'screen' ? '' : 'checked'}>📹<br>كاميرا + صوت</label><label><input type="radio" name="sf_m" value="audio" ${o.mode === 'audio' ? 'checked' : ''}>🎙️<br>صوت فقط</label><label><input type="radio" name="sf_m" value="screen" ${o.mode === 'screen' ? 'checked' : ''}>🖥️<br>مشاركة الشاشة</label></div>
<small style="opacity:.75;display:block;margin-bottom:12px">مشاركة الشاشة شغّالة من الكمبيوتر فقط — متصفحات الموبايل (أندرويد/آيفون) ما بتدعمهاش، ومن الموبايل استخدم الكاميرا + السبورة.</small>
<button class="stbtn go" id="sf_go">🔴 ابدأ البث</button></div>
<div id="stlive" style="display:none;gap:14px;display:none">
<div class="stbox"><div class="stpv" id="stpv"><div class="cnt" id="stcnt"></div></div>
<div class="sttb" style="margin-top:12px"><button class="stbtn" data-s="mic">🎤 المايك</button><button class="stbtn" data-s="cam">📹 الكاميرا</button><button class="stbtn" data-s="flip">🔄 قلب</button><button class="stbtn" data-s="scr">🖥️ مشاركة شاشة</button><button class="stbtn" data-s="board">🧑‍🏫 السبورة</button></div>
<div class="sttb" id="stbt" style="margin-top:10px;display:none"><button class="stbtn" data-s="pen">✏️ قلم</button><button class="stbtn" data-s="era">🧽 ممحاة</button>${['#ffffff', '#ffd166', '#ff6b6b', '#4cc9f0', '#2ecc71'].map(c => `<button class="stcol" data-c="${c}" style="background:${c}"></button>`).join('')}<input type="range" id="stsz" min="2" max="18" value="4" style="width:90px"><button class="stbtn" data-s="undo">↩️ تراجع</button><button class="stbtn" data-s="clr">🗑️ مسح الكل</button><button class="stbtn" data-s="bgt">☀️/🌙 لون السبورة</button></div></div>
<div class="stbox"><h3>التحكم في البث</h3><div class="sttb"><button class="stbtn y" data-s="skip" id="st_skip">⏭ ابدأ فورًا</button><button class="stbtn" data-s="ext" id="st_ext">➕ 30 ث انتظار</button><button class="stbtn" data-s="pause" id="st_pause">⏸ فاصل</button><button class="stbtn" data-s="ntf">🔔 إشعار تاني</button><button class="stbtn go" data-s="end">⏹ إنهاء وحفظ التسجيل</button></div></div>
<div class="stbox"><h3>👥 الحاضرين معايا: <b id="stvn">0</b></h3><div class="stvl" id="stvl"></div></div></div></div>`;
  document.body.appendChild(stx);
  stx.addEventListener('click', e => { const c = e.target.closest('.stcol'); if (c) { board.color = c.dataset.c; board.erase = false; renderTools(); return } const b = e.target.closest('[data-s]'); if (!b) return; act(b.dataset.s) });
  stx.querySelector('#sf_go').onclick = startBroadcast;
  stx.querySelector('#stsz').oninput = e => board.size = +e.target.value;
}
function hsend(o) { if (hws && hws.readyState === 1) hws.send(JSON.stringify(o)) }
function connectHost() {
  if (hws || !window.WebSocket) return; hws = new WebSocket(wsUrl(true)); hws.binaryType = 'arraybuffer';
  hws.onmessage = e => { if (typeof e.data !== 'string') return; let m; try { m = JSON.parse(e.data) } catch (x) { return } if (m.t === 'state') { const was = S.state; setState(m.s); if (S.state === 'live' && running && !recA) startRecorders(); if (was !== 'ended' && (S.state === 'ended' || S.state === 'idle') && running) stopAll() } else if (m.t === 'viewers') { viewers = m; admBox(); renderStudio() } };
  hws.onclose = () => { hws = null; if (stx && stx.classList.contains('on') || running) setTimeout(connectHost, 1500) };
}
function pickMime() { return ['video/webm;codecs=vp8,opus', 'video/webm;codecs=vp9,opus', 'video/webm'].find(t => window.MediaRecorder && MediaRecorder.isTypeSupported(t)) || '' }
async function startBroadcast() {
  if (running) return; if (!window.MediaRecorder || !(mime = pickMime())) return toast('المتصفح ده مش بيدعم التسجيل المباشر — استخدم Chrome على أندرويد أو الكمبيوتر');
  const t = Q('#sf_t').value.trim(); if (!t) return toast('اكتب عنوان البث');
  const mode = (stx.querySelector('[name=sf_m]:checked') || {}).value || 'camera';
  const o = { title: t, sid: Q('#sf_sid').value, wait: +Q('#sf_w').value || 0, hn: Q('#sf_hn').value.trim(), hr: Q('#sf_hr').value.trim(), hnote: Q('#sf_hnote').value.trim(), msg: Q('#sf_msg').value.trim(), notify: Q('#sf_n').checked, mode };
  try { localStorage.setItem('lvsetup', JSON.stringify(o)) } catch (e) { }
  const btn = Q('#sf_go'); btn.disabled = true;
  try {
    mix.mode = mode; mix.micOn = true; mix.camOn = mode === 'camera';
    mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    if (mode === 'camera') { try { cam = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: mix.facing } }) } catch (e) { toast('الكاميرا مش متاحة — هيشتغل صوت فقط'); mix.mode = 'audio'; mix.camOn = false } }
    if (mode === 'screen') { if (!navigator.mediaDevices.getDisplayMedia) { toast('مشاركة الشاشة مش مدعومة في المتصفح ده — هيشتغل صوت فقط'); mix.mode = 'audio' } else { try { scr = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true }); scr.getVideoTracks()[0].onended = () => { stopScr() } } catch (e) { toast('اتلغت مشاركة الشاشة — هيشتغل صوت فقط'); mix.mode = 'audio' } } }
  } catch (e) { btn.disabled = false; return toast('لازم تسمح بالمايك علشان تبدأ البث') }
  initMixer(); running = true; connectHost();
  const go = () => { if (hws && hws.readyState === 1) hsend({ t: 'start', title: o.title, sid: o.sid, mode: mix.mode, wait: o.wait, hostName: o.hn || (ME && ME.name) || '', hostRole: o.hr, hostNote: o.hnote, msg: o.msg, notify: o.notify }); else setTimeout(go, 300) }; go();
  try { wake = await navigator.wakeLock.request('screen') } catch (e) { }
  btn.disabled = false; renderStudio();
}
function initMixer() {
  cv = document.createElement('canvas'); cv.width = W; cv.height = H; g = cv.getContext('2d');
  bl = document.createElement('canvas'); bl.width = W; bl.height = H; bg = bl.getContext('2d');
  camV = document.createElement('video'); camV.muted = true; camV.playsInline = true; scrV = document.createElement('video'); scrV.muted = true; scrV.playsInline = true;
  if (cam) { camV.srcObject = cam; camV.play().catch(() => { }) } if (scr) { scrV.srcObject = scr; scrV.play().catch(() => { }) }
  ac = new (window.AudioContext || window.webkitAudioContext)(); dest = ac.createMediaStreamDestination(); micG = ac.createGain(); const ms0 = ac.createMediaStreamSource(mic); analyser = ac.createAnalyser(); analyser.fftSize = 64; ms0.connect(micG); micG.connect(dest); micG.connect(analyser);
  if (scr && scr.getAudioTracks().length) { ac.createMediaStreamSource(new MediaStream(scr.getAudioTracks())).connect(dest) }
  stream = new MediaStream([...cv.captureStream(24).getVideoTracks(), ...dest.stream.getAudioTracks()]);
  const pv2 = Q('#stpv'); pv2.insertBefore(cv, pv2.firstChild); cv.style.cssText = 'width:100%;height:100%;display:block';
  cv.addEventListener('pointerdown', pdown); cv.addEventListener('pointermove', pmove); cv.addEventListener('pointerup', pup); cv.addEventListener('pointercancel', pup);
  timer = setInterval(draw, 1000 / 24); draw(); renderTools();
}
function cover(v, x, y, w, h) { const vw = v.videoWidth, vh = v.videoHeight; if (!vw) return; const r = Math.max(w / vw, h / vh), dw = vw * r, dh = vh * r; g.drawImage(v, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh) }
function contain(v, x, y, w, h) { const vw = v.videoWidth, vh = v.videoHeight; if (!vw) return; const r = Math.min(w / vw, h / vh), dw = vw * r, dh = vh * r; g.drawImage(v, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh) }
function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath() }
function draw() {
  if (!g) return; const hasCam = mix.camOn && cam && camV.videoWidth, hasScr = scr && scrV.videoWidth, t = performance.now() / 1000;
  g.fillStyle = '#0b1240'; g.fillRect(0, 0, W, H);
  if (board.on) { g.fillStyle = board.light ? '#f8fafc' : '#12202f'; g.fillRect(0, 0, W, H); g.drawImage(bl, 0, 0) }
  else if (hasScr) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); contain(scrV, 0, 0, W, H) }
  else if (hasCam) cover(camV, 0, 0, W, H);
  else { const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#2a1a9a'); gr.addColorStop(1, '#0e7490'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '700 54px Tahoma,sans-serif'; g.fillText(S.hostName || (ME && ME.name) || 'بث صوتي', W / 2, H / 2 - 10); g.font = '28px Tahoma,sans-serif'; g.globalAlpha = .8; g.fillText(S.title || '', W / 2, H / 2 + 40); g.globalAlpha = 1;
    if (analyser) { const d = new Uint8Array(analyser.frequencyBinCount); analyser.getByteFrequencyData(d); for (let i = 0; i < 24; i++) { const v = d[i] / 255 * 90 + 6; g.fillStyle = '#ffffffcc'; rr(W / 2 - 24 * 11 + i * 22, H - 120 - v / 2, 12, v, 6); g.fill() } } }
  if ((board.on || hasScr) && hasCam) { g.save(); rr(18, H - 148, 216, 130, 18); g.clip(); cover(camV, 18, H - 148, 216, 130); g.restore(); g.strokeStyle = '#fff'; g.lineWidth = 3; rr(18, H - 148, 216, 130, 18); g.stroke() }
  const c = Q('#stcnt'); if (c) c.textContent = S.state === 'waiting' ? '⏳ البث يبدأ بعد ' + fmt(Math.ceil((S.startAt - now()) / 1000)) : S.state === 'live' ? '🔴 مباشر ' + fmt((now() - S.started) / 1000) : S.state === 'paused' ? '⏸ فاصل' : ''
}
const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H] };
function pdown(e) { if (!board.on) return; e.preventDefault(); cv.setPointerCapture(e.pointerId); board.cur = { c: board.color, w: board.erase ? board.size * 4 : board.size, e: board.erase, p: [pt(e)] }; board.strokes.push(board.cur); paint(board.cur) }
function pmove(e) { if (!board.cur) return; board.cur.p.push(pt(e)); paint(board.cur, true) }
function pup() { board.cur = null }
function paint(s, last) { const p = s.p; bg.save(); bg.globalCompositeOperation = s.e ? 'destination-out' : 'source-over'; bg.strokeStyle = s.c; bg.fillStyle = s.c; bg.lineWidth = s.w; bg.lineCap = bg.lineJoin = 'round'; bg.beginPath(); if (p.length === 1) { bg.arc(p[0][0], p[0][1], s.w / 2, 0, 7); bg.fill() } else { const n = last ? Math.max(0, p.length - 3) : 0; bg.moveTo(p[n][0], p[n][1]); for (let i = n + 1; i < p.length; i++)bg.lineTo(p[i][0], p[i][1]); bg.stroke() } bg.restore() }
function repaint() { bg.clearRect(0, 0, W, H); board.strokes.forEach(s => paint(s)) }
function renderTools() { const t = Q('#stbt'); if (!t) return; t.style.display = board.on ? 'flex' : 'none'; const pv2 = Q('#stpv'); if (pv2) pv2.classList.toggle('board', board.on); stx.querySelectorAll('[data-s=pen]').forEach(b => b.classList.toggle('on', !board.erase)); stx.querySelectorAll('[data-s=era]').forEach(b => b.classList.toggle('on', board.erase)); stx.querySelectorAll('.stcol').forEach(b => b.classList.toggle('on', b.dataset.c === board.color && !board.erase)); stx.querySelectorAll('[data-s=board]').forEach(b => b.classList.toggle('on', board.on)); stx.querySelectorAll('[data-s=mic]').forEach(b => b.textContent = mix.micOn ? '🎤 المايك شغّال' : '🔇 المايك مقفول'); stx.querySelectorAll('[data-s=cam]').forEach(b => b.textContent = mix.camOn ? '📹 الكاميرا شغّالة' : '📷 الكاميرا مقفولة') }
async function stopScr() { if (scr) { scr.getTracks().forEach(t => t.stop()); scr = null; scrV.srcObject = null; toast('اتوقفت مشاركة الشاشة') } }
async function act(a) {
  if (a === 'min') { stx.classList.remove('on'); document.body.style.overflow = ''; pill(); return }
  if (a === 'mic') { mix.micOn = !mix.micOn; micG.gain.value = mix.micOn ? 1 : 0; renderTools() }
  else if (a === 'cam') { if (!mix.camOn) { try { if (!cam || !cam.active) { cam = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: mix.facing } }); camV.srcObject = cam; camV.play().catch(() => { }) } mix.camOn = true } catch (e) { toast('الكاميرا مش متاحة') } } else { mix.camOn = false; if (cam) { cam.getTracks().forEach(t => t.stop()); cam = null; camV.srcObject = null } } renderTools() }
  else if (a === 'flip') { mix.facing = mix.facing === 'user' ? 'environment' : 'user'; if (mix.camOn) { if (cam) cam.getTracks().forEach(t => t.stop()); try { cam = await navigator.mediaDevices.getUserMedia({ video: { facingMode: mix.facing } }); camV.srcObject = cam; camV.play().catch(() => { }) } catch (e) { toast('تعذّر قلب الكاميرا') } } }
  else if (a === 'scr') { if (scr) return stopScr(); if (!navigator.mediaDevices.getDisplayMedia) return toast('مشاركة الشاشة مش مدعومة في متصفحات الموبايل — جرّبها من الكمبيوتر، ومن الموبايل استخدم السبورة والكاميرا'); try { scr = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true }); scrV.srcObject = scr; scrV.play().catch(() => { }); scr.getVideoTracks()[0].onended = stopScr; if (scr.getAudioTracks().length) ac.createMediaStreamSource(new MediaStream(scr.getAudioTracks())).connect(dest) } catch (e) { toast('اتلغت المشاركة') } }
  else if (a === 'board') { board.on = !board.on; renderTools() }
  else if (a === 'pen') { board.erase = false; renderTools() } else if (a === 'era') { board.erase = true; renderTools() }
  else if (a === 'undo') { board.strokes.pop(); repaint() } else if (a === 'clr') { board.strokes = []; repaint() } else if (a === 'bgt') { board.light = !board.light; board.color = board.light ? '#111827' : '#ffffff'; renderTools() }
  else if (a === 'skip') hsend({ t: 'skip' }); else if (a === 'ext') hsend({ t: 'extend', sec: 30 });
  else if (a === 'pause') hsend({ t: S.state === 'paused' ? 'resume' : 'pause' });
  else if (a === 'ntf') { const m = prompt('اكتب نص الإشعار اللي هيوصل للطلاب:', S.msg || ''); if (m) { hsend({ t: 'notify', msg: m }); toast('اتبعت الإشعار') } }
  else if (a === 'end') { if (!confirm('تنهي البث وتحفظ التسجيل للطلاب؟')) return; endBroadcast() }
}
function startRecorders() {
  if (recA || !stream) return;
  const send = (type, blob) => { if (hws && hws.readyState === 1) hws.send(new Blob([new Uint8Array([type]), blob])) };
  recA = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 1200000, audioBitsPerSecond: 96000 });
  recA.ondataavailable = e => { if (e.data && e.data.size) send(2, e.data) }; recA.start(3000);
  const seg = () => { if (!running) return; const r = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 650000, audioBitsPerSecond: 64000 }), ch = []; r.ondataavailable = e => { if (e.data && e.data.size) ch.push(e.data) }; r.onstop = () => { if (ch.length) send(1, new Blob(ch)) }; r.start(); segR = r; segT = setTimeout(() => { if (!running) return; const old = r; seg(); try { old.stop() } catch (e) { } }, 2400) };
  seg();
}
function endBroadcast() {
  const fin = () => { hsend({ t: 'end' }); stopAll() };
  if (recA && recA.state !== 'inactive') { recA.onstop = () => setTimeout(fin, 900); try { recA.stop() } catch (e) { fin() } } else fin();
}
function stopAll() {
  running = false; clearTimeout(segT); clearInterval(timer); try { if (segR && segR.state !== 'inactive') segR.stop() } catch (e) { } recA = segR = null;
  [mic, cam, scr].forEach(s => s && s.getTracks().forEach(t => t.stop())); mic = cam = scr = null; try { ac && ac.close() } catch (e) { } try { wake && wake.release() } catch (e) { }
  if (cv && cv.parentNode) cv.parentNode.removeChild(cv); cv = g = null; board.on = false; board.strokes = []; renderStudio();
}
function renderStudio() {
  if (!stx) return; const idle = !running && (S.state === 'idle' || S.state === 'ended');
  Q('#stsetup').style.display = idle ? '' : 'none'; Q('#stlive').style.display = idle ? 'none' : 'grid';
  const chip = Q('#stchip'); chip.style.display = idle ? 'none' : ''; chip.lastChild.textContent = { waiting: 'شاشة الانتظار', live: 'مباشر', paused: 'فاصل' }[S.state] || '';
  if (!idle) { Q('#st_skip').style.display = S.state === 'waiting' ? '' : 'none'; Q('#st_ext').style.display = S.state === 'waiting' ? '' : 'none'; Q('#st_pause').style.display = S.state === 'waiting' ? 'none' : ''; Q('#st_pause').textContent = S.state === 'paused' ? '▶ كمّل البث' : '⏸ فاصل' }
  Q('#stvn').textContent = viewers.n || 0; Q('#stvl').innerHTML = (viewers.list || []).map(n => `<span>${esc(n)}</span>`).join('') || '<small style="opacity:.6">لسه محدش دخل</small>'; renderTools();
}

/* ---------- boot ---------- */
async function boot() {
  ME = await api('/api/live/me'); if (!ME) { setTimeout(boot, 4000); return }
  const j = await api('/api/live/now'); if (j) { off = (j.s.now || Date.now()) - Date.now(); S = j.s; viewers.n = j.n || 0 }
  renderAll(); loadRecs(); setInterval(poll, ME.admin ? 6000 : 7000); setInterval(loadRecs, 90000);
  new MutationObserver(() => { injectRecs(); admBox() }).observe(Q('#main') || document.body, { childList: true, subtree: true });
  if (!Q('#main')) new MutationObserver(() => { injectRecs(); admBox() }).observe(document.body, { childList: true, subtree: true });
}
let tries = 0; const wait = () => { fetch('/api/live/me', { credentials: 'same-origin' }).then(r => { if (r.ok) boot(); else if (++tries < 400) setTimeout(wait, 3000) }).catch(() => setTimeout(wait, 5000)) };
wait();
})();
