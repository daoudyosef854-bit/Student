(() => {
const css = `.vfab{position:fixed;right:14px;bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:880;width:54px;height:54px;border-radius:50%;border:0;font-size:1.5rem;color:#fff;background:linear-gradient(135deg,#6a4cff,#1f7a8c);box-shadow:0 8px 22px #0006;cursor:pointer}
.vbg{position:fixed;inset:0;z-index:100400;background:#050818b3;display:flex;align-items:flex-end;justify-content:center}
.vsh{direction:rtl;width:min(560px,100%);max-height:82dvh;overflow:auto;background:linear-gradient(170deg,#1b2458,#0d1330);color:#fff;border-radius:28px 28px 0 0;border-top:3px solid #ffd76a;padding:18px}
.vsh button{cursor:pointer;border:0;border-radius:99px;padding:8px 14px;background:#ffffff1f;color:#fff;font:inherit}
.vsh header{display:flex;justify-content:space-between;align-items:center}
.vc{background:#ffffff12;border-radius:20px;padding:12px;margin-top:10px}.vc small{opacity:.65;display:block}
.vc audio{width:100%;margin-top:8px}
.vw{display:flex;gap:3px;align-items:center;height:28px;direction:ltr}.vw i{flex:1;height:100%;border-radius:4px;background:#ffd76a;transform:scaleY(var(--h))}
.on .vw i{animation:vw .5s ease-in-out infinite alternate}@keyframes vw{to{transform:scaleY(.2)}}
.vsh input{width:100%;box-sizing:border-box;padding:10px;border-radius:12px;border:0;margin:10px 0;font:inherit}
html.vbusy body>*:not(.vbg) *:not(.mp):not(.mp *){animation-play-state:paused!important}
#main::before,#main::after,.orb,.hero2 .sym,.fx{display:none!important}
*{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
.mp:not(.fsx):not(:fullscreen) .mpbar .mpfs{display:none!important}
.mpo{touch-action:manipulation}.mp video,.mp iframe{transform:translateZ(0)}
.vfab.lib{bottom:calc(160px + env(safe-area-inset-bottom,0px));background:linear-gradient(135deg,#ff8a3d,#c2457a)}html.vbusy .vfab{display:none}
.vsh h3{margin:6px 0}.vt{display:grid;gap:10px}.vsh .vt button{display:flex;gap:14px;align-items:center;text-align:start;border-radius:22px;padding:18px;background:linear-gradient(120deg,var(--a),var(--b));font-size:1.15rem}.vt i{font-size:2.2rem;font-style:normal}
.vg{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px}.vk{display:flex;flex-direction:column;gap:6px}
.vcv{aspect-ratio:3/4;border-radius:6px 16px 16px 6px;padding:14px;display:flex;align-items:flex-end;font-weight:700;background:linear-gradient(145deg,var(--a),var(--b));border-inline-start:7px solid #ffd76a;overflow-wrap:anywhere}
.vsh a{color:#ffd76a;text-decoration:none;text-align:center;padding:6px}
html.vbusy .vhome{display:none}
.vhome{direction:rtl;color:#fff;margin:16px auto;width:min(720px,94%);padding:16px;border-radius:26px;background:linear-gradient(150deg,#2b2a78,#0d1330);border:1px solid #ffd76a66}
.vhome h3{margin:0}.vhome button,.vpdf button,.vk button{cursor:pointer;border:0;border-radius:99px;padding:8px 14px;background:#ffffff1f;color:#fff;font:inherit}.vhome a{color:#ffd76a}.vc summary{cursor:pointer;margin:8px 0}
.vpdf{direction:rtl;position:fixed;inset:0;z-index:100600;display:flex;flex-direction:column;background:#0d1330;color:#fff;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}
.vpdf header,.vpdf footer{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;padding:10px;background:#1b2458}.vpdf header span{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.vpdf main{flex:1;overflow:auto;padding:8px}.vpdf canvas{display:block;margin:auto;background:#fff;border-radius:8px;box-shadow:0 10px 30px #0008}.vpdf input{width:100%;direction:rtl;accent-color:#ffd76a}
.vpl canvas{width:100%;height:76px;display:block;margin-top:8px}.vpl input[type=range]{margin:4px 0;padding:0;accent-color:#ffd76a;direction:ltr}
.vrow{display:flex;gap:10px;justify-content:center;align-items:center;margin:8px 0;direction:ltr}.vrow .vgo{width:58px;height:58px;font-size:1.4rem;background:linear-gradient(135deg,#ffd76a,#ff8a3d);color:#14194a}
.vhome .vadm{display:block;width:100%;margin-top:10px;padding:14px;border-radius:18px;text-align:start}
.vfx label{display:block;margin-top:10px}.vsh .vfx input,.vhome .vfx input{accent-color:#ffd76a;margin:4px 8px}.vfx input[type=checkbox]{width:22px;height:22px;vertical-align:middle}.vfx input[type=range]{display:block;width:100%;margin:6px 0;padding:0}
.vpl.vmain{background:radial-gradient(circle at 50% 35%,#2d2670,#080b22 75%);border:1px solid #8f7bff77;border-radius:28px;text-align:center;padding:18px}.vpl.vmain canvas{height:130px}
@media(prefers-reduced-motion:reduce){.vw i{animation:none!important}}`;
document.head.appendChild(document.createElement('style')).textContent = css;
let data = { list: [] }, fab, lib, sheet, view, rec, blob, timer, busyUp = false;
const KINDS = { audio: ['🎧', 'المكتبة الصوتية', '#6a4cff', '#1f7a8c'], book: ['📘', 'مكتبة الكتب', '#1f7a8c', '#2453a6'], general: ['🌍', 'المكتبة العامة', '#c2457a', '#ff8a3d'] };
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
const btn = (x, fn) => { const b = el('button', '', x); b.type = 'button'; b.onclick = fn; return b; };
const seen = () => { try { return +localStorage.getItem('vseen') || 0; } catch (e) { return 0; } };
const of = k => data.list.filter(v => (v.kind || 'voice') === k);
const playing = () => [...document.querySelectorAll('audio')].some(a => !a.paused);
const view1 = v => { if (!data.admin) fetch('/api/voice/' + v.id + '/view', { method: 'POST' }).catch(() => {}); };
const home = el('section', 'vhome'); let homeKey = '';
function paintHome() {
  const items = of('voice'), key = JSON.stringify(items) + data.admin;
  if (key !== homeKey && !playing()) {
    homeKey = key;
    home.replaceChildren(el('h3', '', '🎙️ التسجيلات الصوتية'), ...items.map(player));
  }
  const main = document.querySelector('#main');
  if (!main || !items.length || !['', '#', '#/'].includes(location.hash)) return home.remove();
  if (home.parentNode !== main) main.insertBefore(home, main.children[1] || null);
}
async function refresh() { await load(); if (sheet) draw(); }
async function patch(v, params) {
  const r = await fetch('/api/voice/' + v.id + '?' + new URLSearchParams(params), { method: 'PATCH', headers: { 'x-up': '1' } });
  if (!r.ok) return alert('التعديل فشل'); homeKey = ''; await refresh();
}
function tools(c, v) {
  if (!data.admin) return;
  const who = Object.values(v.seen || {}).sort((a, b) => b.ts - a.ts), d = el('details');
  d.append(el('summary', '', '👁️ الرؤية: ' + who.length));
  who.forEach(p => d.append(el('small', '', p.name + ' — ' + new Date(p.ts).toLocaleString('ar-EG'))));
  if (!who.length) d.append(el('small', '', 'لسه محدش شافه'));
  c.append(d,
    btn('✏️ تعديل الاسم', () => { const t = prompt('الاسم الجديد', v.title); if (t) patch(v, { title: t }); }), ' ',
    btn(v.hidden ? '👁️ إظهار' : '🙈 إخفاء', () => patch(v, { hidden: v.hidden ? '0' : '1' })), ' ', del(v));
}
let pdfLib;
const CDN = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
async function reader(v) {
  view1(v);
  const box = el('div', 'vpdf'), top = el('header'), stage = el('main'), bar = el('footer'), cv = el('canvas'), num = el('b', '', 'جاري التحميل…'), range = el('input');
  let doc, task, page = 1, zoom = 1, turn = 0;
  range.type = 'range'; range.min = 1; range.value = 1;
  const show = async n => {
    if (!doc) return;
    page = Math.min(doc.numPages, Math.max(1, n)); const mine = ++turn;
    const p = await doc.getPage(page); if (mine !== turn) return;
    task?.cancel();
    const fit = (stage.clientWidth - 16) / p.getViewport({ scale: 1 }).width, dpr = Math.min(devicePixelRatio || 1, 2);
    const vp = p.getViewport({ scale: fit * zoom * dpr });
    cv.width = vp.width; cv.height = vp.height; cv.style.width = vp.width / dpr + 'px';
    num.textContent = page + ' / ' + doc.numPages; range.value = page; stage.scrollTop = 0;
    task = p.render({ canvasContext: cv.getContext('2d'), viewport: vp }); task.promise.catch(() => {});
  };
  const shut = () => { turn++; task?.cancel(); doc?.destroy(); box.remove(); };
  range.onchange = () => show(+range.value);
  top.append(btn('✕', shut), el('span', '', v.title), btn('➖', () => { zoom = Math.max(1, zoom - .25); show(page); }), btn('➕', () => { zoom = Math.min(3, zoom + .25); show(page); }));
  bar.append(btn('→ السابق', () => show(page - 1)), num, btn('التالي ←', () => show(page + 1)), range);
  let x0 = 0, y0 = 0;
  stage.ontouchstart = e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; };
  stage.ontouchend = e => { const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (zoom === 1 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) show(page + (dx > 0 ? 1 : -1)); };
  stage.append(cv); box.append(top, stage, bar); document.body.append(box);
  try {
    pdfLib = pdfLib || await new Promise((ok, no) => { const s = el('script'); s.src = CDN + 'pdf.min.js'; s.onload = () => ok(window.pdfjsLib); s.onerror = () => { s.remove(); no(); }; document.head.append(s); });
    pdfLib.GlobalWorkerOptions.workerSrc = CDN + 'pdf.worker.min.js';
    const d = await pdfLib.getDocument({ url: '/api/voice/' + v.id, isEvalSupported: false, cMapUrl: CDN + 'cmaps/', cMapPacked: true }).promise;
    if (!box.isConnected) return d.destroy();
    doc = d; range.max = d.numPages; show(1);
  } catch (e) { num.textContent = 'تعذر فتح الملف'; }
}
const mk = (x, fn, cls, label) => { const b = btn(x, fn); b.className = cls; b.setAttribute('aria-label', label); document.body.append(b); return b; };

async function load() {
  if (document.hidden || document.querySelector('.mp.pl')) return;
  try {
    const r = await fetch('/api/voice', { cache: 'no-store' });
    if (!r.ok) { fab?.remove(); lib?.remove(); fab = lib = null; return; }
    const old = data.list.map(v => v.id).join(); data = await r.json();
    if (!fab) { fab = mk('🎙️', () => open('voice'), 'vfab', 'الرسائل الصوتية'); lib = mk('📚', () => open('home'), 'vfab lib', 'المكتبة'); }
    const top = of('voice')[0], fresh = top && top.ts > seen();
    fab.hidden = !data.admin; fab.textContent = fresh ? '🔴' : '🎙️';
    if (sheet && old !== data.list.map(v => v.id).join() && !rec && !blob && !busyUp && !playing()) draw();
    paintHome();
  } catch (e) {}
}
function stopRec() { clearTimeout(timer); const r = rec; if (r && r.state !== 'inactive') setTimeout(() => { if (r.state !== 'inactive') r.stop(); }, fx.echo ? fx.delay * 10 + 100 : 0); }
function drop() { if (rec) { rec.onstop = null; rec.done(); stopRec(); rec = null; } blob = null; }
function close() { if ((rec || blob) && !confirm('التسجيل لسه ما اترفعش، تقفل وتمسحه؟')) return; drop(); sheet.remove(); sheet = null; }
function open(v) {
  if (sheet) return;
  view = v; sheet = el('div', 'vbg'); sheet.onclick = e => { if (e.target === sheet && !busyUp) close(); };
  document.body.append(sheet); draw();
  const top = of('voice')[0];
  if (v === 'voice' && top) { try { localStorage.setItem('vseen', top.ts); } catch (e) {} fab.textContent = '🎙️'; }
}
// إعدادات التسجيل: التنقية لوحدها والإيكو لوحده
const fx = { clean: true, echo: true, level: 25, delay: 60 };
try { Object.assign(fx, JSON.parse(localStorage.getItem('vfx') || '{}')); } catch (e) {}
function settings() {
  const box = el('div', 'vc vfx'), saveFx = () => { try { localStorage.setItem('vfx', JSON.stringify(fx)); } catch (e) {} };
  const sw = (k, label) => { const l = el('label', '', label), i = el('input'); i.type = 'checkbox'; i.checked = fx[k]; i.dataset.k = k; i.onchange = () => { fx[k] = i.checked; saveFx(); sync(); }; l.append(i); return l; };
  const slider = (k, label, min, max, fmt) => { const l = el('label', '', label), o = el('b', '', fmt(fx[k])), i = el('input'); i.type = 'range'; i.min = min; i.max = max; i.value = fx[k]; i.dataset.k = k; i.oninput = () => { fx[k] = +i.value; o.textContent = fmt(fx[k]); saveFx(); }; l.append(o, i); return l; };
  const sync = () => box.querySelectorAll('input[type=range]').forEach(i => { i.disabled = !fx.echo; });
  box.onpointerenter = box.onfocusin = () => { box.querySelectorAll('input').forEach(i => { if (i.type === 'checkbox') i.checked = fx[i.dataset.k]; }); sync(); };
  box.append(el('b', '', '⚙️ إعدادات التسجيل'), sw('clean', '✨ تنقية الصوت'), sw('echo', '🔁 الإيكو (تكرار الكلمة)'),
    slider('level', 'درجة الإيكو: ', 5, 60, v => v + '%'), slider('delay', 'بُعد التكرار: ', 30, 120, v => (v / 100).toFixed(2) + ' ثانية'));
  sync(); return box;
}
// تسجيل بالإعدادات المختارة
async function record(box, b) {
  if (rec) return stopRec();
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  try {
    const on = fx.clean;
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { noiseSuppression: on, echoCancellation: on, autoGainControl: on } });
    await ctx.resume();
    const src = ctx.createMediaStreamSource(stream), out = ctx.createMediaStreamDestination();
    let tail = src;
    if (on) {
      const hp = ctx.createBiquadFilter(), comp = ctx.createDynamicsCompressor();
      hp.type = 'highpass'; hp.frequency.value = 80; comp.threshold.value = -18; comp.ratio.value = 2.5;
      src.connect(hp); hp.connect(comp); tail = comp;
    }
    tail.connect(out);
    if (fx.echo) { // تكرار واحد واضح من غير تراكم
      const echo = ctx.createDelay(2), wet = ctx.createGain(), thin = ctx.createBiquadFilter();
      thin.type = 'highpass'; thin.frequency.value = 200; echo.delayTime.value = fx.delay / 100; wet.gain.value = fx.level / 100;
      tail.connect(thin); thin.connect(echo); echo.connect(wet); wet.connect(out);
    }
    const type = ['audio/mp4', 'audio/webm', 'audio/ogg'].find(t => MediaRecorder.isTypeSupported(t)), parts = [];
    rec = new MediaRecorder(out.stream, { mimeType: type, audioBitsPerSecond: 96000 });
    rec.done = () => { stream.getTracks().forEach(t => t.stop()); ctx.close(); };
    rec.ondataavailable = e => parts.push(e.data);
    rec.onstop = () => {
      rec.done(); blob = new Blob(parts, { type: type }); rec = null;
      b.textContent = '🎙️ سجّل من جديد'; box.classList.remove('on');
      const a = box.querySelector('audio'); a.src = URL.createObjectURL(blob); a.hidden = false;
      const keep = box.querySelector('.vkeep') || box.appendChild(el('a', 'vkeep', '💾 احفظ نسخة على جهازك')); keep.href = a.src; keep.download = 'record.' + (type.includes('mp4') ? 'm4a' : type.split('/')[1]);
    };
    rec.start(1000); b.textContent = '⏹️ إيقاف'; box.classList.add('on'); timer = setTimeout(stopRec, 7200000);
    navigator.wakeLock?.request('screen').then(l => { const done = rec?.done; if (done) rec.done = () => { l.release(); done(); }; }).catch(() => {});
  } catch (e) { ctx.close(); alert('تعذر التسجيل، اسمح باستخدام الميكروفون'); }
}
function upload(kind, title, file, b) {
  if (!file) return alert(kind === 'voice' ? 'سجّل الرسالة الأول' : 'اختار الملف الأول');
  const x = new XMLHttpRequest(), label = b.textContent; b.disabled = busyUp = true;
  x.open('POST', '/api/voice?' + new URLSearchParams({ kind, title: title || (file.name || '').replace(/\.\w+$/, '') }));
  x.setRequestHeader('x-up', '1'); x.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
  x.upload.onprogress = e => { b.textContent = 'جاري الرفع ' + Math.round(e.loaded / e.total * 100) + '%'; };
  x.onloadend = async () => {
    busyUp = false; b.disabled = false; b.textContent = label;
    if (x.status !== 200) return alert('الرفع فشل، تأكد من نوع الملف وحاول تاني');
    blob = null; await load(); draw();
  };
  x.send(file);
}
const wave = () => { const w = el('div', 'vw'); for (let i = 0; i < 32; i++) { const s = el('i'); s.style.setProperty('--h', (.25 + Math.abs(Math.sin(i * 1.7)) * .75).toFixed(2)); s.style.animationDelay = -i * .07 + 's'; w.append(s); } return w; };
const del = v => btn('🗑️ حذف', async () => { if (busyUp || !confirm('تحذف «' + v.title + '»؟')) return; const r = await fetch('/api/voice/' + v.id, { method: 'DELETE', headers: { 'x-up': '1' } }); if (!r.ok) return alert('الحذف فشل'); await load(); draw(); });
const clock = t => { t = Math.floor(t || 0); const m = String(Math.floor(t / 60) % 60).padStart(2, '0'), x = String(t % 60).padStart(2, '0'); return (t >= 3600 ? Math.floor(t / 3600) + ':' : '') + m + ':' + x; };
let actx;
function player(v) {
  const main = (v.kind || 'voice') === 'voice', c = el('div', 'vc vpl' + (main ? ' vmain' : '')), a = el('audio'), cv = el('canvas'), seek = el('input'), time = el('small', '', '00:00'), url = '/api/voice/' + v.id;
  a.preload = 'none'; a.src = url; cv.width = 600; cv.height = main ? 150 : 90; seek.type = 'range'; seek.min = 0; seek.max = 1000; seek.value = 0;
  let an, bins, last = 0;
  const paint = now => {
    if (!c.isConnected) return;
    if (!a.paused) requestAnimationFrame(paint);
    if (now && now - last < 50) return; last = now || 0;
    const g = cv.getContext('2d'), H = cv.height, n = main ? 40 : 60; g.clearRect(0, 0, 600, H); if (an) an.getByteFrequencyData(bins);
    const grad = g.createLinearGradient(0, 0, 600, 0); grad.addColorStop(0, '#3ee6d0'); grad.addColorStop(.5, '#8f7bff'); grad.addColorStop(1, '#ff6fb5');
    g.lineCap = 'round'; g.lineWidth = main ? 8 : 4;
    for (let i = 0; i < n; i++) {
      const j = main ? Math.floor(Math.abs(i - n / 2)) + 2 : i % 56 + 2;
      const live = a.paused ? .15 + .2 * Math.abs(Math.sin(i * .6)) : an ? bins[j] / 255 : .15 + .75 * Math.abs(Math.sin((now || 0) / 180 + i * .7) * Math.sin(i * .23 + (now || 0) / 530));
      const h = Math.max(2, live * (H - 16)), x = (i + .5) * 600 / n, played = i / n <= seek.value / 1000;
      g.strokeStyle = main ? grad : played ? '#ffd76a' : '#8f9cff'; g.globalAlpha = main && !played ? .5 : 1;
      g.beginPath(); g.moveTo(x, (H - h) / 2); g.lineTo(x, (H + h) / 2); g.stroke();
    }
    g.globalAlpha = 1;
  };
  const play = btn('▶', () => a.paused ? a.play() : a.pause()); play.className = 'vgo';
  a.onplay = () => {
    view1(v); document.querySelectorAll('audio').forEach(x => x !== a && x.pause()); play.textContent = '⏸';
    try {
      if (!an && a.captureStream) { actx = actx || new AudioContext(); an = actx.createAnalyser(); an.fftSize = 128; bins = new Uint8Array(64); a.onplaying = () => { a.onplaying = null; actx.createMediaStreamSource(a.captureStream()).connect(an); }; }
      actx?.resume();
    } catch (e) { an = null; }
    requestAnimationFrame(paint);
  };
  a.onpause = () => { play.textContent = '▶'; paint(); };
  const total = () => isFinite(a.duration) ? a.duration : 0;
  a.ontimeupdate = () => { const d = total(); if (d) seek.value = a.currentTime / d * 1000; time.textContent = clock(a.currentTime) + (d ? ' / ' + clock(d) : ''); };
  seek.oninput = () => { if (total()) a.currentTime = seek.value / 1000 * total(); };
  const skip = n => () => { a.currentTime = Math.max(0, a.currentTime + n); };
  const speed = btn('1×', () => { a.playbackRate = a.playbackRate >= 2 ? 1 : a.playbackRate + .25; speed.textContent = a.playbackRate + '×'; });
  const row = el('div', 'vrow'); row.append(btn('⏪ 15', skip(-15)), play, btn('15 ⏩', skip(15)), speed);
  const dl = el('a', '', '⬇️ تحميل'); dl.href = url + '?dl=1';
  c.append(el('b', '', v.title), el('small', '', new Date(v.ts).toLocaleString('ar-EG')), cv, seek, time, row, a, dl);
  tools(c, v); requestAnimationFrame(() => paint());
  return c;
}
// قسم التحكم داخل لوحة الأدمن
const panel = el('section', 'vhome');
panel.append(el('h3', '', '🎛️ التسجيلات والمكتبات'), settings());
[['🎙️ تسجيل وإدارة التسجيلات', 'voice'], ['🎧 المكتبة الصوتية', 'audio'], ['📘 مكتبة الكتب', 'book'], ['🌍 المكتبة العامة', 'general'], ['📲 ملف التطبيق APK', 'home']].forEach(([n, k]) => { const b = btn(n, () => open(k)); b.className = 'vadm'; panel.append(b); });
function paintAdmin() {
  const main = document.querySelector('#main');
  if (!main || !data.admin || !location.hash.startsWith('#/admin')) return panel.remove();
  if (panel.parentNode !== main) main.prepend(panel);
}
function book(v, k) {
  const c = el('div', 'vk'), cv = el('div', 'vcv', v.title), read = btn('📖 اقرأ', () => reader(v)), dl = el('a', '', '⬇️ تحميل');
  cv.style.setProperty('--a', KINDS[k][2]); cv.style.setProperty('--b', KINDS[k][3]);
  dl.href = '/api/voice/' + v.id + '?dl=1';
  cv.onclick = () => reader(v); c.append(cv, read, dl); tools(c, v);
  return c;
}
function picker(kind, accept, label) {
  const box = el('div', 'vc'), t = el('input'), f = el('input'); t.placeholder = 'العنوان'; f.type = 'file'; f.accept = accept;
  const go = btn(label, () => upload(kind, t.value, f.files[0], go)); box.append(t, f, go); return box;
}
function draw() {
  if (rec || blob) return;
  const s = el('div', 'vsh'), h = el('header'), k = KINDS[view];
  const go = v => { if (busyUp) return; view = v; draw(); };
  h.append(el('h3', '', view === 'voice' ? '🎙️ الرسائل الصوتية' : k ? k[0] + ' ' + k[1] : '📚 المكتبة'), btn('✕', () => { if (!busyUp) close(); })); s.append(h);
  if (k) s.append(btn('→ رجوع', () => go('home')));
  if (view === 'home') {
    const t = el('div', 'vt');
    for (const [key, [icon, name, a, b]] of Object.entries(KINDS)) {
      const x = btn('', () => go(key)); x.style.setProperty('--a', a); x.style.setProperty('--b', b);
      x.append(el('i', '', icon), el('b', '', name), el('span', '', String(of(key).length))); t.append(x);
    }
    const app = el('a', '', '📲 حمّل تطبيق المنصة (APK)'); app.href = '/app.apk';
    if (data.apk) t.append(app);
    s.append(t);
    if (data.admin) s.append(el('p', '', 'ملف التطبيق (APK):'), picker('apk', '.apk', 'ارفع التطبيق'));
  } else if (view === 'voice') {
    if (data.admin) {
      const box = el('div', 'vc'), title = el('input'), a = el('audio'); title.placeholder = 'عنوان الرسالة'; a.controls = true; a.hidden = true;
      const r = btn('🎙️ ابدأ التسجيل (حتى ساعتين)', () => record(box, r)), send = btn('🚀 أرسل للكل', () => upload('voice', title.value, blob, send));
      box.append(wave(), title, r, ' ', send, a); s.append(settings(), box);
    }
    of('voice').forEach(v => s.append(player(v)));
  } else {
    if (data.admin) s.append(picker(view, view === 'audio' ? 'audio/*' : 'application/pdf,.pdf', '⬆️ ارفع للمكتبة'));
    if (view === 'audio') of(view).forEach(v => s.append(player(v)));
    else { const g = el('div', 'vg'); of(view).forEach(v => g.append(book(v, view))); s.append(g); }
  }
  if (view !== 'home' && !of(view).length) s.append(el('p', '', 'لسه مفيش حاجة هنا'));
  sheet.replaceChildren(s);
}
setInterval(() => document.documentElement.classList.toggle('vbusy', !!document.querySelector('.mp.pl,.mp.fsx')), 1000);
setInterval(() => { paintHome(); paintAdmin(); }, 1000); addEventListener('beforeunload', e => { if (rec || blob || busyUp) e.preventDefault(); }); setInterval(load, 20000); document.addEventListener('visibilitychange', load); load();
})();
