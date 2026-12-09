/* ============ p27: تبويب المشتريات (فاتورة مشتريات كاملة) + التقرير اليومي عالواتساب + طابعات الملصقات TSPL ============ */
/* ---------- 1) المشتريات ---------- */
if(KIND==='shop'&&!LITE&&!['inst','dev','bee'].includes(EDITION)){
const PH=()=>EDITION==='pharm'||EDITION==='vet'||!!S().expiry;
const sups=()=>DB.suppliers||(DB.suppliers=[]);
const pvAll=()=>DB.sledger.filter(l=>l.amt>0&&l.items&&l.items.length).sort((a,b)=>b.t-a.t);
const supName=id=>(sups().find(s=>s.id===id)||{}).name||'—';
const curOf=v=>v==='USD'?'USD':'SYP';
window.vBuy=function(){const L=pvAll(),cur=S().cur,m0=new Date();m0.setDate(1);m0.setHours(0,0,0,0);
 const mon=L.filter(l=>l.t>=+m0&&!l.cx).reduce((a,l)=>a+conv(l.amt,l.cur,cur),0),q=norm(ui.pvf||'');
 const show=L.filter(l=>!q||norm(supName(l.sid)+' '+(l.no||'')+' '+l.items.map(i=>i.name).join(' ')).includes(q));
 return head('المشتريات',`<button class="btn sm pri" data-a="pvnew">${ic('plus')} فاتورة</button>`)+`<main class="main">${licBanner()}
 <div class="g2"><div class="card" style="margin:0;padding:10px 12px"><small style="color:var(--mut)">مشتريات هالشهر</small><div class="num" style="font-size:19px;font-weight:800">${money(roundM(mon))}</div></div>
 <div class="card" style="margin:0;padding:10px 12px"><small style="color:var(--mut)">علينا للموردين</small><div class="num" style="font-size:19px;font-weight:800;color:var(--bad)">${money(supDebts())}</div></div></div>
 <button class="btn pri wide mt" data-a="pvnew">${ic('plus')} فاتورة مشتريات جديدة</button>
 ${L.length?`<div class="srch mt">${ic('search')}<input data-i="pvf" value="${esc(ui.pvf||'')}" placeholder="ابحث بالمورد أو رقم الفاتورة أو الصنف"></div>`:''}
 <h2 class="sec">الفواتير <span class="cnt">${show.length}</span></h2>
 <div id="pvlist">${show.slice(0,150).map(l=>`<button class="li" data-a="open" data-v="pv" data-id="${l.id}">${l.img?`<img src="${l.img}" alt="" style="width:44px;height:44px;object-fit:cover;border-radius:8px">`:`<span class="av">🧾</span>`}<div class="gr"><b>${esc(supName(l.sid))}${l.no?' · رقم '+esc(l.no):''}${l.cx?' <span class="badge out">ملغاة</span>':''}</b><small>${dt(l.t)} · ${l.items.length} صنف</small></div><b class="num" ${l.cx?'style="text-decoration:line-through;color:var(--mut)"':''}>${money(l.amt,l.cur)}</b></button>`).join('')||empty('list','ما في فواتير مشتريات لسا')}</div>
 <h2 class="sec">الموردين</h2>${sups().length?sups().map(s=>{const b=roundM(supBal(s.id));return `<button class="li" data-a="open" data-v="sup" data-id="${s.id}"><span class="av">${esc((s.name||'?').slice(0,1))}</span><div class="gr"><b>${esc(s.name)}</b><small>${esc(s.phone||'')}</small></div><b class="num" style="color:var(--${b>0?'bad':'mut'})">${b>0?'علينا '+money(b):'—'}</b></button>`}).join(''):'<p class="note">بينضاف المورد تلقائياً لما تعمل أول فاتورة</p>'}
 <div style="height:70px"></div></main>`+navBar()};
IN.pvf=v=>{ui.pvf=v;const p=$('#pvlist');if(p){const h=vBuy();const m=h.match(/<div id="pvlist">([\s\S]*?)<\/div>\s*<h2 class="sec">الموردين/);if(m)p.innerHTML=m[1]}};
A.pvnew=()=>need('buy',()=>{ui.pv={sid:sups().length===1?sups()[0].id:'',sn:'',sp:'',no:'',date:isoD(Date.now()),lines:[],q:'',paid:'',cur:S().cur,drawer:true,img:'',note:''};open('pv2',{})});
const pvTot=()=>roundM(ui.pv.lines.reduce((a,l)=>a+num(l.q)*num(l.c),0),ui.pv.cur);
function pvRes(){const q=norm(ui.pv.q||''),raw=toLatin(ui.pv.q||'').trim();if(!q)return '';const l=DB.products.filter(p=>norm(p.name).includes(q)||(p.barcode||'').includes(raw)).slice(0,8);
 return l.map(p=>`<button class="li" data-a="pvadd" data-id="${p.id}" style="margin:0 0 6px"><div class="gr"><b>${esc(p.name)}</b><small>المخزون ${p.track?fq(p.stock):'—'} · التكلفة ${p.cost?money(r2(conv(p.cost,p.ccur||p.cur,ui.pv.cur)),ui.pv.cur):'—'}</small></div>${ic('plus')}</button>`).join('')
  +`<button class="li" data-a="pvnewp" style="margin:0 0 6px;border:1.5px dashed var(--line)"><span class="av">＋</span><div class="gr"><b>منتج جديد: «${esc(ui.pv.q)}»</b><small>مو موجود بالمخزون، ضيفو هلّق</small></div></button>`}
function pvLines(){const ph=PH();return ui.pv.lines.map((l,i)=>{const p=prodById(l.pid);return `<div class="card" style="padding:10px 12px;margin-bottom:8px"><div class="opt" style="padding:0"><div class="gr"><b>${esc(p?p.name:l.name||'')}</b><small>${p&&p.barcode?esc(p.barcode):''}</small></div><button class="ib sm" data-a="pvdel" data-v="${i}" aria-label="حذف">${ic('trash')}</button></div>
 <div class="g3"><label class="f" style="margin:0">الكمية<input data-i="pvl" data-k="q" data-n="${i}" inputmode="decimal" value="${esc(l.q)}"></label><label class="f" style="margin:0">تكلفة القطعة<input data-i="pvl" data-k="c" data-n="${i}" inputmode="decimal" value="${esc(l.c)}"></label><label class="f" style="margin:0">سعر البيع الجديد<input data-i="pvl" data-k="pr" data-n="${i}" inputmode="decimal" value="${esc(l.pr)}" placeholder="${p?'حالياً '+fmt(r2(conv(p.price,p.cur,ui.pv.cur))):'اختياري'}"></label></div>${p?`<small style="color:var(--mut);display:block;margin-top:4px">سعر البيع الحالي ${money(r2(conv(p.price,p.cur,ui.pv.cur)),ui.pv.cur)}، إذا ما بدك تغيّرو اترك الخانة فاضية${num(l.c)>0?` · الربح بالسعر الحالي: <b>${Math.round((conv(p.price,p.cur,ui.pv.cur)-num(l.c))/num(l.c)*100)}%</b>`:''}</small>`:''}
 ${ph?`<div class="g2 mt"><label class="f" style="margin:0">تاريخ الانتهاء<input type="date" data-i="pvl" data-k="exp" data-n="${i}" value="${esc(l.exp||'')}"></label><label class="f" style="margin:0">رقم التشغيلة (Batch / LOT)<input data-i="pvl" data-k="b" data-n="${i}" value="${esc(l.b||'')}" placeholder="اختياري، مكتوب عالعلبة" style="direction:ltr"></label></div>${l.gs?'<small style="color:var(--ok)">✅ انقرا التاريخ والتشغيلة من الباركود المربّع</small>':''}`:''}</div>`}).join('')}
P.pv2=()=>{const v=ui.pv;if(!v)return head('فاتورة مشتريات','',true)+'<main class="main"></main>';const cs=[['SYP','ل.س'],['USD','$']];
 return head('فاتورة مشتريات جديدة','',true)+`<main class="main">
 <div class="card"><label class="f">المورد<select data-c="pvsup" class="inp"><option value="">— اختار المورد —</option>${sups().map(s=>`<option value="${s.id}" ${v.sid===s.id?'selected':''}>${esc(s.name)}</option>`).join('')}<option value="__new" ${v.sid==='__new'?'selected':''}>＋ مورد جديد</option></select></label>
 ${v.sid==='__new'?`<div class="g2"><label class="f" style="margin:0">اسم المورد<input data-i="pvv" data-k="sn" value="${esc(v.sn)}"></label><label class="f" style="margin:0">رقمو<input data-i="pvv" data-k="sp" inputmode="tel" value="${esc(v.sp)}"></label></div>`:''}
 <div class="g3 mt"><label class="f" style="margin:0">رقم الفاتورة<input data-i="pvv" data-k="no" value="${esc(v.no)}" placeholder="اختياري"></label><label class="f" style="margin:0">التاريخ<input type="date" data-i="pvv" data-k="date" value="${esc(v.date)}"></label><div><small style="color:var(--mut)">العملة</small>${seg('pvcur',v.cur,cs)}</div></div></div>
 <div class="frow"><div class="srch" style="flex:1;margin:0">${ic('search')}<input id="pvq" data-i="pvq" value="${esc(v.q)}" placeholder="امسح الباركود أو اكتب اسم المنتج"></div>${DT()?'':`<button class="btn pri" data-a="pvscan" aria-label="مسح بالكاميرا">${ic('scan')}</button>`}</div>
 <div id="pvres" class="mt">${pvRes()}</div>
 <h2 class="sec">الأصناف <span class="cnt">${v.lines.length}</span></h2><div id="pvlines">${pvLines()||'<p class="note">امسح باركود أو ابحث عن منتج وضيفو. بيزيد المخزون وبيتحدّث سعر التكلفة لحالو.</p>'}</div>
 <div class="card"><div class="kv"><span>إجمالي الفاتورة</span><b id="pvtot" style="font-size:20px">${money(pvTot(),v.cur)}</b></div>
 <div class="mt"><b>💵 المدفوع للمورد هلّق</b>${seg('pvpm',v.pm||'box',[['box','من صندوق الكاشير'],['sham','شام كاش'],['out','من برّا الصندوق']])}</div>${pvPayBox()}<div id="pvrem" class="note"></div>${opt('سعر التكلفة الجديد','',seg('costmode',S().costMode||'avg',[['avg','المتوسط'],['last','آخر سعر']]))}
 <label class="f">ملاحظة<input data-i="pvv" data-k="note" value="${esc(v.note)}"></label>
 <div class="opt"><div class="gr"><b>📷 صورة الفاتورة الورقية</b><small>${v.img?'✅ انضافت':'اختياري، منشان ترجعلها وقت الحاجة'}</small></div><label class="btn sm ghost" style="position:relative;overflow:hidden">${v.img?'تغيير':DT()?'🖼️ اختيار صورة':'📷 تصوير'}<input type="file" accept="image/*" ${DT()?'':'capture="environment"'} data-c="pvimg" style="position:absolute;inset:0;opacity:0"></label></div>
 ${v.img?`<img src="${v.img}" alt="" style="max-width:100%;max-height:200px;border-radius:10px;margin-top:6px">`:''}</div>
 <div style="height:90px"></div></main><button class="fab" data-a="pvsave">${ic('check')} حفظ الفاتورة</button>`};
function pvPayBox(){const v=ui.pv,K=window.__k34,pm=v.pm||'box',pp=v.pp||(v.pp={});const L=K?K.LCODE():'SYP',O=K?K.OCODE():'TRY',nm=c=>c==='USD'?'دولار $':(K?K.CNAME[c]:c);
 const fs=pm==='sham'?['SYP','USD']:[L].concat(K&&K.rateO()?[O]:[]).concat(['USD']);const t=pvTot();
 return `<p class="note" style="margin:6px 0">${pm==='out'?'دفعتها من جيبتك أو من برّا الصندوق، ما بتنقص من صندوق الكاشير.':pm==='sham'?'بتنسجّل دفعة شام كاش.':'بتنقص من صندوق الكاشير.'} اكتب المبلغ بالعملة يلي دفعت فيها، وإذا بأكتر من عملة كل وحدة بخانتها.${t>0?' الإجمالي '+money(t,v.cur):''}</p><div class="g${fs.length}">${fs.map(c=>`<label class="f" style="margin:0">${nm(c)}<input data-i="pvpp" data-k="${c}" inputmode="decimal" value="${esc(pp[c]||'')}" placeholder="0"></label>`).join('')}</div>`}
function pvPaidCalc(){const v=ui.pv,pp=v.pp||{},K=window.__k34;let base=0;for(const [c,x] of Object.entries(pp)){const n=num(x);if(!n)continue;const b=K?K.fromX(n,c):conv(n,c==='USD'?'USD':'SYP',S().cur);base+=b}return r2(conv(base,S().cur,v.cur))}
IN.pvpp=(v,el)=>{const p=ui.pv.pp||(ui.pv.pp={});p[el.dataset.k]=v;ui.pv.paid=String(pvPaidCalc());pvRem()};
A.pvpm=d=>{ui.pv.pm=d.v;ui.pv.pp={};ui.pv.paid='';ui.pv.drawer=d.v==='box';render()};
const pvRem=()=>{const e=$('#pvrem');if(!e||!ui.pv)return;const t=pvTot(),p=Math.min(t,num(ui.pv.paid));e.textContent=t>0?(p>=t?'مدفوعة كاملة ✅':`الباقي دين علينا للمورد: ${money(roundM(t-p,ui.pv.cur),ui.pv.cur)}`):''};
IN.pvq=v=>{ui.pv.q=v;const r=$('#pvres');if(r)r.innerHTML=pvRes()};
IN.pvv=(v,el)=>{ui.pv[el.dataset.k]=v;if(el.dataset.k==='paid')pvRem()};
IN.pvl=(v,el)=>{const l=ui.pv.lines[+el.dataset.n];if(l)l[el.dataset.k]=v;const t=$('#pvtot');if(t)t.textContent=money(pvTot(),ui.pv.cur);pvRem()};
CH.pvsup=v=>{ui.pv.sid=v;render()};if(!window.__pvDrawerFix){window.__pvDrawerFix=1}A.pvcur=d=>{ui.pv.cur=d.v;render()};A.pvdr=()=>{ui.pv.drawer=!ui.pv.drawer;render()};
CH.pvimg=async(v,el)=>{const f=el.files&&el.files[0];if(!f)return;try{ui.pv.img=await squeezeImg(f);render();toast('انضافت صورة الفاتورة ✅')}catch(e){toast('ما قدرت اقرا الصورة')}};
function pvAddProd(p,focus){const v=ui.pv;let i=v.lines.findIndex(l=>l.pid===p.id);if(i>=0){v.lines[i].q=String(r3(num(v.lines[i].q)+1))}else{v.lines.push({pid:p.id,name:p.name,q:'1',c:p.cost?String(r2(conv(p.cost,p.ccur||p.cur,v.cur))):'',pr:'',exp:'',b:''});i=v.lines.length-1}
 v.q='';render();setTimeout(()=>{const e=document.querySelector(`[data-i="pvl"][data-k="${focus||'c'}"][data-n="${i}"]`);if(e&&!num(e.value))e.focus();else{const q=$('#pvq');if(q)q.focus()}},60)}
A.pvadd=d=>{const p=prodById(d.id);if(p)pvAddProd(p)};
A.pvdel=d=>{ui.pv.lines.splice(+d.v,1);render()};
function pvCode(code){const g=gs1(code);if(g&&g.gtin){const p=prodByGtin(g.gtin);if(p){beep();pvAddProd(p);const l=ui.pv.lines.find(x=>x.pid===p.id);if(l){if(g.exp)l.exp=g.exp;if(g.lot)l.b=g.lot;l.gs=1;render()}toast(p.name+(g.exp?' · ينتهي '+g.exp:''));return}code=g.gtin.replace(/^0/,'')}const p=prodByCode(code)||(typeof unitByCode==='function'&&(unitByCode(code)||{}).p);if(p){beep();pvAddProd(p);toast(p.name)}else{beep(false);ui.pv.q=bcNorm(code);render();toast('باركود جديد: ضيف المنتج من الزر «منتج جديد»',4000)}}
A.pvscan=()=>{ui.last=null;lastCode='';open('scan',{field:true,buy:true,cn:'sale'})};
{const f=onCode;onCode=function(code){const t=topE();if(t&&t.name==='scan'&&t.p&&t.p.buy){beep();buzz();back();setTimeout(()=>pvCode(code),80);return}return f.apply(this,arguments)}}
{const f=extScan;extScan=function(code){const t=topE();if(t&&t.name==='pv2'&&!t.sheet&&ui.pv){pvCode(code);return}return f.apply(this,arguments)}}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='pvq'&&ui.pv){const v=toLatin(e.target.value).trim();if(/^[0-9A-Za-z\-\x1d\]]{4,}$/.test(v)){e.preventDefault();pvCode(v)}}});
SH.pvnewp=()=>{const q=ui.pv?ui.pv.q:'',isCode=/^[0-9]{4,}$/.test(toLatin(q).trim());return `<h3>منتج جديد بالمخزون</h3>
 <label class="f">اسم المنتج *<input id="np_n" value="${isCode?'':esc(q)}" data-focus></label><label class="f">الباركود (اختياري)<input id="np_b" inputmode="numeric" value="${isCode?esc(toLatin(q).trim()):''}"></label>
 <div class="g2"><label class="f">سعر البيع *<input id="np_p" inputmode="decimal"></label><label class="f">تكلفة القطعة<input id="np_c" inputmode="decimal"></label></div>
 <p class="note">العملة: ${ui.pv&&ui.pv.cur==='USD'?'دولار':'ليرة'} (نفس عملة الفاتورة)</p><button class="btn pri wide" data-a="pvnewpsave">${ic('check')} إضافة للفاتورة</button>`};
A.pvnewp=()=>open('pvnewp',{},true);
A.pvnewpsave=()=>{const n=val('np_n').trim(),b=bcNorm(val('np_b')),pr=num(val('np_p')),c=num(val('np_c'));if(!n)return toast('اكتب اسم المنتج');if(!(pr>0))return toast('اكتب سعر البيع');
 if(b){const o=prodByCode(b);if(o)return toast('هالباركود مسجّل لـ '+o.name)}const cur=ui.pv.cur;const p={id:uid(),name:n,barcode:b,price:pr,cur,cost:c,ccur:cur,track:true,stock:0,cat:'',sold:0,t:Date.now()};
 DB.products.push(p);logA('إضافة منتج من فاتورة مشتريات: '+n);back();setTimeout(()=>{pvAddProd(p,'q');const l=ui.pv.lines.find(x=>x.pid===p.id);if(l&&c>0){l.c=String(c);render()}},60)};
A.pvsave=()=>need('buy',()=>{const v=ui.pv;if(!v)return;const ls=v.lines.filter(l=>num(l.q)>0);if(!ls.length)return toast('ضيف صنف واحد على الأقل بكمية');
 if(ls.some(l=>!(num(l.c)>0)))return toast('اكتب تكلفة كل صنف');let sid=v.sid;
 if(sid==='__new'){const n=(v.sn||'').trim();if(!n)return toast('اكتب اسم المورد الجديد');const o=sups().find(s=>norm(s.name)===norm(n));if(o)sid=o.id;else{const s={id:uid(),name:n,phone:toLatin(v.sp||''),note:'',t:Date.now()};sups().push(s);sid=s.id}}
 if(!sid)return toast('اختار المورد');const cur=v.cur,tot=pvTot(),pd=Math.min(tot,num(v.paid)),t=v.date&&v.date!==isoD(Date.now())?new Date(v.date+'T12:00:00').getTime():Date.now(),avg=(S().costMode||'avg')==='avg';
 for(const l of ls){const p=prodById(l.pid);if(!p)continue;const q=num(l.q),cc=p.ccur||p.cur,nc=conv(num(l.c),cur,cc),s0=p.track?Math.max(0,p.stock):0,oc=+p.cost||0;
  p.cost=r2(avg&&oc>0&&s0>0?(s0*oc+q*nc)/(s0+q):nc);p.ccur=cc;if(p.track)p.stock=r3(p.stock+q);else{p.track=true;p.stock=q}
  if(num(l.pr)>0){const np=num(l.pr);if(np!==p.price||p.cur!==cur){logA(`تعديل سعر ${p.name} من فاتورة مشتريات: ${money(p.price,p.cur)} ← ${money(np,cur)}`);p.price=np;p.cur=cur}}
  if(l.exp){const e=new Date(l.exp+'T00:00:00').getTime();(p.batches=p.batches||[]).push({b:l.b||'',exp:l.exp,q,t});if(!p.exp||new Date(p.exp+'T00:00:00').getTime()>e||new Date(p.exp+'T00:00:00').getTime()<Date.now())p.exp=l.exp}}
 const id=uid(),note=`فاتورة مشتريات${v.no?' رقم '+v.no:''} · ${ls.length} صنف${v.note?' · '+v.note:''}`;
 DB.sledger.push({id,sid,amt:tot,cur,note,no:v.no||'',img:v.img||'',pv:1,by:curUserName(),items:ls.map(l=>({pid:l.pid,name:(prodById(l.pid)||{}).name||l.name||'',q:num(l.q),c:num(l.c),exp:l.exp||'',b:l.b||''})),t});
 if(pd>0){const pm=v.pm||'box',pp=Object.entries(v.pp||{}).filter(([,x])=>num(x)>0),K=window.__k34,pt=pp.map(([c,x])=>`${fmt(num(x))} ${c==='USD'?'$':K?K.CNAME[c]:c}`).join(' + ');DB.sledger.push({id:uid(),sid,amt:-pd,cur,note:'دفعة مع فاتورة المشتريات'+(v.no?' '+v.no:'')+(pm==='sham'?' · شام كاش':pm==='out'?' · من برّا الصندوق':'')+(pt?' ('+pt+')':''),t:t+1,drawer:pm!=='out',box:pm==='sham'?'sham':'cash',sham:pm==='sham',pcur:Object.fromEntries(pp.map(([c,x])=>[c,num(x)])),pvid:id})}
 logA(`فاتورة مشتريات من ${supName(sid)}: ${money(tot,cur)}${pd>0?' (مدفوع '+money(pd,cur)+')':''}`);ui.pv=null;flush();back();setTimeout(()=>open('pv',{id}),40);toast('انحفظت الفاتورة وزاد المخزون ✅',4000)});
P.pv=p=>{const l=DB.sledger.find(x=>x.id===p.id);if(!l)return head('فاتورة','',true)+'<main class="main"></main>';const s=sups().find(x=>x.id===l.sid)||{},paid=DB.sledger.filter(x=>x.pvid===l.id).reduce((a,x)=>a-x.amt,0),ph=l.items.some(i=>i.exp||i.b);
 return head('فاتورة مشتريات'+(l.no?' '+l.no:''),'',true)+`<main class="main"><div class="card">${l.cx?'<div class="warn" style="margin:0 0 8px">⛔ هالفاتورة ملغاة (انعكس مخزونها)</div>':''}
 <div class="kv"><span>المورد</span><b>${esc(s.name||'—')}</b></div><div class="kv"><span>التاريخ</span><b>${dt(l.t)}</b></div>${l.no?`<div class="kv"><span>رقم الفاتورة</span><b>${esc(l.no)}</b></div>`:''}${l.by?`<div class="kv"><span>سجّلها</span><b>${esc(l.by)}</b></div>`:''}
 <div class="tag lg mt" style="display:flex;justify-content:space-between;padding:12px"><span>الإجمالي</span><span>${money(l.amt,l.cur)}</span></div>${paid>0?`<div class="kv"><span>انفع معها</span><b style="color:var(--ok)">${money(paid,l.cur)}</b></div>`:''}</div>
 <h2 class="sec">الأصناف</h2>${l.items.map(i=>`<div class="li"><div class="gr"><b>${esc(i.name)}</b><small>${fq(i.q)} × ${money(i.c,l.cur)}${i.exp?' · ينتهي '+esc(i.exp):''}${i.b?' · طبخة '+esc(i.b):''}</small></div><b class="num">${money(roundM(i.q*i.c,l.cur),l.cur)}</b></div>`).join('')}
 ${l.img?`<h2 class="sec">صورة الفاتورة</h2><img src="${l.img}" alt="" data-a="simg" data-id="${l.id}" style="max-width:100%;border-radius:12px;cursor:zoom-in">`:''}
 <div class="g2 mt"><button class="btn ghost" data-a="open" data-v="sup" data-id="${l.sid}">👤 صفحة المورد</button>${!l.cx?`<button class="btn ghost bad" data-a="pvcancel" data-id="${l.id}">إلغاء الفاتورة</button>`:''}</div><div style="height:40px"></div></main>`};
A.pvcancel=d=>need('buy',()=>{const l=DB.sledger.find(x=>x.id===d.id);if(!l||l.cx)return;ask(`إلغاء الفاتورة؟ رح تنقص كميات أصنافها من المخزون، وبتنعكس قيمتها (${money(l.amt,l.cur)}) من حساب المورد.`,'إلغاء الفاتورة',()=>{
 for(const i of l.items){const p=prodById(i.pid);if(p&&p.track)p.stock=r3(p.stock-i.q);if(p&&p.batches)p.batches=p.batches.filter(b=>!(b.t===l.t&&b.q===i.q&&(b.b||'')===(i.b||'')))}
 DB.sledger.push({id:uid(),sid:l.sid,amt:-l.amt,cur:l.cur,note:'إلغاء فاتورة مشتريات'+(l.no?' '+l.no:''),t:Date.now(),rev:l.id});l.cx=Date.now();logA(`إلغاء فاتورة مشتريات ${l.no||''} من ${supName(l.sid)}`);flush();render();toast('انلغت الفاتورة')},true)});
{const f=SH.sbill;if(f)SH.sbill=p=>`<button class="btn pri wide" data-a="pvfrom" data-id="${p.id}">🧾 فاتورة بالأصناف (بتزيد المخزون)</button><p class="note" style="text-align:center;margin:8px 0">أو سجّل مبلغ الفاتورة بس:</p>`+f(p)}
A.pvfrom=d=>{back();setTimeout(()=>need('buy',()=>{ui.pv={sid:d.id,sn:'',sp:'',no:'',date:isoD(Date.now()),lines:[],q:'',paid:'',cur:S().cur,drawer:true,img:'',note:''};open('pv2',{})}),40)};
window.__k27={pvAll};
}
/* ---------- 2) التقرير اليومي عالواتساب (صاحب المحل بيشغّلو من الإعدادات) ---------- */
if(!LITE&&EDITION!=='dev'&&typeof repData==='function'){
const DR=()=>{const s=S();if(!s.drep)s.drep={on:false,phone:'',hour:22};return s.drep};
function drepText(){const o=repData('today'),c=S().cur,m=v=>money(roundM(v),c);const top=Object.entries(o.top).sort((a,b)=>b[1].v-a[1].v).slice(0,3);
 return `📊 *تقرير اليوم · ${S().store||APPNAME}*\n📅 ${isoD(Date.now())}\n\n🧾 عدد الفواتير: ${o.n}\n💰 المبيعات: ${m(o.rev)}\n💵 كاش: ${m(o.cash)}${o.sham>0?`\n📲 شام كاش: ${m(o.sham)}`:''}${o.debt>0?`\n📒 دين على الزبائن: ${m(o.debt)}`:''}${o.disc>0?`\n🏷️ خصومات: ${m(o.disc)}`:''}${o.retN?`\n↩️ مرتجعات: ${o.retN}`:''}\n\n📈 الربح: ${m(o.profit)}\n💸 المصاريف: ${m(o.exp)}\n✅ الصافي: ${m(o.profit-o.exp)}${top.length?`\n\n🔥 الأكتر مبيعاً:\n${top.map(([n,t],i)=>`${i+1}. ${n} (${fq(t.q)})`).join('\n')}`:''}\n\n_${APPNAME}_`}
window.__drep=()=>[DR(),typeof ownerLocked==='function'&&ownerLocked(),new Date().getHours(),S().drepLast];const drepDue=()=>{const d=DR();if(!d.on||!d.phone)return false;if(typeof ownerLocked==='function'&&ownerLocked())return false;return new Date().getHours()>=(d.hour!=null?+d.hour:22)&&S().drepLast!==isoD(Date.now())};
A.drepsend=()=>{const d=DR();if(!d.phone)return toast('اكتب رقم الواتساب بالإعدادات أول');openWA(d.phone,drepText());S().drepLast=isoD(Date.now());save();setTimeout(render,500)};
A.drepnow=()=>{const d=DR();const ph=toLatin(val('dr_ph')||d.phone||'');if(ph)d.phone=ph;save();if(!d.phone)return toast('اكتب رقم الواتساب');openWA(d.phone,drepText())};
A.drepopt=()=>{const d=DR();d.on=!d.on;save();render()};CH.drph=v=>{DR().phone=toLatin(v).trim();save()};CH.drhr=v=>{DR().hour=+v;save()};
{const f=notices;notices=function(){let h=f();try{if(drepDue())h=`<div class="warn mt" data-a="drepsend" style="cursor:pointer;background:var(--okbg);border-color:var(--ok)">📊<span style="flex:1">تقرير اليوم جاهز، اكبس لتبعتو عالواتساب</span>${ic('wa')}</div>`+h}catch(e){}return h}}
{const f=setView;setView=function(){let h=f();if(typeof ownerLocked==='function'&&ownerLocked())return h;const d=DR();
 const c=card('📊 التقرير اليومي عالواتساب','ملخص المبيعات والربح والمصاريف، بيوصلك على رقمك',`${opt('تفعيل التذكير اليومي','بعد الساعة يلي بتحددها بيطلعلك زر «ابعت التقرير»',sw(d.on,'drepopt',''))}
  <div class="g2 mt"><label class="f" style="margin:0">رقم الواتساب<input id="dr_ph" data-c="drph" inputmode="tel" value="${esc(d.phone||'')}" placeholder="09xxxxxxxx"></label><label class="f" style="margin:0">الساعة<select data-c="drhr" class="inp">${[16,17,18,19,20,21,22,23].map(x=>`<option value="${x}" ${+d.hour===x?'selected':''}>${x>12?x-12:x} ${x>=12?'مساءً':'صباحاً'}</option>`).join('')}</select></label></div>
  <button class="btn wa wide mt" data-a="drepnow">${ic('wa')} ابعت تقرير اليوم هلّق</button>`);
 const mk='<div class="card"><h3>الدعم الفني</h3>';return h.includes(mk)?h.replace(mk,c+mk):h+c}}
}
/* ---------- 3) طابعات الملصقات اللي بتحكي TSPL (بلوتوث) ---------- */
if(typeof A.labgo==='function'&&!DESK()){
function tsplBytes(cv,wmm,hmm){const w=cv.width,h=cv.height,wb=Math.ceil(w/8),d=cv.getContext('2d').getImageData(0,0,w,h).data,thr=[150,185,215][S().dark||0],inv=!!S().tsplInv;
 const bmp=new Uint8Array(wb*h);for(let y=0;y<h;y++)for(let xb=0;xb<wb;xb++){let v=0xFF;for(let b=0;b<8;b++){const x=xb*8+b;if(x>=w)continue;const i=(y*w+x)*4,lum=(d[i]*0.3+d[i+1]*0.59+d[i+2]*0.11)*(d[i+3]/255)+255*(1-d[i+3]/255);if(lum<thr)v&=~(0x80>>b)}bmp[y*wb+xb]=inv?(~v)&0xFF:v}
 const enc=s=>Array.from(new TextEncoder().encode(s)),gap=Math.max(0,+S().labGap||2);
 return [...enc(`SIZE ${wmm} mm,${hmm} mm\r\nGAP ${gap} mm,0 mm\r\nDIRECTION 1\r\nCLS\r\nBITMAP 0,0,${wb},${h},0,`),...bmp,...enc(`\r\nPRINT 1,1\r\n`)]}
{const f=A.labgo;A.labgo=async(...a)=>{const sz=S().labSize||'roll';if(S().labLang!=='tspl'||sz==='a4')return f(...a);const items=labItems();if(!items.length)return toast('اختار المنتجات وعدد الملصقات');
 const [w,hh]=sz==='t4030'?[40,30]:sz==='t5025'?[50,25]:[S().paper===58?48:72,30];if(!canBLE())return toast('الطباعة غير متاحة');
 try{toast('جارٍ طباعة الملصقات…');const sv=S().labGap;S().labGap=0;const out=[];for(const p of items)out.push(...tsplBytes(labThermalCanvas(p,w,hh),w,hh));S().labGap=sv;await blePrint(new Uint8Array(out),'c');logA(`طباعة ${items.length} ملصق باركود (TSPL)`);ui.lab={};render();toast('تمت الطباعة')}catch(e){toast('تعذّرت الطباعة'+(typeof errT==='function'?errT(e):''),8000)}}}
{const f=P.labels;if(f)P.labels=p=>{const sz=S().labSize||'roll';if(sz==='a4')return f(p);const L=S().labLang||'esc';
 return f(p).replace('<div class="srch">',`<div class="card" style="margin:0 0 10px"><div class="opt" style="padding:0"><div class="gr"><b>نوع الطابعة</b><small>${L==='tspl'?'طابعة ملصقات مخصصة (Xprinter XP-365B وأشباهها)':'طابعة فواتير حرارية (متل SMH-8390)'}</small></div></div>${seg('lablang',L,[['esc','طابعة فواتير'],['tspl','طابعة ملصقات']])}
  ${L==='tspl'?opt('عكس الألوان','إذا طلع الملصق أسود والكتابة بيضا',sw(!!S().tsplInv,'tsplinv','')):''}</div><div class="srch">`)}}
A.lablang=d=>{S().labLang=d.v;save();render()};A.tsplinv=()=>{S().tsplInv=!S().tsplInv;save();render()};
}
/* ---------- 4) تبويبات الشريط: الكاشير والإعدادات ثابتين، والباقي اختياري ---------- */
{const f=setView;setView=function(){let h=f();if(typeof ownerLocked==='function'&&ownerLocked())return h;const all=(window.__navAll||[]).filter((x,i)=>i>0&&x[0]!=='set');if(!all.length)return h;const off=S().navOff||{};
 const c=card('🧭 شريط التبويبات',`«${esc((window.__navAll[0]||[])[1]||'')}» و«الإعدادات» ثابتين دايماً، والباقي بتطفيه إذا ما بتحتاجه`,all.map(([k,t])=>opt(t,'',sw(!(off[k]||(k==='buy'&&S().buyTab===false)),'navtg',k))).join(''));
 const mk='<div class="card"><h3>الدعم الفني</h3>';return h.includes(mk)?h.replace(mk,c+mk):h+c}}
A.navtg=d=>guardPin(()=>{const o=S().navOff||(S().navOff={});if(d.k==='buy'&&S().buyTab===false){S().buyTab=true;o.buy=false}else o[d.k]=!o[d.k];save();render()});
/* نهاية p27.js */
