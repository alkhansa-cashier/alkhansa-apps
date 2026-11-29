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
 return l.slice(0,300).map(([c,s])=>`<button class="li" data-a="open" data-v="car" data-id="${c.id}"><span class="av">🚗</span><div class="gr"><b>${esc(c.plate)}${c.model?' · '+esc(c.model):''}</b><small>${esc(c.name||'')}${c.phone?' · '+esc(c.phone):''}</small><small>${s?`آخر تبديل ${daysAgo(s.t)} · ${esc(s.oil||'')}${s.next?' · الجاي عند '+kmF(s.next):''}`:'ما في تبديلات'}</small></div></button>`).join('')}
IN.crq=v=>{ui.crq=v;const q=norm(v),qp=plateN(v);let l=cars().map(c=>[c,carSv(c.id)[0]]);if(q)l=l.filter(([c])=>plateN(c.plate).includes(qp)||norm(c.model||'').includes(q)||norm(c.name||'').includes(q)||String(c.phone||'').includes(toLatin(v)));l.sort((a,b)=>((b[1]||{}).t||b[0].t)-((a[1]||{}).t||a[0].t));const e=$('#crlist');if(e)e.innerHTML=crList(l)};

/* ============ صفحة السيارة ============ */
P.car=p=>{const c=carById(p.id);if(!c)return head('سيارة','',true)+'<main class="main"></main>';const l=carSv(c.id),s=l[0];
 return head(c.plate,'',true)+`<main class="main">
 <div class="card"><div class="kv"><span>رقم السيارة</span><b>${esc(c.plate)}</b></div>${c.model?`<div class="kv"><span>نوع السيارة</span><b>${esc(c.model)}</b></div>`:''}
 <div class="kv"><span>صاحبها</span><b>${esc(c.name||'—')}</b></div>${c.phone?`<div class="kv"><span>الهاتف</span><b>${esc(c.phone)}</b></div>`:''}
 ${s?`<div class="tag lg mt" style="display:flex;justify-content:space-between;padding:12px"><span>التبديل الجاي</span><span>${kmF(s.next)}</span></div>`:''}</div>
 <button class="btn pri wide" data-a="crnew" data-id="${c.id}">${ic('plus')} تبديل زيت جديد</button>
 <div class="g2 mt">${c.phone&&s?`<button class="btn wa" data-a="crwa" data-id="${c.id}">${ic('wa')} تذكير واتساب</button>`:''}<button class="btn ghost" data-a="credit" data-id="${c.id}">✏️ تعديل البيانات</button></div>
 <h2 class="sec">سجل التبديلات</h2>${l.length?l.map(x=>`<div class="li"><div class="gr"><b>${esc(x.oil||'زيت')}${x.qty?' · '+fq(x.qty)+' لتر':''}</b><small>${dt(x.t)} · العداد ${kmF(x.km)}${x.next?' · الجاي '+kmF(x.next):''}</small>${x.filt&&x.filt.length?`<small>فلاتر: ${esc(x.filt.join('، '))}</small>`:''}${x.note?`<small>${esc(x.note)}</small>`:''}${x.by?`<small>${esc(x.by)}</small>`:''}</div>${monOn()?'':`<button class="ib sm" data-a="crdel" data-id="${x.id}" aria-label="حذف">${ic('trash')}</button>`}</div>`).join(''):empty('box','ما في تبديلات','')}
 <div style="height:40px"></div></main>`};

/* ============ نموذج تبديل الزيت ============ */
const FILT=['فلتر زيت','فلتر هوا','فلتر مكيف','فلتر مازوت'];
A.crnew=d=>{const c=d&&d.id&&carById(d.id),s=c&&carSv(c.id)[0];ui.cr={car:c?c.id:'',plate:c?c.plate:'',model:c?c.model||'':'',name:c?c.name||'':'',phone:c?c.phone||'':'',km:'',oil:s?s.oil||'':'',qty:s&&s.qty?String(s.qty):'',filt:['فلتر زيت'],int:String(S().clkm||5000),note:'',oq:''};open('crf',{},true)};
SH.crf=()=>{const f=ui.cr,ol=f.oq?pSort(DB.products.filter(p=>pMatch(p,norm(f.oq))),norm(f.oq)).slice(0,6):[];const nx=num(f.km)>0?num(f.km)+num(f.int):0;
 return `<h3>${f.car?'تبديل زيت · '+esc(f.plate):'تسجيل تبديل زيت'}</h3>
 ${f.car?'':`<div class="g2"><label class="f" style="margin:0">رقم السيارة *<input data-i="crv" data-k="plate" value="${esc(f.plate)}" placeholder="مثلاً: 123456 حلب" data-focus></label><label class="f" style="margin:0">نوع السيارة<input data-i="crv" data-k="model" value="${esc(f.model)}" placeholder="كيا ريو 2012"></label></div>
 <div class="g2"><label class="f" style="margin:6px 0 0">اسم صاحبها<input data-i="crv" data-k="name" value="${esc(f.name)}"></label><label class="f" style="margin:6px 0 0">الهاتف<input data-i="crv" data-k="phone" inputmode="tel" value="${esc(f.phone)}"></label></div>
 <p class="note" id="crhint"></p>`}
 <div class="g2"><label class="f" style="margin:6px 0 0">عداد السيارة هلأ (كم)<input data-i="crv" data-k="km" inputmode="numeric" value="${esc(f.km)}"${f.car?' data-focus':''}></label><label class="f" style="margin:6px 0 0">التبديل الجاي بعد (كم)<input data-i="crv" data-k="int" inputmode="numeric" value="${esc(f.int)}"></label></div>
 <p class="note" id="crnext">${nx?'التبديل الجاي عند: <b>'+kmF(nx)+'</b>':''}</p>
 <div class="g2" style="grid-template-columns:2fr 1fr"><label class="f" style="margin:0">نوع الزيت<input id="cr_oil" data-i="crv" data-k="oil" value="${esc(f.oil)}" placeholder="مثلاً: ماتريكس 5W-30"></label><label class="f" style="margin:0">الكمية (لتر)<input data-i="crv" data-k="qty" inputmode="decimal" value="${esc(f.qty)}" placeholder="4.5"></label></div>
 <input class="inp mt" data-i="croq" value="${esc(f.oq)}" placeholder="أو اختار الزيت من المخزن…"><div id="crol">${crOl(ol)}</div>
 <p class="note" style="margin:10px 0 4px"><b>الفلاتر</b></p><div class="chips">${FILT.map(x=>`<button class="chip ${f.filt.includes(x)?'on':''}" data-a="crfl" data-v="${x}">${x}</button>`).join('')}</div>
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
 svcs().push({id:uid(),car:c.id,t,km,next:km>0&&iv>0?km+iv:0,oil:f.oil.trim(),qty:num(f.qty),filt:f.filt.slice(),note:f.note.trim(),by:curUserName()});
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
{const f=setView;setView=function(){const h=f(),s=S();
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
 if(paid>0&&diff>0&&diff<lim){ui.pay.paid=paid;return ask(`المدفوع ${money(paid)} والإجمالي ${money(t)}.\nالفرق ${money(diff)} بسيط، بدك تعتبرو خصم (مراعاة) وتسكّر الفاتورة؟`,'اعتبرو خصم',()=>{ui.pay.rd=roundM((+ui.pay.rd||0)+diff);ui.rdOk=true;setTimeout(()=>{try{A.dosale(d,el,e)}finally{ui.rdOk=false}},60)})}
 return f(d,el,e)}}
/* ============ "اليوم" بيبلّش من ساعة بداية الدوام (للمطاعم يلي بتسهر بعد 12) ============ */
{const f=pStart;pStart=function(k){if(k!=='today')return f(k);const h=KIND==='rest'?(S().ohour==null?5:+S().ohour):(+S().dayH||0);if(!h)return f(k);
 const d=new Date();if(d.getHours()<h)d.setDate(d.getDate()-1);d.setHours(h,0,0,0);return d.getTime()}}
