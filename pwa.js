/* تطبيق المنصة: نافذة التثبيت + ضبط شكل التطبيق المثبّت */
(() => {
'use strict';
const ua = navigator.userAgent || '';
const installed = () => matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches && !document.fullscreenElement || navigator.standalone === true;
const ipad = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
const ios = ipad || /iPhone|iPod/.test(ua);
const inApp = /FBAN|FBAV|FB_IAB|Instagram|Line\/|Snapchat|TikTok|; wv\)/.test(ua);

let prompt_ = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt_ = e; const b = document.getElementById('instB'); if (b) b.hidden = false });

if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => { });

const app = installed();
if (app) {
  document.documentElement.classList.add('is-app');
  /* التطبيق المثبّت ما يسألش «بتذاكر من إيه؟» — بيتعرف على الجهاز لوحده */
  try { if (navigator.maxTouchPoints > 1 && !localStorage.getItem('devpref')) localStorage.setItem('devpref', Math.min(screen.width, screen.height) < 600 ? 'phone' : 'tablet') } catch (e) { }
}

const css = document.createElement('style');
css.textContent = `
html.is-app #instB,html.is-app #lvapp{display:none!important}
html.is-app body{-webkit-tap-highlight-color:transparent;overscroll-behavior-x:none}
html.is-app :is(button,.lk,.top,#menu,.qk a){-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
@media (orientation:landscape) and (min-width:900px){html.is-app .top1 canvas{max-height:52vh;object-fit:contain}}
#pwa{position:fixed;inset:0;z-index:100600;display:flex;align-items:flex-end;justify-content:center;background:#050a1ecc;direction:rtl}
#pwa .s{width:100%;max-width:460px;max-height:92vh;max-height:92dvh;overflow:auto;box-sizing:border-box;padding:22px 20px calc(18px + env(safe-area-inset-bottom,0px));border-radius:28px 28px 0 0;background:#141b45;color:#fff;text-align:center;box-shadow:0 -20px 60px #0008;animation:pwaup .3s ease-out}
@media (min-width:700px){#pwa{align-items:center}#pwa .s{border-radius:28px}}
@keyframes pwaup{from{transform:translateY(40px);opacity:0}}
#pwa img{width:84px;height:84px}
#pwa h2{margin:8px 0 2px;font:700 1.3rem 'Readex Pro',Tahoma,sans-serif}
#pwa p{margin:0 0 14px;opacity:.75;font-size:.92rem}
#pwa ol{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:8px;text-align:start;counter-reset:n}
#pwa li{counter-increment:n;display:flex;gap:12px;align-items:center;background:#ffffff12;border-radius:14px;padding:11px 14px;line-height:1.6}
#pwa li::before{content:counter(n);flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#ffc933;color:#1a1300;font-weight:700}
#pwa button{width:100%;border:0;border-radius:16px;padding:14px;font:700 1rem 'Readex Pro',Tahoma,sans-serif;cursor:pointer;color:#fff;background:#ffffff1f;margin-top:8px}
#pwa button.go{background:linear-gradient(135deg,#6b5cf6,#139fbe)}
@media (prefers-reduced-motion:reduce){#pwa .s{animation:none}}`;
document.head.appendChild(css);

const li = a => '<ol>' + a.map(t => `<li><span>${t}</span></li>`).join('') + '</ol>';
function sheet() {
  let o = document.getElementById('pwa'); if (o) o.remove();
  o = document.createElement('div'); o.id = 'pwa'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
  const dev = ipad || Math.min(screen.width, screen.height) >= 600 ? 'التابلت' : 'الموبايل';
  let body, btns = '<button type="button" data-c>تمام</button>';
  if (prompt_) { body = '<p>يفتح بملء الشاشة من أيقونته، وتوصلك الإشعارات.</p>'; btns = '<button type="button" class="go" data-i>ثبّت التطبيق</button><button type="button" data-c>بعدين</button>' }
  else if (inApp) { body = '<p>المتصفح ده مش بيسمح بالتثبيت.</p>' + li([ios ? 'افتح القائمة واختار «فتح في Safari»' : 'افتح القائمة ⋮ واختار «فتح في Chrome»', 'بعدها اضغط «تنزيل التطبيق» تاني']); btns = '<button type="button" class="go" data-l>انسخ رابط المنصة</button>' + btns }
  else if (ios) body = li(['اضغط زر المشاركة <b>⬆️</b> في المتصفح', 'اختار «إضافة إلى الشاشة الرئيسية»', 'اضغط «إضافة»، وافتح المنصة من الأيقونة الجديدة']);
  else body = li(['افتح قائمة المتصفح <b>⋮</b>', 'اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»', 'أكّد، وهتلاقي الأيقونة على شاشتك']);
  o.innerHTML = `<div class="s"><img src="/icon-192.png" alt=""><h2>نزّل المنصة على ${dev}</h2>${body}${btns}</div>`;
  document.body.appendChild(o);
  o.addEventListener('click', async e => {
    if (e.target === o || e.target.closest('[data-c]')) return o.remove();
    if (e.target.closest('[data-l]')) { const b = e.target.closest('[data-l]'); try { await navigator.clipboard.writeText(location.origin); b.textContent = 'اتنسخ ✅' } catch (x) { b.textContent = location.origin } return }
    if (e.target.closest('[data-i]') && prompt_) { const p = prompt_; prompt_ = null; o.remove(); p.prompt() }
  });
}
/* بيسبق أي مستمع قديم على زرار التنزيل */
addEventListener('click', e => { if (!e.target.closest || !e.target.closest('#instB')) return; e.preventDefault(); e.stopImmediatePropagation(); sheet() }, true);
addEventListener('appinstalled', () => { prompt_ = null; const o = document.getElementById('pwa'); if (o) o.remove(); const b = document.getElementById('instB'); if (b) b.hidden = true });
})();
