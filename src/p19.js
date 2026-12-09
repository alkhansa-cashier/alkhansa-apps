/* ============ p19: الخنساء للتقسيط (عقود، جدول أقساط، تحصيل، تذكير، نقل بين الموبايل واللابتوب) ============ */
if(EDITION==='inst'||EDITION==='dev'||EDITION==='moto'||EDITION==='barber'){
if(tab==='pos')tab='inst';
const ctrs=()=>DB.contracts||(DB.contracts=[]);
const D1=864e5,day0=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()},today=()=>day0(Date.now());
const FRQ={m:['شهري',0],w:['أسبوعي',7],h:['كل أسبوعين',14]};
const mC=(v,c)=>money(c==='USD'?Math.round(v*100)/100:Math.round(v),c);
const rnd=(v,c)=>c==='USD'?Math.round(v*100)/100:Math.round(v);
function addPer(t,f,k){const d=new Date(t);if(f==='m'){const dd=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+k);d.setDate(Math.min(dd,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()))}else d.setDate(d.getDate()+FRQ[f][1]*k);return day0(d.getTime())}
function mkSched(rem,n,f,start,c){n=Math.max(1,Math.round(n));const a=rnd(rem/n,c),s=[];let left=rem;for(let k=0;k<n;k++){const v=k===n-1?rnd(left,c):a;left=rnd(left-v,c);s.push({d:addPer(start,f,k),a:v})}return s}
const ctLed=c=>DB.ledger.filter(l=>l.ct===c.id);
const ctPaid=c=>rnd(ctLed(c).filter(l=>l.amt<0&&!l.down).reduce((a,l)=>a-l.amt,0),c.cur);
function ctState(c){const paid=ctPaid(c),t0=today();let left=paid,late=0,lateN=0,first=null,due=0,next=null;const rows=c.sched.map(x=>{const p=Math.min(x.a,Math.max(0,left));left=rnd(left-p,c.cur);const r=rnd(x.a-p,c.cur);
  let st=r<=0?'paid':x.d<t0?'late':x.d===t0?'due':'fut';if(r>0&&p>0&&st==='fut')st='part';
  if(r>0&&x.d<t0){late=rnd(late+r,c.cur);lateN++;if(first===null)first=x.d}if(r>0&&x.d<=t0)due=rnd(due+r,c.cur);if(r>0&&next===null&&x.d>=t0)next={d:x.d,a:r};return Object.assign({},x,{p,r,st})});
 const rem=rnd(c.sched.reduce((a,x)=>a+x.a,0)-paid,c.cur);return {rows,paid,rem:Math.max(0,rem),late,lateN,lateDays:first===null?0:Math.round((t0-first)/D1),due,next}}
function ctStatus(c,s){s=s||ctState(c);if(c.st==='bad')return ['متعثّر','out'];if(s.rem<=0)return ['مسدّد','ok'];if(s.late>0)return ['متأخر '+s.lateDays+' يوم','out'];if(s.due>0)return ['مستحق اليوم','low'];return ['منتظم','ok']}
function custRate(cid){const l=ctrs().filter(c=>c.cid===cid);if(!l.length)return '';let bad=0,late=0;for(const c of l){if(c.st==='bad')bad++;else if(ctState(c).lateDays>15)late++}return bad?'🔴 متعثّر سابقاً':late?'🟠 بيتأخر':'🟢 ملتزم'}
const cName=id=>(custById(id)||{}).name||'—';

/* ============ الشاشة الرئيسية ============ */
function vInst(){const L=ctrs(),t0=today(),q=norm(ui.iq||''),f=ui.if||'due',m0=(()=>{const d=new Date();d.setDate(1);d.setHours(0,0,0,0);return d.getTime()})(),cur=S().cur;
 const S2=L.map(c=>[c,ctState(c)]);const open=S2.filter(([c,s])=>c.st!=='bad'&&s.rem>0);
 const dueT=open.filter(([c,s])=>s.due>0&&s.late<=0),late=open.filter(([c,s])=>s.late>0),wk=open.filter(([c,s])=>s.next&&s.next.d<=t0+7*D1);
 const sumC=(l,k)=>roundM(l.reduce((a,[c,s])=>a+conv(s[k],c.cur,cur),0));
 const sumT=(l,k)=>bTxt(sumCurM(l,([c,s])=>s[k],([c])=>c.cur)).replace(' + ','<br>');
 const coll=bTxt(sumCurM(DB.ledger.filter(l=>l.ct&&l.amt<0&&l.t>=m0),l=>-l.amt,l=>l.cur)).replace(' + ','<br>');
 let rows=f==='due'?dueT.concat(late):f==='late'?late:f==='week'?wk:f==='done'?S2.filter(([c,s])=>s.rem<=0):f==='bad'?S2.filter(([c])=>c.st==='bad'):S2;
 if(q)rows=S2.filter(([c])=>{const k=custById(c.cid)||{};return norm(k.name||'').includes(q)||String(k.phone||'').includes(q)||String(c.no)===q||norm(c.items.map(i=>i.name).join(' ')).includes(q)});
 rows=rows.slice().sort((a,b)=>(b[1].lateDays-a[1].lateDays)||((a[1].next?a[1].next.d:9e15)-(b[1].next?b[1].next.d:9e15)));
 return head('التقسيط',rateChip())+`<main class="main">${licBanner()}${notices()}
 <div class="g2 accg">${kpi('مستحق اليوم',`${dueT.length} · ${sumT(dueT,'due')}`)}${kpi('متأخرين',`${late.length} · ${sumT(late,'late')}`,late.length)}${kpi('برّا عند الناس',sumT(open,'rem'))}${kpi('محصّل هالشهر',coll)}</div>
 <div class="g2 mt"><button class="btn pri" data-a="ctnew">${ic('plus')} عقد تقسيط جديد</button><button class="btn ghost" data-a="opensheet" data-v="isync">⇅ نقل بين الأجهزة</button></div>
 <div class="srch mt">${ic('search')}<input data-i="iq" value="${esc(ui.iq||'')}" placeholder="ابحث باسم الزبون أو رقمو أو رقم العقد"></div>
 ${q?'':`<div class="chips mt">${[['due','اليوم والمتأخر'],['late','المتأخرين'],['week','هالأسبوع'],['all','كل العقود'],['done','المسدّدة'],['bad','المتعثّرة']].map(([k,t])=>`<button class="chip ${f===k?'on':''}" data-a="ifilt" data-v="${k}">${t}</button>`).join('')}</div>`}
 <div id="ilist">${instList(rows)}</div>
 <div style="height:70px"></div></main>`+navBar()}
window.vInst=vInst;
function instList(rows){if(!rows.length&&ctrs().length&&!ui.iq&&(ui.if||'due')==='due')return empty('check','ما في أقساط مستحقة اليوم ولا متأخرين 👌','العقود كلها منتظمة');return rows.slice(0,300).map(([c,s])=>{const k=custById(c.cid)||{},st=ctStatus(c,s);
 return `<button class="li" data-a="open" data-v="ct" data-id="${c.id}"><span class="av">${esc((k.name||'؟')[0])}</span><div class="gr"><b>${esc(k.name||'—')} · عقد ${c.no}</b><small>${esc(c.items.map(i=>i.name).join('، ').slice(0,50))}</small>
 <small>${s.rem>0?(s.late>0?`متأخر ${mC(s.late,c.cur)}`:s.next?`القسط الجاي ${isoD(s.next.d)} · ${mC(s.next.a,c.cur)}`:''):'خلصان'} · الباقي ${mC(s.rem,c.cur)}</small></div><span class="badge ${st[1]}">${st[0]}</span></button>`}).join('')||empty('money','ما في عقود هون','اكبس "عقد تقسيط جديد" لتبلّش')}
IN.iq=v=>{ui.iq=v;render();setTimeout(()=>{const e=document.querySelector('[data-i=iq]');if(e){e.focus();e.setSelectionRange(e.value.length,e.value.length)}},10)};
A.ifilt=d=>{ui.if=d.v;render()};

/* ============ عقد جديد ============ */
A.ctnew=()=>need('debt',()=>{const s=S();ui.cf={cid:'',cn:'',cp:'',ca:'',ci:'',gn:'',gp:'',items:[],cur:s.icur||'USD',mk:s.imk!=null?String(s.imk):'20',tot:'',down:'',n:String(s.in||10),f:s.ifr||'m',start:isoD(addPer(today(),s.ifr||'m',1)),note:'',q:''};open('ctform',{},true)});
function cfCalc(){const f=ui.cf,cash=rnd(f.items.reduce((a,i)=>a+num(i.p)*num(i.q||1),0),f.cur),ship=num(f.ship),tot=rnd((S().imkon==='0'?cash:f.tot!==''?num(f.tot):rnd(cash*(1+num(f.mk)/100),f.cur))+ship,f.cur),down=Math.min(tot,num(f.down)),rem=rnd(tot-down,f.cur),n=Math.max(1,Math.round(num(f.n)||1));return {cash,ship,tot,down,rem,n,each:rnd(rem/n,f.cur)}}
function cfPrev(){const f=ui.cf,c=cfCalc(),st=f.start?new Date(f.start+'T00:00:00').getTime():today();return c.tot>0?`<div class="card" style="padding:10px 12px;margin:8px 0;background:var(--lowbg)"><div class="kv"><span>سعر الكاش</span><b>${mC(c.cash,f.cur)}</b></div>${c.ship?`<div class="kv"><span>شحن ومصاريف (بدون نسبة)</span><b>${mC(c.ship,f.cur)}</b></div>`:''}<div class="kv"><span>سعر التقسيط الكامل</span><b>${mC(c.tot,f.cur)}</b></div>${c.cash>0&&c.tot-c.ship!==c.cash?`<div class="kv"><span>نسبة الزيادة الفعلية</span><b>${fmt(Math.round((c.tot-c.ship-c.cash)/c.cash*10000)/100)}%</b></div>`:''}<div class="kv"><span>الدفعة الأولى</span><b>${mC(c.down,f.cur)}</b></div><div class="kv"><span>${c.n} قسط ${FRQ[f.f][0]}</span><b style="font-size:19px">${mC(c.each,f.cur)}</b></div><small class="sub">من ${isoD(st)} لـ ${isoD(addPer(st,f.f,c.n-1))}${f.cur==='USD'?` · القسط بالليرة اليوم ≈ ${money(roundM(conv(c.each,'USD',S().cur)))}`:''}</small></div>`:'<p class="note">ضيف البضاعة لتطلع الحسبة</p>'}
SH.ctform=()=>{const f=ui.cf,cl=DB.customers.filter(c=>!f.q||norm(c.name).includes(norm(f.q))||String(c.phone||'').includes(f.q)).slice(0,6),k=f.cid&&custById(f.cid),pl=f.pq?pSort(DB.products.filter(p=>pMatch(p,norm(f.pq))),norm(f.pq)).slice(0,6):[];
 return `<h3>عقد تقسيط جديد</h3>
 <p class="note" style="margin:0 0 4px"><b>١. الزبون</b></p>${k?`<div class="li" style="margin:0 0 8px"><div class="gr"><b>${esc(k.name)}</b><small>${esc(k.phone||'')} ${custRate(k.id)}</small></div><button class="btn sm ghost" data-a="cfcx">تغيير</button></div>`:
 `<input class="inp" data-i="cfq" placeholder="ابحث عن زبون قديم…" value="${esc(f.q)}"><div id="cfcl">${cl.map(c=>`<button class="li" data-a="cfc" data-id="${c.id}" style="margin:4px 0"><div class="gr"><b>${esc(c.name)}</b><small>${esc(c.phone||'')} ${custRate(c.id)}</small></div></button>`).join('')}</div>
 <p class="note" style="margin:6px 0">أو زبون جديد:</p><div class="g2"><label class="f" style="margin:0">الاسم<input data-i="cfv" data-k="cn" value="${esc(f.cn)}"></label><label class="f" style="margin:0">الهاتف<input data-i="cfv" data-k="cp" inputmode="tel" value="${esc(f.cp)}"></label></div>
 <div class="g2"><label class="f" style="margin:6px 0 0">العنوان<input data-i="cfv" data-k="ca" value="${esc(f.ca)}"></label><label class="f" style="margin:6px 0 0">رقم الهوية (اختياري)<input data-i="cfv" data-k="ci" value="${esc(f.ci)}"></label></div>`}
 <p class="note" style="margin:12px 0 4px"><b>٢. الكفيل</b> (اختياري)</p><div class="g2"><label class="f" style="margin:0">اسم الكفيل<input data-i="cfv" data-k="gn" value="${esc(f.gn)}"></label><label class="f" style="margin:0">هاتف الكفيل<input data-i="cfv" data-k="gp" inputmode="tel" value="${esc(f.gp)}"></label></div>
 <p class="note" style="margin:12px 0 4px"><b>٣. البضاعة</b></p>${seg('cfcur',f.cur,[['USD','بالدولار $'],['SYP','بالليرة']])}
 ${f.items.map((i,n)=>`<div class="li" style="margin:6px 0"><div class="gr"><b>${esc(i.name)}</b><small>${fq(num(i.q||1))} × ${mC(num(i.p),f.cur)}</small></div><button class="ib sm" data-a="cfdel" data-n="${n}">${ic('trash')}</button></div>`).join('')}
 <input class="inp mt" data-i="cfpq" value="${esc(f.pq||'')}" placeholder="ابحث بالمخزون (موبايل، براد…)"><div id="cfpl">${pl.map(p=>`<button class="li" data-a="cfp" data-id="${p.id}" style="margin:4px 0"><div class="gr"><b>${esc(p.name)}</b><small>${money(conv(curPrice(p),S().cur,f.cur),f.cur)}${p.track?' · المتوفر '+fmt(p.stock):''}</small></div></button>`).join('')}</div>
 <div class="g2" style="grid-template-columns:2fr 1fr"><label class="f" style="margin:6px 0 0">أو اكتب اسم البضاعة<input id="cf_in" placeholder="مثلاً: غسالة سامسونج"></label><label class="f" style="margin:6px 0 0">سعر الكاش<input id="cf_ip" inputmode="decimal"></label></div><button class="btn ghost wide" data-a="cfadd" style="margin-top:6px">${ic('plus')} أضف</button>
 <p class="note" style="margin:12px 0 4px"><b>٤. الأقساط</b></p>
${S().imkon==='0'?'<p class="note">🤝 تقسيط بدون نسبة: سعر التقسيط = سعر الكاش</p>':` <div class="g2"><label class="f" style="margin:0">نسبة الزيادة %<input data-i="cfv" data-k="mk" inputmode="decimal" value="${esc(f.mk)}"></label><label class="f" style="margin:0">أو سعر التقسيط الكامل<input data-i="cfv" data-k="tot" inputmode="decimal" value="${esc(f.tot)}" placeholder="بيتحسب لحالو"></label></div>`}
<label class="f" style="margin:6px 0 0">أجرة شحن / مصاريف (بتنضاف بدون نسبة)<input data-i="cfv" data-k="ship" inputmode="decimal" value="${esc(f.ship||'')}" placeholder="مثلاً 4"></label>
 <div class="g2"><label class="f" style="margin:6px 0 0">الدفعة الأولى<input data-i="cfv" data-k="down" inputmode="decimal" value="${esc(f.down)}"></label><label class="f" style="margin:6px 0 0">عدد الأقساط<input data-i="cfv" data-k="n" inputmode="numeric" value="${esc(f.n)}"></label></div>
 <div style="margin:8px 0">${seg('cffr',f.f,[['m','شهري'],['h','كل أسبوعين'],['w','أسبوعي']])}</div>
 <label class="f" style="margin:0">أول قسط بتاريخ<input type="date" data-i="cfv" data-k="start" value="${esc(f.start)}"></label>
 <div id="cfprev">${cfPrev()}</div>
 <label class="f">ملاحظات<input data-i="cfv" data-k="note" value="${esc(f.note)}" placeholder="مثلاً: الكرتونة والفاتورة مع الزبون"></label>
 <button class="btn pri wide" data-a="cfsave">${ic('check')} حفظ العقد</button>`};
IN.cfv=(v,el)=>{const f=ui.cf,k=el.dataset.k;f[k]=v;
 if(k==='tot'||k==='mk'){const cash=f.items.reduce((a,i)=>a+num(i.p)*num(i.q||1),0);
  if(k==='tot'&&v!==''&&cash>0){f.mk=String(Math.round((num(v)-cash)/cash*10000)/100);const m=$('[data-i=cfv][data-k=mk]');if(m)m.value=f.mk}
  if(k==='mk'){f.tot='';const t=$('[data-i=cfv][data-k=tot]');if(t)t.value=''}}
 const p=$('#cfprev');if(p)p.innerHTML=cfPrev()};
IN.cfq=v=>{ui.cf.q=v;const f=ui.cf,cl=DB.customers.filter(c=>!v||norm(c.name).includes(norm(v))||String(c.phone||'').includes(v)).slice(0,6),e=$('#cfcl');if(e)e.innerHTML=cl.map(c=>`<button class="li" data-a="cfc" data-id="${c.id}" style="margin:4px 0"><div class="gr"><b>${esc(c.name)}</b><small>${esc(c.phone||'')} ${custRate(c.id)}</small></div></button>`).join('')};
IN.cfpq=v=>{ui.cf.pq=v;const f=ui.cf,pl=v?pSort(DB.products.filter(p=>pMatch(p,norm(v))),norm(v)).slice(0,6):[],e=$('#cfpl');if(e)e.innerHTML=pl.map(p=>`<button class="li" data-a="cfp" data-id="${p.id}" style="margin:4px 0"><div class="gr"><b>${esc(p.name)}</b><small>${money(conv(curPrice(p),S().cur,f.cur),f.cur)}${p.track?' · المتوفر '+fmt(p.stock):''}</small></div></button>`).join('')};
A.cfc=d=>{ui.cf.cid=d.id;render()};A.cfcx=()=>{ui.cf.cid='';render()};
A.cfcur=d=>{const f=ui.cf;if(f.cur===d.v)return;f.items.forEach(i=>i.p=String(rnd(conv(num(i.p),f.cur,d.v),d.v)));if(f.tot!=='')f.tot=String(rnd(conv(num(f.tot),f.cur,d.v),d.v));if(f.down!=='')f.down=String(rnd(conv(num(f.down),f.cur,d.v),d.v));f.cur=d.v;render()};
A.cffr=d=>{ui.cf.f=d.v;render()};
A.cfp=d=>{const p=prodById(d.id);if(!p)return;const f=ui.cf;f.items.push({pid:p.id,name:p.name,q:'1',p:String(rnd(conv(curPrice(p),S().cur,f.cur),f.cur)),cost:rnd(conv(pCost(p),S().cur,f.cur),f.cur)});f.pq='';render()};
A.cfadd=()=>{const n=val('cf_in').trim(),p=num(val('cf_ip'));if(!n||!(p>0))return toast('اكتب اسم البضاعة وسعرها');ui.cf.items.push({pid:'',name:n,q:'1',p:String(p),cost:0});render()};
A.cfdel=d=>{ui.cf.items.splice(+d.n,1);render()};
A.cfsave=()=>{const f=ui.cf,c=cfCalc();if(!f.items.length)return toast('ضيف البضاعة');if(!(c.tot>0))return toast('السعر لازم يكون أكبر من صفر');
 let cid=f.cid;if(!cid){if(!f.cn.trim())return toast('اختار زبون أو اكتب اسم الزبون الجديد');const k={id:uid(),name:f.cn.trim(),phone:toLatin(f.cp).trim(),addr:f.ca.trim(),idno:f.ci.trim(),t:Date.now()};DB.customers.push(k);cid=k.id}
 else{const k=custById(cid);if(k){if(f.ca&&!k.addr)k.addr=f.ca;if(f.ci&&!k.idno)k.idno=f.ci}}
 if(!licCan())return toast(licText(),6000);
 const t=Date.now(),st=f.start?new Date(f.start+'T00:00:00').getTime():addPer(today(),f.f,1);DB.ctseq=(DB.ctseq||0)+1;
 const ct={id:uid(),no:DB.ctseq,t,u:t,cid,g:{n:f.gn.trim(),p:toLatin(f.gp).trim()},items:f.items.map(i=>({pid:i.pid,name:i.name,q:num(i.q||1),p:num(i.p),cost:num(i.cost||0)})),cur:f.cur,cash:c.cash,mk:num(f.mk),ship:c.ship,tot:c.tot,down:c.down,n:c.n,f:f.f,start:st,sched:mkSched(c.rem,c.n,f.f,st,f.cur),note:f.note,by:curUserName(),dev:DB.lic.dev,st:'open'};
 ctrs().push(ct);
 DB.ledger.push({id:uid(),cid,amt:c.tot,cur:f.cur,note:`عقد تقسيط رقم ${ct.no}: ${ct.items.map(i=>i.name).join('، ')}`,t,ct:ct.id});
 if(c.down>0)DB.ledger.push({id:uid(),cid,amt:-c.down,cur:f.cur,note:`دفعة أولى عقد ${ct.no}`,t:t+1,ct:ct.id,down:1,by:curUserName()});
 ctStock(ct,-1);logA(`عقد تقسيط ${ct.no} لـ ${cName(cid)}: ${mC(c.tot,f.cur)}`);flush();ui.cf=null;swap('ct',{id:ct.id});toast('انحفظ العقد ✅')};
function ctStock(ct,sg){for(const i of ct.items){const p=i.pid&&prodById(i.pid);if(p){if(p.track)p.stock=r3(p.stock+sg*i.q);p.sold=Math.max(0,r3((p.sold||0)-sg*i.q))}}}

/* ============ صفحة العقد ============ */
/* ============ صورة الهوية على العقد ============ */
function idCard(k){if(!k||!k.id)return '';const one=(f,t)=>`<div style="flex:1;min-width:0;text-align:center">${k[f]?`<img src="${k[f]}" alt="${t}" style="width:100%;max-height:130px;object-fit:contain;border-radius:10px;border:1px solid var(--line);background:#fff" data-a="idview" data-id="${k.id}" data-v="${f}">`:`<div style="height:90px;border:2px dashed var(--line);border-radius:10px;display:flex;align-items:center;justify-content:center;color:var(--mut);font-size:12px">${t}</div>`}
 <div style="display:flex;gap:4px;margin-top:6px"><label class="btn sm ghost" style="flex:1;position:relative;overflow:hidden">📷 تصوير<input type="file" accept="image/*" capture="environment" data-c="idimg" data-id="${k.id}" data-k="${f}" style="position:absolute;inset:0;opacity:0"></label><label class="btn sm ghost" style="flex:1;position:relative;overflow:hidden">🖼️ رفع<input type="file" accept="image/*" data-c="idimg" data-id="${k.id}" data-k="${f}" style="position:absolute;inset:0;opacity:0"></label></div>
 ${k[f]?`<button class="btn sm ghost bad" style="margin-top:4px;width:100%" data-a="iddel" data-id="${k.id}" data-v="${f}">حذف</button>`:''}</div>`;
 return `<div class="card mt"><b>📇 هوية الزبون</b><p class="note" style="margin:2px 0 8px">${k.idf||k.idb?'الصورة بتنطبع على العقد مع نص التعهّد':'صوّر الهوية أو ارفع الصورة اللي بعتها الزبون، وبتنطبع على العقد'}</p><div style="display:flex;gap:10px">${one('idf','الوجه الأمامي')}${one('idb','الوجه الخلفي')}</div></div>`}
CH.idimg=async(v,el)=>{const f=el.files&&el.files[0];if(!f)return;const k=custById(el.dataset.id);if(!k)return;try{toast('عم نجهّز الصورة…',2000);k[el.dataset.k]=await squeezeImg(f);k.idt=Date.now();ctrs().filter(c=>c.cid===k.id).forEach(c=>c.u=Date.now());logA('صورة هوية: '+k.name);flush();render();toast('انحفظت صورة الهوية ✅')}catch(e){toast('ما قدرت اقرا الصورة',4000)}el.value=''};
A.iddel=d=>{const k=custById(d.id);if(!k)return;ask('حذف صورة الهوية؟','حذف',()=>{delete k[d.v];k.idt=Date.now();flush();render()})};
A.idview=d=>{const k=custById(d.id);if(!k||!k[d.v])return;const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:9999;display:flex;align-items:center;justify-content:center;padding:12px';w.innerHTML=`<img src="${k[d.v]}" style="max-width:100%;max-height:100%;border-radius:8px">`;w.onclick=()=>w.remove();document.body.appendChild(w)};
const PLEDGE_DEF='أنا الموقّع أدناه {الاسم}، رقم الهوية {الهوية}، العنوان {العنوان}، أقرّ بأنني استلمت البضاعة المذكورة في هذا العقد بحالة سليمة وبعد المعاينة، وأتعهّد بسداد المبلغ المتبقي وقدره {الباقي} على {الأقساط} أقساط حسب الجدول المرفق وفي مواعيدها المحددة دون تأخير. وفي حال تأخري عن السداد يحق للطرف الأول ({البائع}) مطالبتي بكامل المبلغ المتبقي دفعة واحدة واتخاذ الإجراءات القانونية اللازمة بحقي. وأُقرّ بأن هذا التعهّد صادر مني وأنا بكامل أهليتي المعتبرة شرعاً وقانوناً.';
function pledgeText(c,k,s){const rem=rnd(c.tot-c.down,c.cur);const M={'الاسم':k.name||'………','الهوية':k.idno||'………','العنوان':k.addr||'………','المبلغ':mC(c.tot,c.cur),'الباقي':mC(rem,c.cur),'الأقساط':String(c.n),'القسط':mC(c.sched&&c.sched[0]?c.sched[0].a:0,c.cur),'العقد':String(c.no),'البائع':S().store||'البائع','التاريخ':isoD(c.t)};
 return String(c.kind==='rent'&&window.__dvPl?window.__dvPl(c):(S().ipledge!=null&&S().ipledge.trim()?S().ipledge:PLEDGE_DEF)).replace(/\{([^}]+)\}/g,(m,n)=>M[n.trim()]!=null?M[n.trim()]:m)}
window.__k19p={pledgeText,idCard};
P.ct=p=>{const c=ctrs().find(x=>x.id===p.id);if(!c)return head('عقد','',true)+'<main class="main"></main>';const s=ctState(c),k=custById(c.cid)||{},st=ctStatus(c,s),led=ctLed(c).filter(l=>l.amt<0).sort((a,b)=>b.t-a.t);
 const SC={paid:['✓','ok'],late:['متأخر','out'],due:['اليوم','low'],part:['جزئي','low'],fut:['','']};
 return head('عقد رقم '+c.no,'',true)+`<main class="main">
 <div class="card"><div class="opt" style="padding-top:0"><div class="gr"><b style="font-size:18px">${esc(k.name||'—')}</b><small>${esc(k.phone||'')}${k.addr?' · '+esc(k.addr):''}</small><small>${custRate(c.cid)}</small></div><span class="badge ${st[1]}">${st[0]}</span></div>
 ${c.g&&c.g.n?`<div class="kv"><span>الكفيل</span><b>${esc(c.g.n)} ${esc(c.g.p||'')}</b></div>`:''}
 <div class="kv"><span>البضاعة</span><b>${esc(c.items.map(i=>(i.q>1?i.q+'× ':'')+i.name).join('، '))}</b></div>
 <div class="kv"><span>سعر التقسيط</span><b>${mC(c.tot,c.cur)}</b></div><div class="kv"><span>المدفوع (مع الدفعة الأولى)</span><b>${mC(rnd(c.down+s.paid,c.cur),c.cur)}</b></div>
 <div class="tag lg mt" style="display:flex;justify-content:space-between;padding:12px"><span>الباقي</span><span>${mC(s.rem,c.cur)}</span></div>
 ${s.late>0?`<div class="warn mt">${ic('bell')}<span style="flex:1">متأخر ${s.lateN} قسط (${mC(s.late,c.cur)}) من ${s.lateDays} يوم</span></div>`:''}${c.note?`<p class="note">${esc(c.note)}</p>`:''}</div>
 ${idCard(k)}
 ${s.rem>0&&c.st!=='bad'&&!monOn()?`<button class="btn pri wide" data-a="ipay" data-id="${c.id}">${ic('money')} تحصيل دفعة</button>`:''}
 <div class="g2 mt">${k.phone?`<button class="btn wa" data-a="iremind" data-id="${c.id}">${ic('wa')} تذكير واتساب</button>`:''}<button class="btn ghost" data-a="ctpdf" data-id="${c.id}">📄 العقد PDF</button><button class="btn ghost" data-a="ctstmt" data-id="${c.id}">${ic('share')} كشف الحساب</button>${led.length?`<button class="btn ghost" data-a="iprint" data-id="${led[0].id}">${ic('print')} إيصال آخر دفعة</button>`:''}</div>
 <h2 class="sec">جدول الأقساط</h2><div class="card" style="padding:4px 12px">${s.rows.map((r,i)=>`<div class="kv" style="padding:8px 0"><span>${i+1}. ${isoD(r.d)}</span><b>${mC(r.a,c.cur)}${r.st!=='paid'&&r.p>0?` <small style="color:var(--mut)">(دفع ${mC(r.p,c.cur)})</small>`:''} ${SC[r.st][0]?`<span class="badge ${SC[r.st][1]}">${SC[r.st][0]}</span>`:''}</b></div>`).join('')}</div>
 <h2 class="sec">الدفعات</h2>${led.map(l=>`<div class="li"><div class="gr"><b>${mC(-l.amt,l.cur)}${l.down?' · دفعة أولى':''}</b><small>${dt(l.t)}${l.by?' · '+esc(l.by):''}${l.paid&&l.paidCur&&l.paidCur!==l.cur?' · انقبض '+mC(l.paid,l.paidCur):''}${l.meth==='sham'?' · شام كاش':''}${l.dev&&l.dev!==DB.lic.dev?' · من جهاز تاني':''}</small></div>${l.down?'':`<button class="ib sm" data-a="iprint" data-id="${l.id}">${ic('print')}</button>`}</div>`).join('')||'<p class="note">لسا ما في دفعات</p>'}
 ${monOn()?'':`<div class="g2 mt">${c.st==='bad'?`<button class="btn ghost" data-a="ctbad" data-id="${c.id}">إعادة فتح العقد</button>`:`<button class="btn ghost bad" data-a="ctbad" data-id="${c.id}">تسجيل كمتعثّر</button>`}${led.some(l=>!l.down)?'':`<button class="btn ghost bad" data-a="ctdel" data-id="${c.id}">${ic('trash')} حذف العقد</button>`}</div>`}
 <div style="height:40px"></div></main>`};
A.ctbad=d=>{const c=ctrs().find(x=>x.id===d.id);if(!c)return;guardPin(()=>{c.st=c.st==='bad'?'open':'bad';c.u=Date.now();logA(`عقد ${c.no}: ${c.st==='bad'?'متعثّر':'إعادة فتح'}`);flush();render()})};
A.ctdel=d=>{const c=ctrs().find(x=>x.id===d.id);if(!c)return;guardPin(()=>ask(`حذف العقد ${c.no} نهائياً؟ بترجع البضاعة للمخزون.`,'حذف',()=>{ctStock(c,1);DB.ledger=DB.ledger.filter(l=>l.ct!==c.id);DB.contracts=ctrs().filter(x=>x.id!==c.id);(DB.ctdel=DB.ctdel||[]).push(c.id);logA('حذف عقد '+c.no);flush();back()},true))};

/* ============ التحصيل ============ */
A.ipay=d=>{const c=ctrs().find(x=>x.id===d.id);if(!c)return;const s=ctState(c);ui.ip={id:c.id,a:String(s.due>0?s.due:s.next?s.next.a:s.rem),cur:c.cur,m:'cash',note:''};open('ipay',{},true)};
SH.ipay=()=>{const o=ui.ip,c=ctrs().find(x=>x.id===o.id);if(!c)return '';const s=ctState(c),oth=c.cur==='USD'?'SYP':'USD',a=num(o.a),inC=o.cur===c.cur?a:rnd(conv(a,o.cur,c.cur),c.cur);
 return `<h3>تحصيل · ${esc(cName(c.cid))}</h3><div class="kv"><span>الباقي على العقد</span><b>${mC(s.rem,c.cur)}</b></div>${s.due>0?`<div class="kv"><span>المستحق لهلأ</span><b style="color:var(--bad)">${mC(s.due,c.cur)}</b></div>`:''}
 <div class="frow mt"><label class="f" style="margin:0">المبلغ<input id="ip_a" data-i="ipv" data-k="a" inputmode="decimal" value="${esc(o.a)}" data-focus></label><div>${seg('ipcur',o.cur,[[c.cur,c.cur==='USD'?'$':'ل.س'],[oth,oth==='USD'?'$':'ل.س']])}</div></div>
 <p class="note" id="ipconv">${o.cur!==c.cur&&a>0?`= ${mC(inC,c.cur)} على سعر ${fmt(S().rate)}`:''}</p>
 <div class="chips" style="margin:6px 0">${[s.due>0?['المستحق',s.due]:null,s.next?['قسط واحد',s.next.a]:null,['كل الباقي',s.rem]].filter(Boolean).map(([t,v])=>`<button class="chip" data-a="ipq" data-v="${rnd(o.cur===c.cur?v:conv(v,c.cur,o.cur),o.cur)}">${t}</button>`).join('')}</div>
 ${opt('طريقة الدفع','',seg('ipm',o.m,[['cash','كاش'],['sham','شام كاش']]))}
 <label class="f">ملاحظة<input id="ip_n" value="${esc(o.note)}"></label>
 <button class="btn pri wide" data-a="ipsave">${ic('check')} تسجيل الدفعة</button>`};
IN.ipv=(v,el)=>{ui.ip.a=v;const o=ui.ip,c=ctrs().find(x=>x.id===o.id),e=$('#ipconv');if(e&&c)e.textContent=o.cur!==c.cur&&num(v)>0?`= ${mC(rnd(conv(num(v),o.cur,c.cur),c.cur),c.cur)} على سعر ${fmt(S().rate)}`:''};
A.ipcur=d=>{ui.ip.a=val('ip_a');ui.ip.cur=d.v;render()};A.ipm=d=>{ui.ip.m=d.v;ui.ip.a=val('ip_a');render()};A.ipq=d=>{ui.ip.a=d.v;render()};
A.ipsave=()=>{const o=ui.ip,c=ctrs().find(x=>x.id===o.id);if(!c)return;const a=num(val('ip_a'));if(!(a>0))return toast('اكتب المبلغ');const s=ctState(c);let inC=o.cur===c.cur?a:rnd(conv(a,o.cur,c.cur),c.cur);
 if(inC>s.rem+0.009)return toast(`المبلغ أكبر من الباقي (${mC(s.rem,c.cur)})`);
 const l={id:uid(),cid:c.cid,amt:-inC,cur:c.cur,note:`قسط عقد ${c.no}`+(val('ip_n')?' · '+val('ip_n'):''),t:Date.now(),ct:c.id,by:curUserName(),dev:DB.lic.dev,meth:o.m,box:o.m==='sham'?'sham':'cash'};if(o.cur!==c.cur){l.paid=a;l.paidCur=o.cur;l.rate=S().rate}
 DB.ledger.push(l);c.u=Date.now();logA(`تحصيل ${mC(inC,c.cur)} من ${cName(c.cid)} (عقد ${c.no})`);flush();ui.ip=null;back();toast(`انسجّلت ✅ الباقي ${mC(ctState(c).rem,c.cur)}`,4000);
 if(S().autoPrint&&(DESK()||ble.c.ch))setTimeout(()=>A.iprint({id:l.id}),300)};
function rcptRows(l){const c=ctrs().find(x=>x.id===l.ct),k=custById(l.cid)||{},s=c?ctState(c):null;return [{t:S().store||APPNAME,s:32,b:1,c:1},S().phone?{t:S().phone,s:22,c:1}:null,'-',{t:'إيصال قبض قسط',s:28,b:1,c:1},{t:'التاريخ',v:dt(l.t),s:22},{t:'الزبون',v:k.name||'',s:24},c?{t:'رقم العقد',v:String(c.no),s:22}:null,'-',{t:'المبلغ',v:mC(-l.amt,l.cur),s:32,b:1},l.paidCur?{t:'انقبض',v:mC(l.paid,l.paidCur),s:22}:null,s?{t:'الباقي على العقد',v:mC(s.rem,c.cur),s:26,b:1}:null,s&&s.next?{t:'القسط الجاي',v:isoD(s.next.d)+' · '+mC(s.next.a,c.cur),s:22}:null,'-',{t:'شكراً لالتزامكم',s:22,c:1}].filter(Boolean)}
A.iprint=d=>{const l=DB.ledger.find(x=>x.id===d.id);if(!l)return;printLines(rcptRows(l))};
A.iremind=d=>{const c=ctrs().find(x=>x.id===d.id);if(!c)return;const k=custById(c.cid)||{},s=ctState(c);
 const t=s.late>0?`مرحبا ${k.name} 🌹\nنذكّرك إنو عليك ${mC(s.late,c.cur)} أقساط متأخرة (عقد رقم ${c.no}).\nالباقي الكلي: ${mC(s.rem,c.cur)}\nنرجو التسديد بأقرب وقت، وشكراً لتعاونك.\n${S().store||''}`
  :`مرحبا ${k.name} 🌹\nنذكّرك إنو القسط الجاي ${s.next?mC(s.next.a,c.cur)+' بتاريخ '+isoD(s.next.d):''} (عقد رقم ${c.no}).\nالباقي الكلي: ${mC(s.rem,c.cur)}\nشكراً لالتزامك.\n${S().store||''}`;
 openWA(k.phone,t);logA(`تذكير واتساب لـ ${k.name} (عقد ${c.no})`)};
A.ctstmt=d=>{const c=ctrs().find(x=>x.id===d.id);if(!c)return;const k=custById(c.cid)||{},s=ctState(c);
 const t=`🧾 *كشف حساب عقد ${c.no}*\n${S().store||''}\nالزبون: ${k.name}\nالبضاعة: ${c.items.map(i=>i.name).join('، ')}\nسعر التقسيط: ${mC(c.tot,c.cur)}\nالمدفوع: ${mC(rnd(c.down+s.paid,c.cur),c.cur)}\n*الباقي: ${mC(s.rem,c.cur)}*\n──────────\n`+s.rows.map((r,i)=>`${i+1}) ${isoD(r.d)}  ${mC(r.a,c.cur)}  ${r.st==='paid'?'✅':r.st==='late'?'⚠️ متأخر':r.p>0?'جزئي':''}`).join('\n');
 if(k.phone)openWA(k.phone,t);else shareText(t)};

/* ============ العقد PDF (للطباعة والتوقيع) ============ */
async function ctPDF(c){const k=custById(c.cid)||{},s=ctState(c),W=1240,H=1754,M=80,FN='Tahoma, "Segoe UI", Arial, sans-serif',pages=[];let cv,x,y;
 const T=(t,px,py,sz,al,col,b)=>{x.font=`${b?'bold ':''}${sz}px ${FN}`;x.fillStyle=col||'#121A2B';x.textAlign=al||'right';x.fillText(String(t),px,py)};
 const page=()=>{cv=document.createElement('canvas');cv.width=W;cv.height=H;x=cv.getContext('2d');x.direction='rtl';x.fillStyle='#fff';x.fillRect(0,0,W,H);pages.push(cv);x.fillStyle='#14233F';x.fillRect(0,0,W,130);T(S().store||APPNAME,W-M,64,40,'right','#fff',1);T((c.kind==='rent'?'عقد إيجار رقم ':c.kind==='course'?'عقد تسجيل دورة رقم ':c.kind==='moto'?'عقد بيع دراجة نارية رقم ':c.unit?'عقد بيع عقار رقم ':'عقد بيع بالتقسيط رقم ')+c.no,W-M,110,26,'right','#F2A71B',1);T(isoD(c.t),M,64,24,'left','#C9D2E3');y=180};
 const need=h=>{if(y+h>H-120)page()};const kv=(a,b)=>{need(46);T(a,W-M,y+30,26,'right','#5E6A80');T(b,W-M-300,y+30,26,'right','#121A2B',1);y+=46};
 page();kv(c.kind==='rent'?'الطرف الأول (المؤجّر):':'الطرف الأول (البائع):',S().store||'');kv(c.kind==='rent'?'الطرف الثاني (المستأجر):':'الطرف الثاني (المشتري):',k.name||'');if(k.phone)kv('الهاتف:',k.phone);if(k.addr)kv('العنوان:',k.addr);if(k.idno)kv('رقم الهوية:',k.idno);if(c.g&&c.g.n)kv('الكفيل:',c.g.n+(c.g.p?'  '+c.g.p:''));
 y+=10;if(c.unit&&window.__dvKv)window.__dvKv(c).forEach(([a,b])=>kv(a,b));else kv('البضاعة:',c.items.map(i=>(i.q>1?i.q+'× ':'')+i.name).join('، ').slice(0,60));kv(c.kind==='rent'?'قيمة الإيجار الكاملة:':c.unit?'سعر البيع:':'سعر التقسيط:',mC(c.tot,c.cur));kv('الدفعة الأولى:',mC(c.down,c.cur));kv('عدد الأقساط:',`${c.n} دفعة ${c.fLbl||FRQ[c.f][0]}`);
 y+=16;need(60);x.fillStyle='#14233F';x.fillRect(M,y,W-2*M,50);T('#',W-M-20,y+34,24,'right','#fff',1);T('تاريخ الاستحقاق',W-M-120,y+34,24,'right','#fff',1);T('المبلغ',M+260,y+34,24,'right','#fff',1);T('ملاحظة',M+20,y+34,24,'left','#fff',1);y+=56;
 s.rows.forEach((r,i)=>{need(42);if(i%2){x.fillStyle='#F6F8FB';x.fillRect(M,y,W-2*M,42)}T(String(i+1),W-M-20,y+30,24,'right');T(isoD(r.d),W-M-120,y+30,24,'right');T(mC(r.a,c.cur),M+260,y+30,24,'right','#121A2B',1);T(r.st==='paid'?'مدفوع':'',M+20,y+30,22,'left','#2E7D4F');y+=42});
 y+=24;const terms=String((c.kind==='rent'?S().dvTermsR:c.unit?S().dvTermsS:0)||S().iterms||'يلتزم الطرف الثاني بدفع الأقساط في مواعيدها المحددة.\nفي حال التأخر عن دفع قسطين متتاليين يحق للطرف الأول المطالبة بكامل المبلغ المتبقي.\nيكفل الكفيل الطرف الثاني كفالة تضامنية في سداد كامل المبلغ.').split('\n').filter(Boolean);
 need(60+terms.length*40);T('الشروط:',W-M,y+30,28,'right','#14233F',1);y+=46;terms.forEach(t=>{T('• '+t.slice(0,80),W-M,y+28,23,'right','#121A2B');y+=40});
 if(S().ipledgeOn!==false){const wrap=(t,mw,sz)=>{x.font=`${sz}px ${FN}`;const out=[];for(const para of String(t).split('\n')){let line='';for(const w of para.split(/\s+/)){const tr=line?line+' '+w:w;if(x.measureText(tr).width>mw&&line){out.push(line);line=w}else line=tr}if(line)out.push(line)}return out};
  const L=wrap(pledgeText(c,k,s),W-2*M-40,24);need(80+L.length*40);y+=10;x.fillStyle='#FFF8E6';x.fillRect(M,y,W-2*M,60+L.length*40);x.fillStyle='#F2A71B';x.fillRect(W-M-8,y,8,60+L.length*40);
  T('تعهّد والتزام',W-M-24,y+40,28,'right','#14233F',1);y+=56;L.forEach(t=>{T(t,W-M-24,y+28,24,'right','#121A2B');y+=40});y+=10}
 const ids=[k.idf,k.idb].filter(Boolean);if(ids.length&&S().iidOn!==false){const ims=[];for(const u of ids){try{const im=await loadImg(u);if(im)ims.push(im)}catch(e){}}
  if(ims.length){const bw=(W-2*M-30)/2,bh=330;need(bh+70);y+=16;T('صورة هوية المشتري',W-M,y+28,26,'right','#14233F',1);y+=44;ims.forEach((im,i)=>{const sc=Math.min(bw/im.width,bh/im.height),w=im.width*sc,h=im.height*sc,px=W-M-bw-i*(bw+30);x.strokeStyle='#D5DCE8';x.lineWidth=2;x.strokeRect(px,y,bw,bh);x.drawImage(im,px+(bw-w)/2,y+(bh-h)/2,w,h)});y+=bh+10}}
 need(220);y+=60;const sg=[[c.kind==='rent'?'توقيع المؤجّر':'توقيع البائع',W-M],[c.kind==='rent'?'توقيع وبصمة المستأجر':'توقيع وبصمة المشتري',W/2+130],['توقيع الكفيل',M+300]];sg.forEach(([t,px])=>{T(t,px,y,24,'right','#5E6A80',1);x.fillStyle='#121A2B';x.fillRect(px-260,y+80,260,2)});
 const imgs=pages.map(cv=>{const b=atob(cv.toDataURL('image/jpeg',.72).split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return {b:u,w:W,h:H}});return pdfBytes(imgs)}
A.ctpdf=async d=>{const c=ctrs().find(x=>x.id===d.id);if(!c)return;toast('عم نجهّز العقد…',6000);try{const u=await ctPDF(c);window.__lastCt=u;await shareFile(`عقد-${c.no}-${(cName(c.cid)).replace(/[\\/:*?"<>|\s]+/g,'-')}.pdf`,'application/pdf',u8b64(u),true);toast('جاهز ✅')}catch(e){toast('ما زبط: '+(e&&e.message||e),5000)}};

/* ============ النقل بين الموبايل واللابتوب (بملف) ============ */
SH.isync=()=>`<h3>⇅ نقل بين الموبايل واللابتوب</h3><p class="note">وقت تطلع لبرّا، سجّل العقود والتحصيلات عالموبايل. لما ترجع:</p>
 <div class="card" style="padding:10px 12px"><b>١. عالجهاز يلي سجّلت عليه</b><p class="note" style="margin:4px 0 8px">بيطلع ملف صغير، ابعتو لحالك عالواتساب أو احفظو عالدرايف.</p><button class="btn pri wide" data-a="isexp">📤 تصدير العقود والتحصيلات</button></div>
 <div class="card" style="padding:10px 12px"><b>٢. عالجهاز التاني</b><p class="note" style="margin:4px 0 8px">افتح الملف. البرنامج بيضيف الجديد بس، وما بيكرر شي حتى لو استوردتو مرتين.</p><label class="btn ghost wide" style="position:relative;overflow:hidden">📥 استيراد الملف<input type="file" accept=".json,.khansa,application/json,*/*" data-c="isimp" style="position:absolute;inset:0;opacity:0"></label></div>
 ${S().isyncAt?`<p class="note">آخر استيراد: ${dt(S().isyncAt)}${S().isyncMsg?' · '+esc(S().isyncMsg):''}</p>`:''}`;
A.isexp=async()=>{const data=instPackBase();
 const ok=await shareFile(`تقسيط-${isoD(Date.now())}-${DB.lic.dev}.json`,'application/json',JSON.stringify(data));if(ok!==false){logA('تصدير التقسيط للنقل');toast('جاهز ✅ افتحو عالجهاز التاني',4000)}};
function instPackBase(){const ids=new Set(ctrs().map(c=>c.cid));return {kh:'inst-sync',v:1,master:DESK(),from:DB.lic.dev,store:S().store||'',t:Date.now(),customers:DB.customers.filter(c=>ids.has(c.id)),contracts:ctrs(),ledger:DB.ledger.filter(l=>l.ct||(l.cid&&ids.has(l.cid))),del:DB.ctdel||[]}}
function instMerge(x){if(!x||x.kh!=='inst-sync')throw new Error('هالملف مو ملف نقل تقسيط');let nc=0,nk=0,np=0,uc=0;
 const del=new Set((DB.ctdel=DB.ctdel||[]).concat(x.del||[]));DB.ctdel=[...del];
 for(const k of x.customers||[]){const o=custById(k.id);if(!o){DB.customers.push(k);nk++}else{for(const f of ['phone','addr','idno','idf','idb'])if(k[f]&&(!o[f]||(f[0]==='i'&&f!=='idno'&&(k.idt||0)>(o.idt||0))))o[f]=k[f];if((k.idt||0)>(o.idt||0))o.idt=k.idt}}
 for(const c of x.contracts||[]){if(del.has(c.id))continue;const o=ctrs().find(y=>y.id===c.id);if(!o){if(x.master!==true&&ctrs().some(y=>String(y.no)===String(c.no))){c.no0=c.no;c.no=(DB.ctseq=Math.max(DB.ctseq||0,...ctrs().map(y=>+y.no||0))+1);c.u=Date.now()}ctrs().push(c);ctStock(c,-1);nc++;DB.ctseq=Math.max(DB.ctseq||0,+c.no||0)}else if((c.u||0)>(o.u||0)){o.st=c.st;o.note=c.note;if(c.no!=null&&String(c.no)!==String(o.no)){o.no0=o.no0||o.no;o.no=c.no;DB.ctseq=Math.max(DB.ctseq||0,+c.no||0)}o.u=c.u;uc++}}
 const have=new Set(DB.ledger.map(l=>l.id));for(const l of x.ledger||[]){if(have.has(l.id)||del.has(l.ct))continue;DB.ledger.push(l);if(l.amt<0&&!l.down)np++}
 for(const id of del){const c=ctrs().find(y=>y.id===id);if(c){ctStock(c,1);DB.contracts=ctrs().filter(y=>y.id!==id);DB.ledger=DB.ledger.filter(l=>l.ct!==id)}}
 return {nc,nk,np,uc}}
CH.isimp=async(v,el)=>{const f=el.files&&el.files[0];if(!f)return;try{const x=JSON.parse(await f.text()),r=instMerge(x);const m=`${r.nc} عقد جديد، ${r.np} دفعة، ${r.nk} زبون${r.uc?'، '+r.uc+' تعديل':''}`;S().isyncAt=Date.now();S().isyncMsg=m;logA('استيراد تقسيط: '+m);flush();back();toast('انضاف: '+m+' ✅',6000)}catch(e){toast('ما زبط: '+(e&&e.message||e),6000)}el.value=''};

/* ============ الصندوق والتقارير ============ */
{const f=monText;monText=function(since){const t=f(since);const L=DB.ledger.filter(l=>l.ct&&l.amt<0&&l.t>since);if(!L.length)return t;return t+`\n💰 تحصيل أقساط: ${L.length} دفعة · ${bTxt(sumCurM(L,l=>-l.amt,l=>l.cur))}`}}
{const f=reportText;reportText=function(k,hp){let t=f(k,hp);const [st,en]=prange(k),L=DB.ledger.filter(l=>l.ct&&l.amt<0&&l.t>=st&&l.t<=en),N=ctrs().filter(c=>c.t>=st&&c.t<=en);
 const open=ctrs().filter(c=>c.st!=='bad').map(c=>[c,ctState(c)]),late=open.filter(([,s])=>s.late>0);const T=(l,fa,fc)=>bTxt(sumCurM(l,fa,fc));
 return t+`\n──────────\n💳 *التقسيط*\nعقود جديدة: ${N.length} · ${T(N,c=>c.tot,c=>c.cur)}\nربح العقود الجديدة: ${T(N,c=>c.tot-(c.ship||0)-c.items.reduce((x,i)=>x+(i.cost||0)*i.q,0),c=>c.cur)}\nالمحصّل: ${T(L,l=>-l.amt,l=>l.cur)} (${L.length} دفعة)\nبرّا عند الناس: ${T(open,([c,s])=>s.rem,([c])=>c.cur)}\nمتأخرين: ${late.length} · ${T(late,([c,s])=>s.late,([c])=>c.cur)}`}}
/* تنبيه: أقساط اليوم */
{const f=notices;notices=function(){let h=f();if(monOn())return h;const L=ctrs().filter(c=>c.st!=='bad').map(c=>ctState(c)).filter(s=>s.rem>0&&s.due>0);if(!L.length||tab==='inst')return h;
 return `<button class="warn" data-a="home" data-v="inst">${ic('money')}<span style="flex:1">في ${L.length} زبون عليهن أقساط مستحقة</span><u>عرض</u></button>`+h}}
A.home=A.home||(d=>{tab=d.v;stack.length=0;render()});
/* الإعدادات */
{const f=setView;setView=function(){let h=f();const s=S();const c=card('التقسيط','الإعدادات الافتراضية للعقود الجديدة',`${opt('العملة','',seg('isset',s.icur||'USD',[['USD','دولار'],['SYP','ليرة']],'icur'))}${opt('الأقساط','',seg('isset',s.ifr||'m',[['m','شهري'],['h','أسبوعين'],['w','أسبوعي']],'ifr'))}
 ${opt('نسبة ربح على التقسيط','إذا التقسيط خيري (بدون زيادة) اختار «بدون نسبة»',seg('isset',s.imkon==='0'?'0':'1',[['1','بنسبة'],['0','بدون نسبة']],'imkon'))}<div class="g2">${s.imkon==='0'?'':`<label class="f">نسبة الزيادة %<input data-c="isetn" data-k="imk" inputmode="decimal" value="${esc(s.imk!=null?s.imk:20)}"></label>`}<label class="f">عدد الأقساط<input data-c="isetn" data-k="in" inputmode="numeric" value="${esc(s.in||10)}"></label></div>
 <label class="f">شروط العقد (كل شرط بسطر)<textarea data-c="isett" rows="4">${esc(s.iterms||'يلتزم الطرف الثاني بدفع الأقساط في مواعيدها المحددة.\nفي حال التأخر عن دفع قسطين متتاليين يحق للطرف الأول المطالبة بكامل المبلغ المتبقي.\nيكفل الكفيل الطرف الثاني كفالة تضامنية في سداد كامل المبلغ.')}</textarea></label>`);
 const c2=card('التعهّد وصورة الهوية بالعقد','',`${opt('نص التعهّد بالعقد','',sw(s.ipledgeOn!==false,'iflag','ipledgeOn'))}${opt('صورة الهوية بالعقد','',sw(s.iidOn!==false,'iflag','iidOn'))}
 ${s.ipledgeOn!==false?`<label class="f">نص التعهّد (اكتبو متل ما بدك)<textarea data-c="ipl" rows="7">${esc(s.ipledge&&s.ipledge.trim()?s.ipledge:PLEDGE_DEF)}</textarea></label>
 <p class="note">الكلمات بين القوسين بتتعبّى لحالها: {الاسم} {الهوية} {العنوان} {المبلغ} {الباقي} {الأقساط} {القسط} {العقد} {البائع} {التاريخ}</p><button class="btn sm ghost" data-a="iplreset">رجّع النص الأصلي</button>`:''}`);
 const mk='<div class="card"><h3>الدعم الفني</h3>';return h.includes(mk)?h.replace(mk,c+c2+mk):h+c+c2}}
A.iflag=d=>{const k=d.v||d.k||d.id;S()[k]=S()[k]===false;save();render()};CH.ipl=v=>{S().ipledge=v;save()};A.iplreset=()=>{S().ipledge='';save();render();toast('رجع النص الأصلي')};
A.isset=d=>{S()[d.k]=d.v;save();render()};CH.isetn=(v,el)=>{S()[el.dataset.k]=num(v);save()};CH.isett=v=>{S().iterms=v;save()};
/* بيانات تجريبية للعرض */
window.__k19={ctrs,ctState,instMerge,instPackBase,mkSched,addPer};
}
/* نهاية p19.js */
