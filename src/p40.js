/* ============ p40: الخنساء لقطع الغيار (سيارات / مواتير / الاتنين): رقم القطعة، الأرقام البديلة، بتركب على موديلات، البحث بالموديل والسنة، البدائل، طلبات الزباين ============ */
if(PARTS){
const PK=()=>S().pkind||'';
try{const st=document.createElement('style');st.textContent='html:not(.desk) .nav:has(>button:nth-child(8)) button span{font-size:9.5px;letter-spacing:-.3px;white-space:nowrap}';document.head.appendChild(st)}catch(e){}
if(S().whole===undefined)S().whole=true;
const PQ=['أصلي','تجاري','ماركة','مستعمل'],VK={car:'سيارة',moto:'موتور'};
const MAKES={car:['كيا','هيونداي','تويوتا','نيسان','ميتسوبيشي','هوندا','مازدا','شيفروليه','بيجو','رينو','سكودا','فولكس فاجن','مرسيدس','بي إم دبليو','أودي','سوزوكي','دايو','شيري','جيلي','سابا','سمند'],moto:['هوندا','سوزوكي','ياماها','كاوازاكي','بجاج','TVS','هيرو','لونسين','زونغشن','كيواي']};
const EX={car:'كيا ريو 2010-2015، هيونداي أكسنت 2012+',moto:'هوندا CG 125، سوزوكي GN 150'};
const PRQ=()=>DB.preq||(DB.preq=[]);
const isParts=p=>!!(p&&(p.oem||p.fit||p.xr||p.pq||p.vk));
const keyN=t=>toLatin(String(t||'')).toUpperCase().replace(/[\s\-\.\/_]/g,'');
const pKeys=p=>[p.oem,...String(p.xr||'').split(/[،,;\n]/)].map(keyN).filter(x=>x.length>=3);
const altsOf=p=>{const k=new Set(pKeys(p));if(!k.size)return [];return DB.products.filter(x=>x.id!==p.id&&pKeys(x).some(y=>k.has(y)))};
const inStock=p=>p.track===false||num(p.stock)>0;
const fitToks=p=>String(p.fit||'').split(/[،,;\n]/).map(x=>x.trim()).filter(Boolean);
const tokYrOk=(t,y)=>{if(!y)return true;const ys=(toLatin(t).match(/(19|20)\d\d/g)||[]).map(Number);if(!ys.length)return true;if(ys.length>=2)return y>=Math.min(...ys)&&y<=Math.max(...ys);return /\+/.test(t)?y>=ys[0]:y===ys[0]};
const fitOk=(p,q,y)=>{const n=norm(toLatin(q||''));return fitToks(p).some(t=>(!n||norm(toLatin(t)).includes(n))&&tokYrOk(t,y))};
const splitMY=q=>{const t=toLatin(String(q||''));const m=t.match(/\b(19|20)\d\d\b/);return {m:t.replace(/\b(19|20)\d\d\b/g,'').replace(/\s+/g,' ').trim(),y:m?+m[0]:0}};
const FITS=()=>{const s=new Set();DB.products.forEach(p=>fitToks(p).forEach(t=>s.add(t.replace(/(19|20)\d\d\s*(-|–|\+)?\s*((19|20)\d\d)?/g,'').trim())));return [...s].filter(Boolean).sort((a,b)=>a.localeCompare(b,'ar'))};
const qBadge=p=>p.pq?`<span class="badge" style="background:${p.pq==='أصلي'?'#DDF3E8':p.pq==='مستعمل'?'#F3E8DD':'#E3ECFD'};color:${p.pq==='أصلي'?'#1F8A5B':p.pq==='مستعمل'?'#8A5B1F':'#2563EB'}">${esc(p.pq)}${p.brn?' · '+esc(p.brn):''}</span>`:(p.brn?`<span class="badge neu">${esc(p.brn)}</span>`:'');

/* ---------- نوع المحل ---------- */
const kindPick=()=>`<div class="card" style="text-align:center;padding:20px"><div style="font-size:40px">🔧</div><b style="font-size:19px">شو بتبيع؟</b><p class="note">اختار مرة وحدة، وبتقدر تغيّرها من الإعدادات بأي وقت.</p>
 ${[['car','🚗','قطع سيارات'],['moto','🏍️','قطع مواتير'],['both','🚗🏍️','الاتنين']].map(([k,e,t])=>`<button class="card" style="display:flex;gap:12px;align-items:center;width:100%;text-align:right;margin:10px 0 0;border:2px solid ${PK()===k?'var(--pri)':'var(--line)'}" data-a="pkind" data-v="${k}"><span style="font-size:28px">${e}</span><b style="font-size:16px;flex:1">${t}</b></button>`).join('')}</div>`;
A.pkind=d=>{if(!['car','moto','both'].includes(d.v))return;S().pkind=d.v;flush();render();toast('تمام ✅')};
const exK=()=>PK()==='moto'?'moto':'car';
{const f=setView;setView=function(){let h=f();const c=card('🔧 قطع الغيار','',`${seg('pkind',PK()||'car',[['car','سيارات'],['moto','مواتير'],['both','الاتنين']])}<p class="note">بتغيّر الأمثلة وقائمة الماركات، وبالاتنين بتحدد لكل قطعة سيارة ولا موتور.</p>`);const i=h.indexOf('<div class="card">');return i>=0?h.slice(0,i)+c+h.slice(i):h+c}}

/* ---------- خانات القطعة بنموذج المنتج ---------- */
{const f=readProd;readProd=function(){const d=f();const g=id=>{const e=$('#'+id);return e?e.value:null};[['poem','oem'],['pxr','xr'],['pfit','fit'],['pq','pq'],['pbr','brn'],['pvk','vk']].forEach(([i,k])=>{const v=g(i);if(v!=null)d[k]=k==='oem'||k==='xr'?toLatin(v).trim():v.trim()});return d}}
{const f=P.prod;P.prod=p=>{let h=f(p);const d=ui.pd||{},pr=d.id&&prodById(d.id),v=k=>d[k]!=null?d[k]:(pr&&pr[k])||'';const k=exK();
 const add=`<div style="border:1px dashed var(--line);border-radius:12px;padding:10px 10px 0;margin:0 0 12px"><b style="display:block;margin-bottom:8px">🔧 معلومات القطعة</b>
 ${PK()==='both'?`<label class="f">لـ<select id="pvk"><option value="">سيارة وموتور</option>${Object.entries(VK).map(([a,b])=>`<option value="${a}" ${v('vk')===a?'selected':''}>${b}</option>`).join('')}</select></label>`:''}
 <div class="g2"><label class="f">رقم القطعة (OEM)<input id="poem" dir="ltr" value="${esc(v('oem'))}" placeholder="26300-35505"></label><label class="f">أرقام بديلة<input id="pxr" dir="ltr" value="${esc(v('xr'))}" placeholder="W811/80, 15208-65F0A"></label></div>
 <label class="f">بتركب على موديلات (افصل بفاصلة)<textarea id="pfit" rows="2" placeholder="${EX[k]}">${esc(v('fit'))}</textarea><datalist id="pmk">${MAKES[k].map(x=>`<option value="${x}">`).join('')}</datalist></label>
 <div class="g2"><label class="f">النوع<select id="pq"><option value="">—</option>${PQ.map(x=>`<option ${v('pq')===x?'selected':''}>${x}</option>`).join('')}</select></label><label class="f">الماركة / المنشأ<input id="pbr" value="${esc(v('brn'))}" placeholder="Bosch، كوري، ياباني"></label></div></div>`;
 return h.includes('</datalist></label>')?h.replace('</datalist></label>','</datalist></label>'+add):h.replace('<label class="f">اسم المنتج','PARTS_ANCHOR').replace(/PARTS_ANCHOR([\s\S]*?<\/label>)/,'<label class="f">اسم المنتج$1'+add)}}
{const f=A.saveprod;A.saveprod=(d,el,e)=>{const x=readProd(),n=DB.products.length,keep={};['oem','xr','fit','pq','brn','vk'].forEach(k=>{if(x[k]!=null)keep[k]=x[k]});f(d,el,e);const p=x.id?prodById(x.id):(DB.products.length>n?DB.products[DB.products.length-1]:null);if(p&&Object.keys(keep).length){Object.assign(p,keep);flush()}}}
{const f=A.editprod;A.editprod=(d,el,e)=>{f(d,el,e);const p=prodById(d.id);if(p&&ui.pd&&ui.pd.id===p.id){['oem','xr','fit','pq','brn','vk'].forEach(k=>ui.pd[k]=p[k]||'');render()}}}
/* تنبيه بالكاشير: القطعة خلصت وفي بديل */
{const f=addCart;addCart=function(cn,p,q){const it=f(cn,p,q);try{if(p&&cn==='sale'&&!inStock(p)){const a=altsOf(p).filter(inStock);if(a.length)toast(`⚠️ «${p.name}» خلصت. في بديل متوفر: ${a.slice(0,2).map(x=>x.name).join('، ')}`,6000)}}catch(e){}return it}}

/* ---------- شاشة القطع: البحث بالموديل ---------- */
const PF=()=>ui.pf||(ui.pf={q:'',y:'',c:'',vk:'',st:''});
function pfRes(){const f=PF(),sp=splitMY(f.q),y=+toLatin(f.y||'')||sp.y,q=norm(sp.m);let L=DB.products.filter(p=>!p.moto);
 if(f.vk)L=L.filter(p=>!p.vk||p.vk===f.vk);if(f.c)L=L.filter(p=>p.cat===f.c);if(f.st==='in')L=L.filter(inStock);
 if(q||y)L=L.filter(p=>(q&&(pHay(p).includes(q)||keyN(f.q)&&pKeys(p).some(k=>k.includes(keyN(f.q))))&&!y)||fitOk(p,sp.m,y));
 return L.sort((a,b)=>(inStock(b)?1:0)-(inStock(a)?1:0)||String(a.name).localeCompare(String(b.name),'ar'))}
const pfRow=p=>{const ok=inStock(p),al=ok?[]:altsOf(p).filter(inStock);return `<div class="li" style="align-items:flex-start"><div class="gr" data-a="editprod" data-id="${p.id}" style="cursor:pointer"><b>${esc(p.name)}</b><small style="display:block">${p.oem?`<span dir="ltr">${esc(p.oem)}</span> · `:''}${esc(fitToks(p).slice(0,3).join('، '))}${fitToks(p).length>3?'…':''}</small><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${qBadge(p)}<span class="badge" style="background:${ok?'var(--okbg)':'var(--lowbg)'};color:${ok?'var(--ok)':'var(--bad)'}">${ok?(p.track===false?'متوفر':'متوفر '+fmt(num(p.stock))):'خلصت'}</span>${p.vk&&PK()==='both'?`<span class="badge neu">${VK[p.vk]}</span>`:''}</div>
 ${al.length?`<button class="btn sm ghost mt" data-a="pfadd" data-id="${al[0].id}" style="border-color:var(--ok);color:var(--ok)">بديل متوفر: ${esc(al[0].name)}${al.length>1?' (+'+(al.length-1)+')':''}</button>`:''}</div>
 <div style="text-align:left;flex:none"><b style="display:block">${money(curPrice(p))}</b>${ok?`<button class="btn sm pri mt" data-a="pfadd" data-id="${p.id}">${ic('plus')} للفاتورة</button>`:`<button class="btn sm ghost mt" data-a="prqnew" data-id="${p.id}">📋 طلب زبون</button>`}</div></div>`};
const pfList=()=>{const L=pfRes(),f=PF();if(!f.q&&!f.y&&!f.c&&!f.st&&!f.vk)return `<p class="note">${DB.products.some(isParts)?'اكتب الموديل (مثلاً «'+(exK()==='moto'?'CG 125':'ريو')+'») أو رقم القطعة أو اسمها.':'ما في قطع فيها معلومات موديلات لسا. افتح أي منتج وعبّي «معلومات القطعة»، أو جرّب البيانات التجريبية.'}</p>`;return `<h2 class="sec">النتائج: ${L.length}</h2>`+(L.slice(0,120).map(pfRow).join('')||'<p class="note">ما في قطع بهالمواصفات. فيك تسجّلها كطلب زبون.</p>')};
function vParts(){if(!PK())return head(S().store||APPNAME)+`<main class="main">${kindPick()}<div style="height:70px"></div></main>`+navBar();
 const f=PF(),cats=[...new Set(DB.products.map(p=>p.cat).filter(Boolean))],R=PRQ().filter(r=>r.st!=='done'),ready=R.filter(r=>r.st==='open'&&prqReady(r)).length;
 return head('القطع والموديلات',`<button class="btn sm pri" data-a="newprod">${ic('plus')} قطعة</button>`)+`<main class="main">
 ${ready?`<div class="warn" data-a="open" data-v="preqs" style="cursor:pointer;background:var(--okbg);color:var(--ok)">📦<span style="flex:1">وصلت قطع لـ ${ready} زبون طلبوها، بلّغهن عالواتساب</span>${ic('back')}</div>`:''}
 <div class="card"><b>🔍 دوّر على قطعة</b>
 ${PK()==='both'?`<div class="chips mt">${[['','الكل'],['car','🚗 سيارات'],['moto','🏍️ مواتير']].map(([k,t])=>`<button class="chip ${f.vk===k?'on':''}" data-a="pfvk" data-v="${k}">${t}</button>`).join('')}</div>`:''}
 <div class="g2 mt" style="grid-template-columns:2fr 1fr"><label class="f">الموديل، أو رقم القطعة، أو اسمها<input data-i="pfq" list="pfml" value="${esc(f.q)}" placeholder="${exK()==='moto'?'CG 125':'كيا ريو'}" data-focus><datalist id="pfml">${FITS().map(x=>`<option value="${esc(x)}">`).join('')}</datalist></label><label class="f">سنة الصنع<input data-i="pfy" inputmode="numeric" value="${esc(f.y)}" placeholder="2012"></label></div>
 <div class="g2"><label class="f">القسم<select data-c="pfc"><option value="">كل الأقسام</option>${cats.map(c=>`<option ${f.c===c?'selected':''}>${esc(c)}</option>`).join('')}</select></label><label class="f">التوفر<select data-c="pfst"><option value="">الكل</option><option value="in" ${f.st==='in'?'selected':''}>المتوفر بس</option></select></label></div>
 ${f.q||f.y||f.c||f.st||f.vk?`<button class="btn ghost wide" data-a="pfclr">مسح البحث</button>`:''}</div>
 <div id="pfl">${pfList()}</div>
 <div class="g2 mt"><button class="btn ghost" data-a="open" data-v="preqs">📋 طلبات الزباين (${R.length})</button><button class="btn ghost" data-a="prqnew">${ic('plus')} طلب جديد</button></div>
 ${DB.products.some(p=>p.d&&isParts(p))?`<button class="btn ghost bad wide mt" data-a="pdemox">مسح القطع التجريبية</button>`:DB.products.some(isParts)?'':`<button class="btn ghost wide mt" data-a="pdemo">تعبئة قطع تجريبية للعرض</button>`}
 <div style="height:70px"></div></main>`+navBar()}
window.vParts=vParts;
const pfUp=()=>{const e=$('#pfl');if(e)e.innerHTML=pfList()};
IN.pfq=v=>{PF().q=v;pfUp()};IN.pfy=v=>{PF().y=v;pfUp()};
CH.pfc=v=>{PF().c=v;render()};CH.pfst=v=>{PF().st=v;render()};
A.pfvk=d=>{PF().vk=d.v;render()};A.pfclr=()=>{ui.pf=null;render()};
A.pfadd=d=>{const p=prodById(d.id);if(!p)return;addCart('sale',p,1);buzz&&buzz();toast('انضافت للفاتورة ✅ ('+p.name+')');};

/* ---------- طلبات الزباين ---------- */
const prqReady=r=>{if(r.pid){const p=prodById(r.pid);return p&&inStock(p)?p:null}const q=norm(toLatin(r.part||''));if(!q)return null;return DB.products.find(p=>inStock(p)&&q.split(' ').filter(Boolean).every(w=>pHay(p).includes(w))&&(!r.model||(()=>{const sp=splitMY(r.model);return fitOk(p,sp.m,sp.y)})()))||null};
A.prqnew=d=>{const p=d&&d.id&&prodById(d.id);ui.prq={pid:p?p.id:'',part:p?p.name:'',model:PF().q||''};open('prqf',{},true)};
SH.prqf=()=>{const r=ui.prq||{};return `<h3>📋 طلب زبون لقطعة</h3><p class="note">إذا القطعة مو موجودة، سجّلها هون. ولما توصل بالمشتريات بيذكّرك النظام تبلّغ الزبون.</p>
 <div class="g2"><label class="f">اسم الزبون *<input id="rq_n" data-focus></label><label class="f">رقمو *<input id="rq_p" inputmode="tel"></label></div>
 <label class="f">القطعة *<input id="rq_t" value="${esc(r.part||'')}" placeholder="فلتر زيت"></label>
 <div class="g2"><label class="f">الموديل<input id="rq_m" value="${esc(r.model||'')}" placeholder="${exK()==='moto'?'CG 125':'كيا ريو 2012'}"></label><label class="f">عربون (اختياري)<input id="rq_d" inputmode="decimal" placeholder="0"></label></div>
 <label class="f">ملاحظة<input id="rq_o"></label>
 <button class="btn pri wide" data-a="prqsave">${ic('check')} حفظ الطلب</button>`};
A.prqsave=()=>{const n=val('rq_n').trim(),ph=toLatin(val('rq_p')).trim(),t=val('rq_t').trim();if(!n||!ph||!t)return toast('عبّي اسم الزبون ورقمو والقطعة');const r=Object.assign({id:uid(),name:n,phone:ph,part:t,model:val('rq_m').trim(),dep:num(val('rq_d')),note:val('rq_o'),st:'open',t:Date.now()},{pid:(ui.prq||{}).pid||''});if(r.pid){const p=prodById(r.pid);if(p&&p.name!==t)r.pid=''}PRQ().push(r);logA&&logA('طلب قطعة: '+t+' لـ '+n);flush();ui.prq=null;back();setTimeout(()=>{render();toast('انحفظ الطلب ✅')},40)};
const prqTxt=(r,p)=>`مرحباً ${r.name} 🌷\nوصلت القطعة يلي طلبتها: ${p?p.name:r.part}${r.model?' ('+r.model+')':''}${p?'\n💰 السعر: '+money(curPrice(p)):''}${r.dep?'\n(دافع عربون '+fmt(r.dep)+')':''}\nمنستناك 🙏\n${S().store||''} ${S().phone||''}`;
A.prqwa=d=>{const r=PRQ().find(x=>x.id===d.id);if(!r)return;const p=prqReady(r);openWA(r.phone,prqTxt(r,p));r.st='told';r.told=Date.now();flush();setTimeout(render,300)};
A.prqdone=d=>{const r=PRQ().find(x=>x.id===d.id);if(!r)return;r.st='done';r.dt=Date.now();flush();render();toast('تسكّر الطلب ✅')};
A.prqdel=d=>{const r=PRQ().find(x=>x.id===d.id);if(!r)return;ask('حذف هالطلب؟','حذف',()=>{DB.preq=PRQ().filter(x=>x.id!==r.id);flush();render()},true)};
const prqLi=r=>{const p=r.st==='open'?prqReady(r):null;return `<div class="li"><span class="av" style="background:${p?'var(--okbg)':r.st==='told'?'#E3ECFD':'#FFEFD2'};color:${p?'var(--ok)':r.st==='told'?'#2563EB':'#B56A00'}">${p?'📦':r.st==='told'?'📲':'⏳'}</span><div class="gr"><b>${esc(r.part)}${r.model?' · '+esc(r.model):''}</b><small>${esc(r.name)} · ${esc(r.phone)} · ${dt(r.t)}${r.dep?' · عربون '+fmt(r.dep):''}${p?' · <b style="color:var(--ok)">وصلت: '+esc(p.name)+'</b>':''}${r.st==='told'?' · تبلّغ':''}</small></div>
 ${r.st!=='done'?`<button class="ib sm" data-a="prqwa" data-id="${r.id}" aria-label="واتساب">${ic('wa')}</button><button class="ib sm" data-a="prqdone" data-id="${r.id}" aria-label="تم">${ic('check')}</button>`:''}<button class="ib sm" data-a="prqdel" data-id="${r.id}" aria-label="حذف">${ic('x')}</button></div>`};
P.preqs=()=>{const L=PRQ().slice().sort((a,b)=>b.t-a.t),op=L.filter(r=>r.st==='open'),rd=op.filter(prqReady),wt=op.filter(r=>!prqReady(r)),tl=L.filter(r=>r.st==='told'),dn=L.filter(r=>r.st==='done').slice(0,20);const sec=(t,a)=>a.length?`<h2 class="sec">${t} <span class="cnt">${a.length}</span></h2>${a.map(prqLi).join('')}`:'';
 return head('📋 طلبات الزباين',`<button class="btn sm pri" data-a="prqnew">${ic('plus')} طلب</button>`,true)+`<main class="main">${L.length?'':'<div class="card" style="text-align:center;padding:20px"><div style="font-size:36px">📋</div><b>ما في طلبات</b><p class="note">زبون طلب قطعة مو موجودة؟ سجّلها، ولما توصل بيذكّرك النظام تبلّغو عالواتساب.</p></div>'}
 ${sec('📦 وصلت، بلّغ الزبون',rd)}${sec('⏳ لسا ما وصلت',wt)}${sec('📲 تبلّغوا، ناطرينهن ييجوا',tl)}${sec('✅ خلصت',dn)}<div style="height:40px"></div></main>`};
{const f=notices;notices=function(){let h=f();try{if(!['pos','inv','buy'].includes(tab))return h;const n=PRQ().filter(r=>r.st==='open'&&prqReady(r)).length;if(n)h+=`<div class="warn" data-a="open" data-v="preqs" style="cursor:pointer;background:var(--okbg);color:var(--ok)">📦<span style="flex:1">وصلت قطع لـ ${n} زبون طلبوها</span>${ic('back')}</div>`}catch(e){}return h}}

/* ---------- بيانات تجريبية ---------- */
A.pdemo=()=>ask('تعبئة قطع تجريبية للعرض؟ (بتنمسح بكبسة)','عبّي',()=>{const now=Date.now(),D=864e5,k=PK()==='moto'?'moto':'car',both=PK()==='both';
 const CAR=[['فلتر زيت','فلاتر','26300-35505','15208-65F0A, W811/80','كيا ريو 2010-2017، هيونداي أكسنت 2011-2018، كيا سيراتو 2009-2013','أصلي','كوري',4,2.5,12],['فلتر زيت تجاري','فلاتر','W811/80','26300-35505','كيا ريو 2010-2017، هيونداي أكسنت 2011-2018','تجاري','Mann',2.5,1.4,0],['فحمات فرام أمامي','فرامات','58101-1GA00','GDB3456','كيا ريو 2012-2017، هيونداي أكسنت 2012-2018','أصلي','كوري',28,19,4],['فحمات فرام أمامي','فرامات','GDB3456','58101-1GA00','كيا ريو 2012-2017، هيونداي أكسنت 2012-2018','ماركة','TRW',22,14,6],['بوجيات (طقم 4)','كهربا','18855-10060','BKR5ES','كيا ريو، هيونداي أكسنت، هيونداي إلنترا 2007-2015','أصلي','NGK',18,11,10],['فلتر هوا','فلاتر','28113-1R100','','كيا ريو 2012-2017، هيونداي أكسنت 2012-2018','تجاري','كوري',6,3,7],['قشاط دينمو','قشاطات','25212-2B000','6PK1225','هيونداي أكسنت 2006-2011، كيا ريو 2006-2011','أصلي','كوري',15,9,3],['طرمبة ماء','محرك','25100-26902','','هيونداي أكسنت 2006-2010، كيا ريو 2006-2010','ماركة','GMB',45,30,0],['مساعدات خلفية (زوج)','تعليق','55310-1G000','','كيا ريو 2006-2011','تجاري','KYB',70,48,2],['فلتر زيت','فلاتر','90915-YZZE1','W712/75','تويوتا كورولا 2008-2018، تويوتا ياريس 2006-2019','أصلي','تويوتا',4,2.2,15],['زيت محرك 5W-30 (4 لتر)','زيوت','','','كل السيارات','ماركة','Total',32,24,20],['لمبة أمامية H4','كهربا','H4','','كيا ريو 2006-2011، شيري، سابا','تجاري','Osram',3,1.5,30]];
 const MOTO=[['فلتر زيت','فلاتر','15410-KF0-000','','هوندا CG 125، هوندا CG 150، لونسين 150','أصلي','هوندا',2,1,20],['فحمات فرام أمامي','فرامات','06455-KRM-900','','هوندا CG 125، هوندا CG 150','تجاري','صيني',3,1.6,14],['بوجيه','كهربا','D8EA','DR8ES','هوندا CG 125، سوزوكي GN 125، ياماها YBR 125','ماركة','NGK',2.5,1.2,30],['سلسلة وجنزير (طقم)','نقل الحركة','428H-118L','','هوندا CG 125، سوزوكي GN 125','تجاري','KMC',14,9,5],['كاوتش خلفي 3.00-18','كاوتشوك','3.00-18','','هوندا CG 125، هوندا CG 150، بجاج 150','ماركة','IRC',18,13,4],['كلاتش (ديسكات)','محرك','22201-KRM-850','','هوندا CG 150','أصلي','هوندا',12,7,0],['كلاتش (ديسكات)','محرك','22201-KRM-85A','22201-KRM-850','هوندا CG 150','تجاري','صيني',7,4,6],['مساعدات خلفية (زوج)','تعليق','','','سوزوكي GN 125، هوندا CG 125','تجاري','صيني',16,10,3]];
 const L=both?CAR.slice(0,8).map(x=>[...x,'car']).concat(MOTO.slice(0,6).map(x=>[...x,'moto'])):(k==='moto'?MOTO:CAR);
 L.forEach(([name,cat,oem,xr,fit,pq,brn,price,cost,stock,vk],i)=>{DB.products.push({id:'pd'+i+uid(),name,barcode:'',price,cur:'USD',link:true,cost,ccur:'USD',track:true,stock,cat,sold:0,t:now-30*D+i,d:1,oem,xr,fit,pq,brn,vk:vk||''});if(!DB.cats.includes(cat))DB.cats.push(cat)});
 const P0=DB.products.filter(p=>p.d&&p.stock===0).reverse();
 PRQ().push({id:uid(),d:1,name:'أبو سامر',phone:'0944123456',part:P0[0]?P0[0].name:'طرمبة ماء',pid:P0[0]?P0[0].id:'',model:k==='moto'?'هوندا CG 150':'هيونداي أكسنت 2009',dep:0,note:'',st:'open',t:now-3*D},{id:uid(),d:1,name:'كراج الأمانة',phone:'0933221144',part:'فلتر زيت',pid:'',model:k==='moto'?'CG 125':'كيا ريو 2014',dep:0,note:'بدو 5 حبات',st:'open',t:now-D});
 if(!PK())S().pkind=k;flush();render();toast('جاهز ✅ جرّب تكتب «'+(k==='moto'?'CG 150':'ريو')+'»')});
A.pdemox=()=>ask('مسح القطع والطلبات التجريبية؟','مسح',()=>{const ids=new Set(DB.products.filter(p=>p.d&&isParts(p)).map(p=>p.id));DB.products=DB.products.filter(p=>!ids.has(p.id));DB.preq=PRQ().filter(r=>!r.d);flush();render();toast('انمسح التجريبي')},true);
window.__k40={PK,altsOf,fitOk,pfRes,prqReady,keyN};
}
/* نهاية p40 */
