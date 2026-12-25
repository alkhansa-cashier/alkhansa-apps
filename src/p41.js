/* ============ p41: الخنساء للمعامل: مواد أولية، وصفة كل منتج، خطوط إنتاج، أوامر إنتاج بالوردية والتالف ولحساب شركات، كلفة الوحدة، كم فينا ننتج، تقارير ============ */
if(FACT){
const FO=()=>DB.forders||(DB.forders=[]),FL=()=>DB.flines||(DB.flines=[]);
const SHIFTS={m:'صباحي',e:'مسائي',n:'ليلي'};
const isRaw=p=>!!(p&&p.raw);
const bom=p=>(p&&Array.isArray(p.bom)?p.bom:[]).filter(x=>prodById(x.pid));
const RAWS=()=>DB.products.filter(isRaw),FINS=()=>DB.products.filter(p=>!isRaw(p)&&bom(p).length);
const stk=p=>num(p.stock);
const cst=p=>p&&p.cost?conv(num(p.cost),p.ccur||p.cur,S().cur):0;/* كلفة دقيقة بلا تدوير، لأن المواد قطعها رخيصة كتير */
const unitMatCost=p=>bom(p).reduce((a,x)=>a+cst(prodById(x.pid))*num(x.q),0);
const canMake=p=>{const L=bom(p);if(!L.length)return 0;return Math.max(0,Math.floor(Math.min(...L.map(x=>{const m=prodById(x.pid);return num(x.q)>0?(m.track===false?1e9:stk(m))/num(x.q):1e9}))))};
/* عملة التصنيع: إذا المواد مسعّرة بالدولار، كل الكلف بتطلع وبتنحفظ بالدولار، وجنبها المقابل */
const fc=()=>{const R=RAWS().filter(m=>num(m.cost)>0);return R.length&&R.every(m=>(m.ccur||m.cur)==='USD')?'USD':S().cur};
const rc=(v,c)=>c==='USD'?Math.round(v*100)/100:Math.round(v);
const mt=(v,from)=>{const c=fc(),x=conv(v,from||S().cur,c);return money(c==='USD'&&x&&Math.abs(x)<.1?Math.round(x*10000)/10000:rc(x,c),c)};
const mm=(v,from)=>{const o=fc()==='USD'?'SYP':'USD',x=conv(v,from||S().cur,o);return mt(v,from)+(rc(x,o)?` <small style="opacity:.7;font-weight:600">≈ ${money(rc(x,o),o)}</small>`:'')};
const lineName=id=>(FL().find(l=>l.id===id)||{}).name||'—';
const t0=()=>{const d=new Date();d.setHours(0,0,0,0);return +d},m0=()=>{const d=new Date();d.setDate(1);d.setHours(0,0,0,0);return +d};
const ordsIn=(a,b)=>FO().filter(o=>!o.x&&o.t>=a&&(!b||o.t<b));
const sumBy=(L,k)=>{const m={};L.forEach(o=>{const key=k(o);m[key]=(m[key]||0)+num(o.qty)});return m};
try{const st=document.createElement('style');st.textContent='html:not(.desk) .nav:has(>button:nth-child(8)) button span{font-size:9.5px;letter-spacing:-.3px;white-space:nowrap}';document.head.appendChild(st)}catch(e){}

/* ---------- خانة «مادة أولية» بنموذج المنتج ---------- */
{const f=readProd;readProd=function(){const d=f();const e=$('#praw');if(e)d.raw=e.value==='1';return d}}
{const f=P.prod;P.prod=p=>{let h=f(p);const d=ui.pd||{},pr=d.id&&prodById(d.id),raw=d.raw!=null?d.raw:!!(pr&&pr.raw);
 const add=`<label class="f">نوعو<select id="praw"><option value="0" ${raw?'':'selected'}>منتج جاهز للبيع</option><option value="1" ${raw?'selected':''}>مادة أولية (بتدخل بالتصنيع)</option></select></label>`;
 return h.includes('</datalist></label>')?h.replace('</datalist></label>','</datalist></label>'+add):h}}
{const f=A.saveprod;A.saveprod=(d,el,e)=>{const x=readProd(),n=DB.products.length;f(d,el,e);const p=x.id?prodById(x.id):(DB.products.length>n?DB.products[DB.products.length-1]:null);if(p&&x.raw!=null){p.raw=!!x.raw;flush()}}}
{const f=A.editprod;A.editprod=(d,el,e)=>{f(d,el,e);const p=prodById(d.id);if(p&&ui.pd&&ui.pd.id===p.id){ui.pd.raw=!!p.raw;render()}}}

/* ---------- شاشة التصنيع ---------- */
function vFact(){const td=ordsIn(t0()),mo=ordsIn(m0()),F=FINS(),R=RAWS(),low=R.filter(m=>m.track!==false&&stk(m)<=num(m.min||0)+0&&F.some(p=>bom(p).some(x=>x.pid===m.id)));
 const byP=sumBy(td,o=>o.pid),wasteT=td.reduce((a,o)=>a+num(o.waste),0),outT=td.reduce((a,o)=>a+num(o.qty),0);
 if(!F.length&&!R.length)return head('التصنيع',`<button class="btn sm pri" data-a="fonew">${ic('plus')} أمر إنتاج</button>`)+`<main class="main"><div class="card" style="text-align:center;padding:22px"><div style="font-size:40px">🏭</div><b style="font-size:18px">أهلاً بك بنظام المعامل</b><p class="note">ثلاث خطوات: ضيف المواد الأولية (من المخزون، نوعها «مادة أولية»)، واعمل وصفة لكل منتج جاهز (شو بيصرف)، وبعدين سجّل أوامر الإنتاج. وفيك تجرّب ببيانات تجريبية لمعمل مي.</p><div class="g2"><button class="btn pri" data-a="open" data-v="frecs">الوصفات</button><button class="btn ghost" data-a="fdemo">تعبئة تجريبية</button></div></div><div style="height:70px"></div></main>`+navBar();
 return head('التصنيع',`<button class="btn sm pri" data-a="fonew">${ic('plus')} أمر إنتاج</button>`)+`<main class="main">
 ${low.length?`<div class="warn" data-a="open" data-v="fmats" style="cursor:pointer">${ic('bell')}<span style="flex:1">${low.length} مادة أولية خلصت أو قرّبت: ${esc(low.slice(0,3).map(m=>m.name).join('، '))}</span></div>`:''}
 <div class="g2">${kbox('إنتاج اليوم',fmt(outT),'var(--ok)')}${kbox('أوامر اليوم',td.length)}</div>
 <div class="g2 mt">${kbox('إنتاج هالشهر',fmt(mo.reduce((a,o)=>a+num(o.qty),0)))}${kbox('التالف اليوم',wasteT?fmt(wasteT)+' ('+Math.round(wasteT*100/Math.max(1,outT+wasteT))+'%)':'0',wasteT?'var(--bad)':'')}</div>
 <h2 class="sec">📦 المنتجات: كم فينا ننتج من المواد الموجودة</h2>
 ${F.map(p=>{const c=canMake(p),uc=unitMatCost(p);return `<div class="li"><div class="gr" data-a="open" data-v="frec" data-id="${p.id}" style="cursor:pointer"><b>${esc(p.name)}</b><small>بالمستودع ${fmt(stk(p))} · كلفة المواد ${mt(uc)} للوحدة${byP[p.id]?' · اليوم '+fmt(byP[p.id]):''}</small></div><span class="badge" style="background:${c>0?'var(--okbg)':'var(--lowbg)'};color:${c>0?'var(--ok)':'var(--bad)'}">${c>0?'بيكفي '+fmt(c):'المواد ما بتكفي'}</span><button class="btn sm pri" data-a="fonew" data-id="${p.id}">${ic('plus')}</button></div>`}).join('')||'<p class="note">ما في منتجات إلها وصفة لسا. افتح «الوصفات».</p>'}
 <div class="g2 mt"><button class="btn ghost" data-a="open" data-v="frecs">🧪 الوصفات</button><button class="btn ghost" data-a="open" data-v="fmats">🧴 المواد الأولية</button></div>
 <div class="g2 mt"><button class="btn ghost" data-a="open" data-v="flines">🏭 الخطوط</button><button class="btn ghost" data-a="open" data-v="frep">📊 تقرير الإنتاج</button></div>
 <h2 class="sec">آخر أوامر الإنتاج</h2>${FO().slice().sort((a,b)=>b.t-a.t).slice(0,15).map(foLi).join('')||'<p class="note">ما في أوامر لسا</p>'}
 ${DB.products.some(p=>p.d&&(p.raw||bom(p).length))?`<button class="btn ghost bad wide mt" data-a="fdemox">مسح البيانات التجريبية للمعمل</button>`:''}
 <div style="height:70px"></div></main>`+navBar()}
window.vFact=vFact;
const kbox=(t,v,c)=>`<div class="card" style="margin:0;padding:12px 14px"><small style="color:var(--mut)">${t}</small><div style="font-size:22px;font-weight:800;${c?'color:'+c:''}">${v}</div></div>`;
const foLi=o=>{const p=prodById(o.pid)||{name:o.pname||'—'},k=o.cid&&custById(o.cid);return `<button class="li" data-a="open" data-v="fo" data-id="${o.id}" style="${o.x?'opacity:.55':''}"><span class="av" style="background:#E3ECFD;color:#2563EB;font-size:13px">${o.no}</span><div class="gr"><b>${esc(p.name)} · ${fmt(o.qty)}</b><small>${dt(o.t)} · ${esc(lineName(o.line))} · ${SHIFTS[o.sh]||''}${k?' · لحساب '+esc(k.name):''}${num(o.waste)?' · تالف '+fmt(o.waste):''}${o.x?' · ملغى':''}</small></div><b>${mt(o.uc||0,o.cur)}</b></button>`};

/* ---------- الوصفات ---------- */
P.frecs=()=>{const F=DB.products.filter(p=>!isRaw(p));return head('🧪 الوصفات','',true)+`<main class="main"><p class="note">الوصفة = شو بتصرف الوحدة الوحدة من المواد الأولية. مثلاً «كرتونة مي نص لتر» = 12 عبوة + 12 غطا + 12 ليبل + 0.04 كغ نايلون.</p>
 ${F.map(p=>{const L=bom(p);return `<button class="li" data-a="open" data-v="frec" data-id="${p.id}"><div class="gr"><b>${esc(p.name)}</b><small>${L.length?L.map(x=>fmt(num(x.q))+' '+esc(prodById(x.pid).name)).join('، '):'بلا وصفة'}</small></div>${L.length?`<span class="badge" style="background:var(--okbg);color:var(--ok)">${mt(unitMatCost(p))}</span>`:'<span class="badge neu">ضيف</span>'}</button>`}).join('')||'<p class="note">ضيف المنتجات الجاهزة من المخزون أول.</p>'}<div style="height:40px"></div></main>`};
P.frec=p=>{const pr=prodById(p.id);if(!pr)return head('الوصفة','',true)+'<main class="main"></main>';const L=bom(pr),R=RAWS(),uc=unitMatCost(pr);ui.frp=pr.id;
 return head('وصفة: '+pr.name,'',true)+`<main class="main"><div class="card"><b>شو بتصرف الوحدة الوحدة (${esc(pr.name)})</b>
 ${L.map((x,i)=>{const m=prodById(x.pid);return `<div class="opt"><div class="gr"><b>${esc(m.name)}</b><small>كلفتها ${mt(cst(m)*num(x.q))} · بالمستودع ${fmt(stk(m))}</small></div><input data-c="frq" data-k="${i}" inputmode="decimal" value="${x.q}" style="width:80px;text-align:center"><button class="ib sm" data-a="frdel" data-k="${i}" aria-label="حذف">${ic('x')}</button></div>`}).join('')||'<p class="note">لسا ما في مواد.</p>'}
 ${R.length?`<div class="g2 mt" style="grid-template-columns:2fr 1fr auto;align-items:end"><label class="f" style="margin:0">مادة<select id="fr_m">${R.filter(m=>!L.some(x=>x.pid===m.id)).map(m=>`<option value="${m.id}">${esc(m.name)}</option>`).join('')}</select></label><label class="f" style="margin:0">الكمية<input id="fr_q" inputmode="decimal" value="1"></label><button class="btn pri" data-a="fradd">${ic('plus')}</button></div>`:`<p class="note">ما في مواد أولية. ضيفها من المخزون ونوعها «مادة أولية».</p>`}
 <div class="kv mt"><span>كلفة المواد للوحدة</span><b>${mm(uc)}</b></div><div class="kv"><span>سعر البيع</span><b>${mm(curPrice(pr))}</b></div><div class="kv"><span>ربح الوحدة (قبل العمال والمصاريف)</span><b style="color:${curPrice(pr)-uc>=0?'var(--ok)':'var(--bad)'}">${mm(curPrice(pr)-uc)}</b></div>
 <div class="kv"><span>بيكفي من المواد هلّق</span><b>${fmt(canMake(pr))}</b></div></div>
 <button class="btn pri wide" data-a="fonew" data-id="${pr.id}">${ic('plus')} أمر إنتاج لهالمنتج</button><div style="height:40px"></div></main>`};
A.fradd=()=>{const pr=prodById(ui.frp),m=val('fr_m'),q=num(val('fr_q'));if(!pr||!m)return;if(!(q>0))return toast('اكتب الكمية');pr.bom=bom(pr).concat([{pid:m,q}]);flush();render()};
A.frdel=d=>{const pr=prodById(ui.frp);if(!pr)return;pr.bom=bom(pr);pr.bom.splice(+d.k,1);flush();render()};
CH.frq=(v,el)=>{const pr=prodById(ui.frp);if(!pr)return;pr.bom=bom(pr);const i=+el.dataset.k;if(pr.bom[i]){const q=num(v);if(q>0)pr.bom[i].q=q}flush();render()};

/* ---------- المواد الأولية ---------- */
P.fmats=()=>{const R=RAWS().slice().sort((a,b)=>stk(a)-stk(b));return head('🧴 المواد الأولية',`<button class="btn sm pri" data-a="newprod">${ic('plus')} مادة</button>`,true)+`<main class="main"><p class="note">المواد بتزيد لما تسجّل فاتورة شراء من «المشتريات»، وبتنقص لحالها مع كل أمر إنتاج.</p>
 ${R.map(m=>{const used=FINS().filter(p=>bom(p).some(x=>x.pid===m.id)).length,lo=stk(m)<=num(m.min||0);return `<button class="li" data-a="editprod" data-id="${m.id}"><div class="gr"><b>${esc(m.name)}</b><small>كلفتها ${mt(cst(m))}${used?' · بتدخل بـ '+used+' منتج':''}</small></div><span class="badge" style="background:${lo?'var(--lowbg)':'var(--okbg)'};color:${lo?'var(--bad)':'var(--ok)'}">${fmt(stk(m))}</span></button>`}).join('')||'<p class="note">ما في مواد أولية لسا.</p>'}<div style="height:40px"></div></main>`};

/* ---------- الخطوط ---------- */
P.flines=()=>{const mo=ordsIn(m0()),by=sumBy(mo,o=>o.line);return head('🏭 خطوط الإنتاج','',true)+`<main class="main">${FL().map(l=>`<div class="li"><span class="av">🏭</span><div class="gr"><b>${esc(l.name)}</b><small>إنتاج هالشهر ${fmt(by[l.id]||0)}${l.note?' · '+esc(l.note):''}</small></div><button class="ib sm" data-a="fldel" data-id="${l.id}" aria-label="حذف">${ic('x')}</button></div>`).join('')||'<p class="note">ما في خطوط. ضيف خطوط المعمل (خط 1، خط الغالونات…)</p>'}
 <div class="card mt"><div class="g2" style="grid-template-columns:2fr 1fr;align-items:end"><label class="f" style="margin:0">اسم الخط<input id="fl_n" placeholder="خط العبوات الصغيرة"></label><button class="btn pri" data-a="fladd">${ic('plus')} ضيف</button></div></div><div style="height:40px"></div></main>`};
A.fladd=()=>{const n=val('fl_n').trim();if(!n)return toast('اكتب اسم الخط');FL().push({id:uid(),name:n});flush();render()};
A.fldel=d=>{const l=FL().find(x=>x.id===d.id);if(!l)return;if(FO().some(o=>o.line===l.id&&!o.x))return toast('في أوامر إنتاج على هالخط، ما فيك تحذفو');ask('حذف «'+l.name+'»؟','حذف',()=>{DB.flines=FL().filter(x=>x.id!==l.id);flush();render()},true)};

/* ---------- أمر إنتاج ---------- */
A.fonew=d=>{const F=FINS();if(!F.length)return toast('اعمل وصفة لمنتج أول (التصنيع ← الوصفات)');ui.fo={pid:(d&&d.id&&prodById(d.id)&&bom(prodById(d.id)).length)?d.id:F[0].id,line:(FL()[0]||{}).id||'',sh:(new Date().getHours()<15?'m':new Date().getHours()<23?'e':'n'),cid:''};open('fof',{},true)};
SH.fof=()=>{const f=ui.fo||{},p=prodById(f.pid),q=num(f.qty),w=num(f.waste),need=bom(p).map(x=>{const m=prodById(x.pid),n=num(x.q)*(q+w);return {m,n,ok:m.track===false||stk(m)>=n}});const extra=conv(num(f.extra),fc(),S().cur);const mc=need.reduce((a,x)=>a+cst(x.m)*x.n,0),uc=q>0?(mc+extra)/q:0;
 return `<h3>🏭 أمر إنتاج</h3>
 <label class="f">المنتج<select data-c="fov" data-k="pid">${FINS().map(x=>`<option value="${x.id}" ${x.id===f.pid?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label>
 <div class="g2"><label class="f">الكمية المنتجة (السليمة)<input data-c="fov" data-k="qty" inputmode="numeric" value="${f.qty||''}" placeholder="800" data-focus></label><label class="f">التالف<input data-c="fov" data-k="waste" inputmode="numeric" value="${f.waste||''}" placeholder="0"></label></div>
 <div class="g2"><label class="f">الخط<select data-c="fov" data-k="line"><option value="">—</option>${FL().map(l=>`<option value="${l.id}" ${l.id===f.line?'selected':''}>${esc(l.name)}</option>`).join('')}</select></label><label class="f">الوردية<select data-c="fov" data-k="sh">${Object.entries(SHIFTS).map(([k,v])=>`<option value="${k}" ${f.sh===k?'selected':''}>${v}</option>`).join('')}</select></label></div>
 <label class="f">لحساب شركة (اختياري، إذا عم تعبّوا باسم غيركن)<select data-c="fov" data-k="cid"><option value="">لإلنا (باسمنا)</option>${DB.customers.slice().sort((a,b)=>String(a.name).localeCompare(String(b.name),'ar')).map(k=>`<option value="${k.id}" ${k.id===f.cid?'selected':''}>${esc(k.name)}</option>`).join('')}</select></label>
 <label class="f">تكاليف إضافية على هالأمر (عمال، كهربا…) ${fc()==='USD'?'بالدولار $':'بالليرة'}<input data-c="fov" data-k="extra" inputmode="decimal" value="${f.extra||''}" placeholder="0"></label>
 ${q>0?`<div class="card" style="background:var(--soft)"><b>المواد يلي رح تنصرف${w?' (مع التالف)':''}</b>${need.map(x=>`<div class="kv"><span>${esc(x.m.name)}</span><b style="color:${x.ok?'inherit':'var(--bad)'}">${fmt(Math.round(x.n*100)/100)}${x.ok?'':' (موجود '+fmt(stk(x.m))+')'}</b></div>`).join('')}<div class="kv mt"><span>كلفة الوحدة</span><b>${mm(uc)}</b></div>${need.some(x=>!x.ok)?'<p class="note" style="color:var(--bad)">في مواد ما بتكفي. إذا حفظت، بيصير رصيدها بالسالب لحتى تسجّل فاتورة شرائها.</p>':''}</div>`:''}
 <label class="f">ملاحظة<input id="fo_n" value="${esc(f.note||'')}"></label>
 <button class="btn ${f.okShort?'ghost bad':'pri'} wide" data-a="fosave">${ic('check')} ${f.okShort?'تأكيد الحفظ رغم نقص المواد':'حفظ أمر الإنتاج'}</button>`};
CH.fov=(v,el)=>{const f=ui.fo=ui.fo||{};f[el.dataset.k]=v;f.okShort=0;const n=$('#fo_n');if(n)f.note=n.value;render()};
A.fosave=()=>{const f=ui.fo||{},p=prodById(f.pid),q=Math.round(num(f.qty)),w=Math.round(num(f.waste));if(!p)return;if(!(q>0))return toast('اكتب الكمية المنتجة');
 const mats=bom(p).map(x=>{const m=prodById(x.pid);return {pid:m.id,name:m.name,q:num(x.q)*(q+w),c:cst(m)}});const extra=conv(num(f.extra),fc(),S().cur),mc=mats.reduce((a,x)=>a+x.c*x.q,0),uc=(mc+extra)/q;
 const go=()=>{mats.forEach(x=>{const m=prodById(x.pid);if(m.track!==false)m.stock=Math.round((stk(m)-x.q)*1000)/1000});const old=Math.max(0,stk(p)),oc=cst(p);{const k=fc();p.cost=Math.round(conv((old*oc+q*uc)/(old+q||1),S().cur,k)*100)/100;p.ccur=k}p.stock=stk(p)+q;
  DB.foseq=(DB.foseq||0)+1;const o={id:uid(),no:DB.foseq,t:Date.now(),pid:p.id,pname:p.name,qty:q,waste:w,line:f.line||'',sh:f.sh||'m',cid:f.cid||'',extra:conv(extra,S().cur,fc()),mats,mc:conv(mc,S().cur,fc()),uc:Math.round(conv(uc,S().cur,fc())*100)/100,cur:fc(),note:($('#fo_n')||{}).value||'',by:curUserName()};FO().push(o);logA&&logA(`أمر إنتاج ${o.no}: ${p.name} × ${q}`);flush();ui.fo=null;back();setTimeout(()=>{render();toast(`انحفظ أمر الإنتاج ${o.no} ✅ زاد ${p.name} ${fmt(q)}`)},40)};
 const short=mats.filter(x=>{const m=prodById(x.pid);return m.track!==false&&stk(m)<x.q});if(short.length&&!f.okShort){f.okShort=1;render();return toast(`المواد ما بتكفي: ${short.map(x=>x.name).join('، ')}. اكبس حفظ مرة تانية لتأكّد`)}go()};
P.fo=p=>{const o=FO().find(x=>x.id===p.id);if(!o)return head('أمر إنتاج','',true)+'<main class="main"></main>';const pr=prodById(o.pid)||{name:o.pname},k=o.cid&&custById(o.cid);
 return head('أمر إنتاج '+o.no,'',true)+`<main class="main"><div class="card"><b style="font-size:18px">${esc(pr.name)} × ${fmt(o.qty)}</b>${o.x?'<span class="badge" style="background:var(--lowbg);color:var(--bad)">ملغى</span>':''}
 <div class="kv"><span>التاريخ</span><b>${dt(o.t)}</b></div><div class="kv"><span>الخط والوردية</span><b>${esc(lineName(o.line))} · ${SHIFTS[o.sh]||''}</b></div>${k?`<div class="kv"><span>لحساب</span><b>${esc(k.name)}</b></div>`:''}<div class="kv"><span>التالف</span><b>${fmt(o.waste||0)}</b></div><div class="kv"><span>كلفة المواد</span><b>${mm(o.mc,o.cur)}</b></div>${o.extra?`<div class="kv"><span>تكاليف إضافية</span><b>${mm(o.extra,o.cur)}</b></div>`:''}<div class="kv"><span>كلفة الوحدة</span><b>${mm(o.uc,o.cur)}</b></div><div class="kv"><span>سجّلو</span><b>${esc(o.by||'')}</b></div>${o.note?`<p class="note">${esc(o.note)}</p>`:''}</div>
 <h2 class="sec">المواد يلي انصرفت</h2>${o.mats.map(x=>`<div class="kv"><span>${esc(x.name)}</span><b>${fmt(Math.round(x.q*100)/100)}</b></div>`).join('')}
 ${o.x?'':`<button class="btn ghost bad wide mt" data-a="fox" data-id="${o.id}">إلغاء الأمر (بترجع المواد وبينقص المنتج)</button>`}<div style="height:40px"></div></main>`};
A.fox=d=>guardPin(()=>{const o=FO().find(x=>x.id===d.id);if(!o||o.x)return;ask('إلغاء أمر الإنتاج '+o.no+'؟ المواد بترجع للمستودع، والمنتج بينقص '+fmt(o.qty)+'.','إلغاء الأمر',()=>{o.mats.forEach(x=>{const m=prodById(x.pid);if(m&&m.track!==false)m.stock=Math.round((stk(m)+x.q)*1000)/1000});const p=prodById(o.pid);if(p)p.stock=stk(p)-o.qty;o.x=Date.now();o.xby=curUserName();logA&&logA('إلغاء أمر إنتاج '+o.no);flush();render();toast('انلغى الأمر')},true)});

/* ---------- تقرير الإنتاج ---------- */
P.frep=()=>{const k=ui.frk||'d',a=k==='d'?t0():k==='w'?t0()-6*864e5:m0(),L=ordsIn(a),q=L.reduce((s,o)=>s+num(o.qty),0),w=L.reduce((s,o)=>s+num(o.waste),0),cost=L.reduce((s,o)=>s+conv(num(o.mc)+num(o.extra),o.cur||S().cur,S().cur),0);
 const byP=sumBy(L,o=>o.pid),byL=sumBy(L,o=>o.line),byC=sumBy(L.filter(o=>o.cid),o=>o.cid),byS=sumBy(L,o=>o.sh);
 const rows=(m,nm)=>Object.entries(m).sort((x,y)=>y[1]-x[1]).map(([id,v])=>`<div class="kv"><span>${esc(nm(id))}</span><b>${fmt(v)}</b></div>`).join('')||'<p class="note">—</p>';
 ui.frepTxt=`🏭 تقرير الإنتاج (${k==='d'?'اليوم':k==='w'?'آخر 7 أيام':'هالشهر'})\n${S().store||''}\n\nالإنتاج: ${fmt(q)}\nالتالف: ${fmt(w)}${q+w?' ('+Math.round(w*100/(q+w))+'%)':''}\nكلفة المواد والمصاريف: ${mt(cost)}\n\nحسب المنتج:\n`+Object.entries(byP).map(([id,v])=>`• ${(prodById(id)||{}).name||'—'}: ${fmt(v)}`).join('\n')+`\n\nحسب الخط:\n`+Object.entries(byL).map(([id,v])=>`• ${lineName(id)}: ${fmt(v)}`).join('\n');
 return head('📊 تقرير الإنتاج','',true)+`<main class="main"><div class="chips">${[['d','اليوم'],['w','آخر 7 أيام'],['m','هالشهر']].map(([x,t])=>`<button class="chip ${k===x?'on':''}" data-a="frk" data-v="${x}">${t}</button>`).join('')}</div>
 <div class="g2">${kbox('الإنتاج',fmt(q),'var(--ok)')}${kbox('التالف',fmt(w)+(q+w?' ('+Math.round(w*100/(q+w))+'%)':''),w?'var(--bad)':'')}</div><div class="g2 mt">${kbox('أوامر الإنتاج',L.length)}${kbox('كلفة المواد والمصاريف',mt(cost))}</div>
 <h2 class="sec">حسب المنتج</h2><div class="card">${rows(byP,id=>(prodById(id)||{}).name||'—')}</div>
 <h2 class="sec">حسب الخط</h2><div class="card">${rows(byL,lineName)}</div>
 <h2 class="sec">حسب الوردية</h2><div class="card">${rows(byS,id=>SHIFTS[id]||id)}</div>
 ${Object.keys(byC).length?`<h2 class="sec">لحساب شركات تانية</h2><div class="card">${rows(byC,id=>(custById(id)||{}).name||'—')}</div>`:''}
 <button class="btn wa wide mt" data-a="frepwa">${ic('wa')} إرسال التقرير لصاحب المعمل</button><div style="height:40px"></div></main>`};
A.frk=d=>{ui.frk=d.v;render()};A.frepwa=()=>openWA(S().ownerPhone||S().phone||'',ui.frepTxt||'');

/* ---------- بيانات تجريبية: معمل تعبئة مي ---------- */
A.fdemo=()=>ask('تعبئة بيانات تجريبية لمعمل تعبئة مي؟ (مواد، وصفات، خطوط، أوامر إنتاج) بتنمسح بكبسة','عبّي',()=>{const now=Date.now(),D=864e5;
 const mk=(name,cat,cost,stock,price,raw)=>{const p={id:uid(),name,barcode:'',price:price||0,cur:'USD',link:true,cost,ccur:'USD',track:true,stock,cat,sold:0,t:now-40*D,d:1,raw:!!raw};DB.products.push(p);if(!DB.cats.includes(cat))DB.cats.push(cat);return p};
 const pf5=mk('عبوة بريفورم 0.5 لتر','مواد أولية',0.018,30000,0,1),pf15=mk('عبوة بريفورم 1.5 لتر','مواد أولية',0.035,9000,0,1),gal=mk('غالون 10 لتر فاضي','مواد أولية',0.6,350,0,1),cap=mk('غطا عبوة','مواد أولية',0.004,45000,0,1),gcap=mk('غطا غالون','مواد أولية',0.05,400,0,1),lb=mk('ليبل الكوثر','مواد أولية',0.003,26000,0,1),lbn=mk('ليبل النبع (لحساب شركة النبع)','مواد أولية',0.003,8000,0,1),ny=mk('نايلون تغليف (كغ)','مواد أولية',2.2,180,0,1);
 const f1=mk('كرتونة مي الكوثر 0.5 لتر × 12','مياه',0,120,1.6),f2=mk('شدّة مي الكوثر 1.5 لتر × 6','مياه',0,60,1.5),f3=mk('غالون مي 10 لتر','مياه',0,40,1.1),f4=mk('كرتونة مي النبع 0.5 لتر × 12','لحساب الغير',0,0,1.4);
 f1.bom=[{pid:pf5.id,q:12},{pid:cap.id,q:12},{pid:lb.id,q:12},{pid:ny.id,q:0.04}];f2.bom=[{pid:pf15.id,q:6},{pid:cap.id,q:6},{pid:lb.id,q:6},{pid:ny.id,q:0.05}];f3.bom=[{pid:gal.id,q:1},{pid:gcap.id,q:1}];f4.bom=[{pid:pf5.id,q:12},{pid:cap.id,q:12},{pid:lbn.id,q:12},{pid:ny.id,q:0.04}];
 [f1,f2,f3,f4].forEach(p=>p.cost=Math.round(bom(p).reduce((a,x)=>a+prodById(x.pid).cost*x.q,0)*100)/100);
 if(!FL().length)DB.flines=[{id:uid(),name:'خط 1 (العبوات الصغيرة)',d:1},{id:uid(),name:'خط 2 (العبوات الكبيرة)',d:1},{id:uid(),name:'خط الغالونات',d:1}];
 let nb=DB.customers.find(c=>c.d&&c.name==='شركة النبع');if(!nb){nb={id:uid(),name:'شركة النبع',phone:'0944555666',t:now,d:1};DB.customers.push(nb)}
 const L=FL();const mkO=(p,q,w,li,sh,ago,cid)=>{const mats=bom(p).map(x=>{const m=prodById(x.pid);return {pid:m.id,name:m.name,q:x.q*(q+w),c:cst(m)}}),mc=mats.reduce((a,x)=>a+x.c*x.q,0);mats.forEach(x=>{const m=prodById(x.pid);m.stock=Math.round((m.stock-x.q)*1000)/1000});p.stock+=q;DB.foseq=(DB.foseq||0)+1;FO().push({id:uid(),d:1,no:DB.foseq,t:now-ago,pid:p.id,pname:p.name,qty:q,waste:w,line:L[li].id,sh,cid:cid||'',extra:0,mats,mc,uc:Math.round(mc/q*100)/100,cur:S().cur,note:'',by:'المدير'})};
 mkO(f1,700,12,0,'m',2*D);mkO(f2,300,5,1,'m',2*D);mkO(f3,90,2,2,'e',D);mkO(f4,400,6,0,'e',D,nb.id);mkO(f1,820,9,0,'m',3*3600e3);mkO(f2,260,4,1,'m',2*3600e3);mkO(f3,60,1,2,'m',3600e3);
 flush();render();toast('جاهز ✅ معمل الكوثر التجريبي')});
A.fdemox=()=>ask('مسح البيانات التجريبية للمعمل؟','مسح',()=>{const ids=new Set(DB.products.filter(p=>p.d&&(p.raw||bom(p).length)).map(p=>p.id));DB.products=DB.products.filter(p=>!ids.has(p.id));DB.forders=FO().filter(o=>!o.d);DB.flines=FL().filter(l=>!l.d);DB.customers=DB.customers.filter(c=>!(c.d&&c.name==='شركة النبع'));flush();render();toast('انمسح التجريبي')},true);
/* وحدات البيع بلغة المعمل */
try{for(const u of ['طن','سطل','كيس','طبلية'])if(!UNAMES.includes(u))UNAMES.unshift(u)}catch(e){}
{const f=P.prod;P.prod=p=>f(p).replace('📦 البيع بالكرتونة أو الدزينة (اختياري)','📦 البيع بوحدة أكبر: طن، كرتونة… (اختياري)').replace('إذا بتبيع هالمنتج بالقطعة وكمان بالكرتونة مثلاً، زيدها هون. المخزون بيضل محسوب بالقطع.','مثلاً المنتج كيس 50 كغ، وبتبيع كمان بالطن: زيد «طن» واكتب فيها 20 كيس. المخزون بيضل محسوب بالوحدة الصغيرة (الكيس أو السطل).').replace('data-a="puadd" data-v="دزينة">+ دزينة','data-a="puadd" data-v="طن">+ طن').replace(/كم قطعة فيها؟/g,'كم وحدة فيها؟').replace(/اكتب كم قطعة فيها/g,'اكتب كم كيس أو سطل فيها').replace('سعر بيع القطعة الواحدة','سعر بيع الوحدة الصغيرة (كيس، سطل…)')}
window.__k41={FO,FL,FINS,RAWS,canMake,unitMatCost};
}
/* نهاية p41 */
