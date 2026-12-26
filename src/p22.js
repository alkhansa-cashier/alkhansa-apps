/* ============ الخنساء لمحطات الوقود ============ */
if(EDITION==='fuel'){
I.fuel='M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16 M3 21h12 M7 7h4 M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3';
if(tab==='pos')tab='fuel';
try{document.head.insertAdjacentHTML('beforeend','<style>.fz .gr>b,.fz .gr>small{display:block}</style>')}catch(e){}
{const f=addCart;addCart=function(cn,p,q){if(p&&p.fuel&&cn==='sale'){A.fbuy({id:p.id});return null}return f(cn,p,q)}}
const FU=()=>DB.products.filter(p=>p.fuel);
const PU=()=>DB.pumps||(DB.pumps=[]);
const SHF=()=>DB.fshifts||(DB.fshifts=[]);
const DEL=()=>DB.fdel||(DB.fdel=[]);
const DIP=()=>DB.fdips||(DB.fdips=[]);
const OPN=()=>SHF().find(s=>!s.end);
const L=v=>fmt(Math.round(v*100)/100);
const fP=p=>Math.round(conv(p.price,p.cur,S().cur)*100)/100;
const fC=p=>p.cost?Math.round(conv(p.cost,p.ccur||p.cur,S().cur)*100)/100:0;
const fuelSold=(pid,st,en)=>{let q=0;for(const s of DB.sales){if(s.refunded||s.t<st||s.t>(en||Date.now()))continue;for(const i of s.items)if(i.pid===pid)q+=i.qty*(i.uq||1)}return r3(q)};
const posSold=(pid,st,en)=>{let q=0;for(const s of DB.sales){if(s.refunded||s.fsh||s.t<st||s.t>(en||Date.now()))continue;for(const i of s.items)if(i.pid===pid)q+=i.qty*(i.uq||1)}return r3(q)};
const avgDay=pid=>fuelSold(pid,Date.now()-7*864e5)/7;
const dayStart=()=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime()};
const gauge=p=>{const cap=+p.cap||0,pc=cap?Math.max(0,Math.min(100,p.stock/cap*100)):0,c=pc<15?'var(--bad)':pc<35?'#e0a100':'var(--ok)';
 return `<div style="height:12px;border-radius:8px;background:var(--lowbg);overflow:hidden;margin:8px 0 4px"><div style="height:100%;width:${pc}%;background:${c};border-radius:8px;transition:width .4s"></div></div>`};
function vFuel(){const f=FU(),o=OPN(),ds=dayStart();
 const todL=f.map(p=>[p,fuelSold(p.id,ds)]),todV=roundM(todL.reduce((a,[p,q])=>a+q*fP(p),0));
 return head('المحطة',rateChip())+`<main class="main fz">${licBanner()}
 <div class="card" style="display:flex;align-items:center;gap:12px;${o?'border:2px solid var(--ok)':''}"><span style="font-size:30px">${o?'🟢':'⏸️'}</span><div class="gr" style="flex:1">${o?`<b>وردية مفتوحة · ${esc(o.w)}</b><small>من ${dt(o.start)} · وردية رقم ${o.no}</small>`:'<b>ما في وردية مفتوحة</b><small>افتح وردية لتسجّل قراءات العدادات</small>'}</div>
  <button class="btn ${o?'pri':'ok'} sm" data-a="${o?'fsclose':'fsopen'}">${o?'إغلاق الوردية':'فتح وردية'}</button></div>
 ${f.length?'':`<div class="card" style="text-align:center"><div style="font-size:40px">⛽</div><b>ابدأ بإضافة أنواع الوقود</b><p class="note">بنزين، مازوت… مع سعر اللتر وسعة الخزان</p><button class="btn pri wide" data-a="fform">${ic('plus')} إضافة وقود</button></div>`}
 ${f.map(p=>{const a=avgDay(p.id),days=a>0?Math.floor(p.stock/a):null,pc=+p.cap?Math.round(p.stock/p.cap*100):null;return `<div class="card">
  <div style="display:flex;align-items:center;gap:10px"><span style="font-size:26px">${/مازوت|ديزل/.test(p.name)?'🛢️':'⛽'}</span><div class="gr" style="flex:1"><b>${esc(p.name)}</b><small>${money(fP(p))} / لتر${usdS(fP(p))?' · ≈ '+eqM(fP(p)):''}</small></div><button class="ib sm" data-a="fform" data-id="${p.id}" aria-label="تعديل">${ic('edit')}</button></div>
  ${gauge(p)}<div class="kv" style="margin:0"><span>بالخزان</span><b class="num">${L(p.stock)} ل${pc!=null?` · ${pc}%`:''}${+p.cap?` من ${L(p.cap)}`:''}</b></div>
  ${a>0?`<div class="kv" style="margin:0"><span>معدل البيع</span><b class="num">${L(a)} ل/يوم${days!=null?` · بيكفي ~${days} يوم`:''}</b></div>`:''}
  ${pc!=null&&pc<20?`<div class="warn err mt">الخزان قرب يخلص! اطلب صهريج</div>`:''}
  <div class="g2" style="grid-template-columns:1fr 1fr 1fr;margin-top:8px"><button class="btn ghost sm" data-a="fdel" data-id="${p.id}">🚚 توريد</button><button class="btn ghost sm" data-a="fdip" data-id="${p.id}">📏 قياس</button><button class="btn ghost sm" data-a="fprice" data-id="${p.id}">💲 السعر</button></div></div>`}).join('')}
 ${f.length?`<div class="card"><b>مبيعات اليوم</b>${todL.map(([p,q])=>`<div class="kv"><span>${esc(p.name)}</span><b class="num">${L(q)} ل</b></div>`).join('')}<div class="kv mt"><span>القيمة</span><b class="num" style="font-size:18px">${money(todV)}</b></div><div class="kv"><span>يعني</span><b class="num">${eqM(todV)}</b></div></div>`:''}
 <div class="g2">${[['fpumps','🔌','المضخات والعدادات'],['fshifts','🧾','سجل الورديات'],['fdels','🚚','التوريدات والقياس'],['fprices','📈','تغيّرات الأسعار']].map(([v,e,t])=>`<button class="card" data-a="open" data-v="${v}" style="margin:0;text-align:center;padding:14px"><div style="font-size:24px">${e}</div><b style="font-size:14px">${t}</b></button>`).join('')}</div>
 <div class="g2 mt"><button class="btn ghost" data-a="fform">${ic('plus')} نوع وقود</button><button class="btn wa" data-a="frepwa">${ic('wa')} تقرير اليوم</button></div>
 <div style="height:80px"></div></main>`+navBar()}
window.vFuel=vFuel;

/* ---- أنواع الوقود ---- */
SH.fform=p=>{const m=p.id?prodById(p.id):{};return `<h3>${p.id?'تعديل '+esc(m.name):'نوع وقود جديد'}</h3>
 <label class="f">الاسم<input id="ff_n" value="${esc(m.name||'')}" placeholder="مثلاً: بنزين أوكتان 90" data-focus></label>
 <div class="g2"><label class="f">سعر بيع اللتر<input id="ff_p" inputmode="decimal" value="${m.price!=null?m.price:''}"></label><label class="f">كلفة اللتر<input id="ff_c" inputmode="decimal" value="${m.cost||''}"></label></div>
 ${seg('fcur',ui.fcur||(m.cur)||S().cur,[['SYP','بالليرة'],['USD','بالدولار $']])}
 <div class="g2 mt"><label class="f">سعة الخزان (لتر)<input id="ff_cap" inputmode="decimal" value="${m.cap||''}"></label><label class="f">الموجود الآن (لتر)<input id="ff_s" inputmode="decimal" value="${m.stock!=null?m.stock:''}"></label></div>
 <button class="btn pri wide" data-a="ffsave" data-id="${p.id||''}">${ic('check')} حفظ</button>${p.id?`<button class="btn ghost bad wide mt" data-a="ffdel" data-id="${p.id}">${ic('trash')} حذف</button>`:''}`};
A.fform=d=>{ui.fcur=null;open('fform',{id:d.id||''},true)};
A.fcur=d=>{ui.fcur=d.v;document.querySelectorAll('.sheet [data-a=fcur]').forEach(b=>b.classList.toggle('on',b.dataset.v===d.v))};
A.ffsave=d=>{const n=val('ff_n'),pr=num(val('ff_p'));if(!n||!(pr>0))return toast('اكتب الاسم والسعر');const cur=ui.fcur||(d.id&&prodById(d.id).cur)||S().cur;
 if(d.id&&mPumps(d.id).length&&(pr!==prodById(d.id).price||cur!==prodById(d.id).cur))return toast('في وردية مفتوحة. غيّر السعر من زر «💲 السعر»، مشان يلي انباع يضل عالسعر القديم',5000);
 const o={name:n,price:pr,cur,cost:num(val('ff_c')),ccur:cur,cap:num(val('ff_cap')),stock:num(val('ff_s')),fuel:1,track:true,cat:'محروقات'};
 if(d.id)Object.assign(prodById(d.id),o);else{DB.products.push(Object.assign({id:uid(),barcode:'',sold:0,t:Date.now()},o));if(!DB.cats.includes('محروقات'))DB.cats.unshift('محروقات')}
 logA('وقود: '+n);flush();back();render();toast('تم ✅')};
A.ffdel=d=>ask('حذف هالنوع؟ (المبيعات القديمة بتضل)','حذف',()=>{DB.products=DB.products.filter(p=>p.id!==d.id);flush();back();render()},true);

/* ---- تعديل السعر ---- */
/* إذا الوردية مفتوحة: منطلب قراءة العدادات، مشان يلي انباع قبل ينحسب عالسعر القديم */
const mPumps=pid=>OPN()?PU().filter(u=>u.pid===pid):[],mBase=(s,u)=>{const v=(s.bm||{})[u.id]!=null?s.bm[u.id]:s.om[u.id];return +(v!=null?v:u.meter)||0};
SH.fprice=p=>{const m=prodById(p.id),o=OPN(),l=mPumps(m.id);return `<h3>سعر ${esc(m.name)}</h3><p class="note">السعر الحالي: <b>${money(m.price,m.cur)}</b> للتر</p><label class="f">السعر الجديد${m.cur==='USD'?' بالدولار $':' بالليرة'}<input id="fp_v" inputmode="decimal" data-focus></label>${l.length?`<div class="card" style="background:var(--lowbg);padding:12px"><b>في وردية مفتوحة، اكتب قراءة العدادات هلق</b><p class="note" style="margin:4px 0 8px">يلي انباع لهلق بينحسب عالسعر القديم، والباقي عالجديد.</p>${l.map(u=>`<label class="f">${esc(u.name)} · آخر قراءة ${L(mBase(o,u))}<input data-fpm="${u.id}" inputmode="decimal"></label>`).join('')}</div>`:''}<button class="btn pri wide" data-a="fpsave" data-id="${m.id}">${ic('check')} اعتماد السعر</button>`};
A.fprice=d=>open('fprice',{id:d.id},true);
A.fpsave=d=>{const m=prodById(d.id),v=num(val('fp_v'));if(!(v>0))return toast('اكتب السعر');const so=OPN(),pl=mPumps(m.id);
 if(pl.length){const rd={};for(const u of pl){const e=document.querySelector(`[data-fpm="${u.id}"]`),x=num(e&&e.value);if(!e||e.value==='')return toast('اكتب قراءة '+u.name);if(x<mBase(so,u))return toast(`قراءة ${u.name} أقل من آخر قراءة`);rd[u.id]=x}
  const now=Date.now(),lt=r3(pl.reduce((a,u)=>a+rd[u.id]-mBase(so,u),0)),ps=posSold(m.id,(so.bt||{})[m.id]||so.start,now),rem=r3(Math.max(0,lt-ps));
  (so.segs=so.segs||[]).push({pid:m.id,m:lt,ps,rem,pr:fP(m),c:fC(m),v:rem*fP(m),t:now});so.bm=Object.assign(so.bm||{},rd);(so.bt=so.bt||{})[m.id]=now+1}
 if(!DB.fprices)DB.fprices=[];DB.fprices.unshift({pid:m.id,name:m.name,old:m.price,v,cur:m.cur,t:Date.now(),by:curUserName()});
 logA(`سعر ${m.name}: ${money(m.price,m.cur)} ← ${money(v,m.cur)}`);m.price=v;flush();back();render();toast('تم تعديل السعر ✅')};
P.fprices=()=>head('تغيّرات الأسعار','',true)+`<main class="main">${(DB.fprices||[]).length?(DB.fprices||[]).map(x=>`<div class="li"><div class="gr"><b>${esc(x.name)}</b><small>${dt(x.t)}${x.by?' · '+esc(x.by):''}</small></div><b class="num"><s class="sub">${money(x.old,x.cur)}</s> ← ${money(x.v,x.cur)}</b></div>`).join(''):empty('chart','ما في تغييرات أسعار لسّا')}</main>`;

/* ---- توريد صهريج ---- */
SH.fdel=p=>{const m=prodById(p.id);return `<h3>🚚 توريد ${esc(m.name)}</h3>
 <div class="g2"><label class="f">الكمية (لتر)<input id="fd_q" inputmode="decimal" data-focus></label><label class="f">كلفة اللتر<input id="fd_c" inputmode="decimal" value="${m.cost||''}"></label></div>
 ${seg('fcur',ui.fcur||m.ccur||m.cur||S().cur,[['SYP','بالليرة'],['USD','بالدولار $']])}
 <label class="f mt">المورد / الشركة<input id="fd_s" list="fsupl" placeholder="مثلاً: سادكوب"><datalist id="fsupl">${(DB.suppliers||[]).map(s=>`<option value="${esc(s.name)}">`).join('')}</datalist></label>
 <div class="f">من وين الدفع؟${seg('fdsrc',ui.fdsrc||'cash',[['cash','كاش'],['sham','شام كاش'],['out','من برّا الصندوق']])}</div>
 <div class="g2"><label class="f">المدفوع الآن<input id="fd_pd" inputmode="decimal" placeholder="0 = دين للمورد"></label><label class="f">رقم البوليصة / السائق<input id="fd_n"></label></div>
 ${+m.cap?`<p class="note">بالخزان ${L(m.stock)} ل، والفراغ ${L(Math.max(0,m.cap-m.stock))} ل</p>`:''}
 <button class="btn pri wide" data-a="fdsave" data-id="${m.id}">${ic('check')} حفظ التوريد</button>`};
A.fdsrc=d=>{ui.fdsrc=d.v;document.querySelectorAll('.sheet [data-a=fdsrc]').forEach(b=>b.classList.toggle('on',b.dataset.v===d.v))};
A.fdel=d=>{ui.fcur=null;ui.fdsrc='cash';open('fdel',{id:d.id},true)};
A.fdsave=d=>{const m=prodById(d.id),q=num(val('fd_q')),c=num(val('fd_c')),cur=ui.fcur||m.ccur||m.cur||S().cur,sn=val('fd_s'),pd=num(val('fd_pd'));if(!(q>0))return toast('اكتب الكمية');if(pd>0&&!(c>0))return toast('اكتب كلفة اللتر');if(c>0&&!sn)return toast('اكتب اسم المورد، مشان ينحسب الدين والدفعة');if(pd>roundM(q*c,cur)+.01)return toast('المدفوع أكبر من قيمة الصهريج');
 const old=Math.max(0,m.stock),oc=m.cost?conv(m.cost,m.ccur||m.cur,cur):c;if(c>0){m.cost=Math.round(((old*oc)+(q*c))/(old+q)*1e4)/1e4;m.ccur=cur}m.stock=r3(m.stock+q);
 if(+m.cap&&m.stock>m.cap*1.02)toast('⚠️ الكمية أكبر من سعة الخزان');
 const tot=roundM(q*c,cur);let sid='';if(sn&&tot>0){if(!DB.suppliers)DB.suppliers=[];let s=DB.suppliers.find(x=>norm(x.name)===norm(sn));if(!s){s={id:uid(),name:sn,phone:'',t:Date.now()};DB.suppliers.push(s)}sid=s.id;const t=Date.now();
  DB.sledger.push({id:uid(),sid,amt:tot,cur,note:`توريد ${L(q)} ل ${m.name}`+(val('fd_n')?' · '+val('fd_n'):''),t});if(pd>0)DB.sledger.push({id:uid(),sid,amt:-Math.min(pd,tot),cur,note:'دفعة مع التوريد',t:t+1,...(ui.fdsrc==='out'?{drawer:false}:{drawer:true,box:ui.fdsrc==='sham'?'sham':'cash'})})}
 DEL().unshift({id:uid(),pid:m.id,name:m.name,q,c,cur,sup:sn,pd,note:val('fd_n'),t:Date.now(),by:curUserName()});logA(`توريد ${L(q)} ل ${m.name}`);flush();back();render();toast('تم التوريد ✅')};

/* ---- قياس الخزان (العصا) ---- */
SH.fdip=p=>{const m=prodById(p.id);return `<h3>📏 قياس خزان ${esc(m.name)}</h3><p class="note">حسب البرنامج بالخزان: <b>${L(m.stock)} لتر</b>. اكتب القياس الفعلي، والفرق بيتسجّل (فاقد / تبخّر / زيادة) وبيتصحّح المخزون.</p>
 <label class="f">القياس الفعلي (لتر)<input id="fq_v" inputmode="decimal" data-focus></label><button class="btn pri wide" data-a="fqsave" data-id="${m.id}">${ic('check')} حفظ القياس</button>`};
A.fdip=d=>open('fdip',{id:d.id},true);
A.fqsave=d=>{const m=prodById(d.id),v=num(val('fq_v'));if(!(v>=0)||val('fq_v')==='')return toast('اكتب القياس');const df=r3(v-m.stock);
 DIP().unshift({id:uid(),pid:m.id,name:m.name,sys:m.stock,v,df,t:Date.now(),by:curUserName()});m.stock=v;logA(`قياس ${m.name}: ${L(v)} ل (فرق ${L(df)})`);flush();back();render();toast(df<0?`فاقد ${L(-df)} لتر`:df>0?`زيادة ${L(df)} لتر`:'مطابق ✅')};
P.fdels=()=>head('التوريدات والقياس','',true)+`<main class="main"><h2 class="sec">التوريدات</h2>${DEL().length?DEL().slice(0,100).map(x=>`<div class="li"><span style="font-size:22px">🚚</span><div class="gr"><b>${esc(x.name)} · ${L(x.q)} ل</b><small>${dt(x.t)}${x.sup?' · '+esc(x.sup):''}${x.note?' · '+esc(x.note):''}</small></div><b class="num">${x.c?money(roundM(x.q*x.c),x.cur):''}</b></div>`).join(''):'<p class="note">ما في توريدات</p>'}
 <h2 class="sec">قياسات الخزانات</h2>${DIP().length?DIP().slice(0,100).map(x=>`<div class="li"><span style="font-size:22px">📏</span><div class="gr"><b>${esc(x.name)} · ${L(x.v)} ل</b><small>${dt(x.t)} · البرنامج ${L(x.sys)}</small></div><span class="badge ${x.df<0?'out':x.df>0?'ok':''}">${x.df<0?'فاقد '+L(-x.df):x.df>0?'زيادة '+L(x.df):'مطابق'}</span></div>`).join(''):'<p class="note">ما في قياسات</p>'}
 ${(()=>{const lo=DIP().filter(x=>x.df<0&&x.t>Date.now()-30*864e5).reduce((a,x)=>a-x.df,0);return lo?`<div class="warn err mt">مجموع الفاقد آخر 30 يوم: ${L(lo)} لتر</div>`:''})()}</main>`;

/* ---- المضخات ---- */
P.fpumps=()=>head('المضخات والعدادات',`<button class="ib" data-a="fpadd" aria-label="إضافة">${ic('plus')}</button>`,true)+`<main class="main"><p class="note">كل مسدس/مضخة إلها عداد. وقت فتح وإغلاق الوردية بتكتب القراءة، والبرنامج بيحسب اللترات والمبلغ المطلوب من العامل.</p>
 ${PU().length?PU().map(u=>{const p=prodById(u.pid);return `<button class="li" data-a="fpadd" data-id="${u.id}"><span class="av">${esc(String(u.name).slice(0,3))}</span><div class="gr"><b>${esc(u.name)}</b><small>${p?esc(p.name):'—'}</small></div><b class="num">عداد ${L(u.meter||0)}</b></button>`}).join(''):empty('box','ما في مضخات','زيد المضخات من زر +')}
 <button class="btn pri wide mt" data-a="fpadd">${ic('plus')} مضخة / مسدس</button></main>`;
SH.fpform=p=>{const u=p.id?PU().find(x=>x.id===p.id):{};return `<h3>${p.id?'تعديل مضخة':'مضخة جديدة'}</h3><label class="f">الاسم<input id="fu_n" value="${esc(u.name||('مضخة '+(PU().length+1)))}" data-focus></label>
 <label class="f">نوع الوقود<select id="fu_p">${FU().map(f=>`<option value="${f.id}" ${u.pid===f.id?'selected':''}>${esc(f.name)}</option>`).join('')}</select></label>
 <label class="f">قراءة العداد الحالية<input id="fu_m" inputmode="decimal" value="${u.meter!=null?u.meter:''}"></label>
 <button class="btn pri wide" data-a="fusave" data-id="${p.id||''}">${ic('check')} حفظ</button>${p.id?`<button class="btn ghost bad wide mt" data-a="fudel" data-id="${p.id}">${ic('trash')} حذف</button>`:''}`};
A.fpadd=d=>{if(!FU().length)return toast('أضف نوع وقود أول');open('fpform',{id:d.id||''},true)};
A.fusave=d=>{const o={name:val('fu_n')||'مضخة',pid:val('fu_p'),meter:num(val('fu_m'))};if(d.id)Object.assign(PU().find(x=>x.id===d.id),o);else PU().push(Object.assign({id:uid()},o));flush();back();render()};
A.fudel=d=>ask('حذف المضخة؟','حذف',()=>{DB.pumps=PU().filter(x=>x.id!==d.id);flush();back();render()},true);

/* سندات القبض والدفع الكاش بتدخل بإغلاق الصندوق (ومنها زيادة الوردية) */
{const f=drawerCalc;drawerCalc=function(){const c=f();let i=0,o=0;for(const v of DB.vouchers||[]){if(v.xv||!(v.t>c.since)||(v.box&&v.box!=='cash'))continue;const x=conv(v.amt,v.cur||S().cur,S().cur);if(v.type==='in')i+=x;else o+=x}c.debts=roundM(c.debts+i);c.exp=roundM(c.exp+o);c.exp2=roundM(c.exp2+i-o);return c}}
/* ---- الورديات ---- */
SH.fsopen=()=>`<h3>🟢 فتح وردية</h3><label class="f">العامل<input id="fs_w" list="fwl" value="${esc(curUserName()||'')}" data-focus><datalist id="fwl">${(DB.workers||[]).map(w=>`<option value="${esc(w.name)}">`).join('')}</datalist></label>
 ${PU().length?`<p class="note" style="margin:4px 0">قراءات العدادات عند الاستلام</p>${PU().map(u=>`<label class="f">${esc(u.name)} · ${esc((prodById(u.pid)||{}).name||'')}<input data-fsm="${u.id}" inputmode="decimal" value="${u.meter||0}"></label>`).join('')}`:'<p class="note">ما في مضخات معرّفة، فالمبيعات بتنحسب من الكاشير بس. (زيدها من «المضخات والعدادات»)</p>'}
 <label class="f">فراطة بالدرج (اختياري)<input id="fs_f" inputmode="decimal" placeholder="0"></label>
 <button class="btn pri wide" data-a="fsosave">${ic('check')} فتح الوردية</button>`;
A.fsopen=()=>{if(OPN())return toast('في وردية مفتوحة');open('fsopen',{},true)};
A.fsosave=()=>{const w=val('fs_w');if(!w)return toast('اكتب اسم العامل');const m={};document.querySelectorAll('[data-fsm]').forEach(e=>{m[e.dataset.fsm]=num(e.value);const u=PU().find(x=>x.id===e.dataset.fsm);if(u)u.meter=num(e.value)});
 const s={id:uid(),no:(DB.fsseq=(DB.fsseq||0)+1),w,start:Date.now(),om:m,fl:num(val('fs_f'))};SHF().unshift(s);logA(`فتح وردية ${s.no}: ${w}`);flush();back();render();toast('انفتحت الوردية ✅')};
/* الكاش اللي مرّ بإيد العامل خلال الوردية من غير العدادات: بيع كاش من البرنامج، ديون قبضها، ومصاريف دفعها */
const fsEx=s=>{const c=S().cur;let p=0,d=0,e=0,u=0;for(const x of DB.sales){if(x.refunded||x.fsh||!(x.t>=s.start))continue;const v=cashPart(x);p+=conv(v,x.cur,c,x.rate);if(x.split)u+=+x.split.cu||0;else if(x.cur==='USD')u+=v}
 for(const l of DB.ledger||[])if(l.t>=s.start&&l.amt<0&&!l.sid&&(!l.box||l.box==='cash')){d+=conv(-l.amt,l.cur,c);if((l.paidCur||l.cur)==='USD')u+=l.paidCur&&l.paid?l.paid:-l.amt}
 for(const x of DB.expenses||[])if(x.t>=s.start&&x.drawer&&(!x.box||x.box==='cash')&&x.by&&norm(x.by)===norm(s.w))e+=conv(x.amt,x.cur,c);
 return {p:roundM(p),d:roundM(d),e:roundM(e),u,tot:roundM(p+d-e)}};
function fsCalc(){const s=OPN();if(!s)return null;const rows=[];const byF={};
 document.querySelectorAll('[data-fsc]').forEach(e=>{const u=PU().find(x=>x.id===e.dataset.fsc);if(!u)return;const o=mBase(s,u),c=e.value===''?o:num(e.value),l=r3(Math.max(0,c-o));rows.push({u,o,c,l});byF[u.pid]=r3((byF[u.pid]||0)+l)});
 const fu=FU().map(p=>{const g=(s.segs||[]).filter(x=>x.pid===p.id),m1=byF[p.id]||0,p1=posSold(p.id,(s.bt||{})[p.id]||s.start),r1=r3(Math.max(0,m1-p1)),sg=g.concat([{rem:r1,pr:fP(p),c:fC(p),v:r1*fP(p)}]).filter(x=>x.rem>0),su=(k,a)=>r3(g.reduce((t,x)=>t+x[k],a));return {p,m:su('m',m1),ps:su('ps',p1),rem:su('rem',r1),v:g.reduce((t,x)=>t+x.v,r1*fP(p)),sg}}).filter(x=>x.m||x.ps);
 const ex=fsEx(s),due=roundM(roundM(fu.reduce((a,x)=>a+x.v,0))+(s.fl||0)+ex.tot),cs=num(val('fc_s')),cu=num(val('fc_u')),got=roundM(cs+conv(cu,'USD',S().cur)),hasCnt=val('fc_s')!==''||val('fc_u')!=='';
 return {s,rows,fu,ex,due,cs,cu,got,diff:hasCnt?roundM(got-due):null}}
const fsPrev=c=>c?`${c.fu.map(x=>`<div class="kv"><span>${esc(x.p.name)}: العداد ${L(x.m)} ل${x.ps?` − كاشير ${L(x.ps)}`:''}</span><b class="num">${L(x.rem)} ل = ${money(roundM(x.v))}</b></div>${x.sg.length>1?x.sg.map(g=>`<div class="kv" style="margin:0;opacity:.8"><small>${L(g.rem)} ل × ${money(g.pr)}</small><small>${money(roundM(g.v))}</small></div>`).join(''):''}`).join('')||'<p class="note">اكتب قراءات الإغلاق</p>'}
 ${c.ex.p?`<div class="kv"><span>بيع كاش من البرنامج</span><b>${money(c.ex.p)}</b></div>`:''}${c.ex.d?`<div class="kv"><span>ديون قبضها</span><b>${money(c.ex.d)}</b></div>`:''}${c.ex.e?`<div class="kv"><span>مصاريف دفعها</span><b>−${money(c.ex.e)}</b></div>`:''}${c.s.fl?`<div class="kv"><span>فراطة أول الوردية</span><b>${money(c.s.fl)}</b></div>`:''}<div class="tag lg mt" style="display:flex;justify-content:space-between;padding:10px 12px"><span>المطلوب من العامل</span><span>${money(c.due)}</span></div>
 ${c.diff==null?'':`<div class="kv mt"><span>المقبوض</span><b class="num">${money(c.got)}</b></div><div class="warn ${c.diff<0?'err':''} mt" style="justify-content:space-between"><span>${c.diff<0?'عجز':c.diff>0?'زيادة':'مطابق ✅'}</span><b>${c.diff?money(Math.abs(c.diff)):''}</b></div>${c.diff<0?`<p class="note" style="margin:8px 0 4px"><b>العجز على مين؟</b></p>${seg('fsdw',ui.fsdw||'loss',[['loss','على المحطة'],['wk','على العامل']])}<small class="note">${ui.fsdw==='wk'?'بينكتب سلفة على '+esc(c.s.w):'بينكتب مصروف «عجز ورديات»'}</small>`:''}`}`:'';
SH.fsclose=()=>{const s=OPN();if(!s)return '';return `<h3>🔴 إغلاق وردية ${s.no} · ${esc(s.w)}</h3><p class="note" style="margin-top:0">من ${dt(s.start)}</p>
 ${PU().map(u=>`<label class="f">${esc(u.name)} · ${(s.bm||{})[u.id]!=null?'عند تغيير السعر':'فتح'} ${L(mBase(s,u))}<input data-fsc="${u.id}" data-i="fsc" inputmode="decimal" placeholder="قراءة الإغلاق"></label>`).join('')}
 <p class="note" style="margin:6px 0 2px"><b>المبلغ اللي سلّمو العامل</b></p><div class="g2"><label class="f" style="margin:0">بالليرة<input id="fc_s" data-i="fsc" inputmode="decimal"></label><label class="f" style="margin:0">بالدولار $<input id="fc_u" data-i="fsc" inputmode="decimal"></label></div>
 <div id="fsprev" class="card" style="margin:10px 0;background:var(--lowbg)">${fsPrev(fsCalc())}</div>
 <button class="btn pri wide" data-a="fscsave">${ic('check')} إغلاق الوردية</button>`};
A.fsdw=d=>{ui.fsdw=d.v;IN.fsc()};
A.fsclose=()=>{ui.fsdw='loss';open('fsclose',{},true)};
IN.fsc=()=>{const e=$('#fsprev');if(e)e.innerHTML=fsPrev(fsCalc())};
A.fscsave=()=>{const c=fsCalc();if(!c)return;if(c.rows.some(r=>r.c<r.o))return toast('في عداد قراءة الإغلاق أقل من الفتح');
 const go=()=>{const s=c.s,items=c.fu.flatMap(x=>x.sg.map(g=>({pid:x.p.id,name:x.p.name+' (عدادات)',price:g.pr,cost:g.c,qty:g.rem})));let sale=null;
  if(items.length){const keep=carts.sale,kp=ui.pay;ui.pay={};carts.sale=items;sale=makeSale(cartTotal(items),'cash','',null);sale.fsh=s.id;sale.note='وردية '+s.no+' · '+s.w;carts.sale=keep;ui.pay=kp;
   const cu=Math.min(Math.max(0,c.cu-c.ex.u),conv(sale.paid,S().cur,'USD'));if(cu>0){sale.method='mix';sale.ps=0;sale.split={cs:Math.max(0,Math.round(conv(sale.paid-conv(cu,'USD',S().cur),S().cur,'SYP'))),cu:Math.round(cu*100)/100,ss:'',su:''}}}
  /* العجز والزيادة بيدخلوا عالصندوق، مشان يطابق المصاري الموجودة */
  if(c.diff<0){const a=roundM(conv(-c.diff,S().cur,'SYP'),'SYP');let w=null;if(ui.fsdw==='wk'){w=DB.workers.find(x=>norm(x.name)===norm(s.w));if(!w){w={id:uid(),name:s.w,phone:'',salary:0,cur:S().cur,per:'month',t:Date.now()};DB.workers.push(w)}}
   DB.expenses.push(Object.assign({id:uid(),amt:a,cur:'SYP',cat:w?'سلف':'عجز ورديات',note:(w?w.name+' - ':'')+`عجز وردية ${s.no} · ${s.w}`,t:Date.now(),drawer:true,by:curUserName()},w?{kind:'adv',wid:w.id}:{}))}
  else if(c.diff>0)(DB.vouchers=DB.vouchers||[]).push({id:uid(),type:'in',box:'cash',amt:roundM(conv(c.diff,S().cur,'SYP'),'SYP'),cur:'SYP',party:s.w,note:`زيادة وردية ${s.no}`,t:Date.now()});
  for(const r of c.rows)r.u.meter=r.c;
  Object.assign(s,{end:Date.now(),cm:Object.fromEntries(c.rows.map(r=>[r.u.id,r.c])),fu:c.fu.map(x=>({pid:x.p.id,name:x.p.name,m:x.m,ps:x.ps,rem:x.rem,v:roundM(x.v)})),ex:c.ex,due:c.due,cs:c.cs,cu:c.cu,got:c.got,diff:c.diff,sid:sale?sale.id:'',by:curUserName()});
  logA(`إغلاق وردية ${s.no} (${s.w}): مطلوب ${money(c.due)}${c.diff?` · ${c.diff<0?'عجز':'زيادة'} ${money(Math.abs(c.diff))}`:''}`);flush();back();render();toast('انسكرت الوردية ✅');A.fswa({id:s.id})};
 if(c.diff==null)return ask('ما كتبت المبلغ المقبوض. تسكير بدون عدّ؟','تسكير',go);go()};
const fsText=s=>`🧾 *وردية ${s.no} · ${s.w}*\n${S().store||''}\n${dt(s.start)} ← ${dt(s.end)}\n──────────\n${(s.fu||[]).map(x=>`${x.name}: ${L(x.m)} ل${x.ps?` (كاشير ${L(x.ps)})`:''} = ${money(x.v)}`).join('\n')}\n──────────\nالمطلوب: *${money(s.due)}*\n${s.diff!=null?`المقبوض: ${money(s.cs||0)}${s.cu?` + $${fmt(s.cu)}`:''}\n${s.diff<0?'🔴 عجز':s.diff>0?'🟢 زيادة':'✅ مطابق'}${s.diff?': '+money(Math.abs(s.diff)):''}\n`:''}`;
A.fswa=d=>{const s=SHF().find(x=>x.id===d.id);if(s&&s.end)shareText(fsText(s))};
P.fshifts=()=>{const l=SHF();const dsum=l.filter(s=>s.end&&s.diff<0&&s.end>Date.now()-30*864e5).reduce((a,s)=>a-s.diff,0);
 return head('سجل الورديات','',true)+`<main class="main">${dsum?`<div class="warn err">مجموع العجز آخر 30 يوم: ${money(dsum)}</div>`:''}
 ${l.length?l.slice(0,150).map(s=>`<div class="card" style="padding:12px"><div style="display:flex;justify-content:space-between;align-items:center"><b>وردية ${s.no} · ${esc(s.w)}</b>${s.end?`<span class="badge ${s.diff<0?'out':s.diff>0?'ok':''}">${s.diff==null?'بدون عدّ':s.diff<0?'عجز '+money(-s.diff):s.diff>0?'زيادة '+money(s.diff):'مطابق'}</span>`:'<span class="badge low">مفتوحة</span>'}</div>
  <small class="sub">${dt(s.start)}${s.end?' ← '+dt(s.end):''}</small>${s.end?`${(s.fu||[]).map(x=>`<div class="kv" style="margin:2px 0"><span>${esc(x.name)}</span><b class="num">${L(x.m)} ل</b></div>`).join('')}<div class="kv"><span>المطلوب</span><b>${money(s.due)}</b></div><button class="btn ghost sm mt" data-a="fswa" data-id="${s.id}">${ic('wa')} مشاركة</button>`:''}</div>`).join(''):empty('list','ما في ورديات لسّا')}</main>`};

/* ---- التعبئة بالمبلغ من الكاشير ---- */
{const f=vPos;vPos=function(){const h=f(),fu=FU();if(!fu.length||h.includes('data-a="fbuy"'))return h;const bar=`<div style="display:flex;gap:8px;overflow-x:auto;padding:2px 0 8px">${fu.map(p=>`<button class="btn ghost" data-a="fbuy" data-id="${p.id}" style="flex:1;min-width:120px;padding:10px 8px;display:block;text-align:center;border:2px solid var(--line)"><div style="font-size:20px">${/مازوت|ديزل/.test(p.name)?'🛢️':'⛽'}</div><b style="font-size:14px">${esc(p.name)}</b><div class="num" style="font-size:12px;color:var(--mut)">${money(fP(p))}/ل</div></button>`).join('')}</div>`;
 const i=h.indexOf('<div class="chips');return i>0?h.slice(0,i)+bar+h.slice(i):h.replace('<main class="main">','<main class="main">'+bar)}}
SH.fbuy=p=>{const m=prodById(p.id),o=ui.fb||(ui.fb={by:'m',cur:S().cur});return `<h3>${esc(m.name)}</h3><p class="note" style="margin-top:0">${money(fP(m))} للتر · ≈ ${eqM(fP(m))}</p>
 ${seg('fbby',o.by,[['m','بالمبلغ'],['l','باللتر']])}${o.by==='m'?`<div class="mt">${seg('fbcur',o.cur,[['SYP','ليرة'],['USD','دولار $']])}</div>`:''}
 <label class="f mt">${o.by==='m'?'المبلغ':'عدد اللترات'}<input id="fb_v" data-i="fbv" data-id="${m.id}" inputmode="decimal" data-focus style="font-size:22px"></label>
 ${o.by==='m'?`<div class="g2" style="grid-template-columns:repeat(4,1fr)">${(o.cur==='USD'?[5,10,20,50]:[100,250,500,1000].map(x=>x*(S().rate>1000?100:1))).map(v=>`<button class="btn ghost sm" data-a="fbq" data-v="${v}">${fmt(v)}</button>`).join('')}</div>`:`<div class="g2" style="grid-template-columns:repeat(4,1fr)">${[5,10,20,40].map(v=>`<button class="btn ghost sm" data-a="fbq" data-v="${v}">${v} ل</button>`).join('')}</div>`}
 <div id="fbprev" class="tag lg mt" style="display:block;text-align:center;padding:12px">—</div>
 <button class="btn pri wide mt" data-a="fbok" data-id="${m.id}">${ic('cart')} أضف للفاتورة</button>`};
const fbCalc=id=>{const m=prodById(id),o=ui.fb,v=num(val('fb_v')),pr=fP(m);if(!(v>0)||!(pr>0))return null;const amt=o.by==='m'?roundM(conv(v,o.cur,S().cur)):roundM(v*pr),l=o.by==='m'?r3(amt/pr):r3(v);return {m,l,amt}};
const fbUp=id=>{const c=fbCalc(id),e=$('#fbprev');if(e)e.innerHTML=c?`${L(c.l)} لتر = ${money(c.amt)}`:'—'};
A.fbuy=d=>{ui.fb=ui.fb||{by:'m',cur:S().cur};ui.fbid=d.id;open('fbuy',{id:d.id},true)};
A.fbby=d=>{ui.fb.by=d.v;render()};A.fbcur=d=>{ui.fb.cur=d.v;render()};
IN.fbv=(v,el)=>fbUp(el.dataset.id);A.fbq=d=>{const e=$('#fb_v');if(e){e.value=d.v;fbUp(ui.fbid)}};
A.fbok=d=>{const c=fbCalc(d.id);if(!c)return toast('اكتب المبلغ أو اللترات');if(c.m.stock<c.l)toast('⚠️ الكمية أكبر من الموجود بالخزان');
 carts.sale.push({pid:c.m.id,name:c.m.name+' · '+L(c.l)+' ل',price:fP(c.m),cost:fC(c.m),qty:c.l});back();if(tab!=='pos')tab='pos';render();beep&&beep();toast(`${L(c.l)} لتر ✅`)};

/* ---- تقرير اليوم ---- */
A.frepwa=()=>{const ds=dayStart(),f=FU();let t=`⛽ *تقرير ${S().store||'المحطة'}*\n${dt(Date.now())}\n──────────\n`;let v=0;
 for(const p of f){const q=fuelSold(p.id,ds);v+=q*fP(p);t+=`${p.name}: ${L(q)} ل · بالخزان ${L(p.stock)} ل\n`}
 const sh=SHF().filter(s=>s.end&&s.end>=ds);if(sh.length){t+=`──────────\nالورديات:\n`+sh.map(s=>`• ${s.no} ${s.w}: ${money(s.due)}${s.diff?` (${s.diff<0?'عجز':'زيادة'} ${money(Math.abs(s.diff))})`:''}`).join('\n')+'\n'}
 const dl=DEL().filter(x=>x.t>=ds);if(dl.length)t+=`──────────\nتوريدات: `+dl.map(x=>`${x.name} ${L(x.q)} ل`).join('، ')+'\n';
 t+=`──────────\n*قيمة مبيعات الوقود: ${money(roundM(v))}* (≈ ${eqM(roundM(v))})\n${APPNAME}`;shareText(t)};

{const f=demoClear;demoClear=function(){f();DB.pumps=PU().filter(x=>!x.d);DB.cats=DB.cats.filter(c=>!['محروقات','زيوت','إضافات','ماركت'].includes(c)||DB.products.some(p=>p.cat===c));flush()}}
/* ---- أصناف مثال ---- */
{const f=seed;seed=function(k){f(k);DB.products=[];DB.cats=[];const L0=[['بنزين أوكتان 90',0.85,0.74,20000,8500,1],['بنزين أوكتان 95',1.05,0.92,10000,4200,1],['مازوت',0.75,0.66,30000,12000,1],
 ['زيت محرك 5W-30 (4 لتر)',18,13,0,24,0,'زيوت'],['زيت محرك 20W-50 (4 لتر)',12,8.5,0,30,0,'زيوت'],['ماء تبريد (رديتر) 1 لتر',2,1.2,0,40,0,'إضافات'],['مياه شرب 1.5 لتر',0.4,0.25,0,100,0,'ماركت'],['مسّاحات زجاج',4,2.5,0,15,0,'إضافات']];
 L0.forEach(([name,price,cost,cap,stock,fuel,cat],i)=>{DB.products.push(Object.assign({id:uid(),name,barcode:'',price,cur:'USD',link:true,cost,ccur:'USD',track:true,stock,cat:fuel?'محروقات':cat,sold:0,t:Date.now()+i,d:1},fuel?{fuel:1,cap}:{}));const c=fuel?'محروقات':cat;if(!DB.cats.includes(c))DB.cats.push(c)});
 const f3=DB.products.filter(p=>p.fuel);DB.pumps=[{id:uid(),name:'مضخة 1',pid:f3[0].id,meter:0,d:1},{id:uid(),name:'مضخة 2',pid:f3[0].id,meter:0,d:1},{id:uid(),name:'مضخة 3',pid:f3[1].id,meter:0,d:1},{id:uid(),name:'مضخة 4',pid:f3[2].id,meter:0,d:1}]}}
}

/* ============ تطوير الصيدليات ============ */
if(PHARM){
/* إنقاص الدفعات تلقائياً عند البيع (الأقرب انتهاءً أولاً) */
{const f=makeSale;makeSale=function(...a){const items=carts.sale.map(i=>({pid:i.pid,q:r3(i.qty*(i.uq||1))}));const s=f(...a);try{for(const it of items){if(!it.pid)continue;let q=it.q;const bs=(DB.batches||[]).filter(b=>b.pid===it.pid&&b.qty>0).sort((x,y)=>(x.exp||'9999').localeCompare(y.exp||'9999'));for(const b of bs){if(q<=0)break;const t=Math.min(b.qty,q);b.qty=r3(b.qty-t);q=r3(q-t)}}flush()}catch(e){}return s}}
/* طريقة الاستعمال */
{const f=SH.medform;SH.medform=p=>{const h=f(p),m=prodById(p.id);if(!m)return h;return h.replace('<button class="btn pri wide" data-a="medsave"',`<label class="f">طريقة الاستعمال (بتطلع للزبون)<input id="md_dose" value="${esc(m.dose||'')}" placeholder="مثلاً: حبة كل 8 ساعات بعد الأكل"></label><button class="btn pri wide" data-a="medsave"`)}}
{const f=A.medsave;A.medsave=d=>{const p=prodById(d.id),v=$('#md_dose');if(p&&v)p.dose=v.value.trim();f(d)}}
{const f=addCart;addCart=function(cn,p,q){const it=f(cn,p,q);try{if(it&&p&&p.dose&&cn==='sale')toast('💊 '+p.dose)}catch(e){}return it}}
const doseOf=s=>s.items.map(i=>[i,prodById(i.pid)]).filter(([i,p])=>p&&p.dose);
{const f=P.sale;P.sale=p=>{const h=f(p),s=DB.sales.find(x=>x.id===p.id);if(!s||!doseOf(s).length)return h;
 const b=`<div class="card"><b>💊 طريقة الاستعمال</b>${doseOf(s).map(([i,m])=>`<div class="kv"><span>${esc(m.name)}</span><b style="font-size:13px">${esc(m.dose)}</b></div>`).join('')}<div class="g2 mt"><button class="btn ghost" data-a="doseprint" data-id="${s.id}">${ic('print')} ملصقات</button><button class="btn wa" data-a="dosewa" data-id="${s.id}">${ic('wa')} للمريض</button></div></div>`;
 return h.replace('</main>',b+'</main>')}}
A.doseprint=d=>{const s=DB.sales.find(x=>x.id===d.id);if(!s)return;const rows=[];doseOf(s).forEach(([i,m],n)=>{if(n)rows.push('-');rows.push({t:S().store||'صيدلية',s:22,c:1},{t:m.name,s:28,b:1,c:1},{t:m.dose,s:26,c:1},{t:dt(s.t),s:18,c:1})});printLines(rows)};
A.dosewa=d=>{const s=DB.sales.find(x=>x.id===d.id);if(!s)return;const c=s.cid&&custById(s.cid);const t=`💊 *طريقة استعمال الأدوية*\n${S().store||''}\n──────────\n${doseOf(s).map(([i,m])=>`• *${m.name}*\n   ${m.dose}`).join('\n')}\n──────────\nسلامتك 🌿`;c&&c.phone?openWA(c.phone,t):shareText(t)};
/* البيع بالظرف والعلبة: الوحدة الأساسية ظرف */
if(SH.varpick){const f=SH.varpick;SH.varpick=()=>f().replace(/data-v="قطعة"([^>]*)>قطعة/,'data-v="ظرف"$1>ظرف')}
}

/* ============ إخفاء الإحصائيات والأرباح عن الكاشير ============ */
const seeStats=()=>{if(!ownerPinSet())return true;const u=curUser();if(!u||u.role==='admin'||ui.unlocked||Date.now()<(ui.statsUntil||0))return true;return !!(u.perm&&u.perm.stats===true)};window.seeStats=seeStats;
const statsUnlock=fn=>{guardPin(()=>{ui.statsUntil=Date.now()+15*60000;ui.hide=false;fn&&fn();render()})};
const lockCard=(t)=>`<div class="card" style="text-align:center;padding:22px"><div style="font-size:38px">🔒</div><b>${t||'الإحصائيات والأرباح لصاحب المحل'}</b><p class="note">بدها رمز صاحب المحل</p><button class="btn pri" data-a="statsopen">${ic('lock')} فتح بالرمز</button></div>`;
A.statsopen=()=>statsUnlock();
try{if(typeof PERMS!=='undefined'&&!PERMS.some(x=>x[0]==='stats'))PERMS.push(['stats','مشاهدة الإحصائيات والأرباح والتقارير'])}catch(e){}
{const f=SH.userform;if(f)SH.userform=p=>{if(!ui.uperm){const u=p.id&&S().users.find(x=>x.id===p.id)||{};ui.uperm=Object.assign({},u.perm||{});if(ui.uperm.stats===undefined)ui.uperm.stats=false}return f(p)}}
{const f=tabInv;tabInv=function(){if(seeStats())return f();const h0=ui.hide;ui.hide=true;const r=f();ui.hide=h0;return r}}
{const f=A.hidestats;A.hidestats=(d,el,e)=>seeStats()?f(d,el,e):statsUnlock()}
{const f=salesView;salesView=function(){const st=ui.stab||'inv';if(!seeStats()&&['work','sup'].includes(st)){const h=f(),i=h.indexOf('<div class="chips'),j=i>0?h.indexOf('</div>',i):-1;if(j>0)return h.slice(0,j+6)+lockCard()+'</main>'+navBar()}return f()}}
{const f=vAcc;vAcc=function(){if(seeStats())return f();return head('الحسابات','')+`<main class="main">${lockCard('الحسابات والأرباح لصاحب المحل')}</main>`+navBar()}}
{const f=A.opensheet;A.opensheet=(d,el,e)=>(d.v==='report'&&!seeStats())?statsUnlock(()=>f(d,el,e)):f(d,el,e)}
{const f=setView;setView=function(){const h=f();if(!ownerPinSet())return h;const c=`<div class="card" style="display:flex;align-items:center;gap:10px"><span style="font-size:26px">📊</span><div class="gr" style="flex:1"><b>تقارير صاحب المحل</b><small>الإحصائيات والأرباح والتقارير، محمية برمز صاحب المحل</small></div><button class="btn pri sm" data-a="ownrep">فتح</button></div>`;return h.replace('<main class="main">','<main class="main">'+c)}}
A.ownrep=()=>statsUnlock(()=>{ui.stab='inv';tab='sales';render();setTimeout(()=>A.opensheet({v:'report'}),80)});

/* ============ تبويب المواد المباعة ============ */
window.tabItems=function(){if(!seeStats())return lockCard();const [st,en]=prange(ui.period),g={};let tot=0,pcs=0,n=0;
 for(const s of DB.sales){if(s.refunded||s.t<st||s.t>en)continue;n++;for(const i of s.items){const k=i.name,p=i.pid&&prodById(i.pid);const o=g[k]||(g[k]={name:k,cat:(p&&p.cat)||'بدون قسم',q:0,a:0});o.q+=i.qty;const v=conv(i.price*i.qty,s.cur,S().cur,s.rate);o.a+=v;tot+=v;pcs+=i.qty}}
 const q=norm(ui.itq||''),L=Object.values(g).filter(o=>!q||norm(o.name).includes(q)),C={};L.forEach(o=>(C[o.cat]=C[o.cat]||[]).push(o));
 const cats=Object.entries(C).map(([c,l])=>[c,l.sort((a,b)=>b.a-a.a),l.reduce((x,o)=>x+o.a,0)]).sort((a,b)=>b[2]-a[2]);
 return `<div class="card"><div class="opt" style="padding-top:0"><div class="gr"><b>المواد المباعة</b></div>${perSel()}</div>${custRange()}
 <div class="st3"><div class="st"><small>الأصناف</small><b>${fmt(Object.keys(g).length)}</b></div><div class="st"><small>الكمية</small><b>${fq(Math.round(pcs*100)/100)}</b></div><div class="st"><small>المبلغ</small><b>${money(roundM(tot))}</b></div></div>
 <div class="kv"><span>يعني</span><b class="num">${eqM(roundM(tot))}</b></div><div class="kv"><span>عدد الفواتير</span><b>${fmt(n)}</b></div></div>
 ${Object.keys(g).length>6?`<div class="srch">${ic('search')}<input data-i="itq" value="${esc(ui.itq||'')}" placeholder="ابحث عن مادة"></div>`:''}
 ${cats.length?cats.map(([c,l,sum])=>`<div class="card" style="padding:10px 12px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><b>${esc(c)}</b><span class="badge">${money(roundM(sum))}</span></div>
  ${l.map(o=>`<div class="kv" style="margin:3px 0"><span>${esc(o.name)}</span><b class="num"><span style="color:var(--mut);font-weight:600">× ${fq(Math.round(o.q*1000)/1000)}</span> &nbsp; ${money(roundM(o.a))}</b></div>`).join('')}</div>`).join(''):empty('box','ما انباع شي بهالفترة','')}
 ${Object.keys(g).length?`<button class="btn wa wide" data-a="opensheet" data-v="report">${ic('wa')} إرسال القائمة واتساب</button>`:''}<div style="height:60px"></div>`};
IN.itq=v=>{ui.itq=v;clearTimeout(ui.itqT);ui.itqT=setTimeout(()=>{render();const e=document.querySelector('[data-i=itq]');if(e){e.focus();e.setSelectionRange(v.length,v.length)}},350)};

/* ============ المطاعم: إلغاء الصالة والطاولات (سفري وتوصيل بس) ============ */
if(KIND==='rest'){
const noDine=()=>S().noDine===true;window.noDine=noDine;
{const f=tablesGrid;tablesGrid=function(){return noDine()?'':f()}}
{const f=vRest;vRest=function(){let h=f();if(!noDine())return h;
 h=h.replace(/<button class="big" data-a="neword" data-v="dine">[\s\S]*?<\/button>/,'');return h.replace('<div class="g3"><button class="big" data-a="neword" data-v="take">','<div class="g2"><button class="big" data-a="neword" data-v="take">').replace('صالة أو سفري أو توصيل','سفري أو توصيل')}}
{const f=SH.ordinfo;SH.ordinfo=()=>{if(noDine()&&ui.od&&ui.od.type==='dine')ui.od.type='take';let h=f();return noDine()?h.replace(/<button[^>]*data-a="otype"[^>]*data-v="dine"[^>]*>[\s\S]*?<\/button>/,''):h}}
{const f=setView;setView=function(){const h=f();const sw2=`<div class="opt"><div class="gr"><b>الصالة والطاولات</b><small>${noDine()?'مطفية: الطلبات سفري وتوصيل بس':'شغّالة: صالة وسفري وتوصيل'}</small></div><button class="sw ${noDine()?'':'on'}" data-a="nodine" aria-label="الصالة والطاولات"></button></div>`;
 const k='<div class="frow mt"><label class="f" style="margin:0">عدد الطاولات';return h.includes(k)?h.replace(k,sw2+(noDine()?'<div class="frow mt" style="display:none"><label class="f" style="margin:0">عدد الطاولات':k)):h}}
A.nodine=()=>{S().noDine=!noDine();save();render();toast(noDine()?'صار سفري وتوصيل بس ✅':'رجعت الصالة والطاولات ✅')};
}
{const f=IN.psplit;if(f)IN.psplit=(v,el)=>{f(v,el);try{tipRef()}catch(e){}}}

/* ============ نسخ سحابي متكرر: كل 5 دقايق إذا في تغيير + عند تسكير/تصغير التطبيق ============ */
if(!LITE){
{const f=flush;flush=function(...a){if(!ui.cloudBusy)ui.dirtyAt=Date.now();return f.apply(this,a)}}
const cloudDue=()=>S().cloud!==false&&navigator.onLine&&!(typeof monOn==='function'&&monOn())&&DB.ready&&(ui.dirtyAt||0)>(S().cloudAt||0);
setInterval(()=>{if(cloudDue()&&Date.now()-(S().cloudAt||0)>4.5*60e3)cloudUp(true)},60e3);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&cloudDue()&&Date.now()-(S().cloudAt||0)>60e3)cloudUp(true)});
}

/* ============ الإشعارات (موبايل: إشعارات حقيقية حتى والتطبيق مسكّر · لابتوب: إشعارات ويندوز) ============ */
if(!LITE){
const LN=()=>window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications;
const nOn=()=>S().notif!==false&&!(typeof monOn==='function'&&monOn());
function notifItems(){const L=[],t0=new Date();t0.setHours(0,0,0,0);const T=t0.getTime(),D=864e5;
 try{const u=DB.lic&&DB.lic.until;if(u){const d=Math.ceil((u-Date.now())/D);if(d>0&&d<=3)L.push({id:901,h:10,m:5,title:'الاشتراك قرّب يخلص',body:`باقي ${d} يوم على انتهاء الاشتراك. تواصل معنا لتجدّد.`})}}catch(e){}
 try{if((EDITION==='inst'||EDITION==='dev'||EDITION==='moto'||EDITION==='barber')&&window.__k19){const ctState=__k19.ctState;let due=0,late=0;for(const c of DB.contracts||[]){if(c.st==='bad')continue;const s=ctState(c);if(s.rem<=0)continue;if(s.late>0)late++;else if(s.due>0)due++}
  const tw=(DB.contracts||[]).filter(c=>{if(c.st==='bad')return false;try{const s=ctState(c);return s.rem>0&&s.next&&s.next.d>=T+D&&s.next.d<T+2*D}catch(e){return false}}).length;
  if(due||late)L.push({id:911,h:9,m:0,title:'أقساط اليوم',body:`${due?`في ${due} قسط مستحق اليوم`:''}${due&&late?' و':''}${late?`${late} عقد متأخر`:''}. افتح التطبيق لتحصّل وتبعت تذكير.`});
  if(tw)L.push({id:912,h:20,m:0,title:'أقساط بكرا',body:`بكرا في ${tw} قسط مستحق. فيك تبعت تذكير للزباين من هلّق.`})}}catch(e){}
 try{if(KIND!=='rest'&&EDITION!=='inst'&&EDITION!=='dev'){const n=DB.products.filter(p=>p.track&&!p.fuel&&p.stock<=(+S().lowAt||2)).length;if(n)L.push({id:921,h:10,m:0,title:'مواد قربت تخلص',body:`في ${n} مادة كميتها قليلة أو خلصت. شوف قائمة النواقص.`})}}catch(e){}
 try{if(window.__k21&&__k21.dueList&&S().biz==='oil'){const n=__k21.dueList().length;if(n)L.push({id:931,h:10,m:30,title:'سيارات بدها تذكير',body:`في ${n} سيارة قرّب موعد تبديل الزيت تبعها. ابعتلهن تذكير عالواتساب.`})}}catch(e){}
 try{if(EDITION==='pharm'||EDITION==='vet'){const lim=new Date(Date.now()+30*D).toISOString().slice(0,10),now=new Date().toISOString().slice(0,10);const n=(DB.batches||[]).filter(b=>b.qty>0&&b.exp&&b.exp<=lim).length,x=(DB.batches||[]).filter(b=>b.qty>0&&b.exp&&b.exp<now).length;if(n)L.push({id:941,h:9,m:30,title:'أدوية قرّبت صلاحيتها',body:`في ${n} دفعة بتنتهي خلال شهر${x?`، منها ${x} منتهية`:''}.`})}}catch(e){}
 try{if(EDITION==='fuel'){const low=DB.products.filter(p=>p.fuel&&+p.cap&&p.stock/p.cap<.2).map(p=>p.name);if(low.length)L.push({id:951,h:8,m:30,title:'خزان قرّب يخلص',body:`${low.join('، ')}: أقل من 20%. اطلب صهريج.`})}}catch(e){}
 try{if(KIND==='rest'||S().closeOn){const lc=(DB.closes||[])[0];const sold=DB.sales.some(s=>!s.refunded&&s.t>(lc?lc.t:0));if(sold)L.push({id:961,h:23,m:30,title:'ما تنسى تسكّر الصندوق',body:'في مبيعات بعد آخر إغلاق صندوق. اعمل إغلاق وعدّ الليرة والدولار.'})}}catch(e){}
 return L}
const nextAt=(h,m)=>{const d=new Date();d.setHours(h,m,0,0);if(d.getTime()<=Date.now()+60e3)d.setDate(d.getDate()+1);return d};
let nT=0,nAsk=false;
async function notifSync(){const ln=LN();if(!ln)return;try{
 if(!nOn()){const p=await ln.getPending();if(p&&p.notifications&&p.notifications.length)await ln.cancel({notifications:p.notifications.map(n=>({id:n.id}))});return}
 let perm=await ln.checkPermissions();if(perm.display!=='granted'&&!nAsk){nAsk=true;perm=await ln.requestPermissions()}if(perm.display!=='granted')return;
 const L=notifItems();const ids=[901,911,912,921,931,941,951,961];await ln.cancel({notifications:ids.map(id=>({id}))});
 if(L.length)await ln.schedule({notifications:L.map(x=>({id:x.id,title:x.title,body:x.body,schedule:{at:nextAt(x.h,x.m),allowWhileIdle:true}}))})}catch(e){}}
const notifSoon=()=>{clearTimeout(nT);nT=setTimeout(notifSync,4000)};
{const f=flush;flush=function(...a){const r=f.apply(this,a);if(LN())notifSoon();return r}}
setTimeout(notifSync,6000);document.addEventListener('visibilitychange',()=>{if(document.hidden&&LN())notifSync()});
/* اللابتوب: إشعار ويندوز وقت الموعد إذا البرنامج مفتوح */
if(window.khDesktop&&'Notification' in window){setInterval(()=>{if(!nOn())return;const n=new Date(),k=n.toISOString().slice(0,10);S().nfDay=S().nfDay||{};
 for(const x of notifItems()){if(n.getHours()===x.h&&n.getMinutes()>=x.m&&n.getMinutes()<x.m+10&&S().nfDay[x.id]!==k){S().nfDay[x.id]=k;save();try{new Notification(x.title,{body:x.body})}catch(e){}}}},60e3)}
{const f=setView;setView=function(){const h=f();const c=`<div class="opt"><div class="gr"><b>🔔 الإشعارات</b><small>تنبيهات يومية حسب شغلك: أقساط مستحقة، مواد قربت تخلص، سيارات بدها تذكير، صلاحيات، إغلاق الصندوق</small></div><button class="sw ${nOn()?'on':''}" data-a="notiftg" aria-label="الإشعارات"></button></div>`;
 return h.replace('<main class="main">','<main class="main"><div class="card">'+c+(LN()?'<button class="btn ghost sm mt" data-a="notiftest">جرّب إشعار</button>':'')+'</div>')}}
A.notiftg=()=>{S().notif=!nOn();save();render();notifSync();toast(nOn()?'انشغلت الإشعارات 🔔':'انطفت الإشعارات')};
A.notiftest=async()=>{const ln=LN();if(!ln)return;try{let p=await ln.checkPermissions();if(p.display!=='granted')p=await ln.requestPermissions();if(p.display!=='granted')return toast('اسمح للتطبيق بالإشعارات من إعدادات الموبايل');await ln.schedule({notifications:[{id:999,title:APPNAME,body:'هيك رح توصلك الإشعارات 🔔',schedule:{at:new Date(Date.now()+3000)}}]});toast('بعد 3 ثواني بيوصلك إشعار')}catch(e){toast('ما زبط'+errT(e))}};
window.__notif={notifItems,nextAt};
}
/* نهاية p22.js */
