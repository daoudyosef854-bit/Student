/* تحديث الواجهة: أنيميشن، بطاقة الترحيب، شاشة الدخول، دليل الجديد، دخول الحسابات */
(()=>{
const Q=(s,r=document)=>r.querySelector(s),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const I=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={vid:I('<rect x="3" y="5" width="18" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>'),quiz:I('<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4V3h6v1M9 13l2 2 4-4"/>'),up:I('<path d="M4 17l6-6 4 4 6-8M15 7h5v5"/>'),chat:I('<path d="M4 5h16v11H10l-5 4v-4H4z"/>'),cal:I('<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>'),me:I('<circle cx="12" cy="8" r="4"/><path d="M5 21c1-5 13-5 14 0"/>')};

document.head.insertAdjacentHTML('beforeend',`<style>
.nh .scn{border-radius:18px;overflow:hidden}.nh .scn svg{display:block;width:100%;height:auto}
.hud{background:linear-gradient(160deg,#1d2568,#10163f)!important;border:1px solid #ffffff1f!important;color:#fff;border-radius:24px!important}
.hud .hud-w h2{color:#fff!important;-webkit-text-fill-color:#fff!important;background:none!important}.hud .hud-w small{color:#ffd66b!important}.hud .hud-w p{color:#cdd3ff!important}
.hud .hud-g>div{background:#ffffff0f!important;border:1px solid #ffffff1a!important;border-radius:16px!important}
.hud .hud-g i{display:grid!important;place-items:center;width:42px;height:42px;margin:0 auto 6px;border-radius:13px;font-style:normal;color:#10163f;background:#6ee7f9;animation:none!important}
.hud .hud-g>div:nth-child(2) i{background:#ffd66b}.hud .hud-g>div:nth-child(3) i{background:#ff9bb3}.hud .hud-g i svg{width:24px;height:24px}
.hud .hud-g b,.hud .hud-g b em{color:#fff!important;-webkit-text-fill-color:#fff!important;background:none!important}.hud .hud-g small{color:#cdd3ff!important}
#wlc.wp .wp-card{background:#131a4a!important;border:1px solid #ffd66b88!important;border-radius:32px!important;box-shadow:0 30px 80px #000a!important;text-align:center!important;color:#fff;overflow:visible!important;max-height:92dvh}
#wlc.wp .wp-card *{text-align:center}#wlc.wp .wp-av{margin:0 auto 10px!important;position:static!important;transform:none!important;box-shadow:0 0 0 5px #131a4a,0 0 0 7px #ffd66b!important}
#wlc.wp .wp-card .btn.y{width:100%;border-radius:999px!important;padding:15px!important;background:#ffd66b!important;color:#131a4a!important}
#tour,#imp{position:fixed;inset-inline:0;bottom:0;z-index:2147483000;direction:rtl}
#tour{margin:auto;max-width:520px;max-height:85dvh;overflow:auto;background:#fff;color:#171d4d;border-radius:28px 28px 0 0;padding:22px 20px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -12px 60px #0008;animation:tu .5s ease}
@keyframes tu{from{transform:translateY(100%)}}
#tour h3{margin:0 0 12px;font-size:21px;color:#171d4d}#tour li{display:flex;gap:12px;align-items:center;padding:9px 0;border-bottom:1px solid #e8eaf6;list-style:none}#tour ul{padding:0;margin:0}
#tour li svg{width:38px;height:38px;flex:none;padding:8px;border-radius:12px;background:#eef0ff;color:#3b3fb5}#tour li small{display:block;color:#5b6190}
#tour footer{text-align:center;margin:14px 0 10px;color:#8a6410;font-weight:700}#tour button,#imp button{width:100%;border:0;border-radius:999px;padding:13px;background:#1d2568;color:#fff;font:inherit;font-weight:700}
#imp{background:#ffd66b;color:#171d4d;padding:10px 14px calc(10px + env(safe-area-inset-bottom));text-align:center;font-weight:700}
@media(prefers-reduced-motion:reduce){#tour{animation:none}}</style>`);

const sym=['π','∑','√x','θ','∫','x²'].map((t,i)=>`<text x="${25+i*60}" y="${40+(i%3)*22}" fill="#aab6ff" font-size="17" opacity=".7">${t}<animateTransform attributeName="transform" type="translate" values="0 0;0 -9;0 0" dur="${3+i*.4}s" repeatCount="indefinite"/></text>`).join('');
const P='M30 190C90 188 105 140 150 143S215 150 245 105S290 62 318 55';
const scene=`<svg viewBox="0 0 360 225" role="img" aria-label="رحلة التقدم نحو التفوق"><rect width="360" height="225" fill="#111849"/>
<g stroke="#ffffff12">${[45,90,135,180].map(y=>`<path d="M0 ${y}H360"/>`).join('')}${[60,120,180,240,300].map(x=>`<path d="M${x} 0V225"/>`).join('')}</g>${sym}
<path d="M30 25V190H340" fill="none" stroke="#8d99e6" stroke-width="2"/>
<path d="${P}" fill="none" stroke="#6ee7f9" stroke-width="5" stroke-linecap="round" stroke-dasharray="380" stroke-dashoffset="0"><animate attributeName="stroke-dashoffset" values="380;0;0" keyTimes="0;.7;1" dur="6s" repeatCount="indefinite"/></path>
<circle r="8" fill="#ffd66b" stroke="#fff" stroke-width="3"><animateMotion path="${P}" keyPoints="0;1;1" keyTimes="0;.7;1" calcMode="linear" dur="6s" repeatCount="indefinite"/></circle>
<g transform="translate(318 33)"><path d="M-24 0L0-11L24 0L0 11Z" fill="#ffd66b"/><path d="M-13 6v9q13 9 26 0V6L0 12Z" fill="#e9b94a"/><path d="M19 2v17" stroke="#ff7b9c" stroke-width="3"/></g>
<g transform="translate(275 155)" fill="none" stroke="#ff9bb3" stroke-width="2"><circle r="24"/><path d="M0 0H24"/><animateTransform attributeName="transform" additive="sum" type="rotate" from="0" to="-360" dur="8s" repeatCount="indefinite"/></g>
<text x="185" y="215" text-anchor="middle" fill="#fff" font-size="15" font-weight="700">كل خطوة بتقرّبك من القمة</text></svg>`;

let me=null,imp=null;
function paint(){
  const s=Q('.nh .top1 .scn');
  if(s&&!s.dataset.up){s.dataset.up=1;s.innerHTML=scene;if(matchMedia('(prefers-reduced-motion:reduce)').matches){const v=Q('svg',s);v.setCurrentTime(4);v.pauseAnimations()}}
  document.querySelectorAll('.hud-g i:not([data-up])').forEach((e,k)=>{e.dataset.up=1;e.innerHTML=[IC.vid,IC.quiz,IC.up][k%3]});
  document.querySelectorAll('#aU .li').forEach(l=>{const a=Q('[data-a="uinfo"]',l);if(a&&!Q('[data-imp]',l)){const b=document.createElement('button');b.className='btn sm';b.dataset.imp=a.dataset.id;b.textContent='دخول الحساب';a.closest('span').after(b)}});
  tour();
}
function tour(){
  if(!me||me==='admin1'||imp||Q('#tour')||Q('#wlc')||!Q('.hud'))return;
  const k='tour1_'+me;try{if(localStorage.getItem(k))return}catch(e){}
  const rows=[['vid','المحاضرات','افتح المواد واختار المحاضرة، وتقدمك بيتحفظ'],['quiz','الكويزات','حل بعد كل محاضرة وشوف مستواك'],['chat','الدردشة والدعم','اسأل زمايلك أو ابعت للإدارة'],['cal','الجدول','مواعيدك القادمة في مكان واحد'],['me','حسابي','بياناتك وصورتك']];
  document.body.insertAdjacentHTML('beforeend',`<div id="tour" role="dialog" aria-label="دليل المنصة"><h3>أهلاً بيك! ده دليلك السريع</h3><ul>${rows.map(r=>`<li>${IC[r[0]]}<div><b>${r[1]}</b><small>${r[2]}</small></div></li>`).join('')}</ul><footer>مع تحيات المنسق يوسف محمد</footer><button>فهمت، ابدأ</button></div>`);
  Q('#tour button').onclick=()=>{try{localStorage.setItem(k,1)}catch(e){}Q('#tour').remove()};
}
async function post(u,b){
  let k='';try{k=localStorage.getItem('ak')||''}catch(e){}
  return fetch(u,{method:'POST',headers:{'content-type':'application/json','x-admin-key':k},body:JSON.stringify(b||{})});
}
addEventListener('click',async e=>{
  const b=e.target.closest&&e.target.closest('[data-imp]');if(!b)return;
  e.preventDefault();e.stopImmediatePropagation();b.disabled=true;
  try{const r=await post('/api/admin/as',{uid:b.dataset.imp});if(!r.ok)throw 0;location.href='/'}
  catch(x){b.disabled=false;alert('مقدرتش أدخل الحساب. تأكد إنك مسجل كأدمن وإن الحساب مش محظور.')}
},true);
let t=0;new MutationObserver(()=>{if(!t)t=requestAnimationFrame(()=>{t=0;paint()})}).observe(document.documentElement,{childList:true,subtree:true});
async function who(){
  try{const s=await(await fetch('/api/admin/state')).json();imp=s.imp;me=s.uid}catch(e){}
  if(imp&&!Q('#imp')){document.body.insertAdjacentHTML('beforeend',`<div id="imp">أنت داخل حساب ${E(imp)}، وأي حاجة تعملها هتتسجل باسمه<button>رجوع لحساب الأدمن</button></div>`);Q('#imp button').onclick=async()=>{const r=await post('/api/admin/back');if(r.ok)location.href='/';else alert('سجّل دخول الأدمن من جديد')}}
  paint();
}
who();setInterval(()=>{if(!me)who()},4000);
})();
