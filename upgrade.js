/* تحديث الواجهة: أنيميشن، بطاقة الترحيب، شاشة الدخول، دليل الجديد، دخول الحسابات */
(()=>{
const Q=(s,r=document)=>r.querySelector(s),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const I=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={vid:I('<rect x="3" y="5" width="18" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>'),quiz:I('<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4V3h6v1M9 13l2 2 4-4"/>'),up:I('<path d="M4 17l6-6 4 4 6-8M15 7h5v5"/>'),chat:I('<path d="M4 5h16v11H10l-5 4v-4H4z"/>'),cal:I('<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>'),me:I('<circle cx="12" cy="8" r="4"/><path d="M5 21c1-5 13-5 14 0"/>')};

document.head.insertAdjacentHTML('beforeend',`<style>
.nh .scn{border-radius:18px;overflow:hidden}.nh .scn svg{display:block;width:100%;height:auto}
.hud{background:linear-gradient(160deg,#1d2568,#10163f)!important;border:1px solid #ffffff1f!important;color:#fff;border-radius:24px!important}
html body #main .nh .hud .hud-w h2{color:#fff!important;-webkit-text-fill-color:#fff!important;background:none!important}html body #main .nh .hud .hud-w small{color:#ffd66b!important}html body #main .nh .hud .hud-w p{color:#cdd3ff!important}
html body #main .nh .hud .hud-g>div{background:#ffffff0f!important;border:1px solid #ffffff1a!important;border-radius:16px!important}
html body #main .nh .hud .hud-g i{display:grid!important;place-items:center;width:42px;height:42px;margin:0 auto 6px;border-radius:13px;font-style:normal;color:#10163f;background:#6ee7f9;animation:none!important}
html body #main .nh .hud .hud-g>div:nth-child(2) i{background:#ffd66b}html body #main .nh .hud .hud-g>div:nth-child(3) i{background:#ff9bb3}html body #main .nh .hud .hud-g i svg{width:24px;height:24px}
html body #main .nh .hud .hud-g b,html body #main .nh .hud .hud-g b em{color:#fff!important;-webkit-text-fill-color:#fff!important;background:none!important}html body #main .nh .hud .hud-g small{color:#cdd3ff!important}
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
@media(prefers-reduced-motion:reduce){#tour{animation:none}}
body small{opacity:1!important;font-size:max(.82rem,12px)}
#waFab{top:auto!important;bottom:110px!important;width:auto!important;height:auto!important;padding:12px 18px!important;border-radius:999px!important;background:#128c4a!important;color:#fff!important;font:800 .95rem system-ui!important;border:2px solid #fff!important}
html body.adm #main .atabs{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:8px!important}
html body.adm #main .atab{min-height:0!important;padding:10px 4px!important;border-radius:16px!important;font-size:.82rem!important;margin:0!important}
html body.adm #main .box{border-radius:20px!important;padding:16px!important;margin:12px 0!important}
html body.adm #main .box :is(input:not([type=checkbox]),select,textarea,.btn){min-height:44px;border-radius:12px;font-size:.92rem}
#spO header{background:#1d2568!important;color:#fff!important}#spO header *{color:#fff}
#spO .ms{background:#eef0f8!important}
#spO .m p{white-space:pre-line;line-height:1.9;font-size:1rem!important;border-radius:18px!important;padding:11px 15px!important;box-shadow:0 2px 8px #0000001a}
#spO .m.them p{background:#fff!important;color:#14172b!important;border:1px solid #dde0ee}
#spO .m.me p{background:linear-gradient(135deg,#3b45c4,#2a2f8f)!important;color:#fff!important}
#spO .m small{color:#4d5270!important}
#spO .ft input.in{background:#fff!important;color:#14172b!important;border:1px solid #c9cde4!important;border-radius:999px!important;font-size:1rem}
</style>`);

const card=(x,y,icon,t,c,d)=>`<g transform="translate(${x} ${y})"><g><rect x="-48" y="-36" width="96" height="76" rx="16" fill="#fff"/><circle cy="-15" r="13" fill="${c}"/><text y="-10" text-anchor="middle" font-size="15" font-weight="700" fill="#161d52" direction="ltr">${icon}</text><text y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#161d52">${t}</text><animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="4s" begin="${d}s" repeatCount="indefinite"/></g></g>`;
const scene=`<svg viewBox="0 0 360 225" role="img" aria-label="حساب وجبر ومثلثات"><defs><linearGradient id="ug" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#2b348f"/><stop offset="1" stop-color="#0f6f80"/></linearGradient></defs><rect width="360" height="225" fill="url(#ug)"/>
<path d="M180 80L65 160M180 80V165M180 80L295 160" stroke="#ffffff55" stroke-width="2" stroke-dasharray="3 7"><animate attributeName="stroke-dashoffset" values="20;0" dur="1.6s" repeatCount="indefinite"/></path>
<g transform="translate(180 70)"><circle r="56" fill="none" stroke="#ffd66b" stroke-width="3" stroke-linecap="round" stroke-dasharray="90 262"><animateTransform attributeName="transform" type="rotate" values="0;360" dur="7s" repeatCount="indefinite"/></circle><circle r="44" fill="#161d52"/><path d="M-28-5L0-19L28-5L0 9Z" fill="#ffd66b"/><path d="M-16 2v12q16 11 32 0V2L0 10Z" fill="#e9b94a"/><path d="M23-3v20" stroke="#ff8fab" stroke-width="3"/></g>
${card(65,170,'+ −','حساب','#ffd66b',0)}${card(180,175,'x²','جبر','#ff9bb3',.8)}${card(295,170,'△','مثلثات','#6ee7f9',1.6)}</svg>`;

let me=null,imp=null,seen=false;
function paint(){
  const s=Q('.nh .top1 .scn');
  if(s&&!s.dataset.up){s.dataset.up=1;s.innerHTML=scene;if(matchMedia('(prefers-reduced-motion:reduce)').matches){const v=Q('svg',s);v.setCurrentTime(4);v.pauseAnimations()}}
  document.querySelectorAll('.hud-g i:not([data-up])').forEach((e,k)=>{e.dataset.up=1;e.innerHTML=[IC.vid,IC.quiz,IC.up][k%3]});
  document.querySelectorAll('#aU .li').forEach(l=>{const a=Q('[data-a="uinfo"]',l);if(a&&!Q('[data-imp]',l)){const b=document.createElement('button');b.className='btn sm';b.style.cssText='flex:1 0 100%;background:#ffd66b;color:#171d4d;font-weight:800';b.dataset.imp=a.dataset.id;b.textContent='🔑 دخول الحساب والتحكم فيه';l.style.flexWrap='wrap';a.closest('span').after(b)}});
  const h=Q('.hud');
  document.querySelectorAll('#main .box>h3').forEach(e=>{if(e.textContent.includes('أنيميشن الموقع'))e.parentElement.style.display='none'});
  if(window.waFab){const a=Q('#waFab');let l=0;try{l=+localStorage.getItem('waTs')+3e5-Date.now()}catch(e){}if(a&&(!(l>0)||!document.body.classList.contains('adm')))a.remove();else if(!a&&l>0&&document.body.classList.contains('adm'))window.waFab()}
  tour();
}
setInterval(()=>paint(),5000);
setInterval(()=>tour(),400);
function tour(){
  if(!me||me==='admin1'||imp||seen||Q('#tour'))return;
  const k='tour1_'+me;try{if(localStorage.getItem(k))return}catch(e){}
  const rows=[['vid','المحاضرات','افتح المواد واختار المحاضرة، وتقدمك بيتحفظ'],['quiz','الكويزات','حل بعد كل محاضرة وشوف مستواك'],['chat','الدردشة والدعم','اسأل زمايلك أو ابعت للإدارة'],['cal','الجدول','مواعيدك القادمة في مكان واحد'],['me','حسابي','بياناتك وصورتك']];
  seen=true;try{localStorage.setItem(k,1)}catch(e){}post('/api/tour');
  document.body.insertAdjacentHTML('beforeend',`<div id="tour" role="dialog" aria-label="دليل المنصة"><h3>أهلاً بيك! ده دليلك السريع</h3><ul>${rows.map(r=>`<li>${IC[r[0]]}<div><b>${r[1]}</b><small>${r[2]}</small></div></li>`).join('')}</ul><footer>مع تحيات المنسق يوسف محمد</footer><button>فهمت، ابدأ</button></div>`);
  Q('#tour button').onclick=()=>Q('#tour').remove();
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
  try{const s=await(await fetch('/api/admin/state')).json();imp=s.imp;me=s.uid;seen=seen||s.seen;const f=s.lfix;if(f&&localStorage.getItem('lfx'+s.uid)!=f.ts){localStorage.setItem('lfx'+s.uid,f.ts);for(const k of ['wp_','done_']){const o=JSON.parse(localStorage.getItem(k+s.uid)||'{}');delete o[f.iid];localStorage.setItem(k+s.uid,JSON.stringify(o))}}}catch(e){}
  if(imp&&!Q('#imp')){document.body.insertAdjacentHTML('beforeend',`<div id="imp">أنت داخل حساب ${E(imp)}، وأي حاجة تعملها هتتسجل باسمه<button>رجوع لحساب الأدمن</button></div>`);Q('#imp button').onclick=async()=>{const r=await post('/api/admin/back');if(r.ok)location.href='/';else alert('سجّل دخول الأدمن من جديد')}}
  paint();
}
who();setInterval(()=>{if(!me)who()},4000);
})();

;document.head.insertAdjacentHTML('beforeend','<style>#tour{position:fixed!important;inset:0!important;z-index:100002!important;max-width:none!important;width:auto!important;height:auto!important;margin:0!important;transform:none!important;overflow:auto;border-radius:0!important;background:linear-gradient(160deg,#141a46,#2b2170)!important;color:#fff!important;padding:max(24px,env(safe-area-inset-top)) 20px max(24px,env(safe-area-inset-bottom))!important}#tour button{width:100%;min-height:54px}</style>');
