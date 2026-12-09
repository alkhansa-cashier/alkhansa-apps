/* ============ p30: الخنساء لوكالات الدراجات النارية (معرض بالشاسيه، بيع كاش/دين/تقسيط، أوراق وتنمير، ملاحظات الزبائن، كفالة، شحنات، قطع، صيانة، تقارير) ============ */
if(EDITION==='moto'&&window.__k19){
const K=window.__k19;
if(tab==='inst'||tab==='pos')tab='moto';
const MU=()=>DB.mu||(DB.mu=[]),MJ=()=>DB.mjob||(DB.mjob=[]);
const muById=id=>MU().find(u=>u.id===id),ctById=id=>K.ctrs().find(c=>c.id===id);
const rnd=(v,c)=>c==='USD'?Math.round(v*100)/100:Math.round(v),mC=(v,c)=>money(rnd(v||0,c),c);
const D1=864e5,day0=t=>new Date(new Date(t).setHours(0,0,0,0)).getTime();
const PAP=[['inv','فاتورة الوكالة'],['cus','البيان الجمركي'],['idc','صورة هوية المشتري'],['ins','التأمين الإلزامي'],['fee','رسوم التسجيل']];
const TAGS=[['جاهز للتنمير','#1F8A5B','#DDF3E8'],['مو جاهز للتنمير','#C93B2B','#FBE3DF'],['ناقص أوراق','#B56A00','#FFEFD2'],['بانتظار الكفيل','#7C3AED','#F3E8FF'],['تم التنمير','#2563EB','#E3ECFD'],['زبون مميز ⭐','#8A6A00','#FFF4D6'],['متعثّر بالدفع','#C93B2B','#FBE3DF']];
const tagSt=t=>{const x=TAGS.find(y=>y[0]===t);return x?`background:${x[2]};color:${x[1]}`:'background:#EEF1F6;color:#3A4660'};
const tagB=k=>k&&k.mtag?`<span class="badge" style="${tagSt(k.mtag)}">${esc(k.mtag)}</span>`:'';
const UST={stock:['بالمعرض','#1F8A5B','#DDF3E8'],res:['محجوز','#7C3AED','#F3E8FF'],sold:['مباع','#5E6A80','#E4E9F2']};
const uBadge=u=>{const s=UST[u.st]||UST.stock;return `<span class="badge" style="background:${s[2]};color:${s[1]}">${s[0]}</span>`};
const model=u=>(prodById(u.pid)||{}).name||'موتور';
const uLabel=u=>`${model(u)}${u.col?' · '+u.col:''}${u.yr?' · '+u.yr:''}`;
const uFull=u=>`${uLabel(u)} · شاسيه ${u.ch||'—'}`;
const canCost=()=>can('mtcost');
try{[['mtcost','مشاهدة تكلفة المواتير والأرباح (مطفية افتراضياً)'],['mtsell','بيع وحجز المواتير'],['mtedit','إضافة وتعديل المواتير والشحنات']].forEach(x=>{if(!PERMS.some(y=>y[0]===x[0]))PERMS.push(x)})}catch(e){}
window.PERM_OFF=['mtcost'];
const mset=()=>S();
function uCt(u){return u.ct?ctById(u.ct):null}
function uRem(u){const c=uCt(u);return c?K.ctState(c).rem:0}
function regInfo(u){if(u.st!=='sold')return null;if(u.plate)return ['done','تم التنمير · '+u.plate,'#2563EB','#E3ECFD'];const pp=u.pp||{},miss=PAP.filter(p=>!pp[p[0]]);
 if(miss.length)return ['miss','ناقص: '+miss.map(p=>p[1]).join('، '),'#B56A00','#FFEFD2'];const c=uCt(u),rem=uRem(u);
 if(mset().mtRegPaid&&rem>0)return ['debt','مو جاهز: باقي عليه '+mC(rem,c.cur),'#C93B2B','#FBE3DF'];return ['ready','جاهز للتنمير ✅','#1F8A5B','#DDF3E8']}
const regB=u=>{const r=regInfo(u);return r?`<span class="badge" style="background:${r[3]};color:${r[2]}">${esc(r[1].length>38?r[1].slice(0,38)+'…':r[1])}</span>`:''};
const warEnd=u=>u.soldT&&u.wm?u.soldT+u.wm*30.44*D1:0;
function heal(){for(const u of MU())if(u.st==='sold'&&u.ct&&!ctById(u.ct)){Object.assign(u,{st:'stock',cid:'',ct:'',soldT:0,pp:{},plate:'',plateT:0})}}
/* ---------- المعرض ---------- */
window.vMoto=function(){heal();const L=MU(),f=ui.mtf||'stock',q=norm(toLatin(ui.mtq||'')),t0=day0(Date.now()),m0=new Date(new Date().setDate(1)).setHours(0,0,0,0);
 const cnt=k=>L.filter(u=>u.st===k).length,sold=L.filter(u=>u.st==='sold'),rk=k=>sold.filter(u=>(regInfo(u)||[])[0]===k).length;
 const war=sold.filter(u=>{const e=warEnd(u);return e&&e>Date.now()&&e-Date.now()<15*D1});
 const match=u=>{if(!q)return true;const k=custById(u.cid)||{};return norm(toLatin(`${uLabel(u)} ${u.ch} ${u.en} ${u.plate||''} ${k.name||''} ${k.phone||''}`)).includes(q)};
 const show=L.filter(u=>(q||f==='all'||(['stock','res','sold'].includes(f)?u.st===f:(regInfo(u)||[])[0]===f))&&match(u)).sort((a,b)=>(b.soldT||b.t)-(a.soldT||a.t));
 return head('المعرض',`<button class="btn sm pri" data-a="mtnew">${ic('plus')} موتور</button>`)+`<main class="main">${licBanner()}
 <div class="g3"><div class="card" style="margin:0;padding:8px 10px"><small style="color:var(--mut)">بالمعرض</small><div class="num" style="font-size:20px;font-weight:800">${cnt('stock')}</div></div><div class="card" style="margin:0;padding:8px 10px"><small style="color:var(--mut)">انباع هالشهر</small><div class="num" style="font-size:20px;font-weight:800;color:var(--ok)">${sold.filter(u=>u.soldT>=m0).length}</div></div><div class="card" style="margin:0;padding:8px 10px"><small style="color:var(--mut)">جاهز للتنمير</small><div class="num" style="font-size:20px;font-weight:800;color:#2563EB">${rk('ready')}</div></div></div>
 ${war.length?`<div class="warn mt">${ic('bell')}<span style="flex:1">${war.length} موتور كفالتو بتخلص خلال 15 يوم</span><button class="btn sm ghost" data-a="mtf" data-v="war">عرض</button></div>`:''}
 <div class="g2 mt"><button class="btn ghost" data-a="mtship">📦 إدخال شحنة مواتير</button><button class="btn ghost" data-a="open" data-v="mtrep">📊 تقارير الوكالة</button></div>
 <div class="srch mt">${ic('search')}<input data-i="mtq" value="${esc(ui.mtq||'')}" placeholder="ابحث بالشاسيه أو المحرك أو النمرة أو الموديل أو الزبون"></div>
 <div class="chips">${[['stock',`بالمعرض ${cnt('stock')}`],['res',`محجوز ${cnt('res')}`],['sold','المباع'],['ready',`جاهز للتنمير ${rk('ready')}`],['miss',`ناقص أوراق ${rk('miss')}`],['debt',`عليه دين ${rk('debt')}`],['done','تم التنمير'],['all','الكل']].filter(x=>x[0]!=='debt'||mset().mtRegPaid).map(([k,t])=>`<button class="chip ${f===k?'on':''}" data-a="mtf" data-v="${k}">${t}</button>`).join('')}</div>
 <div id="mtl">${mtList(f==='war'?war:show)}</div><div style="height:90px"></div></main><button class="fab" data-a="mtnew">${ic('plus')} موتور جديد</button>`+navBar()};
function mtList(L){return L.slice(0,300).map(u=>{const k=custById(u.cid);return `<button class="li" data-a="open" data-v="mtu" data-id="${u.id}">${u.img?`<img src="${u.img}" style="width:46px;height:46px;border-radius:10px;object-fit:cover">`:`<span class="av" style="font-size:20px">🏍️</span>`}<div class="gr"><b>${esc(uLabel(u))} ${uBadge(u)}</b><small>شاسيه ${esc(u.ch||'—')}${k?' · 👤 '+esc(k.name):''}</small>${u.st==='sold'?`<small>${regB(u)}</small>`:''}</div><b class="num">${mC(u.st==='sold'&&u.sp?u.sp:u.price,u.st==='sold'&&u.scur?u.scur:u.cur)}</b></button>`}).join('')||empty('box','ما في مواتير هون')}
IN.mtq=v=>{ui.mtq=v;const e=$('#mtl');if(e){const m=vMoto().match(/<div id="mtl">([\s\S]*?)<\/div><div style="height:90px">/);if(m)e.innerHTML=m[1]}};A.mtf=d=>{ui.mtf=d.v;render()};
/* ---------- إضافة / تعديل موتور ---------- */
const models=()=>DB.products.filter(p=>p.moto);
function mkModel(name,o){let p=models().find(x=>norm(x.name)===norm(name));if(p)return p;p={id:uid(),name,barcode:'',price:num(o.price),cur:o.cur||'USD',cost:num(o.cost),ccur:o.ccur||'USD',track:true,stock:0,cat:'مواتير',exp:'',wprice:0,t:Date.now(),sold:0,moto:1};if(!DB.cats.includes('مواتير'))DB.cats.push('مواتير');DB.products.push(p);return p}
const syncStock=pid=>{const p=prodById(pid);if(p)p.stock=MU().filter(u=>u.pid===pid&&u.st!=='sold').length};
const modelSel=(id,cur)=>`<select id="${id}" class="inp" data-c="mtmod">${models().map(p=>`<option value="${p.id}" ${cur===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}<option value="" ${!cur?'selected':''}>➕ موديل جديد…</option></select>`;
A.mtnew=()=>need('mtedit',()=>{ui.mtimg='';open('mtform',{},true)});
SH.mtform=p=>{const u=p.id?muById(p.id):{cur:'USD',ccur:'USD',wm:+mset().mtWar||6,yr:new Date().getFullYear()},m0=u.pid||(models()[0]||{}).id||'';
 return `<h3>${p.id?'تعديل موتور':'🏍️ موتور جديد'}</h3><label class="f">الموديل${modelSel('mt_m',m0)}</label><label class="f" id="mt_nmw" style="${m0?'display:none':''}">اسم الموديل الجديد<input id="mt_nm" placeholder="مثلاً: هوندا CG 150"></label>
 <div class="g2"><label class="f">اللون<input id="mt_col" value="${esc(u.col||'')}" placeholder="أحمر"></label><label class="f">سنة الصنع<input id="mt_yr" inputmode="numeric" value="${esc(u.yr||'')}"></label></div>
 <div class="g2"><label class="f">رقم الشاسيه *<input id="mt_ch" value="${esc(u.ch||'')}" style="direction:ltr" data-focus></label><label class="f">رقم المحرك<input id="mt_en" value="${esc(u.en||'')}" style="direction:ltr"></label></div>
 <div class="g2"><label class="f">سعر البيع<input id="mt_p" inputmode="decimal" value="${u.price||''}"></label><label class="f">العملة<select id="mt_c" class="inp">${[['USD','$ دولار'],['SYP','ل.س']].map(([k,t])=>`<option value="${k}" ${u.cur===k?'selected':''}>${t}</option>`).join('')}</select></label></div>
 <div class="g2"><label class="f">سعر الشراء (التكلفة)<input id="mt_k" inputmode="decimal" value="${u.cost||''}"></label><label class="f">الكفالة (شهر)<input id="mt_w" inputmode="numeric" value="${u.wm||''}"></label></div>
 <label class="f">ملاحظة<input id="mt_no" value="${esc(u.note||'')}" placeholder="مثلاً: مستعمل، فيه خدش"></label>
 <label class="btn ghost wide" style="position:relative;overflow:hidden">📷 صورة الموتور${u.img||ui.mtimg?' ✓':''}<input type="file" accept="image/*" data-c="mtimg" style="position:absolute;inset:0;opacity:0"></label>
 <button class="btn pri wide mt" data-a="mtsave" data-id="${p.id||''}">${ic('check')} حفظ</button>`};
CH.mtmod=v=>{const w=$('#mt_nmw');if(w)w.style.display=v?'none':''};
CH.mtimg=async(v,el)=>{const f=el.files&&el.files[0];if(!f)return;try{ui.mtimg=await squeezeImg(f);toast('انحفظت الصورة ✓')}catch(e){toast('ما قدرت اقرا الصورة')}};
A.mtsave=d=>{const ch=toLatin(val('mt_ch')).trim().toUpperCase();if(!ch)return toast('اكتب رقم الشاسيه');if(MU().some(u=>u.ch===ch&&u.id!==d.id))return toast('هالشاسيه مسجّل لموتور تاني');
 let pid=val('mt_m');const o={price:num(val('mt_p')),cur:val('mt_c'),cost:num(val('mt_k')),ccur:val('mt_c')};if(!pid){const n=val('mt_nm').trim();if(!n)return toast('اكتب اسم الموديل');pid=mkModel(n,o).id}
 const x=Object.assign(o,{pid,col:val('mt_col').trim(),yr:toLatin(val('mt_yr')).trim(),ch,en:toLatin(val('mt_en')).trim().toUpperCase(),wm:num(val('mt_w')),note:val('mt_no')});if(ui.mtimg)x.img=ui.mtimg;
 let u;if(d.id){u=muById(d.id);const old=u.pid;Object.assign(u,x);syncStock(old)}else{DB.museq=(DB.museq||0)+1;u=Object.assign({id:uid(),no:DB.museq,t:Date.now(),st:'stock'},x);MU().push(u)}
 const pm=prodById(pid);if(pm&&x.price>0){pm.price=x.price;pm.cur=x.cur}if(pm&&x.cost>0){pm.cost=x.cost;pm.ccur=x.ccur}syncStock(pid);ui.mtimg='';logA(`${d.id?'تعديل':'إضافة'} موتور ${uFull(u)}`);flush();back();if(!d.id)setTimeout(()=>open('mtu',{id:u.id}),40)};
/* ---------- شحنة ---------- */
A.mtship=()=>need('mtedit',()=>open('mtshipf',{},true));
SH.mtshipf=()=>`<h3>📦 إدخال شحنة مواتير</h3><p class="note">كل موتور بسطر: <b>الشاسيه - المحرك - اللون</b> (المحرك واللون اختياري)</p>
 <label class="f">الموديل${modelSel('ms_m',(models()[0]||{}).id||'')}</label><label class="f" id="mt_nmw" style="${models().length?'display:none':''}">اسم الموديل الجديد<input id="ms_nm"></label>
 <div class="g2"><label class="f">سنة الصنع<input id="ms_yr" inputmode="numeric" value="${new Date().getFullYear()}"></label><label class="f">اللون الافتراضي<input id="ms_col"></label></div>
 <div class="g2"><label class="f">سعر الشراء للواحد<input id="ms_k" inputmode="decimal"></label><label class="f">سعر البيع<input id="ms_p" inputmode="decimal"></label></div>
 <div class="g2"><label class="f">العملة<select id="ms_c" class="inp"><option value="USD">$ دولار</option><option value="SYP">ل.س</option></select></label><label class="f">الكفالة (شهر)<input id="ms_w" inputmode="numeric" value="${+mset().mtWar||6}"></label></div>
 <label class="f">المورّد (اختياري)<input id="ms_s"></label><label class="f">الشواسي<textarea id="ms_l" rows="6" class="inp" style="direction:ltr;text-align:left" placeholder="LX8PCJ5A1PE000123 - 162FMJ00451 - أحمر"></textarea></label>
 <button class="btn pri wide" data-a="mtshipsave">${ic('check')} إدخال الشحنة</button>`;
A.mtshipsave=()=>{const lines=val('ms_l').split('\n').map(l=>l.trim()).filter(Boolean);if(!lines.length)return toast('اكتب الشواسي');const o={price:num(val('ms_p')),cur:val('ms_c'),cost:num(val('ms_k')),ccur:val('ms_c')};
 let pid=val('ms_m');if(!pid){const n=val('ms_nm').trim();if(!n)return toast('اكتب اسم الموديل');pid=mkModel(n,o).id}const bad=[];let n=0;const sh=uid();
 for(const l of lines){const [ch,en,col]=l.split(/\s*[-–,،|]\s*/);const c=toLatin(ch||'').trim().toUpperCase();if(!c||MU().some(u=>u.ch===c)){bad.push(c||l);continue}DB.museq=(DB.museq||0)+1;
  MU().push(Object.assign({id:uid(),no:DB.museq,t:Date.now(),st:'stock',pid,ch:c,en:toLatin(en||'').trim().toUpperCase(),col:(col||val('ms_col')).trim(),yr:toLatin(val('ms_yr')).trim(),wm:num(val('ms_w')),sup:val('ms_s').trim(),ship:sh,note:''},o));n++}
 const pm=prodById(pid);if(pm&&o.price>0){pm.price=o.price;pm.cur=o.cur}if(pm&&o.cost>0){pm.cost=o.cost;pm.ccur=o.ccur}syncStock(pid);logA(`شحنة ${n} موتور ${pm?pm.name:''}`);flush();back();
 toast(`انضاف ${n} موتور ✅${bad.length?' · تجاهلت '+bad.length+' شاسيه مكرر':''}`,5000)};
/* ---------- صفحة الموتور ---------- */
P.mtu=p=>{heal();const u=muById(p.id);if(!u)return head('موتور','',true)+'<main class="main"></main>';const k=custById(u.cid),c=uCt(u),s=c?K.ctState(c):null,r=regInfo(u),we=warEnd(u),pp=u.pp||{};
 const prof=u.st==='sold'&&u.sp?rnd(u.sp-conv(u.cost||0,u.ccur||u.cur,u.scur||u.cur),u.scur||u.cur):0;
 return head(uLabel(u),can('mtedit')?`<button class="ib" data-a="opensheet" data-v="mtform" data-id="${u.id}">${ic('edit')}</button>`:'',true)+`<main class="main">
 ${u.img?`<img src="${u.img}" style="width:100%;max-height:240px;object-fit:cover;border-radius:16px;margin-bottom:10px">`:''}
 <div class="card"><div class="opt" style="padding-top:0"><div class="gr"><b style="font-size:18px">🏍️ ${esc(model(u))}</b><small>${esc([u.col,u.yr].filter(Boolean).join(' · '))}</small></div>${uBadge(u)}</div>
 <div class="kv"><span>رقم الشاسيه</span><b style="direction:ltr">${esc(u.ch||'—')}</b></div><div class="kv"><span>رقم المحرك</span><b style="direction:ltr">${esc(u.en||'—')}</b></div>
 <div class="kv"><span>سعر البيع</span><b>${mC(u.price,u.cur)}</b></div>${canCost()?`<div class="kv"><span>التكلفة</span><b>${mC(u.cost,u.ccur||u.cur)}</b></div>`:''}${u.wm?`<div class="kv"><span>الكفالة</span><b>${u.wm} شهر${we?` · ${we>Date.now()?'لـ '+isoD(we):'<span style="color:var(--bad)">انتهت</span>'}`:''}</b></div>`:''}
 ${u.sup?`<div class="kv"><span>المورّد</span><b>${esc(u.sup)}</b></div>`:''}${u.note?`<p class="note">📝 ${esc(u.note)}</p>`:''}
 ${u.st==='res'&&u.res?`<div class="warn mt">📌 محجوز لـ ${esc((custById(u.res.cid)||{}).name||'')}${u.res.note?' · '+esc(u.res.note):''}</div>`:''}</div>
 ${u.st!=='sold'?`<div class="g2"><button class="btn pri" data-a="mtsell" data-id="${u.id}">💰 بيع</button>${u.st==='res'?`<button class="btn ghost" data-a="mtunres" data-id="${u.id}">إلغاء الحجز</button>`:`<button class="btn ghost" data-a="mtres" data-id="${u.id}">📌 حجز لزبون</button>`}</div>
  ${can('mtedit')?`<button class="btn ghost bad wide mt" data-a="mtdel" data-id="${u.id}">${ic('trash')} حذف الموتور</button>`:''}`:`
 <div class="card"><b>👤 المشتري</b>${k?`<button class="li" data-a="open" data-v="cust" data-id="${k.id}" style="margin:6px 0 0"><div class="gr"><b>${esc(k.name)} ${tagB(k)}</b><small>${esc(k.phone||'')}</small></div></button>`:''}
 ${c?`<button class="li" data-a="open" data-v="ct" data-id="${c.id}" style="margin:6px 0 0"><div class="gr"><b>عقد ${c.no} · ${esc(c.fLbl||'تقسيط')}</b><small>بيع ${mC(c.tot,c.cur)} · ${dt(c.t)}</small></div><b style="color:${s.rem>0?'var(--low)':'var(--ok)'}">${s.rem>0?'باقي '+mC(s.rem,c.cur):'مسدّد ✓'}</b></button>`:''}
 ${canCost()&&prof?`<div class="kv mt"><span>ربح هالموتور</span><b style="color:var(--ok)">${mC(prof,u.scur)}</b></div>`:''}</div>
 <div class="card"><b>📄 الأوراق والتنمير</b> <span style="float:left">${regB(u)}</span>
 ${PAP.map(([key,t])=>opt(t,'',sw(!!pp[key],'mtpp',u.id+'|'+key))).join('')}
 ${u.plate?`<div class="kv mt"><span>رقم النمرة</span><b>${esc(u.plate)}</b></div><div class="kv"><span>تاريخ التنمير</span><b>${isoD(u.plateT)}</b></div><button class="btn ghost wide mt" data-a="mtunplate" data-id="${u.id}">تعديل النمرة</button>`:
 `<div class="g2 mt" style="grid-template-columns:2fr 1fr"><input id="mt_pl" class="inp" placeholder="رقم النمرة بعد التنمير" style="direction:ltr"><button class="btn pri" data-a="mtplate" data-id="${u.id}">✅ تنمّر</button></div>`}
 ${k&&k.phone&&r&&r[0]==='ready'?`<button class="btn wa wide mt" data-a="mtwa" data-id="${u.id}" data-v="ready">${ic('wa')} بلّغ الزبون: جاهز للتنمير</button>`:''}
 ${k&&k.phone&&r&&r[0]==='miss'?`<button class="btn wa wide mt" data-a="mtwa" data-id="${u.id}" data-v="miss">${ic('wa')} ذكّر الزبون بالأوراق الناقصة</button>`:''}
 ${k&&k.phone&&r&&r[0]==='done'?`<button class="btn wa wide mt" data-a="mtwa" data-id="${u.id}" data-v="done">${ic('wa')} بلّغ الزبون: النمرة جاهزة</button>`:''}</div>`}
 ${MJ().filter(j=>j.uid===u.id).length?`<h2 class="sec">🛠️ سجل الصيانة</h2>${MJ().filter(j=>j.uid===u.id).map(j=>`<button class="li" data-a="open" data-v="mj" data-id="${j.id}"><div class="gr"><b>#${j.no} · ${esc(j.issue||'صيانة')}</b><small>${dt(j.t)}</small></div><b>${money(jTot(j))}</b></button>`).join('')}`:''}
 <div style="height:40px"></div></main>`};
A.mtpp=d=>{const [id,key]=String(d.k).split('|'),u=muById(id);if(!u)return;u.pp=u.pp||{};u.pp[key]=!u.pp[key];flush();render()};
A.mtplate=d=>{const u=muById(d.id),pl=toLatin(val('mt_pl')).trim();if(!pl)return toast('اكتب رقم النمرة');const go=()=>{u.plate=pl;u.plateT=Date.now();const k=custById(u.cid);if(k&&(!k.mtag||k.mtag==='جاهز للتنمير'||k.mtag==='مو جاهز للتنمير'||k.mtag==='ناقص أوراق'))k.mtag='تم التنمير';logA(`تنمير ${uFull(u)}: ${pl}`);flush();render();toast('انسجّل التنمير ✅')};
 const r=regInfo(u);r&&r[0]!=='ready'?ask(r[1]+'\nبدك تسجّل التنمير هيك؟','سجّل',go):go()};
A.mtunplate=d=>{const u=muById(d.id);ask('مسح رقم النمرة؟','مسح',()=>{u.plate='';u.plateT=0;flush();render()})};
A.mtwa=d=>{const u=muById(d.id),k=custById(u.cid);if(!k)return;const st=S().store||'';const r=regInfo(u);
 openWA(k.phone,{ready:`مرحباً ${k.name} 🌷\nأوراق موتورك ${uLabel(u)} صارت كاملة وجاهز للتنمير ✅\nراجعنا بأقرب وقت لنكمّل المعاملة.\n${st}`,miss:`مرحباً ${k.name} 🌷\nلنكمّل تنمير موتورك ${uLabel(u)} ناقصنا: ${(r[1]||'').replace('ناقص: ','')}\nياريت تجيبن بأقرب وقت 🙏\n${st}`,done:`مرحباً ${k.name} 🌷\nمبروك! خلص تنمير موتورك ${uLabel(u)} ✅\nرقم النمرة: ${u.plate}\nتفضل استلمها من عنا.\n${st}`}[d.v])};
A.mtdel=d=>{const u=muById(d.id);guardPin(()=>ask(`حذف ${uFull(u)}؟`,'حذف',()=>{DB.mu=MU().filter(x=>x.id!==u.id);syncStock(u.pid);flush();back()},true))};
/* ---------- اختيار زبون ---------- */
function cList(q){q=norm(toLatin(q||''));return DB.customers.filter(c=>!q||norm(toLatin(c.name+' '+(c.phone||''))).includes(q)).slice(0,6).map(c=>`<button class="li" data-a="mtcpick" data-id="${c.id}" style="margin:4px 0"><div class="gr"><b>${esc(c.name)} ${tagB(c)}</b><small>${esc(c.phone||'')} ${K.ctrs().some(x=>x.cid===c.id)?'':''}</small></div></button>`).join('')}
function custBlock(){const k=ui.ms&&ui.ms.cid&&custById(ui.ms.cid);return k?`<div class="card" style="padding:10px 12px;margin:0 0 8px;display:flex;align-items:center;gap:8px"><b style="flex:1">👤 ${esc(k.name)} <small style="color:var(--mut)">${esc(k.phone||'')}</small></b><button class="btn sm ghost" data-a="mtcclr">تغيير</button></div>`:
 `<div class="srch">${ic('search')}<input data-i="mtcq" placeholder="ابحث عن زبون موجود" value="${esc(ui.mtcq||'')}"></div><div id="mtcl">${ui.mtcq?cList(ui.mtcq):''}</div><p class="note" style="margin:4px 0">أو زبون جديد:</p>
 <div class="g2"><label class="f" style="margin:0">الاسم<input id="ms_cn"></label><label class="f" style="margin:0">الهاتف<input id="ms_cp" inputmode="tel"></label></div><div class="g2"><label class="f" style="margin:6px 0 0">العنوان<input id="ms_ca"></label><label class="f" style="margin:6px 0 0">رقم الهوية<input id="ms_ci"></label></div>`}
IN.mtcq=v=>{ui.mtcq=v;const e=$('#mtcl');if(e)e.innerHTML=cList(v)};
const keepIn=fn=>{const v={};document.querySelectorAll('.sheet input[id],.sheet select[id],.sheet textarea[id]').forEach(e=>{if(e.type!=='file')v[e.id]=e.value});fn();Object.entries(v).forEach(([k,x])=>{const e=document.getElementById(k);if(e&&(e.type!=='date'||x))e.value=x});IN.msp&&IN.msp()};
A.mtcpick=d=>keepIn(()=>{ui.ms.cid=d.id;ui.mtcq='';render()});A.mtcclr=()=>keepIn(()=>{ui.ms.cid=null;render()});
function custFrom(){if(ui.ms.cid)return ui.ms.cid;const n=val('ms_cn').trim();if(!n){toast('اختار زبون أو اكتب اسم الزبون الجديد');return null}const k={id:uid(),name:n,phone:toLatin(val('ms_cp')).trim(),addr:val('ms_ca').trim(),idno:val('ms_ci').trim(),t:Date.now()};DB.customers.push(k);return k.id}
/* ---------- البيع ---------- */
const PL=[['cash','كاش كامل'],['debt','دين لتاريخ'],['m','أقساط شهرية'],['h','كل أسبوعين'],['w','أسبوعية']];
const METH=[['cash','نقدي'],['tr','حوالة'],['sham','شام كاش']];
A.mtsell=d=>need('mtsell',()=>{const u=muById(d.id);if(!u)return;ui.ms={u:u.id,cid:u.st==='res'&&u.res?u.res.cid:(ui.mtPreC||null),plan:'m',meth:'cash'};ui.mtPreC=null;ui.mtcq='';open('mtsellf',{},true)});
SH.mtsellf=()=>{const o=ui.ms,u=muById(o.u);if(!u)return '';const cash=o.plan==='cash';
 return `<h3>💰 بيع ${esc(uLabel(u))}</h3><p class="note" style="margin-top:0">شاسيه ${esc(u.ch)}</p>${custBlock()}
 <div class="g2 mt"><label class="f">سعر البيع<input id="ms_p" data-i="msp" inputmode="decimal" value="${u.price||''}"></label><label class="f">العملة<select id="ms_c" class="inp" data-c="msp">${[['USD','$ دولار'],['SYP','ل.س']].map(([k,t])=>`<option value="${k}" ${u.cur===k?'selected':''}>${t}</option>`).join('')}</select></label></div>
 <label class="f">طريقة البيع${seg('mtplan',o.plan,PL)}</label>
 ${cash?'':`<label class="f">الدفعة الأولى (المقبوضة هلّق)<input id="ms_d" data-i="msp" inputmode="decimal" placeholder="0 = بدون"></label>`}
 ${o.plan==='debt'?`<label class="f">تاريخ سداد الدين<input id="ms_due" type="date" value="${isoD(Date.now()+30*D1)}"></label>`:''}
 ${['m','h','w'].includes(o.plan)?`<div class="g2"><label class="f">عدد الأقساط<input id="ms_n" data-i="msp" inputmode="numeric" value="${o.plan==='m'?10:o.plan==='h'?12:20}"></label><label class="f">أول قسط بتاريخ<input id="ms_s" type="date" value="${isoD(K.addPer(Date.now(),o.plan,1))}"></label></div>`:''}
 <label class="f">المقبوض ${cash?'':'(الدفعة الأولى) '}عن طريق${seg('mtmeth',o.meth,METH)}</label>
 ${cash?'':`<div class="g2"><label class="f">الكفيل<input id="ms_gn"></label><label class="f">هاتف الكفيل<input id="ms_gp" inputmode="tel"></label></div>`}
 <div class="g2"><label class="f">الكفالة (شهر)<input id="ms_w" inputmode="numeric" value="${u.wm||+mset().mtWar||6}"></label><label class="f">ملاحظة بالعقد<input id="ms_o"></label></div>
 <div id="msprev">${msPrev()}</div><button class="btn pri wide" data-a="mtsellsave">${ic('check')} حفظ البيع</button>`};
function msPrev(){const o=ui.ms;if(!o)return '';const u=muById(o.u),c=$('#ms_c')?val('ms_c'):u.cur,p=num($('#ms_p')?val('ms_p'):u.price),dn=o.plan==='cash'?p:num($('#ms_d')?val('ms_d'):0);if(!(p>0))return '';const rem=rnd(p-dn,c);
 if(o.plan==='cash')return `<div class="card" style="padding:10px 12px;background:var(--okbg)"><b>كاش كامل: ${mC(p,c)}</b></div>`;
 if(o.plan==='debt')return `<div class="card" style="padding:10px 12px;background:var(--lowbg)"><b>دين: ${mC(rem,c)}</b><small style="display:block">مقبوض هلّق ${mC(dn,c)}</small></div>`;
 const n=Math.max(1,Math.round(num($('#ms_n')?val('ms_n'):10)));return `<div class="card" style="padding:10px 12px;background:var(--lowbg)"><b>${n} قسط × ${mC(rem/n,c)}</b><small style="display:block">الدفعة الأولى ${mC(dn,c)} · المجموع ${mC(p,c)}</small></div>`}
IN.msp=()=>{const e=$('#msprev');if(e)e.innerHTML=msPrev()};CH.msp=()=>IN.msp();
A.mtplan=d=>keepIn(()=>{ui.ms.plan=d.v;render()});A.mtmeth=d=>keepIn(()=>{ui.ms.meth=d.v;render()});
A.mtsellsave=()=>{const o=ui.ms,u=muById(o.u);if(!u)return;if(!licCan())return toast(licText(),6000);const c=val('ms_c'),p=num(val('ms_p'));if(!(p>0))return toast('اكتب سعر البيع');
 const cash=o.plan==='cash',dn=cash?p:Math.min(num(val('ms_d')),p);if(!cash&&dn>=p)return toast('الدفعة الأولى قد السعر كلو: اختار «كاش كامل»');const cid=custFrom();if(!cid)return;const t=Date.now(),t0=day0(t);
 let sched,f='m',fl;if(cash){sched=[{d:t0,a:0}];fl='كاش'}else if(o.plan==='debt'){const dd=val('ms_due')?new Date(val('ms_due')+'T00:00:00').getTime():t0+30*D1;sched=[{d:dd,a:rnd(p-dn,c)}];fl='دين'}
 else{f=o.plan;const n=Math.max(1,Math.round(num(val('ms_n')))),st=val('ms_s')?new Date(val('ms_s')+'T00:00:00').getTime():K.addPer(t0,f,1);sched=K.mkSched(rnd(p-dn,c),n,f,st,c);fl={m:'شهري',h:'كل أسبوعين',w:'أسبوعي'}[f]}
 const wm=num(val('ms_w')),mth=o.meth;DB.ctseq=(DB.ctseq||0)+1;
 const ct={id:uid(),no:DB.ctseq,t,u:t,cid,kind:'moto',unit:u.id,g:{n:cash?'':val('ms_gn').trim(),p:cash?'':toLatin(val('ms_gp')).trim()},items:[{pid:u.pid,name:uFull(u),q:1,p,cost:conv(u.cost||0,u.ccur||u.cur,c)}],cur:c,cash:p,mk:0,ship:0,tot:p,down:dn,n:sched.length,f,fLbl:fl,start:sched[0].d,sched,note:val('ms_o'),by:curUserName(),dev:DB.lic.dev,st:'open'};
 K.ctrs().push(ct);DB.ledger.push({id:uid(),cid,amt:p,cur:c,note:`بيع موتور (عقد ${ct.no}): ${uFull(u)}`,t,ct:ct.id});
 if(dn>0)DB.ledger.push({id:uid(),cid,amt:-dn,cur:c,note:`${cash?'ثمن موتور كاش':'دفعة أولى'} عقد ${ct.no}${mth!=='cash'?' · '+METH.find(x=>x[0]===mth)[1]:''}`,t:t+1,ct:ct.id,down:1,meth:mth,box:mth==='sham'?'sham':mth==='tr'?'tr':'cash',by:curUserName()});
 Object.assign(u,{st:'sold',cid,ct:ct.id,res:null,soldT:t,sp:p,scur:c,wm,pp:u.pp||{}});const pm=prodById(u.pid);if(pm)pm.sold=(pm.sold||0)+1;syncStock(u.pid);
 logA(`بيع ${uFull(u)} لـ ${custById(cid).name}: ${mC(p,c)} (${fl})`);flush();ui.ms=null;back();setTimeout(()=>{open('mtu',{id:u.id});toast('انحفظ البيع ✅ اطبع العقد من صفحة العقد',5000)},40)};
/* ---------- الحجز ---------- */
A.mtres=d=>need('mtsell',()=>{ui.ms={u:d.id,cid:null,res:1};ui.mtcq='';open('mtresf',{},true)});
SH.mtresf=()=>`<h3>📌 حجز ${esc(uLabel(muById(ui.ms.u)))}</h3>${custBlock()}<label class="f">ملاحظة (عربون، موعد…)<input id="mr_n" placeholder="مثلاً: دفع عربون 100$"></label><button class="btn pri wide" data-a="mtressave">${ic('check')} حجز</button>`;
A.mtressave=()=>{const u=muById(ui.ms.u),cid=custFrom();if(!cid)return;u.st='res';u.res={cid,note:val('mr_n'),t:Date.now()};syncStock(u.pid);flush();ui.ms=null;back();toast('انحجز ✅')};
A.mtunres=d=>{const u=muById(d.id);ask('إلغاء الحجز؟','إلغاء',()=>{u.st='stock';u.res=null;flush();render()})};
/* ---------- الكاشير: الموديل بيتباع من المعرض ---------- */
{const f=addCart;addCart=function(cn,p,q){if(p&&p.moto){const L=MU().filter(u=>u.pid===p.id&&u.st!=='sold');if(!L.length)return toast('ما في مواتير من هالموديل بالمعرض');ui.mtPick=p.id;open('mtpick',{},true);return}return f.apply(this,arguments)}}
SH.mtpick=()=>`<h3>🏍️ اختار الموتور</h3>${MU().filter(u=>u.pid===ui.mtPick&&u.st!=='sold').map(u=>`<button class="li" data-a="mtpk" data-id="${u.id}" style="margin:4px 0"><div class="gr"><b>${esc(uLabel(u))} ${uBadge(u)}</b><small>شاسيه ${esc(u.ch)}</small></div><b>${mC(u.price,u.cur)}</b></button>`).join('')}`;
A.mtpk=d=>{back();setTimeout(()=>A.mtsell({id:d.id}),40)};
/* ---------- صفحة الزبون ---------- */
{const f=P.cust;P.cust=p=>{let h=f(p);const k=custById(p.id);if(!k)return h;const us=MU().filter(u=>u.cid===k.id&&u.st==='sold'),rs=MU().filter(u=>u.st==='res'&&u.res&&u.res.cid===k.id),js=MJ().filter(j=>j.cid===k.id);
 const c=`<div class="card" style="padding:10px 12px"><div class="opt" style="padding:0"><div class="gr"><b>🏷️ حالة الزبون</b>${k.mnote?`<small style="white-space:pre-wrap">${esc(k.mnote)}</small>`:'<small>ما في ملاحظات</small>'}</div>${tagB(k)}<button class="btn sm ghost" data-a="opensheet" data-v="mtagf" data-id="${k.id}">${ic('edit')}</button></div></div>
 <div class="card" style="padding:10px 12px"><b>🏍️ مواتيرو</b>${us.map(u=>{const ct=uCt(u),s=ct&&K.ctState(ct);return `<button class="li" data-a="open" data-v="mtu" data-id="${u.id}" style="margin:6px 0 0"><div class="gr"><b>${esc(uLabel(u))}</b><small>شاسيه ${esc(u.ch)} · ${isoD(u.soldT)}</small><small>${regB(u)}</small></div>${s?`<b style="color:${s.rem>0?'var(--low)':'var(--ok)'}">${s.rem>0?'باقي '+mC(s.rem,ct.cur):'مسدّد ✓'}</b>`:''}</button>`}).join('')}
 ${rs.map(u=>`<button class="li" data-a="open" data-v="mtu" data-id="${u.id}" style="margin:6px 0 0"><div class="gr"><b>📌 حاجز ${esc(uLabel(u))}</b><small>${esc(u.res.note||'')}</small></div></button>`).join('')}
 ${js.map(j=>`<button class="li" data-a="open" data-v="mj" data-id="${j.id}" style="margin:6px 0 0"><div class="gr"><b>🛠️ صيانة #${j.no}</b><small>${esc(j.issue||'')} · ${dt(j.t)}</small></div><b>${money(jTot(j))}</b></button>`).join('')}
 ${!us.length&&!rs.length&&!js.length?'<p class="note" style="margin:4px 0">ما اشترى موتور لسا</p>':''}<button class="btn ghost wide mt" data-a="mtsellc" data-id="${k.id}">💰 بيع موتور لهالزبون</button></div>`;
 const i=h.indexOf('<main class="main">');return i<0?h:h.slice(0,i+19)+c+h.slice(i+19)}}
A.mtsellc=d=>{ui.mtPreC=d.id;tab='moto';ui.mtf='stock';stack.length=0;render();toast('اختار الموتور واكبس «بيع»',4000)};
SH.mtagf=p=>{const k=custById(p.id);ui.mtag=k.mtag||'';return `<h3>🏷️ حالة ${esc(k.name)}</h3><div class="chips" style="flex-wrap:wrap">${TAGS.map(([t])=>`<button class="chip" data-a="mtagp" data-v="${esc(t)}" style="${k.mtag===t?tagSt(t)+';border:2px solid currentColor':''}">${esc(t)}</button>`).join('')}<button class="chip" data-a="mtagp" data-v="">بدون</button></div>
 <label class="f mt">أو حالة خاصة<input id="mg_t" value="${esc(k.mtag&&!TAGS.some(x=>x[0]===k.mtag)?k.mtag:'')}" placeholder="مثلاً: بدو يبدّل موتورو"></label><label class="f">ملاحظات<textarea id="mg_n" rows="4" class="inp">${esc(k.mnote||'')}</textarea></label><button class="btn pri wide" data-a="mtagsave" data-id="${k.id}">${ic('check')} حفظ</button>`};
A.mtagp=d=>{const k=custById(topE().p.id);k.mtag=d.v;flush();keepIn(()=>render())};
A.mtagsave=d=>{const k=custById(d.id),t=val('mg_t').trim();if(t)k.mtag=t;k.mnote=val('mg_n').trim();flush();back();toast('انحفظ ✅')};
/* ---------- صفحة العقد + PDF ---------- */
{const f=P.ct;P.ct=p=>{let h=f(p);const c=ctById(p.id),u=c&&c.unit&&muById(c.unit);if(!u)return h;const card=`<button class="li" data-a="open" data-v="mtu" data-id="${u.id}" style="margin:0 0 10px"><span class="av" style="font-size:20px">🏍️</span><div class="gr"><b>${esc(uLabel(u))}</b><small>شاسيه ${esc(u.ch)} · ${esc(c.fLbl||'')}</small><small>${regB(u)}</small></div></button>`;const i=h.indexOf('<main class="main">');return i<0?h:h.slice(0,i+19)+card+h.slice(i+19)}}
window.__dvKv=c=>{const u=muById(c.unit);if(!u)return [['البضاعة:',c.items.map(i=>i.name).join('، ').slice(0,60)]];return [['الدراجة النارية:',model(u)],['اللون / سنة الصنع:',[u.col,u.yr].filter(Boolean).join(' / ')||'—'],['رقم الشاسيه:',u.ch||'—'],['رقم المحرك:',u.en||'—'],['طريقة البيع:',c.fLbl||'تقسيط'],...(u.wm?[['الكفالة:',u.wm+' شهر من تاريخ البيع']]:[])]};
/* ---------- القطع: موديلات بتركب عليها ---------- */
{const f=P.prod;P.prod=p=>{let h=f(p);const d=ui.pd||{},pr=d.id&&prodById(d.id);if(pr&&pr.moto)return h;const fit=`<label class="f">بتركب على موديلات (اختياري)<input id="pfit" value="${esc((pr&&pr.fit)||d.fit||'')}" placeholder="مثلاً: CG 150، هوندا 125"></label>`;return h.replace('</datalist></label>','</datalist></label>'+fit)}}
{const f=A.saveprod;A.saveprod=(d,el,e)=>{const fe=$('#pfit'),fv=fe?fe.value.trim():null,x=readProd(),n=DB.products.length;if(ui.pd&&fv!=null)ui.pd.fit=fv;f(d,el,e);if(fv==null)return;const p=x.id?prodById(x.id):(DB.products.length>n?DB.products[DB.products.length-1]:null);if(p){p.fit=fv;flush()}}}
{const f=window.pMatch;if(typeof f==='function')window.pMatch=function(p,q){return f.apply(this,arguments)||(!!p.fit&&norm(p.fit).includes(q))}}
/* ---------- الصيانة ---------- */
const jTot=j=>roundM((j.parts||[]).reduce((a,x)=>a+x.price*x.qty,0)+(+j.labor||0));
const JST={open:['بالورشة','#B56A00','#FFEFD2'],ready:['جاهز للتسليم','#1F8A5B','#DDF3E8'],done:['مسلّم','#5E6A80','#E4E9F2']};
const jB=s=>{const x=JST[s]||JST.open;return `<span class="badge" style="background:${x[2]};color:${x[1]}">${x[0]}</span>`};
window.vJob=function(){const f=ui.mjf||'act',q=norm(toLatin(ui.mjq||'')),L=MJ().slice().sort((a,b)=>b.t-a.t).filter(j=>(f==='all'||(f==='act'?j.st!=='done':j.st===f))&&(!q||norm(toLatin(`${j.no} ${j.name} ${j.phone} ${j.desc} ${j.plate||''}`)).includes(q)));
 return head('الصيانة',`<button class="btn sm pri" data-a="mjnew">${ic('plus')} استلام</button>`)+`<main class="main">${licBanner()}
 <div class="srch">${ic('search')}<input data-i="mjq" value="${esc(ui.mjq||'')}" placeholder="ابحث بالاسم أو الهاتف أو النمرة"></div>
 <div class="chips">${[['act','بالورشة والجاهزة'],['ready','جاهز للتسليم'],['done','المسلّمة'],['all','الكل']].map(([k,t])=>`<button class="chip ${f===k?'on':''}" data-a="mjf" data-v="${k}">${t}</button>`).join('')}</div>
 <div id="mjl">${L.slice(0,200).map(j=>`<button class="li" data-a="open" data-v="mj" data-id="${j.id}"><span class="av">${j.no}</span><div class="gr"><b>${esc(j.name)} ${jB(j.st)}</b><small>${esc(j.desc||'')}${j.plate?' · '+esc(j.plate):''} · ${esc(j.issue||'')}</small></div><b class="num">${money(jTot(j))}</b></button>`).join('')||empty('box','ما في شغل بالورشة')}</div>
 <div style="height:90px"></div></main><button class="fab" data-a="mjnew">${ic('plus')} استلام موتور للصيانة</button>`+navBar()};
IN.mjq=v=>{ui.mjq=v;const e=$('#mjl');if(e){const m=vJob().match(/<div id="mjl">([\s\S]*?)<\/div>\s*<div style="height:90px">/);if(m)e.innerHTML=m[1]}};A.mjf=d=>{ui.mjf=d.v;render()};
A.mjnew=()=>{ui.ms={cid:null};ui.mtcq='';open('mjform',{},true)};
SH.mjform=()=>{const k=ui.ms.cid&&custById(ui.ms.cid),us=k?MU().filter(u=>u.cid===k.id):[];return `<h3>🛠️ استلام موتور للصيانة</h3>${custBlock()}
 ${us.length?`<label class="f">موتور الزبون<select id="mj_u" class="inp"><option value="">— موتور تاني —</option>${us.map(u=>`<option value="${u.id}">${esc(uLabel(u))}${u.plate?' · '+esc(u.plate):''}</option>`).join('')}</select></label>`:''}
 <div class="g2"><label class="f">الموتور (النوع)<input id="mj_d" placeholder="هوندا 150 أحمر"></label><label class="f">النمرة<input id="mj_p" style="direction:ltr"></label></div>
 <label class="f">العطل / الشغل المطلوب<input id="mj_i" placeholder="تبديل زيت، فرامل…"></label><label class="f">أجرة اليد<input id="mj_l" inputmode="decimal"></label>
 <button class="btn pri wide" data-a="mjsave">${ic('check')} حفظ</button>`};
A.mjsave=()=>{const cid=custFrom();if(!cid)return;const k=custById(cid),uid_=$('#mj_u')?val('mj_u'):'',u=uid_&&muById(uid_);DB.mjseq=(DB.mjseq||0)+1;
 const j={id:uid(),no:DB.mjseq,t:Date.now(),cid,name:k.name,phone:k.phone||'',uid:u?u.id:'',desc:u?uLabel(u):val('mj_d').trim(),plate:u?u.plate||val('mj_p').trim():toLatin(val('mj_p')).trim(),issue:val('mj_i').trim(),labor:num(val('mj_l')),parts:[],st:'open',by:curUserName()};
 if(u&&warEnd(u)>Date.now())j.war=1;MJ().push(j);logA(`استلام صيانة #${j.no}: ${j.name}`);flush();ui.ms=null;back();setTimeout(()=>open('mj',{id:j.id}),40)};
P.mj=p=>{const j=MJ().find(x=>x.id===p.id);if(!j)return head('صيانة','',true)+'<main class="main"></main>';const q=norm(ui.mjpq||''),res=q?DB.products.filter(x=>!x.moto&&(norm(x.name).includes(q)||(x.barcode||'')===toLatin(ui.mjpq).trim()||(x.fit&&norm(x.fit).includes(q)))).slice(0,6):[];
 return head('صيانة #'+j.no,'',true)+`<main class="main"><div class="card"><div class="opt" style="padding-top:0"><div class="gr"><b style="font-size:17px">${esc(j.name)}</b><small>${esc(j.phone||'')}</small></div>${jB(j.st)}</div>
 <div class="kv"><span>الموتور</span><b>${esc(j.desc||'—')}${j.plate?' · '+esc(j.plate):''}</b></div><div class="kv"><span>الشغل</span><b>${esc(j.issue||'—')}</b></div>${j.war?'<div class="note" style="color:var(--ok)">✅ الموتور ضمن الكفالة</div>':''}</div>
 <h2 class="sec">القطع</h2>${(j.parts||[]).map((x,i)=>`<div class="li"><div class="gr"><b>${esc(x.name)}</b><small>${fq(x.qty)} × ${money(x.price)}</small></div>${j.st!=='done'?`<button class="ib sm" data-a="mjpdel" data-id="${j.id}" data-v="${i}">${ic('trash')}</button>`:''}</div>`).join('')||'<p class="note">ما في قطع</p>'}
 ${j.st!=='done'?`<div class="srch">${ic('search')}<input data-i="mjpq" value="${esc(ui.mjpq||'')}" placeholder="ابحث عن قطعة بالاسم أو الباركود أو الموديل"></div><div id="mjpr">${res.map(x=>`<button class="li" data-a="mjpadd" data-id="${j.id}" data-v="${x.id}" style="margin:0 0 6px"><div class="gr"><b>${esc(x.name)}</b><small>المتوفر ${fq(+x.stock||0)}${x.fit?' · '+esc(x.fit):''}</small></div><b>${money(curPrice(x))}</b></button>`).join('')}</div>
 <label class="f">أجرة اليد<input data-i="mjl" data-id="${j.id}" inputmode="decimal" value="${j.labor||''}"></label>`:`<div class="kv"><span>أجرة اليد</span><b>${money(j.labor||0)}</b></div>`}
 <div class="tag lg mt" style="display:flex;justify-content:space-between;padding:12px"><span>المجموع</span><span id="mjtot">${money(jTot(j))}</span></div>
 ${j.st==='open'?`<div class="g2 mt"><button class="btn pri" data-a="mjst" data-id="${j.id}" data-v="ready">✅ جاهز</button>${j.phone?`<button class="btn wa" data-a="mjwa" data-id="${j.id}">${ic('wa')} الزبون</button>`:''}</div>`:''}
 ${j.st==='ready'?`<div class="g2 mt"><button class="btn pri" data-a="mjdone" data-id="${j.id}">💰 تسليم وقبض</button>${j.phone?`<button class="btn wa" data-a="mjwa" data-id="${j.id}">${ic('wa')} بلّغ: جاهز</button>`:''}</div><button class="btn ghost wide mt" data-a="mjst" data-id="${j.id}" data-v="open">رجوع للورشة</button>`:''}
 ${j.st==='done'?`<div class="kv mt"><span>انسلّم</span><b>${dt(j.dt)}${j.sid?' · فاتورة':''}</b></div>`:''}<div style="height:40px"></div></main>`};
IN.mjpq=v=>{ui.mjpq=v;const t=topE();if(!t)return;const m=P.mj(t.p).match(/<div id="mjpr">([\s\S]*?)<\/div>\s*<label class="f">أجرة/);const e=$('#mjpr');if(e&&m)e.innerHTML=m[1]};
IN.mjl=(v,el)=>{const j=MJ().find(x=>x.id===el.dataset.id);j.labor=num(v);const e=$('#mjtot');if(e)e.textContent=money(jTot(j));flush()};
A.mjpadd=d=>{const j=MJ().find(x=>x.id===d.id),p=prodById(d.v);if(!p)return;const ex=j.parts.find(x=>x.pid===p.id);if(ex)ex.qty++;else j.parts.push({pid:p.id,name:p.name,price:curPrice(p),cost:pCost(p),qty:1});if(p.track&&(+p.stock||0)<1)toast('⚠️ هالقطعة مخلّصة بالمخزون',3500);ui.mjpq='';flush();render()};
A.mjpdel=d=>{const j=MJ().find(x=>x.id===d.id);j.parts.splice(+d.v,1);flush();render()};
A.mjst=d=>{const j=MJ().find(x=>x.id===d.id);j.st=d.v;flush();render()};
A.mjwa=d=>{const j=MJ().find(x=>x.id===d.id);openWA(j.phone,j.st==='ready'?`مرحباً ${j.name} 🌷\nموتورك ${j.desc||''} جاهز ✅\nالمبلغ: ${money(jTot(j))}\n${S().store||''}`:`مرحباً ${j.name} 🌷\nاستلمنا موتورك ${j.desc||''} للصيانة (وصل #${j.no}).\nمنبلّغك أول ما يجهز.\n${S().store||''}`)};
A.mjdone=d=>{ui.mjd=d.id;open('mjpay',{},true)};
SH.mjpay=()=>{const j=MJ().find(x=>x.id===ui.mjd),t=jTot(j);return `<h3>💰 تسليم #${j.no}</h3><div class="tag lg" style="display:flex;justify-content:space-between;padding:12px"><span>المجموع</span><span>${money(t)}</span></div><label class="f mt">المقبوض<input id="mj_pd" inputmode="decimal" value="${t}"></label><p class="note">إذا قبضت أقل، الباقي بيتسجّل دين على ${esc(j.name)}.</p><button class="btn pri wide" data-a="mjpaysave">${ic('check')} تسليم</button>`};
A.mjpaysave=()=>{const j=MJ().find(x=>x.id===ui.mjd),t=jTot(j),pd=Math.min(num(val('mj_pd')),t);const keep=carts.sale.slice(),kp=ui.pay;ui.pay={};
 const items=j.parts.map(x=>({pid:x.pid,name:x.name,price:x.price,cost:x.cost||0,qty:x.qty,note:'صيانة #'+j.no})).concat(+j.labor>0?[{pid:'',name:'أجرة صيانة #'+j.no+(j.desc?' · '+j.desc:''),price:+j.labor,cost:0,qty:1,note:''}]:[]);
 let s=null;try{if(items.length){carts.sale.splice(0,carts.sale.length,...items);s=makeSale(pd,'cash',j.cid,null);if(s)s.mj=j.id}}finally{carts.sale.splice(0,carts.sale.length,...keep);ui.pay=kp}
 j.st='done';j.dt=Date.now();j.sid=s?s.id:'';j.paid=pd;logA(`تسليم صيانة #${j.no}: ${money(t)}`);flush();back();render();toast(pd<t?'انسلّم، والباقي انسجّل دين ✅':'انسلّم ✅')};
/* ---------- التقارير ---------- */
P.mtrep=()=>{const days=ui.mtrd||30,t0=Date.now()-days*D1,sold=MU().filter(u=>u.st==='sold'&&u.soldT>=t0),cts=K.ctrs().filter(c=>c.kind==='moto');
 const byCur=(L,fn)=>{const o={};L.forEach(x=>{const [v,c]=fn(x);o[c]=rnd((o[c]||0)+v,c)});return Object.entries(o).map(([c,v])=>mC(v,c)).join(' + ')||'0'};
 const mods={};sold.forEach(u=>{mods[model(u)]=(mods[model(u)]||0)+1});const plans={};sold.forEach(u=>{const c=uCt(u);const k=c?c.fLbl||'تقسيط':'—';plans[k]=(plans[k]||0)+1});
 const open_=cts.map(c=>[c,K.ctState(c)]).filter(([c,s])=>s.rem>0&&c.st!=='bad'),late=open_.filter(([c,s])=>s.late>0),m1=new Date();m1.setMonth(m1.getMonth()+1,1);m1.setHours(0,0,0,0);
 const dueM=[];open_.forEach(([c,s])=>s.rows.forEach(r=>{if(r.r>0&&r.d<m1.getTime())dueM.push([r.r,c.cur])}));
 const stock=MU().filter(u=>u.st!=='sold'),js=MJ().filter(j=>j.st==='done'&&j.dt>=t0),sold_=sold.filter(u=>u.cost);
 return head('تقارير الوكالة','',true)+`<main class="main"><div class="chips">${[7,30,90,365].map(x=>`<button class="chip ${days===x?'on':''}" data-a="mtrd" data-v="${x}">${x===365?'سنة':'آخر '+x+' يوم'}</button>`).join('')}</div>
 <div class="g2"><div class="card" style="margin:0"><small style="color:var(--mut)">مواتير انباعت</small><div class="num" style="font-size:20px;font-weight:800">${sold.length}</div></div><div class="card" style="margin:0"><small style="color:var(--mut)">قيمة المبيعات</small><div class="num" style="font-size:16px;font-weight:800">${byCur(sold,u=>[u.sp||0,u.scur||u.cur])}</div></div>
 ${canCost()?`<div class="card" style="margin:0"><small style="color:var(--mut)">ربح المواتير</small><div class="num" style="font-size:16px;font-weight:800;color:var(--ok)">${byCur(sold_,u=>[(u.sp||0)-conv(u.cost||0,u.ccur||u.cur,u.scur||u.cur),u.scur||u.cur])}</div></div><div class="card" style="margin:0"><small style="color:var(--mut)">قيمة المعرض (تكلفة)</small><div class="num" style="font-size:16px;font-weight:800">${byCur(stock,u=>[u.cost||0,u.ccur||u.cur])}</div></div>`:''}</div>
 <h2 class="sec">💰 الديون والأقساط (كل الوقت)</h2><div class="card"><div class="kv"><span>ديون السوق (الباقي على الزباين)</span><b>${byCur(open_,([c,s])=>[s.rem,c.cur])}</b></div><div class="kv"><span>المستحق لآخر هالشهر</span><b>${byCur(dueM,x=>x)}</b></div><div class="kv"><span>المتأخر</span><b style="color:var(--bad)">${byCur(late,([c,s])=>[s.late,c.cur])} (${late.length} زبون)</b></div><button class="btn ghost wide mt" data-a="mtgoinst">عرض الأقساط والتحصيل</button></div>
 <h2 class="sec">الأكثر مبيعاً</h2><div class="card">${Object.entries(mods).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="kv"><span>${esc(k)}</span><b>${v}</b></div>`).join('')||'<p class="note">—</p>'}</div>
 <h2 class="sec">طريقة البيع</h2><div class="card">${Object.entries(plans).map(([k,v])=>`<div class="kv"><span>${esc(k)}</span><b>${v}</b></div>`).join('')||'<p class="note">—</p>'}</div>
 <h2 class="sec">التنمير</h2><div class="card">${[['ready','جاهز للتنمير'],['miss','ناقص أوراق'],['debt','عليه دين'],['done','تم التنمير']].map(([k,t])=>`<div class="kv"><span>${t}</span><b>${MU().filter(u=>(regInfo(u)||[])[0]===k).length}</b></div>`).join('')}</div>
 ${mset().mtMnt!==false?`<h2 class="sec">الصيانة</h2><div class="card"><div class="kv"><span>موتور انسلّم</span><b>${js.length}</b></div><div class="kv"><span>دخل الصيانة</span><b>${money(roundM(js.reduce((a,j)=>a+jTot(j),0)))}</b></div></div>`:''}<div style="height:40px"></div></main>`};
A.mtrd=d=>{ui.mtrd=+d.v;render()};A.mtgoinst=()=>{tab='inst';stack.length=0;render()};
/* ---------- الإعدادات ---------- */
{const f=setView;setView=function(){let h=f();const c=card('🏍️ إعدادات الوكالة','',`${opt('قسم الصيانة','تبويب الورشة واستلام المواتير',sw(mset().mtMnt!==false,'mtopt','mtMnt'))}${opt('التنمير بعد السداد الكامل','الموتور ما بيصير «جاهز للتنمير» إلا إذا خلص الزبون كل المبلغ',sw(!!mset().mtRegPaid,'mtopt','mtRegPaid'))}
 <label class="f">مدة الكفالة الافتراضية (شهر)<input data-i="mtwar" inputmode="numeric" value="${+mset().mtWar||6}"></label><button class="btn ghost wide" data-a="mtdemo">تعبئة مواتير وزباين تجريبيين</button><button class="btn ghost bad wide mt" data-a="mtdemox">مسح البيانات التجريبية</button>`);const mk='<div class="card"><h3>الدعم الفني</h3>';return h.includes(mk)?h.replace(mk,c+mk):h+c}}
A.mtopt=d=>guardPin(()=>{const s=S();s[d.k]=d.k==='mtMnt'?s.mtMnt===false:!s[d.k];if(d.k==='mtMnt'&&s.mtMnt===false&&tab==='mjob')tab='moto';flush();render()});IN.mtwar=v=>{S().mtWar=num(v);flush()};
/* ---------- بيانات تجريبية ---------- */
A.mtdemo=()=>ask('تعبئة مواتير وزباين وعقود تجريبية للعرض؟','عبّي',()=>{const t=Date.now(),ms=[['هوندا CG 150',950,1150],['سوزوكي GN 125',820,990],['ياماها YBR 125',1100,1350],['بجاج بوكسر 150',780,940]],cols=['أحمر','أسود','أزرق','فضي'];
 const P_=ms.map(([n,k,p])=>{const m=mkModel(n,{price:p,cur:'USD',cost:k,ccur:'USD'});m.demo=1;return m});let i=0;
 P_.forEach((m,mi)=>{for(let j=0;j<4;j++){DB.museq=(DB.museq||0)+1;const c=String(1e5+i*7919).slice(-6);MU().push({id:uid(),no:DB.museq,t:t-(20-i)*D1,st:'stock',pid:m.id,ch:'LX8PCJ'+mi+'A'+c,en:'162FM'+c,col:cols[(i+j)%4],yr:'2026',price:m.price,cur:'USD',cost:m.cost,ccur:'USD',wm:6,demo:1,pp:{},note:''});i++}syncStock(m.id)});
 [['ريم','إيجار'],['أحمد الخطيب'],['محمد العلي'],['خالد حسون'],['سامر الأحمد'],['عمر البكري']].forEach(([n],k)=>DB.customers.push({id:uid(),name:n,phone:'0944'+String(200000+k*3571).slice(0,6),addr:'سرمدا',t,demo:1}));
 const cs=DB.customers.filter(c=>c.demo).slice(-6),plans=['cash','m','m','debt','h','m'];
 cs.forEach((k,n)=>{const u=MU().filter(x=>x.demo&&x.st==='stock')[n*2];if(!u)return;const pl=plans[n],c='USD',p=u.price,dn=pl==='cash'?p:pl==='debt'?200:300,tt=t-(40-n*6)*D1;let sched,f='m',fl;
  if(pl==='cash'){sched=[{d:day0(tt),a:0}];fl='كاش'}else if(pl==='debt'){sched=[{d:day0(tt)+30*D1,a:p-dn}];fl='دين'}else{f=pl;sched=K.mkSched(p-dn,10,f,K.addPer(day0(tt),f,1),c);fl=f==='m'?'شهري':'كل أسبوعين'}
  DB.ctseq=(DB.ctseq||0)+1;const ct={id:uid(),demo:1,no:DB.ctseq,t:tt,u:tt,cid:k.id,kind:'moto',unit:u.id,g:{n:'',p:''},items:[{pid:u.pid,name:uFull(u),q:1,p,cost:u.cost}],cur:c,cash:p,mk:0,ship:0,tot:p,down:dn,n:sched.length,f,fLbl:fl,start:sched[0].d,sched,note:'',by:'المدير',dev:DB.lic.dev,st:'open'};K.ctrs().push(ct);
  DB.ledger.push({id:uid(),cid:k.id,amt:p,cur:c,note:'بيع موتور عقد '+ct.no,t:tt,ct:ct.id,demo:1},{id:uid(),cid:k.id,amt:-dn,cur:c,note:'دفعة أولى عقد '+ct.no,t:tt+1,ct:ct.id,down:1,demo:1});if(n===1)DB.ledger.push({id:uid(),cid:k.id,amt:-K.ctState(ct).rows[0].a,cur:c,note:'قسط',t:tt+30*D1,ct:ct.id,demo:1});
  Object.assign(u,{st:'sold',cid:k.id,ct:ct.id,soldT:tt,sp:p,scur:c,pp:n===0?{inv:1,cus:1,idc:1,ins:1,fee:1}:n===1?{inv:1,cus:1,idc:1,ins:1,fee:1}:n===2?{inv:1,cus:1}:{inv:1,cus:1,idc:1,ins:1,fee:1}});if(n===0){u.plate='إدلب 12345';u.plateT=tt+10*D1}syncStock(u.pid);
  k.mtag=n===0?'تم التنمير':n===2?'ناقص أوراق':n===1?'جاهز للتنمير':n===3?'زبون مميز ⭐':'';if(n===2)k.mnote='ناقصو صورة الهوية والتأمين، قال بيجيبن الخميس'});
 const pr=[['زيت محرك 1 لتر',4,'كل المواتير'],['فلتر زيت',2,'CG 150، GN 125'],['بواجي',1.5,'كل المواتير'],['تيل فرامل أمامي',5,'CG 150'],['جنزير',12,'YBR 125'],['دولاب خلفي',22,'بوكسر 150']];
 pr.forEach(([n,p,fit])=>DB.products.push({id:uid(),name:n,barcode:'',price:p,cur:'USD',cost:roundM(p*.7),ccur:'USD',track:true,stock:20,cat:'قطع',exp:'',wprice:0,t,sold:0,fit,demo:1}));
 DB.mjseq=(DB.mjseq||0)+1;const k=cs[3];MJ().push({id:uid(),demo:1,no:DB.mjseq,t:t-2*3600e3,cid:k.id,name:k.name,phone:k.phone,uid:'',desc:'هوندا 150 أسود',plate:'',issue:'تبديل زيت وفرامل',labor:50000,parts:[],st:'open',by:'المدير'});
 flush();render();toast('جاهز ✅')});
A.mtdemox=()=>guardPin(()=>ask('مسح كل البيانات التجريبية؟','مسح',()=>{const ids=new Set(K.ctrs().filter(c=>c.demo).map(c=>c.id));DB.contracts=K.ctrs().filter(c=>!c.demo);DB.ledger=DB.ledger.filter(l=>!l.demo&&!ids.has(l.ct));DB.mu=MU().filter(u=>!u.demo);DB.mjob=MJ().filter(j=>!j.demo);
 DB.customers=DB.customers.filter(c=>!c.demo);DB.products=DB.products.filter(p=>!p.demo);flush();render();toast('انمسح')},true));
window.__k30={MU,MJ,regInfo,jTot};
}
/* نهاية p30.js */
