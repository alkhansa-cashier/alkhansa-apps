/* ===== p37: المصروف الشخصي — رمز لكل شخص، سحب مختلط (كاش + شام كاش)، الليرة التركية، واسترجاع رمز صاحب المحل ===== */
if(!LITE){
 const ppl=()=>S().ppl||(S().ppl=[]);
 const pins=()=>S().pplPin||(S().pplPin={});
 const k34=()=>window.__k34||null;
 const curOpts=()=>{const k=k34(),o=[['SYP','ل.س'],['USD','$']];if(k&&k.rateO()){o.splice(1,0,['O',k.OCODE()==='TRY'?'ل.ت':'ل.س']);}return o};
 const curLbl=c=>c==='USD'?'$':c==='O'?(k34()&&k34().OCODE()==='TRY'?'ل.ت':'ل.س'):'ل.س';
 /* تحويل مبلغ بعملة معيّنة لسجل مصروف (التركي بينحفظ بقيمته بالسوري مع الأصل) */
 const toRec=(n,c)=>{if(c==='O'){const k=k34();const v=k.fromX(n,k.OCODE());return {amt:Math.round(conv(v,S().cur,'SYP')),cur:'SYP',ocur:k.OCODE(),oamt:n}}return {amt:n,cur:c}};
 const keep=()=>{const o=ui.pe;if(!o)return;for(const id of ['pe_a','pe_a2','pe_n','pe_nn','pe_np']){const e=$('#'+id);if(e)o[id]=e.value}};
 const restore=()=>setTimeout(()=>{const o=ui.pe;if(!o)return;for(const id of ['pe_a','pe_a2','pe_n','pe_nn','pe_np']){const e=$('#'+id);if(e&&o[id]&&!e.value)e.value=o[id]}},20);
 const re=()=>{render();restore()};

 A.persnew=d=>{ui.pe={who:(d&&d.k)||ppl()[0]||'',cur:S().cur==='USD'?'USD':'SYP',cur2:S().cur==='USD'?'USD':'SYP',box:'cash',dr:true};open('pform',{},true)};
 SH.pform=()=>{const o=ui.pe;const co=curOpts();const mix=o.box==='mix';
  const amtRow=(id,ck,cv,lbl)=>`<div class="frow ${lbl?'mt':''}"><label class="f" style="margin:0">${lbl||'المبلغ'}<input id="${id}" inputmode="decimal" ${id==='pe_a'?'data-focus':''}></label>${seg(ck,cv,co)}</div>`;
  return `<h3>مصروف شخصي</h3><p class="note" style="margin-top:0">مصاري سحبها صاحب المحل أو شريك لحاجتو. بتنقص من الصندوق، بس ما بتنحسب من مصاريف المحل.</p>
  <div class="f">مين؟<div class="chips" style="flex-wrap:wrap;margin-top:6px">${ppl().map(n=>`<button class="chip ${o.who===n?'on':''}" data-a="pewho" data-v="${esc(n)}">${pins()[n]?'🔒 ':''}${esc(n)}</button>`).join('')}</div></div>
  <div class="frow"><label class="f" style="margin:0">اسم جديد<input id="pe_nn" placeholder="مثلاً: أبو محمد"></label><label class="f" style="margin:0;max-width:130px">رمز سري (اختياري)<input id="pe_np" type="password" inputmode="numeric" maxlength="8" placeholder="••••"></label><button class="btn sm ghost" data-a="peadd" style="align-self:end">${ic('plus')} إضافة</button></div>
  <div class="f mt">من وين؟${seg('pebox',o.box,[['cash','كاش'],['sham','شام كاش'],['mix','الطريقتين']])}</div>
  ${mix?amtRow('pe_a','pecur',o.cur,'💵 كاش')+amtRow('pe_a2','pecur2',o.cur2,'📱 شام كاش'):amtRow('pe_a','pecur',o.cur)}
  <label class="f">لشو؟ (اختياري)<input id="pe_n" placeholder="مثلاً: مصروف البيت، بنزين"></label>
  ${opt('بينقص من الصندوق',mix?'الكاش بس بينقص من الصندوق، والشام كاش من رصيد شام كاش':'',sw(o.dr,'pedr',''))}
  <button class="btn pri wide mt" data-a="pesave">${ic('check')} حفظ</button>`};
 A.pewho=d=>{keep();ui.pe.who=d.v;re()};
 A.pecur=d=>{keep();ui.pe.cur=d.v;re()};
 A.pecur2=d=>{keep();ui.pe.cur2=d.v;re()};
 A.pebox=d=>{keep();ui.pe.box=d.v;re()};
 A.pedr=()=>{keep();ui.pe.dr=!ui.pe.dr;re()};
 A.peadd=()=>{keep();const n=(ui.pe.pe_nn||'').trim(),p=toLatin(ui.pe.pe_np||'').trim();if(!n)return toast('اكتب الاسم');if(p&&!/^\d{4,8}$/.test(p))return toast('الرمز لازم يكون 4 لـ 8 أرقام');
  if(!ppl().includes(n))ppl().push(n);if(p)pins()[n]=p;ui.pe.who=n;ui.pe.pe_nn='';ui.pe.pe_np='';save();re()};

 /* الحفظ: إذا الشخص إلو رمز، بينطلب رمزه (أو رمز صاحب المحل إذا نسيه) */
 const doSave=()=>{const o=ui.pe;const a=num(o.pe_a),a2=o.box==='mix'?num(o.pe_a2):0;const n=(o.pe_n||'').trim();const grp=uid(),t=Date.now();const out=[];
  const add=(v,c,box)=>{if(!(v>0))return;const r=toRec(v,c);DB.expenses.push(Object.assign({id:uid(),cat:'مصروف شخصي',personal:true,person:o.who,note:o.who+(n?' - '+n:''),t,drawer:box==='cash'?!!o.dr:false,box,by:curUserName(),grp},r));out.push(`${fmt(v)} ${curLbl(c)}${box==='sham'?' شام كاش':''}`)};
  if(o.box==='mix'){add(a,o.cur,'cash');add(a2,o.cur2,'sham')}else add(a,o.cur,o.box);
  logA(`مصروف شخصي: ${o.who} ${out.join(' + ')}`);flush();ui.pe=null;back();toast('انحفظ ✅')};
 A.pesave=()=>{keep();const o=ui.pe;if(!o.who)return toast('اختار مين أو ضيف اسم');const a=num(o.pe_a),a2=o.box==='mix'?num(o.pe_a2):0;
  if(!(a>0)&&!(a2>0))return toast('اكتب المبلغ');if(o.box!=='mix'&&!(a>0))return toast('اكتب المبلغ');
  if(pins()[o.who]){ui.pepin={who:o.who};open('pepin',{},true);return}doSave()};
 SH.pepin=()=>{const w=ui.pepin&&ui.pepin.who;return `<h3>🔒 رمز ${esc(w||'')}</h3><p class="note">السحب باسم ${esc(w||'')} بدّه رمزه. إذا نسيه، رمز صاحب المحل بيمشّيها.</p>
  <input class="inp" id="pepq" type="password" inputmode="numeric" maxlength="8" placeholder="••••" style="text-align:center;letter-spacing:8px;font-size:24px" data-focus>
  <button class="btn pri wide mt" data-a="pepok">${ic('check')} تأكيد</button>`};
 A.pepok=()=>{const e=$('#pepq');if(!e)return;const v=toLatin(e.value).trim(),w=ui.pepin&&ui.pepin.who;
  if(!(v&&(v===pins()[w]||pinOk(v)))){e.value='';return toast('الرمز غير صحيح')}ui.pepin=null;back(()=>setTimeout(doSave,60))};

 /* رمز الشخص من صفحته: تعيين أو تغيير أو إلغاء (بدها رمز صاحب المحل) */
 {const f=P.person;P.person=p=>{const h=f(p);const n=p.k||ui.pp;return h.replace(`data-a="persren" data-k="${esc(n)}"`,`data-a="persren" data-k="${esc(n)}"`).replace('<main class="main">',`<main class="main"><button class="btn ghost wide" data-a="perspin" data-k="${esc(n)}">🔒 ${pins()[n]?'تغيير أو إلغاء رمز ':'تعيين رمز سري لـ '}${esc(n)}</button>`)}}
 A.perspin=d=>guardPin(()=>{ui.ppin={who:d.k};open('perspin',{},true)});
 SH.perspin=()=>{const w=ui.ppin&&ui.ppin.who;return `<h3>🔒 رمز ${esc(w||'')}</h3><p class="note">بس ${esc(w||'')} أو صاحب المحل بيقدروا يسحبوا باسمه.</p>
  <input class="inp" id="ppq" type="password" inputmode="numeric" maxlength="8" placeholder="الرمز الجديد (4-8 أرقام)" style="text-align:center;font-size:20px" data-focus>
  <button class="btn pri wide mt" data-a="ppset">${ic('check')} حفظ الرمز</button>${pins()[w]?`<button class="btn ghost bad wide mt" data-a="ppdel">إلغاء الرمز</button>`:''}`};
 A.ppset=()=>{const v=toLatin(($('#ppq')||{}).value||'').trim(),w=ui.ppin.who;if(!/^\d{4,8}$/.test(v))return toast('الرمز لازم يكون 4 لـ 8 أرقام');pins()[w]=v;logA('تعيين رمز لـ '+w);save();back();toast('انحفظ الرمز ✅')};
 A.ppdel=()=>{const w=ui.ppin.who;delete pins()[w];logA('إلغاء رمز '+w);save();back();toast('انلغى الرمز')};

 /* عرض الليرة التركية بقائمة السحوبات */
 {const f=P.person;P.person=p=>{let h=f(p);for(const e of DB.expenses){if(e.personal&&e.oamt&&e.ocur){const lbl=e.ocur==='TRY'?'ل.ت':'ل.س';h=h.replace(`data-id="${e.id}">`,`data-id="${e.id}" data-tr="1">`).replace(new RegExp(`(data-id="${e.id}" data-tr="1">[\\s\\S]*?<b class="num" style="color:var\\(--bad\\)">)`),`$1${fmt(e.oamt)} ${lbl} = `)}}return h}}
}

/* ===== استرجاع رمز صاحب المحل إذا انتسى (بكود من دعم الخنساء) ===== */
{
 const pinCode=req=>String(hash(`${SECRET}|PINRESET|${DB.lic.dev}|${req}`)%1000000).padStart(6,'0');
 window.__khPinCode=pinCode;
 {const f=SH.pinask;SH.pinask=p=>f(p)+`<button class="btn ghost wide mt" data-a="pinforgot" style="font-size:14px">نسيت الرمز؟</button>`}
 A.pinforgot=()=>{if(!S().pinReq||Date.now()-(S().pinReqT||0)>3*864e5){S().pinReq=String(1000+Math.floor(Math.random()*9000));S().pinReqT=Date.now();save()}open('pinrec',{},true)};
 SH.pinrec=()=>`<h3>🔑 استرجاع رمز صاحب المحل</h3><p class="note">ابعت هالرقم لدعم الخنساء عالواتساب، وبيبعتولك كود من 6 أرقام.</p>
  <div class="kv"><span>رقم الطلب</span><b class="num" style="font-size:20px;letter-spacing:2px">${esc(DB.lic.dev)}-${esc(S().pinReq)}</b></div>
  <a class="btn ghost wide mt" href="https://wa.me/963934664381?text=${encodeURIComponent('بدي استرجع رمز صاحب المحل. رقم الطلب: '+DB.lic.dev+'-'+S().pinReq)}" target="_blank">💬 ابعت للدعم عالواتساب</a>
  <input class="inp mt" id="prc" inputmode="numeric" maxlength="6" placeholder="كود الاسترجاع" style="text-align:center;letter-spacing:6px;font-size:22px">
  <input class="inp mt" id="prn" type="password" inputmode="numeric" maxlength="8" placeholder="الرمز الجديد (4-8 أرقام)" style="text-align:center;font-size:18px">
  <button class="btn pri wide mt" data-a="pinrecok">${ic('check')} تغيير الرمز</button>`;
 A.pinrecok=()=>{const c=toLatin(($('#prc')||{}).value||'').trim(),n=toLatin(($('#prn')||{}).value||'').trim();
  if(c!==pinCode(S().pinReq))return toast('الكود غير صحيح');if(!/^\d{4,8}$/.test(n))return toast('الرمز الجديد لازم يكون 4 لـ 8 أرقام');
  S().pin=n;for(const u of S().users||[])if(u.role==='admin')u.pin=n;S().pinReq='';logA('استرجاع رمز صاحب المحل بكود الدعم');save();
  back(()=>setTimeout(()=>{const e=$('#pinq');toast('تغيّر الرمز ✅');if(e){e.value=n;A.pinok()}},60))};
}

/* ===== حذف كل البيانات: رمز صاحب المحل إجباري + نسخة محفوظة 30 يوم بتنرجع ===== */
{
 const hasPin=()=>!!(S().pin||S().users.some(u=>u.role==='admin'&&u.pin));
 const PH='احذف كل البيانات';
 SH.wipe=()=>hasPin()?`<h3 style="color:var(--bad)">حذف كل البيانات</h3><p class="note">رح ينحذف كل شي: المنتجات، الفواتير، الزبائن، المصاريف. الاشتراك بيضل مفعّل.<br>لحماية المحل: بتضل نسخة من البيانات مخبّاية <b>30 يوم</b>، وصاحب المحل بيقدر يرجّعها برمزه، والحذف بينسجّل باسم يلي عملو.</p>
  <label class="f">اكتب الجملة: <b>${PH}</b><input id="wipew" autocomplete="off"></label>
  <label class="f">رمز صاحب المحل<input id="wipep" type="password" inputmode="numeric" maxlength="8"></label>
  <button class="btn bad wide" data-a="dowipe">${ic('trash')} حذف نهائي</button>`
  :`<h3 style="color:var(--bad)">حذف كل البيانات</h3><p class="note">الحذف بدّه <b>رمز صاحب المحل</b>، وما في رمز معيّن لسا. عيّن رمز من الإعدادات ← رمز صاحب المحل، وبعدين ارجع.</p>`;
 A.dowipe=()=>{if(!hasPin())return toast('عيّن رمز صاحب المحل أول');if(val('wipew').trim()!==PH)return toast('اكتب الجملة بالضبط: '+PH);
  const pv=toLatin(($('#wipep')||{}).value||'');if(!pinOk(pv))return toast('رمز صاحب المحل غير صحيح');
  ask('آخر تأكيد: بدك تحذف كل البيانات؟','حذف',()=>{const lic=DB.lic,who=curUserName()||'صاحب المحل';
   const old=Object.assign({},DB);delete old.lic;delete old.wipeBk;let bk='';try{bk=JSON.stringify(old)}catch(e){}
   DB=fresh();DB.lic=lic;if(bk)DB.wipeBk={t:Date.now(),by:who,d:bk,n:(old.sales||[]).length};
   try{DB.log.unshift({t:Date.now(),x:'⚠️ حذف كل البيانات بواسطة '+who})}catch(e){}
   carts.sale=[];carts.quick=[];ui.user=null;ui.unlocked=false;ui.wd=null;flush();stack.length=0;tab='pos';applyTheme();open('welcome',{},true)})};
 /* بطاقة الاسترجاع بالإعدادات */
 {const f=setView;setView=function(){let h=f();const b=DB.wipeBk;if(!b)return h;if(Date.now()-b.t>30*864e5){delete DB.wipeBk;save();return h}
  const card=`<div class="card"><h3>🗑️ بيانات محذوفة</h3><p class="note">انحذفت كل البيانات بتاريخ ${dt(b.t)} بواسطة ${esc(b.by||'')}${b.n?` (كان فيها ${b.n} فاتورة)`:''}. فيك ترجّعها لحد ${dt(b.t+30*864e5)}.</p><button class="btn pri wide" data-a="wiperest">↩️ رجّع البيانات المحذوفة</button></div>`;
  const mk='<main class="main">';return h.includes(mk)?h.replace(mk,mk+card):h+card}}
 A.wiperest=()=>guardPin(()=>ask('رح ترجع البيانات المحذوفة وتحلّ محل الموجودة هلق. أكيد؟','رجّع',()=>{const b=DB.wipeBk;if(!b)return;try{const d=JSON.parse(b.d);const lic=DB.lic;DB=Object.assign(fresh(),d);DB.lic=lic;DB.log.unshift({t:Date.now(),x:'↩️ استرجاع البيانات المحذوفة'});flush();render();toast('رجعت البيانات ✅')}catch(e){toast('تعذّر الاسترجاع'+errT(e),8000)}}));
}
