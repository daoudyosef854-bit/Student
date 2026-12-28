(() => {
const W=[['حديث شريف','مَن سلك طريقًا يلتمس فيه علمًا سهّل الله له به طريقًا إلى الجنة','رواه مسلم'],['حديث شريف','إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى','متفق عليه'],['حديث شريف','المؤمن القوي خير وأحب إلى الله من المؤمن الضعيف، وفي كلٍّ خير','رواه مسلم'],['حديث شريف','خيركم من تعلّم القرآن وعلّمه','رواه البخاري'],['حديث شريف','من يُرد الله به خيرًا يفقهه في الدين','متفق عليه'],['حكمة','من جدّ وجد، ومن زرع حصد',''],['نصيحة','ذاكر قليلًا كل يوم، فالاستمرار أقوى من السهر ليلة الامتحان',''],['نصيحة','بعد كل درس حلّ مسألة بنفسك قبل أن ترى الحل','']];
document.head.insertAdjacentHTML('beforeend',`<style>
#wis{margin:16px 0;padding:24px 18px;border-radius:26px;text-align:center;background:linear-gradient(145deg,#0f3d3e,#14284b);border:2px solid #ffd66b;color:#fff;box-shadow:0 14px 34px #0005}
#wis b{color:#ffd66b}#wis p{font:700 1.35rem/2 'Amiri','Noto Naskh Arabic',serif;margin:10px 0;min-height:5.4em;display:grid;place-items:center;transition:opacity .4s}
.hud-w small,#wlc small{color:#fff!important;opacity:1!important;font-size:1.05rem!important;font-weight:800;background:#14284b;padding:4px 14px;border-radius:99px;display:inline-block}
#shr{position:fixed;inset:auto 12px 90px;z-index:9999;max-width:460px;margin:auto;background:#fff;color:#111;border-radius:20px;padding:16px;box-shadow:0 10px 40px #0008;white-space:pre-line}
#shr a,#shr button{display:inline-block;margin:10px 4px 0;padding:10px 18px;border:0;border-radius:99px;background:#128c4a;color:#fff;font:700 1rem inherit;text-decoration:none}</style>`);
let n=new Date().getDate()%W.length;
const paint=()=>{const e=document.getElementById('wis');if(!e)return;const c=window.YX?.S||{};e.hidden=!!c.wisOff;const u=(c.wisdom||'').split('\n').filter(Boolean),L=u.length?u.map(x=>['✨',x,'']):W,[k,t,s]=L[n%L.length];e.innerHTML='<b></b><p></p><small></small>';[k,t,s].forEach((v,i)=>e.children[i].textContent=v)};
function sky(c){const g=c.getContext('2d');c.width=700;c.height=360;let t=0;const O=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()};(function f(){if(!c.isConnected)return;t+=.016;
const b=g.createLinearGradient(0,0,0,360);b.addColorStop(0,'#1b2a6b');b.addColorStop(.55,'#b4508a');b.addColorStop(1,'#ffc371');g.fillStyle=b;g.fillRect(0,0,700,360);
g.globalAlpha=.25;O(500,190,70+Math.sin(t*2)*6,'#ffe9a8');g.globalAlpha=1;O(500,190,48,'#ffe28a');
[['#4a4e8f',220,30,0],['#24665f',265,24,2],['#123f36',310,16,4]].forEach(([col,y,h,p])=>{g.fillStyle=col;g.beginPath();g.moveTo(0,360);for(let x=0;x<=700;x+=10)g.lineTo(x,y+Math.sin(x/110+p)*h);g.lineTo(700,360);g.fill()});
[70,135,590,650].forEach((x,i)=>{const s=Math.sin(t*1.4+i)*5;g.fillStyle='#3b2a20';g.fillRect(x-4,270,8,60);O(x+s,255,30,'#1f7a53');O(x-18+s,275,22,'#2a9463');O(x+18+s,275,22,'#186345')});
g.strokeStyle='#14204a';g.lineWidth=3;for(let i=0;i<5;i++){const x=(t*45+i*60)%780-40,y=70+i%3*25+Math.sin(t+i)*8,w=Math.sin(t*8+i)*7;g.beginPath();g.moveTo(x-12,y-w);g.quadraticCurveTo(x-5,y-4,x,y);g.quadraticCurveTo(x+5,y-4,x+12,y-w);g.stroke()}
for(let i=0;i<18;i++){g.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i));O((i*97+t*8)%700,280+i*37%70+Math.sin(t+i)*9,2.5,'#fff3a0')}g.globalAlpha=1;
requestAnimationFrame(f)})()}
new MutationObserver(()=>{const c=document.getElementById('w3');if(c&&!c.dataset.sky){const x=c.cloneNode();x.dataset.sky=x.dataset.on=1;c.replaceWith(x);sky(x)}
const m=document.querySelector('#main .nh');if(m&&!document.getElementById('wis')){const e=document.createElement('section');e.id='wis';const a=m.querySelector('.motto');a?a.after(e):m.prepend(e);paint()}}).observe(document.body,{childList:true,subtree:true});
setInterval(()=>{n++;paint()},9000);
function share(head,title,path){document.getElementById('shr')?.remove();const msg=`🌟 ${head} 🌟\n\n📌 ${title}\n\n👇 ادخل من الرابط:\n${location.origin}${path}\n\nبالتوفيق يا أبطال 💪`;const d=document.createElement('div');d.id='shr';d.textContent=msg;d.insertAdjacentHTML('beforeend',`<br><a target="_blank" href="https://wa.me/?text=${encodeURIComponent(msg)}">مشاركة على واتساب</a><button>إغلاق</button>`);d.querySelector('button').onclick=()=>d.remove();document.body.appendChild(d)}
const F=window.fetch;window.fetch=async(u,o)=>{const r=await F(u,o);try{if(r.ok&&String(u).endsWith('/api/db')&&o?.body){const {c,i,d}=JSON.parse(o.body),once=k=>!localStorage[k]&&(localStorage[k]=1);
if(d&&c==='items'&&once('sh_'+i))share('محاضرة جديدة',d.title||'',`/#/s/${d.sid||''}`);
if(d&&c==='quizzes'&&!d.closed&&once('sh_'+i))share('كويز جديد',d.title||'',`/#/q/${i}`);
const h=c==='settings'&&d?.honors?.at(-1);if(h&&Date.now()-h.ts<60000&&once('cg_'+(h.key||h.id)))for(const [k,z] of h.top.entries())F('/api/notices/send',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({kind:'ann',to:z.uid,title:'🏆 مبروك',text:'مبروك يا '+z.name+'! مركزك '+(k+1)+' في «'+h.title+'» 🎉'})});
if(h&&Date.now()-h.ts<60000&&once('sh_'+h.id))share('إعلان الأوائل 🏆',h.title+'\n'+h.top.slice(0,3).map((z,k)=>['🥇','🥈','🥉'][k]+' '+z.name).join('\n'),'/')}}catch(e){}return r};
})();
(() => {
const X=()=>window.YX||{},$=s=>document.querySelector(s);
document.head.insertAdjacentHTML('beforeend',`<style>
.qhero{border-radius:28px!important;background:linear-gradient(135deg,#14284b,#4b2fb5)!important;color:#fff;box-shadow:0 14px 34px #0005}
.qbx{border-radius:24px!important;border:1px solid #7a6bff66!important;padding:20px!important;font-size:1.15rem;line-height:1.9;box-shadow:0 10px 28px #0003}
.opt{display:flex!important;align-items:center;gap:10px;padding:14px 16px!important;margin:9px 0;border-radius:18px!important;border:2px solid #7a6bff55!important;transition:.2s}
.opt:has(input:checked){border-color:#ffc933!important;background:#ffc93326;transform:scale(1.02)}
.qtm{position:sticky!important;top:8px;z-index:20;border-radius:24px!important;background:#14284b!important;color:#fff;border:2px solid #ffd66b}
.qtr{animation:beat 1s ease-in-out infinite;filter:drop-shadow(0 0 8px #3ddcff)}@keyframes beat{50%{transform:scale(1.08)}}
.gr,.gtx,.gimw{border-radius:18px!important;line-height:1.9}.gr input,.gr textarea{font-size:1.1rem;padding:12px;border-radius:14px}
body.adm #main .box{border-radius:22px;border:1px solid #7a6bff44;box-shadow:0 8px 24px #0002}
.hq{overflow:hidden;max-width:100%}.hpod{display:flex;align-items:flex-end;justify-content:center;gap:6px}.hpod>*{flex:1;min-width:0;max-width:170px;overflow-wrap:anywhere;font-size:clamp(.72rem,3.2vw,1rem)}.hrest{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}</style>`);
const say=m=>{const e=$('#aim');if(e)e.textContent=m};
const add=qs=>{const b=$('#qb2');b.innerHTML='';qs.forEach(q=>X().addQ(q));say('اتضاف '+qs.length+' سؤال، راجعهم وبعدين احفظ')};
function parse(t){const out=[];let q;for(let l of t.split('\n')){l=l.trim();if(!l){q=null;continue}const star=/^[*✓✔]|[*✓✔]$/.test(l),lt=l.match(/^[*✓✔]?\s*(?:[أإابجدهـ]|[a-e])\s*[).\-]\s*(.+)$/i),isQ=/^(س\s*)?[0-9٠-٩]+\s*[).\-:]/.test(l)||/[؟?]$/.test(l);if(q&&(lt||star||!isQ)){if(star)q.a=q.o.length;q.o.push((lt?lt[1]:l).replace(/^[*✓✔]\s*|\s*[*✓✔]+$/g,''))}else{q={t:'mc',q:l.replace(/^(س\s*)?[0-9٠-٩]+\s*[).\-:]\s*/,''),o:[],a:-1};out.push(q)}}out.forEach(q=>{if(!q.o.length)q.t='essay'});return out}
function panel(){const b=$('#qb2');if(b&&!$('#aibox'))b.insertAdjacentHTML('beforebegin',`<div id="aibox" class="box"><h3>✨ أضف الكويز كله مرة واحدة</h3><textarea id="ait" rows="6" placeholder="اكتب طلبك (مثال: 10 أسئلة على النهايات)، أو الصق الأسئلة وعلّم الإجابة الصح بنجمة *"></textarea><div class="row"><button class="btn" type="button" data-y="auto">✨ أضف للكويز</button></div><small id="aim"></small></div>`);
const m=$('#main');if(m&&location.hash.startsWith('#/admin')&&document.body.classList.contains('adm')&&!$('#ctl')&&X().S){const s=X().S;m.insertAdjacentHTML('beforeend',`<div id="ctl" class="box"><h3>🎛️ مربع الحكم وشاشة التحميل</h3><label><input type="checkbox" id="c_on" ${s.wisOff?'':'checked'}> إظهار مربع الحكم</label><textarea id="c_w" rows="5" placeholder="حكمة أو حديث في كل سطر (فاضي = الافتراضي)"></textarea><input id="c_s" placeholder="اسم المنصة في شاشة التحميل"><button class="btn" type="button" data-y="save">حفظ</button></div>`);$('#c_w').value=s.wisdom||'';$('#c_s').value=s.splash||''}
const br=$('#brand');if(br&&br.textContent&&!br.querySelector('img'))br.insertAdjacentHTML('afterbegin','<img class="logo" src="/icon-192.png" alt=""> ')}
new MutationObserver(()=>{panel();
document.querySelectorAll('.modal,#thx').forEach(d=>{if(d.dataset.y)return;d.dataset.y=1;const bt=d.querySelectorAll('button');if(bt.length!==1||!/تمام|فهمت/.test(bt[0].textContent))return;const k='once_'+d.textContent.replace(/\s+/g,'').slice(0,300);if(localStorage[k])d.remove();else localStorage[k]=1})}).observe(document.body,{childList:true,subtree:true});
addEventListener('click',async e=>{const k=e.target.dataset?.y;if(!k||k==='1')return;
if(k==='save'){await X().save({wisOff:!$('#c_on').checked,wisdom:$('#c_w').value.trim(),splash:$('#c_s').value.trim()});localStorage.splash=$('#c_s').value.trim();return say('اتحفظ'),e.target.textContent='اتحفظ ✅'}
const t=$('#ait').value.trim();if(!t)return say('اكتب الأول');
if(k==='auto'&&/[*✓✔]/.test(t)){const qs=parse(t),bad=qs.filter(q=>q.t==='mc'&&(q.a<0||q.o.length<2)).length;return bad?say(bad+' سؤال ناقص اختيارات أو من غير * على الصح'):add(qs)}
e.target.disabled=true;say('بيجهز الأسئلة...');try{const r=await fetch('/api/quiz/ai',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({p:t})}),j=await r.json();j.text?add(parse(j.text)):say(j.error||'حصلت مشكلة')}catch(x){say('تعذر التوليد، جرّب تاني')}e.target.disabled=false});
})();
(() => {
const $=s=>document.querySelector(s);
document.head.insertAdjacentHTML('beforeend',`<style>
html{background:#07162b}body{background:radial-gradient(circle at 15% 10%,#0f766e66,transparent 45%),radial-gradient(circle at 90% 35%,#6d28d966,transparent 45%),radial-gradient(circle at 40% 95%,#b4537055,transparent 50%),#07162b fixed!important}#geo{opacity:.25}
.hud{background:linear-gradient(140deg,#065f46,#0e7490 55%,#5b21b6)!important;border:2px solid #ffd66b!important;border-radius:32px!important;box-shadow:0 18px 40px #0007!important}
.hud h2,.hud p,.hud b,.hud em,.hud small,.hud span{color:#fff!important;-webkit-text-fill-color:#fff!important;opacity:1!important;text-shadow:0 1px 4px #0008}.hud .hud-g>div{background:#ffffff22!important;border:1px solid #ffffff55!important;border-radius:22px!important}.hud .hud-g b{font-size:1.5rem}
#wis{background:linear-gradient(160deg,#fffaf0,#f6e7bd)!important;color:#123f36!important;border:3px double #a87b18!important;outline:6px solid #0f5c4a;margin:24px 8px!important}#wis b{color:#8a5a00!important;font-size:1.15rem}#wis p::before{content:'❝';color:#c99a2e;font-size:2rem}
.hpod .hc{border-radius:24px 24px 10px 10px!important;padding:14px 6px!important;color:#1b1300!important;box-shadow:0 12px 30px #0008;animation:up .7s both;animation-delay:calc(var(--i)*.15s)}.hpod .hc *{color:inherit!important;-webkit-text-fill-color:currentColor!important}
.hpod .r1{order:2;min-height:230px;background:linear-gradient(#fff2a8,#f2b51d)!important}.hpod .r2{order:3;min-height:200px;background:linear-gradient(#f8fafc,#aab6c8)!important}.hpod .r3{order:1;min-height:180px;background:linear-gradient(#ffd9b0,#c9793a)!important}@keyframes up{from{opacity:0;transform:translateY(50px)}}
.rip{position:fixed;z-index:100001;pointer-events:none;width:14px;height:14px;margin:-7px;border-radius:50%;border:3px solid #ffd66b;box-shadow:0 0 14px #3ddcff;animation:rip .55s ease-out forwards}@keyframes rip{to{transform:scale(5);opacity:0}}
#gd{position:fixed;inset:0;z-index:100000;background:#000a;display:grid;place-items:center;padding:16px}#gd>div{background:#fff;color:#123;border-radius:28px;padding:22px;max-width:430px;line-height:2.1;max-height:85vh;overflow:auto}</style>`);
function guide(){if(localStorage.guide1||$('#gd')||document.body.classList.contains('adm')||!$('.hud'))return;localStorage.guide1=1;const d=document.createElement('div');d.id='gd';d.innerHTML='<div><h3>👋 أهلًا بيك في المنصة</h3><ol><li>افتح المادة واختار المحاضرة.</li><li>شوف الفيديو كامل، وبعدها تقدر تقدّم وتأخّر براحتك.</li><li>كل كويز له محاولة واحدة، فجهّز نفسك قبل ما تبدأ.</li><li>وقت الكويز بيتحسب من لحظة دخولك.</li><li>تابع الإشعارات لمعرفة الدرجات والأوائل.</li><li>لو عندك مشكلة دوس على «الدعم».</li></ol><button class="btn">فهمت، يلا نبدأ 🚀</button></div>';d.querySelector('button').onclick=()=>d.remove();document.body.appendChild(d)}
function accounts(){const m=$('#main'),U=window.YX?.U;if(!m||!U?.length||!location.hash.startsWith('#/admin')||!document.body.classList.contains('adm')||$('#acm'))return;const box=document.createElement('div');box.id='acm';box.className='box';box.innerHTML='<h3>👥 التحكم في الحسابات</h3><input placeholder="دوّر بالاسم أو الرقم"><div></div>';const [,q,list]=box.children;
const call=async(id,method,b)=>{const r=await fetch('/api/admin/user/'+id,{method,headers:{'content-type':'application/json'},body:b&&JSON.stringify(b)});alert(r.ok?'تم ✅':'ما اتنفذش')};
const paint=()=>{list.textContent='';U.filter(u=>(u.name+' '+(u.phone||'')).includes(q.value)).slice(0,30).forEach(u=>{const r=document.createElement('p');r.textContent=u.name+' — '+(u.phone||'')+' ';[['✏️ الاسم',()=>{const n=prompt('الاسم الجديد',u.name);n&&call(u.id,'PATCH',{name:n.trim()})}],['🔑 السر',()=>{const p=prompt('كلمة السر الجديدة (٦ حروف على الأقل)');p&&call(u.id,'PATCH',{password:p})}],['🗑️ حذف',()=>confirm('تحذف حساب '+u.name+' نهائيًا؟')&&call(u.id,'DELETE')]].forEach(([l,f])=>{const b=document.createElement('button');b.className='btn ghost sm';b.textContent=l;b.onclick=f;r.appendChild(b)});list.appendChild(r)})};q.oninput=paint;paint();m.prepend(box)}
new MutationObserver(()=>{guide();accounts()}).observe(document.body,{childList:true,subtree:true});
})();
(() => {
const $=s=>document.querySelector(s);
document.head.insertAdjacentHTML('beforeend',`<style>
#main .box{border-radius:24px!important;border:1px solid #ffffff24!important;box-shadow:0 10px 30px #0004;margin-block:14px;padding:18px}
#main .btn{border-radius:16px!important;font-weight:800;min-height:44px}#main h3{border-inline-start:5px solid #ffd66b;padding-inline-start:10px;line-height:1.7}#main{padding-bottom:110px}
.authw{min-height:100dvh;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:16px;padding:24px 14px}
.authw .abrand{text-align:center}.authw h1{color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:0 4px 20px #3ddcff88}.authw .abrand p{color:#cfe9ff!important}
.authw>.box{width:min(440px,100%);box-sizing:border-box;padding:28px 22px!important;border-radius:34px!important;background:linear-gradient(160deg,#ffffff24,#ffffff0d)!important;backdrop-filter:blur(18px);border:1px solid #ffffff55!important;box-shadow:0 30px 70px #000a,inset 0 1px 0 #fff5!important}
.authw .tabs{display:flex;gap:6px;background:#0006;padding:6px;border-radius:99px;margin-bottom:18px}.authw .tabs .btn{flex:1;border:0!important;border-radius:99px!important;color:#fff!important}.authw .tabs .btn.on{background:linear-gradient(90deg,#ffd66b,#ff9f43)!important;color:#1b1300!important}
.authw label{color:#e6f4ff!important;font-weight:700}.authw input:not([type=checkbox]){width:100%;box-sizing:border-box;padding:15px 16px!important;border-radius:18px!important;background:#06132b!important;color:#fff!important;border:2px solid #ffffff30!important;margin:6px 0 14px;font-size:1.05rem}.authw input:focus{border-color:#3ddcff!important;box-shadow:0 0 0 4px #3ddcff33;outline:0}
.authw>.box>.btn,.authw form .btn{width:100%;padding:15px!important;border:0!important;border-radius:18px!important;background:linear-gradient(90deg,#06b6d4,#7c3aed)!important;color:#fff!important;font-size:1.15rem;font-weight:800}
.qtm{position:sticky!important;top:6px;width:max-content;margin:0 auto 14px!important;display:flex;align-items:center;gap:10px;padding:8px 20px 8px 10px!important;border-radius:99px!important;background:#0b1736e6!important;border:1px solid #3ddcff88!important;box-shadow:0 8px 24px #0006}
.qtm .qtr{width:74px!important;height:74px!important;animation:none!important}.qtm .qtx small{display:none}
#qbg{position:fixed;top:50%;left:50%;translate:-50% -50%;width:min(80vw,380px);aspect-ratio:1;display:grid;place-items:center;pointer-events:none;opacity:.09;color:#7dd3fc;font:900 clamp(3.5rem,20vw,6rem) monospace;direction:ltr}#qbg::before{content:'';position:absolute;inset:0;border-radius:50%;border:12px dashed currentColor;animation:spin 30s linear infinite}@keyframes spin{to{rotate:1turn}}
.qbx h4,.qbx p{line-height:2;font-weight:800}.opt{background:#ffffff0f}.opt input{width:22px;height:22px;accent-color:#ffc933}
#ldr{position:fixed;inset:0;z-index:100002;display:none;place-content:center;justify-items:center;gap:12px;pointer-events:none;background:#04102a66;color:#fff;font-weight:800}#ldr.on{display:grid}
#ldr div{display:flex;gap:5px;height:56px;align-items:center;direction:ltr}#ldr i{width:7px;height:100%;border-radius:9px;background:linear-gradient(#3ddcff,#7c3aed);animation:wv 1s ease-in-out infinite;scale:1 .25}@keyframes wv{50%{scale:1 1}}</style>`);
const l=document.createElement('div');l.id='ldr';l.innerHTML='<div>'+[...Array(9)].map((_,i)=>`<i style="animation-delay:${i*.09}s"></i>`).join('')+'</div><span></span>';document.body.appendChild(l);
let busy=0,T;const up=()=>{const off=!navigator.onLine;clearTimeout(T);l.lastChild.textContent=off?'النت فاصل، مستنيين يرجع...':'جاري التحميل...';if(off)return l.classList.add('on');if(!busy)return l.classList.remove('on');T=setTimeout(()=>l.classList.add('on'),350)};
const F=window.fetch;window.fetch=async(u,o)=>{if(!/\/api\/(auth|admin|quiz|db|logout|top|support|notices\/send)/.test(String(u)))return F(u,o);busy++;up();try{return await F(u,o)}finally{busy--;up()}};
addEventListener('online',up);addEventListener('offline',up);
setInterval(()=>{const t=$('#qtt');let b=$('#qbg');if(!t)return b?.remove();if(!b){b=document.createElement('div');b.id='qbg';b.setAttribute('aria-hidden','true');b.appendChild(document.createElement('span'));document.body.appendChild(b)}b.firstChild.textContent=t.textContent},500);
})();
(() => {
const P=['أهلًا بيك يا بطل 👋','كل خطوة بتقربك من النجاح 🏁','إنت قدّها، كمّل 💪','مكانك وسط الأوائل 🏆'],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.head.insertAdjacentHTML('beforeend',`<style>
html{background:linear-gradient(160deg,#0a2a3f,#07162b 45%,#22124a) fixed!important;min-height:100%}body{background:transparent!important}#geo{display:none}
#mbg{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
#hi{width:min(440px,100%);color:#fff;text-align:center}#hi canvas{width:100%;border-radius:28px;border:2px solid #ffffff33;box-shadow:0 16px 36px #0007;display:block}#hi p{font-weight:800;margin:10px 0 0}
.fx{position:fixed;z-index:100001;pointer-events:none;font:900 20px serif;translate:-50% -50%}</style>`);
const bg=document.createElement('canvas');bg.id='mbg';bg.setAttribute('aria-hidden','true');document.body.prepend(bg);
const g=bg.getContext('2d'),S=['📐','📏','🧮','✏️','π','∑','√','∫','x²','÷','□','△','○','⬡'],C=['#3ddcff','#ffd66b','#ff6ad5','#9ef0b8'];
const O=Array.from({length:30},(_,i)=>({x:Math.random(),y:Math.random(),v:.00025+Math.random()*.0005,r:Math.random()*6,s:20+Math.random()*30}));
const size=()=>{bg.width=innerWidth;bg.height=innerHeight};size();addEventListener('resize',size);
function back(){g.clearRect(0,0,bg.width,bg.height);O.forEach((o,i)=>{if(!calm){o.y-=o.v;o.r+=.006}if(o.y<-.05){o.y=1.05;o.x=Math.random()}g.save();g.translate(o.x*bg.width,o.y*bg.height);g.rotate(o.r);g.globalAlpha=.22;g.fillStyle=g.strokeStyle=C[i%4];g.lineWidth=2;
if(i%3===0)g.strokeRect(-o.s/2,-o.s/2,o.s,o.s);else{g.font=o.s+'px serif';g.textAlign='center';g.fillText(S[i%S.length],0,0)}g.restore()})}
function line(c,p,w,col){c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()}
function runner(c,t){const sky=c.createLinearGradient(0,0,0,300);sky.addColorStop(0,'#1d3575');sky.addColorStop(.7,'#ff9e6d');c.fillStyle=sky;c.fillRect(0,0,600,300);
c.fillStyle='#ffe58a';c.beginPath();c.arc(470,175,42,0,7);c.fill();c.fillStyle='#1f6b4a';c.fillRect(0,195,600,105);c.fillStyle='#3a3f4d';c.fillRect(0,230,600,55);
for(let i=0;i<8;i++){c.fillStyle='#fff';c.fillRect((i*100-t*220%100),256,48,5)}
c.font='44px serif';c.fillText('🏆',525,225);c.font='bold 22px sans-serif';c.fillStyle='#fff';c.textAlign='center';c.fillText('طريق النجاح',300,36);c.textAlign='start';
const p=t*9,hx=235,hy=175-Math.abs(Math.sin(p))*9;
const limb=(ph,col,w,arm)=>{const a=Math.sin(ph)*(arm?.9:.85),x=arm?hx+17:hx,y=arm?hy-48:hy,L=arm?26:36,k=[x+Math.sin(a)*L,y+Math.cos(a)*L],b=arm?a+1.4:a-.35-Math.max(0,Math.cos(ph))*1.5,e=[k[0]+Math.sin(b)*L,k[1]+Math.cos(b)*L];line(c,[[x,y],k,e],w,col);if(!arm)line(c,[e,[e[0]+12,e[1]+2]],9,'#fff')};
limb(p+Math.PI,'#14213d',13);limb(p,'#8d5a3b',9,1);line(c,[[hx,hy],[hx+20,hy-52]],25,'#e63946');limb(p,'#1d2d50',13);limb(p+Math.PI,'#b9774f',9,1);
c.fillStyle='#b9774f';c.beginPath();c.arc(hx+30,hy-78,16,0,7);c.fill();c.fillStyle='#22150f';c.beginPath();c.arc(hx+28,hy-83,16,2.7,6);c.fill()}
function solid(c,t){c.fillStyle='#0b1a3d';c.fillRect(0,0,600,300);const f=1.618,V=[];for(const a of[-1,1])for(const b of[-f,f])V.push([0,a,b],[a,b,0],[b,0,a]);
const Q=V.map(([x,y,z])=>{let X=x*Math.cos(t)-z*Math.sin(t),Z=x*Math.sin(t)+z*Math.cos(t),Y=y*Math.cos(t*.6)-Z*Math.sin(t*.6);return[300+X*62,150+Y*62]});
V.forEach((a,i)=>V.forEach((b,j)=>{if(i<j&&Math.abs(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])-2)<.1)line(c,[Q[i],Q[j]],3,'#3ddcff')}));Q.forEach(([x,y])=>{c.fillStyle='#ffd66b';c.beginPath();c.arc(x,y,6,0,7);c.fill()});
c.font='bold 30px serif';c.fillStyle='#fff';['π','∑','√x','∞'].forEach((s,i)=>c.fillText(s,300+Math.cos(t+i*1.57)*245-12,150+Math.sin(t+i*1.57)*110))}
let t=0,n=0;(function f(){t+=calm?0:.016;back();const a=document.querySelector('.authw .abrand');if(a){let d=document.getElementById('hi');if(!d){d=document.createElement('div');d.id='hi';d.innerHTML='<canvas width="600" height="300" aria-hidden="true"></canvas><p></p>';a.after(d)}
(document.getElementById('an')?solid:runner)(d.firstChild.getContext('2d'),t);const msg=P[Math.floor(t/3)%P.length];if(d.lastChild.textContent!==msg)d.lastChild.textContent=msg}requestAnimationFrame(f)})();
addEventListener('pointerdown',e=>{const x=e.clientX,y=e.clientY;const put=(el,to,ms)=>{el.className+=' fx';el.style.left=x+'px';el.style.top=y+'px';document.body.appendChild(el);el.animate(to,{duration:ms,easing:'ease-out',fill:'forwards'}).onfinish=()=>el.remove()};
const r=document.createElement('i');r.style.cssText='width:20px;height:20px;border:3px solid #ffd66b;box-shadow:0 0 18px #3ddcff';put(r,[{transform:'rotate(0) scale(1)',opacity:1},{transform:'rotate(135deg) scale(3.5)',opacity:0}],550);
['+','π','√','△','★','÷'].forEach((s,i)=>{const p=document.createElement('b');p.textContent=s;p.style.color=C[i%4];put(p,[{transform:'none',opacity:1},{transform:`translate(${Math.cos(i*1.047)*55}px,${Math.sin(i*1.047)*55}px) rotate(200deg) scale(.4)`,opacity:0}],650)})});
})();
