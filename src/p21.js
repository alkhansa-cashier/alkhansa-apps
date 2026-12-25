/* ============ p21: سجل السيارات (مراكز تبديل الزيت) — يشتغل بس إذا انفتح من الإعدادات ============ */
if(KIND==='shop'&&!LITE){
const CL=()=>S().carlog===true;
const cars=()=>DB.cars||(DB.cars=[]),svcs=()=>DB.svcs||(DB.svcs=[]);
const plateN=s=>toLatin(String(s||'')).replace(/[\s\-_.\/]/g,'').toUpperCase();
const carById=id=>cars().find(c=>c.id===id);
const carSv=id=>svcs().filter(s=>s.car===id).sort((a,b)=>b.t-a.t);
const kmF=n=>n>0?fmt(n)+' كم':'—';
const daysAgo=t=>{const d=Math.floor((Date.now()-t)/864e5);return d<=0?'اليوم':d===1?'مبارح':'من '+d+' يوم'};

/* زر بالشاشة الرئيسية + بلاطة بالحسابات */
{const f=vPos;vPos=function(){const h=f();if(!CL()||h.includes('data-v="cars"'))return h;return h.replace('<div class="hr">','<div class="hr"><button class="ib" data-a="open" data-v="cars" title="سجل السيارات" aria-label="سجل السيارات" style="font-size:20px">🚗</button>')}}
if(typeof vAcc==='function'){const f=vAcc;vAcc=function(){const h=f();if(!CL())return h;return h.replace('<div style="height:80px"></div></main>',`<button class="big mt" style="width:100%;background:var(--card);color:var(--txt);border:1px solid var(--line);align-items:center" data-a="open" data-v="cars"><span style="font-size:22px">🚗</span><b style="font-size:15px">سجل السيارات وتبديل الزيت</b></button><div style="height:80px"></div></main>`)}}

/* ============ قائمة السيارات ============ */
P.cars=()=>{const q=norm(ui.crq||''),qp=plateN(ui.crq||'');
 let l=cars().map(c=>[c,carSv(c.id)[0]]);
 if(q)l=l.filter(([c])=>plateN(c.plate).includes(qp)||norm(c.model||'').includes(q)||norm(c.name||'').includes(q)||String(c.phone||'').includes(toLatin(ui.crq)));
 l.sort((a,b)=>((b[1]||{}).t||b[0].t)-((a[1]||{}).t||a[0].t));
 const m0=(()=>{const d=new Date();d.setDate(1);d.setHours(0,0,0,0);return d.getTime()})(),mN=svcs().filter(s=>s.t>=m0).length;
 return head('سجل السيارات','',true)+`<main class="main">
 <div class="g2 accg">${kpi('عدد السيارات',fmt(cars().length))}${kpi('تبديلات هالشهر',fmt(mN))}</div>
 <button class="btn pri wide mt" data-a="crnew">${ic('plus')} تسجيل تبديل زيت</button>
 <div class="srch mt">${ic('search')}<input data-i="crq" value="${esc(ui.crq||'')}" placeholder="ابحث برقم السيارة أو اسم الزبون أو رقمو"></div>
 <div id="crlist">${crList(l)}</div><div style="height:60px"></div></main>`};
function crList(l){if(!l.length)return cars().length?empty('search','ما في سيارة بهالبحث',''):empty('box','لسا ما في سيارات','سجّل أول تبديل زيت من الزر فوق');
 return l.slice(0,300).map(([c,s])=>`<div style="display:flex;gap:8px;align-items:stretch"><button class="li" data-a="open" data-v="car" data-id="${c.id}" style="flex:1;min-width:0"><span class="av">🚗</span><div class="gr"><b>${esc(c.plate)}${c.model?' · '+esc(c.model):''}</b><small>${esc(c.name||'')}${c.phone?' · '+esc(c.phone):''}</small><small>${s?`آخر تبديل ${daysAgo(s.t)} · ${esc(s.oil||'')}${s.next?' · الجاي عند '+kmF(s.next):''}`:'ما في تبديلات'}</small></div></button><button class="btn wa" data-a="crwl" data-id="${c.id}" aria-label="واتساب" title="إرسال واتساب" style="flex:0 0 auto;margin:6px 0;padding:0 16px;${c.phone?'':'opacity:.45'}">${ic('wa')}</button></div>`).join('')}
A.crwl=d=>{const c=(DB.cars||[]).find(x=>x.id===d.id);if(!c)return;if(!c.phone)return toast('ما في رقم لهالسيارة، ضيفو من صفحة السيارة');const s=carSv(c.id)[0];if(s){openWA(c.phone,waTxt(c,s));s.rem=Date.now();logA('واتساب سيارة: '+c.plate);flush()}else openWA(c.phone,`مرحباً ${c.name||''} 🌹\n${S().store||''}`)}
IN.crq=v=>{ui.crq=v;const q=norm(v),qp=plateN(v);let l=cars().map(c=>[c,carSv(c.id)[0]]);if(q)l=l.filter(([c])=>plateN(c.plate).includes(qp)||norm(c.model||'').includes(q)||norm(c.name||'').includes(q)||String(c.phone||'').includes(toLatin(v)));l.sort((a,b)=>((b[1]||{}).t||b[0].t)-((a[1]||{}).t||a[0].t));const e=$('#crlist');if(e)e.innerHTML=crList(l)};

/* ============ صفحة السيارة ============ */
P.car=p=>{const c=carById(p.id);if(!c)return head('سيارة','',true)+'<main class="main"></main>';const l=carSv(c.id),s=l[0];
 return head(c.plate,'',true)+`<main class="main">
 <div class="card"><div class="kv"><span>رقم السيارة</span><b>${esc(c.plate)}</b></div>${c.model?`<div class="kv"><span>نوع السيارة</span><b>${esc(c.model)}</b></div>`:''}
 <div class="kv"><span>صاحبها</span><b>${esc(c.name||'—')}</b></div>${c.phone?`<div class="kv"><span>الهاتف</span><b>${esc(c.phone)}</b></div>`:''}
 ${s?`<div class="tag lg mt" style="display:flex;justify-content:space-between;padding:12px"><span>التبديل الجاي</span><span>${kmF(s.next)}</span></div>`:''}</div>
 <button class="btn pri wide" data-a="crnew" data-id="${c.id}">${ic('plus')} تبديل زيت جديد</button>
 <div class="g2 mt">${c.phone&&s?`<button class="btn wa" data-a="crwa" data-id="${c.id}">${ic('wa')} تذكير واتساب</button>`:''}<button class="btn ghost" data-a="credit" data-id="${c.id}">✏️ تعديل البيانات</button></div>
 <h2 class="sec">سجل التبديلات</h2>${l.length?l.map(x=>`<div class="li"><div class="gr"><b>${esc(x.oil||'زيت')}${x.qty?' · '+fq(x.qty)+' لتر':''}</b><small>${dt(x.t)} · العداد ${kmF(x.km)}${x.next?' · الجاي '+kmF(x.next):''}</small>${x.filt&&x.filt.length?`<small>الخدمات: ${esc(x.filt.join('، '))}</small>`:''}${x.note?`<small>${esc(x.note)}</small>`:''}${x.by?`<small>${esc(x.by)}</small>`:''}</div>${monOn()?'':`<button class="ib sm" data-a="crdel" data-id="${x.id}" aria-label="حذف">${ic('trash')}</button>`}</div>`).join(''):empty('box','ما في تبديلات','')}
 <div style="height:40px"></div></main>`};

/* ============ نموذج تبديل الزيت ============ */
const FILT=()=>S().csvc||['فلتر زيت','فلتر هوا','فلتر مكيف','فلتر مازوت','فلاش محرك'];
A.crnew=d=>{const c=d&&d.id&&carById(d.id),s=c&&carSv(c.id)[0];ui.cr={car:c?c.id:'',plate:c?c.plate:'',model:c?c.model||'':'',name:c?c.name||'':'',phone:c?c.phone||'':'',km:'',oil:s?s.oil||'':'',qty:s&&s.qty?String(s.qty):'',filt:['فلتر زيت'],int:String(S().clkm||5000),note:'',oq:''};open('crf',{},true)};
SH.crf=()=>{const f=ui.cr,ol=f.oq?pSort(DB.products.filter(p=>pMatch(p,norm(f.oq))),norm(f.oq)).slice(0,6):[];const nx=num(f.km)>0?num(f.km)+num(f.int):0;
 return `<h3>${f.car?'تبديل زيت · '+esc(f.plate):'تسجيل تبديل زيت'}</h3>
 ${f.car?'':`<div class="g2"><label class="f" style="margin:0">رقم السيارة *<input data-i="crv" data-k="plate" value="${esc(f.plate)}" placeholder="مثلاً: 123456 حلب" data-focus></label><label class="f" style="margin:0">نوع السيارة<input data-i="crv" data-k="model" value="${esc(f.model)}" placeholder="كيا ريو 2012"></label></div>
 <div class="g2"><label class="f" style="margin:6px 0 0">اسم صاحبها<input data-i="crv" data-k="name" value="${esc(f.name)}"></label><label class="f" style="margin:6px 0 0">الهاتف<input data-i="crv" data-k="phone" inputmode="tel" value="${esc(f.phone)}"></label></div>
 <p class="note" id="crhint"></p>`}
 <div class="g2"><label class="f" style="margin:6px 0 0">عداد السيارة هلأ (كم)<input data-i="crv" data-k="km" inputmode="numeric" value="${esc(f.km)}"${f.car?' data-focus':''}></label><label class="f" style="margin:6px 0 0">التبديل الجاي بعد (كم)<input data-i="crv" data-k="int" inputmode="numeric" value="${esc(f.int)}"></label></div>
 <p class="note" id="crnext">${nx?'التبديل الجاي عند: <b>'+kmF(nx)+'</b>':''}</p><label class="f" style="margin:0">أو بعد كم شهر (للتذكير)<input data-i="crv" data-k="mon" inputmode="numeric" value="${esc(f.mon||String(S().clmon||3))}"></label>
 <div class="g2" style="grid-template-columns:2fr 1fr"><label class="f" style="margin:0">نوع الزيت<input id="cr_oil" data-i="crv" data-k="oil" value="${esc(f.oil)}" placeholder="مثلاً: ماتريكس 5W-30"></label><label class="f" style="margin:0">الكمية (لتر)<input data-i="crv" data-k="qty" inputmode="decimal" value="${esc(f.qty)}" placeholder="4.5"></label></div>
 <input class="inp mt" data-i="croq" value="${esc(f.oq)}" placeholder="أو اختار الزيت من المخزن…"><div id="crol">${crOl(ol)}</div>
 <p class="note" style="margin:10px 0 4px"><b>الخدمات</b> (فلاتر، فلاش محرك…)</p><div class="chips" style="flex-wrap:wrap">${FILT().map(x=>`<button class="chip ${f.filt.includes(x)?'on':''}" data-a="crfl" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div><div class="frow" style="margin-top:6px"><input class="inp" id="cr_ns" placeholder="خدمة جديدة (مثلاً: تغيير بواجي)" style="margin:0"><button class="btn sm ghost" data-a="crns">${ic('plus')} إضافة</button></div>
 <label class="f">ملاحظة<input data-i="crv" data-k="note" value="${esc(f.note)}" placeholder="اختياري"></label>
 <p class="note">هاد سجل بس: البيع والمخزون من شاشة البيع متل العادة.</p>
 <button class="btn pri wide" data-a="crsave">${ic('check')} حفظ</button>`};
const crOl=l=>l.map(p=>`<button class="li" data-a="crop" data-id="${p.id}" style="margin:4px 0"><div class="gr"><b>${esc(p.name)}</b></div></button>`).join('');
IN.crv=(v,el)=>{const f=ui.cr,k=el.dataset.k;f[k]=v;
 if(k==='km'||k==='int'){const nx=num(f.km)>0?num(f.km)+num(f.int):0,e=$('#crnext');if(e)e.innerHTML=nx?'التبديل الجاي عند: <b>'+kmF(nx)+'</b>':''}
 if(k==='plate'){const c=cars().find(x=>plateN(x.plate)===plateN(v)&&plateN(v)),e=$('#crhint');if(e)e.innerHTML=c?`هالسيارة مسجّلة (${esc(c.name||'')} ${esc(c.model||'')}) <button class="btn sm ghost" data-a="crpick" data-id="${c.id}">استعملها</button>`:''}};
IN.croq=v=>{ui.cr.oq=v;const l=v?pSort(DB.products.filter(p=>pMatch(p,norm(v))),norm(v)).slice(0,6):[],e=$('#crol');if(e)e.innerHTML=crOl(l)};
A.crop=d=>{const p=prodById(d.id);if(!p)return;ui.cr.oil=p.name;ui.cr.oq='';render()};
A.crfl=d=>{const f=ui.cr,i=f.filt.indexOf(d.v);if(i<0)f.filt.push(d.v);else f.filt.splice(i,1);render()};
A.crpick=d=>{const c=carById(d.id);if(!c)return;const s=carSv(c.id)[0];Object.assign(ui.cr,{car:c.id,plate:c.plate,model:c.model||'',name:c.name||'',phone:c.phone||''});if(s&&!ui.cr.oil){ui.cr.oil=s.oil||'';ui.cr.qty=s.qty?String(s.qty):''}render()};
A.crsave=()=>{const f=ui.cr;let c=f.car&&carById(f.car);const t=Date.now();
 if(!c){const pl=f.plate.trim();if(!plateN(pl))return toast('اكتب رقم السيارة');c=cars().find(x=>plateN(x.plate)===plateN(pl));
  if(!c){c={id:uid(),plate:pl,model:f.model.trim(),name:f.name.trim(),phone:toLatin(f.phone).trim(),t};cars().push(c)}
  else{if(f.model.trim())c.model=f.model.trim();if(f.name.trim())c.name=f.name.trim();if(f.phone.trim())c.phone=toLatin(f.phone).trim()}}
 const km=num(f.km),iv=num(f.int);if(iv>0)S().clkm=iv;
 const mo=num(f.mon||S().clmon||3);if(mo>0)S().clmon=mo;svcs().push({id:uid(),car:c.id,t,nextT:mo>0?t+mo*30*864e5:0,km,next:km>0&&iv>0?km+iv:0,oil:f.oil.trim(),qty:num(f.qty),filt:f.filt.slice(),note:f.note.trim(),by:curUserName()});
 logA(`تبديل زيت: ${c.plate}${f.oil?' · '+f.oil.trim():''}`);flush();ui.cr=null;
 const below=stack[stack.length-2];if(below&&below.name==='car'&&below.p.id===c.id)back();else swap('car',{id:c.id});toast('انحفظ ✅')};
A.credit=d=>{const c=carById(d.id);if(!c)return;ui.ce={id:c.id,plate:c.plate,model:c.model||'',name:c.name||'',phone:c.phone||''};open('cre',{},true)};
SH.cre=()=>{const f=ui.ce;return `<h3>بيانات السيارة</h3><label class="f">رقم السيارة<input id="ce_p" value="${esc(f.plate)}"></label><label class="f">نوع السيارة<input id="ce_m" value="${esc(f.model)}"></label><label class="f">صاحبها<input id="ce_n" value="${esc(f.name)}"></label><label class="f">الهاتف<input id="ce_t" inputmode="tel" value="${esc(f.phone)}"></label>
 <button class="btn pri wide" data-a="cesave">${ic('check')} حفظ</button>${monOn()?'':`<button class="btn ghost bad wide mt" data-a="cedel">${ic('trash')} حذف السيارة وسجلها</button>`}`};
A.cesave=()=>{const c=carById(ui.ce.id);if(!c)return;const pl=val('ce_p');if(!plateN(pl))return toast('اكتب رقم السيارة');c.plate=pl;c.model=val('ce_m');c.name=val('ce_n');c.phone=toLatin(val('ce_t'));flush();back();toast('انحفظ ✅')};
A.cedel=()=>{const c=carById(ui.ce.id);if(!c)return;guardPin(()=>ask(`حذف السيارة ${c.plate} مع كل سجلها؟`,'حذف',()=>{DB.cars=cars().filter(x=>x.id!==c.id);DB.svcs=svcs().filter(s=>s.car!==c.id);logA('حذف سيارة '+c.plate);flush();back(null,2);toast('انحذفت')}))};
A.crdel=d=>{const s=svcs().find(x=>x.id===d.id);if(!s)return;guardPin(()=>ask('حذف هالتبديل من السجل؟','حذف',()=>{DB.svcs=svcs().filter(x=>x.id!==s.id);flush();render()}))};
A.crwa=d=>{const c=carById(d.id),s=c&&carSv(c.id)[0];if(!c||!s)return;
 openWA(c.phone,`مرحبا ${c.name||''} 🌟\nمعك ${S().store||APPNAME}\nسيارتك ${c.plate}${c.model?' ('+c.model+')':''}\nآخر تبديل زيت: ${isoD(s.t)}${s.km?' على عداد '+fmt(s.km)+' كم':''}${s.oil?'\nالزيت: '+s.oil:''}${s.next?'\nالتبديل الجاي عند عداد: '+fmt(s.next)+' كم':''}\nمنتشرف بزيارتك 🙏`)};

/* ============ الإعدادات ============ */
{const f=setView;setView=function(){const h=f(),s=S();if(S().biz!=='oil')return h;
 const c=card('سجل السيارات','لمراكز تبديل الزيت: رقم السيارة، العداد، نوع الزيت، والتبديل الجاي',`${opt('تفعيل سجل السيارات','بيطلع زر 🚗 فوق بشاشة البيع',sw(CL(),'tgcl','carlog'))}`);
 const mk='<div class="card"><h3>الدعم الفني</h3>';return h.includes(mk)?h.replace(mk,c+mk):h+c}}
A.tgcl=()=>{S().carlog=!CL();save();render()};
}
/* نهاية p21.js */
/* ============ تعديل اسم القسم (بينتقل لكل منتجاتو) ============ */
A.rencat=d=>{ui.rc={old:d.v};open('rencat',{},true)};
SH.rencat=()=>{const o=ui.rc||{old:''},n=DB.products.filter(p=>p.cat===o.old).length;return `<h3>تعديل اسم القسم</h3><p class="note">القسم: <b>${esc(o.old)}</b> · ${n} منتج</p>
 <label class="f">الاسم الجديد<input id="rc_n" value="${esc(o.old)}" data-focus></label><p class="note">المنتجات كلها بتنتقل للاسم الجديد لحالها. وإذا كتبت اسم قسم موجود، بيندمجو القسمين.</p>
 <button class="btn pri wide" data-a="rcsave">${ic('check')} حفظ</button>`};
A.rcsave=()=>{const o=ui.rc;if(!o)return;const nw=val('rc_n');if(!nw)return toast('اكتب اسم القسم');if(nw===o.old)return back();
 let n=0;for(const p of DB.products)if(p.cat===o.old){p.cat=nw;n++}
 const i=DB.cats.indexOf(o.old);if(DB.cats.includes(nw))DB.cats=DB.cats.filter(c=>c!==o.old);else if(i>=0)DB.cats[i]=nw;else DB.cats.push(nw);
 for(const k of (S().kst||[]))if(Array.isArray(k.cats))k.cats=[...new Set(k.cats.map(c=>c===o.old?nw:c))];
 if(ui.inv&&ui.inv.cat===o.old)ui.inv.cat=nw;if(ui.pk&&ui.pk.cat===o.old)ui.pk.cat=nw;
 logA(`تعديل اسم القسم: ${o.old} ← ${nw} (${n} منتج)`);ui.rc=null;flush();back();toast(`تم ✅ انتقل ${n} منتج لـ "${nw}"`)};
/* ============ فتح جالون / عبوة: بينقص عبوة مسكّرة وبيزيد لترات (أو قطع) عالفرط ============ */
if(KIND==='shop'&&!LITE){
const OG=()=>S().opengal===true;
const opens=()=>DB.opens||(DB.opens=[]);
const numIn=s=>{const m=toLatin(String(s||'')).match(/(\d+(?:\.\d+)?)\s*(?:لتر|ل\b|L\b|l\b|ليتر|كغ|كيلو)/);return m?+m[1]:0};
{const f=vPos;vPos=function(){const h=f();if(!OG()||h.includes('data-a="ogopen"'))return h;return h.replace('<div class="hr">','<div class="hr"><button class="ib" data-a="ogopen" title="فتح جالون" aria-label="فتح جالون" style="font-size:20px">🛢️</button>')}}
if(typeof vInv==='function'){const f=vInv;vInv=function(){const h=f();if(!OG())return h;return h.replace('<main class="main">','<main class="main"><button class="btn ghost wide" data-a="ogopen" style="margin-bottom:10px">🛢️ فتح جالون (من المسكّر للفرط)</button>')}}
A.ogopen=()=>{ui.og={g:'',to:'',n:'',q:'1',gq:'',tq:''};open('ogf',{},true)};
const ogPl=(q,a)=>{const l=q?pSort(DB.products.filter(p=>pMatch(p,norm(q))),norm(q)).slice(0,6):DB.products.filter(p=>p.opn).slice(0,8);return l.map(p=>`<button class="li" data-a="${a}" data-id="${p.id}" style="margin:4px 0"><div class="gr"><b>${esc(p.name)}</b><small>${p.track?'بالمخزون: '+fq(p.stock):'بدون مخزون'}${p.opn&&a==='ogg'?' · بيفتح على '+esc((prodById(p.opn.to)||{}).name||'')+' ('+fq(p.opn.n)+')':''}</small></div></button>`).join('')};
SH.ogf=()=>{const o=ui.og,g=o.g&&prodById(o.g),t=o.to&&prodById(o.to),n=num(o.n),q=Math.max(1,Math.round(num(o.q)||1));
 return `<h3>🛢️ فتح جالون</h3><p class="note" style="margin-top:0">بينقص الجالون المسكّر من المخزون، وبيزيد اللترات على الزيت الفرط.</p>
 <p class="note" style="margin:8px 0 4px"><b>١. الجالون المسكّر اللي فتحتو</b></p>
 ${g?`<div class="li" style="margin:0"><div class="gr"><b>${esc(g.name)}</b><small>بالمخزون: ${g.track?fq(g.stock):'—'}</small></div><button class="btn sm ghost" data-a="ogx" data-v="g">تغيير</button></div>`:`<input class="inp" data-i="ogq" data-k="gq" value="${esc(o.gq)}" placeholder="ابحث: جالون 10، ماتريكس…" data-focus><div id="ogl_gq">${ogPl(o.gq,'ogg')}</div>`}
 ${g?`<p class="note" style="margin:12px 0 4px"><b>٢. بينزل على (الزيت الفرط)</b></p>
 ${t?`<div class="li" style="margin:0"><div class="gr"><b>${esc(t.name)}</b><small>بالمخزون: ${t.track?fq(t.stock):'—'}</small></div><button class="btn sm ghost" data-a="ogx" data-v="to">تغيير</button></div>`:`<input class="inp" data-i="ogq" data-k="tq" value="${esc(o.tq)}" placeholder="ابحث عن منتج الفرط (باللتر)…"><div id="ogl_tq">${ogPl(o.tq,'ogt')}</div><button class="btn ghost wide mt" data-a="ognew">${ic('plus')} اعمل منتج فرط جديد: «${esc(g.name.replace(/(جالون|عبوة|علبة|برميل)\s*\d*(\.\d+)?\s*(لتر|ليتر)?|\d+(\.\d+)?\s*(لتر|ليتر)/g,'').replace(/\s+/g,' ').trim()||g.name)} فرط»</button>`}
 <div class="g2 mt"><label class="f" style="margin:0">كم لتر بالجالون؟<input data-i="ogv" data-k="n" inputmode="decimal" value="${esc(o.n)}" placeholder="10"></label><label class="f" style="margin:0">كم جالون فتحت؟<input data-i="ogv" data-k="q" inputmode="numeric" value="${esc(o.q)}"></label></div>
 <p class="note" id="ogsum">${t&&n>0?ogSum(g,t,n,q):''}</p>
 <button class="btn pri wide" data-a="ogsave">${ic('check')} فتح</button>`:''}
 ${opens().length?`<h2 class="sec">آخر الفتحات</h2>${opens().slice(0,8).map(x=>{const a=prodById(x.from)||{name:x.fn},b=prodById(x.to)||{name:x.tn};return `<div class="li"><div class="gr"><b>${fq(x.q)} × ${esc(a.name||'')}</b><small>${dt(x.t)} · +${fq(r3(x.q*x.n))} على ${esc(b.name||'')}${x.by?' · '+esc(x.by):''}</small></div>${monOn()?'':`<button class="ib sm" data-a="ogundo" data-id="${x.id}" aria-label="تراجع">↩️</button>`}</div>`}).join('')}`:''}`};
function ogSum(g,t,n,q){const tot=r3(n*q);return `${esc(g.name)}: ${g.track?fq(g.stock)+' ← <b>'+fq(r3(g.stock-q))+'</b>':'−'+q}<br>${esc(t.name)}: ${t.track?fq(t.stock)+' ← <b>'+fq(r3(t.stock+tot))+'</b>':'+'+fq(tot)}`}
IN.ogq=(v,el)=>{const k=el.dataset.k;ui.og[k]=v;const e=$('#ogl_'+k);if(e)e.innerHTML=ogPl(v,k==='gq'?'ogg':'ogt')};
IN.ogv=(v,el)=>{ui.og[el.dataset.k]=v;const o=ui.og,g=prodById(o.g),t=prodById(o.to),e=$('#ogsum');if(e)e.innerHTML=g&&t&&num(o.n)>0?ogSum(g,t,num(o.n),Math.max(1,Math.round(num(o.q)||1))):''};
A.ogg=d=>{const p=prodById(d.id);if(!p)return;const o=ui.og;o.g=p.id;o.gq='';if(p.opn&&prodById(p.opn.to)){o.to=p.opn.to;o.n=String(p.opn.n)}else{o.to='';o.n=numIn(p.name)?String(numIn(p.name)):''}render()};
A.ogt=d=>{ui.og.to=d.id;ui.og.tq='';render()};
A.ogx=d=>{const o=ui.og;if(d.v==='g'){o.g='';o.to='';o.n=''}else o.to='';render()};
A.ognew=()=>{const o=ui.og,g=prodById(o.g);if(!g)return;const nm=(g.name.replace(/(جالون|عبوة|علبة|برميل)\s*\d*(\.\d+)?\s*(لتر|ليتر)?|\d+(\.\d+)?\s*(لتر|ليتر)/g,'').replace(/\s+/g,' ').trim()||g.name)+' فرط';
 let t=DB.products.find(p=>p.name===nm);if(!t){const n=numIn(g.name)||num(o.n)||1;t={id:uid(),name:nm,barcode:'',price:roundM(curPrice(g)/n),cur:S().cur,cost:g.cost?Math.round(g.cost/n*100)/100:0,ccur:g.ccur||g.cur,track:true,stock:0,cat:g.cat||'',sold:0,t:Date.now()};
  t.barcode=typeof nextSku==='function'&&S().autoSku!==false?nextSku():'';DB.products.push(t);if(t.cat&&!DB.cats.includes(t.cat))DB.cats.push(t.cat);toast(`انعمل «${nm}» بسعر اللتر ${money(t.price)}، فيك تعدّلو من المخزون`,6000)}
 o.to=t.id;render()};
A.ogsave=()=>{const o=ui.og,g=prodById(o.g),t=prodById(o.to),n=num(o.n),q=Math.max(1,Math.round(num(o.q)||1));
 if(!g)return toast('اختار الجالون');if(!t)return toast('اختار منتج الفرط');if(g.id===t.id)return toast('الجالون والفرط لازم يكونو منتجين مختلفين');if(!(n>0))return toast('اكتب كم لتر بالجالون');
 if(g.track&&g.stock<q&&!ui.ogOk){return ask(`بالمخزون ${fq(g.stock)} بس من «${g.name}». بدك تكمّل؟`,'كمّل',()=>{ui.ogOk=1;A.ogsave();ui.ogOk=0})}
 if(g.track)g.stock=r3(g.stock-q);if(t.track)t.stock=r3(t.stock+n*q);else{t.track=true;t.stock=r3(n*q)}
 if(!t.cost&&g.cost){t.cost=Math.round(g.cost/n*100)/100;t.ccur=g.ccur||g.cur}
 g.opn={to:t.id,n};
 opens().unshift({id:uid(),t:Date.now(),from:g.id,fn:g.name,to:t.id,tn:t.name,q,n,by:curUserName()});if(opens().length>500)DB.opens.length=500;
 logA(`فتح ${q} × ${g.name} ← +${fq(r3(n*q))} ${t.name}`);flush();ui.og=null;back();toast(`تم ✅ ${t.name}: صار ${fq(t.stock)}`,5000)};
A.ogundo=d=>{const x=opens().find(y=>y.id===d.id);if(!x)return;guardPin(()=>ask('تراجع عن هالفتحة؟ بيرجع الجالون للمخزون وبتنقص اللترات.','تراجع',()=>{const g=prodById(x.from),t=prodById(x.to);if(g&&g.track)g.stock=r3(g.stock+x.q);if(t&&t.track)t.stock=r3(t.stock-x.q*x.n);DB.opens=opens().filter(y=>y.id!==x.id);logA(`تراجع عن فتح ${x.fn}`);flush();render()}))};
{const f=setView;setView=function(){const h=f();
 const c=card('فتح الجالونات','لمحلات الزيت وأي بضاعة بتنباع مسكّرة وفرط: الجالون المسكّر بينعدّ بالحبة، والفرط باللتر',`${opt('تفعيل «فتح جالون»','بيطلع زر 🛢️ فوق بشاشة البيع وبالمخزون',sw(OG(),'tgog','opengal'))}`);
 const mk='<div class="card"><h3>الدعم الفني</h3>';return h.includes(mk)?h.replace(mk,c+mk):h+c}}
A.tgog=()=>{S().opengal=!OG();save();render()};
}
/* نهاية فتح الجالونات */
/* ============ المخزون: عرض شبكة (3/4/5 بالسطر) أو قائمة ============ */
A.invview=()=>{const s=S(),big=innerWidth>=900,seq=big?[0,3,4,5,6]:[0,2,3,4],c=+s.invCols||0,i=seq.indexOf(c),n=seq[(i+1)%seq.length];s.invCols=n;save();toast(n?`عرض شبكة: ${n} بالسطر`:'عرض قائمة');render()};
/* ============ الكسور الصغيرة: الفرق البسيط بين المدفوع والإجمالي بيصير خصم (مراعاة) بكبسة ============ */
{const f=discAmt;discAmt=function(sub){const p=ui.pay||{};return Math.min(sub,roundM(f(sub)+(+p.rd||0)))}}
{const f=A.dosale;A.dosale=(d,el,e)=>{const pe=$('#paid');if(!pe||!ui.pay||ui.rdOk)return f(d,el,e);
 const t=payTotal(),paid=num(pe.value),diff=roundM(t-paid),cur=S().cur,lim=cur==='USD'?1:Math.max(150,t*0.01);
 if(paid>0&&diff>0&&diff<lim){ui.pay.paid=paid;return ask(`المدفوع ${money(paid)} والإجمالي ${money(t)}.\nالفرق ${money(diff)} بسيط، بدك تعتبرو خصم (مراعاة) وتسكّر الفاتورة؟`,'اعتبرو خصم',()=>{ui.pay.rd=roundM((+ui.pay.rd||0)+diff);ui.rdOk=true;try{render();A.dosale(d,el,e)}finally{ui.rdOk=false}})}
 return f(d,el,e)}}
/* ============ "اليوم" بيبلّش من ساعة بداية الدوام (للمطاعم يلي بتسهر بعد 12) ============ */
{const f=pStart;pStart=function(k){if(k!=='today')return f(k);const h=KIND==='rest'?(S().ohour==null?5:+S().ohour):(+S().dayH||0);if(!h)return f(k);
 const d=new Date();if(d.getHours()<h)d.setDate(d.getDate()-1);d.setHours(h,0,0,0);return d.getTime()}}
/* ============ العروض: سعر مخفّض أو هدية مجانية مع منتج (مثلاً: تغيير مجاني مع كل علبة زيت) ============ */
if(KIND==='shop'&&!LITE){
const gifts=()=>DB.gifts||(DB.gifts=[]);
const gOn=(g,n)=>(!g.from||g.from<=n)&&(!g.to||g.to>=n);
const giftOf=p=>{const n=Date.now();return p?gifts().find(g=>g.pid===p.id&&gOn(g,n)):null};
const pLbl=p=>`${esc(p.name)}`,pSub=p=>`${p.barcode?'كود '+esc(p.barcode)+' · ':''}${p.cat?esc(p.cat)+' · ':''}${money(pPrice(p))}`;
/* بند الهدية بيضاف لحالو بسعر صفر */
{const f=addCart;addCart=function(cn,p,q){const cart=carts[cn];const gl=cart.filter(x=>x.gift);gl.forEach(x=>{x._p=x.pid;x.pid='~'+x.pid});let it;try{it=f(cn,p,q)}finally{gl.forEach(x=>{x.pid=x._p;delete x._p})}
 try{const g=!it||it.gift?null:giftOf(p);if(g&&q>0){const gp=g.gid&&prodById(g.gid),add=r3((+g.q||1)*q);let gi=cart.find(x=>x.gift===g.id);
  if(gi)gi.qty=r3(gi.qty+add);else{gi={pid:gp?gp.id:'',name:'🎁 '+(gp?gp.name:g.gname||'هدية'),price:0,cost:gp?pCost(gp):0,qty:add,gift:g.id};cart.push(gi)}}}catch(e){}
 return it}}
/* شاشة العرض الجديد: نوعين + بحث بالاسم أو الكود */
SH.oform=()=>{const ty=ui.oty||'price',q=ui.oq||'',l=(q?pSort(DB.products.filter(p=>pMatch(p,norm(q))),norm(q)):DB.products).slice(0,30),sel=DB.products.find(p=>p.id===ui.opid);
 const gq=ui.ogq||'',gl=gq?pSort(DB.products.filter(p=>pMatch(p,norm(gq))&&p.id!==ui.opid),norm(gq)).slice(0,6):[],gs=ui.ogid&&prodById(ui.ogid);
 return `<h3>عرض جديد</h3>${seg('otype',ty,[['price','سعر مخفّض'],['gift','🎁 هدية مع المنتج']])}
 <p class="note" style="margin:8px 0 4px"><b>${ty==='gift'?'المنتج اللي عليه الهدية':'المنتج'}</b></p>
 ${sel?`<div class="li" style="margin:0"><div class="gr"><b>${pLbl(sel)}</b><small>${pSub(sel)}</small></div><button class="btn sm ghost" data-a="opick" data-id="">تغيير</button></div>`
 :`<div class="srch">${ic('search')}<input data-i="oqs" value="${esc(q)}" placeholder="ابحث بالاسم أو الكود أو القسم" data-focus></div><div id="oql">${l.map(p=>`<button class="li" data-a="opick" data-id="${p.id}" style="margin:4px 0"><div class="gr"><b>${pLbl(p)}</b><small>${pSub(p)}</small></div></button>`).join('')}</div>`}
 ${!sel?'':ty==='price'?`<label class="f">سعر العرض (${S().cur==='USD'?'دولار':'ليرة'})<input id="oprice" inputmode="decimal"></label><label class="f">لغاية تاريخ<input id="oto" type="date"></label><button class="btn pri wide" data-a="osave">${ic('check')} حفظ العرض</button>`
 :`<p class="note" style="margin:12px 0 4px"><b>الهدية</b> (بتنزل عالفاتورة بسعر 0)</p>
 ${gs?`<div class="li" style="margin:0"><div class="gr"><b>🎁 ${pLbl(gs)}</b><small>${pSub(gs)} · بينقص من المخزون</small></div><button class="btn sm ghost" data-a="ogpk" data-id="">تغيير</button></div>`
 :`<label class="f" style="margin:0">اسم الهدية<input id="og_n" value="${esc(ui.ogn||'')}" placeholder="مثلاً: تغيير مجاني"></label><input class="inp mt" data-i="ogqs" value="${esc(gq)}" placeholder="أو اختار الهدية من المخزون (فلتر…) بالاسم أو الكود"><div id="ogql">${gl.map(p=>`<button class="li" data-a="ogpk" data-id="${p.id}" style="margin:4px 0"><div class="gr"><b>${pLbl(p)}</b><small>${pSub(p)}</small></div></button>`).join('')}</div>`}
 <div class="g2 mt"><label class="f" style="margin:0">كم هدية مع كل قطعة<input id="og_q" inputmode="decimal" value="1"></label><label class="f" style="margin:0">لغاية تاريخ (اختياري)<input id="og_to" type="date"></label></div>
 <button class="btn pri wide" data-a="gsave">${ic('check')} حفظ عرض الهدية</button>`}`};
IN.oqs=v=>{ui.oq=v;const l=(v?pSort(DB.products.filter(p=>pMatch(p,norm(v))),norm(v)):DB.products).slice(0,30),e=$('#oql');if(e)e.innerHTML=l.map(p=>`<button class="li" data-a="opick" data-id="${p.id}" style="margin:4px 0"><div class="gr"><b>${pLbl(p)}</b><small>${pSub(p)}</small></div></button>`).join('')};
IN.ogqs=v=>{ui.ogq=v;const l=v?pSort(DB.products.filter(p=>pMatch(p,norm(v))&&p.id!==ui.opid),norm(v)).slice(0,6):[],e=$('#ogql');if(e)e.innerHTML=l.map(p=>`<button class="li" data-a="ogpk" data-id="${p.id}" style="margin:4px 0"><div class="gr"><b>${pLbl(p)}</b><small>${pSub(p)}</small></div></button>`).join('')};
A.otype=d=>{ui.oty=d.v;render()};
A.ogpk=d=>{const n=$('#og_n');if(n)ui.ogn=n.value;ui.ogid=d.id||'';ui.ogq='';render()};
A.gsave=()=>{const p=prodById(ui.opid);if(!p)return toast('اختار المنتج');const gp=ui.ogid&&prodById(ui.ogid),gn=gp?'':val('og_n');if(!gp&&!gn)return toast('اكتب اسم الهدية أو اختارها من المخزون');
 const q=num(val('og_q'))||1,to=val('og_to');DB.gifts=gifts().filter(g=>g.pid!==p.id);gifts().push({id:uid(),pid:p.id,gid:gp?gp.id:'',gname:gn,q,from:0,to:to?new Date(to+'T23:59:59').getTime():0,t:Date.now()});
 logA(`عرض هدية: ${gp?gp.name:gn} مع ${p.name}`);flush();ui.opid='';ui.ogid='';ui.ogn='';ui.oty='price';back();toast('انحفظ العرض 🎁')};
SHEET_RESET.oform=()=>{ui.opid='';ui.oq='';ui.ogid='';ui.ogq='';ui.ogn='';ui.oty='price'};
/* قائمة العروض: عروض الهدايا كمان */
{const f=P.offers;P.offers=(...a)=>{const h=f(...a),n=Date.now();if(!gifts().length)return h;
 const g=`<h2 class="sec">🎁 عروض الهدايا</h2>${gifts().map(x=>{const p=prodById(x.pid),gp=x.gid&&prodById(x.gid),on=gOn(x,n);return `<button class="li" data-a="delgift" data-id="${x.id}"><div class="gr"><b>${esc(p?p.name:'منتج محذوف')}${p&&p.barcode?' · '+esc(p.barcode):''}</b><small>🎁 ${fq(x.q)} × ${esc(gp?gp.name:x.gname)}${x.to?' · لغاية '+isoD(x.to):''}</small></div><span class="badge ${on?'':'out'}">${on?'شغال':'منتهي'}</span></button>`}).join('')}`;
 return h.replace('<div style="height:70px"></div></main>',g+'<div style="height:70px"></div></main>')}}
A.delgift=d=>ask('حذف عرض الهدية؟','حذف',()=>{DB.gifts=gifts().filter(g=>g.id!==d.id);flush();render()},true);
}
/* ============ الصندوق بالعملة الفعلية: كم ليرة وكم دولار موجودين فعلاً ============ */
if(!LITE&&typeof boxMoves==='function'){
function boxPhys(){accInit();const o={cash:{SYP:0,USD:0},sham:{SYP:0,USD:0}},L=S().cur;
 const add=(b,c,v)=>{b=b==='sham'?'sham':'cash';c=c==='USD'?'USD':'SYP';o[b][c]+=+v||0};
 for(const b of ['cash','sham'])add(b,L,S().open&&S().open[b]||0);
 for(const s of DB.sales){if(s.refunded||!(s.paid>0))continue;
  if(s.split){let tot=0;for(const [k,c] of [['cs','SYP'],['cu','USD'],['ss','SYP'],['su','USD']]){const v=+s.split[k]||0;if(!v)continue;add(k[0]==='s'?'sham':'cash',c,v);tot+=conv(v,c,s.cur,s.rate)}
   const ch=roundM(tot-s.paid);if(ch>0)add('cash',s.cur,-ch);continue}
  const sp=shamPart(s),cp=cashPart(s);if(cp)add('cash',s.cur,cp);
  if(sp){if(s.shc&&s.shu>0)add('sham',s.shc,s.shu);else add('sham',s.cur,sp)}}
 for(const l of DB.ledger)if(l.amt<0&&!l.sid)add(l.box||'cash',l.paidCur||l.cur||L,l.paidCur&&l.paid?l.paid:-l.amt);
 for(const e of DB.expenses)if(e.drawer)add(e.box||'cash',e.paidCur||e.cur||L,-(e.paidCur?e.paid:e.amt));
 for(const l of DB.sledger)if(l.drawer&&l.amt<0)add(l.box||'cash',l.cur||L,l.amt);
 for(const v of DB.vouchers)add(v.box,v.cur||L,(v.type==='in'?1:-1)*v.amt);
 if(window.xaLive)for(const m of window.xaLive())add(m.b,m.c,m.v);
 for(const l of DB.pledger)if(l.kind!=='profit'&&l.box)add(l.box,l.cur||L,l.kind==='cap'?l.amt:-l.amt);
 for(const x of DB.tips||[])add(x.box,x.cur||L,(x.kind==='out'?-1:1)*x.amt);
 for(const a of DB.assets)if(a.box)add(a.box,a.cur||L,-a.cost);
 for(const b in o){o[b].SYP=Math.round(o[b].SYP);o[b].USD=Math.round(o[b].USD*100)/100}return o}
window.boxPhys=boxPhys;
const physTxt=b=>{const o=boxPhys()[b],p=[];if(o.SYP)p.push(money(o.SYP,'SYP'));if(o.USD)p.push(money(o.USD,'USD'));return p.join(' + ')||money(0)};
const physCard=()=>{const o=boxPhys();if(!o.cash.USD&&!o.sham.USD&&S().cur!=='USD')return '';
 return `<div class="card" style="padding:10px 12px;margin:8px 0"><b>💵 الموجود فعلياً بالعملة</b><div class="kv"><span>كاش</span><b class="num">${physTxt('cash')}</b></div><div class="kv"><span>شام كاش</span><b class="num">${physTxt('sham')}</b></div><small style="color:var(--mut)">الأرقام فوق محسوبة كلها بـ${S().cur==='USD'?'الدولار':'الليرة'} على سعر الصرف، وهون المصاري متل ما هي: ليرة لحال ودولار لحال.</small></div>`};
if(typeof vAcc==='function'){const f=vAcc;vAcc=function(){const h=f(),c=physCard();return c?h.replace('<div class="g2 mt accg">',c+'<div class="g2 mt accg">'):h}}
{const f=P.box;P.box=(...a)=>{const h=f(...a),c=physCard();return c?h.replace('<main class="main">','<main class="main">'+c):h}}
}
/* ============ الإحصائيات: الكاش والشام كاش بالليرة والدولار ============ */
if(!LITE){
function salesPhys(st,en){const o={cash:{SYP:0,USD:0},sham:{SYP:0,USD:0}};const add=(b,c,v)=>{o[b][c==='USD'?'USD':'SYP']+=+v||0};
 for(const s of DB.sales){if(s.refunded||!(s.paid>0)||s.t<st||s.t>en)continue;
  if(s.split){let tot=0;for(const [k,c] of [['cs','SYP'],['cu','USD'],['ss','SYP'],['su','USD']]){const v=+s.split[k]||0;if(!v)continue;add(k[0]==='s'?'sham':'cash',c,v);tot+=conv(v,c,s.cur,s.rate)}const ch=roundM(tot-s.paid);if(ch>0)add('cash',s.cur,-ch);continue}
  const sp=shamPart(s),cp=cashPart(s);if(cp)add('cash',s.cur,cp);if(sp){if(s.shc&&s.shu>0)add('sham',s.shc,s.shu);else add('sham',s.cur,sp)}}
 for(const b in o){o[b].SYP=Math.round(o[b].SYP);o[b].USD=Math.round(o[b].USD*100)/100}return o}
window.salesPhys=salesPhys;
const two=(x,hid)=>hid?'•••':(x.USD?`${money(x.SYP,'SYP')} <span style="color:var(--mut)">+</span> ${money(x.USD,'USD')}`:money(x.SYP,'SYP'));
{const f=tabInv;tabInv=function(){const h=f(),hid=ui.hide||locked(),[st,en]=prange(ui.period),o=salesPhys(st,en);
 const blk=`<div class="card" style="padding:8px 12px;margin:6px 0;background:var(--lowbg)"><b style="font-size:13px">💵 الإيراد بالعملة (المقبوض فعلياً)</b><div class="kv"><span>كاش</span><b class="num">${two(o.cash,hid)}</b></div><div class="kv"><span>شام كاش</span><b class="num">${two(o.sham,hid)}</b></div></div>`;
 const mk='<div class="kv"><span>كاش</span>',i=h.indexOf(mk);if(i<0)return h;return h.slice(0,i)+blk+h.slice(i)}}
{const f=tabClose;tabClose=function(){const h=f(),c=drawerCalc(),o=salesPhys(c.since,Date.now()+1);
 const blk=`<div class="card" style="padding:10px 12px"><b>💵 مبيعات من آخر إغلاق بالعملة</b><div class="kv"><span>كاش</span><b class="num">${two(o.cash)}</b></div><div class="kv"><span>شام كاش</span><b class="num">${two(o.sham)}</b></div><small style="color:var(--mut)">عدّ الليرة لحال والدولار لحال</small></div>`;
 return h.replace('<div class="card">',blk+'<div class="card">')}}
}
/* ============ رواتب وسلف العمال: الدفع بعملة غير عملة الراتب (على سعر اليوم) ومن الكاش أو الشام كاش ============ */
if(typeof SH.wpay==='function'){
const wpConv=(a,w)=>{const pc=ui.wpc||w.cur;return pc===w.cur?a:(w.cur==='USD'?Math.round(conv(a,pc,'USD')*100)/100:Math.round(conv(a,pc,w.cur)))};
SH.wpay=p=>{const w=DB.workers.find(x=>x.id===p.id);if(!w)return '';const sal=p.k==='sal',rem=roundM(w.salary-wkPaid(w,wkStart(w)),w.cur),pc=ui.wpc||w.cur,oth=w.cur==='USD'?'SYP':'USD';
 const def=sal&&rem>0?(pc===w.cur?rem:(pc==='USD'?Math.round(conv(rem,w.cur,'USD')*100)/100:Math.round(conv(rem,w.cur,'SYP')))):'';
 return `<h3>${sal?'دفع راتب':'سلفة'}: ${esc(w.name)}</h3>
 <div class="kv"><span>الراتب</span><b>${money(w.salary,w.cur)}</b></div>${sal&&rem>0?`<div class="kv"><span>الباقي إلو</span><b>${money(rem,w.cur)}</b></div>`:''}
 <div class="f" style="margin-top:8px">بأي عملة عم تدفعلو؟${seg('wpcur',pc,[[w.cur,w.cur==='USD'?'دولار $':'ليرة ل.س'],[oth,oth==='USD'?'دولار $':'ليرة ل.س']])}</div>
 <label class="f">المبلغ (${pc==='USD'?'$':'ل.س'})<input id="wamt" data-i="wamtv" inputmode="decimal" value="${ui.wamt!=null?esc(ui.wamt):def}" data-focus></label>
 <p class="note" id="wconv">${pc!==w.cur&&num(ui.wamt!=null?ui.wamt:def)>0?`= ${money(wpConv(num(ui.wamt!=null?ui.wamt:def),w),w.cur)} من راتبو، على سعر ${fmt(S().rate)}`:''}</p>
 <div class="f">من وين؟${seg('wbox',ui.wbox||'cash',[['cash','كاش'],['sham','شام كاش']])}</div>
 <label class="f">ملاحظة (اختياري)<input id="wnote"></label>
 ${opt('بينقص من الصندوق','',sw(ui.edrawer!==false,'edrawer',''))}<button class="btn pri wide mt" data-a="savewpay" data-id="${w.id}" data-k="${p.k}">${ic('check')} حفظ</button>`};
IN.wamtv=(v,el)=>{ui.wamt=v;const p=topE()&&topE().p,w=p&&DB.workers.find(x=>x.id===p.id),e=$('#wconv'),pc=w&&(ui.wpc||w.cur);if(e&&w)e.textContent=pc!==w.cur&&num(v)>0?`= ${money(wpConv(num(v),w),w.cur)} من راتبو، على سعر ${fmt(S().rate)}`:''};
A.wpcur=d=>{ui.wpc=d.v;ui.wamt=null;render()};A.wbox=d=>{ui.wbox=d.v;ui.wamt=val('wamt');render()};
A.savewpay=d=>{const w=DB.workers.find(x=>x.id===d.id),a=num(val('wamt'));if(!w)return;if(a<=0)return toast('اكتب المبلغ');const sal=d.k==='sal',n=val('wnote'),pc=ui.wpc||w.cur,amt=wpConv(a,w),box=ui.wbox||'cash';
 const note=w.name+(n?' - '+n:'')+(pc!==w.cur?` · انقبض ${money(a,pc)} على سعر ${fmt(S().rate)}`:'')+(box==='sham'?' · شام كاش':'');
 DB.expenses.push(Object.assign({id:uid(),amt,cur:w.cur,cat:sal?'رواتب':'سلف',kind:d.k,wid:w.id,note,t:Date.now(),drawer:ui.edrawer!==false,box,by:curUserName()},pc!==w.cur?{paid:a,paidCur:pc,rate:S().rate}:{}));
 logA(`${sal?'راتب':'سلفة'} ${w.name}: ${money(a,pc)}${pc!==w.cur?' (= '+money(amt,w.cur)+')':''}${box==='sham'?' شام كاش':''}`);flush();ui.wpc=null;ui.wbox=null;ui.wamt=null;toast('تم الحفظ');back()};
{const f=SHEET_RESET.wpay;SHEET_RESET.wpay=()=>{if(f)f();ui.wpc=null;ui.wbox=null;ui.wamt=null}}
}
/* ============ الدين: طريقة دفع «دين» واضحة + زبون على الحساب + إضافة دين يدوي للزبون ============ */
if(!LITE&&typeof SH.pay==='function'){
{const f=SH.pay;SH.pay=()=>{let h=f();const on=ui.pay&&ui.pay.method==='debt',cu=ui.saleCust&&custById(ui.saleCust);
 h=h.replace(/(data-a="paym" data-v="mix"[^>]*>[^<]*<\/button>)/,`$1<button class="${on?'on':''}" data-a="paym" data-v="debt">📒 دين</button>`);
 if(on){h=h.replace(/<button class="on" data-a="paym" data-v="cash">/,'<button class="" data-a="paym" data-v="cash">');
  h=h.replace('<label class="f">المبلغ المدفوع<input id="paid"','<label class="f">دفعة مقدّمة (إذا دفع شي هلأ)<input id="paid"');
  h=h.replace('<button class="btn pri wide mt" data-a="dosale">',`${cu?`<div class="kv"><span>رصيدو قبل هالفاتورة</span><b>${money(Math.max(0,balance(cu.id)))}</b></div>`:`<div class="warn">${ic('user')}<span style="flex:1">اختار الزبون اللي بدها تنسجّل عليه الفاتورة</span><button class="btn sm pri" data-a="choosecust">اختيار</button></div>`}<button class="btn pri wide mt" data-a="dosale">`)}
 return h}}
{const f=A.paym;A.paym=(d,el,e)=>{const was=ui.pay.method;if(d.v==='debt'){if(was==='mix'){ui.pay.split=null;ui.pay.ps=0}ui.pay.method='debt';ui.pay.paid=0;return render()}
 if(was==='debt'){ui.pay.method='cash';ui.pay.paid=payTotal();if(d.v==='cash')return render();return f(d,el,e)}return f(d,el,e)}}
{const f=A.dosale;A.dosale=(d,el,e)=>{if(!ui.pay||ui.pay.method!=='debt')return f(d,el,e);if(!ui.saleCust)return toast('اختار الزبون لتنسجّل الفاتورة دين عليه');
 const pe=$('#paid');ui.pay.method='cash';ui.rdOk=true;ui.pay.debtSale=1;try{return f(d,el,e)}finally{ui.rdOk=false;if(ui.pay&&ui.pay.method==='cash'&&ui.pay.debtSale)ui.pay.method='debt'}}}
/* زبون على الحساب: لما تختارو بالفاتورة بتصير «دين» لحالها */
{const f=A.pickcust;A.pickcust=(d,el,e)=>{const r=f(d,el,e);const c=custById(d.id);if(c&&c.acc&&ui.pay){ui.pay.method='debt';ui.pay.paid=0;ui.pay.split=null;setTimeout(render,50)}return r}}
{const f=P.cust;P.cust=p=>{let h=f(p);const c=custById(p.id);if(!c)return h;
 const box=`<div class="card">${opt('زبون على الحساب','مكاتب السيارات والزبائن الدايمين: كل فاتورة إلو بتنسجّل دين لحالها',sw(!!c.acc,'custacc',c.id))}<div class="g2 mt"><button class="btn ghost" data-a="opensheet" data-v="mdebt" data-id="${c.id}">${ic('plus')} إضافة دين يدوي</button><button class="btn ghost" data-a="opensheet" data-v="paydebt" data-id="${c.id}">${ic('money')} قبض دفعة</button></div></div>`;
 return h.replace('<h2 class="sec">سجل الحركات</h2>',box+'<h2 class="sec">سجل الحركات</h2>')}}
A.custacc=d=>{const c=custById(d.k);if(!c)return;c.acc=!c.acc;flush();toast(c.acc?'صار على الحساب: فواتيرو بتنسجّل دين لحالها':'رجع زبون عادي');render()};
SH.mdebt=p=>{const c=custById(p.id);if(!c)return '';const cur=ui.mdc||S().cur;return `<h3>إضافة دين: ${esc(c.name)}</h3><p class="note">لدين قديم أو بضاعة أخدها بلا فاتورة.</p>
 <div class="frow"><label class="f" style="margin:0">المبلغ<input id="md_a" inputmode="decimal" data-focus></label>${seg('mdcur',cur,[['SYP','ل.س'],['USD','$']])}</div>
 <label class="f">السبب / ملاحظة<input id="md_n" placeholder="مثلاً: رصيد قديم، 3 سيارات تبديل زيت"></label>
 <button class="btn pri wide" data-a="mdsave" data-id="${c.id}">${ic('check')} حفظ الدين</button>`};
A.mdcur=d=>{ui.mdc=d.v;render()};
A.mdsave=d=>{const c=custById(d.id),a=num(val('md_a'));if(!c)return;if(!(a>0))return toast('اكتب المبلغ');need('debt',()=>{const cur=ui.mdc||S().cur,n=val('md_n');
 DB.ledger.push({id:uid(),cid:c.id,amt:a,cur,note:'دين يدوي'+(n?': '+n:''),t:Date.now(),by:curUserName()});logA(`دين يدوي على ${c.name}: ${money(a,cur)}`);ui.mdc=null;flush();back();toast('انسجّل الدين ✅')})};
}
/* ============ تسجيل خروج الكاشير: البرنامج بيتسكّر لحتى حدا يدخل برمزو ============ */
if(!LITE){
{const f=back;back=function(fn,n){const t=topE();if(t&&t.name==='who'&&ui.whoForce)return;return f(fn,n)}}
A.logout=()=>{const u=curUser();if(!S().users.length)return toast('ضيف الكاشيرية أول من الإعدادات ← الكاشيرية');
 ask(`تسجيل خروج${u?' '+u.name:''}؟ البرنامج بيتسكّر لحتى حدا يدخل برمزو.`,'تسجيل خروج',()=>{logA('خروج الكاشير: '+(u?u.name:''));ui.user=null;ui.unlocked=false;S().askUser=true;save();setTimeout(()=>{SHEET_RESET.who();ui.whoForce=true;open('who',{},true)},80)})};
{const f=vPos;vPos=function(){const h=f();if(!S().users.length||monOn()||h.includes('data-a="logout"'))return h;const u=curUser();
 return h.replace('<div class="hr">',`<div class="hr"><button class="btn sm ghost" data-a="logout" title="تسجيل خروج" style="color:inherit;border-color:rgba(255,255,255,.35)">👤 ${esc(u?u.name:'')} ⏏</button>`)}}
{const f=setView;setView=function(){const h=f();if(!S().users.length)return h;const mk='data-v="userform">';const i=h.indexOf(mk);if(i<0)return h;const j=h.indexOf('</button>',i)+9;
 return h.slice(0,j)+`<button class="btn ghost wide mt" data-a="logout">⏏ تسجيل خروج${curUser()?' ('+esc(curUser().name)+')':''}</button>`+h.slice(j)}}
}
/* ============ المصروف الشخصي (مسحوبات صاحب المحل والشركاء) ============ */
if(!LITE){
const ppl=()=>S().ppl||(S().ppl=[]);
const pers=(st,en)=>DB.expenses.filter(e=>e.personal&&(st==null||(e.t>=st&&e.t<=en)));
const curSum=l=>{const o={SYP:0,USD:0};for(const e of l){const c=(e.paidCur||e.cur)==='USD'?'USD':'SYP';o[c]+=+(e.paidCur?e.paid:e.amt)||0}o.SYP=Math.round(o.SYP);o.USD=Math.round(o.USD*100)/100;return o};
const cTxt=o=>[o.SYP?money(o.SYP,'SYP'):'',o.USD?money(o.USD,'USD'):''].filter(Boolean).join(' + ')||money(0);
A.persnew=()=>{ui.pe={who:ppl()[0]||'',cur:S().cur,box:'cash',dr:true};open('pform',{},true)};
SH.pform=()=>{const o=ui.pe;return `<h3>مصروف شخصي</h3><p class="note" style="margin-top:0">مصاري سحبها صاحب المحل أو شريك لحاجتو. بتنقص من الصندوق، بس ما بتنحسب من مصاريف المحل.</p>
 <div class="f">مين؟<div class="chips" style="flex-wrap:wrap;margin-top:6px">${ppl().map(n=>`<button class="chip ${o.who===n?'on':''}" data-a="pewho" data-v="${esc(n)}">${esc(n)}</button>`).join('')}</div></div>
 <div class="frow"><label class="f" style="margin:0">اسم جديد<input id="pe_nn" placeholder="مثلاً: أبو محمد"></label><button class="btn sm ghost" data-a="peadd" style="align-self:end">${ic('plus')} إضافة</button></div>
 <div class="frow mt"><label class="f" style="margin:0">المبلغ<input id="pe_a" inputmode="decimal" data-focus></label>${seg('pecur',o.cur,[['SYP','ل.س'],['USD','$']])}</div>
 <div class="f">من وين؟${seg('pebox',o.box,[['cash','كاش'],['sham','شام كاش']])}</div>
 <label class="f">لشو؟ (اختياري)<input id="pe_n" placeholder="مثلاً: مصروف البيت، بنزين"></label>
 ${opt('بينقص من الصندوق','',sw(o.dr,'pedr',''))}
 <button class="btn pri wide mt" data-a="pesave">${ic('check')} حفظ</button>`};
const keepA=()=>{const a=$('#pe_a'),n=$('#pe_n');if(a)ui.pe.a=a.value;if(n)ui.pe.n=n.value};
A.pewho=d=>{keepA();ui.pe.who=d.v;render();setTimeout(()=>{if(ui.pe&&ui.pe.a){const e=$('#pe_a');if(e)e.value=ui.pe.a}},20)};
A.peadd=()=>{keepA();const n=val('pe_nn');if(!n)return toast('اكتب الاسم');if(!ppl().includes(n))ppl().push(n);ui.pe.who=n;save();render()};
A.pecur=d=>{keepA();ui.pe.cur=d.v;render();setTimeout(()=>{const e=$('#pe_a');if(e&&ui.pe.a)e.value=ui.pe.a},20)};
A.pebox=d=>{keepA();ui.pe.box=d.v;render();setTimeout(()=>{const e=$('#pe_a');if(e&&ui.pe.a)e.value=ui.pe.a},20)};
A.pedr=()=>{keepA();ui.pe.dr=!ui.pe.dr;render();setTimeout(()=>{const e=$('#pe_a');if(e&&ui.pe.a)e.value=ui.pe.a},20)};
A.pesave=()=>{const o=ui.pe,a=num(val('pe_a'));if(!o.who)return toast('اختار مين أو ضيف اسم');if(!(a>0))return toast('اكتب المبلغ');const n=val('pe_n');
 DB.expenses.push({id:uid(),amt:a,cur:o.cur,cat:'مصروف شخصي',personal:true,person:o.who,note:o.who+(n?' - '+n:''),t:Date.now(),drawer:!!o.dr,box:o.box,by:curUserName()});
 logA(`مصروف شخصي: ${o.who} ${money(a,o.cur)}${o.box==='sham'?' شام كاش':''}`);flush();ui.pe=null;back();toast('انحفظ ✅')};
const totEq=o=>{const a=roundM(conv(o.SYP,'SYP',S().cur)+conv(o.USD,'USD',S().cur));return `${money(a)} · ${eqM(a)}`};
P.personal=()=>{const [st,en]=prange(ui.period),l=pers(st,en);const names=[...new Set(ppl().concat(l.map(e=>e.person).filter(Boolean)))];
 return head('المصروف الشخصي','',true)+`<main class="main"><div class="card"><div class="opt" style="padding-top:0"><div class="gr"><b>المسحوبات الشخصية</b><small>كل شخص إلو صفحة. بتنقص من الصندوق، بس ما بتنحسب من مصاريف المحل</small></div>${perSel()}</div>${custRange()}
 <div class="kv mt"><span>المجموع</span><b class="num">${cTxt(curSum(l))}</b></div><div class="kv"><span>يعني بالمجمل</span><b class="num">${totEq(curSum(l))}</b></div></div>
 ${names.length?names.map(n=>{const v=curSum(l.filter(e=>e.person===n));return `<button class="li" data-a="open" data-v="person" data-k="${esc(n)}"><span class="av">${esc(n[0]||'?')}</span><div class="gr"><b>${esc(n)}</b><small>${cTxt(v)}</small><small>≈ ${totEq(v)}</small></div><span class="badge">${l.filter(e=>e.person===n).length} سحب</span></button>`}).join(''):empty('users','ما في أشخاص لسا','ضيف الشركاء أو صاحب المحل من الزر تحت')}
 <div style="height:70px"></div></main><button class="fab" data-a="persadd">${ic('plus')} إضافة شخص</button>`};
{const fo=A.open;A.open=(d,el,e)=>{if(d.v==='person'){ui.pp=d.k;return open('person',{k:d.k})}return fo(d,el,e)}}
P.person=p=>{const n=p.k||ui.pp,[st,en]=prange(ui.period),all=pers().filter(e=>e.person===n),l=all.filter(e=>e.t>=st&&e.t<=en).sort((a,b)=>b.t-a.t),v=curSum(l);
 return head(n,`<button class="ib" data-a="persren" data-k="${esc(n)}" aria-label="تعديل">${ic('edit')}</button>`,true)+`<main class="main"><div class="card"><div class="opt" style="padding-top:0"><div class="gr"><b>سحوبات ${esc(n)}</b></div>${perSel()}</div>${custRange()}
 <div class="kv mt"><span>سحب</span><b class="num">${cTxt(v)}</b></div><div class="kv"><span>يعني بالمجمل</span><b class="num">${totEq(v)}</b></div>
 <div class="kv"><span>من أول ما بلّش</span><b class="num">${cTxt(curSum(all))}</b></div>
 <button class="btn pri wide mt" data-a="persnew" data-k="${esc(n)}">${ic('plus')} سحب جديد لـ ${esc(n)}</button></div>
 ${l.length?l.map(e=>`<button class="li" data-a="delexp" data-id="${e.id}"><div class="gr"><b>${esc((e.note||'').replace(n+' - ','').replace(n,'')||'سحب')}</b><small>${dt(e.t)}${e.box==='sham'?' · شام كاش':' · كاش'}${e.by?' · '+esc(e.by):''}</small></div><b class="num" style="color:var(--bad)">${money(e.amt,e.cur)}<br><small style="opacity:.7">≈ ${eqM(e.amt,e.cur)}</small></b></button>`).join(''):empty('money','ما في سحوبات بهالفترة')}
 <div style="height:40px"></div></main>`};
A.persadd=()=>{ui.pn='';open('persn',{},true)};
SH.persn=p=>`<h3>${p.k?'تعديل الاسم':'إضافة شخص'}</h3><label class="f">الاسم<input id="pn_n" value="${esc(p.k||'')}" data-focus placeholder="مثلاً: أبو محمد"></label><button class="btn pri wide" data-a="pnsave" data-k="${esc(p.k||'')}">${ic('check')} حفظ</button>${p.k?`<button class="btn ghost bad wide mt" data-a="pndel" data-k="${esc(p.k)}">${ic('trash')} حذف الاسم</button>`:''}`;
A.persren=d=>open('persn',{k:d.k},true);
A.pnsave=d=>{const n=val('pn_n');if(!n)return toast('اكتب الاسم');const o=d.k;if(o){const i=ppl().indexOf(o);if(i>=0)ppl()[i]=n;else ppl().push(n);for(const e of DB.expenses)if(e.personal&&e.person===o){e.person=n;e.note=(e.note||'').replace(o,n)}flush();back(()=>{const t=topE();if(t&&t.name==='person')t.p.k=n});toast('انحفظ')}else{if(!ppl().includes(n))ppl().push(n);save();back();toast('انضاف '+n)}};
A.pndel=d=>{const n=d.k;if(pers().some(e=>e.person===n))return toast('إلو سحوبات مسجّلة، احذفها أول أو غيّر الاسم بس');S().ppl=ppl().filter(x=>x!==n);save();back(null,2)};
{const f=A.persnew;A.persnew=(d,el,e)=>{f(d,el,e);if(d&&d.k&&ui.pe){ui.pe.who=d.k;render()}}}
if(typeof vAcc==='function'){const f=vAcc;vAcc=function(){const h=f();if(POUL)return pers().length?h.replace('<div class="g2 mt accg">','<button class="btn ghost wide mt" data-a="open" data-v="personal">سجلات المصروف الشخصي القديمة</button><div class="g2 mt accg">'):h;return h.replace('<div class="g2 mt accg">',`<div class="g2 mt"><button class="btn pri" data-a="persnew">👛 سحب شخصي جديد</button><button class="btn ghost" data-a="open" data-v="personal">المصروف الشخصي (مسحوبات)</button></div><div class="g2 mt accg">`)}}
{const f=tabExp;tabExp=function(){if(POUL)return f();return `<div class="g2" style="margin-bottom:8px"><button class="btn ghost" data-a="open" data-v="personal">👛 المصروف الشخصي</button><button class="btn ghost" data-a="persnew">${ic('plus')} سحب شخصي</button></div>`+f()}}
/* ============ الصافي حسب العملة: الليرة لحال والدولار لحال ============ */
function curNet(st,en){const r={SYP:{sales:0,debt:0,coll:0,exp:0,pers:0},USD:{sales:0,debt:0,coll:0,exp:0,pers:0}},k=c=>c==='USD'?'USD':'SYP';
 const sp=salesPhys(st,en);for(const c of ['SYP','USD'])r[c].sales=sp.cash[c]+sp.sham[c];
 for(const s of DB.sales)if(!s.refunded&&s.t>=st&&s.t<=en&&s.remaining>0)r[k(s.cur)].debt+=s.remaining;
 for(const l of DB.ledger)if(l.amt<0&&!l.sid&&l.t>=st&&l.t<=en){r[k(l.paidCur||l.cur)].coll+=l.paidCur&&l.paid?l.paid:-l.amt}
 for(const e of DB.expenses)if(e.t>=st&&e.t<=en){const c=k(e.paidCur||e.cur),v=+(e.paidCur?e.paid:e.amt)||0;if(e.personal)r[c].pers+=v;else r[c].exp+=v}
 for(const l of DB.sledger||[])if(l.drawer&&l.amt<0&&l.t>=st&&l.t<=en)r[k(l.cur)].exp+=-l.amt;
 for(const c of ['SYP','USD']){const x=r[c],R=c==='USD'?v=>Math.round(v*100)/100:Math.round;for(const q in x)x[q]=R(x[q]);x.net=R(x.sales+x.coll-x.exp);x.left=R(x.net-x.pers)}return r}
window.curNet=curNet;
{const f=tabNet;tabNet=function(){const h=f(),[st,en]=prange(ui.period),r=curNet(st,en),hid=ui.hide||locked();if(hid)return h;
 const row=(t,a,b,bad)=>`<tr><td style="padding:4px 0;color:var(--mut)">${t}</td><td class="num" style="text-align:left;${bad?'color:var(--bad)':''}">${a}</td><td class="num" style="text-align:left;${bad?'color:var(--bad)':''}">${b}</td></tr>`;
 const S_=r.SYP,U=r.USD,m=(v,c,neg)=>v?(neg?'− ':'')+money(v,c):'—';
 const tbl=`<div class="card"><b>💵 الصافي حسب العملة (المقبوض فعلياً)</b><table style="width:100%;margin-top:8px;font-size:14px;border-collapse:collapse"><tr><th></th><th style="text-align:left">ليرة</th><th style="text-align:left">دولار</th></tr>
 ${row('مقبوض من المبيعات',m(S_.sales,'SYP'),m(U.sales,'USD'))}${S_.coll||U.coll?row('قبض ديون',m(S_.coll,'SYP'),m(U.coll,'USD')):''}${row('المصاريف والرواتب',m(S_.exp,'SYP',1),m(U.exp,'USD',1),1)}
 <tr style="border-top:1px solid var(--line)"><td style="padding:6px 0"><b>الصافي</b></td><td class="num" style="text-align:left"><b>${money(S_.net,'SYP')}</b></td><td class="num" style="text-align:left"><b>${money(U.net,'USD')}</b></td></tr>
 ${S_.pers||U.pers?row('مسحوبات شخصية',m(S_.pers,'SYP',1),m(U.pers,'USD',1),1)+`<tr><td style="padding:6px 0"><b>الباقي بعد المسحوبات</b></td><td class="num" style="text-align:left"><b>${money(S_.left,'SYP')}</b></td><td class="num" style="text-align:left"><b>${money(U.left,'USD')}</b></td></tr>`:''}
 ${S_.debt||U.debt?row('بيع بالدين (لسا ما انقبض)',m(S_.debt,'SYP'),m(U.debt,'USD')):''}</table></div>`;
 const i=h.indexOf('<button class="btn wa wide"');return i<0?h+tbl:h.slice(0,i)+tbl+h.slice(i)}}
}
/* ============ قبض دفعة دين: بالليرة أو الدولار، كاش أو شام كاش ============ */
if(!LITE){
SH.paydebt=p=>{const bc=balC(p.id),owed=['USD','SYP'].filter(c=>bc[c]>0),o=ui.dp||(ui.dp={cur:owed.length===1?owed[0]:S().cur,box:'cash'});
 if(!o.to||!owed.includes(o.to))o.to=owed.includes(o.cur)?o.cur:(owed[0]||o.cur);const c=o.cur,to=o.to,dueTo=Math.max(0,bc[to]||0),def=c===to?dueTo:rCur(conv(dueTo,to,c),c);
 return `<h3>قبض دفعة</h3><div class="card" style="padding:10px 12px;margin:0 0 8px;background:var(--badbg)"><small>الرصيد المستحق</small><div style="font-size:20px;font-weight:900;color:var(--bad)">${owed.length?bTxt({USD:Math.max(0,bc.USD),SYP:Math.max(0,bc.SYP)}):money(0)}</div></div>
 ${owed.length>1?`<div class="f">الدفعة لأي دين؟${seg('dpto',to,[['USD','دين الدولار'],['SYP','دين الليرة']])}</div>`:''}
 <div class="frow"><label class="f" style="margin:0">المبلغ اللي دفعو<input id="dpay" data-i="dpv" inputmode="decimal" value="${o.a!=null?esc(o.a):(def>0?def:'')}" data-focus></label>${seg('dpcur',c,[['SYP','ل.س'],['USD','$']])}</div>
 <p class="note" id="dpconv">${c!==to&&num(o.a!=null?o.a:def)>0?'= '+money(rCur(conv(num(o.a!=null?o.a:def),c,to),to),to)+' بتنزل من دين '+(to==='USD'?'الدولار':'الليرة')+' على سعر '+fmt(S().rate):''}</p>
 <div class="f">وين انقبضت؟${seg('dpbox',o.box,[['cash','كاش'],['sham','شام كاش']])}</div>
 <button class="btn pri wide" data-a="savedebt" data-id="${p.id}">${ic('check')} تسجيل الدفعة</button>`};
IN.dpv=v=>{ui.dp=ui.dp||{cur:S().cur,box:'cash'};ui.dp.a=v;const c=ui.dp.cur,to=ui.dp.to||c,e=$('#dpconv');if(e)e.textContent=c!==to&&num(v)>0?'= '+money(rCur(conv(num(v),c,to),to),to)+' بتنزل من دين '+(to==='USD'?'الدولار':'الليرة')+' على سعر '+fmt(S().rate):''};
A.dpcur=d=>{ui.dp.cur=d.v;ui.dp.a=null;render()};A.dpbox=d=>{ui.dp.box=d.v;ui.dp.a=val('dpay');render()};A.dpto=d=>{ui.dp.to=d.v;ui.dp.a=null;render()};
A.savedebt=d=>{const o=ui.dp||{cur:S().cur,box:'cash'},a=num(val('dpay'));if(a<=0)return toast('اكتب مبلغ الدفعة');const c=custById(d.id),bc=balC(d.id),owed=['USD','SYP'].filter(k=>bc[k]>0),to=o.to&&owed.includes(o.to)?o.to:owed.includes(o.cur)?o.cur:(owed[0]||o.cur),amt=o.cur===to?a:rCur(conv(a,o.cur,to),to);
 const base={cid:d.id,sid:'',cur:to,t:Date.now(),box:o.box,by:curUserName()},xtra=(v)=>o.cur!==to?{paid:rCur(conv(v,to,o.cur),o.cur),paidCur:o.cur,rate:S().rate}:{},nt=' '+(o.cur!==to?`(${money(a,o.cur)})`:'')+(o.box==='sham'?' · شام كاش':'');let left=amt;
 if((EDITION==='inst'||EDITION==='dev'||EDITION==='moto'||EDITION==='barber')&&window.__k19){const K=__k19,open=K.ctrs().filter(x=>x.cid===d.id&&x.cur===to&&x.st!=='bad').sort((x,y)=>x.t-y.t);for(const ct of open){if(left<=0)break;const r=K.ctState(ct).rem;if(r<=0)continue;const v=rCur(Math.min(r,left),to);left=rCur(left-v,to);ct.u=Date.now();DB.ledger.push(Object.assign({id:uid(),amt:-v,note:`قسط عقد ${ct.no}`+nt,ct:ct.id,dev:DB.lic.dev,meth:o.box},base,xtra(v)))}}
 if(left>0)DB.ledger.push(Object.assign({id:uid(),amt:-left,note:'دفعة مستلمة'+nt},base,xtra(left)));
 logA(`دفعة من ${c?c.name:''}: ${money(a,o.cur)}${o.box==='sham'?' شام كاش':''}`);ui.dp=null;flush();toast('تم تسجيل الدفعة');back()};
SHEET_RESET.paydebt=()=>{ui.dp=null};
}
window.__k21={drawerCalc:()=>drawerCalc(),balance:id=>balance(id),IN,back:f=>back(f),stack:()=>stack.length};
/* ============ التقسيط: شراء البضاعة من التجار (كاش أو دين) + بضاعة مو موجودة بالمخزن ============ */
if(EDITION==='inst'||EDITION==='dev'||EDITION==='moto'||EDITION==='barber'){
const sups=()=>DB.suppliers||(DB.suppliers=[]);
const supByName=n=>sups().find(s=>norm(s.name)===norm(n));
function supGet(id,name,phone){let s=id&&sups().find(x=>x.id===id);if(!s&&name){s=supByName(name);if(!s){s={id:uid(),name:name.trim(),phone:toLatin(phone||'').trim(),t:Date.now()};sups().push(s)}}return s||null}
function buyRecord(s,items,cur,paid,box,note){const t=Date.now(),tot=items.reduce((a,i)=>a+i.c*i.q,0);
 if(s){DB.sledger.push({id:uid(),ib:1,sid:s.id,amt:tot,cur,note:(note?note+': ':'')+items.map(i=>(i.q>1?i.q+'× ':'')+i.n).join('، '),t});
  if(paid>0)DB.sledger.push({id:uid(),ib:1,sid:s.id,amt:-Math.min(paid,tot),cur,note:'دفعة مع الفاتورة'+(box==='sham'?' · شام كاش':''),t:t+1,drawer:true,box})}
 else if(paid>0)DB.expenses.push({id:uid(),ib:1,amt:Math.min(paid,tot),cur,cat:'بضاعة',note:items.map(i=>i.n).join('، '),t,drawer:true,box,by:curUserName()});return tot}
/* زر بالشاشة الرئيسية */
{const f=vInst;vInst=function(){const h=f();return h.replace('data-v="isync">⇅ نقل بين الأجهزة</button></div>','data-v="isync">⇅ نقل بين الأجهزة</button></div><button class="btn ghost wide mt" data-a="ibuy">🛒 شراء بضاعة من تاجر</button>')};window.vInst=vInst}
A.ibuy=()=>{ui.ib={sid:'',sn:'',sp:'',items:[],cur:S().icur||'USD',paid:'',box:'cash',note:'',q:''};open('ibuy',{},true)};
SH.ibuy=()=>{const o=ui.ib,s=o.sid&&sups().find(x=>x.id===o.sid),sl=sups().filter(x=>!o.sq||norm(x.name).includes(norm(o.sq))).slice(0,6),pl=o.q?pSort(DB.products.filter(p=>pMatch(p,norm(o.q))),norm(o.q)).slice(0,6):[];
 const tot=o.items.reduce((a,i)=>a+i.c*i.q,0),mC=v=>money(o.cur==='USD'?Math.round(v*100)/100:Math.round(v),o.cur);
 return `<h3>🛒 شراء بضاعة</h3>
 <p class="note" style="margin:0 0 4px"><b>١. التاجر</b></p>${s?`<div class="li" style="margin:0"><div class="gr"><b>${esc(s.name)}</b><small>${esc(s.phone||'')}</small></div><button class="btn sm ghost" data-a="ibsx">تغيير</button></div>`
 :`<input class="inp" data-i="ibsq" value="${esc(o.sq||'')}" placeholder="ابحث عن تاجر…"><div id="ibsl">${sl.map(x=>`<button class="li" data-a="ibs" data-id="${x.id}" style="margin:4px 0"><div class="gr"><b>${esc(x.name)}</b></div></button>`).join('')}</div>
 <div class="g2"><label class="f" style="margin:6px 0 0">أو تاجر جديد<input id="ib_sn" value="${esc(o.sn)}"></label><label class="f" style="margin:6px 0 0">هاتفو<input id="ib_sp" inputmode="tel" value="${esc(o.sp)}"></label></div>`}
 <p class="note" style="margin:12px 0 4px"><b>٢. البضاعة</b></p>${seg('ibcur',o.cur,[['USD','بالدولار $'],['SYP','بالليرة']])}
 ${o.items.map((i,n)=>`<div class="li" style="margin:6px 0"><div class="gr"><b>${esc(i.n)}${i.pid?'':' <small style="color:var(--mut)">(جديدة)</small>'}</b><small>${fq(i.q)} × ${mC(i.c)}${i.sp?' · بيع كاش '+mC(i.sp):''}</small></div><button class="ib sm" data-a="ibdel" data-n="${n}">${ic('trash')}</button></div>`).join('')}
 <input class="inp mt" data-i="ibq" value="${esc(o.q)}" placeholder="ابحث بالمخزن…"><div id="ibpl">${pl.map(p=>`<button class="li" data-a="ibp" data-id="${p.id}" style="margin:4px 0"><div class="gr"><b>${esc(p.name)}</b><small>بالمخزن ${fq(p.stock||0)}</small></div></button>`).join('')}</div>
 <div class="g2" style="grid-template-columns:2fr 1fr"><label class="f" style="margin:6px 0 0">الاسم${o.pick?' (من المخزن)':' (أو بضاعة جديدة)'}<input id="ib_n" value="${esc(o.pick?((prodById(o.pick)||{}).name||''):'')}" ${o.pick?'readonly':''} placeholder="مثلاً: براد LG 18 قدم"></label><label class="f" style="margin:6px 0 0">العدد<input id="ib_q" inputmode="decimal" value="1"></label></div>
 <div class="g2"><label class="f" style="margin:6px 0 0">سعر الشراء للوحدة<input id="ib_c" inputmode="decimal"></label><label class="f" style="margin:6px 0 0">سعر البيع كاش (اختياري)<input id="ib_s" inputmode="decimal"></label></div>
 <button class="btn ghost wide" data-a="ibadd" style="margin-top:6px">${ic('plus')} أضف للفاتورة</button>
 <p class="note" style="margin:12px 0 4px"><b>٣. الدفع</b></p><div class="kv"><span>المجموع</span><b>${mC(tot)}</b></div>
 <div class="g2"><label class="f" style="margin:0">دفعتلو هلأ<input id="ib_paid" inputmode="decimal" value="${esc(o.paid)}" placeholder="0 = كلو دين"></label><div class="f" style="margin:0">من وين؟${seg('ibbox',o.box,[['cash','كاش'],['sham','شام كاش']])}</div></div>
 <p class="note">الباقي بيتسجّل دين عليك للتاجر، وبتلاقيه بالحسابات ← الموردين.</p>
 <button class="btn pri wide" data-a="ibsave">${ic('check')} حفظ الشراء</button>`};
const ibKeep=()=>{const o=ui.ib;const g=id=>{const e=$('#'+id);return e?e.value:null};const sn=g('ib_sn'),sp=g('ib_sp'),pd=g('ib_paid');if(sn!=null)o.sn=sn;if(sp!=null)o.sp=sp;if(pd!=null)o.paid=pd};
IN.ibsq=v=>{ui.ib.sq=v;const e=$('#ibsl');if(e)e.innerHTML=sups().filter(x=>!v||norm(x.name).includes(norm(v))).slice(0,6).map(x=>`<button class="li" data-a="ibs" data-id="${x.id}" style="margin:4px 0"><div class="gr"><b>${esc(x.name)}</b></div></button>`).join('')};
IN.ibq=v=>{ui.ib.q=v;const e=$('#ibpl');if(e)e.innerHTML=(v?pSort(DB.products.filter(p=>pMatch(p,norm(v))),norm(v)).slice(0,6):[]).map(p=>`<button class="li" data-a="ibp" data-id="${p.id}" style="margin:4px 0"><div class="gr"><b>${esc(p.name)}</b><small>بالمخزن ${fq(p.stock||0)}</small></div></button>`).join('')};
A.ibs=d=>{ibKeep();ui.ib.sid=d.id;render()};A.ibsx=()=>{ibKeep();ui.ib.sid='';render()};
A.ibcur=d=>{ibKeep();if(ui.ib.items.length&&ui.ib.cur!==d.v)return toast('احذف البضاعة أول لتغيّر العملة');ui.ib.cur=d.v;render()};A.ibbox=d=>{ibKeep();ui.ib.box=d.v;render()};
A.ibp=d=>{ibKeep();ui.ib.pick=d.id;ui.ib.q='';render()};
A.ibdel=d=>{ibKeep();ui.ib.items.splice(+d.n,1);render()};
A.ibadd=()=>{ibKeep();const o=ui.ib,p=o.pick&&prodById(o.pick),n=p?p.name:val('ib_n'),q=num(val('ib_q'))||1,c=num(val('ib_c')),sp=num(val('ib_s'));if(!n)return toast('اكتب اسم البضاعة أو اختارها');if(!(c>0))return toast('اكتب سعر الشراء');
 o.items.push({pid:p?p.id:'',n,q,c,sp});o.pick='';render()};
A.ibsave=()=>{ibKeep();const o=ui.ib;if(!o.items.length)return toast('ضيف البضاعة');const s=supGet(o.sid,o.sn,o.sp),paid=num(o.paid),tot=o.items.reduce((a,i)=>a+i.c*i.q,0);
 if(!s&&paid<tot)return toast('اختار التاجر أو اكتب اسمو، لأنو في مبلغ دين عليك');
 for(const i of o.items){let p=i.pid&&prodById(i.pid);const cS=o.cur;if(!p){p={id:uid(),name:i.n,barcode:typeof nextSku==='function'?nextSku():'',price:i.sp||Math.round(i.c*1.1*100)/100,cur:cS,cost:i.c,ccur:cS,track:true,stock:0,cat:'',sold:0,t:Date.now()};DB.products.push(p)}
  p.track=true;p.stock=r3((p.stock||0)+i.q);p.cost=i.c;p.ccur=cS;if(i.sp)p.price=i.sp,p.cur=cS}
 buyRecord(s,o.items.map(i=>({n:i.n,q:i.q,c:i.c})),o.cur,paid,o.box,'شراء بضاعة');
 logA(`شراء بضاعة${s?' من '+s.name:''}: ${money(tot,o.cur)}${paid>0?' (مدفوع '+money(Math.min(paid,tot),o.cur)+')':''}`);flush();ui.ib=null;back();toast('انحفظ ✅ البضاعة نزلت عالمخزن')};
/* عقد التقسيط: بضاعة مو موجودة بالمخزن → سعر الشراء ومن أي تاجر */
{const f=SH.ctform;SH.ctform=()=>{let h=f();const o=ui.cf;
 h=h.replace('<label class="f" style="margin:6px 0 0">سعر الكاش<input id="cf_ip" inputmode="decimal"></label></div>','<label class="f" style="margin:6px 0 0">سعر الكاش<input id="cf_ip" inputmode="decimal"></label></div><label class="f" style="margin:6px 0 0">سعر الشراء (إذا جبتها من برّا)<input id="cf_ic" inputmode="decimal" placeholder="اختياري: للربح وللدين عالتاجر"></label>');
 const fr=o.items.filter(i=>!i.pid&&i.cost>0);if(fr.length){const sl=sups();h=h.replace('<p class="note" style="margin:12px 0 4px"><b>٤. الأقساط</b></p>',`<div class="card" style="padding:8px 12px;background:var(--lowbg)"><b style="font-size:13px">🛒 البضاعة اللي جبتها من برّا (${fr.length})</b>
  <label class="f" style="margin:6px 0 0">من أي تاجر؟<input id="cf_sup" list="cfsupl" value="${esc(o.bsup||'')}" placeholder="اسم التاجر (فاضي = دفعتها كاش)"><datalist id="cfsupl">${sl.map(s=>`<option value="${esc(s.name)}">`).join('')}</datalist></label>
  <div class="g2"><label class="f" style="margin:6px 0 0">دفعتلو هلأ<input id="cf_bpaid" inputmode="decimal" value="${esc(o.bpaid!=null?o.bpaid:'')}" placeholder="0 = كلو دين"></label><div class="f" style="margin:6px 0 0">من وين؟${seg('cfbbox',o.bbox||'cash',[['cash','كاش'],['sham','شام كاش']])}</div></div></div>
  <p class="note" style="margin:12px 0 4px"><b>٤. الأقساط</b></p>`)}
 return h}}
const cfKeep=()=>{const o=ui.cf;if(!o)return;const a=$('#cf_sup'),b=$('#cf_bpaid');if(a)o.bsup=a.value;if(b)o.bpaid=b.value};
A.cfbbox=d=>{cfKeep();ui.cf.bbox=d.v;render()};
{const f=A.cfadd;A.cfadd=(d,el,e)=>{cfKeep();const c=num(val('cf_ic')),n0=ui.cf.items.length;f(d,el,e);if(c>0&&ui.cf.items.length>n0)ui.cf.items[ui.cf.items.length-1].cost=c,render()}}
{const f=A.cfsave;A.cfsave=(d,el,e)=>{cfKeep();const o=ui.cf,fr=o?o.items.filter(i=>!i.pid&&i.cost>0).map(i=>({n:i.name,q:num(i.q||1),c:num(i.cost)})):[],cur=o&&o.cur,sup=o&&o.bsup,bp=num(o&&o.bpaid),box=(o&&o.bbox)||'cash',n0=(DB.contracts||[]).length;
 if(fr.length&&!(sup||'').trim()){const tot=fr.reduce((a,i)=>a+i.c*i.q,0);if(bp<tot&&o.bpaid!=null&&String(o.bpaid).trim()!=='')return toast('اكتب اسم التاجر لأنو في مبلغ دين عليك')}
 const r=f(d,el,e);if(fr.length&&(DB.contracts||[]).length>n0){const s=(sup||'').trim()?supGet('',sup.trim(),''):null;const tot=fr.reduce((a,i)=>a+i.c*i.q,0);buyRecord(s,fr,cur,s?bp:(String(o.bpaid||'').trim()===''?tot:bp),box,'لعقد تقسيط '+DB.ctseq);flush()}return r}}
}

/* نقل التقسيط بين الموبايل واللابتوب: كمان مشتريات البضاعة من التجار ودفعاتهم */
if((EDITION==='inst'||EDITION==='dev'||EDITION==='moto'||EDITION==='barber')&&typeof A.isexp==='function'){
{const f=A.isexp;A.isexp=async(...a)=>{const sf=shareFile;shareFile=(n,t,body,...r)=>{try{const d=JSON.parse(body);if(d&&d.kh==='inst-sync'){const sp=DB.sledger.filter(l=>l.ib||(l.drawer&&l.amt<0));d.suppliers=(DB.suppliers||[]).filter(s=>sp.some(l=>l.sid===s.id));d.sledger=sp;d.bexp=DB.expenses.filter(e=>e.ib);body=JSON.stringify(d)}}catch(e){}return sf(n,t,body,...r)};try{return await f(...a)}finally{shareFile=sf}}}
{const f=CH.isimp;CH.isimp=async(v,el)=>{const fl=el.files&&el.files[0];let x=null;try{x=fl?JSON.parse(await fl.text()):null}catch(e){}
 let ns=0;if(x&&x.kh==='inst-sync'){DB.suppliers=DB.suppliers||[];for(const s of x.suppliers||[])if(!DB.suppliers.some(y=>y.id===s.id))DB.suppliers.push(s);
  const hs=new Set(DB.sledger.map(l=>l.id));for(const l of x.sledger||[])if(!hs.has(l.id)){DB.sledger.push(l);ns++}
  const he=new Set(DB.expenses.map(e=>e.id));for(const e of x.bexp||[])if(!he.has(e.id)){DB.expenses.push(e);ns++}}
 const fake={files:[new File([JSON.stringify(x||{})],'x.json')]};await f(v,fl?fake:el);if(ns)setTimeout(()=>toast(`+ ${ns} حركة مشتريات/دفعات للتجار ✅`,5000),800)}}
}
/* ============ الكاش والشام كاش: كل واحد فيه ليرة ودولار (لحال أو مع بعض) ============ */
if(!LITE&&typeof SPL!=='undefined'){
const PK={cash:[['cs','ليرة','SYP'],['cu','دولار','USD']],sham:[['ss','ليرة','SYP'],['su','دولار','USD']]};
const mainK=m=>m==='cash'?(S().cur==='USD'?'cu':'cs'):(S().cur==='USD'?'su':'ss');
function pkInit(m){const t=payTotal();ui.pay.split={cs:'',cu:'',ss:'',su:''};ui.pay.split[mainK(m)]=String(t);ui.pay.splitM=m;ui.pay.shc=S().cur;ui.pay.paid=t;ui.pay.ps=m==='sham'?t:0}
{const f=SH.pay;SH.pay=p=>{const m=ui.pay&&ui.pay.method;if(m!=='cash'&&m!=='sham')return f(p);if(ui.pay.splitM!==m||!ui.pay.split)pkInit(m);ui.pay.shc=S().cur;
 let h=f(p);h=h.replace(/<div class="opt"><div class="gr"><b>الشام كاش انحوّل بـ<\/b><\/div><div class="seg">[\s\S]*?<\/div><\/div>/,'');
 const sp=ui.pay.split,t=payTotal(),r=S().rate,need=c=>c===S().cur?money(t):money(c==='USD'?Math.round(conv(t,S().cur,'USD',r)*100)/100:Math.round(conv(t,S().cur,'SYP',r)),c);
 const box=`<p class="note" style="margin:0 0 6px">المطلوب: <b>${need('SYP')}</b> أو <b>${need('USD')}</b> · إذا دفع بعملتين اكتب كل وحدة بخانتها</p><div class="g2">${PK[m].map(([k,tl,c],i)=>`<label class="f" style="margin:0 0 8px">${m==='cash'?'كاش':'شام كاش'} ${tl} <b>${c==='USD'?'$':'ل.س'}</b><input id="sp_${k}" data-i="psplit" data-k="${k}" inputmode="decimal" value="${esc(sp[k]||'')}" placeholder="0"${k===mainK(m)?' data-focus':''}></label>`).join('')}</div><input type="hidden" id="paid" value="${splitCalc().paid}"><input type="hidden" id="psham" value="${splitCalc().sham}">`;
 return h.replace(/<label class="f">المبلغ المدفوع<input id="paid"[^>]*><\/label>/,box)}}
{const f=A.paym;A.paym=(d,el,e)=>{const r=f(d,el,e);if((d.v==='cash'||d.v==='sham')&&ui.pay){pkInit(d.v);render()}return r}}
{const f=A.dosale;A.dosale=(d,el,e)=>{const m=ui.pay&&ui.pay.method;if((m!=='cash'&&m!=='sham')||!ui.pay.split||ui.pay.splitM!==m)return f(d,el,e);
 const sp=ui.pay.split,used=SPL.filter(([k])=>num(sp[k])>0).map(([k])=>k),mk=mainK(m);
 if(used.length<=1&&(!used.length||used[0]===mk)){const keep=ui.pay.split;ui.pay.split=null;ui.pay.shc=S().cur;try{return f(d,el,e)}finally{if(ui.pay)ui.pay.split=keep}}
 ui.pay.method='mix';ui.pay.ps=splitCalc().sham;try{return f(d,el,e)}finally{if(ui.pay&&ui.pay.method==='mix')ui.pay.method=m}}}
}
/* ============ حماية «رجوع» من الكبس مرتين بسرعة (كان ممكن يطلع من البرنامج) ============ */
{let pend=0,q=[];const f=back;back=function(fn,n){if(pend&&Date.now()-pend<2500){if(fn){const pv=ui.afterPop;ui.afterPop=()=>{if(pv)pv();fn()}}return}if(stack.length)pend=Date.now();return f(fn,n)};
 const fo=open;open=function(a,b,c){if(pend&&Date.now()-pend<2500){q.push([a,b,c]);return}return fo(a,b,c)};
 window.addEventListener('popstate',()=>{pend=0;if(q.length){const l=q.splice(0);setTimeout(()=>l.forEach(x=>fo(...x)),0)}},true)}
/* ============ المخزون: رأس المال (قيمة البضاعة) وعدد المنتجات بكل قسم ============ */
if(!LITE&&typeof vInv==='function'){
const stVal=l=>{let c=0,s=0,q=0;for(const p of l){if(!p.track||!(p.stock>0))continue;q+=p.stock;c+=pCost(p)*p.stock;s+=(noSell(p)?pCost(p):pPrice(p))*p.stock}return {c:roundM(c),s:roundM(s),q:r3(q)}};
const dualM=v=>{const o=S().cur==='USD'?'SYP':'USD',x=conv(v,S().cur,o,S().rate),y=o==='USD'?Math.round(x*100)/100:Math.round(x);const sy=S().cur==='USD'?y:v,us=S().cur==='USD'?v:y;return `${money(sy,'SYP')} <span style="color:var(--mut)">|</span> ${money(us,'USD')}`};
{const f=vInv;vInv=function(){let h=f();const cat=ui.inv&&ui.inv.cat||'',all=DB.products,l=cat==='~low'?all:cat?all.filter(p=>p.cat===cat):all,v=stVal(l),hid=typeof ownerLocked==="function"&&ownerLocked();
 for(const c of DB.cats){const n=all.filter(p=>p.cat===c).length;h=h.replace(`data-a="invcat" data-v="${esc(c)}">${esc(c)}</button>`,`data-a="invcat" data-v="${esc(c)}">${esc(c)} <small style="opacity:.7">(${n})</small></button>`)}
 h=h.replace(`data-a="invcat" data-v="">الكل</button>`,`data-a="invcat" data-v="">الكل <small style="opacity:.7">(${all.length})</small></button>`);
 const card=`<div class="card" style="padding:10px 12px;margin:0 0 10px"><b style="font-size:13px">📦 ${cat&&cat!=='~low'?'قسم '+esc(cat):'كل البضاعة'} · ${fmt(l.length)} منتج</b>
 <div class="kv"><span>رأس المال (بسعر التكلفة)</span><b class="num">${hid?'•••':dualM(v.c)}</b></div><div class="kv"><span>قيمتها بسعر البيع</span><b class="num">${hid?'•••':dualM(v.s)}</b></div>${!hid&&v.s>v.c&&v.c>0?`<div class="kv"><span>الربح المتوقع</span><b class="num" style="color:var(--ok)">${dualM(roundM(v.s-v.c))}</b></div>`:''}
 ${l.some(p=>p.track&&p.stock>0&&!pCost(p))?`<small style="color:var(--mut)">بعض المنتجات بلا سعر تكلفة، فرأس المال أكتر من هيك</small>`:''}</div>`;
 const i=h.indexOf('<div id="invlist">');return i<0?h:h.slice(0,i)+card+h.slice(i)};window.vInv=vInv}
}
/* ============ الموردين: الدين بالليرة وما يعادلو بالدولار ============ */
if(!LITE&&typeof tabSup==='function'){const f=tabSup;tabSup=function(){let h=f();const o=S().cur==='USD'?'SYP':'USD';
 for(const s of DB.suppliers){const b=roundM(supBal(s.id));if(b>0){const x=conv(b,S().cur,o,S().rate);h=h.replace(`>علينا ${money(b)}</span>`,`>علينا ${money(b)}<br><small>≈ ${money(o==='USD'?Math.round(x*100)/100:Math.round(x),o)}</small></span>`)}}
 return h}}
/* ============ الإعدادات: الدولار تحت الأسعار عالشاشة ============ */
{const f=setView;setView=function(){const h=f();if(LITE)return h;const c=card('الدولار عالشاشة','',opt('إظهار ما يعادلها بالدولار تحت الأسعار','بيبين عالشاشة بس (البيع، الفاتورة، استعلام السعر، المخزون)، وما بينطبع عالفاتورة',sw(S().usdShow!==false,'tgusd','')));
 const mk='<div class="card"><h3>الدعم الفني</h3>';return h.includes(mk)?h.replace(mk,c+mk):h+c}}
A.tgusd=()=>{S().usdShow=S().usdShow===false;save();render()};

/* ============ نوع النشاط: ميزات مراكز الزيت ما بتطلع إلا إذا اختارها ============ */
if(KIND==='shop'&&!LITE){
{const f=setView;setView=function(){const h=f();const c=card('نوع النشاط','',opt('نوع المحل','ميزات خاصة بتطلع حسب نوع شغلك',seg('bizset',S().biz||'',[['','محل عادي'],['oil','مركز زيت وسيارات']])));
 const mk='<div class="card"><h3>الدعم الفني</h3>';return h.includes(mk)?h.replace(mk,c+mk):h+c}}
A.bizset=d=>{S().biz=d.v;if(d.v==='oil'){S().carlog=true;S().opengal=true;toast('انفتح سجل السيارات 🚗 وفتح الجالونات 🛢️',5000)}else{S().carlog=false}save();render()};
}

/* ============ سجل السيارات: خدمات قابلة للتعديل + تذكير نص أوتوماتيك ============ */
if(KIND==='shop'&&!LITE){
const CL2=()=>S().carlog===true&&S().biz==='oil';
A.crns=()=>{const e=$('#cr_ns'),n=(e&&e.value||'').trim();if(!n)return toast('اكتب اسم الخدمة');const l=(S().csvc||['فلتر زيت','فلتر هوا','فلتر مكيف','فلتر مازوت','فلاش محرك']).slice();if(!l.includes(n))l.push(n);S().csvc=l;if(ui.cr&&!ui.cr.filt.includes(n))ui.cr.filt.push(n);save();render()};
const lastSv=id=>(DB.svcs||[]).filter(s=>s.car===id).sort((a,b)=>b.t-a.t);
function carDue(c){const l=lastSv(c.id),s=l[0];if(!s)return null;if(s.rem||s.done)return null;const now=Date.now();let why='';
 if(s.nextT&&s.nextT<=now+3*864e5)why='مرّ '+Math.round((now-s.t)/864e5)+' يوم على آخر تبديل';
 if(!why&&s.next&&l[1]&&l[1].km&&s.km>l[1].km&&s.t>l[1].t){const rate=(s.km-l[1].km)/((s.t-l[1].t)/864e5),est=s.km+rate*((now-s.t)/864e5);if(est>=s.next-300)why='تقريباً وصلت '+fmt(Math.round(est/100)*100)+' كم (الجاي '+fmt(s.next)+')'}
 return why?{c,s,why}:null}
const dueList=()=>(DB.cars||[]).map(carDue).filter(Boolean).sort((a,b)=>a.s.t-b.s.t);
window.__k21.dueList=dueList;
const waTxt=(c,s)=>`مرحبا ${c.name||''} 🌹\nمعك ${S().store||APPNAME}\nسيارتك ${c.plate}${c.model?' ('+c.model+')':''}\nصار وقت تبديل الزيت 🛢️\nآخر تبديل: ${isoD(s.t)}${s.km?' على عداد '+fmt(s.km)+' كم':''}${s.next?'\nالتبديل الجاي عند عداد: '+fmt(s.next)+' كم':''}\nمنتشرف بزيارتك 🙏`;
A.duewa=d=>{const c=(DB.cars||[]).find(x=>x.id===d.id),s=c&&lastSv(c.id)[0];if(!c||!s)return;if(!c.phone)return toast('ما في رقم لهالسيارة، ضيفو من تعديل البيانات');openWA(c.phone,waTxt(c,s));s.rem=Date.now();logA('تذكير تبديل زيت: '+c.plate);flush();render()};
A.duex=d=>{const c=(DB.cars||[]).find(x=>x.id===d.id),s=c&&lastSv(c.id)[0];if(!s)return;s.done=Date.now();flush();render()};
{const f=P.cars;P.cars=(...a)=>{const h=f(...a),l=dueList();if(!l.length)return h;
 const box=`<div class="card" style="border:2px solid var(--tag)"><b>🔔 صار وقت تبديلها (${l.length})</b><p class="note" style="margin:2px 0 6px">اكبس واتساب، الرسالة جاهزة، بس اضغط إرسال</p>${l.slice(0,50).map(x=>`<div class="li" style="margin:6px 0"><div class="gr"><b>${esc(x.c.plate)}${x.c.name?' · '+esc(x.c.name):''}</b><small>${esc(x.why)}</small></div><button class="btn sm wa" data-a="duewa" data-id="${x.c.id}">${ic('wa')} واتساب</button><button class="ib sm" data-a="duex" data-id="${x.c.id}" aria-label="تجاهل">✕</button></div>`).join('')}</div>`;
 return h.replace('<button class="btn pri wide mt" data-a="crnew">',box+'<button class="btn pri wide mt" data-a="crnew">')}}
const dueBan=()=>{if(!CL2())return '';const n=dueList().length;return n?`<button class="warn" data-a="open" data-v="cars" style="width:100%;margin-bottom:8px">🚗<span style="flex:1">${n} ${n>2&&n<11?'سيارات':'سيارة'} صار وقت تبديل زيتها، اكبس لتبعتلهم تذكير</span></button>`:''};
{const f=notices;notices=function(){return dueBan()+f()}}
{const f=vPos;vPos=function(){const h=f(),b=dueBan();return b&&!h.includes('data-v="cars" style="width:100%')?h.replace('<main class="main">','<main class="main">'+b):h}}
}
/* ============ التقرير: كل شي انباع (اختياري) ============ */
if(!LITE){const f=setView;setView=function(){const h=f();const c=card('تقرير آخر النهار','',opt('كل الأصناف اللي انباعت بالتقرير','كل صنف: كم انباع وبكم، مقسومة حسب الأقسام. إذا مطفي: أكتر 5 بس',sw(S().repAll!==false,'tgrepall','')));
 const mk='<div class="card"><h3>الدعم الفني</h3>';return h.includes(mk)?h.replace(mk,c+mk):h+c};A.tgrepall=()=>{S().repAll=S().repAll===false;save();render()};}
window.__k21.reportText=(k,h)=>reportText(k,h);
/* ============ إغلاق الصندوق: ملخص الوردية اللي انسكّرت (حتى ما يبين إنو كل شي صفّر) ============ */
if(!LITE){const f=tabClose;tabClose=function(){const h=f(),L=DB.closes||[];if(!L.length)return h;const x=L[0],st=L[1]?L[1].t:0,en=x.t;
 const ss=DB.sales.filter(s=>!s.refunded&&s.t>st&&s.t<=en),tot=roundM(ss.reduce((a,s)=>a+conv(s.total,s.cur,S().cur,s.rate),0)),ph=typeof salesPhys==='function'?salesPhys(st+1,en):null;
 const two=o=>o.USD?`${money(o.SYP,'SYP')} + ${money(o.USD,'USD')}`:money(o.SYP,'SYP');
 const c=`<div class="card" style="border:2px solid var(--ok)"><b>✅ الوردية اللي انسكّرت آخر مرة</b><p class="sub" style="margin:2px 0 6px">${st?'من '+dt(st)+' ':''}لـ ${dt(en)}${x.by?' · '+esc(x.by):''}</p>
 <div class="kv"><span>عدد الفواتير</span><b>${fmt(ss.length)}</b></div><div class="kv"><span>المبيعات</span><b>${money(tot)}</b></div>
 ${ph?`<div class="kv"><span>كاش</span><b class="num">${two(ph.cash)}</b></div><div class="kv"><span>شام كاش</span><b class="num">${two(ph.sham)}</b></div>`:''}
 <div class="kv"><span>المفروض بالصندوق</span><b>${money(x.exp,x.cur)}</b></div><div class="kv"><span>انعدّ فعلياً</span><b>${money(x.cnt,x.cur)}</b></div>
 <p class="note" style="margin:6px 0 0">الفواتير كلها محفوظة، بتلاقيها بالمبيعات بالتاريخ. الأرقام تحت (من آخر إغلاق) بتبلّش من صفر لأنها للوردية الجديدة.</p></div>`;
 return c+h}}
/* ============ إغلاق الصندوق بالعملتين: عدّ الليرة لحال والدولار لحال ============ */
if(!LITE){
function drawerPhys(since){const o={SYP:0,USD:0},k=c=>c==='USD'?'USD':'SYP',L=S().cur;if(window.xaBox)for(const m of window.xaBox(since))o[k(m.c)]+=m.v;
 for(const s of DB.sales){if(s.refunded||s.t<=since||!(s.paid>0))continue;if(s.split){let tot=0;for(const [kk,c] of [['cs','SYP'],['cu','USD']]){const v=+s.split[kk]||0;if(v){o[c]+=v}}for(const [kk,c] of [['cs','SYP'],['cu','USD'],['ss','SYP'],['su','USD']])tot+=conv(+s.split[kk]||0,c,s.cur,s.rate);const ch=roundM(tot-s.paid-(+s.tip||0));if(ch>0)o[k(s.cur)]-=ch;continue}
  const cp=cashPart(s);if(cp)o[k(s.cur)]+=cp}
 for(const l of DB.ledger)if(l.t>since&&l.amt<0&&!l.sid&&l.box!=='sham')o[k(l.paidCur||l.cur||L)]+=l.paidCur&&l.paid?l.paid:-l.amt;
 for(const e of DB.expenses)if(e.t>since&&e.drawer&&e.box!=='sham')o[k(e.paidCur||e.cur||L)]-=+(e.paidCur?e.paid:e.amt)||0;
 for(const l of DB.sledger)if(l.t>since&&l.drawer&&l.amt<0&&l.box!=='sham')o[k(l.cur||L)]+=l.amt;
 for(const x of DB.tips||[])if(x.t>since&&x.box==='cash'&&!(x.sp&&x.kind!=='out'))o[k(x.cur||L)]+=(x.kind==='out'?-1:1)*x.amt;
 o.SYP=Math.round(o.SYP);o.USD=Math.round(o.USD*100)/100;return o}
window.__k21.drawerPhys=drawerPhys;
{const f=tabClose;tabClose=function(){let h=f();const c=drawerCalc(),p=drawerPhys(c.since);
 const inp=`<div class="card" style="padding:10px 12px;background:var(--lowbg);margin:8px 0"><b>💵 المفروض بالدرج</b><div class="kv"><span>ليرة</span><b class="num">${money(p.SYP,'SYP')}</b></div><div class="kv"><span>دولار</span><b class="num">${money(p.USD,'USD')}</b></div></div>
 <div class="g2"><label class="f" style="margin:0">الليرة الموجودة فعلياً<input id="cnt_s" data-i="cntv" inputmode="decimal" placeholder="عدّ الليرة"></label><label class="f" style="margin:0">الدولار الموجود فعلياً<input id="cnt_u" data-i="cntv" inputmode="decimal" placeholder="عدّ الدولار"></label></div>
 <input type="hidden" id="cnt" value=""><p class="note" id="cntd"></p>`;
 return h.replace(/<label class="f mt">المبلغ الموجود فعلياً<input id="cnt"[^>]*><\/label>/,inp)}}
IN.cntv=()=>{const a=$('#cnt_s'),b=$('#cnt_u'),h=$('#cnt'),d=$('#cntd');const sv=a?a.value.trim():'',uv=b?b.value.trim():'';if(!h)return;if(sv===''&&uv===''){h.value='';if(d)d.textContent='';return}
 const s=num(sv),u=num(uv),tot=roundM(conv(s,'SYP',S().cur)+conv(u,'USD',S().cur));h.value=String(tot);
 const p=drawerPhys(drawerCalc().since),ds=Math.round(s-p.SYP),du=Math.round((u-p.USD)*100)/100,t=(v,c)=>v===0?'مطابق':(v>0?'زيادة ':'نقص ')+money(Math.abs(v),c);if(d)d.textContent=`ليرة: ${t(ds,'SYP')} · دولار: ${t(du,'USD')}`};
{const f=A.doclose;A.doclose=(d,el,e)=>{const a=$('#cnt_s'),b=$('#cnt_u');const has=a||b;const sv=a?a.value.trim():'',uv=b?b.value.trim():'';const c=drawerCalc(),p=has?drawerPhys(c.since):null;const n0=DB.closes.length;
 const r=f(d,el,e);if(has&&DB.closes.length>n0){const x=DB.closes[0];x.cntS=num(sv);x.cntU=num(uv);x.expS=p.SYP;x.expU=p.USD;flush()}return r}}
}
/* ============ الخنساء للديكور والإنارة والسيراميك: حاسبة البلاط والسيراميك ============ */
if(EDITION==='decor'){
const TC=()=>ui.tc||(ui.tc={mode:'floor',rooms:[{n:'غرفة 1',l:'',w:'',a:''}],h:'2.8',open:'0',pid:'',box:'',waste:String(S().tcWaste||10),bp:''});
const boxOf=p=>{if(!p)return 0;if(p.tile&&+p.box>0)return +p.box;const u=String(p.units||'').split(/[،,]/).map(x=>parseOpt(x.trim())).find(u=>/كرتون|علب|باكيت|صندوق|box/i.test(u.n)&&u.f>0);return u?u.f:0};
function tcCalc(){const o=TC();let area=0,per=0;for(const r of o.rooms){const l=num(r.l),w=num(r.w);if(num(r.a)>0){area+=num(r.a);continue}if(l>0&&w>0){per+=2*(l+w);area+=o.mode==='wall'?2*(l+w)*num(o.h):l*w}}
 if(o.mode==='wall')area=Math.max(0,area-num(o.open));const wst=num(o.waste)/100,need=area*(1+wst),p=o.pid&&prodById(o.pid),bx=num(o.box)||boxOf(p),boxes=bx>0?Math.ceil(need/bx-1e-9):0,m2=bx>0?boxes*bx:need,pr=p?curPrice(p):0,bp=p&&bx?(()=>{const u=String(p.units||'').split(/[،,]/).map(x=>parseOpt(x.trim())).find(u=>u.f===bx&&u.p>0);return u?roundM(u.p):roundM(pr*bx)})():0;
 return {area:Math.round(area*100)/100,need:Math.round(need*100)/100,per:Math.round(per*100)/100,bx,boxes,m2:Math.round(m2*100)/100,pr,bp,total:roundM(bx?boxes*bp:need*pr),p}}
function vTile(){const o=TC(),r=tcCalc(),pl=o.q?pSort(DB.products.filter(p=>pMatch(p,norm(o.q))),norm(o.q)).slice(0,6):[];
 return head('حاسبة البلاط والسيراميك',rateChip())+`<main class="main">${licBanner()}
 <div class="card"><div class="opt" style="padding-top:0"><div class="gr"><b>شو بدك تحسب؟</b></div>${seg('tcmode',o.mode,[['floor','أرضية'],['wall','جدران']])}</div>
 ${o.rooms.map((x,i)=>`<div class="li" style="margin:6px 0;display:block"><div class="frow" style="align-items:center"><input class="inp" data-i="tcr" data-k="n" data-n="${i}" value="${esc(x.n)}" style="margin:0;max-width:130px"><button class="ib sm" data-a="tcdel" data-n="${i}" aria-label="حذف">${ic('trash')}</button></div>
  <div class="g2" style="grid-template-columns:1fr 1fr 1fr;margin-top:6px"><label class="f" style="margin:0">الطول (م)<input data-i="tcr" data-k="l" data-n="${i}" inputmode="decimal" value="${esc(x.l)}"></label><label class="f" style="margin:0">العرض (م)<input data-i="tcr" data-k="w" data-n="${i}" inputmode="decimal" value="${esc(x.w)}"></label><label class="f" style="margin:0">أو المساحة م²<input data-i="tcr" data-k="a" data-n="${i}" inputmode="decimal" value="${esc(x.a)}"></label></div></div>`).join('')}
 <button class="btn ghost wide" data-a="tcadd">${ic('plus')} غرفة / مساحة تانية</button>
 ${o.mode==='wall'?`<div class="g2 mt"><label class="f" style="margin:0">ارتفاع التلبيس (م)<input data-i="tcv" data-k="h" inputmode="decimal" value="${esc(o.h)}"></label><label class="f" style="margin:0">ينقص أبواب وشبابيك (م²)<input data-i="tcv" data-k="open" inputmode="decimal" value="${esc(o.open)}"></label></div>`:''}</div>
 <div class="card"><b>البلاط</b>${r.p?`<div class="li" style="margin:6px 0"><div class="gr"><b>${esc(r.p.name)}</b><small>${money(r.pr)} للمتر${usdS(r.pr)?' · ≈ '+eqM(r.pr):''}</small></div><button class="btn sm ghost" data-a="tcpx">تغيير</button></div>`
 :`<input class="inp mt" data-i="tcq" value="${esc(o.q||'')}" placeholder="ابحث عن البلاط بالمخزن (اختياري)"><div id="tcpl">${pl.map(p=>`<button class="li" data-a="tcp" data-id="${p.id}" style="margin:4px 0"><div class="gr"><b>${esc(p.name)}</b><small>${money(curPrice(p))}${boxOf(p)?' · الكرتونة '+fq(boxOf(p))+' م²':''}</small></div></button>`).join('')}</div>`}
 <div class="g2 mt"><label class="f" style="margin:0">م² بالكرتونة<input data-i="tcv" data-k="box" inputmode="decimal" value="${esc(o.box||(r.p&&boxOf(r.p)?String(boxOf(r.p)):''))}" placeholder="مثلاً 1.44"></label><label class="f" style="margin:0">هدر وقص %<input data-i="tcv" data-k="waste" inputmode="decimal" value="${esc(o.waste)}"></label></div></div>
 <div class="card" id="tcres">${tcRes(r)}</div>
 <div class="g2"><button class="btn pri" data-a="tc2cart" ${r.p&&r.boxes?'':'disabled'}>${ic('cart')} حطّ بالفاتورة</button><button class="btn wa" data-a="tcwa">${ic('wa')} إرسال للزبون</button></div>
 <button class="btn ghost wide mt" data-a="tcclr">حساب جديد</button><div style="height:70px"></div></main>`+navBar()}
window.vTile=vTile;
const tcRes=r=>`<b>النتيجة</b><div class="kv mt"><span>المساحة</span><b class="num">${fmt(r.area)} م²</b></div><div class="kv"><span>مع الهدر</span><b class="num">${fmt(r.need)} م²</b></div>
 ${r.bx?`<div class="tag lg mt" style="display:flex;justify-content:space-between;padding:12px"><span>الكراتين</span><span>${fmt(r.boxes)} كرتونة = ${fmt(r.m2)} م²</span></div>`:'<p class="note">اكتب كم م² بالكرتونة لتطلع عدد الكراتين</p>'}
 ${r.p&&r.p.track&&r.bx&&r.m2>r.p.stock+1e-6?`<div class="warn err mt">المتوفر بالمخزن ${fmt(r.p.stock)} م² (${fmt(Math.floor(r.p.stock/r.bx+1e-9))} كرتونة) بس</div>`:''}${r.per&&TC().mode==='floor'?`<div class="kv"><span>محيط (للنعلات)</span><b class="num">${fmt(r.per)} م.ط</b></div>`:''}
 ${r.p&&r.total?`<div class="kv mt"><span>السعر</span><b class="num" style="font-size:18px">${money(r.total)}</b></div><div class="kv"><span>يعني</span><b class="num">${eqM(r.total)}</b></div>`:''}`;
const tcUp=()=>{const e=$('#tcres');if(e)e.innerHTML=tcRes(tcCalc())};
IN.tcr=(v,el)=>{const o=TC(),r=o.rooms[+el.dataset.n];if(r){r[el.dataset.k]=v;if(el.dataset.k==='a'&&v){}}tcUp()};
IN.tcv=(v,el)=>{const o=TC();o[el.dataset.k]=v;if(el.dataset.k==='waste'&&num(v)>=0){S().tcWaste=num(v)}tcUp()};
IN.tcq=v=>{TC().q=v;const e=$('#tcpl');if(e)e.innerHTML=(v?pSort(DB.products.filter(p=>pMatch(p,norm(v))),norm(v)).slice(0,6):[]).map(p=>`<button class="li" data-a="tcp" data-id="${p.id}" style="margin:4px 0"><div class="gr"><b>${esc(p.name)}</b><small>${money(curPrice(p))}${boxOf(p)?' · الكرتونة '+fq(boxOf(p))+' م²':''}</small></div></button>`).join('')};
A.tcmode=d=>{TC().mode=d.v;render()};A.tcadd=()=>{const o=TC();o.rooms.push({n:'غرفة '+(o.rooms.length+1),l:'',w:'',a:''});render()};
A.tcdel=d=>{const o=TC();o.rooms.splice(+d.n,1);if(!o.rooms.length)o.rooms.push({n:'غرفة 1',l:'',w:'',a:''});render()};
A.tcp=d=>{const o=TC(),p=prodById(d.id);o.pid=d.id;o.q='';o.box=p&&boxOf(p)?String(boxOf(p)):o.box;render()};A.tcpx=()=>{TC().pid='';render()};
A.tcclr=()=>{ui.tc=null;render()};
A.tc2cart=()=>{const r=tcCalc();if(!r.p||!r.boxes)return;ui.varPick={n:'كرتونة',f:r.bx,p:r.bp};const it=addCart('sale',r.p,r.boxes);if(it)it.name=r.p.name+' · '+r.boxes+' كرتونة ('+fmt(r.m2)+' م²)';tab='pos';render();toast(`انضاف ${r.boxes} كرتونة للفاتورة ✅`)};
A.tcwa=()=>{const o=TC(),r=tcCalc();if(!r.area)return toast('اكتب المساحات أول');
 shareText(`📐 *حساب ${o.mode==='wall'?'تلبيس جدران':'بلاط أرضية'}*\n${S().store||''}\n──────────\n${o.rooms.filter(x=>num(x.a)||num(x.l)).map(x=>`• ${x.n}: ${num(x.a)?fmt(num(x.a))+' م²':fmt(num(x.l))+' × '+fmt(num(x.w))+' م'}`).join('\n')}\n\nالمساحة: ${fmt(r.area)} م²\nمع الهدر (${fmt(num(o.waste))}%): ${fmt(r.need)} م²\n${r.bx?`المطلوب: *${r.boxes} كرتونة* (${fmt(r.m2)} م²)\n`:''}${r.p?`البلاط: ${r.p.name}\n`:''}${r.total?`*السعر: ${money(r.total)}* (≈ ${eqM(r.total)})\n`:''}──────────\n${APPNAME}`)};
/* منتج بلاط: البيع والمخزون بالمتر المربع */
const tBox=p=>p&&p.tile&&+p.box>0?+p.box:0;window.tBox=tBox;
{const f=stockBadge;stockBadge=function(p,used,long){const h=f(p,used,long),b=tBox(p);if(!b||!p.track)return h;const left=r3(p.stock-(used||0)),bx=Math.floor(left/b+1e-9);
 return h.replace(/^(<span class="badge[^"]*">)[^<]*<\/span>[\s\S]*$/,`$1${fmt(left)} م²</span>${long?`<small style="display:block;margin-top:3px;color:var(--mut)">${fmt(bx)} كرتونة</small>`:''}`)}}
{const f=P.prod;P.prod=p=>{let h=f(p);const d=ui.pd||{};const pr=num(d.price),b=num(d.box);
 const c=`<div class="card" id="tilecard">${opt('🧱 بلاط / سيراميك / باركيه','البيع والمخزون بالمتر المربع، والكرتونة بتنحسب لحالها',sw(d.tile,'ptg','tile'))}
 ${d.tile?`<div class="g2 mt"><label class="f" style="margin:0">كم م² بالكرتونة<input data-i="tlv" data-k="box" inputmode="decimal" value="${esc(d.box||'')}" placeholder="مثلاً 1.44"></label><label class="f" style="margin:0">قطع بالكرتونة (اختياري)<input data-i="tlv" data-k="pcs" inputmode="numeric" value="${esc(d.pcs||'')}" placeholder="مثلاً 4"></label></div>
 <label class="f mt" style="margin-bottom:0">المخزون بالكراتين (بيتحوّل لأمتار لحالو)<input data-i="tlv" data-k="bxs" inputmode="decimal" value="${esc(d.bxs||'')}" placeholder="مثلاً 100"></label>
 <p class="note" id="tlnote">${tlNote(d)}</p>`:''}</div>`;
 return h.replace('<button class="btn pri wide" data-a="saveprod">',c+'<button class="btn pri wide" data-a="saveprod">').replace('>سعر البيع<',d.tile?'>سعر المتر المربع م²<':'>سعر البيع<').replace('>الكمية المتوفرة<',d.tile?'>الكمية المتوفرة (م²)<':'>الكمية المتوفرة<')}}
const tlNote=d=>{const b=num(d.box),pr=num($('#pp')?$('#pp').value:d.price);let t='سعر البيع فوق = سعر المتر المربع.';if(b>0&&pr>0)t+=` سعر الكرتونة = <b>${money(roundM(pr*b),d.cur||S().cur)}</b>`;if(b>0&&num(d.pcs)>0)t+=` · القطعة ${fmt(Math.round(b/num(d.pcs)*1e4)/1e4)} م²`;return t};
IN.tlv=(v,el)=>{const d=ui.pd;if(!d)return;d[el.dataset.k]=v;if((el.dataset.k==='bxs'||el.dataset.k==='box')&&num(d.bxs)>0&&num(d.box)>0){const e=$('#ps');if(e){e.value=String(Math.round(num(d.bxs)*num(d.box)*100)/100);d.stock=e.value}if(!d.track){d.track=true}}const n=$('#tlnote');if(n)n.innerHTML=tlNote(d)};
{const f=A.editprod;A.editprod=(d,el,e)=>{f(d,el,e);const p=prodById(d.id);if(p&&ui.pd&&ui.pd.id===p.id){ui.pd.tile=!!p.tile;ui.pd.box=p.box||'';ui.pd.pcs=p.pcs||'';render()}}}
{const f=A.saveprod;A.saveprod=(d,el,e)=>{const x=readProd(),w=ui.pd||{},n=DB.products.length;f(d,el,e);const p=x.id?prodById(x.id):(DB.products.length>n?DB.products[DB.products.length-1]:null);if(!p||p.name!==x.name)return;
 if(w.tile&&num(w.box)>0){p.tile=1;p.box=num(w.box);p.pcs=num(w.pcs)||0;const rest=String(p.units||'').split(/[،,]/).map(t=>t.trim()).filter(t=>t&&!/^كرتون/.test(t));p.units=['كرتونة='+p.box].concat(rest).join(', ')}
 else if(!w.tile&&p.tile){delete p.tile;delete p.box;delete p.pcs}flush()}}
{const f=SH.varpick;SH.varpick=()=>{const h=f(),p=(ui.varP||{}).p;return tBox(p)?h.replace(/data-v="قطعة"([^>]*)>قطعة/,'data-v="م²"$1>م²'):h}}
{const f=vInv;vInv=function(){const h=f(),T=DB.products.filter(p=>tBox(p)&&p.track&&(!ui.inv.cat||ui.inv.cat==='~low'||p.cat===ui.inv.cat));if(!T.length)return h;
 const m2=T.reduce((a,p)=>a+Math.max(0,p.stock),0),bx=T.reduce((a,p)=>a+Math.floor(Math.max(0,p.stock)/p.box+1e-9),0),v=roundM(T.reduce((a,p)=>a+Math.max(0,p.stock)*curPrice(p),0));
 return h.replace('<div id="invlist">',`<div class="card" style="display:flex;gap:10px;align-items:center;padding:12px"><span style="font-size:26px">🧱</span><div class="gr" style="flex:1"><b>مخزون البلاط${ui.inv.cat&&ui.inv.cat!=='~low'?' · '+esc(ui.inv.cat):''}</b><small style="display:block"><bdi>${fmt(Math.round(m2*100)/100)} م²</bdi> = <bdi>${fmt(bx)} كرتونة</bdi><br>${T.length} أصناف</small></div><div style="text-align:left"><b class="num">${money(v)}</b><br><small class="sub">${eqM(v)}</small></div></div><div id="invlist">`)}}
{const f=seed;seed=function(k){f(k);const S0=t0=>{DB.products=[];DB.cats=[]};S0();const r=S().rate||130,L=[
 ['سيراميك أرضية 60×60 رمادي مطفي',9,'USD','سيراميك',1.44,4,200],['بورسلان 120×60 رخامي لامع',16,'USD','بورسلان',1.44,2,150],['سيراميك جدران حمام 30×60',7,'USD','سيراميك',1.44,8,120],['باركيه خشبي 8 مم',11,'USD','باركيه',2.2,0,80],
 ['ثريا كريستال 8 لمبات',120,'USD','إنارة',0,0,5],['سبوت ليد 7 واط',2.5,'USD','إنارة',0,0,100],['شريط ليد 5 متر',6,'USD','إنارة',0,0,30],['لوح جبس بورد',5,'USD','ديكور',0,0,60],['لاصق بلاط 25 كغ',4,'USD','مواد تركيب',0,0,40],['روبة (ترويب) 2 كغ',1.5,'USD','مواد تركيب',0,0,50]];
 L.forEach(([name,price,cur,cat,box,pcs,stock],i)=>{const p={id:uid(),name,barcode:'',price,cur,link:true,cost:0,ccur:cur,track:true,stock,cat,sold:0,t:Date.now()+i,d:1};if(box){p.tile=1;p.box=box;p.pcs=pcs;p.units='كرتونة='+box}DB.products.push(p);if(!DB.cats.includes(cat))DB.cats.push(cat)})}}
{const f=demoClear;demoClear=function(){f();const dc=['سيراميك','بورسلان','باركيه','إنارة','ديكور','مواد تركيب'];DB.cats=DB.cats.filter(c=>!dc.includes(c)||DB.products.some(p=>p.cat===c));flush()}}
/* خدمات سريعة بالفاتورة: تركيب وتوصيل */
{const f=vPos;vPos=function(){const h=f();if(h.includes('data-a="dcsvc"'))return h;const b=`<div class="g2" style="margin:6px 0"><button class="btn ghost sm" data-a="dcsvc" data-v="تركيب">🔧 + تركيب</button><button class="btn ghost sm" data-a="dcsvc" data-v="توصيل">🚚 + توصيل</button></div>`;
 return h.replace('<button class="btn ghost" data-a="manual" data-v="sale">',b+'<button class="btn ghost" data-a="manual" data-v="sale">')}}
A.dcsvc=d=>{ui.dsv={n:d.v};open('dcsvc',{},true)};
SH.dcsvc=()=>`<h3>${esc(ui.dsv.n)}</h3><label class="f">الأجرة<input id="dsv_a" inputmode="decimal" data-focus></label><label class="f">ملاحظة (اختياري)<input id="dsv_n" placeholder="${ui.dsv.n==='توصيل'?'مثلاً: لحلب الجديدة':'مثلاً: تركيب 4 ثريات'}"></label><button class="btn pri wide" data-a="dcsvcok">${ic('check')} أضف للفاتورة</button>`;
A.dcsvcok=()=>{const a=num(val('dsv_a'));if(!(a>0))return toast('اكتب الأجرة');const n=val('dsv_n');carts.sale.push({pid:'',name:ui.dsv.n+(n?' - '+n:''),price:a,cost:0,qty:1});back();render();toast('انضاف ✅')};
}
