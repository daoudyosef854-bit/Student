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
function sky(c){const g=c.getContext('2d');c.width=700;c.height=360;let t=0;(function f(){if(!c.isConnected)return;t+=.016;
g.fillStyle='#121a47';g.fillRect(0,0,700,360);g.fillStyle='#fff';for(let i=0;i<60;i++){g.globalAlpha=.4+.5*Math.sin(t*2+i);g.fillRect(i*137%700,i*71%230,2,2)}
g.font='28px serif';['📐','✏️','💡','🎓','⭐','📚'].forEach((s,i)=>{const y=(t*.12+i/6)%1;g.globalAlpha=1-y;g.fillText(s,350+(i-2.5)*75+Math.sin(t+i)*18,280-y*250)});g.globalAlpha=1;
[[-1,'#fff6da'],[1,'#ffe9ad']].forEach(([d,col])=>{g.fillStyle=col;g.beginPath();g.moveTo(350,295);g.quadraticCurveTo(350+d*90,250+Math.sin(t*2)*8,350+d*210,285);g.lineTo(350+d*210,325);g.quadraticCurveTo(350+d*90,295,350,338);g.fill()});
requestAnimationFrame(f)})()}
new MutationObserver(()=>{const c=document.getElementById('w3');if(c&&!c.dataset.sky){const x=c.cloneNode();x.dataset.sky=x.dataset.on=1;c.replaceWith(x);sky(x)}
const m=document.querySelector('#main .nh');if(m&&!document.getElementById('wis')){const e=document.createElement('section');e.id='wis';const a=m.querySelector('.motto');a?a.after(e):m.prepend(e);paint()}}).observe(document.body,{childList:true,subtree:true});
setInterval(()=>{n++;paint()},9000);
function share(head,title,path){document.getElementById('shr')?.remove();const msg=`🌟 ${head} 🌟\n\n📌 ${title}\n\n👇 ادخل من الرابط:\n${location.origin}${path}\n\nبالتوفيق يا أبطال 💪`;const d=document.createElement('div');d.id='shr';d.textContent=msg;d.insertAdjacentHTML('beforeend',`<br><a target="_blank" href="https://wa.me/?text=${encodeURIComponent(msg)}">مشاركة على واتساب</a><button>إغلاق</button>`);d.querySelector('button').onclick=()=>d.remove();document.body.appendChild(d)}
const F=window.fetch;window.fetch=async(u,o)=>{const r=await F(u,o);try{if(r.ok&&String(u).endsWith('/api/db')&&o?.body){const {c,i,d}=JSON.parse(o.body),once=k=>!localStorage[k]&&(localStorage[k]=1);
if(d&&c==='items'&&once('sh_'+i))share('محاضرة جديدة',d.title||'',`/#/s/${d.sid||''}`);
if(d&&c==='quizzes'&&!d.closed&&once('sh_'+i))share('كويز جديد',d.title||'',`/#/q/${i}`);
const h=c==='settings'&&d?.honors?.at(-1);if(h&&Date.now()-h.ts<60000&&once('sh_'+h.id))share('إعلان الأوائل 🏆',h.title+'\n'+h.top.slice(0,3).map((z,k)=>['🥇','🥈','🥉'][k]+' '+z.name).join('\n'),'/')}}catch(e){}return r};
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
function parse(t){const out=[];let q;for(let l of t.split('\n')){l=l.trim();if(!l)continue;const m=l.match(/^(\*)?\s*(?:[أإابجده]|[a-e])\s*[).\-]\s*(.+)$/i);if(m&&q){let v=m[2];const ok=m[1]||/[*✓✔]\s*$/.test(v);if(ok)q.a=q.o.length;q.o.push(v.replace(/\s*[*✓✔]+\s*$/,''))}else{q={t:'mc',q:l.replace(/^(س\s*)?\d+\s*[).\-:]\s*/,''),o:[],a:-1};out.push(q)}}out.forEach(q=>{if(!q.o.length)q.t='essay'});return out}
function panel(){const b=$('#qb2');if(b&&!$('#aibox'))b.insertAdjacentHTML('beforebegin',`<div id="aibox" class="box"><h3>✨ أضف الكويز كله مرة واحدة</h3><textarea id="ait" rows="6" placeholder="اكتب طلبك (مثال: 10 أسئلة على النهايات)، أو الصق الأسئلة وعلّم الإجابة الصح بنجمة *"></textarea><div class="row"><button class="btn" type="button" data-y="ai">🤖 ولّد من البرومبت</button><button class="btn ghost" type="button" data-y="paste">📋 حوّل النص الملصوق</button></div><small id="aim"></small></div>`);
const m=$('#main');if(m&&location.hash.startsWith('#/admin')&&document.body.classList.contains('adm')&&!$('#ctl')&&X().S){const s=X().S;m.insertAdjacentHTML('beforeend',`<div id="ctl" class="box"><h3>🎛️ مربع الحكم وشاشة التحميل</h3><label><input type="checkbox" id="c_on" ${s.wisOff?'':'checked'}> إظهار مربع الحكم</label><textarea id="c_w" rows="5" placeholder="حكمة أو حديث في كل سطر (فاضي = الافتراضي)"></textarea><input id="c_s" placeholder="اسم المنصة في شاشة التحميل"><button class="btn" type="button" data-y="save">حفظ</button></div>`);$('#c_w').value=s.wisdom||'';$('#c_s').value=s.splash||''}
const br=$('#brand');if(br&&br.textContent&&!br.querySelector('img'))br.insertAdjacentHTML('afterbegin','<img class="logo" src="/icon-192.png" alt=""> ')}
new MutationObserver(()=>{panel();
document.querySelectorAll('.modal,#thx').forEach(d=>{if(d.dataset.y)return;d.dataset.y=1;const bt=d.querySelectorAll('button');if(bt.length!==1||!/تمام|فهمت/.test(bt[0].textContent))return;const k='once_'+d.textContent.replace(/\s+/g,'').slice(0,300);if(localStorage[k])d.remove();else localStorage[k]=1})}).observe(document.body,{childList:true,subtree:true});
addEventListener('click',async e=>{const k=e.target.dataset?.y;if(!k||k==='1')return;
if(k==='save'){await X().save({wisOff:!$('#c_on').checked,wisdom:$('#c_w').value.trim(),splash:$('#c_s').value.trim()});localStorage.splash=$('#c_s').value.trim();return say('اتحفظ'),e.target.textContent='اتحفظ ✅'}
const t=$('#ait').value.trim();if(!t)return say('اكتب الأول');
if(k==='paste'){const qs=parse(t),bad=qs.filter(q=>q.t==='mc'&&(q.a<0||q.o.length<2)).length;return bad?say(bad+' سؤال ناقص اختيارات أو من غير * على الصح'):add(qs)}
e.target.disabled=true;say('بيجهز الأسئلة...');try{const r=await fetch('/api/quiz/ai',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({p:t})}),j=await r.json();j.text?add(parse(j.text)):say(j.error||'حصلت مشكلة')}catch(x){say('تعذر التوليد، جرّب تاني')}e.target.disabled=false});
})();
