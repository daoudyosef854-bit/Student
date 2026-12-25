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
.mp:not(.fsx):not(:fullscreen) .mpbar .mpfs{display:none!important}
.mpo{touch-action:manipulation}.mp video,.mp iframe{transform:translateZ(0)}
.vfab.lib{bottom:calc(160px + env(safe-area-inset-bottom,0px));background:linear-gradient(135deg,#ff8a3d,#c2457a)}html.vbusy .vfab{display:none}
.vsh h3{margin:6px 0}.vt{display:grid;gap:10px}.vsh .vt button{display:flex;gap:14px;align-items:center;text-align:start;border-radius:22px;padding:18px;background:linear-gradient(120deg,var(--a),var(--b));font-size:1.15rem}.vt i{font-size:2.2rem;font-style:normal}
.vg{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px}.vk{display:flex;flex-direction:column;gap:6px}
.vcv{aspect-ratio:3/4;border-radius:6px 16px 16px 6px;padding:14px;display:flex;align-items:flex-end;font-weight:700;background:linear-gradient(145deg,var(--a),var(--b));border-inline-start:7px solid #ffd76a;overflow-wrap:anywhere}
.vsh a{color:#ffd76a;text-decoration:none;text-align:center;padding:6px}
html.vbusy .vhome{display:none}
.vhome{direction:rtl;color:#fff;margin:12px auto;width:min(720px,100%);box-sizing:border-box;padding:12px;border-radius:26px;background:linear-gradient(150deg,#2b2a78,#0d1330);border:1px solid #ffd76a66}
.vhome h3{margin:0}.vhome button,.vpdf button,.vk button{cursor:pointer;border:0;border-radius:99px;padding:8px 14px;background:#ffffff1f;color:#fff;font:inherit}.vhome a{color:#ffd76a}.vc summary{cursor:pointer;margin:8px 0}
.vpdf{direction:rtl;position:fixed;inset:0;z-index:100600;display:flex;flex-direction:column;background:#0d1330;color:#fff;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}
.vpdf header,.vpdf footer{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;padding:10px;background:#1b2458}.vpdf header span{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.vpdf main{flex:1;overflow:auto;padding:8px}.vpdf canvas{display:block;margin:auto;background:#fff;border-radius:8px;box-shadow:0 10px 30px #0008}.vpdf input{width:100%;direction:rtl;accent-color:#ffd76a}
.vpl canvas{width:100%;height:76px;display:block;margin-top:8px}.vpl input[type=range]{margin:4px 0;padding:0;accent-color:#ffd76a;direction:ltr}
.vrow{display:flex;gap:10px;justify-content:center;align-items:center;margin:8px 0;direction:ltr}.vrow .vgo{width:58px;height:58px;font-size:1.4rem;background:linear-gradient(135deg,#ffd76a,#ff8a3d);color:#14194a}
.vhome .vadm{display:block;width:100%;margin-top:10px;padding:14px;border-radius:18px;text-align:start}
.vfx label{display:block;margin-top:10px}.vsh .vfx input,.vhome .vfx input{accent-color:#ffd76a;margin:4px 8px}.vfx input[type=checkbox]{width:22px;height:22px;vertical-align:middle}.vfx input[type=range]{display:block;width:100%;margin:6px 0;padding:0}
.vpl.vmain{background:radial-gradient(circle at 50% 35%,#2d2670,#080b22 75%);border:1px solid #8f7bff77;border-radius:28px;text-align:center;padding:18px}.vpl.vmain canvas{height:130px}
.vsh .vheart,.vhome .vheart{font-size:1.25rem;padding:8px 22px;margin:6px;background:#ff386033}
.verr{position:fixed;top:0;inset-inline:0;z-index:2147483000;background:#b00020;color:#fff;padding:10px;font:14px sans-serif;direction:ltr}
.vhome .vmain{padding:10px 12px;border-radius:20px;margin-top:8px}.vhome .vmain canvas{height:36px;margin-top:2px}.vhome h3{font-size:1rem}.vhome .vmain>b{display:block;font-size:.95rem}.vctl summary{line-height:1.2}.vhome .vmain input[type=range]{margin:0;width:100%}
.vmain .vrow{gap:8px;margin:4px 0;flex-wrap:wrap}.vmain .vrow .vgo{width:42px;height:42px;font-size:1rem;padding:0}.vmain .vrow .vheart{font-size:1rem;padding:6px 12px;margin:0}.vctl summary{font-size:.85rem;opacity:.7}
.vthx{direction:rtl;position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:100700;width:min(320px,86vw);text-align:center;color:#fff;background:linear-gradient(150deg,#3b2f8f,#0d1330);border:2px solid #ffd76a;border-radius:28px;padding:22px;box-shadow:0 20px 60px #000a;animation:vpop .4s ease-out}
.vthx i{display:block;font-size:3rem;font-style:normal}.vthx b,.vthx span{display:block;margin-bottom:8px}.vthx button{border:0;border-radius:99px;padding:8px 28px;background:#ffd76a;color:#14194a;font:inherit}@keyframes vpop{from{opacity:0;transform:translate(-50%,-40%) scale(.9)}}
.vsh [hidden]{display:none!important}.vban{text-align:center;padding:18px;margin:10px 0;border-radius:26px;background:linear-gradient(135deg,var(--a),var(--b));border:1px solid #ffffff40}.vban i{display:block;font-size:3rem;font-style:normal}.vban b,.vban small{display:block}
.vg{padding:8px 0}.vg .vk{background:#ffffff0d;border-radius:20px;padding:10px 10px 8px;border-bottom:8px solid #9a6a3a;box-shadow:0 10px 18px #0006}
.vg .vcv{justify-content:center;align-items:center;text-align:center;cursor:pointer;border:1px solid #ffffff40;border-inline-start:9px solid #ffd76a;box-shadow:-8px 8px 16px #0008,inset 0 0 0 5px #ffffff14}.vg .vcv::before{content:'📖';position:absolute;transform:translateY(-58px);font-size:1.8rem}.vg .vcv{position:relative}
.vsh .vposter{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;width:100%;aspect-ratio:16/9;margin-top:8px;border-radius:18px;background:linear-gradient(135deg,#25f4ee,#0d1330 50%,#fe2c55) center/cover}.vposter i{font-style:normal;width:56px;height:56px;line-height:56px;border-radius:50%;background:#ff0033;font-size:1.4rem}
.vframe{margin-top:8px;aspect-ratio:16/9;border-radius:18px;overflow:hidden}.vframe.tt{aspect-ratio:9/16;max-height:65vh;margin-inline:auto}.vframe iframe{width:100%;height:100%;border:0}
.vbg.full .vsh{width:100%;height:100%;max-height:none;box-sizing:border-box;border:0;border-radius:0;padding:calc(12px + env(safe-area-inset-top,0px)) 14px 40px;background:radial-gradient(circle at 80% 0,#43309a,#0d1330 55%)}
.vbg.full .vsh>*{max-width:900px;margin-inline:auto}.vbg.full header{position:sticky;top:0;z-index:3}.vbg.full header h3{font-size:1.4rem;color:#ffe9a8}
.vbg.full .vban{padding:28px 16px;box-shadow:0 18px 40px #0007;border:2px solid #ffd76a}.vbg.full .vban i{font-size:4rem}.vbg.full .vban b{font-size:1.25rem}
.vhead{--a:#6a4cff;--b:#c2457a}.vsh .vt button{min-height:120px;border:1px solid #ffffff40;box-shadow:0 14px 30px #0007}.vt span{flex:1}.vt b,.vt small{display:block}.vt small{font-size:.85rem;opacity:.85}.vt em{font-style:normal;background:#ffffff30;border-radius:99px;padding:4px 14px}.vt i{background:#ffffff26;border-radius:20px;padding:6px 12px}
.vbg.full .vg{grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:16px}.vg .vk{position:relative;border:1px solid #ffffff26;border-bottom:8px solid #9a6a3a;background:linear-gradient(170deg,#ffffff1a,#ffffff08)}.vg .vcv.real{padding:0;overflow:hidden;background:#fff}.vg .vcv.real::before{content:none}.vcv img{width:100%;height:100%;object-fit:contain}
.vname{text-align:center;overflow-wrap:anywhere}.vk small{text-align:center;opacity:.6}.vsh .vk .vread{background:linear-gradient(135deg,#ffd76a,#ff8a3d);color:#14194a;font-weight:700}.vnew{position:absolute;top:2px;inset-inline-start:2px;background:#ff3860;border-radius:99px;padding:2px 10px;font-size:.75rem}
@media(prefers-reduced-motion:reduce){.vw i{animation:none!important}}`;
document.head.appendChild(document.createElement('style')).textContent = css;
const errs = [];
const report = m => { errs.push(String(m).slice(0, 200)); if (!data.admin) return; const d = document.querySelector('.verr') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'verr', onclick() { this.remove(); } })); d.textContent = errs.slice(-3).join(' | '); };
addEventListener('error', e => { if (e.message) report(e.message + ' @' + (e.filename || '').split('/').pop() + ':' + e.lineno); });
addEventListener('unhandledrejection', e => report(e.reason?.message || e.reason));
let allVoice = false, data = { list: [] }, fab, lib, sheet, view, rec, blob, timer, busyUp = false;
const KINDS = { audio: ['🎧', 'المكتبة الصوتية', '#6a4cff', '#1f7a8c'], book: ['📘', 'مكتبة الكتب', '#1f7a8c', '#2453a6'], general: ['🌍', 'المكتبة العامة', '#c2457a', '#ff8a3d'] };
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
const btn = (x, fn) => { const b = el('button', '', x); b.type = 'button'; b.onclick = fn; return b; };
const seen = () => { try { return +localStorage.getItem('vseen') || 0; } catch (e) { return 0; } };
const of = k => data.list.filter(v => (v.kind || 'voice') === k);
const playing = () => [...document.querySelectorAll('audio')].some(a => !a.paused);
const view1 = v => { if (!data.admin) fetch('/api/voice/' + v.id + '/view', { method: 'POST' }).catch(() => {}); };
const home = el('section', 'vhome'); let homeKey = '';
function paintHome() {
  const items = of('voice'), key = JSON.stringify(items) + data.admin + allVoice;
  if (key !== homeKey && !playing()) {
    homeKey = key;
    const more = items.length > 2 ? [btn(allVoice ? 'عرض أقل' : 'كل التسجيلات (' + items.length + ')', () => { allVoice = !allVoice; homeKey = ''; paintHome(); })] : [];
    home.replaceChildren(el('h3', '', '🎙️ التسجيلات الصوتية'), ...(allVoice ? items : items.slice(0, 2)).map(player), ...more);
  }
  const nh = document.querySelector('#main .nh');
  if (!nh || !items.length || !['', '#', '#/'].includes(location.hash)) return home.remove();
  const hero = nh.querySelector(':scope > .top1');
  if (home.parentNode !== nh || (hero && home.previousElementSibling !== hero)) hero ? hero.after(home) : nh.prepend(home);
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
async function openPdf(v, extra) {
  pdfLib = pdfLib || await new Promise((ok, no) => { const s = el('script'); s.src = CDN + 'pdf.min.js'; s.onload = () => ok(window.pdfjsLib); s.onerror = () => { s.remove(); no(); }; document.head.append(s); });
  pdfLib.GlobalWorkerOptions.workerSrc = CDN + 'pdf.worker.min.js';
  return pdfLib.getDocument({ url: '/api/voice/' + v.id, isEvalSupported: false, cMapUrl: CDN + 'cmaps/', cMapPacked: true, standardFontDataUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/standard_fonts/', ...extra }).promise;
}
// الغلاف = أول صفحة حقيقية من الكتاب (واحد واحد عشان ما يهنجش)
const covers = {}; let queue = Promise.resolve();
function cover(v, box) {
  const put = src => { const i = el('img'); i.src = src; i.alt = v.title; box.replaceChildren(i); box.classList.add('real'); };
  if (covers[v.id]) return put(covers[v.id]);
  const seeIt = new IntersectionObserver(es => {
    if (!es[0].isIntersecting) return; seeIt.disconnect();
    queue = queue.then(async () => {
      if (!box.isConnected || document.querySelector('.vpdf')) return;
      const d = await openPdf(v, { disableAutoFetch: true, disableStream: true });
      try {
        const p = await d.getPage(1), vp = p.getViewport({ scale: 360 / p.getViewport({ scale: 1 }).width }), cv = el('canvas');
        cv.dir = 'ltr'; cv.width = vp.width; cv.height = vp.height;
        await p.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
        put(covers[v.id] = cv.toDataURL('image/jpeg', .85));
      } finally { d.destroy(); }
    }).catch(() => {});
  });
  seeIt.observe(box);
}
async function reader(v, paths) {
  view1(v);
  const box = el('div', 'vpdf'), top = el('header'), stage = el('main'), bar = el('footer'), cv = el('canvas'), num = el('b', '', 'جاري التحميل…'), range = el('input');
  cv.dir = 'ltr';
  let doc, task, page = 1, zoom = 1, turn = 0;
  range.type = 'range'; range.min = 1; range.value = 1;
  const show = async n => {
    if (!doc) return;
    page = Math.min(doc.numPages, Math.max(1, n)); const mine = ++turn;
    const p = await doc.getPage(page); if (mine !== turn) return;
    task?.cancel();
    const fit = ((stage.clientWidth || box.clientWidth) - 16) / p.getViewport({ scale: 1 }).width, base = p.getViewport({ scale: fit * zoom }), dpr = Math.min(devicePixelRatio || 1, 3, Math.sqrt(12e6 / (base.width * base.height)));
    const vp = p.getViewport({ scale: fit * zoom * dpr });
    cv.width = vp.width; cv.height = vp.height; cv.style.width = base.width + 'px'; cv.style.height = base.height + 'px';
    num.textContent = page + ' / ' + doc.numPages; range.value = page; stage.scrollTop = 0;
    task = p.render({ canvasContext: cv.getContext('2d'), viewport: vp }); task.promise.catch(() => {});
    document.querySelector('.vword')?.remove();
    if (!pane.hidden) translate();
  };
  const pane = el('div', 'vtran'); pane.hidden = true; pane.dir = 'rtl'; pane.lang = 'ar';
  const cache = {};
  let weak = false;
  const gt = async q => {
    const ways = [
      async () => { const r = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ar&dt=t&q=' + encodeURIComponent(q)); if (!r.ok) throw 0; return (await r.json())[0].map(x => x[0]).join(''); },
      async () => { const r = await fetch('/api/translate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q }) }); if (!r.ok) throw 0; const j = await r.json(); if (!j.hq) weak = true; return j.t; }
    ];
    for (let i = 0; i < 2; i++) { for (const way of ways) { try { const t = await way(); if (t) return t; } catch (e) {} } await new Promise(ok => setTimeout(ok, 1200)); }
    throw new Error('translate');
  };
  const jobs = {}, src = {};
  const TERMS = { heat: 'الحرارة', temperature: 'درجة الحرارة', matter: 'المادة', mass: 'الكتلة', weight: 'الوزن', density: 'الكثافة', force: 'القوة', work: 'الشغل', energy: 'الطاقة', power: 'القدرة', pressure: 'الضغط', stress: 'الإجهاد', strain: 'الانفعال', elasticity: 'المرونة', viscosity: 'اللزوجة', velocity: 'السرعة المتجهة', speed: 'السرعة', acceleration: 'العجلة (التسارع)', momentum: 'كمية الحركة', torque: 'عزم الدوران', moment: 'العزم', dimension: 'البُعد', dimensions: 'الأبعاد', dimensionless: 'عديم الأبعاد', unit: 'وحدة', quantity: 'كمية', modulus: 'معامل المرونة', coefficient: 'معامل', expansion: 'التمدد', conduction: 'التوصيل', convection: 'الحمل', radiation: 'الإشعاع', tension: 'الشد', fluid: 'مائع', flow: 'السريان', buoyancy: 'قوة الطفو', capacity: 'السعة', 'surface tension': 'التوتر السطحي', 'specific heat': 'الحرارة النوعية', 'latent heat': 'الحرارة الكامنة', 'heat capacity': 'السعة الحرارية', 'bulk modulus': 'معامل المرونة الحجمي', "young's modulus": 'معامل يونج', 'shear modulus': 'معامل القص', 'thermal conductivity': 'الموصلية الحرارية' };
  const clean = w => w.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
  const lookup = async (word, next) => {
    const w = clean(word), two = w + ' ' + clean(next || ''), key = TERMS[two] ? two : w;
    if (!w) return;
    document.querySelector('.vword')?.remove();
    const card = el('div', 'vword'), out = el('p', '', TERMS[key] || 'جاري البحث…');
    card.append(btn('✕', () => card.remove()), el('b', '', key), out); pane.parentNode.append(card);
    if (TERMS[key]) return out.before(el('small', '', 'المصطلح العلمي'));
    try {
      const j = await (await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&dt=bd&q=' + encodeURIComponent(w))).json();
      out.textContent = j[0][0][0];
      (j[1] || []).forEach(g => card.append(el('small', '', 'معاني تانية: ' + g[1].slice(0, 5).join('، '))));
    } catch (e) { out.textContent = 'تعذر البحث، جرّب تاني'; }
  };
  const original = line => {
    const d = el('div', 'vsrc'), words = line.split(/\s+/); d.dir = 'ltr'; d.lang = 'en';
    words.forEach((w, i) => { const s = el('span', '', w); s.onclick = () => lookup(w, words[i + 1]); d.append(s, ' '); });
    return d;
  };
  const load = n => jobs[n] ||= (async () => {
    const items = (await (await doc.getPage(n)).getTextContent()).items;
    let text = '', prev = null;
    for (const i of items) {
      if (!i.str.trim()) { if (i.str && !/\s$/.test(text)) text += ' '; continue; }
      const x = i.transform[4], y = i.transform[5], h = i.height || 10;
      if (prev) {
        const dy = Math.abs(y - prev.y), big = Math.max(h, prev.h);
        if (dy > big * .7) {
          const stop = dy > big * 1.9 || h > prev.h * 1.15 || h < prev.h * .85 || /[.:!?]\s*$/.test(text) || /^\s*([•▪●\-–]|\d{1,2}[.)]|[a-zA-Z][.)])\s?/.test(i.str);
          if (stop) text = text.trimEnd() + '\n'; else if (/[a-z]-$/.test(text)) text = text.slice(0, -1); else if (!/\s$/.test(text)) text += ' ';
        } else if (x - prev.end > h * .2 && !/\s$/.test(text)) text += ' ';
      }
      text += i.str; prev = { y, h, end: x + i.width };
    }
    text = text.normalize('NFKC').trim();
    src[n] = text.split('\n').map(t => t.trim()).filter(Boolean);
    const parts = [''];
    for (const s of text.split(/(?<=[.!?\n])/)) for (const piece of s.match(/[\s\S]{1,3000}/g) || []) { if ((parts[parts.length - 1] + piece).length > 3000) parts.push(''); parts[parts.length - 1] += piece; }
    weak = false; const key = 'vtr3_' + v.id + '_' + n;
    try { const saved = localStorage.getItem(key); if (saved) return saved; } catch (e) {}
    const out = []; for (const q of parts.filter(q => q.trim())) out.push(await gt(q));
    const all = out.join('\n'); try { if (!weak) localStorage.setItem(key, all); } catch (e) {} return all;
  })().catch(e => { delete jobs[n]; throw e; });
  const translate = async () => {
    const n = page; pane.replaceChildren(el('p', 'vwait', 'جاري ترجمة صفحة ' + n + '…')); pane.scrollTop = 0;
    try {
      const out = await load(n); if (n !== page) return;
      if (!out) return pane.replaceChildren(el('p', '', 'الصفحة دي صورة (سكانر) ومفيهاش نص يتترجم'));
      const art = el('div', 'vpage'); art.append(el('h4', '', 'صفحة ' + n));
      const tg = btn('📖 قارن بالأصل الإنجليزي', () => { tg.textContent = art.classList.toggle('both') ? '✓ العربي بس' : '📖 قارن بالأصل الإنجليزي'; }); tg.className = 'vtg';
      const ar = out.split('\n').map(t => t.trim()).filter(Boolean), en = src[n] || [], pair = ar.length === en.length;
      ar.forEach((t, k) => { art.append(el(t.length < 60 && !/[.،؟!]$/.test(t) ? 'h5' : 'p', '', t)); if (pair && /[a-z]{2}/i.test(en[k])) art.append(original(en[k])); });
      if (!pair) en.forEach(t => art.append(original(t)));
      art.append(tg);
      pane.replaceChildren(art);
      if (n < doc.numPages) load(n + 1).catch(() => {});
    } catch (e) { if (n === page) pane.replaceChildren(el('p', '', 'خدمة الترجمة مشغولة دلوقتي، جرّب كمان شوية'), btn('🔁 حاول تاني', translate)); }
  };
  const trBtn = btn('🌐 ترجم الصفحة للعربي', () => { if (!doc) return; pane.hidden = !pane.hidden; box.classList.toggle('vtrmode', !pane.hidden); stage.hidden = !pane.hidden; trBtn.textContent = pane.hidden ? '🌐 ترجم الصفحة للعربي' : '📄 ارجع للصفحة الأصلية'; if (!pane.hidden) translate(); else show(page); });
  trBtn.className = 'vtrb';
  const shut = () => { document.querySelector('.vword')?.remove(); turn++; task?.cancel(); doc?.destroy(); box.remove(); };
  range.onchange = () => show(+range.value);
  top.append(btn('✕', shut), el('span', '', v.title), btn('➖', () => { if (!pane.hidden) return pane.style.fontSize = Math.max(.9, (parseFloat(pane.style.fontSize) || 1.15) - .1) + 'rem'; zoom = Math.max(1, zoom - .25); show(page); }), btn('➕', () => { if (!pane.hidden) return pane.style.fontSize = Math.min(2, (parseFloat(pane.style.fontSize) || 1.15) + .1) + 'rem'; zoom = Math.min(3, zoom + .25); show(page); }));
  const orig = el('a', '', '📄 الملف الأصلي'); orig.href = '/api/voice/' + v.id; orig.target = '_blank';
  bar.append(btn('→ السابق', () => show(page - 1)), num, btn('التالي ←', () => show(page + 1)), range, trBtn, btn('🔤 جرّب عرض خط تاني', () => { shut(); reader(v, !paths); }), orig);
  let x0 = 0, y0 = 0;
  stage.ontouchstart = e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; };
  stage.ontouchend = e => { const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (zoom === 1 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) show(page + (dx > 0 ? 1 : -1)); };
  stage.append(cv); box.append(top, stage, pane, bar); document.body.append(box);
  try {
    const d = await openPdf(v, { disableFontFace: paths });
    if (!box.isConnected) return d.destroy();
    doc = d; range.max = d.numPages; show(1);
  } catch (e) { num.textContent = 'تعذر فتح الملف'; }
}
const mk = (x, fn, cls, label) => { const b = btn(x, fn); b.className = cls; b.setAttribute('aria-label', label); document.body.append(b); return b; };

window.vBooks = { reader: v => reader(v), cover };
async function load() {
  if (document.hidden || document.querySelector('.mp.pl')) return;
  try {
    const r = await fetch('/api/voice', { cache: 'no-store' });
    if (!r.ok) { fab?.remove(); lib?.remove(); fab = lib = null; return; }
    const old = data.list.map(v => v.id).join(); data = await r.json();
    if (!fab) { fab = mk('🎙️', () => open('voice'), 'vfab', 'الرسائل الصوتية'); lib = mk('📚', () => open('home'), 'vfab lib', 'المكتبة'); }
    const top = of('voice')[0], fresh = top && top.ts > seen();
    fab.hidden = !data.admin; fab.textContent = fresh ? '🔴' : '🎙️';
    if (sheet && !sheet.querySelector('iframe') && old !== data.list.map(v => v.id).join() && !rec && !blob && !busyUp && !playing()) draw();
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
const fx = { clean: true, echo: true, level: 25, delay: 60, boost: 70 };
try { Object.assign(fx, JSON.parse(localStorage.getItem('vfx') || '{}')); } catch (e) {}
function settings() {
  const box = el('div', 'vc vfx'), saveFx = () => { try { localStorage.setItem('vfx', JSON.stringify(fx)); } catch (e) {} };
  const sw = (k, label) => { const l = el('label', '', label), i = el('input'); i.type = 'checkbox'; i.checked = fx[k]; i.dataset.k = k; i.onchange = () => { fx[k] = i.checked; saveFx(); sync(); }; l.append(i); return l; };
  const slider = (k, label, min, max, fmt) => { const l = el('label', '', label), o = el('b', '', fmt(fx[k])), i = el('input'); i.type = 'range'; i.min = min; i.max = max; i.value = fx[k]; i.dataset.k = k; i.oninput = () => { fx[k] = +i.value; o.textContent = fmt(fx[k]); saveFx(); }; l.append(o, i); return l; };
  const sync = () => box.querySelectorAll('input[type=range]').forEach(i => { i.disabled = i.dataset.k === 'boost' ? !fx.clean : !fx.echo; });
  box.onpointerenter = box.onfocusin = () => { box.querySelectorAll('input').forEach(i => { if (i.type === 'checkbox') i.checked = fx[i.dataset.k]; }); sync(); };
  box.append(el('b', '', '⚙️ إعدادات التسجيل'), sw('clean', '✨ محسّن الصوت'), slider('boost', 'قوة التحسين: ', 20, 100, v => v + '%'), sw('echo', '🔁 الإيكو (تكرار الكلمة)'),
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
      const k = fx.boost / 100;
      const eq = (type, freq, gain, q) => { const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; if (gain) f.gain.value = gain; if (q) f.Q.value = q; tail.connect(f); tail = f; };
      eq('highpass', 85); eq('peaking', 280, -4 * k, 1); eq('peaking', 3200, 4 * k, .9); eq('highshelf', 8000, 3 * k);
      const comp = ctx.createDynamicsCompressor(), gain = ctx.createGain(), lim = ctx.createDynamicsCompressor();
      comp.threshold.value = -24; comp.knee.value = 12; comp.ratio.value = 3; comp.attack.value = .005; comp.release.value = .2;
      gain.gain.value = 1 + .5 * k;
      lim.threshold.value = -3; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = .002; lim.release.value = .1;
      tail.connect(comp); comp.connect(gain); gain.connect(lim); tail = lim;
    }
    tail.connect(out);
    if (fx.echo) { // تكرار واحد واضح من غير تراكم
      const echo = ctx.createDelay(2), wet = ctx.createGain(), thin = ctx.createBiquadFilter();
      thin.type = 'highpass'; thin.frequency.value = 200; echo.delayTime.value = fx.delay / 100; wet.gain.value = fx.level / 100;
      tail.connect(thin); thin.connect(echo); echo.connect(wet); wet.connect(out);
    }
    const type = ['audio/mp4', 'audio/webm', 'audio/ogg'].find(t => MediaRecorder.isTypeSupported(t)), parts = [];
    rec = new MediaRecorder(out.stream, { mimeType: type, audioBitsPerSecond: 128000 });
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
function linked(v) {
  const c = el('div', 'vc vlink'), yt = v.site === 'yt';
  const p = btn('', () => {
    view1(v); document.querySelectorAll('audio').forEach(a => a.pause());
    sheet?.querySelectorAll('iframe').forEach(f => f.parentNode.replaceWith(f.parentNode.poster));
    const box = el('div', 'vframe' + (yt ? '' : ' tt')), f = el('iframe');
    f.src = yt ? 'https://www.youtube-nocookie.com/embed/' + v.vid + '?autoplay=1&playsinline=1' : 'https://www.tiktok.com/player/v1/' + v.vid + '?autoplay=1';
    f.allow = 'autoplay; encrypted-media; fullscreen'; f.title = v.title; box.append(f); box.poster = p; p.replaceWith(box);
  });
  p.className = 'vposter ' + v.site; p.append(el('i', '', '▶'), el('span', '', yt ? 'يوتيوب' : 'تيك توك'));
  if (yt) p.style.backgroundImage = 'linear-gradient(#0003,#000a),url(https://i.ytimg.com/vi/' + v.vid + '/hqdefault.jpg)';
  c.append(el('b', '', v.title), p); tools(c, v); return c;
}
function linkBox() {
  const box = el('div', 'vc'), t = el('input'), u = el('input'); t.placeholder = 'العنوان'; u.placeholder = 'الصق رابط يوتيوب أو تيك توك';
  const go = btn('🔗 أضف الرابط', async () => {
    go.disabled = true;
    const r = await fetch('/api/voice/link?' + new URLSearchParams({ url: u.value, title: t.value }), { method: 'POST', headers: { 'x-up': '1' } }).catch(() => null);
    go.disabled = false;
    if (!r?.ok) return alert('الرابط غير مدعوم. استخدم رابط الفيديو الكامل');
    await refresh();
  });
  box.append(el('b', '', '🔗 إضافة من رابط'), t, u, go); return box;
}
function player(v) {
  const main = (v.kind || 'voice') === 'voice', c = el('div', 'vc vpl' + (main ? ' vmain' : '')), a = el('audio'), cv = el('canvas'), seek = el('input'), time = el('small', '', '00:00'), url = '/api/voice/' + v.id;
  a.preload = 'none'; a.src = url; cv.width = 600; cv.height = main ? 80 : 90; seek.type = 'range'; seek.min = 0; seek.max = 1000; seek.value = 0;
  let an, bins, last = 0;
  const paint = now => {
    if (!c.isConnected && !a.paused) return;
    if (!a.paused) requestAnimationFrame(paint);
    if (now && now - last < 50) return; last = now || 0;
    const g = cv.getContext('2d'), H = cv.height, n = main ? 40 : 60; g.clearRect(0, 0, 600, H); if (an) an.getByteFrequencyData(bins);
    const grad = g.createLinearGradient(0, 0, 600, 0); grad.addColorStop(0, '#3ee6d0'); grad.addColorStop(.5, '#8f7bff'); grad.addColorStop(1, '#ff6fb5');
    g.lineCap = 'round'; g.lineWidth = main ? 8 : 4;
    for (let i = 0; i < n; i++) {
      const j = main ? Math.floor(Math.abs(i - n / 2)) + 2 : i % 56 + 2;
      const live = a.paused ? .15 + .2 * Math.abs(Math.sin(i * .6)) : an ? bins[j] / 255 : .15 + .75 * Math.abs(Math.sin((now || 0) / 180 + i * .7) * Math.sin(i * .23 + (now || 0) / 530));
      const h = Math.max(2, live * (H - 10)), x = (i + .5) * 600 / n, played = i / n <= seek.value / 1000;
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
  a.onended = () => {
    document.querySelector('.vthx')?.remove();
    const t = el('div', 'vthx'); t.append(el('i', '', '🌟'), el('b', '', 'شكرًا إنك سمعت التسجيل للآخر'), el('span', '', 'بالتوفيق يا بطل، ربنا ينفعك باللي سمعته'), btn('تمام', () => t.remove()));
    document.body.append(t); setTimeout(() => t.remove(), 8000);
  };
  const total = () => isFinite(a.duration) ? a.duration : 0;
  a.ontimeupdate = () => { const d = total(); if (d) seek.value = a.currentTime / d * 1000; time.firstChild.nodeValue = clock(a.currentTime) + (d ? ' / ' + clock(d) : ''); };
  seek.oninput = () => { if (total()) a.currentTime = seek.value / 1000 * total(); };
  const skip = n => () => { a.currentTime = Math.max(0, a.currentTime + n); };
  const speed = btn('1×', () => { a.playbackRate = a.playbackRate >= 2 ? 1 : a.playbackRate + .25; speed.textContent = a.playbackRate + '×'; });
  const row = el('div', 'vrow'); row.append(btn('⏪ 15', skip(-15)), play, btn('15 ⏩', skip(15)), speed);
  const dl = el('a', '', '⬇️ تحميل'); dl.href = url + '?dl=1';
  c.append(el('b', '', v.title), el('small', '', new Date(v.ts).toLocaleString('ar-EG')), cv, seek, time, row, a, dl);
  if (main) {
    const show = () => { heart.textContent = (v.liked ? '❤️ ' : '🤍 ') + (v.likes || 0); heart.setAttribute('aria-pressed', !!v.liked); };
    const heart = btn('', async () => {
      heart.disabled = true;
      try { const r = await fetch('/api/voice/' + v.id + '/like', { method: 'POST', headers: { 'x-up': '1' } }); if (r.ok) { Object.assign(v, await r.json()); show(); } } catch (e) {}
      heart.disabled = false;
    });
    heart.className = 'vheart'; show(); c.append(heart);
  }
  if (main) {
    const bar = el('div', 'vrow'); bar.append(play, time, c.querySelector('.vheart'), speed);
    c.replaceChildren(c.querySelector('b'), cv, seek, bar, a);
    if (data.admin) { const d = el('details', 'vctl'); d.append(el('summary', '', '⚙️ تحكم')); tools(d, v); c.append(d); }
  } else tools(c, v);
  requestAnimationFrame(() => paint());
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
  const c = el('div', 'vk'), cv = el('div', 'vcv', v.title), read = btn('📖 اقرأ الآن', () => reader(v)), dl = el('a', '', '⬇️ تحميل');
  cv.style.setProperty('--a', KINDS[k][2]); cv.style.setProperty('--b', KINDS[k][3]);
  read.className = 'vread'; dl.href = '/api/voice/' + v.id + '?dl=1';
  cv.onclick = () => reader(v);
  c.append(cv, el('b', 'vname', v.title), el('small', '', new Date(v.ts).toLocaleDateString('ar-EG')), read, dl);
  if (Date.now() - v.ts < 3 * 864e5) c.append(el('span', 'vnew', 'جديد ✨'));
  tools(c, v); cover(v, cv); return c;
}
function picker(kind, accept, label) {
  const box = el('div', 'vc'), t = el('input'), f = el('input'); t.placeholder = 'العنوان'; f.type = 'file'; f.accept = accept;
  const go = btn(label, () => upload(kind, t.value, f.files[0], go)); box.append(t, f, go); return box;
}
function draw() {
  if (rec || blob) return;
  const s = el('div', 'vsh'), h = el('header'), k = KINDS[view];
  sheet.classList.toggle('full', !!k || view === 'voice');
  const go = v => { if (busyUp) return; if (v === 'book' && !data.admin) { location.href = '/books'; return; } if (KINDS[v]) history.pushState({ vlib: 1 }, ''); view = v; draw(); };
  h.append(el('h3', '', view === 'voice' ? '🎙️ الرسائل الصوتية' : k ? k[0] + ' ' + k[1] : '📚 المكتبة'), btn('✕', () => { if (!busyUp) close(); })); s.append(h);
  if (k) s.append(btn('→ رجوع للمكتبات', () => history.state?.vlib ? history.back() : go('home')));
  if (view === 'home') {
    const t = el('div', 'vt'), top = el('div', 'vban vhead');
    top.append(el('i', '', '📚'), el('b', '', 'مكتبتك كلها في مكان واحد'), el('small', '', 'اختار قسم وابدأ رحلتك 🌟'));
    sheet.classList.add('full'); s.append(top);
    for (const [key, [icon, name, a, b]] of Object.entries(KINDS)) {
      const x = btn('', () => go(key)); x.style.setProperty('--a', a); x.style.setProperty('--b', b);
      const info = el('span'); info.append(el('b', '', name), el('small', '', { audio: 'محاضرات ومقاطع تسمعها', book: 'كتب المنهج', general: 'كتب برّه المنهج' }[key]));
      x.append(el('i', '', icon), info, el('em', '', String(of(key).length))); t.append(x);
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
    if (data.admin) s.append(picker(view, view === 'audio' ? 'audio/*,video/mp4,video/webm' : 'application/pdf,.pdf', view === 'audio' ? '⬆️ ارفع صوت أو فيديو' : '⬆️ ارفع للمكتبة'));
    if (data.admin && view === 'audio') s.append(linkBox());
    const g = el('div', view === 'audio' ? '' : 'vg'), find = el('input'), cards = of(view).map(v => [v.title, v.type === 'link' ? linked(v) : view === 'audio' ? player(v) : book(v, view)]);
    find.placeholder = '🔎 دوّر بالاسم'; find.oninput = () => cards.forEach(([t, c]) => { c.hidden = !t.toLowerCase().includes(find.value.trim().toLowerCase()); });
    const hero = el('div', 'vban'); hero.style.setProperty('--a', k[2]); hero.style.setProperty('--b', k[3]);
    hero.append(el('i', '', k[0]), el('b', '', { audio: 'اسمع وذاكر، كل دقيقة بتفرق 💪', book: 'كل صفحة بتقرّبك من القمة 🏆', general: 'اقرأ برّه المنهج ووسّع أفقك 🚀' }[view]), el('small', '', 'عدد المحتويات: ' + cards.length));
    g.append(...cards.map(x => x[1])); s.append(hero, find);
    s.append(g);
  }
  if (view !== 'home' && !of(view).length) s.append(el('p', '', 'لسه مفيش حاجة هنا'));
  sheet.replaceChildren(s);
}
setInterval(() => document.documentElement.classList.toggle('vbusy', !!document.querySelector('.mp.pl,.mp.fsx')), 1000);
setInterval(() => { paintHome(); paintAdmin(); }, 1000); addEventListener('beforeunload', e => { if (rec || blob || busyUp) e.preventDefault(); }); addEventListener('popstate', () => { if (sheet && KINDS[view] && !busyUp) { document.querySelector('.vpdf')?.remove(); view = 'home'; draw(); } });
setInterval(load, 20000); document.addEventListener('visibilitychange', load); load();
})();

// رسائل الواتساب الجاهزة (للأدمن بس)
(() => {
  let list = [], btn, box, stop = false;
  const mk = (t, x, c) => { const e = document.createElement(t); if (x) e.textContent = x; if (c) e.style.cssText = c; return e; };
  const full = m => m.body + '\n' + location.origin;
  const action = (label, fn) => { const b = mk('button', label, 'border:0;border-radius:99px;padding:10px 16px;margin:4px;cursor:pointer;background:#ffffff22;color:#fff;font:inherit'); b.onclick = fn; return b; };
  async function load(id) {
    try {
      const r = await fetch('/api/wa' + (id ? '?id=' + id : ''), id ? { method: 'DELETE', headers: { 'x-up': '1' } } : { cache: 'no-store' });
      if (r.status === 401) { stop = true; btn?.remove(); return; }
      if (r.ok) { list = (await r.json()).list; paint(); }
    } catch (e) {}
  }
  function paint() {
    if (!btn) { btn = mk('button', '', 'position:fixed;left:12px;bottom:170px;z-index:890;border:0;border-radius:99px;padding:13px 18px;background:#25d366;color:#06310f;font-weight:800;box-shadow:0 8px 22px #0006'); btn.onclick = open; document.body.append(btn); }
    btn.textContent = '📲 واتساب (' + list.length + ')'; btn.hidden = !list.length;
    if (box) draw();
  }
  function open() { box = mk('div', '', 'position:fixed;inset:0;z-index:100800;overflow:auto;direction:rtl;background:#0d1330;color:#fff;padding:16px'); document.body.append(box); draw(); }
  function draw() {
    box.replaceChildren(mk('h3', '📲 رسائل جاهزة للجروب'), action('✕ إغلاق', () => { box.remove(); box = null; }));
    for (const m of list) {
      const card = mk('div', '', 'background:#075e54;border-radius:18px;padding:14px;margin:12px auto;max-width:520px');
      card.append(mk('div', full(m), 'white-space:pre-wrap;overflow-wrap:anywhere'),
        action('🟢 أرسل على واتساب', () => window.open('https://wa.me/?text=' + encodeURIComponent(full(m)), '_blank')),
        action('📋 نسخ', () => navigator.clipboard.writeText(full(m)).then(() => alert('اتنسخت'), () => alert('النسخ ما اشتغلش'))),
        action('✔️ تم', () => load(m.id)));
      box.append(card);
    }
    if (!list.length) box.append(mk('p', 'مفيش رسائل مستنية ✅'));
  }
  const tick = () => { if (!stop && !document.hidden) load(); };
  setInterval(tick, 8000); setTimeout(tick, 2000);
})();
