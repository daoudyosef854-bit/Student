/* منصة الطلاب — البث المباشر v8 (واجهة الطالب + استوديو الأدمن) */
(() => {
'use strict';
const Q = s => document.querySelector(s), esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const first = n => String(n || '').trim().split(/\s+/)[0] || 'طالب';
const pad = n => String(n).padStart(2, '0'), fmt = s => { s = Math.max(0, Math.round(s)); return (s >= 3600 ? pad(Math.floor(s / 3600)) + ':' : '') + pad(Math.floor(s % 3600 / 60)) + ':' + pad(s % 60) };
let ME = null, S = { state: 'idle' }, off = 0, recs = [], viewers = { n: 0, list: [] }, polling = 0;
let PW = 1440, PH = 1080, HPW = 1440, HPH = 1080;
const now = () => Date.now() + off;
const toast = t => { let e = Q('#lvtoast'); if (!e) { e = document.createElement('div'); e.id = 'lvtoast'; document.body.appendChild(e) } e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 3800) };


/* رسم موحّد للخط والأشكال (نفس الدالة عند المعلم والطالب = نفس الوضوح) */
function strokeTo(c, s) {
  const p = s.p; if (!p || !p.length) return; c.save(); c.globalCompositeOperation = s.e ? 'destination-out' : 'source-over'; c.globalAlpha = s.a || 1; c.strokeStyle = c.fillStyle = s.c; c.lineWidth = s.w; c.lineCap = (s.a || 1) < 1 ? 'butt' : 'round'; c.lineJoin = 'round'; c.beginPath();
  if (s.t) { c.font = '700 ' + s.w + 'px sans-serif'; c.direction = 'ltr'; c.textAlign = 'left'; c.fillText(s.t, p[0][0], p[0][1]) }
  else if (s.sh && p.length > 1) {
    if (s.sh === 'line') { c.moveTo(p[0][0], p[0][1]); c.lineTo(p[1][0], p[1][1]) }
    else if (s.sh === 'rect') c.rect(p[0][0], p[0][1], p[1][0] - p[0][0], p[1][1] - p[0][1]);
    else { c.ellipse((p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2, Math.max(1, Math.abs(p[1][0] - p[0][0]) / 2), Math.max(1, Math.abs(p[1][1] - p[0][1]) / 2), 0, 0, 7) }
    c.stroke()
  } else if (p.length === 1) { c.arc(p[0][0], p[0][1], s.w / 2, 0, 7); c.fill() }
  else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[p.length - 1][0], p[p.length - 1][1]); c.stroke() }
  c.restore()
}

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
.lvring{position:relative;width:148px;height:148px;margin:8px auto 0}.lvring svg{width:100%;height:100%;transform:rotate(-90deg)}.lvring circle{fill:none;stroke-width:9;stroke-linecap:round}.lvring .bg{stroke:#ffffff20}.lvring .lvfg{stroke:url(#lvg);transition:stroke-dashoffset .3s linear}.lvring b{position:absolute;inset:0;display:grid;place-items:center;font:800 2rem 'Readex Pro',Tahoma,sans-serif;font-variant-numeric:tabular-nums}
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

.stx.lvm .stbd{max-width:none}.stx.lvm #stlive{display:grid!important;grid-template-columns:minmax(0,1fr) 240px;gap:14px;align-items:start}
@media(max-width:900px){.stx.lvm #stlive{grid-template-columns:1fr}}

.ststage{position:relative;background:#000;border-radius:20px;overflow:hidden;box-shadow:0 18px 50px #0008}
.ststage:fullscreen{border-radius:0;display:grid;place-items:center}
.ststage:fullscreen .stpv{width:min(100vw,calc(100vh*16/9));height:min(100vh,calc(100vw*9/16));aspect-ratio:16/9;border-radius:0}
.sttools{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;padding:10px;background:#0d1546}
.ststage:fullscreen .sttools{position:absolute;bottom:10px;left:50%;transform:translateX(-50%);max-width:96vw;border-radius:20px;background:#0b1240e6;backdrop-filter:blur(10px);z-index:5}
.sttools .stbtn{padding:8px 12px;font-size:.85rem}.sttools .sep{width:1px;height:26px;background:#ffffff30;margin:0 2px}
.stov{position:absolute;top:10px;inset-inline-end:10px;display:flex;flex-direction:column;gap:4px;align-items:flex-end;pointer-events:none;z-index:4}.stov b{background:#000a;padding:4px 12px;border-radius:999px;font-size:.82rem}.stov span{background:#ffffff22;backdrop-filter:blur(6px);padding:2px 10px;border-radius:999px;font-size:.76rem}
.stside{position:sticky;top:70px}.stside h3{display:flex;justify-content:space-between}.stfn{display:flex;flex-direction:column;gap:6px;max-height:60vh;overflow:auto}.stfn span{background:#ffffff14;border-radius:12px;padding:6px 12px;font-size:.9rem;display:flex;align-items:center;gap:8px}.stfn span:before{content:"";width:8px;height:8px;border-radius:50%;background:#2ecc71;flex:none}
.stcp{width:34px;height:34px;border:0;border-radius:50%;padding:0;background:none;cursor:pointer}
.lvn{position:fixed;inset:0;z-index:100500;background:#050818d9;backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;padding:18px;font-family:'IBM Plex Sans Arabic',Tahoma,sans-serif}.lvn.on{display:flex}
.lvnc{width:100%;max-width:440px;border-radius:28px;padding:26px 22px 20px;text-align:center;color:#fff;background:radial-gradient(300px 200px at 100% 0,#ffffff30,transparent 70%),linear-gradient(150deg,#2a3ad0,#6a3fd0);box-shadow:0 30px 80px #000a,0 0 0 1px #ffffff2a;animation:lvnin .45s cubic-bezier(.2,.9,.3,1.2)}.lvnc.warn{background:radial-gradient(300px 200px at 100% 0,#ffffff30,transparent 70%),linear-gradient(150deg,#e11d48,#9f1239)}.lvnc.live{background:linear-gradient(150deg,#ff3860,#c2185b)}
@keyframes lvnin{from{opacity:0;transform:scale(.85) translateY(30px)}to{opacity:1;transform:none}}
.lvnc i{display:block;font-size:3rem;font-style:normal;margin-bottom:6px;animation:lvbell 1.4s infinite}@keyframes lvbell{0%,60%,100%{transform:rotate(0)}70%{transform:rotate(14deg)}80%{transform:rotate(-12deg)}90%{transform:rotate(8deg)}}
.lvnc h3{margin:0 0 8px;font:800 1.25rem/1.4 'Readex Pro',Tahoma,sans-serif}.lvnc p{margin:0 0 18px;line-height:1.8;opacity:.95;white-space:pre-wrap}.lvnc small{display:block;opacity:.7;margin-top:10px}
.lvnc .a{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.lvnc button{border:0;border-radius:14px;padding:12px 22px;font-weight:700;cursor:pointer;font-size:1rem}.lvnc .ok{background:#fff;color:#1b1b6d}.lvnc .ok:disabled{opacity:.6}.lvnc .go{background:#ffffff2a;color:#fff}
.lvgt .lvnc{background:linear-gradient(150deg,#0e7490,#2a3ad0)}

.lvfeed{position:absolute;inset-inline-start:12px;bottom:90px;z-index:5;display:flex;flex-direction:column;gap:5px;max-width:min(78vw,340px);pointer-events:none}.lvfeed div{background:#000b;padding:6px 12px;border-radius:14px;font-size:.84rem;animation:lvnin .3s both;line-height:1.5}.lvfeed b{color:#ffd166;margin-inline-end:6px}
.lvcmp{position:absolute;inset-inline:0;bottom:0;z-index:7;background:#0b1240f2;backdrop-filter:blur(12px);border-top:1px solid #ffffff2a;padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px));display:none;flex-direction:column;gap:8px;max-height:55%}.lvcmp.on{display:flex}.lvcmp .l{overflow:auto;display:flex;flex-direction:column;gap:5px;min-height:60px}.lvcmp .l div{background:#ffffff14;border-radius:12px;padding:6px 12px;font-size:.88rem}.lvcmp .l b{color:#ffd166;margin-inline-end:6px}
.lvcmp form{display:flex;gap:8px}.lvcmp input{flex:1;background:#050818;border:1px solid #ffffff33;border-radius:14px;padding:11px 14px;color:#fff;min-width:0}.lvcmp button{background:linear-gradient(135deg,#ffc933,#ff9f1c);color:#2a1a00;border:0;border-radius:14px;padding:0 18px;font-weight:700}
.lvct button.on{background:#ffc933;color:#2a1a00}.lvct button.live{background:#2ecc71}
.sthand{display:flex;gap:6px;align-items:center;background:#ffffff14;border-radius:12px;padding:6px 8px;margin-bottom:6px;font-size:.88rem}.sthand span{flex:1}.sthand button{border:0;border-radius:10px;padding:4px 10px;cursor:pointer;font-weight:700}
.stcml{max-height:200px;overflow:auto;display:flex;flex-direction:column;gap:5px;margin-top:8px}.stcml div{background:#ffffff12;border-radius:12px;padding:5px 10px;font-size:.85rem;display:flex;gap:6px;align-items:flex-start}.stcml b{color:#ffd166}.stcml i{margin-inline-start:auto;font-style:normal;cursor:pointer;opacity:.6}
.stcmv{position:absolute;inset-inline-start:10px;bottom:62px;z-index:4;display:flex;flex-direction:column;gap:4px;max-width:60%;pointer-events:none}.stcmv div{background:#000b;border-radius:12px;padding:4px 10px;font-size:.8rem}.stcmv b{color:#ffd166;margin-inline-end:5px}
`;
document.head.appendChild(css);

/* ---------- network helpers ---------- */
async function api(u) { try { const r = await fetch(u, { credentials: 'same-origin', cache: 'no-store' }); if (!r.ok) return null; return await r.json() } catch (e) { return null } }
function wsUrl(host) { return (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws/live' + (host ? '?role=host' : '') }
function setState(s) { if (s.now) off = s.now - Date.now(); S = s; renderAll() }

/* ---------- waiting screen (shared) ---------- */
const waitHTML = () => `<div class="wtbg"><u></u><u></u><u></u><em>π</em><em>∑</em><em>∫</em><em>√</em><em>θ</em><em>∞</em></div>
<div class="wt"><span class="wtlive"><i></i><span data-k="lbl">البث المباشر هيبدأ بعد</span></span>
<div class="wtcd" data-k="cd" role="timer"></div><div class="wtunit"><span>دقيقة</span><span>ثانية</span></div>
<div class="wtbar"><s></s></div>
<h1 data-k="tt"></h1>
<div class="wthost"><div class="wtava" data-k="ava"></div><div><h2 data-k="hn"></h2><p data-k="hr"></p></div><div class="wteq"><i></i><i></i><i></i><i></i><i></i></div></div>
<p class="wtnote" data-k="hnote"></p><p class="wtnote msg" data-k="msg"></p>
<p class="wtn" data-k="n"></p><p class="wttip" data-k="tip"></p></div>`;
const TIPS = ['📒 جهّز كشكولك وقلمك', '🎧 البس السماعة علشان تسمع بوضوح', '🙋 تقدر تطلب المايك وقت المناقشة', '💬 اكتب سؤالك في التعليقات'];
function fillWait(root) {
  const set = (k, v) => { const e = root.querySelector('[data-k=' + k + ']'); if (e && e.textContent !== v) e.textContent = v };
  const left = Math.max(0, Math.ceil((S.startAt - now()) / 1000)), tot = Math.max(1, S.wait || 1);
  set('ava', (S.hostName || 'م').trim().charAt(0)); set('hn', S.hostName || ''); set('hr', S.hostRole || ''); set('tt', S.title || ''); set('hnote', S.hostNote || ''); set('msg', S.msg || '');
  set('lbl', left ? 'البث المباشر هيبدأ بعد' : 'هنبدأ دلوقتي'); set('n', GRID.n > 1 ? '👥 ' + GRID.n + ' طالب مستنيين معاك' : ''); set('tip', TIPS[Math.floor(Date.now() / 4000) % TIPS.length]);
  const cd = root.querySelector('[data-k=cd]'), txt = pad(Math.floor(left / 60)) + ':' + pad(left % 60);
  if (cd.children.length !== txt.length) cd.innerHTML = [...txt].map(c => `<b class="${c === ':' ? 'sep' : ''}"><i></i></b>`).join('');
  [...txt].forEach((c, i) => { const d = cd.children[i].firstChild; if (d.textContent !== c) { d.textContent = c; d.classList.remove('roll'); void d.offsetWidth; d.classList.add('roll') } });
  root.classList.toggle('hot', left <= 10);
  const bar = root.querySelector('.wtbar s'); if (bar) bar.style.width = (100 * (1 - Math.min(1, left / tot))) + '%';
}

/* ---------- student overlay ---------- */
let ov = null, ws = null, ms = null, sb = null, q = [], pv = null, z = 1, px = 0, py = 0, started = false, closedByUser = false, wsRetry = 0;
function buildOv() {
  if (ov) return; ov = document.createElement('div'); ov.className = 'lvov'; ov.id = 'lvov';
  ov.innerHTML = `<div class="lvbar"><button class="lvx" data-x="close" aria-label="إغلاق">✕</button><b id="lvt"></b><span class="lvchip" id="lvch"><i></i>مباشر</span></div>
<div class="lvst" id="lvst"><div class="lvvw" id="lvvw"><video id="lvv" playsinline autoplay></video></div>
<div class="lvw" id="lvw">${waitHTML()}</div>
<div class="lvbrk" id="lvbrk"><div class="lvsy"><i>π</i><i>∑</i><i>∫</i></div><div class="lvcard"><span class="lvbadge"><i></i>فاصل قصير</span><h1>هنكمّل بعد لحظات ☕</h1><p class="note">المحاضر عمل وقفة قصيرة، خليك معانا.</p></div></div>
<div class="lvend" id="lvend"><div class="lvcard"><span class="lvbadge">انتهى البث</span><h1>شكرًا لحضورك 🌟</h1><p class="note">التسجيل بيتحفظ تلقائي وبينزل في خانة البثوث المباشرة خلال دقايق، لأي حد فاتته الحصة.</p><button class="lvbtn" data-x="close">رجوع للمنصة</button></div></div>
<div class="lvcn" id="lvcn"><div id="lvcm">جاري الاتصال بالبث…</div><button id="lvtap" style="display:none">▶ اضغط للتشغيل</button></div>
<div class="lvhint" id="lvhint">اسحب بإصبعين أو استخدم 🔍 لتكبير السبورة</div>
<div class="lvfeed" id="lvfeed"></div><div class="lvcmp" id="lvcmp"><div class="l" id="lvcml"></div><form id="lvcmf"><input id="lvcmi" maxlength="200" placeholder="اكتب تعليقك أو سؤالك…" autocomplete="off"><button>إرسال</button></form></div>
<div class="lvct" id="lvct"><button data-x="cm" id="lvbcm" aria-label="تعليق">💬</button><button data-x="hand" id="lvbhand" aria-label="طلب المايك">🙋</button><button data-x="zo" aria-label="تصغير">➖</button><span id="lvz">100%</span><button data-x="zi" aria-label="تكبير">➕</button><button data-x="rz" aria-label="الحجم الأصلي">⟲</button><button data-x="fs" aria-label="ملء الشاشة">⛶</button><button data-x="mu" aria-label="الصوت">🔊</button></div></div>`;
  const vs = document.createElement('style'); vs.textContent = `
  .lvov{background:#0f1115!important}
  .lvov .lvbar{background:#1a1d24!important}
  .lvov .lvct{z-index:7;background:#1a1d24!important;justify-content:center;flex-wrap:wrap}
  #lvau{display:none}#lvau.on{display:grid;z-index:2;padding:70px 8px 270px}
  .lvov:has(#lvau.on) #lvhint{display:none!important}
  .lvov .lvcmp.on{bottom:62px!important;z-index:6;background:#1f232c!important;border-radius:18px 18px 0 0}
  .lvov .lvcmp.on .l{max-height:24vh;overflow-y:auto}
  .lvov .lvcmp input{min-width:0;border-radius:99px!important;background:#2b303b!important;color:#fff!important;border:0!important}
  .lvov .lvcmp form button{border-radius:99px!important;background:#2d8cff!important;color:#fff!important;border:0}`;
  document.head.appendChild(vs);
  document.body.appendChild(ov); pv = Q('#lvv'); Q('#lvcmf').onsubmit = e => { e.preventDefault(); const i = Q('#lvcmi'), t = i.value.trim(); if (t && ws && ws.readyState === 1) { ws.send(JSON.stringify({ t: 'cm', text: t })); i.value = '' } };
  ov.addEventListener('click', e => { const b = e.target.closest('[data-x]'); if (!b) return; ({ cm: toggleCm, hand: toggleHand, close: closeOv, zi: () => zoom(z * 1.3), zo: () => zoom(z / 1.3), rz: () => { z = 1; px = py = 0; applyZ() }, fs: fullscreen, mu: () => { pv.muted = !pv.muted; b.textContent = pv.muted ? '🔇' : '🔊' } })[b.dataset.x]() });
  Q('#lvtap').onclick = () => { pv.play().then(() => Q('#lvcn').classList.remove('on')).catch(() => { }) };
  Q('#lvst').addEventListener('click', e => { if (ov.classList.contains('bd') && !e.target.closest('button')) ov.classList.toggle('ui') });
  const st = Q('#lvst'), pts = new Map(); let d0 = 0, z0 = 1, lx = 0, ly = 0, lt = 0;
  st.addEventListener('pointerdown', e => { if (e.target.closest('.lvct,.lvbar,button')) return; st.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) { const [a, b] = [...pts.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); z0 = z } lx = e.clientX; ly = e.clientY; if (Date.now() - lt < 300) { zoom(z > 1.2 ? 1 : 2.4); } lt = Date.now() });
  st.addEventListener('pointermove', e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) { const [a, b] = [...pts.values()]; zoom(z0 * Math.hypot(a[0] - b[0], a[1] - b[1]) / (d0 || 1)) } else if (z > 1) { px += e.clientX - lx; py += e.clientY - ly; lx = e.clientX; ly = e.clientY; applyZ() } });
  const up = e => pts.delete(e.pointerId); st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
  st.addEventListener('wheel', e => { if (!e.ctrlKey && z === 1 && e.deltaY > 0) return; e.preventDefault(); zoom(z * (e.deltaY < 0 ? 1.12 : .9)) }, { passive: false });
  setInterval(() => { if (!ov.classList.contains('on')) return; if (S.state === 'waiting') fillWait(Q('#lvw')); if (S.state === 'live') { const e = Q('#lvch'); if (e && S.started) e.lastChild.textContent = 'مباشر ' + fmt((now() - S.started) / 1000) } }, 250);
}
function zoom(v) { z = Math.max(1, Math.min(5, v)); if (z === 1) px = py = 0; applyZ() }
function applyZ() { const r = Q('#lvst').getBoundingClientRect(), mx = r.width * (z - 1) / 2, my = r.height * (z - 1) / 2; px = Math.max(-mx, Math.min(mx, px)); py = Math.max(-my, Math.min(my, py)); Q('#lvvw').style.transform = `translate(${px}px,${py}px) scale(${z})`; Q('#lvz').textContent = Math.round(z * 100) + '%' }
function fullscreen() { const e = Q('#lvst'); if (document.fullscreenElement) document.exitFullscreen(); else if (e.requestFullscreen) e.requestFullscreen().then(() => screen.orientation.lock('landscape')).catch(() => { }); else if (pv.webkitEnterFullscreen) pv.webkitEnterFullscreen() }
function openOv() { buildOv(); closedByUser = false; ov.classList.add('on'); audioOn(); document.body.style.overflow = 'hidden'; connect(); renderAll(); if (pv && pv.paused && started) pv.play().catch(() => { }) }
function closeOv() { closedByUser = true; if (ov) ov.classList.remove('on'); document.body.style.overflow = ''; if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); disconnect() }
function disconnect() { try { if (ws) { ws.onclose = null; ws.close() } } catch (e) { } ws = null; closeMse() }
function closeMse() { try { if (pv) { pv.removeAttribute('src'); pv.load() } } catch (e) { } ms = sb = null; q = []; started = false }
function connect() {
  if (ws || !(window.WebSocket)) return; ws = new WebSocket(wsUrl(false)); ws.binaryType = 'arraybuffer';
  ws.onopen = () => { wsRetry = 0 };
  ws.onmessage = e => { if (typeof e.data === 'string') { let m; try { m = JSON.parse(e.data) } catch (x) { return } if (m.t === 'state') setState(m.s); else if (m.t === 'ink') inkIn(m); else if (m.t === 'grid') { GRID = m; zgrid() } else sMsg(m) } else { const u = new Uint8Array(e.data); if (u[0] === 1) feed(e.data.slice(1)); else if (u[0] === 3) playPcm(e.data.slice(2)); else if (u[0] === 4) camIn(e.data.slice(2)); else if (u[0] === 5) pageIn(e.data.slice(2)) } };
  ws.onclose = () => { ws = null; if (!closedByUser && ov && ov.classList.contains('on') && S.state !== 'idle' && S.state !== 'ended') setTimeout(() => { if (!ws && !closedByUser) connect() }, Math.min(5000, 800 * ++wsRetry)) };
}
function mseOpen() {
  closeMse(); const MS = window.ManagedMediaSource || window.MediaSource; if (!MS) return noMse();
  const type = ['video/webm;codecs="vp8,opus"', 'video/webm;codecs="vp9,opus"', 'video/webm'].find(t => MS.isTypeSupported(t)); if (!type) return noMse();
  ms = new MS(); if (window.ManagedMediaSource) pv.disableRemotePlayback = true; pv.src = URL.createObjectURL(ms);
  ms.addEventListener('sourceopen', () => { if (sb) return; try { sb = ms.addSourceBuffer(type); sb.mode = 'sequence'; sb.addEventListener('updateend', () => { trim(); pump() }); pump() } catch (e) { noMse() } });
}
function noMse() { const c = Q('#lvcn'); c.classList.add('on'); Q('#lvcm').textContent = 'متصفحك مش بيدعم المشاهدة المباشرة. افتح المنصة من Chrome (أندرويد/كمبيوتر) أو حدّث متصفحك، أو شاهد التسجيل بعد انتهاء البث.'; Q('#lvtap').style.display = 'none' }
function feed(buf) { if (S.fast) return; if (S.state !== 'live' && S.state !== 'paused') return; if (!ms) mseOpen(); q.push(buf); if (q.length > 14) q.splice(0, q.length - 6); pump() }
function pump() {
  if (!sb || sb.updating || !q.length || !ms || ms.readyState !== 'open') return;
  try { sb.appendBuffer(q.shift()) } catch (e) { if (e.name === 'QuotaExceededError') { try { sb.remove(0, Math.max(0, pv.currentTime - 2)) } catch (x) { } } return }
  if (!started) { started = true; pv.play().then(() => Q('#lvcn').classList.remove('on')).catch(() => { Q('#lvcn').classList.add('on'); Q('#lvcm').textContent = 'البث شغّال'; Q('#lvtap').style.display = '' }) }
}
function trim() {
  try { if (!pv.buffered.length) return; const end = pv.buffered.end(pv.buffered.length - 1), a = pv.buffered.start(0); Q('#lvcn').classList.remove('on');
    if (end - pv.currentTime > 8 && !pv.seeking) pv.currentTime = end - 3.5; else if (pv.paused && started && S.state === 'live' && !pv.ended && !document.hidden) { }
    if (pv.currentTime - a > 25 && !sb.updating) sb.remove(a, pv.currentTime - 10) } catch (e) { }
}
let GRID = { n: 0, names: [] };
function zmTile(name, host, talk) {
  const f = String(name || '').trim().split(/\s+/)[0] || '؟', h = [...f].reduce((n, c) => n + c.codePointAt(0), 0) * 37 % 360;
  return `<div class="ztl${host ? ' host' : ''}${talk ? ' talk' : ''}"><i style="background:hsl(${h},55%,45%)">${esc([...f][0])}</i><span>${host || talk ? '🎙️' : '🔇'} ${esc(f)}${host ? ' (المحاضر)' : ''}</span></div>`;
}
function zgrid() {
  const box = Q('#lvau'); if (!box) return;
  const tile = (name, host) => zmTile(name, host);
  const more = GRID.n - Math.min(GRID.names.length, 11);
  box.classList.add('zm'); box.innerHTML = tile(S.hostName || 'المحاضر', true) + GRID.names.slice(0, 11).map(x => tile(x)).join('') + (more > 0 ? `<div class="ztl"><i>+${more}</i><span>كمان</span></div>` : '');
}
function zau(live) {
  let a = Q('#lvau'); if (!a) { a = document.createElement('div'); a.id = 'lvau'; Q('#lvst').appendChild(a); zgrid() }
  zgrid();
  a.classList.toggle('on', !!(live && vink.bg === 'audio'));
  if (live && S.cm !== false && !ov.dataset.chat) { ov.dataset.chat = 1; Q('#lvcmp').classList.add('on') }
}
function renderOv() {
  if (!ov) return; const live = S.state === 'live', wt = S.state === 'waiting', pa = S.state === 'paused', en = S.state === 'ended';
  Q('#lvt').textContent = S.title || 'بث مباشر'; zau(live); Q('#lvw').classList.toggle('on', wt); Q('#lvbrk').classList.toggle('on', pa); Q('#lvend').classList.toggle('on', en || S.state === 'idle');
  Q('#lvct').style.display = (live || pa) ? 'flex' : 'none'; Q('#lvbcm').style.display = S.cm === false ? 'none' : ''; if (S.cm === false) Q('#lvcmp').classList.remove('on'); Q('#lvhint').style.display = live ? '' : 'none'; Q('#lvch').style.display = (live || pa) ? '' : 'none';
  if (wt) fillWait(Q('#lvw')); if (live && !S.fast && !started && !ms) { Q('#lvcn').classList.add('on'); Q('#lvcm').textContent = 'جاري الاتصال بالبث…'; Q('#lvtap').style.display = 'none' } if (wt || en) { if (ms) closeMse() } if (live || pa) { setTimeout(() => { if (live && !started) { Q('#lvhint').style.display = '' } }, 0) }
}


/* ---------- تعليقات + طلب المايك (الطالب) ---------- */
let handOn = false, spk = null, spkPc = null, ICE = null;
const cmLine = c => `<b>${esc(first(c.name))}</b>${esc(c.text)}`;
let chT = 0;
function chatIdle(open) {
  const p = Q('#lvcmp'); if (!p) return; if (open && S.cm !== false) p.classList.add('on');
  clearTimeout(chT); chT = setTimeout(() => { const i = Q('#lvcmi'); if (i && (i.value || document.activeElement === i)) return chatIdle(); p.classList.remove('on') }, 60000);
}
function addCm(c, quiet) { if (!quiet) chatIdle(true); else chatIdle();
  const l = Q('#lvcml'); if (l) { const d = document.createElement('div'); d.dataset.id = c.id; d.innerHTML = cmLine(c); if (isMod) { const x = document.createElement('button'); x.textContent = '✖'; x.onclick = () => ws && ws.send(JSON.stringify({ t: 'cmdel', id: c.id })); d.appendChild(x) } l.appendChild(d); while (l.children.length > 60) l.firstChild.remove(); l.scrollTop = l.scrollHeight }
  const f = Q('#lvfeed'); if (f && !quiet) { const d = document.createElement('div'); d.innerHTML = cmLine(c); f.appendChild(d); while (f.children.length > 4) f.firstChild.remove(); setTimeout(() => d.remove(), 9000) }
}
function toggleCm() { const p = Q('#lvcmp'); p.classList.toggle('on'); chatIdle(); if (p.classList.contains('on')) { const l = Q('#lvcml'); l.scrollTop = l.scrollHeight; setTimeout(() => Q('#lvcmi').focus(), 100) } }
function toggleHand() {
  if (!ws || ws.readyState !== 1) return; if (spk) { ws.send(JSON.stringify({ t: 'rtcend' })); stopMic(); toast('اتقفل المايك'); return }
  handOn = !handOn; ws.send(JSON.stringify({ t: 'hand', on: handOn })); toast(handOn ? '🙋 اتبعت طلبك للمحاضر — استنى الموافقة' : 'اتلغى الطلب'); Q('#lvbhand').classList.toggle('on', handOn);
}
async function iceCfg() { if (!ICE) { const j = await api('/api/live/ice'); ICE = (j && j.iceServers) || [{ urls: 'stun:stun.l.google.com:19302' }] } return ICE }
async function startMic() {
  try { spk = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }) } catch (e) { toast('لازم تسمح بالمايك'); handOn = false; Q('#lvbhand').classList.remove('on'); return }
  spkPc = new RTCPeerConnection({ iceServers: await iceCfg() }); spk.getTracks().forEach(t => spkPc.addTrack(t, spk));
  spkPc.ontrack = e => { let a = Q('#spkaud'); if (!a) { a = document.createElement('audio'); a.id = 'spkaud'; a.autoplay = true; document.body.appendChild(a) } a.srcObject = e.streams[0]; a.play().catch(() => { }); if (pv) pv.volume = 0 };
  spkPc.onicecandidate = e => { if (e.candidate && ws && ws.readyState === 1) ws.send(JSON.stringify({ t: 'rtc', d: { ice: e.candidate } })) };
  const of = await spkPc.createOffer(); await spkPc.setLocalDescription(of); ws.send(JSON.stringify({ t: 'rtc', d: { sdp: spkPc.localDescription } }));
  const b = Q('#lvbhand'); b.classList.remove('on'); b.classList.add('live'); b.textContent = '🎙️'; toast('🎙️ المايك شغّال — صوتك واصل للكل. اضغط 🎙️ لإنهائه');
}
function stopMic() { try { spk && spk.getTracks().forEach(t => t.stop()) } catch (e) { } try { spkPc && spkPc.close() } catch (e) { } spk = spkPc = null; const sa = Q('#spkaud'); if (sa) sa.remove(); if (pv) pv.volume = 1; handOn = false; const b = Q('#lvbhand'); if (b) { b.classList.remove('on', 'live'); b.textContent = '🙋' } }
let isMod = false;
function modAsk(m) { let box = Q('#lvmod'); if (!box) { box = document.createElement('div'); box.id = 'lvmod'; ov.appendChild(box) } const old = box.querySelector('[data-h="' + +m.id + '"]'); if (old) old.remove(); if (m.on === false) return; const b = document.createElement('button'); b.dataset.h = +m.id; b.textContent = '🙋 اسمح لـ ' + first(m.name); b.onclick = () => { ws && ws.send(JSON.stringify({ t: 'allow', to: m.id })); b.remove() }; box.appendChild(b) }
function sMsg(m) {
  if (m.t === 'mod') { isMod = m.on; if (m.on) toast('⭐ بقيت مشرف في البث'); else if (Q('#lvmod')) Q('#lvmod').remove(); return } if (m.t === 'hand') return modAsk(m);
  if (m.t === 'cm') addCm(m.c); else if (m.t === 'cmlist') { const l = Q('#lvcml'); if (l) l.innerHTML = ''; (m.list || []).forEach(x => addCm(x, true)) }
  else if (m.t === 'cmdel') { const e = Q('#lvcml [data-id="' + m.id + '"]'); if (e) e.remove() }
  else if (m.t === 'allowed') startMic(); else if (m.t === 'revoked') { if (spk) toast('المحاضر قفل المايك'); stopMic() }
  else if (m.t === 'rtc' && spkPc && m.d) { if (m.d.sdp) spkPc.setRemoteDescription(m.d.sdp).catch(() => { }); else if (m.d.ice) spkPc.addIceCandidate(m.d.ice).catch(() => { }) }
}

/* ---------- pill + polling ---------- */
function banner() {
  const m = Q('#main .nh'), on = ME && !ME.admin && (S.state === 'waiting' || S.state === 'live' || S.state === 'paused'); let b = Q('#lvban');
  if (!m || !on) { if (b) b.remove(); return }
  if (!b) { b = document.createElement('button'); b.id = 'lvban'; b.onclick = openOv; b.innerHTML = '<i>🔴</i><span><b>المنسق يوسف محمد بدأ بث مباشر</b><small>اضغط للدخول دلوقتي</small></span><em>ادخل</em>' }
  if (m.firstChild !== b) m.prepend(b)
}
new MutationObserver(banner).observe(document.body, { childList: true, subtree: true });
document.head.insertAdjacentHTML('beforeend', '<style>#lvban{display:flex;align-items:center;gap:12px;width:100%;margin:10px 0;padding:18px;border:2px solid #ffd76a;border-radius:24px;background:linear-gradient(120deg,#c2185b,#ff3860);color:#fff;font-family:inherit;text-align:start;cursor:pointer;box-shadow:0 0 30px #ff386077}#lvban span{flex:1}#lvban i{font-style:normal;font-size:1.6rem}#lvban b{display:block;font-size:1.1rem}#lvban em{font-style:normal;font-weight:800;background:#fff;color:#c2185b;padding:8px 16px;border-radius:99px}</style>');

function pill() {
  banner();
  let b = Q('#lvpill'); if (!b) { b = document.createElement('button'); b.id = 'lvpill'; b.innerHTML = '<i></i><span></span>'; b.onclick = () => (ME && ME.admin ? openStudio() : openOv()); document.body.appendChild(b) }
  const on = S.state === 'waiting' || S.state === 'live' || S.state === 'paused';
  b.classList.toggle('on', on && !(ME && ME.admin && stx && stx.classList.contains('on')) && !(ov && ov.classList.contains('on')));
  b.lastChild.textContent = ME && ME.admin ? 'استوديو البث' : S.state === 'waiting' ? 'البث هيبدأ — ادخل' : 'بث مباشر الآن — ادخل';
}
async function poll() {
  if (document.hidden) return; const j = await api('/api/live/now'); if (!j) return; const prev = S.state; if (j.s.now) off = j.s.now - Date.now(); viewers.n = j.n || viewers.n;
  if (!(ws || (typeof hws !== 'undefined' && hws && hws.readyState === 1))) S = j.s;
  if ((!ME || !ME.admin) && (prev === 'idle' || prev === 'ended') && (S.state === 'waiting' || S.state === 'live')) toast('🔴 بدأ بث مباشر: ' + (S.title || '') + (S.msg ? ' — ' + S.msg : ''));
  const sg = S.state + '|' + S.id + '|' + viewers.n; if (sg !== lastSig) { lastSig = sg; renderAll() }
}
function renderAll() { injectRecs(); pill(); renderOv(); renderStudio(); admBox() }

/* ---------- recordings below home ---------- */
async function loadRecs() { const j = await api('/api/live/recs'); if (j) { recs = j.list || []; injectRecs() } }
function myRecs() {
  const m = Q('#main'); if (!m || !m.querySelector('.pf') || m.querySelector('.myrec')) return;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'btn y myrec'; b.textContent = '🎬 البثوث المباشرة'; b.onclick = allRecs; m.querySelector('.pf').after(b);
}
let recT = 0; new MutationObserver(() => { if (!recT) recT = setTimeout(() => { recT = 0; myRecs() }, 500) }).observe(document.body, { childList: true, subtree: true });
function injectRecs() { myRecs();
  const nh = Q('#main .nh'); if (!nh) return;
  if (!nh.querySelector('.lvnews')) { const n = document.createElement('section'); n.className = 'lvnews'; n.innerHTML = '<button type="button" class="nbar" aria-haspopup="dialog"><span class="nbell">🔔<b></b></span><span class="ntx"><strong>الإشعارات</strong><small>كل جديد المنصة هتلاقيه هنا</small></span><span class="ngo">‹</span></button>'; nh.prepend(n); n.firstChild.onclick = openNews; paintNews(); loadNews() }
  const on = ['waiting', 'live', 'paused'].includes(S.state); let j = nh.querySelector('.lvjoin');
  if (on && !j) { j = document.createElement('button'); j.className = 'btn lvjoin'; j.textContent = '🔴 فيه بث شغّال دلوقتي، ادخل'; j.onclick = () => (ME && ME.admin ? openStudio() : openOv()); nh.querySelector('.lvnews').after(j) } else if (!on && j) j.remove();
}
let news = [];
const rkey = () => 'lvread_' + ((ME && ME.uid) || '');
const readSet = () => { try { return JSON.parse(localStorage.getItem(rkey())) || [] } catch (e) { return [] } };
const markRead = ts => { try { localStorage.setItem(rkey(), JSON.stringify([...readSet(), +ts].slice(-300))) } catch (e) { } };
const unread = () => { const r = new Set(readSet()); return news.filter(x => !r.has(+x.ts)) };
const seenAt = () => { try { return +localStorage.getItem('lvseen') || 0 } catch (e) { return 0 } };
const noEmo = t => String(t || '').replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '').trim();
const body = t => String(t || '').replace(/\n?👆[^\n]*/g, '').trim();
const ago = ts => { const m = Math.floor((Date.now() - ts) / 60000); if (m < 1) return 'دلوقتي'; if (m < 60) return 'من ' + m + ' دقيقة'; if (m < 1440) return 'من ' + Math.floor(m / 60) + ' ساعة'; return new Date(ts).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' }) };
function paintNews() {
  const bar = Q('.lvnews .nbar'); if (!bar) return;
  const list = unread(), n = list.length, last = list[0];
  bar.classList.toggle('new', !!n);
  bar.querySelector('b').textContent = n > 9 ? '9+' : n || '';
  bar.querySelector('small').textContent = last ? noEmo(last.title) + (body(last.text) ? ' · ' + body(last.text).split('\n')[0] : '') : 'كل جديد المنصة هتلاقيه هنا';
}
function paintSheet(seen) {
  const l = Q('#lvnsheet .nl'); if (!l) return;
  let day = '';
  l.innerHTML = unread().map((x, i) => {
    const d = new Date(x.ts).toDateString() === new Date().toDateString() ? 'النهارده' : 'قبل كده', head = d !== day ? `<h4>${day = d}</h4>` : '';
    return head + `<a class="k-${esc(x.kind)}${x.ts > seen ? ' un' : ''}" style="--i:${Math.min(i, 8)}" href="${/^\/#/.test(x.url) ? esc(x.url.slice(1)) : '#/'}" data-url="${esc(x.url)}" data-ts="${x.ts}"><i>${NI[x.kind] || '🔔'}</i><span><strong>${esc(noEmo(x.title))}</strong><em>${esc(body(x.text))}</em><small>${ago(x.ts)}</small></span></a>`;
  }).join('') || '<p class="none"><i>📭</i>مفيش إشعارات جديدة</p>';
}
function closeNews() { const s = Q('#lvnsheet'); if (s) s.remove() }
function openNews() {
  closeNews(); const seen = seenAt(), s = document.createElement('div'); s.id = 'lvnsheet'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true');
  const ask = ME && ME.admin && 'Notification' in window && Notification.permission !== 'granted';
  s.innerHTML = `<div class="np"><header><b>🔔 الإشعارات</b><button type="button" class="x" aria-label="إغلاق">✕</button></header>${ask ? '<button type="button" class="on">✍️ فعّل إشعارات التصحيح على الجهاز ده</button>' : ''}<div class="nl"></div></div>`;
  document.body.appendChild(s); paintSheet(seen);
  s.onclick = async e => {
    if (e.target === s || e.target.closest('.x')) return closeNews();
    if (e.target.closest('.on')) { const p = await Notification.requestPermission().catch(() => ''); if (p === 'granted') { await ensureSub(); e.target.remove(); toast('✅ هيوصلك إشعار لما طالب يسلّم مقالي') } else toast('اسمح بالإشعارات من إعدادات المتصفح'); return }
    const a = e.target.closest('a'); if (a) { markRead(a.dataset.ts); paintNews(); if (a.dataset.url === '/' || !a.dataset.url) { e.preventDefault(); a.classList.add('gone'); setTimeout(() => paintSheet(seen), 300); return } closeNews(); if (/^\/\?live=1/.test(a.dataset.url)) { e.preventDefault(); if (['waiting', 'live', 'paused'].includes(S.state)) (ME && ME.admin ? openStudio : openOv)() } }
  };
  try { localStorage.setItem('lvseen', String(Date.now())) } catch (e) { }
  paintNews(); loadNews(seen);
}
addEventListener('keydown', e => { if (e.key === 'Escape') closeNews() });
async function loadNews(seen) {
  if (!Q('.lvnews')) return; const j = await api('/api/notices/feed'); if (!j) return;
  news = j.list || []; paintNews(); if (typeof seen === 'number') paintSheet(seen);
}
setInterval(() => { if (!document.hidden) loadNews() }, 30000);
/* صفحة كل البثوث */
async function allRecs() {
  await loadRecs(); let d = Q('#lvall'); if (!d) { d = document.createElement('div'); d.id = 'lvall'; document.body.appendChild(d) }
  d.innerHTML = '<header><button type="button" class="x">✕</button><b>🎬 البثوث المباشرة</b></header>' + (recs.map(r => `<p data-id="${esc(r.id)}"><a href="#/s/${esc(r.sid)}">▶ ${esc(r.title)}<small>${r.ts ? new Date(r.ts).toLocaleDateString('ar-EG') : ''}</small></a>${ME && ME.admin ? '<button type="button" class="ed">✏️</button><button type="button" class="rm">🗑️</button>' : ''}</p>`).join('') || '<p>مفيش بثوث متسجلة لسه</p>');
  d.onclick = async e => {
    if (e.target.closest('.x, a')) return d.remove();
    const b = e.target.closest('.ed, .rm'); if (!b) return; const id = b.parentNode.dataset.id, body = { id };
    if (b.classList.contains('rm')) { if (!confirm('تحذف التسجيل ده؟')) return; body.del = true } else { body.title = prompt('العنوان الجديد:', (recs.find(r => r.id === id) || {}).title || ''); if (!body.title) return }
    const r = await fetch('/api/live/recs/edit', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).catch(() => null);
    if (r && r.ok) allRecs(); else toast('ماقدرتش أعدّل');
  };
}

/* ---------- admin: boxes in dashboard ---------- */
let stu0 = null;
function msgBox() {
      const tabs = Q('#main .atabs'); if (!tabs || !Q('#main .atab.on[data-id="msg"]') || Q('#lvnbox')) return;
      tabs.insertAdjacentHTML('afterend', `<div class="box" id="lvnbox"><h3>✉️ إرسال رسالة</h3><p class="empty" style="padding:0 0 10px">بيظهر للطالب فوق الشاشة ولازم يضغط «تمام» + بيوصله كإشعار على موبايله. مناسب لإعلان أو تنبيه تقصير.</p>
<div class="row"><select id="lvn_k"><option value="ann">📢 إعلان</option><option value="warn">⚠️ تنبيه تقصير</option><option value="imp">⭐ هام</option></select><select id="lvn_to"><option value="all">كل الطلاب</option><option value="lagging">المتأخرين في المحاضرات فقط</option><option value="one">طالب معين…</option><option value="admin1">📱 لنفسي (الأدمن)</option></select></div>
<div class="row" id="lvn_pick" style="display:none"><input id="lvn_q" placeholder="🔍 ابحث باسم الطالب"><select id="lvn_u"></select></div>
<div class="row"><input id="lvn_t" placeholder="العنوان" maxlength="80"></div><div class="row"><textarea id="lvn_x" rows="3" maxlength="400" placeholder="نص الرسالة — ولو للمتأخرين تقدر تكتب {name} و{n} (اسم الطالب وعدد محاضراته الفايتة)" style="width:100%"></textarea></div>
<div class="row"><button class="btn bad" id="lvn_s">🚀 إرسال الرسالة</button></div></div>`);
      const to = Q('#lvn_to'), us = Q('#lvn_u');
      const pick = () => { const q = Q('#lvn_q').value.trim(); us.innerHTML = (stu0 || []).filter(u => String(u.name).includes(q)).map(u => `<option value="${esc(u.id)}">${esc(u.name)}</option>`).join('') };
      to.onchange = async () => { Q('#lvn_pick').style.display = to.value === 'one' ? '' : 'none'; if (to.value !== 'one') return; const j = await api('/api/notices/users'); stu0 = (j && j.list) || []; pick() };
      Q('#lvn_q').oninput = pick;
      Q('#lvn_s').onclick = async () => {
        const text = Q('#lvn_x').value.trim(); if (!text) return toast('اكتب نص الرسالة'); if (to.value === 'one' && !us.value) return toast('اختار الطالب الأول');
        const body = { kind: Q('#lvn_k').value, to: to.value === 'one' ? us.value : to.value, title: Q('#lvn_t').value.trim(), text };
        const r = await fetch('/api/notices/send', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).then(r => r.json()).catch(() => null);
        toast(r && r.ok ? '✅ اتبعت · وصل لـ ' + r.devices + ' جهاز مفعّل' : 'فشل الإرسال'); if (r && r.ok) Q('#lvn_x').value = '';
      };
}
function admBox() {
  if (!ME || !ME.admin) return;
  for (const h of document.querySelectorAll('#main .box h3')) {
    if (h.textContent.trim() === 'الحصة المباشرة' && !h.dataset.v8) {
      const bx = h.closest('.box'); bx.dataset.v8 = 1; h.dataset.v8 = 1;
      bx.innerHTML = '<h3>🔴 مركز البث المباشر</h3><p class="empty" style="padding:0 0 10px">بث بالكاميرا أو صوت فقط، سبورة بالقلم، مشاركة شاشة، شاشة انتظار احترافية، إشعار للكل، وتسجيل تلقائي ينزل للطلاب.</p><div class="row"><span class="tag" id="lvst2">…</span><button class="btn bad" id="lvopen">🎬 فتح استوديو البث</button></div>';
      bx.querySelector('#lvopen').onclick = openStudio;
    }
  }
  msgBox();
  const t = Q('#lvst2'); if (t) { const v = { idle: 'مفيش بث شغّال', waiting: 'شاشة الانتظار شغّالة', live: '🔴 بث مباشر — ' + viewers.n + ' حاضر', paused: 'فاصل', ended: 'انتهى' }[S.state] || ''; if (t.textContent !== v) t.textContent = v }
}

/* ---------- admin studio ---------- */
let stx = null, hws = null, W = 960, H = 720, cv, g, bl, bg, camV, scrV, ac, dest, micG, analyser, stream, mime, recA, segR, segT, mic, cam, scr, timer, wake;
const board = { ink: false, tool: 'pen', color: '#ffffff', size: 4, bgm: 'off', strokes: [], cur: null };
const mix = { mode: 'camera', micOn: true, camOn: true, facing: 'user' };
const COLORS6 = ['#111111', '#e11d48', '#d39e00', '#1d4ed8', '#15803d', '#ffffff'];
const COLORS = ['#ffffff', '#ffd166', '#ff6b6b', '#4cc9f0', '#2ecc71', '#ff9f1c', '#e056fd', '#111827'];
let running = false, subjects = [], clean = false, lastBg = 'light';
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
<label>ثواني شاشة الانتظار (لحد 600)<input id="sf_w" type="number" min="0" max="600" value="${esc(o.wait == null ? 60 : o.wait)}"><span class="wtpre">${[[30, '30 ث'], [60, 'دقيقة'], [180, '3 دقايق'], [300, '5 دقايق']].map(x => `<button type="button" data-s="wset" data-id="${x[0]}">${x[1]}</button>`).join('')}</span></label>
<label>اسمي على شاشة الانتظار<input id="sf_hn" value="${esc(o.hn || '')}" placeholder="الاسم"></label>
<label>صفتي<input id="sf_hr" value="${esc(o.hr || 'منسق الشعبة')}"></label>
<label class="w2">جملة ترحيب تحت اسمي (اختياري)<input id="sf_hnote" value="${esc(o.hnote || '')}" placeholder="مثال: ركّزوا معايا وجهّزوا ورقة وقلم ✍️"></label>
<label class="w2">رسالة الإشعار اللي هتوصل للكل<textarea id="sf_msg" rows="2" placeholder="مثال: بدأنا مراجعة الباب الأول — ادخلوا دلوقتي!">${esc(o.msg || '')}</textarea></label>
<label class="w2" style="grid-auto-flow:column;justify-content:start;align-items:center;gap:10px"><input type="checkbox" id="sf_n" ${o.notify === false ? '' : 'checked'} style="width:auto"> أرسل إشعار إجباري للطلاب أول ما أبدأ</label></div>
<div class="stmodes" style="margin:14px 0"><label><input type="radio" name="sf_m" value="camera" ${['audio', 'screen', 'board'].includes(o.mode) ? '' : 'checked'}>📹<br>كاميرا + صوت</label><label><input type="radio" name="sf_m" value="board" ${o.mode === 'board' ? 'checked' : ''}>⬜<br>سبورة + صوت</label><label><input type="radio" name="sf_m" value="audio" ${o.mode === 'audio' ? 'checked' : ''}>🎙️<br>صوت فقط</label><label><input type="radio" name="sf_m" value="screen" ${o.mode === 'screen' ? 'checked' : ''}>🖥️<br>مشاركة الشاشة</label></div>
<small style="opacity:.75;display:block;margin-bottom:12px">مشاركة الشاشة شغّالة من الكمبيوتر فقط — متصفحات الموبايل (أندرويد/آيفون) ما بتدعمهاش، ومن الموبايل استخدم الكاميرا + السبورة.</small>
<button class="stbtn" id="sf_au" type="button">🎧 ابدأ صوت بس (زي زوم)</button><button class="stbtn go" id="sf_go">🔴 ابدأ البث</button></div>
<div id="stlive" style="display:none">
 <div class="stmain" style="display:grid;gap:14px;min-width:0">
  <div class="ststage" id="ststage"><div class="stpv" id="stpv"><div class="cnt" id="stcnt"></div><div class="stov" id="stov"></div><div class="stcmv" id="stcmv"></div></div>
   <div class="strail"><button class="sq tg" data-s="pal" id="sqtg" aria-label="إظهار / إخفاء الأدوات">🎨</button></div>
    <div class="stpens" id="stpens">
     <div class="sqrow">${COLORS6.map(c => `<button class="sq" data-s="col" data-id="${c}" style="background:${c}" aria-label="لون"></button>`).join('')}</div>
     <div class="sqrow"><button class="sq" data-s="tool" data-id="pen" aria-label="قلم">✏️</button>${['#ffe14d', '#86efac', '#f9a8d4'].map(c => `<button class="sq" data-s="hlc" data-id="${c}" style="background:${c}" aria-label="هايلايتر">🖍️</button>`).join('')}<button class="sq er" data-s="tool" data-id="era" aria-label="استيكة">🧽</button></div>
     <div class="sqrow"><button class="sq" data-s="tool" data-id="line" aria-label="خط مستقيم">╱</button><button class="sq" data-s="tool" data-id="rect" aria-label="مربع">▭</button><button class="sq" data-s="tool" data-id="circ" aria-label="دايرة">◯</button></div>
     <div class="sqrow">${[[4, '•'], [7, '●'], [13, '⬤']].map(x => `<button class="sq sz" data-s="sz" data-id="${x[0]}" aria-label="سمك">${x[1]}</button>`).join('')}</div>
     <div class="sqrow"><button class="sq" data-s="undo" aria-label="تراجع">↩️</button><button class="sq" data-s="clr" aria-label="مسح الكل">🗑️</button><button class="sq" data-s="bgt" aria-label="خلفية">⬜</button><button class="sq" data-s="noink" aria-label="إيقاف الكتابة">✋</button></div>
    </div>
    <div class="stfloat" id="stfloat"></div><div class="stbrk" id="stbrk">${[5, 10, 15].map(n => `<button class="stbtn" data-s="brkgo" data-id="${n}">${n} دقايق</button>`).join('')}</div>
    <div class="sttools" id="sttools">
    <button class="stbtn" data-s="file">📄 PDF / صورة</button><button class="stbtn" data-s="prev">▶ السابقة</button><span id="pgn">1 / 1</span><button class="stbtn" data-s="next">التالية ◀</button><button class="stbtn" data-s="add">➕ صفحة</button><button class="stbtn end" data-s="end">⏹ إنهاء البث</button><button class="stbtn y" data-s="brk">☕ استراحة</button><button class="stbtn" data-s="clr">🗑️ مسح الكل</button><button class="stbtn" data-s="bgt"></button><button class="stbtn" data-s="zo">➖</button><button class="stbtn" data-s="z1">⟲</button><button class="stbtn" data-s="zi">➕</button>
     <span class="sep"></span>
    <button class="stbtn" data-s="mic">🎤</button><button class="stbtn" data-s="cam">📹</button><button class="stbtn" data-s="flip">🔄</button><button class="stbtn" data-s="scr">🖥️</button><button class="stbtn y" data-s="big">⛶ تكبير/تصغير</button>
   </div></div>
  <div class="stbox"><h3>التحكم في البث</h3><div class="sttb"><button class="stbtn y" data-s="skip" id="st_skip">⏭ ابدأ فورًا</button><button class="stbtn" data-s="ext" id="st_ext">➕ 30 ث انتظار</button><button class="stbtn" data-s="pause" id="st_pause">⏸ فاصل</button><button class="stbtn" data-s="ntf">🔔 إشعار تاني</button><button class="stbtn go" data-s="end">⏹ إنهاء وحفظ التسجيل</button></div></div>
 </div>
 <aside class="stbox stside"><h3><span>👥 الحاضرين</span><b id="stvn">0</b></h3><div class="stfn" id="stvl"></div><h3 style="margin-top:16px">🙋 طلبات المايك</h3><div id="sthands"><small style="opacity:.6">مفيش طلبات</small></div><h3 style="margin-top:16px;display:flex;justify-content:space-between;align-items:center"><span>💬 التعليقات</span><button class="stbtn" data-s="cmt" id="st_cmt" style="padding:3px 10px;font-size:.78rem">مفعّلة</button></h3><div class="stcml" id="stcml"></div></aside>
</div></div>`;
  document.body.appendChild(stx);
  stx.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; act(b.dataset.s, b.dataset.id) });
  stx.querySelector('#sf_go').onclick = startBroadcast;
  stx.querySelector('#sf_au').onclick = () => { stx.querySelector('[name=sf_m][value=audio]').checked = true; const t = Q('#sf_t'); if (!t.value.trim()) t.value = 'محاضرة صوتية'; startBroadcast() };
  // شريط تحكم سفلي شبه زوم
  const zb = document.createElement('div'); zb.className = 'zbar';
  zb.innerHTML = [['mic','🎤','المايك'],['cam','📹','الكاميرا'],['wb','⬜','سبورة'],['file','📄','ملف PDF'],['chat','💬','الدردشة'],['scr','🖥️','الشاشة'],['end','⏹','إنهاء']].map(([k,i,t]) => `<button type="button" data-z="${k}"><i>${i}</i><span>${t}</span></button>`).join('');
  stx.querySelector('#stlive').appendChild(zb);
  zb.addEventListener('click', e => {
    const b = e.target.closest('[data-z]'); if (!b) return; const k = b.dataset.z, side = stx.querySelector('.stside');
    if (k === 'chat') { if (side.parentNode !== stx) stx.appendChild(side); b.classList.toggle('on', side.classList.toggle('zopen')); side.style.display = side.classList.contains('zopen') ? '' : 'none'; return }
    if (side.classList.remove('zopen'), side.parentNode === stx) side.style.display = 'none'; zb.querySelector('[data-z=chat]').classList.remove('on');
    if (k === 'wb') return setSource('board');
    if (k === 'cam' && board.bgm === 'off') return setSource(mix.camOn ? 'audio' : 'cam');
    act(k);
  });
  const sw = document.createElement('div'); sw.className = 'srcsw'; sw.setAttribute('aria-label', 'مصدر البث');
  sw.innerHTML = '<button type="button" data-s="src_board">⬜ سبورة</button><button type="button" data-s="src_cam">📹 كاميرا</button><button type="button" data-s="src_audio">🎙️ صوت</button><button type="button" data-s="flip" aria-label="قلب الكاميرا">🔄</button>';
  stx.querySelector('#stlive').appendChild(sw);
  const tb = document.createElement('div'); tb.className = 'tb';
  const btn = (s, id, t, label, st = '') => `<button type="button" data-s="${s}"${id ? ` data-id="${id}"` : ''} aria-label="${label}" title="${label}" style="${st}">${t}</button>`;
  tb.innerHTML = '<button type="button" data-m="t:calc" title="حاسبة">🧮</button><button type="button" data-m="t:draw" title="أدوات الرياضة">📐</button>' + btn('mic', '', '🎤', 'المايك') + '<i></i>' + ['#111111', '#1d4ed8', '#e11d48', '#15803d'].map(c => btn('col', c, `<em style="background:${c}"></em>`, 'لون')).join('') + '<i></i>' + btn('tool', 'pen', '✏️', 'قلم') + btn('hlc', '#ffe14d', '🖍️', 'تظليل') + btn('tool', 'era', '🧽', 'استيكة') + btn('size', '', '●', 'سمك القلم') + '<i></i>' + btn('tool', 'line', '╱', 'خط') + btn('tool', 'rect', '▭', 'مستطيل') + btn('tool', 'circ', '◯', 'دايرة') + btn('axes', '', '┼', 'محاور') + btn('grid', '', '▦', 'ورق مربعات') + '<i></i>' + btn('undo', '', '↩️', 'تراجع') + btn('clr', '', '🗑️', 'مسح الكل') + btn('prev', '', '›', 'الصفحة السابقة') + '<span id="tbpg">1/1</span>' + btn('next', '', '‹', 'الصفحة التالية') + btn('add', '', '➕', 'صفحة جديدة') + btn('full', '', '⛶', 'ملء الشاشة') + btn('more', '', '⋯', 'كاميرا، صوت، ملف، إنهاء');
  stx.querySelector('#stlive').appendChild(tb);
  const zp = document.createElement('div'); zp.className = 'zpg';
  zp.innerHTML = '<button type="button" data-s="prev" aria-label="الصفحة السابقة">‹ السابقة</button><button type="button" data-s="next" aria-label="الصفحة التالية">التالية ›</button>';
  stx.querySelector('#stlive').appendChild(zp);
  const zs = document.createElement('style'); zs.textContent = `
  .stx{background:#0f1115!important;color:#fff}
  .stx .sthd{background:#1a1d24!important}
  .stx #stlive{padding-bottom:96px}
  .stx .ststage{border-radius:18px;overflow:hidden;background:#000}
  .stx .zbar{position:fixed;inset-inline:0;bottom:0;z-index:50;display:flex;justify-content:center;gap:2px;padding:8px 4px calc(8px + env(safe-area-inset-bottom,0px));background:#1a1d24;border-top:1px solid #ffffff1f;direction:rtl}
  .stx .zbar button{flex:1 1 0;max-width:86px;min-width:0;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 0;border:0;border-radius:12px;background:none;color:#fff;font:600 .68rem 'Readex Pro',sans-serif;cursor:pointer;white-space:nowrap}
  .stx .zbar i{font-style:normal;font-size:1.35rem}
  .stx .zbar button.on,.stx .zbar button:active{background:#ffffff1f}
  .stx .zbar [data-z=end]{background:#e5484d}
  .stx .sttools :is([data-s=mic],[data-s=cam],[data-s=scr],[data-s=file],[data-s=end]){display:none}
  .stx .stside.zopen{position:fixed!important;inset:auto 8px 88px 8px;z-index:49;max-height:62vh;overflow:auto;background:#1f232c!important;border-radius:18px;box-shadow:0 -12px 40px #000a}
  .stx .stside.zopen>:not(.stcml):not(.zsend):not(h3:last-of-type){display:none!important}`;
  zs.textContent += `.stx .zpg{position:fixed;left:8px;bottom:88px;z-index:10000;display:flex;gap:6px;direction:rtl}.stx .zpg button{border:0;border-radius:99px;padding:9px 14px;background:#1a1d24e6;color:#fff;font:600 .75rem 'Readex Pro',sans-serif}
  .stx .zbar{z-index:10001!important}.stx .zsend{display:none}.stx .stside.zopen .zsend{display:flex!important;gap:8px;margin-top:10px;position:sticky;bottom:0}.stx .zsend input{flex:1;min-width:0;border:0;border-radius:99px;padding:12px 16px;background:#2b303b;color:#fff}.stx .zsend button{border:0;border-radius:99px;padding:0 18px;background:#2d8cff;color:#fff;font-weight:700}.stx .stside.zopen .stcml{min-height:140px}.stx .stside.zopen{display:block!important;z-index:10002!important;visibility:visible!important;opacity:1!important;transform:none!important}`;
  zs.textContent += `
  .stx .stcmv{top:56px!important;bottom:auto!important;left:10px!important;right:10px!important;align-items:center;pointer-events:none;z-index:9}
  .stx .stcmv>div{max-width:90%;padding:7px 14px;border-radius:99px;background:#000a!important;color:#fff;font-size:.85rem;opacity:.85}
  .stx #stsetup{max-width:560px;margin:0 auto;border-radius:24px!important;background:#1a1d24!important}
  .stx .stmodes label{border-radius:18px!important;padding:16px 6px!important;background:#242833!important;text-align:center}
  .stx .stmodes label:has(:checked){border-color:#2d8cff!important;background:#2d8cff33!important}
  .stx #sf_go{position:sticky;bottom:10px;width:100%;min-height:58px;border-radius:18px!important;font-size:1.15rem;background:linear-gradient(135deg,#e5484d,#c2487a)!important;color:#fff!important;box-shadow:0 12px 30px #e5484d66}`;
  document.head.appendChild(zs);
  const zc = document.createElement('div'); zc.className = 'zsend';
  zc.innerHTML = '<input maxlength="200" placeholder="اكتب رسالة للطلاب..." aria-label="رسالة"><button type="button">إرسال</button>';
  stx.querySelector('.stside').appendChild(zc);
  const zsend = () => { const i = zc.querySelector('input'), t = i.value.trim(); if (t) { hsend({ t: 'cm', text: t }); i.value = '' } };
  zc.querySelector('button').onclick = zsend; zc.querySelector('input').onkeydown = e => { if (e.key === 'Enter') zsend() };


  document.addEventListener('fullscreenchange', () => { setTimeout(renderTools, 50) });
}
function hsend(o) { if (hws && hws.readyState === 1) hws.send(JSON.stringify(o)) }
function connectHost() {
  if (hws || !window.WebSocket) return; hws = new WebSocket(wsUrl(true)); hws.binaryType = 'arraybuffer';
  hws.onmessage = e => { if (typeof e.data !== 'string') return; let m; try { m = JSON.parse(e.data) } catch (x) { return }
    if (m.t === 'state') { const was = S.state; setState(m.s); if (S.state === 'live' && running) { if (!recA) startRecorders(); if (was !== 'live' && was !== 'paused') { board.ink = !clean; board.tool = 'pen'; syncInk(); renderTools(); setTimeout(() => { const st = Q('#ststage'); if (st) st.scrollIntoView({ block: 'start', behavior: 'smooth' }) }, 80) } } if (was !== 'ended' && (S.state === 'ended' || S.state === 'idle') && running) stopAll() }
    else if (m.t === 'viewers') { viewers = m; renderStudio(); admBox() } else hMsg(m) };
  hws.onclose = () => { hws = null; if ((stx && stx.classList.contains('on')) || running) setTimeout(connectHost, 1500) };
}
function pickMime() { return ['video/webm;codecs=vp8,opus', 'video/webm;codecs=vp9,opus', 'video/webm'].find(t => window.MediaRecorder && MediaRecorder.isTypeSupported(t)) || '' }
async function startBroadcast() {
  if (running) return; if ((stx.querySelector('[name=sf_m]:checked') || {}).value === 'board') goWide(); if (!window.MediaRecorder || !(mime = pickMime())) return toast('المتصفح ده مش بيدعم التسجيل المباشر — استخدم Chrome على أندرويد أو الكمبيوتر');
  const t = Q('#sf_t').value.trim(); if (!t) return toast('اكتب عنوان البث');
  const mode = (stx.querySelector('[name=sf_m]:checked') || {}).value || 'camera';
  const o = { title: t, sid: Q('#sf_sid').value, wait: +Q('#sf_w').value || 0, hn: Q('#sf_hn').value.trim(), hr: Q('#sf_hr').value.trim(), hnote: Q('#sf_hnote').value.trim(), msg: Q('#sf_msg').value.trim(), notify: Q('#sf_n').checked, mode };
  try { localStorage.setItem('lvsetup', JSON.stringify(o)) } catch (e) { }
  const btn = Q('#sf_go'); btn.disabled = true;
  try {
    mix.mode = mode; mix.micOn = true; mix.camOn = mode === 'camera';
    mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    if (mode === 'camera') { try { cam = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: mix.facing } }) } catch (e) { toast('الكاميرا مش متاحة — هيشتغل صوت فقط'); mix.mode = 'audio'; mix.camOn = false } }
    if (mode === 'screen') { if (!navigator.mediaDevices.getDisplayMedia) { toast('مشاركة الشاشة مش مدعومة في المتصفح ده — هيشتغل صوت فقط'); mix.mode = 'audio' } else { try { scr = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true }); scr.getVideoTracks()[0].onended = stopScr } catch (e) { toast('اتلغت مشاركة الشاشة — هيشتغل صوت فقط'); mix.mode = 'audio' } } }
  } catch (e) { btn.disabled = false; return toast('لازم تسمح بالمايك علشان تبدأ البث') }
  { const big = Math.max(screen.width, screen.height), small = Math.min(screen.width, screen.height), ar = Math.max(1.33, Math.min(2.9, big / (small - 54))); H = 720; W = Math.round(H * ar / 2) * 2; HPW = Math.round(W * 1.5); HPH = Math.round(H * 1.5); stx.style.setProperty('--ar', W + '/' + H) }
  running = true; renderStudio(); initMixer(); connectHost();
  const go = () => { if (hws && hws.readyState === 1) hsend({ t: 'start', title: o.title, sid: o.sid, mode: mix.mode === 'board' ? 'audio' : mix.mode, wait: o.wait, hostName: o.hn || (ME && ME.name) || '', hostRole: o.hr, hostNote: o.hnote, msg: o.msg, notify: o.notify }); else setTimeout(go, 300) }; go();
  try { wake = await navigator.wakeLock.request('screen') } catch (e) { }
  btn.disabled = false;
}
function initMixer() {
  cv = document.createElement('canvas'); cv.width = W; cv.height = H; g = cv.getContext('2d');
  bl = document.createElement('canvas'); bl.width = W; bl.height = H; bg = bl.getContext('2d'); pages = [{ s: [], img: null, jpg: null }]; pi = 0; board.strokes = pages[0].s; board.ink = true; board.tool = 'pen'; board.size = 7; board.hc = '#ffe14d'; board.bgm = mix.mode === 'board' ? 'light' : 'off'; board.color = mix.mode === 'board' ? '#111111' : '#e11d48'; clean = mix.mode === 'camera' || mix.mode === 'audio'; board.ink = !clean; lastBg = 'light'; view = { z: 1, x: 0, y: 0 };
  camV = document.createElement('video'); camV.muted = true; camV.playsInline = true; scrV = document.createElement('video'); scrV.muted = true; scrV.playsInline = true;
  if (cam) { camV.srcObject = cam; camV.play().catch(() => { }) } if (scr) { scrV.srcObject = scr; scrV.play().catch(() => { }) }
  ac = new (window.AudioContext || window.webkitAudioContext)(); dest = ac.createMediaStreamDestination(); micG = ac.createGain(); const ms0 = cleanMic(ac, ac.createMediaStreamSource(mic)); analyser = ac.createAnalyser(); analyser.fftSize = 64; ms0.connect(micG); micG.connect(dest); micG.connect(analyser);
  if (scr && scr.getAudioTracks().length) { ac.createMediaStreamSource(new MediaStream(scr.getAudioTracks())).connect(dest) }
  const vt = cv.captureStream(10).getVideoTracks(); try { vt[0].contentHint = 'detail' } catch (e) { }
  stream = new MediaStream([...vt, ...dest.stream.getAudioTracks()]);
  const pv2 = Q('#stpv'); pv2.insertBefore(cv, pv2.firstChild); cv.style.cssText = 'width:100%;height:100%;display:block';
  cv.addEventListener('pointerdown', vdown); cv.addEventListener('pointermove', vmove); cv.addEventListener('pointerup', vup); cv.addEventListener('pointercancel', vup); cv.addEventListener('lostpointercapture', vup); Q('#ststage').classList.add('big', 'sqo'); syncInk();
  if (!Q('#stzm')) { const z = document.createElement('div'); z.id = 'stzm'; z.className = 'zm'; pv2.appendChild(z) }
  timer = setInterval(() => { draw(); zmHost() }, 100); draw(); renderTools();
}
function zmHost() {
  const z = Q('#stzm'); if (!z) return; const on = running && source() === 'audio';
  z.classList.toggle('on', on); Q('#ststage').classList.toggle('audio', on); if (!on) return;
  const ppl = viewers.people || [], html = zmTile(S.hostName || (ME && ME.name) || 'المحاضر', true) + ppl.slice(0, 40).map(p => zmTile(p.name, false, spks.has(p.id))).join('') + (ppl.length ? '' : '<p>مستنيين الطلاب يدخلوا…</p>');
  if (z.dataset.h !== html) { z.dataset.h = html; z.innerHTML = html }
  let lvl = 0; if (analyser && mix.micOn) { const d = new Uint8Array(analyser.frequencyBinCount); analyser.getByteFrequencyData(d); lvl = Math.min(1, d.reduce((a, b) => a + b, 0) / d.length / 70) }
  z.style.setProperty('--lvl', lvl.toFixed(2)); const h = z.querySelector('.host'); if (h) { h.classList.toggle('talk', lvl > .15); const sp = h.querySelector('span'), t = (mix.micOn ? '🎙️' : '🔇') + sp.textContent.replace(/^\S+/, ''); if (sp.textContent !== t) sp.textContent = t }
}
function cover(v, x, y, w, h) { const vw = v.videoWidth, vh = v.videoHeight; if (!vw) return; const r = Math.max(w / vw, h / vh), dw = vw * r, dh = vh * r; g.drawImage(v, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh) }
function contain(v, x, y, w, h) { const vw = v.videoWidth, vh = v.videoHeight; if (!vw) return; const r = Math.min(w / vw, h / vh), dw = vw * r, dh = vh * r; g.drawImage(v, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh) }
function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath() }
function draw() {
  if (!g) return; const hasCam = mix.camOn && cam && camV.videoWidth, hasScr = scr && scrV.videoWidth, bgOn = board.bgm !== 'off';
  g.fillStyle = '#0b1240'; g.fillRect(0, 0, W, H);
  g.save(); g.setTransform(view.z, 0, 0, view.z, view.x, view.y);
  if (bgOn) { g.fillStyle = board.bgm === 'light' ? '#f8fafc' : '#12202f'; g.fillRect(0, 0, W, H) }
  else if (hasScr) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); contain(scrV, 0, 0, W, H) }
  else if (hasCam) (docCam ? contain : cover)(camV, 0, 0, W, H);
  else { const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#2a1a9a'); gr.addColorStop(1, '#0e7490'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '700 54px Tahoma,sans-serif'; g.fillText(S.hostName || (ME && ME.name) || 'بث صوتي', W / 2, H / 2 - 10); g.font = '28px Tahoma,sans-serif'; g.globalAlpha = .8; g.fillText(S.title || '', W / 2, H / 2 + 40); g.globalAlpha = 1;
    if (analyser) { const d = new Uint8Array(analyser.frequencyBinCount); analyser.getByteFrequencyData(d); for (let i = 0; i < 24; i++) { const v = d[i] / 255 * 90 + 6; g.fillStyle = '#ffffffcc'; rr(W / 2 - 24 * 11 + i * 22, H - 120 - v / 2, 12, v, 6); g.fill() } } }
  if (bgOn && pages[pi].img) { const [ps, px, py] = pages[pi].t || [1, 0, 0]; g.drawImage(pages[pi].img, W * px, H * py, W * ps, H * ps) }
  if (!clean) { g.drawImage(bl, 0, 0); board.strokes.forEach(q => { if (q.pend) strokeTo(g, q) }) }
  g.restore();
  if ((bgOn || hasScr) && hasCam) { g.save(); rr(18, H - 222, 324, 195, 18); g.clip(); cover(camV, 18, H - 222, 324, 195); g.restore(); g.strokeStyle = '#ffc933'; g.lineWidth = 6; rr(18, H - 222, 324, 195, 18); g.stroke() }
  if (S.state === 'paused') { const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#1b2a78'); gr.addColorStop(1, '#0e7490'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '700 52px Tahoma'; g.fillText('استراحة قصيرة ☕', W / 2, H / 2 - 20); g.font = '700 40px Tahoma'; g.fillText(brkText(), W / 2, H / 2 + 60) }
  const cl = calState(); if (cl) { g.save(); g.direction = 'ltr'; g.textAlign = 'left'; g.fillStyle = '#dbe7d3'; rr(16, 16, W * .4, 96, 12); g.fill(); g.fillStyle = '#111'; g.font = '700 26px monospace'; g.fillText(cl.e.slice(-28), 28, 52, W * .4 - 24); g.fillText(cl.r.split('\n')[0], 28, 94, W * .4 - 24); g.restore() }
  const c = Q('#stcnt'); if (c) { const v = S.state === 'waiting' ? '⏳ البث يبدأ بعد ' + fmt(Math.ceil((S.startAt - now()) / 1000)) : S.state === 'live' ? '🔴 مباشر ' + fmt((now() - S.started) / 1000) : S.state === 'paused' ? '⏸ فاصل' : ''; if (c.textContent !== v) c.textContent = v }
}
let view = { z: 1, x: 0, y: 0 }, raf = 0, pin = null; const fg = new Map();
const raw = e => { const r = cv.getBoundingClientRect(), k = Math.min(r.width / W, r.height / H); return [(e.clientX - r.left - (r.width - W * k) / 2) / k, (e.clientY - r.top - (r.height - H * k) / 2) / k] };
const pt = e => { const [x, y] = raw(e); return [(x - view.x) / view.z, (y - view.y) / view.z] };
const redraw = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw() }) };
function setView(z, x, y) { z = Math.max(1, Math.min(4, z)); view = { z, x: Math.min(0, Math.max(W * (1 - z), x)), y: Math.min(0, Math.max(H * (1 - z), y)) }; redraw() }
const zoomBy = f => { const z = Math.max(1, Math.min(4, view.z * f)), k = z / view.z; setView(z, W / 2 - (W / 2 - view.x) * k, H / 2 - (H / 2 - view.y) * k) };
const two = () => { const [a, b] = [...fg.values()]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 } };
let downAt = 0, penId = null;
let hasPen = false, penDown = false;
function vdown(e) {
  const touch = e.pointerType === 'touch';
  if (e.pointerType === 'pen') { hasPen = penDown = true; fg.clear(); pin = null }
  else if (touch && penDown) return;
  else if (e.isPrimary) { fg.clear(); pin = null }
  fg.set(e.pointerId, raw(e));
  if (fg.size === 1) { if (!touch || !hasPen || pgDrag || mPick) { pdown(e); redraw() } }
  else if (fg.size === 2) { const i = board.strokes.indexOf(board.cur); if (i > -1) { board.strokes.splice(i, 1); repaint() } board.cur = null; pgLast = null; pin = { ...two(), v: view } }
}
function vmove(e) { if (!fg.has(e.pointerId)) return; e.preventDefault(); fg.set(e.pointerId, raw(e)); if (pin && fg.size > 1) { const n = two(), v = pin.v, z = Math.max(1, Math.min(4, v.z * n.d / pin.d)), k = z / v.z; setView(z, n.x - (pin.x - v.x) * k, n.y - (pin.y - v.y) * k) } else { pmove(e); redraw() } }
function vup(e) { if (e.pointerType === 'pen') penDown = false; if (!fg.has(e.pointerId)) return; fg.delete(e.pointerId); if (fg.size < 2) pin = null; pup() }
function pdown(e) {
  if (pgDrag) { e.preventDefault(); cv.setPointerCapture(e.pointerId); pgLast = pt(e); return }
  if (mPick) { e.preventDefault(); mPick.pts.push(pt(e)); if (mPick.pts.length >= mPick.n) { const m = mPick; mPick = null; m.fn(m.pts) } return }
  if (!board.ink) return; e.preventDefault(); cv.setPointerCapture(e.pointerId);
  const t = board.tool, er = t === 'era', hl = t === 'hl', sh = (t === 'line' || t === 'rect' || t === 'circ') ? t : null, p0 = pt(e), k = W / 960;
  board.cur = { c: hl ? board.hc : board.color, w: er ? Math.max(20, board.size * 3.2 * k) : hl ? Math.max(24, board.size * 3.4 * k) : board.size * k, e: er, a: hl ? .4 : 1, sh, p: sh ? [p0, p0.slice()] : [p0] };
  if (hl || sh) board.cur.pend = true; board.strokes.push(board.cur); if (!board.cur.pend) paint(board.cur)
}
function pmove(e) {
  if (pgLast) { e.preventDefault(); const n = pt(e), [ps, px, py] = pages[pi].t || [1, 0, 0]; pgSet(ps, px + (n[0] - pgLast[0]) / W, py + (n[1] - pgLast[1]) / H); pgLast = n; return }
  const s = board.cur; if (!s) return; e.preventDefault();
  if (s.sh) { s.p[1] = pt(e); return }
  const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; (ev.length ? ev : [e]).forEach(x => { const n = pt(x), l = s.p[s.p.length - 1], d = Math.hypot(n[0] - l[0], n[1] - l[1]); if (d < 1) return; const f = d > 12 ? 1 : .7; s.p.push([l[0] + (n[0] - l[0]) * f, l[1] + (n[1] - l[1]) * f]) }); if (!s.pend) paint(s)
}
function pup() { pgLast = null; const s = board.cur; board.cur = null; if (s && s.pend) { delete s.pend; strokeTo(bg, s) } else if (s && s.p.length > 1) { const p = s.p, l = p[p.length - 1], m = p[p.length - 2]; bg.save(); bg.globalCompositeOperation = s.e ? 'destination-out' : 'source-over'; bg.strokeStyle = s.c; bg.lineWidth = s.w; bg.lineCap = 'round'; bg.beginPath(); bg.moveTo((m[0] + l[0]) / 2, (m[1] + l[1]) / 2); bg.lineTo(l[0], l[1]); bg.stroke(); bg.restore() } }
function paint(s) {
  const p = s.p, c = bg; c.save(); c.globalCompositeOperation = s.e ? 'destination-out' : 'source-over'; c.strokeStyle = c.fillStyle = s.c; c.lineWidth = s.w; c.lineCap = c.lineJoin = 'round';
  if (p.length === 1) { c.beginPath(); c.arc(p[0][0], p[0][1], s.w / 2, 0, 7); c.fill() }
  else for (let i = Math.max(1, s.d || 1); i < p.length; i++) { const a = p[i - 2] || p[i - 1], b = p[i - 1], d = p[i]; c.beginPath(); c.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); c.quadraticCurveTo(b[0], b[1], (b[0] + d[0]) / 2, (b[1] + d[1]) / 2); c.stroke() }
  s.d = p.length; c.restore()
}
function repaint() { bg.clearRect(0, 0, W, H); board.strokes.forEach(s => { if (!s.pend) { strokeTo(bg, s); s.d = s.p.length } }) }
function syncInk() { if (cv) { cv.style.cursor = board.ink ? 'crosshair' : 'default'; cv.style.touchAction = board.ink ? 'none' : 'auto' } }
function renderTools() {
  if (!stx) return; const on = (sel, f) => stx.querySelectorAll(sel).forEach(f);
  stx.classList.toggle('bm', running && source() === 'board'); on('#tbpg', e => e.textContent = (pi + 1) + '/' + pages.length);
  if (board.ink) clean = false;
  on('.zpg', z => z.style.display = source() === 'board' ? '' : 'none');
  on('[data-s^=src]', b => b.classList.toggle('on', b.dataset.s === 'src_' + source())); on('.srcsw [data-s=flip]', b => b.style.display = mix.camOn ? '' : 'none');
  on('[data-s=pen]', b => b.classList.toggle('on', board.ink && board.tool === 'pen')); on('[data-s=hl]', b => b.classList.toggle('on', board.ink && board.tool === 'hl')); on('[data-s=era]', b => b.classList.toggle('on', board.ink && board.tool === 'era'));
  on('.stcol', b => b.classList.toggle('on', b.dataset.c === board.color && board.tool !== 'era')); 
  on('[data-s=col]', b => b.classList.toggle('on', board.ink && b.dataset.id === board.color && ['pen', 'line', 'rect', 'circ'].includes(board.tool)));
  on('[data-s=tool]', b => b.classList.toggle('on', board.ink && b.dataset.id === board.tool)); on('[data-s=hlc]', b => b.classList.toggle('on', board.ink && board.tool === 'hl' && b.dataset.id === board.hc)); on('[data-s=sz]', b => b.classList.toggle('on', +b.dataset.id === board.size));
  on('[data-s=noink]', b => b.classList.toggle('on', !board.ink)); on('[data-s=bgt]', b => { b.textContent = { off: '📷', dark: '⬛', light: '⬜' }[board.bgm]; b.title = 'خلفية السبورة' });
  on('[data-s=mic]', b => b.textContent = mix.micOn ? '🎤' : '🔇'); on('[data-s=cam]', b => b.textContent = mix.camOn ? '📹' : '📷'); on('[data-s=fs]', b => b.textContent = document.fullscreenElement ? '⛶ تصغير' : '⛶ تكبير'); syncInk();
}
async function stopScr() { if (scr) { scr.getTracks().forEach(t => t.stop()); scr = null; scrV.srcObject = null; toast('اتوقفت مشاركة الشاشة') } }
function goWide() { const d = document.documentElement, lock = () => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => { }); if (!matchMedia('(pointer:coarse)').matches) return; if (document.fullscreenElement) lock(); else if (d.requestFullscreen) d.requestFullscreen().then(lock).catch(() => { }) }
/* ورق مربعات ومحاور: خطوط عادية فبتوصل للطلاب وتتسجل */
function mathPaper(kind) {
  const had = board.strokes.find(x => x.g && x.g.startsWith(kind));
  for (let i = board.strokes.length - 1; i >= 0; i--) if (/^(grid|axes)/.test(board.strokes[i].g || '')) board.strokes.splice(i, 1);
  if (!had) {
    const g = kind + Date.now(), u = H / 14, cx = Math.round(W / 2), cy = H / 2, out = [], soft = board.bgm === 'dark' ? '#33475c' : '#cbd5e1';
    const ln = (a, b, c, d, col, w) => out.push({ c: col, w, e: false, a: 1, sh: 'line', g, p: [[a, b], [c, d]] });
    for (let x = cx % u; x < W; x += u) ln(x, 0, x, H, soft, 1.5);
    for (let y = cy % u; y < H; y += u) ln(0, y, W, y, soft, 1.5);
    if (kind === 'axes') { const k = board.bgm === 'dark' ? '#ffffff' : '#111111'; ln(20, cy, W - 20, cy, k, 4); ln(cx, H - 20, cx, 20, k, 4); ln(W - 20, cy, W - 40, cy - 11, k, 4); ln(W - 20, cy, W - 40, cy + 11, k, 4); ln(cx, 20, cx - 11, 40, k, 4); ln(cx, 20, cx + 11, 40, k, 4); for (let x = cx % u; x < W - 40; x += u) ln(x, cy - 6, x, cy + 6, k, 2); for (let y = cy % u + u; y < H; y += u) ln(cx - 6, y, cx + 6, y, k, 2) }
    board.strokes.unshift(...out);
  }
  repaint(); redraw();
}
const source = () => board.bgm !== 'off' ? 'board' : scr ? 'screen' : mix.camOn && cam ? 'cam' : 'audio';
let switching = false;
async function setSource(k) {
  if (!running || !cv || switching) return; switching = true; stx.classList.remove('more'); if (k === 'board') goWide();
  try {
    if (k === 'board') {
      if (board.bgm === 'off') board.bgm = lastBg;
      clean = false; board.ink = true; board.tool = 'pen'; if (board.bgm === 'light') board.color = '#111111';
    } else {
      if (k === 'cam' && !(cam && cam.active)) {
        try { cam = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: mix.facing } }) } catch (e) { return toast('الكاميرا مش متاحة — اسمح للمتصفح يستخدمها') }
        camV.srcObject = cam; camV.play().catch(() => { });
      }
      if (scr) await stopScr();
      if (k === 'audio' && cam) { cam.getTracks().forEach(t => t.stop()); cam = null; camV.srcObject = null }
      mix.camOn = k === 'cam'; mix.mode = k === 'cam' ? 'camera' : 'audio';
      if (board.bgm !== 'off') lastBg = board.bgm;
      board.bgm = 'off'; board.ink = false; clean = true;
    }
    view = { z: 1, x: 0, y: 0 }; draw(); Q('#ststage').classList.toggle('sqo', k === 'board');
    toast({ board: '⬜ الطلاب شايفين السبورة', cam: '📹 الطلاب شايفين الكاميرا', audio: '🎙️ صوت بس' }[k]);
  } finally { switching = false; renderTools() }
}
async function act(a, id) {
  if (a.startsWith('src_')) return setSource(a.slice(4));
  if (a === 'full') return document.fullscreenElement ? document.exitFullscreen().catch(() => { }) : goWide();
  if (a === 'more') { stx.classList.toggle('more'); return }
  if (a === 'size') { board.size = board.size === 4 ? 7 : board.size === 7 ? 13 : 4; board.ink = true; toast('سمك القلم: ' + { 4: 'رفيع', 7: 'متوسط', 13: 'عريض' }[board.size]); return renderTools() }
  if (a === 'grid' || a === 'axes') { mathPaper(a); return renderTools() }
  if (a === 'wset') { Q('#sf_w').value = id; return }
  if (a === 'sz') { board.size = +id; board.ink = true }
  if (a === 'pal') Q('#ststage').classList.toggle('sqo');
  if (a === 'col') { board.color = id; if (board.tool === 'era' || board.tool === 'hl') board.tool = 'pen'; board.ink = true }
  if (a === 'tool') { board.tool = id; board.ink = true }
  if (a === 'hlc') { board.tool = 'hl'; board.hc = id; board.ink = true }
  if (a === 'zi') zoomBy(1.25); if (a === 'zo') zoomBy(.8); if (a === 'z1') setView(1, 0, 0);
  if (a === 'big') Q('#ststage').classList.toggle('big');
  if (a === 'mod') { const p = (viewers.people || []).find(x => x.id === +id); if (p) { hsend({ t: 'mod', id: p.id, on: !p.mod }); toast(p.mod ? 'اتشال الإشراف' : '⭐ بقى مشرف معاك') } }
  if (a === 'brk') { if (S.state === 'paused') hsend({ t: 'resume' }); else if (S.state === 'live') Q('#stbrk').classList.toggle('on'); else toast('الاستراحة بتشتغل بعد ما البث يبدأ') }
  if (a === 'brkgo') { hsend({ t: 'pause', min: +id }); Q('#stbrk').classList.remove('on') }
  if (a === 'file') { const f = document.createElement('input'); f.type = 'file'; f.accept = 'application/pdf,image/*'; f.onchange = () => openFile(f.files[0]); f.click() }
  if (a === 'prev' && pi > 0) showPage(pi - 1); if (a === 'next' && pi < pages.length - 1) showPage(pi + 1);
  if (a === 'add') { pages.push({ s: [], img: null, jpg: null }); showPage(pages.length - 1) }
  if (a === 'big') { const d = document.documentElement; if (!document.fullscreenElement && d.requestFullscreen) d.requestFullscreen().then(() => screen.orientation.lock('landscape')).catch(() => { }) }
  if (a === 'min') { if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); stx.classList.remove('on'); document.body.style.overflow = ''; pill(); return }
  if (a === 'mic') { mix.micOn = !mix.micOn; micG.gain.value = mix.micOn ? 1 : 0 }
  else if (a === 'cam') { if (!mix.camOn) { try { if (!cam || !cam.active) { cam = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: mix.facing } }); camV.srcObject = cam; camV.play().catch(() => { }) } mix.camOn = true } catch (e) { toast('الكاميرا مش متاحة') } } else { mix.camOn = false; if (cam) { cam.getTracks().forEach(t => t.stop()); cam = null; camV.srcObject = null } } }
  else if (a === 'flip') { mix.facing = mix.facing === 'user' ? 'environment' : 'user'; if (mix.camOn) { if (cam) cam.getTracks().forEach(t => t.stop()); try { cam = await navigator.mediaDevices.getUserMedia({ video: { facingMode: mix.facing } }); camV.srcObject = cam; camV.play().catch(() => { }) } catch (e) { toast('تعذّر قلب الكاميرا') } } }
  else if (a === 'scr') { if (scr) return stopScr(); if (!navigator.mediaDevices.getDisplayMedia) return toast('مشاركة الشاشة مش مدعومة في متصفحات الموبايل — جرّبها من الكمبيوتر، ومن الموبايل استخدم السبورة والكاميرا'); try { scr = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true }); scrV.srcObject = scr; scrV.play().catch(() => { }); scr.getVideoTracks()[0].onended = stopScr; if (scr.getAudioTracks().length) ac.createMediaStreamSource(new MediaStream(scr.getAudioTracks())).connect(dest) } catch (e) { toast('اتلغت المشاركة') } }
  else if (a === 'fs') { const e = Q('#ststage'); if (document.fullscreenElement) document.exitFullscreen().catch(() => { }); else if (e.requestFullscreen) e.requestFullscreen().catch(() => toast('المتصفح منع ملء الشاشة')); else toast('ملء الشاشة مش مدعوم هنا — الشاشة بالفعل كبيرة') }
  else if (a === 'pen' || a === 'hl' || a === 'era') { board.tool = a; board.ink = true; if (a === 'era') { /* keep color */ } }
  else if (a === 'noink') board.ink = false;
  else if (a === 'undo') { const x = board.strokes.pop(); if (x && x.g) for (let i = board.strokes.length - 1; i >= 0; i--) if (board.strokes[i].g === x.g) board.strokes.splice(i, 1); repaint() } else if (a === 'clr') { board.strokes = []; repaint() }
  else if (a === 'bgt') { board.bgm = board.bgm === 'off' ? 'dark' : board.bgm === 'dark' ? 'light' : 'off'; if (board.bgm === 'light' && board.color === '#ffffff') board.color = '#111827'; if (board.bgm === 'dark' && board.color === '#111827') board.color = '#ffffff'; board.ink = true }
  else if (a === 'allow') { hands.delete(+id); hsend({ t: 'allow', to: +id }); hHandsRender() } else if (a === 'deny') { hands.delete(+id); hHandsRender() } else if (a === 'cmdel') { hsend({ t: 'cmdel', id }) } else if (a === 'revoke') { hsend({ t: 'revoke', to: +id }); hStopSpk(+id) } else if (a === 'cmt') { hsend({ t: 'cmset', on: S.cm === false }) }
  else if (a === 'skip') hsend({ t: 'skip' }); else if (a === 'ext') hsend({ t: 'extend', sec: 30 });
  else if (a === 'pause') hsend({ t: S.state === 'paused' ? 'resume' : 'pause' });
  else if (a === 'ntf') { const m = prompt('اكتب نص الإشعار اللي هيوصل للطلاب:', S.msg || ''); if (m) { hsend({ t: 'notify', msg: m }); toast('اتبعت الإشعار') } }
  else if (a === 'end') { if (!confirm('تنهي البث وتحفظ التسجيل للطلاب؟')) return; endBroadcast() }
  renderTools();
}
function startRecorders() {
  if (recA || !stream) return;
  const send = (type, blob) => { if (hws && hws.readyState === 1) hws.send(new Blob([new Uint8Array([type]), blob])) };
  recA = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 350000, audioBitsPerSecond: 64000 });
  recA.ondataavailable = e => { if (e.data && e.data.size) send(2, e.data) }; recA.start(1000);
  const seg = () => { if (!running) return; if (fastOn) { segT = setTimeout(seg, 3000); return } const r = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 900000, audioBitsPerSecond: 96000 }), ch = []; r.ondataavailable = e => { if (e.data && e.data.size) ch.push(e.data) }; r.onstop = () => { if (ch.length) send(1, new Blob(ch)) }; r.start(); segR = r; segT = setTimeout(() => { if (!running) return; const old = r; seg(); try { old.stop() } catch (e) { } }, 3000) };
}
function endBroadcast() {
  const fin = () => { hsend({ t: 'end' }); stopAll() };
  if (recA && recA.state !== 'inactive') { recA.onstop = () => setTimeout(fin, 900); try { recA.stop() } catch (e) { fin() } } else fin();
}
function stopAll() {
  running = false; clearTimeout(segT); clearInterval(timer); try { if (segR && segR.state !== 'inactive') segR.stop() } catch (e) { } recA = segR = null;
  [mic, cam, scr].forEach(s => s && s.getTracks().forEach(t => t.stop())); mic = cam = scr = null; try { ac && ac.close() } catch (e) { } try { wake && wake.release() } catch (e) { }
  if (document.fullscreenElement) document.exitFullscreen().catch(() => { });
  if (cv && cv.parentNode) cv.parentNode.removeChild(cv); cv = g = null; board.ink = false; board.strokes = []; board.bgm = 'off'; renderStudio();
}
let lastSt = '';
function renderStudio() {
  if (!stx) return; const idle = !running && (S.state === 'idle' || S.state === 'ended');
  stx.classList.toggle('lvm', !idle); stx.classList.toggle('wt', S.state === 'waiting');
  Q('#stsetup').style.display = idle ? '' : 'none'; Q('#stlive').style.display = idle ? 'none' : 'grid';
  const chip = Q('#stchip'); chip.style.display = idle ? 'none' : ''; chip.lastChild.textContent = { waiting: 'شاشة الانتظار', live: 'مباشر', paused: 'فاصل' }[S.state] || '';
  if (!idle) { const w = S.state === 'waiting'; Q('#st_skip').style.display = w ? '' : 'none'; Q('#st_ext').style.display = w ? '' : 'none'; Q('#st_pause').style.display = w ? 'none' : ''; Q('#st_pause').textContent = S.state === 'paused' ? '▶ كمّل البث' : '⏸ فاصل' }
  const names = (viewers.list || []).map(first), n = viewers.n || 0;
  const people = viewers.people || [], sig = n + '|' + JSON.stringify(people); if (sig !== lastSt) { lastSt = sig;
    Q('#stvn').textContent = n; Q('#stvl').innerHTML = people.map(p => `<span>${esc(first(p.name))} <button class="stmod" data-s="mod" data-id="${p.id}">${p.mod ? '⭐ مشرف' : '+ مشرف'}</button></span>`).join('') || '<small style="opacity:.6">لسه محدش دخل</small>';
    Q('#stov').innerHTML = `<b>👥 ${n}</b>` + names.slice(0, 8).map(x => `<span>${esc(x)}</span>`).join('') + (names.length > 8 ? `<span>+${names.length - 8}</span>` : '') }
  const ct = Q('#st_cmt'); if (ct) ct.textContent = S.cm === false ? 'متوقفة' : 'مفعّلة';
  renderTools();
}


/* ---------- تعليقات + مايك الطلاب (المحاضر) ---------- */
const hands = new Map(); let spks = new Map(), hCm = [];
function hCmRender() {
  const l = Q('#stcml'); if (l) l.innerHTML = hCm.slice(-40).map(c => `<div data-id="${esc(c.id)}"><b>${esc(first(c.name))}</b><span>${esc(c.text)}</span><i data-s="cmdel" data-id="${esc(c.id)}" title="حذف">✖</i></div>`).join('') || '<small style="opacity:.6">لسه مفيش تعليقات</small>'; if (l) l.scrollTop = l.scrollHeight;
  
}
function hHandsRender() {
  const e = Q('#sthands'); if (!e) return; let h = '';
  for (const [id, p] of spks) h += `<div class="sthand" style="background:#2ecc7133"><span>🎙️ ${esc(first(p.name))} بيتكلم</span><button style="background:#ff3860;color:#fff" data-s="revoke" data-id="${id}">إنهاء</button></div>`;
  for (const [id, n] of hands) h += `<div class="sthand"><span>🙋 ${esc(first(n))}</span><button style="background:#2ecc71;color:#fff" data-s="allow" data-id="${id}">اسمح</button><button style="background:#ffffff22;color:#fff" data-s="deny" data-id="${id}">✖</button></div>`;
  Q('#stfloat').innerHTML = h; e.innerHTML = h || '<small style="opacity:.6">مفيش طلبات</small>'
}
/* أكتر من طالب: كل واحد يستلم صوت المحاضر وباقي المتكلمين من غير صوته هو */
function hStopSpk(id) {
  if (id == null) { [...spks.keys()].forEach(k => hStopSpk(k)); return }
  const p = spks.get(+id); if (!p) return; spks.delete(+id);
  try { p.pc && p.pc.close() } catch (e) { } try { p.src && p.src.disconnect() } catch (e) { } try { p.out && micG.disconnect(p.out) } catch (e) { } if (p.el) p.el.remove(); hHandsRender()
}
async function hOffer(m) {
  hStopSpk(m.from); const p = { name: m.name, ice: [] }; spks.set(+m.from, p);
  const ice = (await api('/api/live/ice') || {}).iceServers || [{ urls: 'stun:stun.l.google.com:19302' }]; if (spks.get(+m.from) !== p) return;
  const pc = p.pc = new RTCPeerConnection({ iceServers: ice });
  pc.onicecandidate = e => { if (e.candidate) hsend({ t: 'rtc', to: m.from, d: { ice: e.candidate } }) };
  if (ac && micG) { p.out = ac.createMediaStreamDestination(); micG.connect(p.out); for (const o of spks.values()) if (o !== p && o.src) o.src.connect(p.out) }
  pc.ontrack = e => {
    const st = e.streams[0]; if (!p.el) { p.el = document.createElement('audio'); p.el.autoplay = true; document.body.appendChild(p.el) } p.el.srcObject = st; p.el.play().catch(() => { });
    if (ac && dest && !p.src) { p.src = cleanMic(ac, ac.createMediaStreamSource(st)); p.src.connect(dest); for (const o of spks.values()) if (o !== p && o.out) p.src.connect(o.out) }
  };
  await pc.setRemoteDescription(m.d.sdp); if (p.out) p.out.stream.getTracks().forEach(t => pc.addTrack(t, p.out.stream));
  await pc.setLocalDescription(await pc.createAnswer()); hsend({ t: 'rtc', to: m.from, d: { sdp: pc.localDescription } });
  for (const c of p.ice) pc.addIceCandidate(c).catch(() => { }); p.ice = [];
  hands.delete(m.from); hHandsRender(); toast('🎙️ ' + first(m.name) + ' بيتكلم دلوقتي')
}
async function hMsg(m) {
  if (m.t === 'cm') { popCm(m.c); hCm.push(m.c); if (hCm.length > 80) hCm.shift(); hCmRender() } else if (m.t === 'cmlist') { hCm = m.list || []; hCmRender() }
  else if (m.t === 'cmdel') { hCm = hCm.filter(c => c.id !== m.id); hCmRender() }
  else if (m.t === 'hand') { if (m.on === false) hands.delete(m.id); else hands.set(m.id, m.name); hHandsRender(); if (m.on !== false) toast('🙋 ' + first(m.name) + ' طلب المايك') }
  else if (m.t === 'revoked') { if (m.id) hStopSpk(m.id); else hStopSpk() }
  else if (m.t === 'rtc' && m.d) {
    if (m.d.sdp) await hOffer(m);
    else if (m.d.ice) { const p = spks.get(+m.from); if (p) { if (p.pc && p.pc.remoteDescription) p.pc.addIceCandidate(m.d.ice).catch(() => { }); else p.ice.push(m.d.ice) } }
  }
}

/* ---------- إشعارات إجبارية للطالب ---------- */
const NI = { lec: '🎥', file: '📎', quiz: '📝', grade: '🎓', ann: '📢', sub: '📚', sum: '📄', live: '🔴', mnt: '🛠️', ad: '📢', msg: '📩', rem: '⏰', warn: '⚠️', imp: '⭐', sch: '📅', forced: '🔔' };
let nq = [], nshown = new Set(), nov = null, nbusy = false;
function nmodal() { if (nov) return nov; nov = document.createElement('div'); nov.className = 'lvn'; nov.innerHTML = '<div class="lvnc" id="lvnc"><i id="lvni"></i><h3 id="lvnt"></h3><p id="lvnx"></p><div class="a"><button class="ok" id="lvnok"></button><button class="go" id="lvngo" style="display:none">افتح</button></div><small id="lvns"></small></div>'; document.body.appendChild(nov); return nov }
function nnext() {
  if (nbusy || !nq.length) return; const n = nq.shift(); nbusy = true; api('/api/notices/seen', { id: n.id }); try { const k = 'lvs_' + ME.uid, a = JSON.parse(localStorage.getItem(k) || '[]'); a.push(n.id); localStorage.setItem(k, JSON.stringify(a.slice(-200))) } catch (e) { } nmodal(); nov.classList.add('on');
  Q('#lvnc').className = 'lvnc ' + (n.kind === 'warn' || n.kind === 'rem' ? 'warn' : n.kind === 'live' ? 'live' : n.kind === 'grade' ? 'grade' : ''); Q('#lvni').textContent = NI[n.kind] || '🔔'; if (/مبروك/.test(n.text || '')) { Q('#lvnc').classList.add('honor'); Q('#lvni').textContent = '🏆'; } Q('#lvnt').textContent = (n.title || '').replace(/^\S+\s/, m => /[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u.test(m) ? '' : m); Q('#lvnx').textContent = n.text || '';
  let sg = Q('#lvnby'); if (!sg) { sg = document.createElement('div'); sg.id = 'lvnby'; Q('#lvnx').after(sg) } sg.textContent = (n.by ? 'مشرف المنصة: ' + n.by + '، ' : '') + new Date(n.ts).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
  Q('#lvns').textContent = nq.length ? 'متبقي ' + nq.length + ' إشعار' : ''; const ok = Q('#lvnok'), go = Q('#lvngo'); let c = 2; ok.disabled = true; ok.textContent = 'تمام، فهمت ✅ (' + c + ')';
  const iv = setInterval(() => { c--; if (c <= 0) { clearInterval(iv); ok.disabled = false; ok.textContent = 'تمام، فهمت ✅' } else ok.textContent = 'تمام، فهمت ✅ (' + c + ')' }, 1000);
  go.textContent = '👆 اضغط للعرض'; go.style.display = n.url && n.url !== '/' ? '' : 'none';
  const done = () => { clearInterval(iv); markRead(n.ts); paintNews(); try { localStorage.setItem('lvn_' + ME.uid, String(n.ts)) } catch (e) { } nov.classList.remove('on'); nbusy = false; setTimeout(nnext, 250) };
  ok.onclick = done; go.onclick = () => { done(); if (/^\/#/.test(n.url)) location.hash = n.url.slice(2); else if (n.url) location.href = n.url };
}
function welcome() {
  if (document.getElementById('wlc')) return;
  const wk = 'wlc_' + ME.uid; try { if (localStorage.getItem(wk)) return; localStorage.setItem(wk, '1') } catch (e) { }
  api('/api/notices/seen', { id: 'welcome' });
  const d = document.createElement('div'); d.id = 'wlc'; d.dir = 'rtl';
  d.innerHTML = '<div><h2>🌟 أهلًا بيك في المنصة</h2><p>دي تعليمات سريعة تساعدك:</p><ul>' + ['📚 ادخل «المواد» واختار المادة وتابع المحاضرات بالترتيب.', '🎬 كمّل المحاضرة للآخر عشان تتحسب لك.', '📝 الكويز محاولة واحدة.. اتأكد من النت قبل ما تبدأ، وراجع قبل التسليم.', '🔔 فعّل الإشعارات عشان يوصلك كل جديد.', '🔒 حسابك ليك لوحدك، ما تشاركش كلمة السر.', '💬 لو عندك مشكلة كلّمنا من زر الدعم.', '🏆 ذاكر واجتهد، واسمك ممكن ينوّر منصة الأوائل.'].map(t => '<li>' + t + '</li>').join('') + '</ul><p class="sig">مع تحيات أ/ يوسف محمد</p><button type="button">يلا نبدأ 🚀</button></div>';
  d.querySelector('button').onclick = () => { api('/api/notices/seen', { id: 'welcome' }); d.remove(); };
  document.body.appendChild(d);
}
async function pollNotices() {
  if (!ME || document.hidden) return; const key = 'lvn_' + ME.uid; let since = 0; try { since = +localStorage.getItem(key) || 0 } catch (e) { }
  const j = await api('/api/notices?since=' + since); if (!j) return;
  if (!since) { try { localStorage.setItem(key, String(j.now - 3 * 864e5)); if (localStorage.getItem(key)) return pollNotices() } catch (e) { } }
  let old = []; try { old = JSON.parse(localStorage.getItem('lvs_' + ME.uid) || '[]') } catch (e) { }
  if (!j.welcomed && !ME.admin) welcome(); for (const n of j.list) if (!nshown.has(n.id) && !old.includes(n.id)) { nshown.add(n.id); nq.push(n) } nnext();
}
const b64u = k => { const p = '='.repeat((4 - k.length % 4) % 4), r = atob((k + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from([...r].map(c => c.charCodeAt(0))) };
async function ensureSub() {
  try { const reg = await navigator.serviceWorker.register('/sw.js'); await navigator.serviceWorker.ready; let sub = await reg.pushManager.getSubscription();
    const k = ((await api('/api/push/key')) || {}).key; if (!k) return; if (sub && sub.options.applicationServerKey && String(new Uint8Array(sub.options.applicationServerKey)) !== String(b64u(k))) { await sub.unsubscribe(); sub = null }
    if (!sub) { sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(k) }) }
    await fetch('/api/push/sub', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify(sub.toJSON()) }) } catch (e) { }
}
function pushGate() {
  if (!ME || !('Notification' in window) || !('serviceWorker' in navigator) || !('PushManager' in window)) return;
  let d = Q('#lvgate');
  if (Notification.permission === 'granted') { if (d) d.remove(); ensureSub(); return }
  if (!d) { d = document.createElement('div'); d.id = 'lvgate'; d.className = 'lvn lvgt on'; document.body.appendChild(d) }
  const no = Notification.permission === 'denied';
  d.innerHTML = `<div class="lvnc"><i>🔔</i><h3>لازم تفعّل الإشعارات علشان تكمّل</h3><p>${no ? 'الإشعارات مقفولة. افتح إعدادات الموقع من علامة القفل جنب العنوان، واسمح بالإشعارات، وبعدين اضغط الزرار.' : 'علشان يوصلك كل جديد: المحاضرات والبث والكويزات.'}</p><div class="a"><button type="button" style="background:#ffc933">${no ? 'تحقّق تاني' : 'سماح بالإشعارات'}</button></div></div>`;
  d.querySelector('button').onclick = async () => { await Notification.requestPermission().catch(() => { }); pushGate() };
}

/* ---------- زر إعداد البث في الهيدر ---------- */
function headerBtn() {
  window.lvOpenStudio = openStudio;
  const g0 = Q('#gradB'); if (!g0 || Q('#lvB')) return;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'lk'; b.id = 'lvB'; b.textContent = '🔴 إعداد البث'; b.onclick = openStudio; g0.after(b);
  const sync = () => { b.hidden = !(ME && ME.admin) || g0.hidden }; sync();
  new MutationObserver(sync).observe(g0, { attributes: true, attributeFilter: ['hidden'] });
}

/* ---------- تثبيت التطبيق ---------- */
function appCard() {
  if (matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches && !document.fullscreenElement || navigator.standalone || Q('#lvapp') || Q('.stx.on,.lvov.on')) return;
  const day = new Date().toDateString(); try { if (localStorage.getItem('lvapp') === day) return } catch (e) { }
  const d = document.createElement('div'); d.id = 'lvapp';
  d.innerHTML = '<img src="/icon-192.png" alt=""><div><b>ثبّت تطبيق المنصة</b><small>يفتح من شاشة موبايلك بملء الشاشة</small></div><button type="button" class="in">تثبيت</button><button type="button" class="no" aria-label="إغلاق">✕</button>';
  document.body.appendChild(d);
  const close = () => { try { localStorage.setItem('lvapp', day) } catch (e) { } d.remove() };
  d.querySelector('.no').onclick = close; d.querySelector('.in').onclick = () => { close(); const b = Q('#instB'); if (b) b.click() };
}

/* ---------- boot ---------- */
let mo = 0, lastSig = '';
const kick = () => { if (mo) return; mo = setTimeout(() => { mo = 0; injectRecs(); admBox() }, 150) };
async function boot() {
  ME = await api('/api/live/me'); if (!ME) { setTimeout(boot, 4000); return }
  const j = await api('/api/live/now'); if (j) { off = (j.s.now || Date.now()) - Date.now(); S = j.s; viewers.n = j.n || 0 }
  headerBtn(); renderAll(); loadRecs(); setTimeout(appCard, 6000); if (/[?&]live=1/.test(location.search)) (ME.admin ? openStudio : openOv)(); setTimeout(pushGate, 2500); if (ME.admin && 'Notification' in window && Notification.permission === 'granted') ensureSub(); pollNotices();
  setInterval(poll, 7000); setInterval(loadRecs, 120000); setInterval(pollNotices, 12000); document.addEventListener('visibilitychange', () => { if (!document.hidden) { pollNotices(); poll() } });
  new MutationObserver(kick).observe(Q('#main') || document.body, { childList: true, subtree: true });
}
let tries = 0; const wait = () => { fetch('/api/live/me', { credentials: 'same-origin' }).then(r => { if (r.ok) boot(); else setTimeout(wait, ++tries < 400 ? 3000 : 15000) }).catch(() => setTimeout(wait, 5000)) };
wait();

document.head.insertAdjacentHTML('beforeend', `<style>
.stx .ststage.big{position:fixed;inset:0;z-index:50;border-radius:0;display:grid;place-items:center}
.stx .ststage.big .stpv{width:min(100vw,calc(100dvh*16/9));border-radius:0}
.stx .ststage.big .sttools{position:absolute;bottom:env(safe-area-inset-bottom,0px);inset-inline:0;flex-wrap:nowrap;overflow-x:auto;justify-content:safe center;background:#0b1240e6}
.strail{position:absolute;inset-inline-start:8px;top:40%;transform:translateY(-50%);display:grid;gap:10px;z-index:3}
.strail button{width:52px;height:52px;border-radius:16px;border:2px solid #fff;background:#0b1240;font-size:1.5rem}.strail button.on{background:#ffc933}
.stpens{position:absolute;inset-inline-start:70px;top:40%;transform:translateY(-50%);display:none;grid-template-columns:repeat(3,auto);gap:8px;padding:10px;border-radius:16px;background:#0b1240f2;z-index:3}.stpens.on{display:grid}.stpens .stcol{width:40px;height:40px}
.stfloat,#lvmod{position:absolute;top:56px;inset-inline-end:8px;z-index:4;display:grid;gap:6px}.stfloat:empty{display:none}
.ststage:not(.big):not(:fullscreen) .stfloat{display:none}
#lvmod button,.stmod{border:0;border-radius:999px;padding:6px 12px;background:#ffc933;color:#111}
</style>`);

document.head.insertAdjacentHTML('beforeend', `<style>.lvnc{border-top:6px solid #ffc933}.lvnc.warn{border-top-color:#e5383b}#lvnby{margin:10px 0;padding-top:10px;border-top:1px solid #8884;font-size:.85rem;font-weight:700;opacity:.8}</style>`);

document.head.insertAdjacentHTML('beforeend', `<style>.stpv,.stpv canvas{touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.stx .stcmv{pointer-events:none}.stx{overscroll-behavior:none}</style>`);

const brkText = () => { const t = Math.ceil(((S.brkUntil || 0) - now()) / 1000); return t > 0 ? 'هنكمّل بعد ' + fmt(t) : 'هنكمّل بعد لحظات' };
setInterval(() => {
  const paused = S.state === 'paused', n = Q('#lvbrk .note'), b = Q('[data-s=brk]');
  if (n && paused) n.textContent = brkText();
  if (b) b.textContent = paused ? '▶ كمّل الشرح' : '☕ استراحة';
  if (running && micG) micG.gain.value = !paused && mix.micOn ? 1 : 0;
}, 300);
document.head.insertAdjacentHTML('beforeend', `<style>
.lvrec{padding:16px;border-radius:22px;border:1px solid var(--line,#d3e0e3);background:var(--panel,#fff);box-shadow:0 10px 30px #0b3c4918}
.stx .sttools{gap:8px;backdrop-filter:blur(12px)}.stx .sttools .stbtn{border-radius:999px;white-space:nowrap}
.strail button{box-shadow:0 8px 20px #0006}
.stbrk{position:absolute;bottom:80px;left:50%;transform:translateX(-50%);display:none;gap:8px;padding:10px;border-radius:999px;background:#0b1240f2;z-index:5;white-space:nowrap}.stbrk.on{display:flex}
</style>`);

document.head.insertAdjacentHTML('beforeend', `<style>
.stx .stpv{aspect-ratio:4/3}
.stx .ststage.big .stpv{width:min(100vw,calc((100dvh - 70px)*4/3));aspect-ratio:4/3;height:auto}
.stx .ststage.big{align-content:center;padding-bottom:70px;box-sizing:border-box}
.stx .sttools .stbtn.end{background:#e5383b;color:#fff;font-weight:700}
.lvquick{display:flex;gap:6px;overflow-x:auto;padding:6px}.lvquick button{border:0;border-radius:999px;padding:7px 12px;white-space:nowrap;background:#ffc933;color:#111}
</style>`);
new MutationObserver((_, o) => { const f = Q('#lvcmf'); if (!f) return; o.disconnect(); const d = document.createElement('div'); d.className = 'lvquick'; ['👍 فاهم', '🤔 ممكن تعيد؟', '👏 ممتاز', '✋ عندي سؤال'].forEach(t => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.onclick = () => ws && ws.readyState === 1 && ws.send(JSON.stringify({ t: 'cm', text: t })); d.appendChild(b) }); f.before(d) }).observe(document.body, { childList: true, subtree: true });


/* ---------- وضع السبورة السريع: كتابة وصوت لحظي ---------- */
let fastOn = false, tap = null, sent = [], sentV = '', fsock = null;
setInterval(() => {
  if (!running || !hws || hws.readyState !== 1) { if (tap && !running) { tap.disconnect(); tap = null } sent = []; sentV = ''; fastOn = false; return }
  if (fsock !== hws) { fsock = hws; sent = []; sentV = ''; fastOn = false }
  const on = ['live', 'paused'].includes(S.state);
  if (on !== fastOn || on !== !!S.fast) { fastOn = on; hsend({ t: 'fast', on }) }
  const k = board.strokes, v = [view.z, view.x, view.y], kind = source() === 'cam' && !clean ? 'camink' : source(), sig = v.join() + kind + W + S.id;
  if (sig !== sentV) { sentV = sig; hsend({ t: 'ink', v, bg: kind, dim: [W, H] }) }
  const pts = a => a.map(p => [Math.round(p[0]), Math.round(p[1])]), ser = o => ({ c: o.c, w: Math.round(o.w * 10) / 10, e: o.e, a: o.a, sh: o.sh, t: o.t, p: pts(o.p) });
  if (sent.length > k.length || sent.some((x, i) => x.o !== k[i])) { sent = k.map(o => ({ o, n: o.p.length })); hsend({ t: 'ink', all: k.map(ser) }) }
  k.forEach((o, i) => { if (!sent[i]) { sent[i] = { o, n: o.p.length, k: o.sh ? o.p[1].join() : '' }; hsend({ t: 'ink', i, s: ser(o) }) } else if (o.sh) { const kk = o.p[1].join(); if (kk !== sent[i].k) { sent[i].k = kk; hsend({ t: 'ink', i, s: ser(o) }) } } else if (o.p.length > sent[i].n) { hsend({ t: 'ink', i, p: pts(o.p.slice(sent[i].n)) }); sent[i].n = o.p.length } });
  if (ac && ac.state === 'suspended') ac.resume();
  if (!tap && ac && dest && fastOn) startTap();
}, 40);
function sendPcm(d) { if (!fastOn || S.state !== 'live' || !hws || hws.readyState !== 1 || hws.bufferedAmount > 200000) return; const out = new Int16Array(d.length + 1); out[0] = 3; for (let i = 0; i < d.length; i++) out[i + 1] = Math.max(-1, Math.min(1, d[i])) * 32767; hws.send(out.buffer) }
const TAP = `registerProcessor('lvtap', class extends AudioWorkletProcessor { constructor() { super(); this.o = new Float32Array(960); this.n = 0; this.t = 0; this.c = 0; this.p = 0 }
  process(i) { const d = i[0][0]; if (d) for (let k = 0; k < d.length; k++) { this.t += d[k]; this.c++; this.p += 16000; if (this.p >= sampleRate) { this.p -= sampleRate; this.o[this.n++] = this.t / this.c; this.t = this.c = 0; if (this.n === 960) { this.port.postMessage(this.o.slice()); this.n = 0 } } } return true } })`;
async function startTap() {
  const a = ac; tap = { disconnect() { } };
  try {
    await a.audioWorklet.addModule(URL.createObjectURL(new Blob([TAP], { type: 'text/javascript' })));
    if (a !== ac) return;
    const n = new AudioWorkletNode(a, 'lvtap'); n.port.onmessage = e => sendPcm(e.data); a.createMediaStreamSource(dest.stream).connect(n); n.connect(a.destination); tap = n;
  } catch (e) {
    console.error(e); if (a !== ac) return;
    const n = a.createScriptProcessor(2048, 1, 1), r = a.sampleRate / 16000;
    n.onaudioprocess = ev => { const d = ev.inputBuffer.getChannelData(0), out = new Float32Array(Math.floor(d.length / r)); for (let i = 0; i < out.length; i++) out[i] = d[Math.floor(i * r)]; sendPcm(out) };
    a.createMediaStreamSource(dest.stream).connect(n); n.connect(a.destination); tap = n;
  }
}
let vac = null, nextT = 0, vink = { all: [], v: [1, 0, 0], bg: 'light' }, vraf = 0, vcv = null;
function audioOn() { const C = window.AudioContext || window.webkitAudioContext; try { if (navigator.audioSession) navigator.audioSession.type = 'playback' } catch (e) { } if (!vac) { try { vac = new C({ sampleRate: 16000, latencyHint: 'playback' }) } catch (e) { vac = new C() } } if (vac.state !== 'running') vac.resume() }
document.addEventListener('click', () => { if (ov && ov.classList.contains('on')) audioOn() }, true);
function playPcm(buf) {
  if (Q('#spkaud') || !vac || vac.state !== 'running' || (pv && pv.muted) || !ov.classList.contains('on')) return;
  const i = new Int16Array(buf), b = vac.createBuffer(1, i.length, 16000), f = b.getChannelData(0); for (let n = 0; n < i.length; n++) f[n] = i[n] / 32768;
  const t = vac.currentTime; if (nextT > t + 1.5) nextT = t + .35; if (nextT < t + .02) nextT = t + .35;
  const rate = nextT - t > .8 ? 1.03 : 1; let sum = 0; for (let n = 0; n < f.length; n += 8) sum += f[n] * f[n];
  ov.style.setProperty('--lvl', Math.min(1, Math.sqrt(sum / (f.length / 8)) * 6).toFixed(2));
  const src = vac.createBufferSource(); src.buffer = b; src.playbackRate.value = rate; src.connect(vac.destination); src.start(nextT); nextT += b.duration / rate;
}
function inkIn(m) { if (m.x) { vink.pg = m.x.pg; calView(m.x.cal); return inkDraw() } const was = vink.bg; if (m.dim) { PW = Math.round(m.dim[0] * 1.5); PH = Math.round(m.dim[1] * 1.5) } if (m.all) vink.all = m.all; else if (m.s) vink.all[m.i] = m.s; else if (m.p && vink.all[m.i]) vink.all[m.i].p.push(...m.p); if (m.v) vink.v = m.v; if (m.bg) vink.bg = m.bg; if (vcv && (m.all || m.s || m.p || m.v)) { const o = vink.all[m.i]; if (!m.all && !m.v && !m.bg && vcv.dirty === false && o && !o.sh && !o.t && (o.a || 1) === 1 && m.i === vink.all.length - 1) strokeTo(vcv.layer.getContext('2d'), m.p ? { ...o, p: o.p.slice(-(m.p.length + 2)) } : o); else vcv.dirty = true } if (vink.bg !== was) zau(S.state === 'live'); inkDraw() }
function inkDraw() {
  if (vraf) return; vraf = requestAnimationFrame(() => {
    vraf = 0; if (!vcv) return; const x = vcv.getContext('2d'), layer = vcv.layer, l = layer.getContext('2d'), [z, px, py] = vink.v;
    if (vcv.dirty !== false) { vcv.dirty = false;
    l.setTransform(1, 0, 0, 1, 0, 0); l.clearRect(0, 0, PW, PH); l.setTransform(1.5 * z, 0, 0, 1.5 * z, 1.5 * px, 1.5 * py);
    vink.all.forEach(o => { if (o && o.p && o.p.length) strokeTo(l, o) });
    }
    x.fillStyle = vink.bg === 'dark' ? '#12202f' : '#f8fafc'; x.fillRect(0, 0, PW, PH); if (vpage) { const [ps, fx, fy] = vink.pg || [1, 0, 0]; x.drawImage(vpage, 1.5 * px + PW * z * fx, 1.5 * py + PH * z * fy, PW * z * ps, PH * z * ps) } const vid = ['cam', 'camink', 'screen'].includes(vink.bg), fresh = pip && Date.now() - pipAt < 3000;
    if (vid) { x.fillStyle = '#000'; x.fillRect(0, 0, PW, PH); if (fresh) { const k = Math.min(PW / pip.width, PH / pip.height); x.drawImage(pip, (PW - pip.width * k) / 2, (PH - pip.height * k) / 2, pip.width * k, pip.height * k) } }
    if (vink.bg !== 'cam') x.drawImage(layer, 0, 0);
    if (!vid && fresh) { const box = () => { x.beginPath(); if (x.roundRect) x.roundRect(27, PH - 222, 324, 195, 30); else x.rect(27, PH - 222, 324, 195) }; x.save(); x.shadowColor = '#0008'; x.shadowBlur = 24; box(); x.fill(); x.restore(); x.save(); box(); x.clip(); x.drawImage(pip, 27, PH - 222, 324, 195); x.restore(); box(); x.strokeStyle = '#ffc933'; x.lineWidth = 7; x.stroke() }
  });
}
setInterval(() => {
  if (!ov) return; const show = ov.classList.contains('on') && !!S.fast && ['live', 'paused'].includes(S.state);
  if (show !== ov.classList.contains('bd')) { ov.classList.toggle('bd', show); ov.classList.remove('ui'); if (show) { Q('#lvcmp').classList.remove('on'); toast('اضغط على السبورة لإظهار الأزرار') } }
  if (vcv && (vcv.width !== PW || vcv.height !== PH)) { vcv.remove(); vcv = null }
  if (show && !vcv) { closeMse(); vcv = document.createElement('canvas'); vcv.width = PW; vcv.height = PH; vcv.layer = document.createElement('canvas'); vcv.layer.width = PW; vcv.layer.height = PH; vcv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:contain'; const w = Q('#lvvw'); if (getComputedStyle(w).position === 'static') w.style.position = 'relative'; w.appendChild(vcv); inkDraw() }
  if (!show && vcv) { vcv.remove(); vcv = null }
  { const st = Q('#lvst'); if (st) st.style.background = show ? (vink.bg === 'dark' ? '#12202f' : '#f8fafc') : '' }
  if (show) { Q('#lvcn').classList.toggle('on', !vac || vac.state !== 'running'); if (!vac || vac.state !== 'running') { Q('#lvcm').textContent = 'اضغط في أي مكان لتشغيل الصوت'; Q('#lvtap').style.display = '' } }
}, 300);

function cleanMic(a, src) {
  const hi = a.createBiquadFilter(); hi.type = 'highpass'; hi.frequency.value = 90;
  const lo = a.createBiquadFilter(); lo.type = 'lowpass'; lo.frequency.value = 7500;
  const c = a.createDynamicsCompressor(); c.threshold.value = -24; c.ratio.value = 3; c.attack.value = .005; c.release.value = .25;
  const up = a.createGain(); up.gain.value = 1.15; const lim = a.createDynamicsCompressor(); lim.threshold.value = -3; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = .002; lim.release.value = .1;
  src.connect(hi); hi.connect(lo); lo.connect(c); c.connect(up); up.connect(lim); if (a.state === 'suspended') a.resume(); return lim;
}
function popCm(c) {
  const v = Q('#stcmv'); if (!v) return; const d = document.createElement('div'); d.innerHTML = cmLine(c); v.appendChild(d);
  while (v.children.length > 4) v.firstChild.remove(); setTimeout(() => d.remove(), 6000);
}
document.head.insertAdjacentHTML('beforeend', `<style>.stx .stcmv{position:absolute;top:auto;bottom:10px;inset-inline-start:10px;inset-inline-end:auto;display:flex;flex-direction:column;gap:6px;max-width:55%;z-index:3}.stx .stcmv div{background:#0b1240e6;color:#fff;border-radius:14px;padding:6px 12px;font-size:.9rem}.stx .stcmv b{color:#ffc933;margin-inline-end:6px}</style>`);

/* كاميرا المعلم للطلاب في وضع السبورة */
let pip = null, pipAt = 0, camSmall = null, camWas = false;
let camDec = false, camNext = null;
function camIn(buf) { if (!buf.byteLength) { camNext = null; pip = null; return inkDraw() } if (camDec) { camNext = buf; return } camDec = true; createImageBitmap(new Blob([buf], { type: 'image/jpeg' })).then(b => { if (pip) pip.close(); pip = b; pipAt = Date.now(); inkDraw() }).catch(() => { }).finally(() => { camDec = false; const n = camNext; camNext = null; if (n) camIn(n) }) }
let camBusy = false, camLast = 0;
setInterval(() => {
  if (!running || !fastOn || S.state !== 'live' || !hws || hws.readyState !== 1 || hws.bufferedAmount > 40000 || camBusy) return;
  const src = source(), full = src === 'cam' || src === 'screen';
  if (Date.now() - camLast < (docCam ? 450 : full ? 160 : 300)) return;
  const v = src === 'screen' ? scrV : camV, has = src !== 'audio' && !!((src === 'screen' ? scr : cam) && v.videoWidth);
  if (!has) { if (camWas) { camWas = false; hws.send(new Uint8Array([4, 0])) } return }
  camWas = true; camLast = Date.now(); camBusy = true; if (!camSmall) camSmall = document.createElement('canvas');
  const doc = docCam && src === 'cam', long = 1280 / Math.max(v.videoWidth, v.videoHeight), cw = doc ? Math.round(v.videoWidth * Math.min(1, long)) : src === 'screen' ? 960 : full ? 420 : 240, ch = Math.round(cw * (full ? v.videoHeight / v.videoWidth : .6));
  if (camSmall.width !== cw || camSmall.height !== ch) { camSmall.width = cw; camSmall.height = ch }
  const k = Math.max(cw / v.videoWidth, ch / v.videoHeight), w = v.videoWidth * k, h = v.videoHeight * k;
  camSmall.getContext('2d').drawImage(v, (cw - w) / 2, (ch - h) / 2, w, h);
  camSmall.toBlob(bl2 => { if (!bl2) { camBusy = false; return } bl2.arrayBuffer().then(ab => { const out = new Uint8Array(ab.byteLength + 2); out[0] = 4; out.set(new Uint8Array(ab), 2); if (hws && hws.readyState === 1) hws.send(out); camBusy = false }) }, 'image/jpeg', doc ? .72 : src === 'screen' ? .6 : .45);
}, 100);
/* شكل شاشة الانتظار والمشاهدة */
setInterval(() => {
  if (!ov || !ov.classList.contains('on')) return;
  const h = Q('#lvbhand'); if (h && !h.dataset.big) { h.dataset.big = 1; h.textContent = '🙋 شارك بصوتك' }
}, 500);
document.head.insertAdjacentHTML('beforeend', `<style>
.lvw .lvcard{background:#ffffff14;border:1px solid #ffffff33;border-radius:28px;padding:24px 18px;backdrop-filter:blur(14px);box-shadow:0 24px 60px #0007}
.lvtip{margin-top:12px;padding:10px 14px;border-radius:999px;background:#ffc933;color:#111;font-weight:700}
.lvct{backdrop-filter:blur(12px);border-radius:22px 22px 0 0}.lvct button{border-radius:999px}
#lvbhand{width:auto!important;padding-inline:14px!important;background:#ffc933!important;color:#111!important;font-weight:700;white-space:nowrap}
</style>`);
/* ---------- صفحات السبورة و PDF ---------- */
let pages = [{ s: [], img: null, jpg: null }], pi = 0, pdfDoc = null, pageSent = null, pageSock = null, vpage = null;
const loadJs = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s) });
function showPage(i) { pages[pi].s = board.strokes; pi = i; board.strokes = pages[i].s; board.cur = null; view = { z: 1, x: 0, y: 0 }; repaint(); redraw(); const n = Q('#pgn'); if (n) n.textContent = (i + 1) + ' / ' + pages.length; if (pdfDoc && pages[i].pdf && !pages[i].img) renderPdf(pages[i]) }
function setImage(p, source, w, h) { const c = document.createElement('canvas'); c.width = HPW; c.height = HPH; const x = c.getContext('2d'), k = Math.min(HPW / w, HPH / h); x.fillStyle = '#fff'; x.fillRect(0, 0, HPW, HPH); x.drawImage(source, (HPW - w * k) / 2, (HPH - h * k) / 2, w * k, h * k); p.img = c; p.ar = w * k / HPW; c.toBlob(b => b.arrayBuffer().then(a => { const out = new Uint8Array(a.byteLength + 2); out[0] = 5; out.set(new Uint8Array(a), 2); p.jpg = out; redraw() }), 'image/jpeg', .85) }
async function renderPdf(p) { const pg = await p.pdf.getPage(p.n), v1 = pg.getViewport({ scale: 1 }), v = pg.getViewport({ scale: Math.min(HPW / v1.width, HPH / v1.height) }), c = document.createElement('canvas'); c.width = v.width; c.height = v.height; await pg.render({ canvasContext: c.getContext('2d'), viewport: v }).promise; setImage(p, c, c.width, c.height) }
async function openFile(file) {
  if (!file) return;
  try {
    if (file.type.startsWith('image/')) { const b = await createImageBitmap(file), p = { s: [], img: null, jpg: null }; pages.push(p); setImage(p, b, b.width, b.height); return showPage(pages.length - 1) }
    toast('بفتح الملف…'); if (!window.pdfjsLib) await loadJs('/pdfjs/pdf.min.js'); pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.min.js';
    pdfDoc = await pdfjsLib.getDocument({ data: await file.arrayBuffer(), isEvalSupported: false }).promise; const first = pages.length;
    for (let n = 1; n <= pdfDoc.numPages; n++) pages.push({ s: [], img: null, jpg: null, pdf: pdfDoc, n });
    showPage(first); pgDrag = false; board.ink = true; board.tool = 'pen'; board.color = '#1d4ed8'; renderTools(); toast('اتفتح: ' + pdfDoc.numPages + ' صفحة')
  } catch (e) { console.error(e); toast('ماقدرتش أفتح الملف') }
}
setInterval(() => {
  if (!running || !hws || hws.readyState !== 1 || !['live', 'paused'].includes(S.state)) { pageSent = null; return }
  const p = pages[pi], data = p.img ? p.jpg : 'blank';
  if (data && (data !== pageSent || pageSock !== hws)) { pageSent = data; pageSock = hws; hws.send(data === 'blank' ? new Uint8Array([5, 0]) : data) }
}, 100);
function pageIn(buf) { if (!buf.byteLength) { vpage = null; return inkDraw() } const k = pageIn.k = (pageIn.k || 0) + 1; createImageBitmap(new Blob([buf], { type: 'image/jpeg' })).then(b => { if (k === pageIn.k) { vpage = b; inkDraw() } }) }
document.head.insertAdjacentHTML('beforeend', `<style>.stx .ststage.big{padding-bottom:58px}.stx .ststage.big .stpv{width:min(100vw,calc((100dvh - 58px)*4/3))}#pgn{color:#fff;align-self:center;white-space:nowrap;padding:0 6px}</style>`);

document.head.insertAdjacentHTML('beforeend', `<style>.lvnc.grade{background:radial-gradient(300px 200px at 100% 0,#ffffff30,transparent 70%),linear-gradient(150deg,#0f9d58,#0e7490)}.lvnc p{font-size:1.05rem}</style>`);

/* ---------- أدوات مدرس الرياضيات: حاسبة علمية + رسومات + كراسة ---------- */
let mPanel = null, mPick = null, docCam = false, angU = 'DEG', ans = 0, memo = 0, yaw = 35;
const V = { A: 0, B: 0, C: 0, D: 0, X: 0, Y: 0 };
const ink = () => board.bgm === 'dark' ? '#ffffff' : '#111111', U = () => H / 14;
function calc(src, x = 0) {
  const t = String(src).replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').match(/\d+\.?\d*|\.\d+|asinh|acosh|atanh|asin|acos|atan|sinh|cosh|tanh|sin|cos|tan|sqrt|cbrt|log|ln|abs|exp|Ans|pi|nCr|nPr|Ran#|[πexMABCDXY²³√∛!%^*\/+\-(),]|\S/g) || [];
  let i = 0; const k = () => angU === 'DEG' ? Math.PI / 180 : angU === 'GRA' ? Math.PI / 200 : 1;
  const fact = n => { if (n < 0 || n % 1 || n > 170) throw 0; let r = 1; while (n > 1) r *= n--; return r };
  const F = { sin: a => Math.sin(a * k()), cos: a => Math.cos(a * k()), tan: a => Math.tan(a * k()), asin: a => Math.asin(a) / k(), acos: a => Math.acos(a) / k(), atan: a => Math.atan(a) / k(), log: Math.log10, ln: Math.log, sqrt: Math.sqrt, '√': Math.sqrt, cbrt: Math.cbrt, '∛': Math.cbrt, abs: Math.abs, exp: Math.exp, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, asinh: Math.asinh, acosh: Math.acosh, atanh: Math.atanh };
  const expr = () => { let v = term(); while (t[i] === '+' || t[i] === '-') v = t[i++] === '+' ? v + term() : v - term(); return v };
  const term = () => { let v = unary(); for (;;) { const o = t[i]; if (o === '*') { i++; v *= unary() } else if (o === '/') { i++; v /= unary() } else if (o === 'nCr') { i++; const r = unary(); v = fact(v) / fact(r) / fact(v - r) } else if (o === 'nPr') { i++; const r = unary(); v = fact(v) / fact(v - r) } else if (o && !/^[+\-),!%^²³]$/.test(o)) v *= unary(); else return v } };
  const unary = () => { if (t[i] === '-') { i++; return -unary() } if (t[i] === '+') { i++; return unary() } return power() };
  const power = () => { let v = atom(); while (/^[!%²³]$/.test(t[i])) { const q = t[i++]; v = q === '!' ? fact(v) : q === '%' ? v / 100 : v ** (q === '²' ? 2 : 3) } if (t[i] === '^') { i++; v = Math.pow(v, unary()) } return v };
  const atom = () => { const o = t[i++]; if (o === '(') { const v = expr(); if (t[i] === ')') i++; return v } if (F[o]) return F[o](atom()); if (o === 'π' || o === 'pi') return Math.PI; if (o === 'e') return Math.E; if (o === 'x') return x; if (o in V) return V[o]; if (o === 'Ran#') return Math.random(); if (o === 'Ans') return ans; if (o === 'M') return memo; const n = Number(o); if (o === undefined || isNaN(n)) throw 0; return n };
  const v = expr(); if (i < t.length) throw 0; return v;
}
const nf = v => !isFinite(v) ? 'Math ERROR' : String(+v.toPrecision(10));
function frac(v) { for (let d = 1; d <= 10000; d++) { const n = Math.round(v * d); if (Math.abs(n / d - v) < 1e-9) return d === 1 ? String(n) : n + '/' + d } return nf(v) }
const nums = s => String(s).split(/[,،\s]+/).filter(Boolean).map(a => calc(a));
function solveLin(M) { const n = M.length; for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r; if (Math.abs(M[p][c]) < 1e-12) throw 0; [M[c], M[p]] = [M[p], M[c]]; for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; M[r] = M[r].map((a, j) => a - f * M[c][j]) } } return M.map((r, i) => r[n] / r[i]) }
function poly([a, b, c, d]) {
  if (d === undefined) { const D = b * b - 4 * a * c, re = -b / (2 * a), im = Math.sqrt(Math.abs(D)) / (2 * Math.abs(a)); return D >= 0 ? [nf(re + im), nf(re - im)] : [nf(re) + ' + ' + nf(im) + 'i', nf(re) + ' − ' + nf(im) + 'i'] }
  let r = 0, lo = -1 - Math.max(...[b, c, d].map(v => Math.abs(v / a))), hi = -lo; const f = x => (((a * x + b) * x + c) * x + d) / a; for (let i = 0; i < 100; i++) { r = (lo + hi) / 2; if (f(r) > 0) hi = r; else lo = r } const q = b + a * r; return [nf(r), ...poly([a, q, c + q * r])];
}
const JOBS = {
  'معادلة تربيعية / تكعيبية': ['المعاملات: 1,-5,6', s => poly(nums(s)).join(' ، ')],
  'معادلتين أو ٣ معادلات': ['كل معادلة في سطر: 2,1,5', s => solveLin(s.trim().split('\n').map(nums)).map((v, i) => 'xyz'[i] + '=' + nf(v)).join(' ، ')],
  'تكامل محدد': ['سطر الدالة ثم a,b', s => { const [f, r] = s.trim().split('\n'), [a, b] = nums(r), n = 1000, h = (b - a) / n; let t = calc(f, a) + calc(f, b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * calc(f, a + i * h); return '∫ = ' + nf(t * h / 3) }],
  'تفاضل عند نقطة': ['سطر الدالة ثم قيمة x', s => { const [f, a] = s.trim().split('\n'), x = calc(a); return "f' = " + nf(+((calc(f, x + 1e-5) - calc(f, x - 1e-5)) / 2e-5).toFixed(6)) }],
  'مجموع Σ': ['سطر الدالة ثم من,إلى', s => { const [f, r] = s.trim().split('\n'), [a, b] = nums(r); let t = 0; for (let x = a; x <= b && x - a < 100000; x++) t += calc(f, x); return 'Σ = ' + nf(t) }],
  'جدول دالة': ['سطر الدالة ثم بداية,نهاية,خطوة', s => { const [f, r] = s.trim().split('\n'), [a, b, h] = nums(r), o = []; for (let x = a; x <= b + 1e-9 && o.length < 30 && h > 0; x += h) o.push('x=' + nf(x) + '  y=' + nf(calc(f, x))); return o.join('\n') }],
  'إحصاء': ['سطر X (واختياري سطر Y للانحدار)', s => { const [X, Y] = s.trim().split('\n').map(nums), n = X.length, sum = a => a.reduce((p, q) => p + q, 0), m = sum(X) / n, ss = sum(X.map(v => (v - m) ** 2)); let o = 'n=' + n + '  Σx=' + nf(sum(X)) + '\nx̄=' + nf(m) + '\nσx=' + nf(Math.sqrt(ss / n)) + '  sx=' + nf(Math.sqrt(ss / (n - 1))); if (Y) { const my = sum(Y) / n, sp = sum(X.map((v, i) => (v - m) * (Y[i] - my))), B = sp / ss; o += '\ny = ' + nf(my - B * m) + ' + ' + nf(B) + 'x\nr=' + nf(sp / Math.sqrt(ss * sum(Y.map(v => (v - my) ** 2)))) } return o }],
  'متجهات (استاتيكا)': ['سطر A ثم سطر B: 1,2,3', s => { const [a, b] = s.trim().split('\n').map(nums), len = v => Math.hypot(...v), dot = a.reduce((p, v, i) => p + v * b[i], 0); return '|A|=' + nf(len(a)) + '  |B|=' + nf(len(b)) + '\nA+B=(' + a.map((v, i) => nf(v + b[i])) + ')\nA·B=' + nf(dot) + '\nA×B=(' + [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]].map(nf) + ')\nθ=' + nf(Math.acos(dot / len(a) / len(b)) * 180 / Math.PI) + '°' }],
  'محدد ومعكوس مصفوفة': ['كل صف في سطر', s => { const A = s.trim().split('\n').map(nums), det = m => m.length === 1 ? m[0][0] : m[0].reduce((p, v, j) => p + (j % 2 ? -v : v) * det(m.slice(1).map(r => r.filter((_, c) => c !== j))), 0), d = det(A); if (A.length > 4) throw 0; if (!d) return 'det = 0 (مفيش معكوس)'; const inv = A.map((_, i) => solveLin(A.map((r, k) => [...r, +(k === i)]))); return 'det=' + nf(d) + '\n' + A.map((_, r) => inv.map(col => frac(col[r])).join('  ')).join('\n') }]
};
/* الرسم على السبورة: خطوط عادية، فبتوصل للطلاب وتتسجل */
function stamp(build, g = 'm' + Date.now()) {
  const out = [], L = (a, b, c, d, col = ink(), w = 3) => out.push({ c: col, w, e: false, a: 1, sh: 'line', g, p: [[a, b], [c, d]] });
  const T = (s, x, y, col = ink(), size = H / 24) => out.push({ c: col, w: size, e: false, a: 1, sh: 'text', t: String(s), g, p: [[x, y], [x, y]] });
  const P = (pts, col = ink(), w = 3) => out.push({ c: col, w, e: false, a: 1, g, p: pts });
  const A = (a, b, c, d, col = ink(), w = 4) => { L(a, b, c, d, col, w); const q = Math.atan2(d - b, c - a); for (const s of [-.45, .45]) L(c, d, c - 18 * Math.cos(q + s), d - 18 * Math.sin(q + s), col, w) };
  build({ L, T, P, A }); board.strokes.push(...out); repaint(); redraw();
}
const centre = () => [(W / 2 - view.x) / view.z, (H / 2 - view.y) / view.z];
function axes3(vec) {
  for (let i = board.strokes.length - 1; i >= 0; i--) if (board.strokes[i].g === 'ax3') board.strokes.splice(i, 1);
  stamp(({ L, T, A, P }) => {
    const [cx, cy] = centre(), u = U(), q = yaw * Math.PI / 180;
    const pr = (x, y, z) => [cx + u * (-x * Math.sin(q) + y * Math.cos(q)), cy + u * (.42 * (x * Math.cos(q) + y * Math.sin(q)) - z)];
    [['X', [1, 0, 0], '#e11d48'], ['Y', [0, 1, 0], '#15803d'], ['Z', [0, 0, 1], '#1d4ed8']].forEach(([n, d, col]) => {
      const at = k => pr(d[0] * k, d[1] * k, d[2] * k), end = at(6); A(...pr(0, 0, 0), ...end, col); T(n, end[0] + 8, end[1] - 6, col);
      for (let k = 1; k <= 5; k++) { const [x, y] = at(k); L(x - 4, y, x + 4, y, col, 3); T(k, x + 7, y + 4, col, H / 48) }
    });
    if (vec) { const [a, b, c] = vec, o = pr(0, 0, 0), e = pr(a, b, c); A(...o, ...e, '#d97706', 6); T('(' + vec.join(', ') + ')  |F|=' + nf(+Math.hypot(a, b, c).toFixed(3)), e[0] + 10, e[1], '#d97706'); [[o, pr(a, 0, 0)], [pr(a, 0, 0), pr(a, b, 0)], [pr(0, b, 0), pr(a, b, 0)], [pr(a, b, 0), e], [o, pr(a, b, 0)]].forEach(([m, n]) => L(...m, ...n, '#64748b', 2)) }
  }, 'ax3');
}
function plot(f) {
  calc(f, 1); stamp(({ P }) => { const [cx, cy] = centre(), u = U(); let s = []; for (let X = -W / 2; X <= W / 2; X += 4) { const y = calc(f, X / u); if (isFinite(y) && Math.abs(y * u) < H / 2) s.push([cx + X, cy - y * u]); else { if (s.length > 1) P(s, '#e11d48', 4); s = [] } } if (s.length > 1) P(s, '#e11d48', 4) });
}
const SHAPES = {
  'دائرة الوحدة': ({ L, T, P, A }, x, y) => { const r = U() * 4; A(x - r - 40, y, x + r + 40, y); A(x, y + r + 40, x, y - r - 40); P(Array.from({ length: 73 }, (_, i) => [x + r * Math.cos(i * Math.PI / 36), y - r * Math.sin(i * Math.PI / 36)])); [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330].forEach(d => { const c = Math.cos(d * Math.PI / 180), s = Math.sin(d * Math.PI / 180); L(x, y, x + r * c, y - r * s, '#94a3b8', 1.5); T(d + '°', x + (r + 24) * c - 14, y - (r + 24) * s + 6, ink(), H / 42) }) },
  'منقلة': ({ L, T, P }, x, y) => { const r = U() * 5, at = (d, k) => [x + k * Math.cos(d * Math.PI / 180), y - k * Math.sin(d * Math.PI / 180)]; P(Array.from({ length: 91 }, (_, i) => at(i * 2, r))); L(x - r, y, x + r, y); for (let d = 0; d <= 180; d += 5) L(...at(d, r), ...at(d, r - (d % 30 ? 12 : 26)), ink(), 2); for (let d = 0; d <= 180; d += 30) { const [a, b] = at(d, r - 55); T(d, a - 14, b, ink(), H / 36) } },
  'مسطرة': ({ L, T }, x, y) => { const u = U(), a = x - u * 6; L(a, y, a + u * 12, y); for (let i = 0; i <= 60; i++) L(a + i * u / 5, y, a + i * u / 5, y + (i % 5 ? 10 : 22), ink(), 2); for (let i = 0; i <= 12; i++) T(i, a + i * u - 6, y + 50, ink(), H / 40) },
  'مثلث قائم': ({ L, T }, x, y) => { L(x - 150, y + 100, x + 150, y + 100); L(x - 150, y + 100, x - 150, y - 120); L(x - 150, y - 120, x + 150, y + 100); L(x - 150, y + 70, x - 120, y + 70); L(x - 120, y + 70, x - 120, y + 100); T('A', x - 180, y - 120); T('B', x - 180, y + 130); T('C', x + 160, y + 130) },
  'كمرة ودعامات': ({ L, A, T }, x, y) => { L(x - 300, y, x + 300, y, ink(), 10); for (const s of [-300, 300]) { L(x + s, y + 6, x + s - 30, y + 55); L(x + s, y + 6, x + s + 30, y + 55); L(x + s - 40, y + 55, x + s + 40, y + 55) } A(x, y - 130, x, y - 8, '#e11d48'); T('P', x + 10, y - 110, '#e11d48'); A(x - 300, y + 140, x - 300, y + 65, '#1d4ed8'); A(x + 300, y + 140, x + 300, y + 65, '#1d4ed8'); T('R₁', x - 290, y + 135); T('R₂', x + 310, y + 135) },
  'مستوى مائل': ({ L, A, T }, x, y) => { L(x - 250, y + 130, x + 250, y + 130); L(x - 250, y + 130, x + 250, y - 110); L(x + 250, y - 110, x + 250, y + 130); A(x, y, x, y + 115, '#e11d48'); T('W', x + 10, y + 100, '#e11d48'); A(x, y, x - 55, y - 114, '#1d4ed8'); T('N', x - 80, y - 110, '#1d4ed8'); A(x, y, x + 104, y - 50, '#15803d'); T('F', x + 110, y - 55, '#15803d'); T('θ', x - 160, y + 122) }
};
async function needBoard() { if (source() !== 'board') await setSource('board') }
function placeAt(n, fn, hint) { mPick = { n, fn, pts: [] }; mClose(); toast(hint) }
const mClose = () => mPanel && (mPanel.style.display = 'none');
async function notebook() {
  docCam = !docCam;
  if (docCam) { try { const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } } }); if (cam) cam.getTracks().forEach(t => t.stop()); cam = s; mix.facing = 'environment'; camV.srcObject = s; await camV.play().catch(() => { }) } catch (e) { docCam = false; return toast('ماقدرتش أفتح الكاميرا') } }
  await setSource('cam'); toast(docCam ? '📓 وضع الكراسة: صورة كاملة وواضحة' : 'رجعنا للكاميرا العادية'); mClose();
}
const KEYS = ['STO', 'S⇔D', '°\'"', 'DEG', 'M+', '📌', 'sin(', 'cos(', 'tan(', 'asin(', 'acos(', 'atan(', 'sinh(', 'cosh(', 'tanh(', 'log(', 'ln(', 'exp(', '√(', '∛(', '²', '³', '^', '^(-1)', '!', '%', 'nCr', 'nPr', 'abs(', 'Ran#', 'A', 'B', 'C', 'D', 'X', 'Y', 'π', 'e', 'x', 'M', '×10^', ',', '7', '8', '9', '(', ')', 'AC', '4', '5', '6', '×', '÷', '⌫', '1', '2', '3', '+', '−', 'Ans', '0', '.', '='];
function mOpen(tab) {
  if (!mPanel) { mPanel = document.createElement('div'); mPanel.id = 'mpan'; mPanel.dir = 'rtl'; stx.appendChild(mPanel) }
  mPanel.style.display = 'block';
  const head = '<div class="mh"><button data-m="t:calc">🧮 حاسبة</button><button data-m="t:adv">معادلات</button><button data-m="t:draw">📐 أدوات</button><button data-m="side">⇆</button><button data-m="x">✕</button></div>';
  if (tab === 'calc') mPanel.innerHTML = head + `<input id="mi" dir="ltr" placeholder="0"><output id="mo" dir="ltr"></output><div class="mk" dir="ltr">${KEYS.map(k => `<button data-m="k:${k}">${k === 'DEG' ? angU : k}</button>`).join('')}</div>`;
  else if (tab === 'adv') { mPanel.innerHTML = head + `<select id="mj">${Object.keys(JOBS).map(k => `<option>${k}</option>`).join('')}</select><textarea id="ma" rows="3" dir="ltr"></textarea><button class="mw" data-m="run">احسب</button><output id="mo" dir="ltr"></output><button class="mw" data-m="put">📌 اكتب الناتج على السبورة</button>`; const s = Q('#mj'), f = () => Q('#ma').placeholder = JOBS[s.value][0]; s.onchange = f; f() }
  else mPanel.innerHTML = head + `<div class="mg">${Object.keys(SHAPES).map(k => `<button data-m="s:${k}">${k}</button>`).join('')}<button data-m="vec">↗ قوة / متجه</button><button data-m="txt">🔤 كتابة</button><button data-m="grid">▦ ورق مربعات</button><button data-m="axes">✛ محاور XY</button><button data-m="nb">📓 عرض كراسة</button></div>
  <b>محاور ثلاثية الأبعاد</b><label>لف المحاور <input id="my" type="range" min="0" max="90" value="${yaw}"></label><input id="mv" dir="ltr" placeholder="المتجه: 3,4,5 (اختياري)"><button class="mw" data-m="3d">ارسم 3D</button>
  <b>رسم دالة</b><input id="mf" dir="ltr" placeholder="x^2 - 3"><button class="mw" data-m="plot">ارسم الدالة</button>`;
}
async function mAct(m) {
  const [a, v] = [m.split(':')[0], m.slice(m.indexOf(':') + 1)];
  try {
    if (a === 'side') return void mPanel.classList.toggle('side'); if (a === 'x') return mClose(); if (a === 't') return mOpen(v);
    if (a === 'k') { const i = Q('#mi'), o = Q('#mo'); lastKey = v;
      if (v === 'STO') { sto = true; toast('اختار حرف A..Y') }
      else if (sto && v in V) { V[v] = calc(i.value || 'Ans'); sto = false; o.value = v + ' = ' + nf(V[v]) }
      else if (v === '°\'"') o.value = dms(ans)
      else if (v === 'AC') i.value = o.value = ''; else if (v === '⌫') i.value = i.value.slice(0, -1);
      else if (v === '=') { ans = calc(i.value); o.value = nf(ans) }
      else if (v === 'S⇔D') o.value = o.value.includes('/') ? nf(ans) : frac(ans)
      else if (v === 'M+') { memo += calc(i.value || 'Ans'); toast('M = ' + nf(memo)) }
      else if (v === 'DEG' || v === angU) { angU = { DEG: 'RAD', RAD: 'GRA', GRA: 'DEG' }[angU]; mPanel.querySelector('[data-m="k:DEG"]').textContent = angU }
      else if (v === '📌') { if (o.value) { const s = i.value + ' = ' + o.value; placeAt(1, ([p]) => stamp(({ T }) => T(s, ...p)), 'المس مكان الكتابة على السبورة'); await needBoard() } }
      else i.value += v; return }
    if (a === 'run') return void (Q('#mo').value = JOBS[Q('#mj').value][1](Q('#ma').value));
    if (a === 'put') { const lines = Q('#mo').value.split('\n'); if (!lines[0]) return; placeAt(1, ([[x, y]]) => stamp(({ T }) => lines.forEach((s, i) => T(s, x, y + i * H / 18))), 'المس مكان الكتابة'); return needBoard() }
    if (a === 'nb') return notebook();
    await needBoard();
    if (a === 's') { stamp(t => SHAPES[v](t, ...centre())); mClose() }
    else if (a === 'vec') placeAt(2, ([p, q]) => stamp(({ A }) => A(...p, ...q, '#e11d48', 5)), 'المس بداية المتجه ثم نهايته');
    else if (a === 'txt') { const s = prompt('اكتب النص أو القانون:'); if (s) placeAt(1, ([p]) => stamp(({ T }) => T(s, ...p)), 'المس مكان الكتابة') }
    else if (a === 'grid' || a === 'axes') { mathPaper(a); mClose() }
    else if (a === '3d') { const s = Q('#mv').value.trim(); yaw = +Q('#my').value; axes3(s ? nums(s) : null); mClose() }
    else if (a === 'plot') { plot(Q('#mf').value); mClose() }
  } catch (e) { const o = Q('#mo'); if (o) o.value = 'ERROR'; else toast('راجع اللي كتبته') }
}
document.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) mAct(b.dataset.m) });
document.head.insertAdjacentHTML('beforeend', `<style>#mpan{position:fixed;left:8px;right:8px;bottom:8px;max-width:420px;margin-inline:auto;max-height:80vh;overflow:auto;z-index:100300;background:#1a1d24;color:#fff;border-radius:18px;padding:10px;box-shadow:0 20px 50px #000a}
#mpan button,#mpan input:not([type=range]),#mpan textarea,#mpan select{border:0;border-radius:10px;padding:9px 6px;background:#2b303b;color:#fff;font-size:.9rem}#mpan input,#mpan textarea,#mpan select,#mpan output,.mw{width:100%;box-sizing:border-box;margin-top:6px}
#mpan output{display:block;background:#dbe7d3;color:#111;border-radius:10px;padding:8px;min-height:24px;white-space:pre-wrap;font:700 1.1rem monospace}#mpan b,#mpan label{display:block;margin-top:10px}.mh,.mk,.mg{display:grid;gap:6px;margin-top:6px}.mh{grid-template-columns:repeat(3,1fr) 36px 36px}.mk{grid-template-columns:repeat(6,1fr)}.mg{grid-template-columns:repeat(2,1fr)}#mpan .mw{background:#2d8cff}.stx.bm .tb{overflow-x:auto}</style>`);

/* ---------- باقي أوضاع 991 + الحاسبة للطلاب + تحريك الـ PDF ---------- */
let lastKey = '', sto = false, pgDrag = false, pgLast = null, calSig = '', calAt = 0;
const cx2 = s => { const m = s.replace(/\s/g, '').match(/^([+-]?[\d.]+(?![\d.i]))?([+-]?[\d.]*i)?$/); if (!m || !s.trim()) throw 0; const b = m[2] ? m[2].slice(0, -1) : '0'; return [+(m[1] || 0), +(b === '' || b === '+' ? 1 : b === '-' ? -1 : b)] };
const cs = ([a, b]) => nf(a) + (b < 0 ? ' − ' : ' + ') + nf(Math.abs(b)) + 'i';
const lines = s => s.trim().split('\n'), R2D = 180 / Math.PI;
Object.assign(JOBS, {
  'أعداد مركبة CMPLX': ['z1 في سطر و z2 في سطر: 3+4i', s => lines(s).map(cx2).reduce((o, z, n, a) => { o.push('|z' + (n + 1) + '|=' + nf(Math.hypot(...z)) + ' ∠' + nf(Math.atan2(z[1], z[0]) * R2D) + '°'); if (n === 1) { const [p, q] = a[0], [c, d] = z, m = c * c + d * d; o.push('z1+z2=' + cs([p + c, q + d]), 'z1−z2=' + cs([p - c, q - d]), 'z1×z2=' + cs([p * c - q * d, p * d + q * c]), 'z1÷z2=' + cs([(p * c + q * d) / m, (q * c - p * d) / m])) } return o }, []).join('\n')],
  'أنظمة العد BASE-N': ['العدد,الأساس  مثال: FF,16 (سطرين للمنطق)', s => { const v = lines(s).map(l => { const [n, b] = l.split(','), r = parseInt(n, +b || 10); if (isNaN(r)) throw 0; return r }), show = n => 'DEC ' + n + '  HEX ' + n.toString(16).toUpperCase() + '\nBIN ' + n.toString(2) + '  OCT ' + n.toString(8); return v.length < 2 ? show(v[0]) : 'AND: ' + show(v[0] & v[1]) + '\nOR: ' + show(v[0] | v[1]) + '\nXOR: ' + show(v[0] ^ v[1]) }],
  'SOLVE حل معادلة': ['مثال: x^2=2x+3 وفي سطر تاني قيمة بداية', s => { const [eq, g] = lines(s), [l, r = '0'] = eq.split('='), f = x => calc(l, x) - calc(r, x); let x = g ? calc(g) : 1; for (let i = 0; i < 100; i++) { const d = (f(x + 1e-6) - f(x - 1e-6)) / 2e-6; if (!d) x += .1; else x -= f(x) / d } if (!(Math.abs(f(x)) < 1e-6)) throw 0; return 'x = ' + nf(x) }],
  'CALC تعويض': ['المقدار: A^2+B وفي سطر تاني A=3,B=1', s => { const [e, v] = lines(s), old = { ...V }; (v || '').split(',').forEach(p => { const [k, n] = p.split('='); if (n) V[k.trim().toUpperCase()] = calc(n) }); const r = calc(e, V.X); Object.assign(V, old); return '= ' + nf(r) }],
  'متباينة تربيعية INEQ': ['a,b,c ثم في سطر تاني > أو <', s => { const [c1, op = '>'] = lines(s); let [a, b, c] = nums(c1), gt = op.includes('>'); if (a < 0) { a = -a; b = -b; c = -c; gt = !gt } const D = b * b - 4 * a * c; if (D < 0) return gt ? 'كل الأعداد الحقيقية' : 'لا يوجد حل'; const p = nf((-b - Math.sqrt(D)) / (2 * a)), q = nf((-b + Math.sqrt(D)) / (2 * a)), e = op.includes('=') ? '≤' : '<'; return gt ? 'x ' + e + ' ' + p + '  أو  ' + q + ' ' + e + ' x' : p + ' ' + e + ' x ' + e + ' ' + q }],
  'Pol / Rec تحليل قوى': ['pol ثم x,y  أو  rec ثم r,θ', s => { const [m, v] = lines(s), [a, b] = nums(v); return m.trim() === 'rec' ? 'x=' + nf(a * Math.cos(b / R2D)) + '\ny=' + nf(a * Math.sin(b / R2D)) : 'r=' + nf(Math.hypot(a, b)) + '\nθ=' + nf(Math.atan2(b, a) * R2D) + '°' }],
  'نسبة RATIO': ['a,b,d  (a:b = X:d)', s => { const [a, b, d] = nums(s); return 'X = ' + nf(a * d / b) }],
  'توزيع طبيعي DIST': ['x, المتوسط, الانحراف المعياري', s => { const [x, m, sd] = nums(s), z = (x - m) / sd; let t = 0; const h = Math.abs(z) / 1000; for (let i = 0; i < 1000; i++) t += Math.exp(-(((i + .5) * h) ** 2) / 2) * h; t /= Math.sqrt(2 * Math.PI); return 'z=' + nf(z) + '\nP(X<x)=' + (.5 + Math.sign(z) * t).toFixed(6) }],
  'ثوابت CONST': ['اكتب: g أو G أو c أو h أو e أو NA', s => { const k = { g: '9.80665 m/s²', G: '6.6743e-11', c: '299792458 m/s', h: '6.62607015e-34', e: '1.602176634e-19 C', NA: '6.02214076e23' }[s.trim()]; if (!k) throw 0; return k }],
  'تحويلات CONV': ['القيمة ثم: in-cm, ft-m, lb-kg, kgf-N, km/h-m/s', s => { const [v, u] = lines(s), k = { 'in-cm': 2.54, 'ft-m': .3048, 'lb-kg': .45359237, 'kgf-N': 9.80665, 'km/h-m/s': 1 / 3.6 }, key = u.trim(), inv = key.split('-').reverse().join('-'), f = k[key] || 1 / k[inv]; if (!f) throw 0; return nf(calc(v) * f) }]
});
const dms = v => { const a = Math.abs(v), d = Math.floor(a), m = Math.floor((a - d) * 60); return (v < 0 ? '-' : '') + d + '° ' + m + "' " + nf((a - d - m / 60) * 3600) + '"' };
function calState() {
  if (!mPanel || mPanel.style.display === 'none' || !Q('#mo')) return null;
  const j = Q('#mj'); return { a: angU, k: lastKey, m: j ? j.value : '', e: j ? Q('#ma').value : Q('#mi').value, r: Q('#mo').value };
}
setInterval(() => {
  if (!running || !hws || hws.readyState !== 1) return;
  const x = { cal: calState(), pg: pages[pi].t || null }, sig = JSON.stringify(x);
  if (sig !== calSig || Date.now() - calAt > 3000) { if (sig !== calSig) redraw(); calSig = sig; calAt = Date.now(); hsend({ t: 'ink', x }) }
  const bar = Q('#pgbar'); if (bar) bar.style.display = source() === 'board' && pages[pi].img && !calState() ? 'flex' : 'none';
}, 200);
function calView(c) {
  let b = Q('#lvcal'); if (!c) { if (b) b.remove(); return }
  if (!b) { b = document.createElement('div'); b.id = 'lvcal'; b.dir = 'ltr'; Q('#lvst').appendChild(b) }
  b.innerHTML = `<small>fx-991 · ${esc(c.a)} ${esc(c.m)}</small><p>${esc(c.e) || '0'}</p><h4>${esc(c.r)}</h4>` + (c.m ? '' : `<div>${KEYS.map(k => `<i class="${k === c.k ? 'on' : ''}">${k === 'DEG' ? esc(c.a) : k}</i>`).join('')}</div>`);
}
/* تكبير وتحريك صفحة الـ PDF لوحدها */
function pgSet(s, x, y) { pages[pi].t = [Math.max(.3, Math.min(3, s)), Math.max(-2, Math.min(1, x)), Math.max(-2, Math.min(1, y))]; redraw() }
function pgAct(a) {
  const p = pages[pi], [s, x, y] = p.t || [1, 0, 0];
  if (a === 'in' || a === 'out') { const n = s * (a === 'in' ? 1.15 : 1 / 1.15); pgSet(n, x - (n - s) / 2, y - (n - s) / 2) }
  else if (a === 'R' || a === 'L') { const w = p.ar || 1, n = Math.min(1, .5 / w), side = (a === 'R' ? 1 : -1) * (.5 - w * n / 2); pgSet(n, (1 - n) / 2 + side, (1 - n) / 2) }
  else if (a === 'hand') { pgDrag = !pgDrag; Q('#pgbar [data-p=hand]').classList.toggle('on', pgDrag); toast(pgDrag ? '✋ اسحب الصفحة بصباعك' : '✏️ رجعت للقلم') }
  else { p.t = null; redraw() }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-p]'); if (b) pgAct(b.dataset.p);
  if (stx && !Q('#pgbar')) stx.insertAdjacentHTML('beforeend', `<div id="pgbar" dir="rtl" style="display:none">${[['in', '➕'], ['out', '➖'], ['R', 'يمين ▶'], ['L', '◀ شمال'], ['hand', '✋'], ['fit', '⤢']].map(x => `<button type="button" data-p="${x[0]}">${x[1]}</button>`).join('')}</div>`);
});
document.head.insertAdjacentHTML('beforeend', `<style>#pgbar{position:fixed;left:50%;transform:translateX(-50%);bottom:12px;z-index:10002;gap:4px;padding:6px;border-radius:16px;background:#1a1d24ee;white-space:nowrap}#pgbar button{border:0;border-radius:10px;padding:10px;background:#2b303b;color:#fff}#pgbar button.on{background:#ffc933;color:#111}
#mpan.side{right:auto;width:min(340px,60vw)}
#lvcal{position:absolute;top:8px;left:8px;width:min(250px,62vw);z-index:6;background:#1a1d24;color:#fff;border-radius:14px;padding:8px;pointer-events:none;box-shadow:0 10px 30px #0008}#lvcal p,#lvcal h4{margin:4px 0;background:#dbe7d3;color:#111;border-radius:6px;padding:3px 6px;font:700 .9rem monospace;white-space:pre-wrap;word-break:break-all}#lvcal h4{text-align:right}#lvcal div{display:grid;grid-template-columns:repeat(6,1fr);gap:2px}#lvcal i{font-style:normal;font-size:.55rem;text-align:center;background:#2b303b;border-radius:4px;padding:3px 0}#lvcal i.on{background:#ffc933;color:#111}</style>`);

/* ---------- شكل الحاسبة الحديث + نتيجة فورية + سجل ---------- */
let hist = [];
const kc = k => /^[0-9.]$/.test(k) ? 'n' : /^[×÷+−]$/.test(k) || k === 'Ans' || k === '(' || k === ')' ? 'o' : k === 'AC' || k === '⌫' ? 'd' : k === '=' ? 'q' : 'f';
function preview() {
  const i = Q('#mi'), p = Q('#mpv'); if (!i || !p) return;
  try { p.textContent = i.value && !i.value.includes('Ran#') ? '≈ ' + nf(calc(i.value)) : '' } catch (e) { p.textContent = '' }
}
const open0 = mOpen, act0 = mAct, state0 = calState, view0 = calView;
mOpen = tab => {
  open0(tab); if (tab !== 'calc') return;
  const i = Q('#mi'); i.inputMode = 'none'; i.oninput = preview;
  i.insertAdjacentHTML('beforebegin', '<div id="mh" dir="ltr"></div>'); i.insertAdjacentHTML('afterend', '<div id="mpv" dir="ltr"></div>');
  mPanel.querySelectorAll('.mk button').forEach(b => b.className = kc(b.dataset.m.slice(2)));
  Q('#mh').textContent = hist.join('\n');
};
mAct = async m => {
  await act0(m);
  if (m === 'k:=') { const i = Q('#mi'), o = Q('#mo'); if (i && o.value && o.value !== 'ERROR') { hist = [...hist, i.value + ' = ' + o.value].slice(-3); Q('#mh').textContent = hist.join('\n') } }
  if (m.startsWith('k:')) preview();
};
calState = () => { const c = state0(); if (c && !c.m) { c.p = Q('#mpv') ? Q('#mpv').textContent : ''; c.h = hist.slice(-2).join('\n') } return c };
calView = c => {
  view0(c); const b = Q('#lvcal'); if (!b || !c || c.m) return;
  b.querySelector('p').insertAdjacentHTML('beforebegin', `<small class="h">${esc(c.h || '')}</small>`);
  if (!c.r && c.p) b.querySelector('h4').textContent = c.p;
  b.querySelectorAll('i').forEach((e, n) => e.classList.add(kc(KEYS[n])));
};
/* زرار الحاسبة ظاهر طول البث: كاميرا أو شاشة أو سبورة */
setInterval(() => {
  if (!stx) return; let f = Q('#mfab');
  if (!f) { f = document.createElement('button'); f.id = 'mfab'; f.type = 'button'; f.textContent = '🧮'; f.setAttribute('aria-label', 'الآلة الحاسبة'); f.onclick = () => mPanel && mPanel.style.display !== 'none' ? mClose() : mOpen('calc'); stx.appendChild(f) }
  f.style.display = running ? '' : 'none';
}, 500);
document.head.insertAdjacentHTML('beforeend', `<style>
#mfab{position:fixed;right:10px;bottom:210px;z-index:100250;width:56px;height:56px;border-radius:18px;border:0;font-size:1.6rem;background:linear-gradient(135deg,#22d3ee,#6366f1);box-shadow:0 8px 24px #6366f199}
#mpan{background:linear-gradient(160deg,#151a2e,#0b0e1a);border:1px solid #6366f166;border-radius:24px}
#mpan #mh,#lvcal .h{display:block;white-space:pre-wrap;color:#8b93b8;font:.75rem monospace;text-align:right}
#mpan #mi,#mpan #mo{background:#07101f;color:#e6fbff;border:1px solid #22d3ee55;border-radius:12px;font-family:monospace;text-align:right}
#mpan #mo{font-size:1.6rem;color:#5eead4}#mpv{color:#8b93b8;text-align:right;min-height:18px;font:.85rem monospace}
#mpan .mk button{padding:8px 0;font-weight:700;box-shadow:0 3px 0 #0006}#mpan .mk button:active{transform:translateY(2px);box-shadow:none;filter:brightness(1.5)}
#mpan .mk .f{font-size:.75rem;background:#252c4a;color:#c7d2fe}#mpan .mk .n{font-size:1.15rem;background:#e8ecf8;color:#0b0e1a}#mpan .mk .o{background:#4f46e5}#mpan .mk .d{background:#f97316}#mpan .mk .q{grid-column:span 4;background:linear-gradient(90deg,#06b6d4,#6366f1);font-size:1.3rem}
#lvcal{width:min(290px,72vw);background:#0b0e1af2;border:1px solid #6366f188}#lvcal p,#lvcal h4{background:#07101f;color:#5eead4}
#lvcal i.n{background:#e8ecf8;color:#0b0e1a}#lvcal i.o{background:#4f46e5}#lvcal i.d{background:#f97316}#lvcal i.q{grid-column:span 4;background:#06b6d4}#lvcal i.on{background:#ffc933;color:#111;transform:scale(1.25)}
</style>`);

/* ---------- سرعة على التابلت: إيقاف الصفحة اللي ورا الاستوديو + تأثيرات أخف ---------- */
setInterval(() => document.documentElement.classList.toggle('lvbusy', !!((stx && stx.classList.contains('on')) || (ov && ov.classList.contains('on')))), 500);
document.head.insertAdjacentHTML('beforeend', `<style>html.lvbusy #main,html.lvbusy canvas#cv{display:none!important}
@media (pointer:coarse){*,*::before,*::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}.wtbg,.lvsy{display:none!important}}</style>`);

/* ---------- المشرف يكتب على السبورة + صور الطلاب ---------- */
let modPen = false, modStroke = null, imgQ = [];
const sm0 = sMsg, hm0 = hMsg;
sMsg = m => { if (m.t === 'imgres') return toast(m.ok ? '✅ صورتك اتعرضت على السبورة' : 'المعلم ما وافقش على عرض الصورة'); return sm0(m) };
hMsg = async m => {
  if (m.t === 'draw') { if (!board.ink && source() !== 'board') await setSource('board'); board.strokes.push({ c: '#e11d48', w: 4 * W / 960, e: false, a: 1, p: m.s.p }); repaint(); return redraw() }
  if (m.t === 'img') { if (imgQ.length < 10) imgQ.push(m); return imgAsk() }
  return hm0(m);
};
function imgAsk() {
  if (Q('#lvimg') || !imgQ.length) return; const m = imgQ.shift(), d = document.createElement('div'); d.id = 'lvimg';
  d.innerHTML = `<b>🖼️ صورة من ${esc(first(m.name))}</b><img alt=""><div><button type="button" data-ok="1">✅ اعرضها</button><button type="button">❌ ارفض</button></div>`;
  d.querySelector('img').src = m.d; stx.appendChild(d);
  d.onclick = async e => {
    const b = e.target.closest('button'); if (!b) return; d.remove(); const ok = !!b.dataset.ok;
    if (ok) { const bm = await createImageBitmap(await (await fetch(m.d)).blob()).catch(() => null); if (bm) { if (source() !== 'board') await setSource('board'); const p = { s: [], img: null, jpg: null }; pages.push(p); setImage(p, bm, bm.width, bm.height); showPage(pages.length - 1) } }
    hsend({ t: 'imgres', to: m.id, ok }); imgAsk();
  };
}
function sendImg() {
  const f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*';
  f.onchange = async () => { try { const b = await createImageBitmap(f.files[0]), k = Math.min(1, 1280 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = b.width * k; c.height = b.height * k; c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); if (ws && ws.readyState === 1) { ws.send(JSON.stringify({ t: 'img', d: c.toDataURL('image/jpeg', .7) })); toast('📤 الصورة راحت للمعلم') } } catch (e) { toast('ماقدرتش أقرا الصورة') } }; f.click();
}
function world(e) { const r = vcv.getBoundingClientRect(), k = Math.min(r.width / PW, r.height / PH), [z, px, py] = vink.v; const x = (e.clientX - r.left - (r.width - PW * k) / 2) / k, y = (e.clientY - r.top - (r.height - PH * k) / 2) / k; return { c: [x, y], w: [Math.round((x / 1.5 - px) / z), Math.round((y / 1.5 - py) / z)] } }
['pointerdown', 'pointermove', 'pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, e => {
  if (!modPen || !isMod || !vcv || (t === 'pointerdown' ? e.target !== vcv : !modStroke || e.pointerId !== modStroke.id)) return;
  e.preventDefault(); e.stopPropagation(); const n = world(e);
  if (t === 'pointerdown') modStroke = { id: e.pointerId, p: [n.w], l: n.c };
  else if (t === 'pointermove') { const x = vcv.getContext('2d'); x.strokeStyle = '#e11d48'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(...modStroke.l); x.lineTo(...n.c); x.stroke(); modStroke.l = n.c; if (modStroke.p.length < 1400) modStroke.p.push(n.w) }
  else { ws && ws.send(JSON.stringify({ t: 'draw', s: { p: modStroke.p } })); modStroke = null }
}, true));
/* أزرار الطالب + التنقل بين صفحات الـ PDF */
setInterval(() => {
  const ct = Q('#lvct');
  if (ct && !Q('#lvimgb')) { const b = document.createElement('button'); b.id = 'lvimgb'; b.type = 'button'; b.textContent = '📷'; b.title = 'ابعت صورة'; b.onclick = sendImg; const p = document.createElement('button'); p.id = 'lvpen'; p.type = 'button'; p.textContent = '✏️'; p.title = 'اكتب على السبورة'; p.onclick = () => { modPen = !modPen; p.classList.toggle('on', modPen); if (modPen) zoom(1) }; ct.append(b, p) }
  const pn = Q('#lvpen'); if (pn) pn.style.display = isMod ? '' : 'none';
  const bar = Q('#pgbar'); if (!bar) return;
  if (!Q('#pgn2')) bar.insertAdjacentHTML('afterbegin', '<button type="button" data-s2="prev">▶</button><button type="button" id="pgn2" data-s2="go"></button><button type="button" data-s2="next">◀</button>');
  Q('#pgn2').textContent = (pi + 1) + '/' + pages.length;
}, 300);
function goPage(i) { if (i >= 0 && i < pages.length && i !== pi) showPage(i) }
document.addEventListener('click', e => { const b = e.target.closest('[data-s2]'); if (!b) return; const k = b.dataset.s2; if (k === 'go') { const n = +prompt('روح لصفحة رقم (1 - ' + pages.length + '):'); if (n) goPage(Math.round(n) - 1) } else goPage(pi + (k === 'next' ? 1 : -1)) });
document.addEventListener('keydown', e => { if (!running || /INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'ArrowLeft' || e.key === 'PageDown') goPage(pi + 1); else if (e.key === 'ArrowRight' || e.key === 'PageUp') goPage(pi - 1) });
document.head.insertAdjacentHTML('beforeend', `<style>
/* ---- شريط وقائمة الإشعارات ---- */
.lvnews{margin:14px 0}
.lvnews .nbar{width:100%;display:flex;align-items:center;gap:14px;padding:14px 16px;border:0;border-radius:24px;cursor:pointer;text-align:start;color:#fff;background:linear-gradient(120deg,#1d2466,#4a35b8 60%,#0e7490);box-shadow:0 14px 30px #2b2a8a55,inset 0 0 0 1px #ffffff26;font-family:inherit;transition:transform .15s}
.lvnews .nbar:active{transform:scale(.98)}
.nbell{position:relative;flex:none;width:52px;height:52px;border-radius:18px;display:grid;place-items:center;font-size:1.6rem;background:linear-gradient(135deg,#ffd76a,#ff8a5c);box-shadow:0 8px 18px #ff8a5c66}
.nbell b:not(:empty){position:absolute;top:-6px;inset-inline-end:-6px;min-width:22px;height:22px;box-sizing:border-box;padding:0 6px;border-radius:99px;display:grid;place-items:center;background:#ff2e63;color:#fff;font-size:.75rem;border:2px solid #fff}
.nbar.new .nbell{animation:nring 2.4s ease-in-out infinite;transform-origin:50% 15%}@keyframes nring{0%,70%,100%{rotate:0deg}76%{rotate:13deg}82%{rotate:-11deg}88%{rotate:7deg}94%{rotate:-3deg}}
.ntx{flex:1;min-width:0;display:grid;line-height:1.6}.ntx strong{font:700 1.08rem 'Readex Pro',Tahoma,sans-serif}.ntx small{opacity:.8;font-size:.84rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ngo{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#ffffff22;font-size:1.4rem;line-height:1}
#lvnsheet{position:fixed;inset:0;z-index:10500;display:flex;align-items:flex-end;justify-content:center;background:#060a22b8;direction:rtl}
#lvnsheet .np{width:100%;max-width:560px;height:82vh;height:82dvh;display:flex;flex-direction:column;border-radius:30px 30px 0 0;background:#10163a;color:#fff;box-shadow:0 -20px 60px #0009;animation:nup .32s cubic-bezier(.2,.9,.3,1.1);overflow:hidden}
@media(min-width:700px){#lvnsheet{align-items:center}#lvnsheet .np{border-radius:30px;height:min(78vh,720px)}}
@keyframes nup{from{opacity:0;translate:0 60px}}
#lvnsheet header{display:flex;align-items:center;gap:10px;padding:18px 20px;background:linear-gradient(120deg,#1d2466,#4a35b8 60%,#0e7490)}#lvnsheet header b{flex:1;font:700 1.2rem 'Readex Pro',Tahoma,sans-serif}
#lvnsheet .x{width:38px;height:38px;border:0;border-radius:50%;background:#ffffff26;color:#fff;cursor:pointer;font-size:1rem}
#lvnsheet .on{margin:12px 14px 0;padding:12px;border:0;border-radius:16px;background:#ffc933;color:#1a1300;font-weight:700;cursor:pointer}
#lvnsheet .nl{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:6px 14px calc(18px + env(safe-area-inset-bottom,0px))}
#lvnsheet h4{margin:14px 6px 8px;font-size:.82rem;opacity:.6}
#lvnsheet a{--c:#7c6cff;display:flex;gap:12px;align-items:flex-start;margin-bottom:10px;padding:14px;border-radius:20px;background:#ffffff0d;border:1px solid #ffffff14;color:#fff;text-decoration:none;animation:nin .35s ease both;animation-delay:calc(var(--i) * 40ms)}
@keyframes nin{from{opacity:0;translate:0 12px}}
#lvnsheet a.un{background:color-mix(in srgb,var(--c) 18%,transparent);border-color:color-mix(in srgb,var(--c) 55%,transparent)}
#lvnsheet a>i{flex:none;width:46px;height:46px;border-radius:15px;display:grid;place-items:center;font-style:normal;font-size:1.35rem;background:linear-gradient(140deg,var(--c),color-mix(in srgb,var(--c) 55%,#10163a))}
#lvnsheet a>span{flex:1;min-width:0;display:grid;gap:2px;line-height:1.65}#lvnsheet strong{font-size:.98rem}#lvnsheet em{font-style:normal;font-size:.88rem;opacity:.82;white-space:pre-line;overflow-wrap:anywhere}#lvnsheet small{font-size:.74rem;color:#8fe9ff}
#lvnsheet .k-lec{--c:#3b82f6}#lvnsheet .k-file{--c:#14b8a6}#lvnsheet .k-quiz{--c:#a855f7}#lvnsheet .k-grade{--c:#22c55e}#lvnsheet .k-live,#lvnsheet .k-warn,#lvnsheet .k-rem{--c:#f43f5e}#lvnsheet .k-ann,#lvnsheet .k-ad,#lvnsheet .k-imp{--c:#f59e0b}
#lvnsheet .none{text-align:center;opacity:.7;margin-top:60px}#lvnsheet .none i{display:block;font-size:3rem;font-style:normal}
@media(prefers-reduced-motion:reduce){.nbar.new .nbell,#lvnsheet .np,#lvnsheet a{animation:none}}

.myrec{display:block;width:100%;margin:14px 0}
#lvall{position:fixed;inset:0;z-index:9500;overflow:auto;background:#0b1020;color:#fff;padding:12px;direction:rtl}#lvall header,#lvall p{display:flex;gap:10px;align-items:center;max-width:640px;margin:0 auto 10px}#lvall p{background:#1a2038;border-radius:14px;padding:12px}#lvall a{flex:1;color:#fff;text-decoration:none}#lvall small{display:block;opacity:.6}#lvall button{border:0;border-radius:10px;padding:8px 12px}
#lvimg{position:fixed;inset:auto 12px 100px;margin:auto;max-width:360px;z-index:100400;background:#151a2e;color:#fff;border-radius:18px;padding:12px;text-align:center}#lvimg img{width:100%;max-height:40vh;object-fit:contain;margin:8px 0}#lvimg button{border:0;border-radius:99px;padding:10px 18px;margin:0 4px}
.stx .sthd,.lvov .lvbar{background:linear-gradient(100deg,#111936,#312e81,#0e7490)!important}.stx .zbar,.lvov .lvct{background:#0b0e1aee!important;border-top:1px solid #6366f155}.stx .zbar button,.lvct button{border-radius:16px!important;background:#1c2340}.lvchip{box-shadow:0 0 16px #ff386099}
</style>`);

/* زرار الحاضرين: اختيار المشرف من الطلاب */
setInterval(() => {
  if (!stx) return; let f = Q('#pfab');
  if (!f) { f = document.createElement('button'); f.id = 'pfab'; f.type = 'button'; f.textContent = '👥'; f.setAttribute('aria-label', 'الحاضرين والمشرف'); f.onclick = () => { const c = stx.querySelector('[data-z=chat]'); if (c) c.click() }; stx.appendChild(f) }
  f.style.display = running ? '' : 'none';
}, 500);
document.head.insertAdjacentHTML('beforeend', `<style>#pfab{position:fixed;right:10px;bottom:276px;z-index:100250;width:56px;height:56px;border-radius:18px;border:0;font-size:1.5rem;background:#312e81;color:#fff}
html body .stx .stside.zopen>.stfn{display:flex!important;max-height:22vh;flex:none}</style>`);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { loadNews(); pollNotices(); pushGate() } });
})();
document.head.insertAdjacentHTML('beforeend', '<style>.lvct{flex-wrap:wrap;justify-content:center;row-gap:6px;left:0!important;right:0!important;width:auto!important;transform:none!important}</style>');

document.head.insertAdjacentHTML('beforeend', `<style id="v12">
/* السبورة بملء الشاشة بالكامل — من غير جوانب سودا */
.stx{--ar:16/9}
.stx .stpv{aspect-ratio:var(--ar)!important}
.stx .ststage.big{position:fixed!important;inset:0!important;z-index:50;border-radius:0!important;display:block!important;padding:0!important;background:#000}
.stx .ststage.big .stpv{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;aspect-ratio:auto!important;border-radius:0!important;max-width:none!important}
.stx .ststage.big .stpv canvas{width:100%!important;height:100%!important}
.stx .ststage.big .cnt{inset-inline-start:auto;inset-inline-end:64px;top:10px}
/* المربعات */
.strail{position:absolute;inset-inline-start:8px;top:8px;transform:none;z-index:6;display:block}
.sq{width:46px;height:46px;border-radius:10px;border:2px solid #fff;background:#0b1240;color:#fff;font-size:1.25rem;display:grid;place-items:center;padding:0;cursor:pointer;box-shadow:0 4px 14px #0007;line-height:1;transition:transform .12s}
.sq.on{outline:4px solid #ffc933;outline-offset:1px;transform:scale(1.07)}
.sq.er{background:#fff;color:#111}
.strail .sq.tg{width:52px;height:52px;font-size:1.5rem;background:#ffc933;color:#111;border-color:#111}
.stx .stpens{position:absolute;inset-inline-start:8px;top:68px;transform:none!important;display:none!important;flex-direction:column;gap:8px;padding:8px;border-radius:14px;background:#0b1240ee;width:auto;z-index:6;max-height:calc(100dvh - 150px);overflow:auto;grid-template-columns:none}
.stx .ststage.sqo .stpens{display:flex!important}
.sqrow{display:flex;flex-wrap:wrap;gap:6px;max-width:156px}
.stx .ststage.big:not(.sqo) .sttools{display:none!important}
.stx .ststage.big .sttools{position:absolute!important;bottom:8px!important;inset-inline:8px!important;border-radius:16px;background:#0b1240ee!important;z-index:6}
.stx .ststage .stfloat{z-index:6}
.stx .ststage.big{padding-bottom:0!important}
</style>`);

document.head.insertAdjacentHTML('beforeend', `<style>
#lvB[hidden]{display:none!important}
#lvtoast{bottom:150px}
.lvov .lvw{padding:68px 14px 20px;overflow-y:auto;align-items:flex-start;background:#0a0d24;direction:rtl}
.wtbg{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.wtbg u{position:absolute;width:75vmax;height:75vmax;border-radius:50%;opacity:.55;background:radial-gradient(circle,#5b3df5,transparent 65%);top:-30vmax;right:-25vmax;animation:wtd 9s ease-in-out infinite alternate}
.wtbg u:nth-child(2){background:radial-gradient(circle,#ff2e63,transparent 65%);top:auto;bottom:-35vmax;right:auto;left:-30vmax;animation-duration:12s}
.wtbg u:nth-child(3){background:radial-gradient(circle,#00c2d1,transparent 65%);top:35%;right:55%;animation-duration:15s;opacity:.35}
@keyframes wtd{to{transform:translate(12vw,10vh) scale(1.25)}}
.wtbg em{position:absolute;bottom:-60px;font:700 2.6rem serif;color:#fff;opacity:.12;animation:wtf 13s linear infinite}
.wtbg em:nth-of-type(1){left:6%}.wtbg em:nth-of-type(2){left:22%;animation-delay:-5s}.wtbg em:nth-of-type(3){left:41%;animation-delay:-9s}.wtbg em:nth-of-type(4){left:60%;animation-delay:-2s}.wtbg em:nth-of-type(5){left:76%;animation-delay:-11s}.wtbg em:nth-of-type(6){left:90%;animation-delay:-7s}
@keyframes wtf{to{transform:translateY(-115vh) rotate(300deg)}}
.wt{position:relative;margin:auto;width:100%;max-width:560px;text-align:center;color:#fff}
.wtlive{display:inline-flex;align-items:center;gap:10px;font-weight:700;font-size:1rem}.wtlive i{width:12px;height:12px;border-radius:50%;background:#ff2e4d;animation:wtp 1.4s infinite}
@keyframes wtp{from{box-shadow:0 0 0 0 #ff2e4dcc}to{box-shadow:0 0 0 14px #ff2e4d00}}
.wtcd{direction:ltr;display:flex;justify-content:center;align-items:center;gap:6px;margin-top:14px;font:800 clamp(3.4rem,19vw,6.4rem)/1 'Readex Pro',Tahoma,sans-serif}
.wtcd b{width:.72em;height:1.25em;display:grid;place-items:center;overflow:hidden;border-radius:.16em;background:linear-gradient(#ffffff24 50%,#ffffff12 50%);box-shadow:inset 0 0 0 1px #ffffff26,0 14px 30px #0006}
.wtcd b.sep{width:.25em;background:none;box-shadow:none;animation:lvb 1s infinite}.wtcd i{font-style:normal}.wtcd i.roll{animation:wtr .45s cubic-bezier(.2,.8,.3,1.2)}
@keyframes wtr{from{transform:translateY(-100%);opacity:0}}
.wtunit{direction:ltr;display:flex;justify-content:center;gap:clamp(4rem,24vw,8rem);font-size:.8rem;opacity:.7;margin-top:6px}
.wtbar{direction:ltr;height:6px;border-radius:9px;background:#ffffff26;margin:16px 8px}.wtbar s{display:block;height:100%;width:0;border-radius:9px;background:#ff2e4d;position:relative;transition:width 1s linear}
.wtbar s:after{content:"";position:absolute;right:-7px;top:-4px;width:14px;height:14px;border-radius:50%;background:#ff2e4d;box-shadow:0 0 16px #ff2e4d}
.wt h1{margin:0 0 14px;font:800 1.45rem/1.5 'Readex Pro',Tahoma,sans-serif}
.wthost{display:flex;align-items:center;gap:12px;text-align:start;padding:12px 14px;border-radius:20px;background:#ffffff14;backdrop-filter:blur(12px)}
.wthost h2{margin:0;font-size:1.05rem}.wthost p{margin:0;font-size:.82rem;opacity:.7}
.wtava{flex:none;width:54px;height:54px;border-radius:50%;display:grid;place-items:center;font:700 1.5rem 'Readex Pro',sans-serif;background:linear-gradient(135deg,#ffc933,#ff2e63);animation:wtp 2s infinite}
.wteq{margin-inline-start:auto;display:flex;align-items:flex-end;gap:3px;height:28px}.wteq i{width:4px;height:100%;border-radius:4px;background:#5eead4;transform-origin:bottom;animation:wte .9s ease-in-out infinite alternate}
.wteq i:nth-child(2){animation-delay:-.6s}.wteq i:nth-child(3){animation-delay:-.2s}.wteq i:nth-child(4){animation-delay:-.8s}.wteq i:nth-child(5){animation-delay:-.4s}
@keyframes wte{from{transform:scaleY(.2)}}
.wtnote{margin:10px 0 0;line-height:1.7;opacity:.85}.wtnote.msg{background:#ffffff12;border-radius:14px;padding:8px 14px}.wtnote:empty,.wtn:empty{display:none}
.wtn{margin:12px 0 0;font-size:.9rem;color:#5eead4;font-weight:700}
.wttip{display:inline-block;margin:12px 0 0;padding:9px 18px;border-radius:99px;background:#ffc933;color:#1a1300;font-weight:700;font-size:.9rem}
.lvw.hot .wtcd{color:#ff6b81;animation:wth 1s infinite}@keyframes wth{15%{transform:scale(1.06)}}
.srcsw{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(82px + env(safe-area-inset-bottom,0px));z-index:10001;display:flex;gap:4px;padding:5px;border-radius:99px;background:#1a1d24f2;border:1px solid #ffffff2a;direction:rtl;white-space:nowrap;box-shadow:0 8px 24px #0008}
.srcsw button{border:0;border-radius:99px;padding:10px 13px;background:none;color:#fff;font:700 .82rem 'Readex Pro',Tahoma,sans-serif;cursor:pointer}.srcsw button.on{background:#ffc933;color:#1a1300}
.stx .zpg{bottom:calc(142px + env(safe-area-inset-bottom,0px))!important}
.wtpre{display:flex;flex-wrap:wrap;gap:6px}.wtpre button{border:0;border-radius:99px;padding:6px 12px;background:#ffffff1f;color:#fff;cursor:pointer}
.stx .stmodes{grid-template-columns:repeat(2,1fr)!important}
@media(prefers-reduced-motion:reduce){.wtbg u,.wtbg em,.wteq i,.wtava,.lvw.hot .wtcd,.wtcd i.roll{animation:none!important}}
</style>`);

document.head.insertAdjacentHTML('beforeend', `<style>
.zm{position:absolute;inset:0;background:#111;color:#fff;direction:rtl;overflow-y:auto;box-sizing:border-box;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));grid-auto-rows:150px;align-content:start;gap:6px}
#stzm{display:none;z-index:2;padding:64px 8px 220px}#stzm.on{display:grid}#stzm p{grid-column:1/-1;text-align:center;opacity:.6}
.zm .ztl{position:relative;display:grid;place-items:center;min-width:0;border-radius:12px;background:#242424;border:3px solid transparent}
.zm .ztl i{width:74px;height:74px;display:grid;place-items:center;border-radius:18px;font:700 2rem 'Readex Pro',Tahoma,sans-serif;font-style:normal;color:#fff}
.zm .ztl span{position:absolute;right:6px;bottom:6px;max-width:calc(100% - 12px);box-sizing:border-box;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:#000a;padding:2px 8px;border-radius:6px;font-size:.78rem}
.zm .ztl.talk{border-color:#23d959}.zm .ztl.host i{box-shadow:0 0 0 calc(var(--lvl,0)*18px) #23d95955}
.stx .ststage.audio :is(.strail,.stpens,.stov){display:none!important}
.stx .ststage.audio .cnt{z-index:3}
#sf_au{width:100%;min-height:52px;margin-bottom:10px;background:#2d8cff}
</style>`);

document.head.insertAdjacentHTML('beforeend', `<style>
html body div.stx.on{background:#0f1115!important}
.stx .ststage.big .stpv canvas{object-fit:contain}
.tb{display:none}
.stx.bm .tb{display:flex;position:fixed;top:0;inset-inline:0;height:calc(54px + env(safe-area-inset-top,0px));padding:env(safe-area-inset-top,0px) 6px 0;box-sizing:border-box;z-index:10003;background:#141a3a;direction:rtl;align-items:center;justify-content:safe center;gap:3px;overflow-x:auto;scrollbar-width:none}
.tb button{flex:1 1 0;min-width:30px;max-width:42px;height:42px;border:0;border-radius:11px;background:#ffffff14;color:#fff;font-size:1.15rem;display:grid;place-items:center;padding:0;cursor:pointer}
.tb button.on{background:#ffc933;color:#111}.tb em{width:22px;height:22px;border-radius:50%;border:2px solid #fff}
.tb i{flex:none;width:1px;height:26px;background:#ffffff33;margin:0 2px}.tb span{color:#fff;font-size:.8rem;min-width:30px;text-align:center}
.stx.bm .ststage.big{top:calc(54px + env(safe-area-inset-top,0px))!important;background:#cfd6e4!important}
.stx.bm .ststage :is(.strail,.stpens,.sttools,.stov),.stx.bm :is(.zpg,.srcsw){display:none!important}
.stx.bm .ststage .stpv{background:#cfd6e4!important}
.stx.bm .zbar{display:none}.stx.bm.more .zbar{display:flex}.stx.bm.more .srcsw{display:flex!important}
.stx.bm .ststage .cnt{top:auto;bottom:8px;inset-inline-start:8px;inset-inline-end:auto;opacity:.75;pointer-events:none}
.lvov.bd .lvst{position:absolute;inset:0}
.lvov.bd:not(.ui) :is(.lvbar,.lvct,.lvcmp,.lvfeed){display:none!important}
.lvov.bd .lvhint{display:none!important}
#lvapp{position:fixed;inset-inline:10px;bottom:calc(112px + env(safe-area-inset-bottom,0px));max-width:420px;margin-inline:auto;z-index:8500;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:20px;background:#171c45;color:#fff;border:1px solid #ffffff33;box-shadow:0 16px 40px #0008;direction:rtl}
#lvapp img{width:46px;height:46px;border-radius:12px}#lvapp div{flex:1;min-width:0}#lvapp b,#lvapp small{display:block}#lvapp small{opacity:.7;font-size:.76rem}
#lvapp button{border:0;border-radius:99px;cursor:pointer;font-weight:700}#lvapp .in{background:#ffc933;color:#111;padding:9px 16px}#lvapp .no{background:none;color:#fff}
</style>`);

document.head.insertAdjacentHTML('beforeend', `<style>
#lvov .lvbar{background:linear-gradient(90deg,#14103c,#35237a);border-bottom:2px solid #ffd76a;color:#fff}
#lvov .lvchip{background:#e5244f;color:#fff;border-radius:99px;padding:4px 14px;box-shadow:0 0 16px #e5244f88}
#lvov .lvct button{border-radius:50%;border:1px solid #ffd76a66;background:#17164ae6;box-shadow:0 6px 18px #0007;transition:transform .15s}
#lvov .lvct button:active{transform:scale(.92)}
#lvov .lvcard{border-radius:26px;border:1px solid #ffd76a66;background:linear-gradient(150deg,#1d1a58,#0d1236);color:#fff}
#lvov .lvcmp input{border-radius:99px;border:1px solid #ffffff33}
</style>`);

/* تحديث الإشعارات عند الرجوع للتطبيق + شكل تكنولوجي حديث */
document.head.insertAdjacentHTML('beforeend', `<style>
body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background-image:linear-gradient(#5be7ff12 1px,transparent 1px),linear-gradient(90deg,#5be7ff12 1px,transparent 1px);background-size:36px 36px}
.lvnews .nbar{border:1px solid #5be7ff66;box-shadow:0 0 22px #5be7ff26,inset 0 0 30px #7c5cff22;border-radius:22px}
#lvnsheet .np{background:linear-gradient(165deg,#111a45,#090d24);color:#fff;border:1px solid #5be7ff55;box-shadow:0 0 40px #5be7ff33}
#lvnsheet .nl a{display:flex;gap:12px;margin:10px 0;padding:14px;border-radius:18px;background:#ffffff0d;border:1px solid #ffffff1f;border-inline-start:4px solid #5be7ff;color:#fff;text-decoration:none}
#lvnsheet .nl a.k-live{border-inline-start-color:#ff4d73}#lvnsheet .nl a.k-quiz{border-inline-start-color:#ffd76a}#lvnsheet .nl a.k-msg{border-inline-start-color:#b08cff}#lvnsheet .nl a.un{background:#5be7ff1f}#lvnsheet .nl a{transition:.3s}#lvnsheet .nl a.gone{opacity:0;transform:translateX(-40px)}
#lvnsheet .np{border-radius:28px 28px 0 0;border-top:3px solid #ffd76a}#lvnsheet header{padding-bottom:12px;border-bottom:1px solid #ffffff22;font-size:1.2rem}
#lvnsheet .nl a strong{color:#ffd76a;font-size:1.05rem;margin-bottom:4px}#lvnsheet .nl a em{line-height:1.7}
#lvnsheet .nl a>i{width:44px;height:44px;flex:none;display:grid;place-items:center;border-radius:14px;font-style:normal;font-size:1.35rem;background:linear-gradient(135deg,#35237a,#0f6f8f)}
#lvnsheet .nl a span{min-width:0}#lvnsheet .nl a strong,#lvnsheet .nl a em,#lvnsheet .nl a small{display:block;color:inherit}#lvnsheet .nl a em{font-style:normal;opacity:.85}#lvnsheet .nl a small{opacity:.6}
</style>`);
