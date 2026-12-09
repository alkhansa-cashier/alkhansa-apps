/* ============ p28: نظام الألبسة الكامل (موديل ← ألوان ← مقاسات، مخزون لكل تركيبة، باركود، ملصقات، تنزيلات، تقارير) ============ */
if(EDITION==='cloth'||EDITION==='cdel'){
const SZ={a:['S','M','L','XL','XXL'],b:['XS','S','M','L','XL','XXL','3XL'],n:['28','29','30','31','32','33','34','36','38','40'],s:['36','37','38','39','40','41','42','43','44','45'],sw:['35','36','37','38','39','40','41'],sk:['20','21','22','23','24','25','26','27','28','29','30','31','32','33','34','35'],k:['2','4','6','8','10','12','14'],f:['فري سايز']};
const CT=()=>S().clType||'cloth',ICO=()=>CT()==='shoe'?'👟':CT()==='both'?'🛍️':'👕';
const SZN={a:'S – XXL',b:'XS – 3XL',n:'بناطيل 28 – 40',s:'أحذية رجالي 36 – 45',sw:'أحذية نسائي 35 – 41',sk:'أحذية أطفال 20 – 35',k:'أطفال بالعمر',f:'فري سايز'};
const COLS=['أسود','أبيض','كحلي','رمادي','بيج','بني','أزرق','سماوي','أحمر','خمري','زهري','أخضر','زيتي','أصفر','برتقالي','بنفسجي','جينز فاتح','جينز غامق'];
const SEAS=['دائم','صيفي','شتوي','ربيعي'],SECT=['رجالي','نسائي','أطفال','ولادي','بناتي','أحذية','إكسسوارات'];
const VK=(c,s)=>c+'|'+s,vkP=k=>{const i=k.indexOf('|');return [k.slice(0,i),k.slice(i+1)]};
const hasVM=p=>p&&p.vm&&(p.vm.c||[]).length&&(p.vm.s||[]).length;
const vSum=p=>Object.values(p.vm.v||{}).reduce((a,x)=>a+(+x.q||0),0);
const vName=(p,k)=>{const [c,s]=vkP(k);return `${p.name} · ${c} ${s}`};
function vAdj(pid,k,d){const p=prodById(pid);if(!hasVM(p))return;const v=(p.vm.v[k]=p.vm.v[k]||{q:0});v.q=r3((+v.q||0)+d);p.stock=r3(Math.max(+p.stock||0,0));p.track=true}
function genBC(){let c;do{c='29'+String(Math.floor(Math.random()*1e10)).padStart(10,'0')}while(prodByCode(c)||varByCode(c));return c}
function varByCode(code){code=bcNorm(code);if(!code)return null;const key=bcKey(code);for(const p of DB.products){if(!hasVM(p))continue;for(const [k,v] of Object.entries(p.vm.v)){if(v.bc&&(v.bc===code||bcKey(v.bc)===key))return {p,k}}}return null}
/* ---- البيع: اختيار اللون والمقاس ---- */
{const f=addCart;addCart=function(cn,p,q){if(!hasVM(p))return f.apply(this,arguments);const k=ui.cvForce;ui.cvForce=null;
 if(!k){ui.cvP={cn,p,q:q||1};open('cvpick',{},true);return null}
 const cart=carts[cn];let it=cart.find(x=>x.pid===p.id&&x.vk===k);const pr=(p.vm.v[k]&&+p.vm.v[k].pr)?roundM(conv(+p.vm.v[k].pr,p.cur,S().cur)):curPrice(p);
 if(it)it.qty=r3(it.qty+(q||1));else{it={pid:p.id,name:vName(p,k),price:pr,cost:pCost(p),qty:q||1,vk:k};cart.push(it)}return it}}
SH.cvpick=()=>{const o=ui.cvP;if(!o)return '';const p=o.p,cols=p.vm.c,szs=p.vm.s;
 return `<h3>${esc(p.name)}</h3><p class="note">اختار اللون والمقاس · ${money(curPrice(p))}</p>${cols.map(c=>`<div style="margin:8px 0"><b>${esc(c)}</b><div class="chips" style="flex-wrap:wrap;margin-top:4px">${szs.map(s=>{const v=p.vm.v[VK(c,s)]||{},q=+v.q||0;return `<button class="chip ${q>0?'':'off'}" style="${q>0?'':'opacity:.45'}" data-a="cvpk" data-v="${esc(VK(c,s))}">${esc(s)} <small>(${fq(q)})</small></button>`}).join('')}</div></div>`).join('')}`};
A.cvpk=d=>{const o=ui.cvP;if(!o)return;const v=o.p.vm.v[d.v]||{};back();setTimeout(()=>{ui.cvForce=d.v;addCart(o.cn,o.p,o.q);if(!(+v.q>0))toast('⚠️ هالمقاس مخلّص بالمخزون',3500);else{beep&&beep();toast(vName(o.p,d.v))}render()},30)};
{const f=handleScan;handleScan=function(code,cn){const m=varByCode(code);if(m){if(!m.p.barcode)ensureCode(m.p);ui.cvForce=m.k;const r=f.call(this,m.p.barcode,cn);ui.cvForce=null;return r}return f.apply(this,arguments)}}
const addCartV=(cn,p,k)=>{ui.cvForce=k;addCart(cn,p,1);render()};
/* ---- خصم المخزون من اللون والمقاس عند البيع والإرجاع ---- */
{const f=makeSale;makeSale=function(...a){const cart=carts.sale.slice();const s=f.apply(this,a);try{(s.items||[]).forEach((it,i)=>{const c=cart[i];if(c&&c.vk&&c.pid===it.pid){it.vk=c.vk;vAdj(it.pid,c.vk,-r3(it.qty*(it.uq||1)))}});flush()}catch(e){}return s}}
{const f=refundSale;refundSale=function(s){const was=s&&s.refunded;f.apply(this,arguments);try{if(!was&&s.refunded)(s.items||[]).forEach(it=>{if(it.vk)vAdj(it.pid,it.vk,r3(it.qty*(it.uq||1)))});flush()}catch(e){}}}
{const f=A.prsave;if(f)A.prsave=d=>{const s=DB.sales.find(x=>x.id===d.id),b=Object.assign({},s&&s.retq||{});f(d);try{if(s&&s.retq)s.items.forEach((it,i)=>{const dq=r3((s.retq[i]||0)-(b[i]||0));if(dq>0&&it.vk)vAdj(it.pid,it.vk,dq)});const r=DB.sales.find(x=>x.ret===s.id&&x.items&&!x.vkd);if(r){r.vkd=1;r.items.forEach(x=>{const o=s.items.find(y=>y.pid===x.pid&&y.name===x.name);if(o&&o.vk)x.vk=o.vk})}flush()}catch(e){}}}
/* ---- محرّر الموديل: ألوان × مقاسات ---- */
A.cvedit=d=>{const p=prodById(d.id);if(!p)return;if(!p.vm){const c=String(p.vars||'').split(/[،,]/).map(x=>x.trim()).filter(Boolean);p.vm={c:[],s:c.length?c:(CT()==='shoe'?SZ.s.slice():[]),v:{},season:'دائم'}}ui.cvm={id:p.id,mode:'set',nc:'',ns:''};open('cvm',{id:p.id})};
P.cvm=pp=>{const p=prodById(pp.id);if(!p)return head('موديل','',true)+'<main class="main"></main>';const vm=p.vm||(p.vm={c:[],s:[],v:{}}),o=ui.cvm||(ui.cvm={id:p.id,mode:'set'}),add=o.mode==='add',lab=o.mode==='lab';
 const free=r3((+p.stock||0)-vSum(p));
 const grid=vm.c.length&&vm.s.length?`<div style="overflow-x:auto"><table style="border-collapse:collapse;min-width:100%;font-size:14px"><thead><tr><th style="text-align:right;padding:6px">اللون \\ المقاس</th>${vm.s.map(s=>`<th style="padding:6px;min-width:58px">${esc(s)}</th>`).join('')}<th style="padding:6px">المجموع</th></tr></thead><tbody>
  ${vm.c.map(c=>`<tr><td style="padding:6px;font-weight:800;white-space:nowrap">${esc(c)} <button class="ib sm" data-a="cvdelc" data-v="${esc(c)}" aria-label="حذف">×</button></td>${vm.s.map(s=>{const k=VK(c,s),v=vm.v[k]||{},val=lab?(o.lab&&o.lab[k]!=null?o.lab[k]:(+v.q||0)):add?'':(v.q!=null?v.q:'');return `<td style="padding:3px"><input data-i="cvq" data-k="${esc(k)}" inputmode="numeric" value="${val}" placeholder="${add?'+':lab?'0':'0'}" style="width:56px;text-align:center;padding:6px;border-radius:8px;border:1.5px solid ${+v.q>0?'var(--ok)':'var(--line)'}"></td>`}).join('')}<td style="text-align:center;font-weight:800">${fq(vm.s.reduce((a,s)=>a+(+(vm.v[VK(c,s)]||{}).q||0),0))}</td></tr>`).join('')}</tbody></table></div>`:'<p class="note">ضيف لون واحد ومجموعة مقاسات لتطلع الشبكة.</p>';
 return head(p.name,'',true)+`<main class="main"><div class="card"><div class="kv"><span>السعر</span><b>${money(pPrice(p))}</b></div><div class="kv"><span>المخزون الكلي</span><b>${fq(vSum(p))} قطعة</b></div>${free>0?`<div class="warn mt">في ${fq(free)} قطعة بالمخزون مو موزّعة على لون ومقاس (من فاتورة مشتريات مثلاً). وزّعها بالشبكة تحت.</div>`:''}
 <div class="g2 mt"><label class="f" style="margin:0">القسم<select data-c="cvsec" class="inp"><option value="">—</option>${SECT.map(x=>`<option ${p.cat===x?'selected':''}>${x}</option>`).join('')}</select></label><label class="f" style="margin:0">الموسم<select data-c="cvsea" class="inp">${SEAS.map(x=>`<option ${(vm.season||'دائم')===x?'selected':''}>${x}</option>`).join('')}</select></label></div></div>
 <div class="card"><b>المقاسات</b><div class="chips" style="flex-wrap:wrap;margin-top:6px">${vm.s.map(s=>`<span class="chip on">${esc(s)} <button class="ib sm" data-a="cvdels" data-v="${esc(s)}" style="background:none;border:0">×</button></span>`).join('')}</div>
  <div class="chips" style="flex-wrap:wrap;margin-top:6px">${Object.entries(SZN).filter(([k])=>CT()==='both'||(CT()==='shoe'?['s','sw','sk','f'].includes(k):!['s','sw','sk'].includes(k))).map(([k,t])=>`<button class="chip" data-a="cvsz" data-v="${k}">＋ ${t}</button>`).join('')}</div>
  <div class="frow mt"><input data-i="cvns" value="${esc(o.ns||'')}" placeholder="مقاس لحالو (مثلاً 46)" style="flex:1"><button class="btn sm" data-a="cvadds">${ic('plus')}</button></div></div>
 <div class="card"><b>الألوان</b><div class="chips" style="flex-wrap:wrap;margin-top:6px">${COLS.filter(c=>!vm.c.includes(c)).slice(0,18).map(c=>`<button class="chip" data-a="cvaddc" data-v="${esc(c)}">＋ ${esc(c)}</button>`).join('')}</div>
  <div class="frow mt"><input data-i="cvnc" value="${esc(o.nc||'')}" placeholder="لون تاني" style="flex:1"><button class="btn sm" data-a="cvaddc" data-v="">${ic('plus')}</button></div></div>
 <h2 class="sec">${lab?'🏷️ عدد الملصقات لكل لون ومقاس':add?'📦 استلام بضاعة: اكتب الكمية الجاية (بتنضاف للموجود)':'الكميات الموجودة'}</h2>
 ${seg('cvmode',o.mode,[['set','المخزون'],['add','استلام'],['lab','ملصقات']])}<div class="mt">${grid}</div>
 ${lab?`<p class="note">كل لون ومقاس إلو باركود خاص فيه، وبينعمل لحالو أول مرة. لما تمسحو بالبيع، بينضاف اللون والمقاس مباشرة.</p><button class="btn pri wide" data-a="cvlab">🏷️ جهّز الملصقات للطباعة</button>`:`<button class="btn pri wide mt" data-a="cvsave">${ic('check')} ${add?'إضافة للمخزون':'حفظ الكميات'}</button>`}
 <div style="height:40px"></div></main>`};
IN.cvq=(v,el)=>{const o=ui.cvm;(o.draft=o.draft||{})[el.dataset.k]=v};IN.cvns=v=>{ui.cvm.ns=v};IN.cvnc=v=>{ui.cvm.nc=v};
const cvP=()=>prodById((ui.cvm||{}).id);
const keepDraft=fn=>{document.querySelectorAll('[data-i="cvq"]').forEach(e=>{(ui.cvm.draft=ui.cvm.draft||{})[e.dataset.k]=e.value});fn();setTimeout(()=>{const d=ui.cvm.draft||{};document.querySelectorAll('[data-i="cvq"]').forEach(e=>{if(d[e.dataset.k]!=null&&ui.cvm.mode!=='lab')e.value=d[e.dataset.k]})},0)};
A.cvmode=d=>{ui.cvm.mode=d.v;ui.cvm.draft={};ui.cvm.lab=null;render()};
A.cvsz=d=>{const p=cvP();keepDraft(()=>{SZ[d.v].forEach(s=>{if(!p.vm.s.includes(s))p.vm.s.push(s)});flush();render()})};
A.cvadds=()=>{const p=cvP(),s=(ui.cvm.ns||'').trim();if(!s)return;keepDraft(()=>{if(!p.vm.s.includes(s))p.vm.s.push(s);ui.cvm.ns='';flush();render()})};
A.cvaddc=d=>{const p=cvP(),c=(d.v||ui.cvm.nc||'').trim();if(!c)return toast('اكتب اسم اللون');keepDraft(()=>{if(!p.vm.c.includes(c))p.vm.c.push(c);ui.cvm.nc='';flush();render()})};
A.cvdels=d=>{const p=cvP();const used=p.vm.c.some(c=>+(p.vm.v[VK(c,d.v)]||{}).q>0);const go=()=>keepDraft(()=>{p.vm.s=p.vm.s.filter(x=>x!==d.v);p.vm.c.forEach(c=>{const v=p.vm.v[VK(c,d.v)];if(v)p.stock=r3(Math.max(0,(+p.stock||0)-(+v.q||0)));delete p.vm.v[VK(c,d.v)]});flush();render()});used?ask(`المقاس ${d.v} فيه بضاعة، بتنشال من المخزون. متأكد؟`,'حذف',go,true):go()};
A.cvdelc=d=>{const p=cvP();const used=p.vm.s.some(s=>+(p.vm.v[VK(d.v,s)]||{}).q>0);const go=()=>keepDraft(()=>{p.vm.c=p.vm.c.filter(x=>x!==d.v);p.vm.s.forEach(s=>{const v=p.vm.v[VK(d.v,s)];if(v)p.stock=r3(Math.max(0,(+p.stock||0)-(+v.q||0)));delete p.vm.v[VK(d.v,s)]});flush();render()});used?ask(`اللون ${d.v} فيه بضاعة، بتنشال من المخزون. متأكد؟`,'حذف',go,true):go()};
CH.cvsec=v=>{const p=cvP();p.cat=v;if(v&&!(DB.cats||[]).includes(v))(DB.cats=DB.cats||[]).push(v);flush()};CH.cvsea=v=>{cvP().vm.season=v;flush()};
A.cvsave=()=>need('stock',()=>{const p=cvP(),o=ui.cvm;const d={};document.querySelectorAll('[data-i="cvq"]').forEach(e=>d[e.dataset.k]=e.value);let ch=0;
 if(o.mode==='add'){let tot=0;for(const [k,v] of Object.entries(d)){const q=num(v);if(q>0){(p.vm.v[k]=p.vm.v[k]||{q:0}).q=r3((+p.vm.v[k].q||0)+q);tot+=q}}if(!tot)return toast('اكتب كمية لون ومقاس واحد على الأقل');const free=Math.max(0,r3((+p.stock||0)-(vSum(p)-tot)));p.stock=r3(vSum(p)+free);logA(`استلام ${fq(tot)} قطعة من ${p.name}`);ch=tot}
 else{for(const [k,v] of Object.entries(d)){if(v==='')continue;(p.vm.v[k]=p.vm.v[k]||{}).q=Math.max(0,r3(num(v)))}p.stock=vSum(p);logA(`تعديل كميات ${p.name}: ${fq(p.stock)} قطعة`)}
 p.track=true;o.draft={};flush();render();toast(o.mode==='add'?`انضافت ${fq(ch)} قطعة ✅`:'انحفظت الكميات ✅')});
A.cvlab=()=>{const p=cvP();if(!p)return;const d={};document.querySelectorAll('[data-i="cvq"]').forEach(e=>d[e.dataset.k]=Math.max(0,Math.round(num(e.value))));const L=[];if(!p.barcode)ensureCode(p);
 for(const [k,n] of Object.entries(d)){if(!(n>0))continue;const v=(p.vm.v[k]=p.vm.v[k]||{q:0});if(!v.bc)v.bc=genBC();const [c,s]=vkP(k);L.push({o:Object.assign({},p,{id:p.id+'#'+k,name:`${p.name} ${c} ${s}`,barcode:v.bc}),n})}
 if(!L.length)return toast('اكتب عدد الملصقات');flush();ui.labv=L;ui.lab={};open('labels',{});toast(`جاهز ${L.reduce((a,x)=>a+x.n,0)} ملصق، اختار المقاس واكبس طباعة`,5000)};
{const f=labItems;labItems=function(){if(ui.labv&&ui.labv.length){const out=[];ui.labv.forEach(x=>{for(let i=0;i<x.n;i++)out.push(x.o)});return out}return f.apply(this,arguments)}}
{const f=A.labgo;if(f)A.labgo=async(...a)=>{const r=await f(...a);ui.labv=null;return r}}
{const f=P.labels;if(f)P.labels=p=>{let h=f(p);if(ui.labv&&ui.labv.length){h=h.replace('<main class="main">',`<main class="main"><div class="card" style="border:2px solid var(--ok)"><b>🏷️ ملصقات الألوان والمقاسات: ${ui.labv.reduce((a,x)=>a+x.n,0)} ملصق</b><small style="display:block;color:var(--mut)">${ui.labv.map(x=>esc(x.o.name.split(' ').slice(-2).join(' '))+' ×'+x.n).join(' · ')}</small><button class="btn sm ghost mt" data-a="labvclr">إلغاء</button></div>`)}return h}}
A.labvclr=()=>{ui.labv=null;render()};
/* زر بصفحة المنتج */
{const f=P.prod;P.prod=p=>{let h=f(p);const d=ui.pd||{};if(!d.id)return h;const pr=prodById(d.id);const b=`<button class="btn ${hasVM(pr)?'ghost':'pri'} wide" data-a="cvedit" data-id="${d.id}" style="margin-bottom:10px">🎨 الألوان والمقاسات${hasVM(pr)?` (${pr.vm.c.length} لون × ${pr.vm.s.length} مقاس · ${fq(vSum(pr))} قطعة)`:''}</button>`;return h.replace('<main class="main">','<main class="main">'+b)}}
/* ---- شاشة الموديلات (بدل المقاسات القديمة) ---- */
vVars=function(){const q=norm(ui.vq||''),fs=ui.cvf||'all';let L=DB.products.filter(p=>!q||norm(p.name+' '+(p.barcode||'')).includes(q));
 if(fs==='low')L=L.filter(p=>hasVM(p)&&Object.values(p.vm.v).some(v=>v&&+v.q<=1&&+v.q>=0));else if(SEAS.includes(fs))L=L.filter(p=>p.vm&&(p.vm.season||'دائم')===fs);
 const low=DB.products.filter(hasVM).reduce((a,p)=>a+p.vm.c.reduce((b,c)=>b+p.vm.s.filter(s=>{const v=p.vm.v[VK(c,s)];return v&&+v.q===0}).length,0),0);
 return head('الموديلات',rateChip())+`<main class="main">${licBanner()}
 <div class="g3"><button class="btn ghost" data-a="open" data-v="cvsale">🏷️ التنزيلات</button><button class="btn ghost" data-a="open" data-v="cvrep">📊 التقارير</button><button class="btn ghost" data-a="cvnew">${ic('plus')} موديل</button></div>
 <div class="srch mt">${ic('search')}<input data-i="vq" value="${esc(ui.vq||'')}" placeholder="ابحث بالاسم أو الباركود"></div>
 <div class="chips">${[['all','الكل'],['low','قرّب يخلص'],...SEAS.map(x=>[x,x])].map(([k,t])=>`<button class="chip ${fs===k?'on':''}" data-a="cvf" data-v="${k}">${t}</button>`).join('')}</div>
 ${low?`<div class="warn mt">${ic('bell')}<span>في ${low} لون ومقاس مخلّصين بالمخزون</span></div>`:''}
 <div id="vl">${L.slice(0,200).map(p=>{const vm=hasVM(p);return `<button class="li" data-a="cvedit" data-id="${p.id}">${p.img?`<img src="${p.img}" alt="" style="width:46px;height:46px;border-radius:10px;object-fit:cover">`:`<span class="av">${ICO()}</span>`}<div class="gr"><b>${esc(p.name)}</b><small>${vm?`${p.vm.c.length} لون · ${p.vm.s.length} مقاس · ${esc(p.vm.season||'دائم')}${p.cat?' · '+esc(p.cat):''}`:'ما إلو ألوان ومقاسات لسا'}</small></div><div style="text-align:left"><b class="num">${money(curPrice(p))}</b><small style="display:block;color:var(--mut)">${fq(vm?vSum(p):(+p.stock||0))} قطعة</small></div></button>`}).join('')||empty('box','ضيف أول موديل')}</div><div style="height:70px"></div></main>`+navBar()};
A.cvf=d=>{ui.cvf=d.v;render()};
A.cvnew=()=>{ui.pd=newDraft('');ui.after=null;tab='inv';open('prod',{});toast('اكتب اسم الموديل وسعرو واحفظ، وبعدها اكبس «الألوان والمقاسات»',5000)};
/* ---- التنزيلات ---- */
P.cvsale=()=>{const n=Date.now(),act=(DB.offers||[]).filter(o=>o.bulk&&(!o.to||o.to>=n)),groups={};act.forEach(o=>{(groups[o.bulk]=groups[o.bulk]||{n:0,pct:o.pct,lbl:o.lbl,to:o.to}).n++});
 return head('التنزيلات','',true)+`<main class="main"><div class="card"><b>تنزيلات جديدة</b>
 <div class="g2 mt"><label class="f" style="margin:0">على<select id="cs_s" class="inp"><option value="all">كل المحل</option>${SEAS.map(x=>`<option value="sea:${x}">موسم ${x}</option>`).join('')}${[...new Set(DB.products.map(p=>p.cat).filter(Boolean))].map(x=>`<option value="cat:${esc(x)}">قسم ${esc(x)}</option>`).join('')}</select></label><label class="f" style="margin:0">النسبة %<input id="cs_p" inputmode="decimal" placeholder="20"></label></div>
 <label class="f">لغاية تاريخ<input id="cs_t" type="date" value="${isoD(n+14*864e5)}"></label><button class="btn pri wide" data-a="cvsaleok">تطبيق التنزيلات</button><p class="note">السعر بيرجع طبيعي لحالو بعد التاريخ. وبيطلع على الفاتورة السعر بعد التنزيل.</p></div>
 <h2 class="sec">التنزيلات الشغالة</h2>${Object.entries(groups).map(([k,g])=>`<div class="li"><div class="gr"><b>${esc(g.lbl)} · ${fmt(g.pct)}%</b><small>${g.n} موديل${g.to?' · لغاية '+isoD(g.to):''}</small></div><button class="btn sm ghost bad" data-a="cvsalex" data-v="${k}">إيقاف</button></div>`).join('')||'<p class="note">ما في تنزيلات هلّق</p>'}</main>`};
A.cvsaleok=()=>need('prod',()=>{const sc=val('cs_s'),pct=num(val('cs_p'));if(!(pct>0&&pct<95))return toast('اكتب نسبة بين 1 و94');const to=val('cs_t')?new Date(val('cs_t')+'T23:59:59').getTime():0;
 const L=DB.products.filter(p=>sc==='all'||(sc.startsWith('sea:')&&p.vm&&(p.vm.season||'دائم')===sc.slice(4))||(sc.startsWith('cat:')&&p.cat===sc.slice(4)));if(!L.length)return toast('ما في موديلات بهالاختيار');
 const id=uid(),lbl=sc==='all'?'كل المحل':sc.startsWith('sea:')?'موسم '+sc.slice(4):'قسم '+sc.slice(4);DB.offers=(DB.offers||[]).filter(o=>!L.some(p=>p.id===o.pid));
 L.forEach(p=>DB.offers.push({id:uid(),pid:p.id,price:roundM(pPrice(p)*(1-pct/100)),cur:S().cur,from:Date.now(),to,bulk:id,pct,lbl}));logA(`تنزيلات ${pct}% على ${lbl} (${L.length} موديل)`);flush();render();toast(`تطبّقت التنزيلات على ${L.length} موديل ✅`)});
A.cvsalex=d=>{DB.offers=(DB.offers||[]).filter(o=>o.bulk!==d.v);flush();render();toast('انوقفت التنزيلات')};
/* ---- التقارير ---- */
P.cvrep=()=>{const days=ui.cvrd||30,t0=Date.now()-days*864e5,bySz={},byC={},byM={};
 for(const s of DB.sales){if(s.t<t0||s.refunded)continue;for(const it of s.items||[]){if(!it.vk)continue;const [c,sz]=vkP(it.vk),q=+it.qty||0;bySz[sz]=(bySz[sz]||0)+q;byC[c]=(byC[c]||0)+q;const p=prodById(it.pid);const n=p?p.name:it.name;byM[n]=(byM[n]||0)+q}}
 const top=(o,n)=>Object.entries(o).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,n);const bar=(L)=>{const mx=Math.max(1,...L.map(x=>x[1]));return L.map(([k,v])=>`<div style="display:flex;align-items:center;gap:8px;margin:4px 0"><span style="width:90px;font-weight:700">${esc(k)}</span><span style="flex:1;height:10px;background:var(--soft);border-radius:6px;overflow:hidden"><span style="display:block;height:100%;width:${v*100/mx}%;background:var(--pri)"></span></span><b style="width:40px;text-align:left">${fq(v)}</b></div>`).join('')||'<p class="note">ما في مبيعات بهالفترة</p>'};
 const lastSold={};for(const s of DB.sales)for(const it of s.items||[])if(it.pid&&it.qty>0)lastSold[it.pid]=Math.max(lastSold[it.pid]||0,s.t);
 const slow=DB.products.filter(p=>(hasVM(p)?vSum(p):+p.stock||0)>0&&(lastSold[p.id]||p.t||0)<Date.now()-60*864e5).slice(0,30);
 const out=[];DB.products.filter(hasVM).forEach(p=>p.vm.c.forEach(c=>p.vm.s.forEach(s=>{const v=p.vm.v[VK(c,s)];if(v&&+v.q<=1&&(lastSold[p.id]||0)>0)out.push([p,c,s,+v.q])})));
 return head('تقارير الألبسة','',true)+`<main class="main"><div class="chips">${[7,30,90].map(x=>`<button class="chip ${days===x?'on':''}" data-a="cvrd" data-v="${x}">آخر ${x} يوم</button>`).join('')}</div>
 <div class="card"><b>🔥 أكتر موديل انباع</b>${bar(top(byM,8))}</div><div class="g2"><div class="card" style="margin:0"><b>📏 حسب المقاس</b>${bar(top(bySz,8))}</div><div class="card" style="margin:0"><b>🎨 حسب اللون</b>${bar(top(byC,8))}</div></div>
 <h2 class="sec">⚠️ قرّب يخلص (من يلي عم ينباع)</h2>${out.slice(0,40).map(([p,c,s,q])=>`<button class="li" data-a="cvedit" data-id="${p.id}"><div class="gr"><b>${esc(p.name)}</b><small>${esc(c)} · ${esc(s)}</small></div><span class="badge ${q>0?'low':'out'}">${q>0?'باقي '+fq(q):'خلص'}</span></button>`).join('')||'<p class="note">كل شي متوفر 👍</p>'}
 <h2 class="sec">🐢 بضاعة راكدة (ما انباعت من 60 يوم)</h2>${slow.map(p=>`<button class="li" data-a="cvedit" data-id="${p.id}"><div class="gr"><b>${esc(p.name)}</b><small>${fq(hasVM(p)?vSum(p):p.stock)} قطعة · ${money(pPrice(p))}</small></div></button>`).join('')||'<p class="note">ما في بضاعة راكدة</p>'}
 <p class="note">نصيحة: البضاعة الراكدة حطلها تنزيلات من «التنزيلات» قبل ما يخلص الموسم.</p></main>`};
A.cvrd=d=>{ui.cvrd=+d.v;render()};
/* تنبيه بالمبيعات والإعدادات */
{const f=notices;notices=function(){let h=f();try{const n=DB.products.filter(hasVM).reduce((a,p)=>a+p.vm.c.reduce((b,c)=>b+p.vm.s.filter(s=>{const v=p.vm.v[VK(c,s)];return v&&+v.q===0}).length,0),0);if(n)h+=`<div class="warn mt" data-a="tab" data-v="vars" style="cursor:pointer">${ICO()}<span style="flex:1">في ${n} لون ومقاس مخلّصين، اكبس لتشوفهم</span></div>`}catch(e){}return h}}
/* ترقية البيانات التجريبية: كل موديل فيه مقاسات قديمة بيصير إلو شبكة */
{const up=()=>{let ch=0;for(const p of DB.products){if(p.vm||!p.vars)continue;const L=String(p.vars).split(/[،,]/).map(x=>x.trim()).filter(Boolean);if(!L.length)continue;const sz=L.filter(x=>!/[؀-ۿ]{3,}/.test(x)||/^\d/.test(x)),cl=L.filter(x=>!sz.includes(x));p.vm={c:cl.length?cl:['أسود'],s:sz.length?sz:['فري سايز'],v:{},season:'دائم'};const tot=Math.max(0,Math.round(+p.stock||0)),keys=[];p.vm.c.forEach(c=>p.vm.s.forEach(s=>keys.push(VK(c,s))));keys.forEach((k,i)=>{p.vm.v[k]={q:Math.floor(tot/keys.length)+(i<tot%keys.length?1:0)}});p.stock=vSum(p);ch++}if(ch)flush()};try{if(DB.ready)up();else setTimeout(up,1500)}catch(e){}}
{const f=setView;setView=function(){let h=f();const b='<button class="btn pri wide" data-a="savestore">';if(!h.includes(b))return h;return h.replace(b,`<div class="opt" style="padding:4px 0 10px"><div class="gr"><b>نوع المحل</b><small>بيظبط المقاسات الجاهزة والأيقونات</small></div></div>${seg('cltype',CT(),[['cloth','👕 ملابس'],['shoe','👟 أحذية'],['both','🛍️ ملابس وأحذية']])}<div style="height:10px"></div>`+b)}}
A.cltype=d=>{S().clType=d.v;flush();render();toast(d.v==='shoe'?'صار المحل: أحذية 👟':d.v==='both'?'صار المحل: ملابس وأحذية 🛍️':'صار المحل: ملابس 👕')};
window.__k28={hasVM,vSum,varByCode,VK};
}
/* نهاية p28.js */
