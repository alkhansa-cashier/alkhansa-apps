/* ============ p16: التحديث التلقائي للبرنامج ============ */
if(window.khDesktop){PACKS[2].price=250;PACKS.splice(0,2)} // اللابتوب: تجربة 10 أيام ومدى الحياة بس
const KHB={v:parseInt('__KHV__',10)||0,f:'__KHF__',k:'__KHK__'};
const UPD_API='https://api.github.com/repos/alkhansa-cashier/alkhansa-apps/releases?per_page=50';
async function khUpdCheck(force){
 if(!KHB.v||KHB.f.indexOf('__')===0||!navigator.onLine)return null;
 if(!force&&ui.khUpd!==undefined&&Date.now()-(ui.khUpdAt||0)<6*3600e3)return ui.khUpd;
 try{const l=await (await fetch(UPD_API,{cache:'no-store',headers:{Accept:'application/vnd.github+json'}})).json();ui.khUpdBad=!Array.isArray(l);if(ui.khUpdBad)return null;
  const re=new RegExp('^'+KHB.f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'-(\\d+)\\.'+KHB.k+'$');let best=null;
  for(const r of l)for(const a of (r.assets||[])){const m=re.exec(a.name);if(m&&+m[1]>KHB.v&&(!best||+m[1]>best.n))best={n:+m[1],url:a.browser_download_url,mb:Math.round((a.size||0)/1048576),notes:r.body||''}}
  ui.khUpd=best;ui.khUpdAt=Date.now();render();return best}catch(e){ui.khUpdBad=true;return null}}
window.__k16={KHB,khUpdCheck};
const updBan=()=>{const u=ui.khUpd;return u&&!ui.khUpdHide?`<div class="warn" style="background:#E8F7EE;border-color:#2E9D5B">${ic('down')}<span style="flex:1"><b>في تحديث جديد للبرنامج (نسخة ${u.n})</b>${u.mb?` (${u.mb} ميغا)`:''}</span><button class="btn sm pri" data-a="khupd">تحديث</button><button class="btn sm ghost" data-a="khupdx">بعدين</button></div>`:''};
{const f=notices;notices=function(){return updBan()+f()}}
{const f=vPos;vPos=function(){const h=f(),b=updBan();return b&&!h.includes('data-a="khupdx"')?h.replace('<main class="main">','<main class="main">'+b):h}}
{const f=setView;setView=function(){let h=f();if(!KHB.v)return h;const u=ui.khUpd;
 const c=card('تحديث البرنامج',`رقم النسخة يلي عندك: ${KHB.v}`,u?(ui.khUpdP!=null?`<p class="note">عم ينزل التحديث <b>${u.n}</b>… لا تسكّر البرنامج لحتى يخلص</p><div style="display:flex;align-items:center;gap:10px"><div style="flex:1;height:10px;background:#E3E8F2;border-radius:99px;overflow:hidden"><div id="khUpdCB" style="height:100%;width:${ui.khUpdP}%;background:linear-gradient(90deg,#22c55e,#4ade80);border-radius:99px;transition:width .3s"></div></div><b id="khUpdCP" style="min-width:44px;text-align:left">${ui.khUpdP}%</b></div>`:`<p class="note">في نسخة أجدد: <b>${u.n}</b></p><button class="btn pri full" data-a="khupd">${ic('down')} تحديث هلأ</button>`):`<button class="btn ghost full" data-a="khupdchk">فحص إذا في تحديث</button>`);
 const mk='<div class="card"><h3>الدعم الفني</h3>';return h.includes(mk)?h.replace(mk,c+mk):h+c}}
A.khupdx=()=>{ui.khUpdHide=true;render()};
A.khupdchk=async()=>{if(!navigator.onLine)return toast('ما في إنترنت');toast('عم نفحص…');const u=await khUpdCheck(true);if(!u)toast(ui.khUpdBad?'ما قدرنا نوصل للتحديثات هلق، جرّب بعد شوي أو اطلب الرابط من الدعم الفني':'نسختك هي الأحدث ✅',ui.khUpdBad?6000:undefined)};
A.khupd=async()=>{if(!ui.khUpd||ui.khUpdGo)return;/* منرجع نفحص قبل التنزيل، مشان ما ينزل ملف قديم إذا البرنامج مفتوح من أيام */
 ui.khUpdGo=1;try{await khUpdCheck(true)}finally{ui.khUpdGo=0}const u=ui.khUpd;if(!u)return toast('نسختك هي الأحدث ✅');
 try{if(typeof cloudUp==='function')await cloudUp(true)}catch(e){}
 logA('تحديث البرنامج إلى النسخة '+u.n);flush();
 if(window.khDesktop&&window.khDesktop.update){const ub=(p,msg)=>{if(p!=null){ui.khUpdP=Math.max(0,Math.min(100,Math.round(+p||0)));const cb=document.getElementById('khUpdCB'),cp=document.getElementById('khUpdCP');if(cb)cb.style.width=ui.khUpdP+'%';if(cp)cp.textContent=ui.khUpdP+'%'}if(document.getElementById('khUpdCB')){const ob=document.getElementById('khUpd');if(ob)ob.remove();return}let b=document.getElementById('khUpd');if(!b){b=document.createElement('div');b.id='khUpd';b.style.cssText='position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:99999;width:min(420px,92vw);background:#0f172a;color:#fff;border-radius:16px;padding:14px 16px;box-shadow:0 10px 30px rgba(0,0,0,.35);font-family:inherit;direction:rtl';b.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:700;font-size:15px"><span>⬇️ عم ينزل التحديث</span><span id="khUpdP" style="font-size:18px">0%</span></div><div style="height:10px;background:rgba(255,255,255,.15);border-radius:99px;margin:10px 0 8px;overflow:hidden"><div id="khUpdB" style="height:100%;width:0;background:linear-gradient(90deg,#22c55e,#4ade80);border-radius:99px;transition:width .3s"></div></div><div id="khUpdM" style="font-size:12.5px;opacity:.8">لا تسكّر البرنامج لحتى يخلص</div>';document.body.appendChild(b)}
   if(p!=null){p=Math.max(0,Math.min(100,Math.round(+p||0)));b.querySelector('#khUpdP').textContent=p+'%';b.querySelector('#khUpdB').style.width=p+'%';if(p>=100)b.querySelector('#khUpdM').textContent='خلص التنزيل… عم يتثبّت ويرجع يفتح'}
   if(msg){b.querySelector('#khUpdM').textContent=msg}};
  ui.khUpdP=0;tab='set';render();ub(0);
  try{window.khDesktop.onUpd&&window.khDesktop.onUpd(p=>ub(p));await window.khDesktop.update(u.url)}catch(e){ui.khUpdP=null;render();const b=document.getElementById('khUpd');if(b)b.remove();toast('ما زبط التنزيل، جرّب كمان مرة',6000)}return}
 toast('رح تنزل النسخة '+u.n+'، بعدين اضغط عليه واختار "تثبيت". بياناتك ما بتنمسح',9000);
 setTimeout(()=>{try{window.open(u.url,'_system')}catch(e){location.href=u.url}},1200)};
setTimeout(()=>khUpdCheck(),8000);setInterval(()=>khUpdCheck(),6*3600e3);
/* نهاية p16.js */
/* ============ اختصارات لوحة المفاتيح (اللابتوب) ============ */
if(!LITE&&typeof DT==='function'){
 const KB=[['F1','فاتورة جديدة'],['F2','بحث'],['↑↓','تنقّل'],['Enter','إضافة'],['+ / -','الكمية'],['Delete','حذف'],['F3','استعلام سعر'],['F4','تعليق'],['F5','كاش وطباعة'],['F8','خصم'],['F9','دفع'],['F10','آخر فاتورة'],['Tab','القسم التالي'],['Esc','إغلاق']];
 {const f=vPosD;vPosD=function(){const h=f();if(S().kbBar===false)return h;
  const bar=`<div class="kbbar" style="display:flex;flex-wrap:wrap;gap:6px 12px;margin:8px 0 2px;font-size:12px;color:var(--mut)">${KB.map(([k,t])=>`<span><span class="kbd">${k}</span> ${t}</span>`).join('')}</div>`;
  return h.replace('<div id="dres" class="dres">',bar+'<div id="dres" class="dres">')}}
 document.addEventListener('keydown',e=>{if(!DT()||!DB.ready)return;
  if(e.key==='Escape'){if(stack.length){e.preventDefault();back()}else if(ui.dsel!=null){ui.dsel=null;render()}return}
  const t=topE();if((t&&t.sheet)||stack.length||tab!=='pos')return;
  const g=e.target,inF=g&&/^(INPUT|TEXTAREA|SELECT)$/.test(g.tagName),emptyQ=g&&g.id==='dq'&&!g.value;
  const cart=carts.sale,si=(ui.dsel!=null&&cart[ui.dsel])?ui.dsel:cart.length-1,last=cart[si];
  if(e.key==='F4'){e.preventDefault();if(!cart.length){if((DB.held||[]).length)return open('held',{},true);return toast('ما في فواتير معلّقة')}if(A.holdsale)A.holdsale({});else toast('تعليق الفاتورة مو متاح بهالنسخة');return}
  if(e.key==='F8'){e.preventDefault();if(!cart.length)return toast('الفاتورة فاضية');A.checkout({});setTimeout(()=>{const x=$('#dpi');if(x){x.focus();if(x.select)x.select()}else toast('الخصم مطفي، شغّلو من الإعدادات ← الخصم')},200);return}
  if(e.key==='F10'){e.preventDefault();const s=DB.sales.slice().sort((x,y)=>y.t-x.t).find(x=>!x.quote&&!x.void&&!x.ret&&!x.refunded);if(!s)return toast('ما في فواتير لسا');toast('عم نطبع الفاتورة رقم '+s.no);Promise.resolve(printSale(s)).catch(()=>toast('ما زبطت الطباعة'));return}
  if(inF&&!emptyQ)return;
  if((e.key==='+'||e.key==='-'||e.code==='NumpadAdd'||e.code==='NumpadSubtract')&&last){e.preventDefault();const up=e.key==='+'||e.code==='NumpadAdd';
   if(up)last.qty=r3(last.qty+1);else if(last.qty>1)last.qty=r3(last.qty-1);else return toast('الكمية 1، للحذف اكبس Delete');ui.dfocus=si;render();setTimeout(()=>{const q=$('#dq');if(q)q.focus({preventScroll:true})},30);return}
  if(e.key==='Delete'&&last){e.preventDefault();cart.splice(si,1);ui.dsel=null;render();toast('انحذفت: '+last.name);setTimeout(()=>{const q=$('#dq');if(q)q.focus({preventScroll:true})},30)}
 },true);
}
/* نهاية الاختصارات */
