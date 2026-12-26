/* ============ p52: محطات الوقود: نسخة نظيفة + شاشة العامل + موبايل الإدارة ============ */
if(EDITION==='fuel'){
const FXS=()=>S().fx||(S().fx={});
const isMon=()=>typeof monOn==='function'&&monOn();
const isW=()=>{const u=curUser();return !!(u&&u.role!=='admin'&&!ui.unlocked&&Date.now()>=(ui.pinUntil||0))};window.fuelIsW=isW;
const goods=()=>{const f=FXS();return f.goods===undefined?DB.products.some(p=>!p.fuel&&!p.d):!!f.goods},adv=()=>!!FXS().adv;
/* العامل: شو مسموح إلو. كل شي مطفي لحتى صاحب المحطة يفتحو */
window.PERMS_SHOW=['debt','exp','refund','stats'];window.PERM_OFF=['refund','disc','price','prod','stock','buy','exp','close','editpay','cancel'];
const X_NAV=()=>isMon()?[['fuel','المحطة','fuel'],['cust','الديون','users'],['sales','التقارير','chart'],['acc','الحسابات','money'],['set','الإعدادات','gear']]:isW()?[['fuel','الوردية','fuel'],['pos','بيع','pos'],...(can('debt')?[['cust','الديون','users']]:[])]:[['fuel','المحطة','fuel'],['pos','بيع','pos'],...(goods()?[['inv','الزيوت والبضاعة','box']]:[]),['cust','الديون','users'],['sales','التقارير','chart'],['acc','الحسابات','money'],['set','الإعدادات','gear']];
window.fuelNav=X_NAV;window.fuelNoBuy=()=>isW()||isMon()||!goods();

/* ---- شاشة العامل: وردية وبيع وبس ---- */
const vF0=window.vFuel;
const who=()=>`<button class="ratechip" data-a="opensheet" data-v="who">${ic('user')} ${esc(curUserName())}</button>`;
window.vFuel=function(){if(!isW()){let h=vF0();if(isMon())h=h.replace('<main class="main fz">','<main class="main fz">'+notices());else if(!DB.products.some(p=>p.fuel))h=h.replace('</main>',`<div class="card" style="text-align:center"><b>هالموبايل لصاحب المحطة؟</b><p class="note">إذا البرنامج شغّال على موبايل العامل، خلّي هاد للمتابعة بس.</p><button class="btn ghost wide" data-a="opensheet" data-v="monform">متابعة المحطة من هون</button></div></main>`);return h}
 const o=(DB.fshifts||[]).find(s=>!s.end),fu=DB.products.filter(p=>p.fuel);
 return head('الوردية',who())+`<main class="main fz">${licBanner()}<div class="card" style="text-align:center;padding:22px 16px;${o?'border:2px solid var(--ok)':''}"><b style="font-size:20px">${o?`وردية ${esc(o.w)} مفتوحة`:'ما في وردية مفتوحة'}</b><p class="note">${o?'من '+dt(o.start):'اكتب قراءة العدادات وبلّش الشغل'}</p><button class="btn ${o?'pri':'ok'} wide" style="min-height:58px;font-size:18px" data-a="${o?'fsclose':'fsopen'}">${o?'تسكير الوردية':'فتح وردية'}</button></div>
 ${o?`<h2 class="sec">بيع خاص</h2><p class="note" style="margin-top:0">البيع الكاش العادي بينحسب لحالو من العدادات. سجّل هون بس الدين وشام كاش.</p><div class="g2">${can('debt')?`<button class="btn pri" style="min-height:58px" data-a="fxsell" data-v="debt">بيع بالدين</button>`:''}<button class="btn pri" style="min-height:58px" data-a="fxsell" data-v="sham">شام كاش</button></div>${can('exp')?`<button class="btn ghost wide mt" data-a="opensheet" data-v="expform">${ic('minus')} مصروف من الدرج</button>`:''}`:''}
 <div class="card mt"><b>أسعار اليوم</b>${fu.map(p=>`<div class="kv"><span>${esc(p.name)}</span><b class="num">${money(Math.round(conv(p.price,p.cur,S().cur)*100)/100)}</b></div>`).join('')}</div><div style="height:80px"></div></main>`+navBar()};

/* ---- شاشة البيع: وقود بس ---- */
A.fxsell=d=>{ui.fxm=d.v;if(tab!=='pos'){A.tab({v:'pos'})}else render()};
const fxm=()=>isW()&&ui.fxm==='debt'&&!can('debt')?'sham':ui.fxm||(can('debt')?'debt':'sham');
function vSell(){const fu=DB.products.filter(p=>p.fuel),c=carts.sale,o=(DB.fshifts||[]).find(s=>!s.end),st=o?o.start:new Date().setHours(0,0,0,0),L=DB.sales.filter(s=>!s.fsh&&s.t>=st).slice(0,30),m=fxm();
 return head('بيع وقود',isW()?who():rateChip())+`<main class="main fz">${licBanner()}${seg('fxm',m,[...(can('debt')?[['debt','دين']]:[]),['sham','شام كاش'],['cash','كاش']])}<p class="note">${m==='cash'?'الكاش العادي بينحسب من العدادات وقت تسكير الوردية. استعمل هالزر بس إذا الزبون بدو فاتورة.':m==='debt'?'اختار الوقود واكتب المبلغ أو اللترات، وبعدها اسم الزبون.':'اختار الوقود واكتب المبلغ أو اللترات.'}</p>
 <div class="g2">${fu.map(p=>`<button class="card" data-a="fbuy" data-id="${p.id}" style="margin:0;text-align:center;padding:18px 10px;border:2px solid var(--line)"><b style="font-size:17px;display:block">${esc(p.name)}</b><small>${money(Math.round(conv(p.price,p.cur,S().cur)*100)/100)} للتر</small></button>`).join('')||empty('box','ما في أنواع وقود لسا')}</div>
 ${c.length?`<div class="card mt"><b>الفاتورة</b>${c.map((i,k)=>`<div class="kv"><span>${esc(i.name)}</span><b class="num">${money(roundM(i.price*i.qty))} <button class="ib sm bad" data-a="fxrm" data-v="${k}" aria-label="حذف">${ic('trash')}</button></b></div>`).join('')}<div class="tag lg mt" style="display:flex;justify-content:space-between;padding:10px 12px"><span>المجموع</span><span>${money(cartTotal(c))}</span></div><button class="btn pri wide mt" style="min-height:52px" data-a="fxpay">${m==='debt'?'تسجيل الدين':m==='sham'?'قبض شام كاش':'قبض كاش'}</button></div>`:''}
 <h2 class="sec">${o?'بيع هالوردية':'بيع اليوم'}</h2>${L.length?L.map(s=>`<button class="li" data-a="sale" data-id="${s.id}"><div class="gr"><b>${esc(s.items.map(i=>i.name).join('، '))}</b><small>${dt(s.t)}${s.cid&&custById(s.cid)?' · '+esc(custById(s.cid).name):''}</small></div><b class="num">${money(s.total,s.cur)}</b><span class="badge ${s.remaining>0?'out':'ok'}">${s.remaining>0?'دين':s.method==='sham'?'شام':'كاش'}</span></button>`).join(''):'<p class="note">ما في بيع مسجّل.</p>'}<div style="height:80px"></div></main>`+navBar()}
A.fxm=d=>{ui.fxm=d.v;render()};A.fxrm=d=>{carts.sale.splice(+d.v,1);render()};
A.fxpay=()=>{const m=fxm();A.checkout({});if(!ui.pay||!(topE()&&topE().name==='pay'))return;ui.pay.method=m;if(m==='debt')ui.pay.paid=0;render()};
{const f=vPos;vPos=function(){if(!goods()||isW()&&!goods())return vSell();const P0=DB.products,C0=DB.cats;DB.cats=C0.filter(c=>c!=='محروقات');try{return f()}finally{DB.products=P0;DB.cats=C0}}}
{const f=vInv;vInv=function(){const P0=DB.products,C0=DB.cats;DB.products=P0.filter(p=>!p.fuel);DB.cats=C0.filter(c=>c!=='محروقات');try{return f()}finally{DB.products=P0;DB.cats=C0}}}

/* ---- قفل شغلات الإدارة عن العامل ---- */
const W_LOCK={fform:'تعديل الوقود',ffsave:'تعديل الوقود',ffdel:'حذف وقود',fprice:'تغيير السعر',fpsave:'تغيير السعر',fdel:'التوريد',fdsave:'التوريد',fdip:'قياس الخزان',fqsave:'قياس الخزان',fpadd:'المضخات',fusave:'المضخات',fudel:'المضخات',frepwa:'التقارير',fswa:'التقارير',demodel:'البيانات',delv:'السندات',vnew:'السندات'};
for(const k in W_LOCK)if(A[k]){const f=A[k];A[k]=(d,el,e)=>{if(!isW())return f(d,el,e);if(k==='fswa'&&!el)return;logA(`محاولة بدون صلاحية (${W_LOCK[k]}): ${curUserName()}`);toast('هالشغلة لصاحب المحطة بس')}}
{const f=A.open;if(f)A.open=(d,el,e)=>isW()&&!['act','cust','printer'].includes(d.v)?toast('هالشغلة لصاحب المحطة بس'):f(d,el,e)}
{const f=A.tab;A.tab=(d,el,e)=>{if(isW()&&!X_NAV().some(n=>n[0]===d.v))return toast('هالشغلة لصاحب المحطة بس');return f(d,el,e)}}
/* العامل ما بيشوف المطلوب قبل ما يكتب المبلغ اللي معو */
{const f=SH.fsclose;SH.fsclose=p=>{const h=f(p);return isW()?h.replace(/<div id="fsprev"[\s\S]*?(?=<button class="btn pri wide" data-a="fscsave")/,'<p class="note">عدّ المصاري اللي معك واكتبها متل ما هي. النتيجة بتوصل لصاحب المحطة.</p>'):h}}
{const f=A.fscsave;A.fscsave=(d,el,e)=>{if(isW()&&val('fc_s')===''&&val('fc_u')==='')return toast('اكتب المبلغ اللي معك');if(isW())ui.fsdw='loss';return f(d,el,e)}}
/* رقم الوردية باسم العامل اللي داخل */
{const f=SH.fsopen;SH.fsopen=p=>{const h=f(p);return isW()?h.replace(/<input id="fs_w"/,'<input id="fs_w" readonly'):h}}
{const f=A.saveuser;A.saveuser=(d,el,e)=>{const n=S().users.length;f(d,el,e);if(S().users.length>n||d.id){S().askUser=S().users.some(u=>u.role!=='admin');save();if(!ownerPinSet())toast('اعمل كمان رمز إلك كمدير، مشان العامل ما يفتح الإدارة',6000)}}}
/* وقت ما يفتح البرنامج وفي عامل: لازم حدا يدخل برمزو */
{const f=render;let g=0;render=function(){if(!g&&!isMon()){const t=isW();if(t&&!X_NAV().some(n=>n[0]===tab))tab='fuel'}f.apply(this,arguments);try{tidy()}catch(e){}}}

/* ---- موبايل الإدارة وموبايل العامل ---- */
P.fxdev=()=>{const m=isMon();return head('موبايل الإدارة وموبايل العامل','',true)+`<main class="main">${m?`<div class="card"><b>هاد موبايل الإدارة</b><p class="note">بيشوف كل شي من المحطة، وما بيقدر يغيّر شي.</p></div>`:`<div class="card"><b>1. موبايل العامل (بالمحطة)</b><p class="note">هاد الجهاز اللي بينكتب عليه الشغل. اعمل رمز إلك كمدير، ورمز للعامل.</p>${S().users.length?S().users.map(u=>`<button class="li" data-a="opensheet" data-v="userform" data-id="${u.id}"><div class="gr"><b>${esc(u.name)}</b><small>${u.role==='admin'?'إدارة: كل شي':'عامل: وردية وبيع بس'}</small></div>${ic('edit')}</button>`).join(''):''}<button class="btn pri wide mt" data-a="fxuser" data-v="${S().users.some(u=>u.role==='admin')?'cashier':'admin'}">${ic('plus')} ${S().users.some(u=>u.role==='admin')?'رمز للعامل':'رمز الإدارة (إلك)'}</button></div>
 <div class="card"><b>2. موبايلك (الإدارة)</b><p class="note">نزّل نفس البرنامج على موبايلك، واكبس «متابعة المحطة من هون»، واكتب هالرقمين:</p><div class="kv"><span>رقم الجهاز</span><b class="num">${esc(DB.lic.dev)}</b></div><div class="kv"><span>رمز الاسترجاع</span><b class="num">${esc(ckey())}</b></div><p class="note">بدها إنترنت على الجهازين. آخر إرسال: ${S().cloudAt?dt(S().cloudAt):'لسا ما انبعت'}</p><button class="btn ghost wide" data-a="fxup">إرسال البيانات هلق</button></div>`}</main>`};
A.fxuser=d=>{ui.urole=d.v;ui.uperm=null;open('userform',{},true)};
A.fxup=async()=>{if(!navigator.onLine)return toast('ما في إنترنت');toast('عم نبعت…');const r=await cloudUp(true);render();toast(r?'انبعتت البيانات':(S().cloudErr||'ما زبط الإرسال، جرّب كمان مرة'),5000)};
/* كل حركة مهمة بتنبعت لموبايل الإدارة خلال دقيقة */
let uT=0,uM=0;const upF=()=>{if(isMon()||S().cloud===false||typeof cloudUp!=='function')return;uM=Date.now();clearTimeout(uT);const go=()=>{if(!navigator.onLine){uT=setTimeout(go,60e3);return}const a=Date.now()-(S().cloudAt||0);if(a<60e3){uT=setTimeout(go,60e3-a+500);return}Promise.resolve(cloudUp(true)).catch(()=>{})};uT=setTimeout(go,8000)};
for(const k of ['fsosave','fscsave','fpsave','fdsave','fqsave','dosale','saveexp']){const f=A[k];if(f)A[k]=(...a)=>{const r=f(...a);upF();return r}}
{const f=A.monsave;if(f)A.monsave=async(...a)=>{await f(...a);if(isMon())setTimeout(()=>{tab='fuel';render()},350)}}

/* ---- تنظيف: كل شي ما إلو علاقة بمحطة وقود بيختفي ---- */
const HIDE_ACC=['quotes','offers','pcount','stores','assets','tmpl'],SETC_GOODS=['شاشة البيع','المنتجات','استيراد المخزون من ملف'],SETC_OUT=['نقل البيانات لجهاز تاني','الخصم','الكاشيرية'],W2=[['الكاشيرية','العمال'],['كاشيرية','عمال'],['الكاشير','العامل'],['كاشير','عامل'],['المحل','المحطة'],['أقساط مستحقة، مواد قربت تخلص، سيارات بدها تذكير، صلاحيات، إغلاق الصندوق','خزان قرّب يخلص، ديون متأخرة، إغلاق الصندوق']];
function words(r){const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){let t=n.nodeValue;if(!t.trim())continue;const st=S().store;if(st&&t.trim()===st)continue;for(const [a,b] of W2)if(t.includes(a))t=t.split(a).join(b);if(t!==n.nodeValue)n.nodeValue=t}r.querySelectorAll('[placeholder]').forEach(e=>{const p=e.placeholder;for(const [a,b] of W2)if(p.includes(a))e.placeholder=p.split(a).join(b)})}
function tidy(){const r=document.getElementById('app')||document.body,q=s=>[...r.querySelectorAll(s)];
 if(tab==='acc'&&!adv())q('.accg [data-a=accgo]').forEach(b=>{if(HIDE_ACC.includes(b.dataset.v)||(b.dataset.v==='partners'&&!DB.partners.length&&!adv()))b.remove()});
 if(tab==='sales')q('[data-a=stab]').forEach(b=>{if(/الضيافة/.test(b.textContent)||(!goods()&&/المواد المباعة/.test(b.textContent)))b.remove()});
 if(tab==='set'){q('.main .card').forEach(c=>{const h=c.querySelector('h3');if(!h)return;const t=h.textContent.trim();if(SETC_OUT.includes(t)||(!goods()&&SETC_GOODS.includes(t)))c.remove()});q('.main [data-a=mealopen]').forEach(b=>b.remove())}
 q('.sheet [data-a=mealopen]').forEach(b=>b.remove());q('.nolc').forEach(b=>b.remove());
 if(isW())q('.sheet [data-a=refund],.main [data-a=hidestats]').forEach(b=>{if(!can('refund'))b.remove()});words(r)}
{const f=setView;setView=function(){const h=f();if(isMon())return h.replace(/(<main class="main">)/,`$1<button class="btn pri wide" style="margin-bottom:12px" data-a="monsync">تحديث البيانات هلق</button>`);
 const c=`<div class="card"><h3>المحطة</h3>${opt('عنا زيوت أو بضاعة للبيع','إذا مطفي، البرنامج للوقود بس',sw(goods(),'fxt','goods'))}${opt('محاسبة متقدمة','شركاء، أصول ثابتة، مستودعات، عروض أسعار',sw(adv(),'fxt','adv'))}<button class="btn ghost wide mt" data-a="open" data-v="fxdev">${ic('user')} موبايل الإدارة وموبايل العامل</button></div>`;return h.replace('<main class="main">','<main class="main">'+c)}}
A.fxt=d=>{const k=d.k||d.v;FXS()[k]=k==='goods'?!goods():!adv();save();render()};
{const f=seed;seed=function(k){f(k);DB.products=DB.products.filter(p=>p.fuel);DB.cats=['محروقات'];FXS().goods=false}}
}
/* نهاية p52 */
