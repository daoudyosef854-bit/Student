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
@media(prefers-reduced-motion:reduce){#tour{animation:none}}</style>`);

const draw=(d,c,t)=>`<path d="${d}" pathLength="100" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-dasharray="100" stroke-dashoffset="0"><animate attributeName="stroke-dashoffset" values="100;100;0;0;100" keyTimes="0;${t};${t+.2};.92;1" dur="9s" repeatCount="indefinite"/></path>`;
const write=(x,y,v,t,z=15)=>`<text x="${x}" y="${y}" direction="ltr" text-anchor="middle" fill="#fff" font-size="${z}" font-weight="700">${v}<animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${t};${t+.08};.92;1" dur="9s" repeatCount="indefinite"/></text>`;
const steam=[0,1,2].map(i=>`<path d="M${303+i*8} 166q-6-8 0-15t0-13" fill="none" stroke="#fff" stroke-width="2" opacity="0"><animate attributeName="opacity" values="0;.7;0" dur="2.4s" begin="${i*.6}s" repeatCount="indefinite"/></path>`).join('');
const scene=`<svg viewBox="0 0 360 225" role="img" aria-label="سبورة رياضيات ومكتب مذاكرة"><rect width="360" height="225" fill="#1b2259"/>
<rect x="18" y="12" width="324" height="152" rx="12" fill="#0f5c56" stroke="#d9a75b" stroke-width="7"/>
${write(180,38,'رياضيات ممتعة، ومستقبل أكبر',0,14)}
${draw('M45 140H145M55 150V55','#bfe9df',.02)}${draw('M60 65Q100 205 140 65','#ffd66b',.14)}
${draw('M175 140L215 68L245 140Z','#ff9bb3',.3)}${draw('M292 68a30 30 0 1 1-.1 0M292 98L318 83','#7be0ff',.46)}
${write(105,70,'y = x²',.3)}${write(210,157,'a² + b² = c²',.5,13)}${write(295,150,'A = πr²',.66)}
<rect y="188" width="360" height="37" fill="#c98a4b"/><rect y="188" width="360" height="6" fill="#e5ab6c"/>
<g><rect x="28" y="176" width="70" height="12" rx="2" fill="#ff6b81"/><rect x="34" y="165" width="62" height="11" rx="2" fill="#ffd66b"/><rect x="31" y="154" width="60" height="11" rx="2" fill="#6ee7f9"/></g>
<path d="M148 188l8-38h58l8 38z" fill="#dfe4ff"/><rect x="160" y="155" width="50" height="27" rx="2" fill="#3b3fb5"/><text x="185" y="175" text-anchor="middle" fill="#fff" font-size="18">∑<animate attributeName="opacity" values="1;.3;1" dur="2s" repeatCount="indefinite"/></text>
<path d="M296 168h32v14q-2 8-16 8t-16-8z" fill="#fff"/><path d="M328 172q14 1 0 12" fill="none" stroke="#fff" stroke-width="3"/>${steam}
<g transform="translate(250 182)"><g><path d="M0 0l7-10 30-22 7 9-30 22z" fill="#ffd66b"/><path d="M0 0l7-10 6 9z" fill="#47301c"/><animateTransform attributeName="transform" type="translate" values="-6 0;8 -2;-6 0" dur="1.4s" repeatCount="indefinite"/></g></g></svg>`;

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
