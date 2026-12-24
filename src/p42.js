/* ============ p42: الخنساء لمذابح الفروج: شراء الحي، دفعات الذبح والتصافي، التقطيع، كلفة الكيلو، موردين الحي، طريقة البيع من الإعدادات، الشركاء (دخول وخروج)، تقارير ============ */
if(POUL){
const PB=()=>DB.plb||(DB.plb=[]),PS=()=>DB.plsup||(DB.plsup=[]),PP=()=>DB.plpay||(DB.plpay=[]);
const SL=()=>S().plSell||(S().plSell={r:1,w:1,d:0,x:0,u:'kg'});
const cst=p=>p&&p.cost?conv(num(p.cost),p.ccur||p.cur,S().cur):0;
const cutP=()=>DB.products.filter(p=>p.pl&&!p.plx),wasteP=()=>DB.products.filter(p=>p.pl&&p.plx);
const stk=p=>num(p.stock),r2=v=>Math.round(v*100)/100,kg=v=>fmt(r2(v))+' كغ';
const t0=()=>{const d=new Date();d.setHours(0,0,0,0);return +d},m0=()=>{const d=new Date();d.setDate(1);d.setHours(0,0,0,0);return +d};
const bIn=(a,b)=>PB().filter(x=>!x.x&&x.t>=a&&(!b||x.t<b));
const supName=id=>(PS().find(s=>s.id===id)||{}).name||'—';
const supBal=id=>PB().filter(b=>!b.x&&b.sid===id).reduce((a,b)=>a+conv(num(b.debt),b.cur||S().cur,S().cur),0)-PP().filter(p=>p.sid===id).reduce((a,p)=>a+conv(num(p.amt),p.cur||S().cur,S().cur),0);
const bCur=b=>b.cur||S().cur,bCostO=b=>num(b.lkg)*num(b.lp)+num(b.extra),bCost=b=>conv(bCostO(b),bCur(b),S().cur,b.rate);
const CU2=[['USD','دولار $'],['SYP','سوري']],plCur=()=>DB.plcur||S().cur;
/* رصيد التاجر: كل عملة لحالها */
const supB=id=>{const a=window.__k46&&window.__k46.accOf('l:'+id);if(!a)return {t:supBal(id)>0?'إلو '+money(supBal(id)):'مسدّد',o:supBal(id)>0,m:supBal(id)>0?'إلك '+money(supBal(id)):'مسدّد'};const b=window.__k46.balOf(a),L=['USD','SYP'].filter(c=>b[c]);return {b,o:L.some(c=>b[c]<0),t:L.map(c=>(b[c]<0?'إلو ':'إلنا ')+money(Math.abs(b[c]),c)).join(' · ')||'مسدّد',m:L.map(c=>(b[c]<0?'إلك ':'عليك ')+money(Math.abs(b[c]),c)).join(' و ')||'مسدّد'}};
const yieldP=b=>num(b.lkg)?num(b.okg)*100/num(b.lkg):0;
const kbox=(t,v,c,s)=>`<div class="card" style="margin:0;padding:12px 14px"><small style="color:var(--mut)">${t}</small><div style="font-size:21px;font-weight:800;${c?'color:'+c:''}">${v}</div>${s?`<small style="color:var(--mut)">${s}</small>`:''}</div>`;
try{const st=document.createElement('style');st.textContent='html:not(.desk) .nav:has(>button:nth-child(8)) button span{font-size:9.5px;letter-spacing:-.3px;white-space:nowrap}';document.head.appendChild(st)}catch(e){}

/* ---------- خانة «قطعة من الذبيحة» بنموذج المنتج ---------- */
{const f=readProd;readProd=function(){const d=f();const e=$('#ppl');if(e){d.pl=e.value!=='0';d.plx=e.value==='x'}return d}}
{const f=P.prod;P.prod=p=>{let h=f(p);const d=ui.pd||{},pr=d.id&&prodById(d.id),v=d.pl!=null?(d.plx?'x':d.pl?'1':'0'):(pr&&pr.pl?(pr.plx?'x':'1'):'0');
 const add=`<label class="f">نوعو<select id="ppl"><option value="0" ${v==='0'?'selected':''}>صنف عادي</option><option value="1" ${v==='1'?'selected':''}>قطعة من الذبيحة (بتنتج من الذبح)</option><option value="x" ${v==='x'?'selected':''}>مخلفات (ريش، أحشاء…)</option></select></label>`;
 return h.includes('</datalist></label>')?h.replace('</datalist></label>','</datalist></label>'+add):h}}
{const f=A.saveprod;A.saveprod=(d,el,e)=>{const x=readProd(),n=DB.products.length;f(d,el,e);const p=x.id?prodById(x.id):(DB.products.length>n?DB.products[DB.products.length-1]:null);if(p&&x.pl!=null){p.pl=!!x.pl;p.plx=!!x.plx;flush()}}}

/* ---------- إعدادات: طريقة البيع ---------- */
const sellCard=()=>{const s=SL(),ch=(k,t,sub)=>`<button class="chip ${s[k]?'on':''}" data-a="plsell" data-v="${k}" style="display:inline-flex;flex-direction:column;align-items:flex-start;gap:2px;padding:8px 14px;height:auto;line-height:1.3;white-space:normal;text-align:right"><b style="display:block">${s[k]?'✓ ':''}${t}</b><small style="display:block;opacity:.75;font-size:11.5px">${sub}</small></button>`;
 return `<div class="card"><h3>🐔 طريقة البيع</h3><p class="note">اختار كيف بتبيع (فيك تختار أكتر من وحدة، وتغيّرها بأي وقت):</p><div class="chips" style="flex-wrap:wrap">${ch('w','جملة','مطاعم ومحلات، بسعر الجملة')}${ch('r','مفرق','للناس، بسعر المفرق')}${ch('d','توصيل','طلبات بسيارة للزبائن')}${ch('x','بيع المخلفات','ريش وأحشاء ورقاب')}</div>
 <p class="note mt">البيع بـ:</p>${seg('uset',s.u||'kg',[['kg','بالكيلو'],['pc','بالقطعة (فروج)'],['both','التنين']],'plu')}</div>`};
A.plsell=d=>{const s=SL();s[d.v]=s[d.v]?0:1;if(!s.r&&!s.w)s.r=1;S().whole=!!s.w;flush();render()};
{const f=CH.uset;if(f)CH.uset=(v,el)=>{if(el&&el.dataset.k==='plu'){SL().u=v;flush();render();return}return f(v,el)}}
{const f=A.uset;if(f)A.uset=(d,el,e)=>{if(d&&d.k==='plu'){SL().u=d.v;flush();render();return}return f(d,el,e)}}

/* ---------- الشاشة الرئيسية ---------- */
function vPl(){const td=bIn(t0()),mo=bIn(m0()),C=cutP(),s=SL();
 const lk=td.reduce((a,b)=>a+num(b.lkg),0),ok=td.reduce((a,b)=>a+num(b.okg),0),birds=td.reduce((a,b)=>a+num(b.birds),0);
 const mlk=mo.reduce((a,b)=>a+num(b.lkg),0),mok=mo.reduce((a,b)=>a+num(b.okg),0),mc=mo.reduce((a,b)=>a+bCost(b),0);
 const debt=PS().reduce((a,x)=>a+Math.max(0,supBal(x.id)),0);
 const hd=head('المذبح',`<button class="btn sm pri" data-a="plnew">${ic('plus')} دفعة ذبح</button>`);
 if(!PB().length&&!C.length)return hd+`<main class="main"><div class="card" style="text-align:center;padding:22px"><div style="font-size:40px">🐔</div><b style="font-size:18px">أهلاً بك بنظام المذبح</b><p class="note">ضيف قطع الذبيحة (فروج كامل، صدر، فخاد…) من «الأصناف»، وسجّل كل دفعة حي بتشتريها: وزنها وسعرها وشو طلع منها بعد الذبح. البرنامج بيحسبلك التصافي وكلفة الكيلو والربح لحالو.</p><div class="g2"><button class="btn pri" data-a="open" data-v="plcuts">الأصناف</button><button class="btn ghost" data-a="pldemo">تعبئة تجريبية</button></div></div>${sellCard()}<div style="height:70px"></div></main>`+navBar();
 return hd+`<main class="main">
 ${lowY()}${SL().d?`<button class="li" data-a="open" data-v="pldlvs" style="border:1px solid var(--line)"><span class="av">🚚</span><div class="gr"><b>طلبات التوصيل</b><small>${dlvs().length?dlvs().length+' طلب ناطر':'ما في طلبات ناطرة'}</small></div></button>`:''}
 <div class="g2">${kbox('ذبح اليوم',kg(ok),'var(--ok)',`من ${kg(lk)} حي${birds?' · '+fmt(birds)+' طير':''}`)}${kbox('التصافي اليوم',lk?fmt(r2(ok*100/lk))+'%':'—','',td.length?td.length+' دفعة':'')}</div>
 <div class="g2 mt">${kbox('كلفة الكيلو هالشهر',mok?money(mc/mok):'—','','منظّف، مع المصاريف')}${kbox('علينا لتجار الحي',money(debt),debt>0?'var(--bad)':'')}</div>
 <h2 class="sec">📦 بالبرّاد هلّق</h2><div class="card">${C.map(p=>`<div class="kv"><span>${esc(p.name)}</span><b>${kg(stk(p))}<small style="color:var(--mut);font-weight:500"> · كلفة ${money(cst(p))}</small></b></div>`).join('')||'<p class="note">ما في أصناف</p>'}</div>
 <div class="g2 mt"><button class="btn ghost" data-a="open" data-v="plsups">🚚 تجار الحي</button><button class="btn ghost" data-a="open" data-v="plrep">📊 تقرير الذبح والربح</button></div>
 <button class="btn ghost wide mt" data-a="open" data-v="partners">🤝 الشركاء والأرباح</button>
 <div class="g2 mt"><button class="btn ghost" data-a="open" data-v="plcuts">🍗 الأصناف والأسعار</button><button class="btn ghost" data-a="open" data-v="plset">⚙️ طريقة البيع</button></div>
 <h2 class="sec">آخر الدفعات</h2>${PB().slice().sort((a,b)=>b.t-a.t).slice(0,12).map(bLi).join('')||'<p class="note">ما في دفعات لسا</p>'}
 ${PB().some(b=>b.d)?`<button class="btn ghost bad wide mt" data-a="pldemox">مسح البيانات التجريبية</button>`:''}
 <div style="height:70px"></div></main>`+navBar()}
window.vPl=vPl;
const bLi=b=>`<button class="li" data-a="open" data-v="plb" data-id="${b.id}" style="${b.x?'opacity:.55':''}"><span class="av" style="background:#FFF4DE;color:#B7791F;font-size:13px">${b.no}</span><div class="gr"><b>${esc(supName(b.sid))} · ${kg(b.lkg)} حي</b><small>${dt(b.t)} · طلع ${kg(b.okg)} · تصافي ${fmt(r2(yieldP(b)))}%${num(b.dead)?' · نافق '+fmt(b.dead):''}${b.x?' · ملغاة':''}</small></div><b>${num(b.okg)?money(bCost(b)/num(b.okg)):''}</b></button>`;
P.plset=()=>head('طريقة البيع','',true)+`<main class="main">${sellCard()}<div class="card">${opt('طلب الوزن عند اختيار الصنف','عند الضغط على صنف يُباع بالكيلو، تُفتح خانة الوزن مباشرةً',sw(S().wask!==false,'wask',''))}</div><p class="note">«جملة» بتشغّل سعر الجملة بالكاشير (زر جملة/مفرق)، وبتحط سعر الجملة لكل صنف من «الأصناف والأسعار».</p></main>`;

/* ---------- الأصناف والأسعار ---------- */
P.plcuts=()=>{const s=SL(),C=cutP(),X=wasteP();return head('🍗 الأصناف والأسعار',`<button class="btn sm pri" data-a="newprod">${ic('plus')} صنف</button>`,true)+`<main class="main"><button class="btn ghost wide mb" data-a="plinvo">${ic('plus')} ضيف صنف موجود بالمخزون</button><p class="note">كل صنف بيطلع من الذبح. الكمية بتزيد لحالها مع كل دفعة، وبتنقص مع البيع. والكلفة بتنحسب من سعر الحي والمصاريف.</p>
 ${C.map(p=>`<div class="li"><div class="gr" data-a="editprod" data-id="${p.id}" style="cursor:pointer"><b>${esc(p.name)}</b><small>بالبرّاد ${kg(stk(p))} · الكلفة ${money(cst(p))}</small></div>
 ${s.r?`<label style="width:84px"><small>مفرق</small><input data-c="plpr" data-id="${p.id}" data-k="price" inputmode="decimal" value="${num(p.price)||''}" style="width:100%;text-align:center"></label>`:''}
 ${s.w?`<label style="width:84px"><small>جملة</small><input data-c="plpr" data-id="${p.id}" data-k="wprice" inputmode="decimal" value="${num(p.wprice)||''}" style="width:100%;text-align:center"></label>`:''}</div>`).join('')||'<p class="note">ضيف الأصناف ونوعها «قطعة من الذبيحة».</p>'}
 ${s.x&&X.length?`<h2 class="sec">المخلفات</h2>${X.map(p=>`<div class="kv"><span>${esc(p.name)}</span><b>${kg(stk(p))} · ${money(curPrice(p))}</b></div>`).join('')}`:''}<div style="height:40px"></div></main>`};
CH.plpr=(v,el)=>{const p=prodById(el.dataset.id);if(!p)return;const n=num(v);if(n>=0){p[el.dataset.k]=n;if(el.dataset.k==='price')p.cur=S().cur;flush();toast('انحفظ السعر')}};

/* من وين اندفع: كاش، شام كاش، أو من برّا الصندوق (الدين بينقص والصندوق ما بيتغيّر) */
const SRC=[['cash','كاش'],['sham','شام كاش'],['out','من برّا الصندوق']],srcT=v=>(SRC.find(s=>s[0]===v)||SRC[0])[1],bSrc=b=>b.pdr?b.src||'cash':'out',pSrc=x=>x.drawer?x.box||'cash':'out',SRCX=[['cash','كاش'],['sham','شام كاش'],['out','برّا الصندوق أو لسا']];window.__src={SRC,srcT,bSrc};
/* وحدة القياس بنموذج المنتج: كيلو (الأساس) أو قطعة */
{const f=readProd;readProd=function(){const d=f();const e=$('#puom');if(e)d.uom=e.value;return d}}
const uomOf=()=>{const d=ui.pd||{},pr=d.id&&prodById(d.id);return d.uom||(pr&&pr.uom)||'kg'};
{const f=P.prod;P.prod=p=>{const h=f(p),k=uomOf()!=='pc',u=k?'الكيلو':'القطعة';
 return h.replace('<div class="card"><div class="frow"><label class="f">سعر البيع<input',`<div class="card"><label class="f">وحدة القياس<select id="puom" data-c="puom"><option value="kg" ${k?'selected':''}>كيلوغرام (وزن)</option><option value="pc" ${k?'':'selected'}>قطعة (عدد)</option></select></label><div class="frow"><label class="f">سعر بيع ${u}<input`)
  .replace('سعر الجملة (اختياري، بنفس عملة السعر)',`سعر جملة ${u} (اختياري، بنفس عملة السعر)`).replace('سعر التكلفة (اختياري)',`تكلفة ${u} (اختياري)`).replace('الكمية المتوفرة<input',`الكمية المتوفرة (${k?'كغ':'قطعة'})<input`)}}
CH.puom=v=>{const d=readProd();ui.pd=Object.assign(ui.pd||{},d,{uom:v});render()};
{const f=A.saveprod;A.saveprod=(d,el,e)=>{const x=readProd(),n=DB.products.length;f(d,el,e);const p=x.id?prodById(x.id):(DB.products.length>n?DB.products[DB.products.length-1]:null);if(p&&x.uom){p.uom=x.uom;flush()}}}
/* الكاشير: اختيار صنف بالكيلو بيفتح خانة الوزن فوراً، ومعها حساب الوزن من المبلغ */
const askW=()=>S().wask!==false;
const wOpen=(cn,p,had)=>{if(!p||had||!askW()||uomT(p.id)!=='كغ')return;const i=carts[cn].findIndex(x=>x.pid===p.id);if(i>=0){ui.wnew=p.id;open('qty',{cn,i},true)}};
{const f=dAdd;dAdd=function(p){const had=p&&inCart('sale',p.id)>0;const r=f.apply(this,arguments);wOpen('sale',p,had);return r}}
{const f=A.padd;A.padd=(d,el,e)=>{const cn=fullPage().p.cn,p=prodById(d.id),had=p&&inCart(cn,p.id)>0;const r=f(d,el,e);wOpen(cn,p,had);return r}}
{const f=SH.qty;SH.qty=p=>{const it=carts[p.cn]&&carts[p.cn][p.i];if(!it||!it.pid)return f(p);const k=uomT(it.pid)==='كغ';let h=f(p).replace('<label class="f">الكمية<input',`<p class="note" style="margin:0 0 8px">${money(it.price)} ${perU(it.pid)}</p><label class="f">${k?'الوزن (كغ)':'العدد (قطعة)'}<input`);
 if(k)h=h.replace(/(<div class="chips">)/,`<label class="f">أو بالمبلغ (${S().cur==='USD'?'$':'ل.س'})<input id="qmon" data-i="qmon" inputmode="decimal" placeholder="اكتب المبلغ ويُحسب الوزن تلقائياً"></label>$1`).replace(/(data-a="qpick" data-v="([\d.]+)">)[^<]*</g,(m,a,v)=>a+fmt(+v)+' كغ<');return h}}
IN.qmon=v=>{const t=topE(),it=t&&t.p&&carts[t.p.cn]&&carts[t.p.cn][t.p.i],e=$('#qval');if(it&&e&&it.price>0)e.value=num(v)>0?String(r3(num(v)/it.price)):''};
/* أي صنف موجود بالمخزون بينضاف لأصناف الذبح بكبسة */
const invL=()=>{const s=norm(ui.pliq||''),L=DB.products.filter(p=>!p.pl&&(!s||norm(p.name||'').includes(s)));return L.slice(0,40).map(p=>`<button class="li" data-a="plinvp" data-id="${p.id}" style="margin:0 0 6px"><div class="gr"><b>${esc(p.name)}</b><small>المخزون ${p.track?uqT(p.id,stk(p)):'—'}</small></div>${ic('plus')}</button>`).join('')||`<p class="note">${s?'ما في صنف بهالاسم':'كل أصناف المخزون مضافة للذبح'}</p>`};
SH.plinv=()=>`<h3>ضيف صنف من المخزون</h3><p class="note">اختار الصنف يلي بيطلع من الذبح (متل فروج شواية). بيصير يطلع بكل دفعة ذبح، وكميتو بتزيد لحالها.</p><div class="srch">${ic('search')}<input data-i="pliq" value="${esc(ui.pliq||'')}" placeholder="اكتب اسم الصنف"></div><div id="plivl">${invL()}</div>`;
A.plinvo=()=>{ui.pliq='';open('plinv',{},true)};IN.pliq=v=>{ui.pliq=v;const e=$('#plivl');if(e)e.innerHTML=invL()};
A.plinvp=d=>{const p=prodById(d.id);if(!p)return;p.pl=true;p.plx=false;p.track=true;logA&&logA('صنف جديد للذبح: '+p.name);flush();back();setTimeout(render,40);toast(`انضاف «${p.name}» لأصناف الذبح ✅`)};
/* ---------- دفعة ذبح ---------- */
A.plnew=()=>{if(!cutP().length&&!DB.products.length)return toast('ضيف أصناف الذبيحة أول (الأصناف والأسعار)');ui.plf={sid:(PS()[0]||{}).id||'',out:{}};open('plf',{},true)};
SH.plf=()=>{const f=ui.plf||{out:{}},C=cutP(),X=SL().x?wasteP():[],lkg=num(f.lkg),cost=lkg*num(f.lp)+num(f.extra),ok=C.reduce((a,p)=>a+num(f.out[p.id]),0),wk=X.reduce((a,p)=>a+num(f.out[p.id]),0),y=lkg?ok*100/lkg:0;
 const inp=(k,ph,lab,mode)=>`<label class="f">${lab}<input data-c="plv" data-k="${k}" inputmode="${mode||'decimal'}" value="${f[k]||''}" placeholder="${ph}"></label>`;
 return `<h3>🐔 دفعة ذبح جديدة</h3>
 <b style="display:block;margin:6px 0">١. الحي يلي اشتريتو</b>
 <label class="f">تاجر الحي / المربي<select data-c="plv" data-k="sid"><option value="">— اختار —</option>${PS().map(s=>`<option value="${s.id}" ${s.id===f.sid?'selected':''}>${esc(s.name)}</option>`).join('')}<option value="+">+ تاجر جديد…</option></select></label>
 ${f.sid==='+'?`<div class="g2"><label class="f">اسم التاجر<input id="pl_sn"></label><label class="f">رقمو<input id="pl_sp" inputmode="tel"></label></div>`:''}
 <div class="g2">${inp('birds','1200','عدد الطيور','numeric')}${inp('lkg','2600','الوزن القائم (كغ)')}</div>
 <div style="margin:0 0 10px"><small style="color:var(--mut)">بأي عملة اشتريت الحي؟</small>${seg('plfcur',f.cur||plCur(),CU2)}</div><div class="g2">${inp('lp','','سعر كيلو الحي ('+((f.cur||plCur())==='USD'?'$':'ل.س')+')')}${inp('dead','0','النافق (عدد)','numeric')}</div>
 <div class="g2">${inp('extra','0','مصاريف الدفعة (عمال، غاز، نقل)')}${inp('paid','','المدفوع للتاجر هلّق')}</div>${num(f.extra)>0?`<div style="margin:0 0 10px"><small style="color:var(--mut)">مصاريف الدفعة من وين اندفعت؟</small>${seg('plfxs',f.xs||'',SRCX)}</div>`:''}${num(f.paid)>0?`<div style="margin:0 0 10px"><small style="color:var(--mut)">المدفوع للتاجر من وين؟</small>${seg('plfsrc',f.src||'',SRC)}</div>`:''}
 <b style="display:block;margin:10px 0 6px">٢. شو طلع بعد الذبح والتقطيع (كغ)</b>
 ${C.map(p=>`<div class="opt"><div class="gr"><b>${esc(p.name)}</b></div><input data-c="plo" data-id="${p.id}" inputmode="decimal" value="${f.out[p.id]||''}" placeholder="0" style="width:96px;text-align:center"></div>`).join('')}
 <button class="btn ghost sm" data-a="plinvo" style="margin:8px 0">${ic('plus')} ضيف صنف من المخزون</button>
 ${X.length?`<small style="color:var(--mut)">المخلفات</small>${X.map(p=>`<div class="opt"><div class="gr"><b>${esc(p.name)}</b></div><input data-c="plo" data-id="${p.id}" inputmode="decimal" value="${f.out[p.id]||''}" placeholder="0" style="width:96px;text-align:center"></div>`).join('')}`:''}
 ${lkg>0?`<div class="card" style="background:var(--soft)"><div class="kv"><span>كلفة الدفعة</span><b>${money(cost,f.cur||plCur())}</b></div><div class="kv"><span>المنظّف</span><b>${kg(ok)}</b></div><div class="kv"><span>التصافي</span><b style="color:${y&&y<65?'var(--bad)':'var(--ok)'}">${fmt(r2(y))}%</b></div><div class="kv"><span>الهدر</span><b>${kg(Math.max(0,lkg-ok-wk))}</b></div>${ok?`<div class="kv"><span>كلفة الكيلو المنظّف</span><b>${money(cost/ok,f.cur||plCur())}</b></div>`:''}${num(f.paid)<cost?`<div class="kv"><span>بيصير دين للتاجر</span><b style="color:var(--bad)">${money(Math.max(0,lkg*num(f.lp)-num(f.paid)),f.cur||plCur())}</b></div>`:''}</div>`:''}
 <button class="btn pri wide" data-a="plsave">${ic('check')} حفظ الدفعة</button>`};
CH.plv=(v,el)=>{const f=ui.plf=ui.plf||{out:{}};f[el.dataset.k]=v;render()};
A.plfsrc=d=>{ui.plf.src=d.v;render()};A.plfxs=d=>{ui.plf.xs=d.v;render()};A.plfcur=d=>{ui.plf.cur=d.v;render()};
CH.plo=(v,el)=>{const f=ui.plf=ui.plf||{out:{}};f.out[el.dataset.id]=v;render()};
A.plsave=()=>{const f=ui.plf||{out:{}};let sid=f.sid;if(num(f.paid)>0&&!f.src)return toast('اختار من وين اندفع: كاش، شام كاش، أو من برّا الصندوق',4500);if(num(f.extra)>0&&!f.xs)return toast('اختار مصاريف الدفعة من وين اندفعت',4500);const cu=f.cur||plCur();
 if(sid==='+'){const n=(val('pl_sn')||'').trim();if(!n)return toast('اكتب اسم التاجر');const s={id:uid(),name:n,phone:toLatin(val('pl_sp')||''),t:Date.now()};PS().push(s);sid=s.id}
 if(!sid)return toast('اختار تاجر الحي');const lkg=num(f.lkg),lp=num(f.lp);if(!(lkg>0))return toast('اكتب الوزن القائم');if(!(lp>0))return toast('اكتب سعر كيلو الحي');
 const C=cutP(),X=SL().x?wasteP():[],out=[];C.concat(X).forEach(p=>{const q=num(f.out[p.id]);if(q>0)out.push({pid:p.id,name:p.name,q,x:!!p.plx})});
 const ok=out.filter(o=>!o.x).reduce((a,o)=>a+o.q,0);if(!(ok>0))return toast('اكتب شو طلع من الذبح');if(ok>lkg)return toast('المنظّف أكتر من الحي! راجع الأوزان');
 const extra=num(f.extra),cost=lkg*lp+extra,paid=Math.min(num(f.paid),lkg*lp);
 /* توزيع الكلفة على القطع حسب قيمتها البيعية، مشان الصدر ياخد كلفة أعلى من الرقاب */
 const val0=o=>{const p=prodById(o.pid);return o.q*Math.max(0.01,num(p.price)?conv(num(p.price),p.cur,S().cur):1)};const wsum=out.filter(o=>!o.x).reduce((a,o)=>a+val0(o),0);
 out.forEach(o=>{const p=prodById(o.pid);o.c=o.x?0:r2(cost*val0(o)/wsum/o.q);const old=Math.max(0,stk(p)),oc=p&&p.cost?conv(num(p.cost),p.ccur||p.cur||S().cur,cu):0;if(!o.x){p.cost=r2((old*oc+o.q*o.c)/(old+o.q||1));p.ccur=cu}p.stock=r2(stk(p)+o.q);p.track=true});
 DB.plcur=cu;DB.plseq=(DB.plseq||0)+1;const b={id:uid(),no:DB.plseq,t:Date.now(),sid,birds:Math.round(num(f.birds)),lkg,lp,dead:Math.round(num(f.dead)),extra,paid,debt:r2(lkg*lp-paid),out,okg:r2(ok),cur:cu,rate:S().rate,xs:extra>0?f.xs:'',pdr:paid>0&&f.src!=='out'?1:0,src:f.src||'cash',by:curUserName()};
 PB().push(b);logA&&logA(`دفعة ذبح ${b.no}: ${kg(lkg)} حي ← ${kg(ok)}`);flush();ui.plf=null;back();setTimeout(()=>{render();toast(`انحفظت الدفعة ${b.no} ✅ التصافي ${fmt(r2(yieldP(b)))}%`)},40)};
P.plb=p=>{const b=PB().find(x=>x.id===p.id);if(!b)return head('دفعة','',true)+'<main class="main"></main>';const s=PS().find(x=>x.id===b.sid)||{};
 return head('دفعة ذبح '+b.no,'',true)+`<main class="main"><div class="card"><b style="font-size:18px">${esc(s.name||'—')}</b>${b.x?' <span class="badge" style="background:var(--lowbg);color:var(--bad)">ملغاة</span>':''}
 <div class="kv"><span>التاريخ</span><b>${dt(b.t)}</b></div><div class="kv"><span>عدد الطيور</span><b>${fmt(b.birds||0)}${b.dead?' (نافق '+fmt(b.dead)+')':''}</b></div><div class="kv"><span>الوزن القائم</span><b>${kg(b.lkg)}</b></div>${b.birds?`<div class="kv"><span>متوسط وزن الطير</span><b>${kg(b.lkg/b.birds)}</b></div>`:''}<div class="kv"><span>سعر كيلو الحي</span><b>${money(b.lp,bCur(b))}</b></div><div class="kv"><span>مصاريف الدفعة</span><b>${money(b.extra,bCur(b))}</b></div>
 <div class="kv"><span>كلفة الدفعة</span><b>${money(bCostO(b),bCur(b))}</b></div><div class="kv"><span>المنظّف</span><b>${kg(b.okg)}</b></div><div class="kv"><span>التصافي</span><b>${fmt(r2(yieldP(b)))}%</b></div><div class="kv"><span>كلفة الكيلو المنظّف</span><b>${money(bCostO(b)/b.okg,bCur(b))}</b></div><div class="kv"><span>المدفوع للتاجر</span><b>${money(b.paid,bCur(b))}</b></div>${num(b.extra)>0&&!b.x?`<div style="padding:8px 0"><small style="color:var(--mut)">مصاريف الدفعة من وين؟</small>${seg('plbxs',b.xs||'out',SRCX,b.id)}</div>`:''}${b.paid>0&&!b.x?`<div style="padding:8px 0"><small style="color:var(--mut)">المدفوع للتاجر من وين؟</small>${seg('plbsrc',bSrc(b),SRC,b.id)}</div>`:''}${b.debt>0?`<div class="kv"><span>دين عليها</span><b style="color:var(--bad)">${money(b.debt,bCur(b))}</b></div>`:''}</div>
 <h2 class="sec">شو طلع منها</h2><div class="card">${b.out.map(o=>`<div class="kv"><span>${esc(o.name)}</span><b>${kg(o.q)}${o.x?'':' · كلفة '+money(o.c,bCur(b))}</b></div>`).join('')}</div>
 ${b.x?'':`<button class="btn ghost bad wide mt" data-a="plbx" data-id="${b.id}">إلغاء الدفعة (بتنقص الكميات وبيرجع الدين)</button>`}<div style="height:40px"></div></main>`};
A.plbsrc=d=>guardPin(()=>{const b=PB().find(x=>x.id===d.k);if(!b)return;b.pdr=d.v==='out'?0:1;b.src=d.v;logA&&logA(`دفعة ذبح ${b.no}: المدفوع ${srcT(d.v)}`);flush();render();toast('تعدّل ✅')});
A.plbxs=d=>guardPin(()=>{const b=PB().find(x=>x.id===d.k);if(!b)return;b.xs=d.v;logA&&logA(`دفعة ذبح ${b.no}: المصاريف ${srcT(d.v)}`);flush();render();toast('تعدّل ✅')});
A.plbx=d=>guardPin(()=>{const b=PB().find(x=>x.id===d.id);if(!b||b.x)return;ask('إلغاء دفعة الذبح '+b.no+'؟ الكميات يلي طلعت منها بتنقص من البرّاد.','إلغاء الدفعة',()=>{b.out.forEach(o=>{const p=prodById(o.pid);if(p)p.stock=r2(stk(p)-o.q)});b.x=Date.now();b.xby=curUserName();logA&&logA('إلغاء دفعة ذبح '+b.no);flush();render();toast('انلغت الدفعة')},true)});

/* ---------- تجار الحي ---------- */
P.plsups=()=>head('🚚 تجار الحي والمربين',`<button class="btn sm pri" data-a="opensheet" data-v="plsf">${ic('plus')} تاجر</button>`,true)+`<main class="main">${PS().map(s=>{const bl=supB(s.id),n=PB().filter(b=>!b.x&&b.sid===s.id);return `<button class="li" data-a="open" data-v="plsup" data-id="${s.id}"><span class="av">${esc(s.name[0]||'?')}</span><div class="gr"><b>${esc(s.name)}</b><small>${n.length} دفعة · ${kg(n.reduce((a,b)=>a+num(b.lkg),0))} حي</small></div><span class="badge" style="background:${bl.o?'var(--lowbg)':'var(--okbg)'};color:${bl.o?'var(--bad)':'var(--ok)'}">${bl.t}</span></button>`}).join('')||'<p class="note">ما في تجار لسا</p>'}<div style="height:40px"></div></main>`;
SH.plsf=()=>`<h3>تاجر حي جديد</h3><label class="f">الاسم<input id="pls_n" data-focus></label><label class="f">الرقم<input id="pls_p" inputmode="tel"></label><button class="btn pri wide" data-a="plssave">${ic('check')} حفظ</button>`;
A.plssave=()=>{const n=val('pls_n').trim();if(!n)return toast('اكتب الاسم');PS().push({id:uid(),name:n,phone:toLatin(val('pls_p')),t:Date.now()});flush();back()};
P.plsup=p=>{const s=PS().find(x=>x.id===p.id);if(!s)return head('تاجر','',true)+'<main class="main"></main>';if(ui.plsid!==s.id)ui.plp=null;ui.plsid=s.id;const bl=supB(s.id),pc=(ui.plp||{}).c||(bl.b&&bl.b.USD<0?'USD':bl.b&&bl.b.SYP<0?'SYP':plCur()),oth=pc==='USD'?'SYP':'USD';ui.plpc=pc;
 const rows=PB().filter(b=>!b.x&&b.sid===s.id).map(b=>({t:b.t,txt:`دفعة ${b.no}: ${kg(b.lkg)} × ${money(b.lp,bCur(b))}`,a:b.debt,c:b.cur})).concat(PP().filter(x=>x.sid===s.id).map(x=>({t:x.t,txt:(x.op?'رصيد سابق':x.xt?'تحويل':x.vid?(x.amt>0?'سند سحب':'سند إيداع'):'دفعة')+(x.note&&!x.op?' · '+x.note:''),a:-num(x.amt),c:x.cur,p:x.op||x.xt||x.vid?null:x}))).sort((a,b)=>b.t-a.t);
 return head(s.name,'',true)+`<main class="main"><div class="g2">${kbox('الرصيد',bl.t,bl.o?'var(--bad)':'var(--ok)')}${kbox('الدفعات',PB().filter(b=>!b.x&&b.sid===s.id).length)}</div>
 <div class="card mt"><div class="g2" style="grid-template-columns:2fr 1fr;align-items:end"><label class="f" style="margin:0">دفعتلو مبلغ<input id="plp_a" data-i="plpa" inputmode="decimal" value="${esc((ui.plp||{}).a||'')}" placeholder="0"></label><button class="btn pri" data-a="plpay">${ic('check')} سجّل</button></div><div class="mt">${seg('plpcur',pc,CU2)}</div>${bl.b&&bl.b[oth]<0&&!(bl.b[pc]<0)?`<p class="note" style="margin:6px 0 0">⚠️ دينو بال${oth==='USD'?'دولار':'سوري'}. إذا دفعتلو بعملة تانية، بعدها اعمل «صرف لنفس الحساب» من عمليات الحسابات.</p>`:''}<div class="mt"><small style="color:var(--mut)">من وين اندفع؟</small>${seg('plpsrc',(ui.plp||{}).s||'',SRC)}</div><p class="note" style="margin:6px 0 0">«من برّا الصندوق»: دينو بينقص، وصندوق المذبح ما بيتغيّر.</p></div>
 ${rows.map(r=>`<div class="kv"><span>${dt(r.t)} · ${esc(r.txt)}${r.p?` <select data-c="plpch" data-id="${r.p.id}" aria-label="من وين اندفع" style="width:auto;display:inline-block;padding:3px 8px;font-size:12px;height:auto;min-height:0">${SRC.map(([k,t])=>`<option value="${k}" ${pSrc(r.p)===k?'selected':''}>${t}</option>`).join('')}</select>`:''}</span><b style="color:${r.a<0?'var(--ok)':'inherit'}">${r.a<0?'−':''}${money(Math.abs(r.a),r.c||S().cur)}</b></div>`).join('')||'<p class="note">ما في حركات</p>'}
 ${s.phone?`<button class="btn wa wide mt" data-a="plsupwa">${ic('wa')} كشف حساب عالواتساب</button>`:''}<div style="height:40px"></div></main>`};
IN.plpa=v=>{(ui.plp=ui.plp||{}).a=v};A.plpcur=d=>{(ui.plp=ui.plp||{}).c=d.v;render()};A.plpsrc=d=>{(ui.plp=ui.plp||{}).s=d.v;render()};
CH.plpch=(v,el)=>{const id=el.dataset.id;render();guardPin(()=>{const x=PP().find(y=>y.id===id);if(!x)return;x.drawer=v!=='out';x.box=v;logA&&logA(`دفعة تاجر حي ${money(x.amt,x.cur)}: ${srcT(v)}`);flush();render();toast('تعدّل ✅')})};
A.plpay=()=>{const a=num(val('plp_a'));if(!(a>0))return toast('اكتب المبلغ');const src=(ui.plp||{}).s;if(!src)return toast('اختار من وين اندفع: كاش، شام كاش، أو من برّا الصندوق',4500);ui.plp=null;PP().push({id:uid(),sid:ui.plsid,t:Date.now(),amt:a,cur:ui.plpc||S().cur,drawer:src!=='out',box:src,by:curUserName()});logA&&logA(`دفعة لتاجر حي: ${money(a,ui.plpc||S().cur)} (${srcT(src)})`);flush();render();toast('انسجّلت الدفعة')};
A.plsupwa=()=>{const s=PS().find(x=>x.id===ui.plsid);if(!s)return;const bl=supB(s.id);openWA(s.phone,`مرحبا ${s.name}\nكشف حساب من ${S().store||''}\n\n`+PB().filter(b=>!b.x&&b.sid===s.id).slice(-10).map(b=>`• ${dt(b.t)}: ${kg(b.lkg)} × ${money(b.lp,bCur(b))} = ${money(b.lkg*b.lp,bCur(b))}`).join('\n')+`\n\nالرصيد: ${bl.m}`)};

/* ---------- تقرير الذبح والربح ---------- */
P.plrep=()=>{const k=ui.plrk||'m',a=k==='d'?t0():k==='w'?t0()-6*864e5:m0(),L=bIn(a);
 const lk=L.reduce((s,b)=>s+num(b.lkg),0),ok=L.reduce((s,b)=>s+num(b.okg),0),cost=L.reduce((s,b)=>s+bCost(b),0),birds=L.reduce((s,b)=>s+num(b.birds),0),dead=L.reduce((s,b)=>s+num(b.dead),0);
 const ids=new Set(DB.products.filter(p=>p.pl).map(p=>p.id)),SA=DB.sales.filter(s=>!s.refunded&&s.t>=a);let rev=0,cg=0,sk=0;const byP={};
 SA.forEach(s=>(s.items||[]).forEach(it=>{if(!ids.has(it.pid))return;const q=num(it.qty||it.q),pr=num(it.price)*q,c=num(it.cost)*q;rev+=pr;cg+=c;sk+=q;byP[it.pid]=(byP[it.pid]||0)+q}));
 const exps=(DB.expenses||[]).filter(e=>e.t>=a).reduce((s,e)=>s+conv(num(e.amt),e.cur||S().cur,S().cur),0);
 ui.plrepTxt=`🐔 تقرير المذبح (${k==='d'?'اليوم':k==='w'?'آخر 7 أيام':'هالشهر'})\n${S().store||''}\n\nالحي: ${kg(lk)}${birds?' ('+fmt(birds)+' طير)':''}\nالمنظّف: ${kg(ok)}\nالتصافي: ${lk?fmt(r2(ok*100/lk))+'%':'—'}\nكلفة الكيلو: ${ok?money(roundM(cost/ok)):'—'}\n\nالمبيع: ${kg(sk)} بـ ${money(rev)}\nربح المبيع: ${money(rev-cg)}\nالمصاريف العامة: ${money(exps)}\nالصافي: ${money(rev-cg-exps)}`;
 return head('📊 تقرير الذبح والربح','',true)+`<main class="main"><div class="chips">${[['d','اليوم'],['w','آخر 7 أيام'],['m','هالشهر']].map(([x,t])=>`<button class="chip ${k===x?'on':''}" data-a="plrk" data-v="${x}">${t}</button>`).join('')}</div>
 <h2 class="sec">الذبح</h2><div class="g2">${kbox('الحي',kg(lk),'',birds?fmt(birds)+' طير'+(dead?' · نافق '+fmt(dead):''):'')}${kbox('المنظّف',kg(ok),'var(--ok)')}</div><div class="g2 mt">${kbox('التصافي',lk?fmt(r2(ok*100/lk))+'%':'—')}${kbox('كلفة الكيلو',ok?money(roundM(cost/ok)):'—')}</div>
 <h2 class="sec">البيع والربح</h2><div class="g2">${kbox('المبيع',kg(sk),'',money(rev))}${kbox('ربح المبيع',money(rev-cg),rev-cg>=0?'var(--ok)':'var(--bad)')}</div><div class="g2 mt">${kbox('المصاريف العامة',money(exps))}${kbox('الصافي',money(rev-cg-exps),rev-cg-exps>=0?'var(--ok)':'var(--bad)')}</div>
 ${Object.keys(byP).length?`<h2 class="sec">المبيع حسب الصنف</h2><div class="card">${Object.entries(byP).sort((x,y)=>y[1]-x[1]).map(([id,q])=>`<div class="kv"><span>${esc((prodById(id)||{}).name||'—')}</span><b>${kg(q)}</b></div>`).join('')}</div>`:''}
 <button class="btn ghost wide mt" data-a="open" data-v="partners">🤝 توزيع الأرباح عالشركاء</button>
 <button class="btn wa wide mt" data-a="plrepwa">${ic('wa')} إرسال التقرير</button><div style="height:40px"></div></main>`};
A.wask=()=>{S().wask=S().wask===false;save();render()};
A.plrk=d=>{ui.plrk=d.v;render()};A.plrepwa=()=>openWA(S().ownerPhone||S().phone||'',ui.plrepTxt||'');

/* ---------- الشركاء: تعديل النسبة، خروج شريك، والشريك الجديد بيدخل من «إضافة شريك» ---------- */
{const f=P.partner;P.partner=p=>{let h=f(p);const x=DB.partners.find(y=>y.id===p.id);if(!x)return h;
 const add=`${x.left?`<div class="warn">${ic('bell')}<span>طلع من الشراكة بتاريخ ${dt(x.left)}، وحساباتو القديمة محفوظة.</span></div>`:`<div class="g2 mt"><button class="btn ghost" data-a="plpsh" data-id="${x.id}">✏️ تعديل النسبة</button><button class="btn ghost bad" data-a="plpleave" data-id="${x.id}">🚪 خروج من الشراكة</button></div>`}`;
 return h.replace('<button class="btn ghost wide bad mt" data-a="delpartner"',add+'<button class="btn ghost wide bad mt" data-a="delpartner"')}}
{const f=P.partners;P.partners=()=>{let h=f();DB.partners.filter(p=>p.left).forEach(p=>{h=h.replace(`data-id="${p.id}"><span class="av">`,`data-id="${p.id}" style="opacity:.55"><span class="av">`)});return h.replace('<div class="card mt"><h3>توزيع الأرباح</h3>','<p class="note">الشريك يلي بيطلع بتضل حساباتو محفوظة، ونسبتو بتصير صفر. والشريك الجديد بتضيفو من «إضافة شريك».</p><div class="card mt"><h3>توزيع الأرباح</h3>')}}
A.plpsh=d=>{ui.plpid=d.id;open('plpshf',{},true)};
SH.plpshf=()=>{const x=DB.partners.find(y=>y.id===ui.plpid)||{};return `<h3>نسبة ${esc(x.name||'')}</h3><label class="f">النسبة %<input id="plp_s" inputmode="decimal" value="${num(x.share)}" data-focus></label><p class="note">انتبه: مجموع نسب الشركاء لازم يكون 100%.</p><button class="btn pri wide" data-a="plpshs">${ic('check')} حفظ</button>`};
A.plpshs=()=>guardPin(()=>{const x=DB.partners.find(y=>y.id===ui.plpid);if(!x)return;const s=num(val('plp_s'));if(s<0||s>100)return toast('النسبة غلط');logA&&logA(`تعديل نسبة الشريك ${x.name}: ${num(x.share)}% ← ${s}%`);x.share=s;flush();back();setTimeout(render,40)});
A.plpleave=d=>guardPin(()=>{const x=DB.partners.find(y=>y.id===d.id);if(!x)return;ask(`خروج ${x.name} من الشراكة؟ نسبتو بتصير صفر وحساباتو بتضل محفوظة. وزّع نسبتو عالباقيين بعدين.`,'خروج',()=>{x.left=Date.now();x.oldShare=num(x.share);x.share=0;logA&&logA('خروج شريك: '+x.name);flush();render();toast('طلع من الشراكة')},true)});


/* ---------- تنبيه التصافي ---------- */
const lowY=()=>{const L=PB().filter(b=>!b.x).sort((a,b)=>b.t-a.t);if(L.length<2)return '';const last=L[0],prev=L.slice(1,11),avg=prev.reduce((a,b)=>a+yieldP(b),0)/prev.length,y=yieldP(last);
 return y<avg-3?`<div class="warn" data-a="open" data-v="plb" data-id="${last.id}" style="cursor:pointer">${ic('bell')}<span style="flex:1">تصافي آخر دفعة ${fmt(r2(y))}%، أقل من المعدّل (${fmt(r2(avg))}%). راجع الوزن أو التاجر.</span></div>`:''};

/* ---------- التوصيل ---------- */
const dlvs=()=>DB.sales.filter(s=>s.dlv&&!s.dlv.done&&!s.refunded);
{const f=P.sale;P.sale=p=>{let h=f(p);if(!SL().d)return h;const s=DB.sales.find(x=>x.id===p.id);if(!s||s.refunded)return h;
 const btn=s.dlv?(s.dlv.done?`<div class="note">🚚 انوصل ${dt(s.dlv.done)}</div>`:`<button class="btn pri wide mt" data-a="pldlvdone" data-id="${s.id}">✅ انوصل الطلب</button>`):`<button class="btn ghost wide mt" data-a="pldlv" data-id="${s.id}">🚚 حطّها للتوصيل</button>`;
 const i=h.lastIndexOf('</main>');return i>0?h.slice(0,i)+btn+h.slice(i):h+btn}}
A.pldlv=d=>{const s=DB.sales.find(x=>x.id===d.id);if(!s)return;s.dlv={t:Date.now(),by:curUserName()};flush();render();toast('انضافت لطلبات التوصيل 🚚')};
A.pldlvdone=d=>{const s=DB.sales.find(x=>x.id===d.id);if(!s||!s.dlv)return;s.dlv.done=Date.now();flush();render();toast('انوصل ✅')};
P.pldlvs=()=>{const L=dlvs().sort((a,b)=>a.t-b.t);return head('🚚 طلبات التوصيل','',true)+`<main class="main"><p class="note">من أي فاتورة، اكبس «حطّها للتوصيل»، وبتطلع هون لحتى توصل.</p>
 ${L.map(s=>{const k=s.cid&&custById(s.cid);return `<div class="card"><div class="kv"><b>فاتورة ${s.no}${k?' · '+esc(k.name):''}</b><b>${money(s.total,s.cur)}</b></div><small style="color:var(--mut)">${dt(s.t)}${s.remaining>0?' · عليه '+money(s.remaining,s.cur):''}</small>
 <div class="g2 mt"><button class="btn ghost" data-a="open" data-v="sale" data-id="${s.id}">الفاتورة</button><button class="btn pri" data-a="pldlvdone" data-id="${s.id}">✅ انوصل</button></div></div>`}).join('')||'<p class="note">ما في طلبات ناطرة 👌</p>'}<div style="height:40px"></div></main>`};

/* ---------- تعبئة تجريبية ---------- */
A.pldemo=()=>ask('تعبئة بيانات تجريبية لمذبح فروج؟ (أصناف، تجار حي، دفعات ذبح، شركاء، عمال) بتنمسح بكبسة','عبّي',()=>{const now=Date.now(),D=864e5,s=SL();const U=v=>r2(conv(v,'USD',S().cur));s.r=1;s.w=1;s.x=1;s.d=1;S().whole=true;
 const mk=(name,price,wp,x)=>{const p={id:uid(),name,barcode:'',price,wprice:wp,cur:'USD',link:true,cost:0,ccur:'USD',track:true,stock:0,cat:x?'مخلفات':'فروج',sold:0,t:now-30*D,d:1,pl:true,plx:!!x};DB.products.push(p);if(!DB.cats.includes(p.cat))DB.cats.push(p.cat);return p};
 const whole=mk('فروج كامل منظّف (كغ)',3.2,2.9),br=mk('صدر (كغ)',4.6,4.2),th=mk('فخاد (كغ)',3.4,3.1),wi=mk('جوانح (كغ)',2.8,2.5),sh=mk('شيش طاووق (كغ)',5.2,4.8),lv=mk('كبدة وقوانص (كغ)',2.2,1.9),bk=mk('رقاب وظهور (كغ)',0.9,0.7),fe=mk('ريش ومخلفات (كغ)',0.1,0.1,1);
 const sp=[{id:uid(),name:'مدجنة أبو عمر',phone:'0944111222',t:now,d:1},{id:uid(),name:'الحاج سليم للدواجن',phone:'0955333444',t:now,d:1}];sp.forEach(x=>PS().push(x));
 const mkB=(si,birds,lkg,lp,dead,extra,paid,ago,o)=>{lp=U(lp);extra=U(extra);paid=Math.min(U(paid),lkg*lp);const out=o.map(([p,q])=>({pid:p.id,name:p.name,q,x:!!p.plx}));const ok=out.filter(x=>!x.x).reduce((a,x)=>a+x.q,0),cost=lkg*lp+extra,w=out.filter(x=>!x.x).reduce((a,x)=>a+x.q*U(prodById(x.pid).price),0);
  out.forEach(x=>{const p=prodById(x.pid);x.c=x.x?0:r2(cost*x.q*U(p.price)/w/x.q);if(!x.x){p.cost=r2((stk(p)*cst(p)+x.q*x.c)/(stk(p)+x.q||1));p.ccur=S().cur}p.stock=r2(stk(p)+x.q)});
  DB.plseq=(DB.plseq||0)+1;PB().push({id:uid(),d:1,no:DB.plseq,t:now-ago,sid:sp[si].id,birds,lkg,lp,dead,extra,paid,debt:r2(lkg*lp-paid),out,okg:r2(ok),cur:S().cur,by:'المدير'})};
 mkB(0,1200,2640,1.85,6,95,3000,3*D,[[whole,980],[br,260],[th,280],[wi,110],[sh,90],[lv,120],[bk,140],[fe,260]]);
 mkB(1,900,1990,1.9,3,80,3781,2*D,[[whole,720],[br,210],[th,215],[wi,85],[sh,70],[lv,95],[bk,105],[fe,195]]);
 mkB(0,1100,2450,1.88,4,90,2500,4*3600e3,[[whole,900],[br,245],[th,260],[wi,100],[sh,85],[lv,110],[bk,130],[fe,240]]);
 PP().push({id:uid(),sid:sp[0].id,t:now-D,amt:U(1500),cur:S().cur,d:1});
 accInit();if(!DB.partners.some(p=>p.d)){[['أبو محمد',50,12000],['أبو أحمد',30,7000],['أبو خالد',20,5000]].forEach(([n,sh,c])=>{const p={id:uid(),name:n,share:sh,d:1};DB.partners.push(p);DB.pledger.push({id:uid(),pid:p.id,kind:'cap',amt:c,cur:'USD',box:'cash',note:'رأس مال',t:now-30*D,d:1})})}
 if(!Array.isArray(DB.workers))DB.workers=[];if(!DB.workers.some(w=>w.d))[['عامل الذبح: محمود',15,'day'],['عامل التقطيع: سامر',13,'day'],['سائق التوصيل: علي',250,'month']].forEach(([n,sal,per])=>DB.workers.push({id:uid(),t:now-20*D,name:n,phone:'',salary:sal,cur:'USD',per,d:1}));
 flush();render();toast('جاهز ✅ مذبح تجريبي')});
A.pldemox=()=>ask('مسح البيانات التجريبية للمذبح؟','مسح',()=>{const ids=new Set(DB.products.filter(p=>p.d&&p.pl).map(p=>p.id));DB.products=DB.products.filter(p=>!ids.has(p.id));DB.plb=PB().filter(b=>!b.d);DB.plsup=PS().filter(s=>!s.d);DB.plpay=PP().filter(p=>!p.d);const pids=new Set(DB.partners.filter(p=>p.d).map(p=>p.id));DB.partners=DB.partners.filter(p=>!p.d);DB.pledger=DB.pledger.filter(l=>!pids.has(l.pid));DB.workers=(DB.workers||[]).filter(w=>!w.d);flush();render();toast('انمسح التجريبي')},true);
window.__k42={PB,PS,PP,cutP,supBal,SL};
}
/* نهاية p42 */
