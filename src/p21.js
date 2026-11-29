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
