/* ============ p18: البحث الذكي، الكود القصير، باركود الوحدات، اختصارات اللابتوب ============ */
/* البحث بالكود: باركود المنتج أو باركود وحدة (كرتونة/دزينة) */
function unitByCode(c){c=toLatin(String(c||'')).trim();if(!c)return null;
 for(const p of DB.products){const us=String(p.units||'').split(/[،,]/).map(x=>x.trim()).filter(Boolean).map(parseOpt);const u=us.find(x=>x.b&&x.b===c&&x.f>0);if(u)return {p,u}}return null}
function codeAdd(code,cn){code=toLatin(String(code||'')).trim();if(!code)return null;const p=prodByCode(code);
 if(p){ui.varPick=(S().unitAsk??FACT)?null:'plain';const it=addCart(cn,p,1);if(it&&cn==='sale')ui.dfocus=carts.sale.indexOf(it);return p}
 const m=unitByCode(code);if(m){ui.varPick={n:m.u.n,f:m.u.f,p:m.u.p};const it=addCart(cn,m.p,1);if(it&&cn==='sale')ui.dfocus=carts.sale.indexOf(it);return m.p}
 return null}
{const f=handleScan;handleScan=function(code,cn){code=toLatin(code).trim();if(!code)return null;
 const p=prodByCode(code)||(unitByCode(code)||{}).p;if(!p)return f(code,cn);
 codeAdd(code,cn);beep();buzz();ui.last={name:p.name,price:pPrice(p)};return p}}
/* الباركود ما بيتكرر بين المنتجات والوحدات */
{const f=A.saveprod;A.saveprod=(d,el,e)=>{const x=readProd();const b=toLatin(x.barcode||'').trim();if(b){const m=unitByCode(b);if(m&&m.p.id!==x.id)return toast('هالباركود مسجّل لوحدة ('+m.u.n+') بمنتج: '+m.p.name)}
 const n=DB.products.length;f(d,el,e);const p=x.id?prodById(x.id):(DB.products.length>n?DB.products[DB.products.length-1]:null);if(!p||p.name!==x.name)return;
 /* الكود التلقائي للمواد يلي ما إلها باركود */
 if(!p.barcode&&KIND!=='rest'&&!LITE&&S().autoSku!==false){p.barcode=nextSku();flush();toast(`انحفظ، وكودو القصير: ${p.barcode}`,5000)}
 /* تنبيه: سعر البيع أقل من التكلفة */
 const pc=pCost(p),pp=pPrice(p);if(pc>0&&pp>0&&pp<pc)setTimeout(()=>toast(`⚠️ انتبه: سعر بيع "${p.name}" (${money(pp)}) أقل من تكلفتو (${money(pc)})`,7000),400)}}
function nextSku(){let m=99;const used=new Set();for(const p of DB.products){const b=String(p.barcode||'');used.add(b);if(/^\d{1,5}$/.test(b))m=Math.max(m,+b)}
 for(const p of DB.products)for(const u of String(p.units||'').split(/[،,]/).map(x=>parseOpt(x.trim())))if(u.b)used.add(u.b);
 let n=m+1;while(used.has(String(n)))n++;return String(n)}
/* تنبيه البيع بأقل من التكلفة وقت الدفع */
function belowCost(cart){return cart.filter(i=>i.cost>0&&i.price>0&&i.price<i.cost)}
{const f=A.dosale;A.dosale=(d,el,e)=>{const l=belowCost(carts.sale);if(l.length&&!ui.bcOk){{const pe=$('#paid');if(pe&&ui.pay)ui.pay.paid=num(pe.value)}return ask(`في ${l.length} مادة عم تنباع بأقل من التكلفة:\n${l.map(i=>`${i.name}: ${money(i.price)} (التكلفة ${money(i.cost)})`).join('\n')}\nمتأكد بدك تكمل؟`,'كمّل البيع',()=>setTimeout(()=>{ui.bcOk=true;try{A.dosale(d,el,e)}finally{ui.bcOk=false}},80))}return f(d,el,e)}}

/* ============ تغيير الوحدة من سطر الفاتورة ============ */
{const f=SH.qty;SH.qty=p=>{let h=f(p);const it=carts[p.cn]&&carts[p.cn][p.i];const pr=it&&it.pid&&prodById(it.pid);if(!pr||!(typeof UNITQ==='function'&&UNITQ()))return h;
 const us=[{n:(FACT?'وحدة':'قطعة'),f:1,p:0}].concat(String(pr.units||'').split(/[،,]/).map(x=>x.trim()).filter(Boolean).map(parseOpt).filter(u=>u.f>1));if(us.length<2)return h;
 const cur=it.v||(FACT?'وحدة':'قطعة');
 return h.replace('<label class="f">الكمية',`<p class="note" style="margin:0 0 6px">الوحدة</p><div class="chips" style="margin-bottom:10px">${us.map(u=>`<button class="chip ${cur===u.n?'on':''}" data-a="unitsw" data-cn="${p.cn}" data-i="${p.i}" data-v="${esc(u.n)}" data-k="${u.f}" data-p="${u.p||0}">${esc(u.n)}${u.f>1?' ('+u.f+')':''}</button>`).join('')}</div><label class="f">الكمية`)}}
A.unitsw=d=>{const cart=carts[d.cn],it=cart&&cart[+d.i];if(!it)return;const pr=prodById(it.pid);if(!pr)return;const f=+d.k||1,pp=+d.p||0;
 if(f===1){Object.assign(it,{name:pr.name,price:curPrice(pr),cost:pCost(pr)});delete it.v;delete it.f;delete it.uq}
 else Object.assign(it,{name:pr.name+' · '+d.v,price:pp>0?roundM(pp):roundM(curPrice(pr)*f),cost:roundM(pCost(pr)*f),v:d.v,f:f,uq:f});
 back();render();toast('صارت: '+(f===1?(FACT?'وحدة':'قطعة'):d.v))};

/* ============ الفاتورة بتنزل مع آخر منتج + الأسهم (اللابتوب) ============ */
if(typeof DT==='function'&&!LITE){
 {const f=render;render=function(){let st=null;try{const c0=document.querySelector('.dpos>div:last-child');if(c0)st=c0.scrollTop}catch(e){}f();try{const c1=document.querySelector('.dpos>div:last-child');if(c1&&st!=null)c1.scrollTop=st;if(!DT()||tab!=='pos'||stack.length)return;const ls=[...document.querySelectorAll('.dpos .li')].filter(x=>x.querySelector('.qty'));if(!ls.length)return;
  if(ui.dsel!=null&&ls[ui.dsel])ls[ui.dsel].classList.add('dsel');
  const fi=ui.dfocus!=null?ui.dfocus:(ui.dsel!=null?ui.dsel:null);ui.dfocus=null;
  if(fi!=null&&ls[fi]){const el=ls[fi];el.classList.add('dflash');el.scrollIntoView({block:'nearest'});setTimeout(()=>{try{el.scrollIntoView({block:'nearest'})}catch(e){}},120)}}catch(e){}}}
 {const f=A.cq;if(f)A.cq=(d,el,e)=>{ui.dfocus=+d.i;return f(d,el,e)}}
 document.addEventListener('keydown',e=>{if(!DT()||!DB.ready)return;const t=topE();
  if(e.key==='F3'){e.preventDefault();if(t&&t.name==='pcheck')return;ui.pcq='';open('pcheck',{},true);return}
  if((t&&t.sheet)||stack.length||tab!=='pos')return;
  const g=e.target,inQ=g&&g.id==='dq',cart=carts.sale;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){const up=e.key==='ArrowUp';
   if(inQ&&(g.value.trim()||ui.dcat)){e.preventDefault();const n=dList().length;if(!n)return;ui.dri=Math.max(0,Math.min(n-1,(ui.dri||0)+(up?-1:1)));const r=$('#dres');if(r){r.innerHTML=dRes();const b=r.querySelector('.sel');if(b)b.scrollIntoView({block:'nearest'})}return}
   if(g&&/^(INPUT|TEXTAREA|SELECT)$/.test(g.tagName)&&!inQ)return;
   if(!cart.length)return;e.preventDefault();ui.dsel=ui.dsel==null?cart.length-1:Math.max(0,Math.min(cart.length-1,ui.dsel+(up?-1:1)));render();setTimeout(()=>{const q=$('#dq');if(q)q.focus({preventScroll:true})},20);return}
  if(e.key==='F1'){e.preventDefault();if(!cart.length){const q=$('#dq');if(q)q.focus({preventScroll:true});return}
   if(A.holdsale)ask('بدك تعلّق الفاتورة الحالية وتفتح فاتورة جديدة؟','فاتورة جديدة',()=>{A.holdsale({});ui.dsel=null;setTimeout(()=>{const q=$('#dq');if(q)q.focus({preventScroll:true})},60)});return}
  if(e.key==='F5'){e.preventDefault();quickCash();return}
 },true);
 /* F5: دفع كاش كامل وطباعة فوراً */
 window.quickCash=function quickCash(){const cart=carts.sale;if(!cart.length)return toast('الفاتورة فاضية');if(!licCan())return toast(licText(),6000);
  const go=()=>{ui.pay={paid:0,method:'cash',dp:0,da:0};const t=payTotal();ui.pay.paid=t;
   let meta=null;if(S().kind==='rest'){meta=Object.assign({type:'take'},ui.ord||{});if(!meta.no)meta.no=nextOrderNo()}
   const s=makeSale(t,'cash',ui.saleCust,meta);ui.saleCust='';ui.ord=null;ui.dsel=null;ui.sel='';
   if(DESK()||ble.c.ch)printSale(s,true);beep();render();toast(`تمت الفاتورة ${s.no}: ${money(s.total)} كاش`,4000);setTimeout(()=>{const q=$('#dq');if(q)q.focus({preventScroll:true})},60)};
  const l=belowCost(cart);if(l.length)return ask(`في ${l.length} مادة عم تنباع بأقل من التكلفة. متأكد؟`,'كمّل',go);go()};
}
var quickCash=window.quickCash||function(){};

/* ============ استعلام السعر (F3) ============ */
SH.pcheck=()=>`<h3>🔎 استعلام سعر</h3><input class="inp" id="pcq" data-i="pcq" placeholder="امسح الباركود أو اكتب الاسم أو الكود" autocomplete="off" data-focus value="${esc(ui.pcq||'')}"><div id="pcres" class="mt">${pcRes()}</div>`;
function pcRes(){const q=norm(ui.pcq||'');if(!q)return '<p class="note">بيطلعلك السعر والكمية بدون ما تفتح فاتورة.</p>';
 const ex=prodByCode(toLatin(ui.pcq).trim())||(unitByCode(ui.pcq)||{}).p;const l=ex?[ex]:pSort(DB.products.filter(p=>pMatch(p,q)),q).slice(0,6);
 if(!l.length)return '<p class="note">ما في مادة بهالاسم أو الكود</p>';
 return l.map(p=>{const us=String(p.units||'').split(/[،,]/).map(x=>x.trim()).filter(Boolean).map(parseOpt).filter(u=>u.f>1);
  return `<div class="card" style="margin:0 0 8px;padding:12px"><b style="font-size:17px">${esc(p.name)}</b>${p.barcode?`<small class="num" style="display:block;color:var(--mut)">${esc(p.barcode)}</small>`:''}
  <div class="kv mt"><span>السعر</span><b style="font-size:20px">${money(curPrice(p))}${usdS(curPrice(p))}</b></div>${us.map(u=>`<div class="kv"><span>${esc(u.n)} (${u.f})</span><b>${money(u.p>0?roundM(u.p):roundM(curPrice(p)*u.f))}</b></div>`).join('')}
  ${p.track?`<div class="kv"><span>المتوفر</span><b>${fmt(p.stock)}</b></div>`:''}<button class="btn ghost wide mt" data-a="pcadd" data-id="${p.id}">${ic('plus')} أضف للفاتورة</button></div>`}).join('')}
IN.pcq=v=>{ui.pcq=v;const r=$('#pcres');if(r)r.innerHTML=pcRes()};
A.pcadd=d=>{const p=prodById(d.id);if(!p)return;back();ui.varPick=(S().unitAsk??FACT)?null:'plain';const it=addCart('sale',p,1);if(it)ui.dfocus=carts.sale.indexOf(it);beep();render()};
document.addEventListener('keydown',e=>{if(e.key!=='Enter'||!e.target||e.target.id!=='pcq')return;e.preventDefault();e.stopImmediatePropagation();const b=$('#pcres [data-a=pcadd]');const l=document.querySelectorAll('#pcres [data-a=pcadd]');if(l.length===1)A.pcadd({id:l[0].dataset.id})},true);

/* زر استعلام السعر على الموبايل كمان (بشاشة المخزون) */
{const f=vInv;if(typeof f==='function'&&!LITE)vInv=function(){const h=f();return h.replace('<main class="main">','<main class="main"><div class="g2" style="margin-bottom:10px"><button class="btn ghost" data-a="opensheet" data-v="pcheck">🔎 استعلام سعر</button><button class="btn ghost" data-a="plopen">📄 قائمة الأسعار</button></div>')}}

/* ============ الإعدادات: الوحدة عند المسح + الكود التلقائي ============ */
{const f=setView;setView=function(){let h=f();if(LITE||KIND==='rest')return h;const s=S();
 const c=card('البحث والباركود','',`${opt('الكود القصير التلقائي','المنتج يلي ما إلو باركود بياخد رقم قصير (100، 101…) بتكتبو وقت البيع وبتكبس Enter',sw(s.autoSku!==false,'tgt','autoSku'))}${typeof UNITQ==='function'&&UNITQ()?opt('اسأل عن الوحدة عند المسح','إذا مطفي: مسح باركود القطعة بيضيف قطعة فوراً، وباركود الكرتونة بيضيف كرتونة',sw(!!(s.unitAsk??FACT),'tg','unitAsk')):''}
 <button class="btn ghost wide mt" data-a="skuall">${ic('tag')} أعطِ كود قصير لكل المنتجات يلي ما إلها باركود</button>`);
 const mk='<div class="card"><h3>الدعم الفني</h3>';return h.includes(mk)?h.replace(mk,c+mk):h+c}}
A.tgt=d=>{S()[d.k]=S()[d.k]===false?true:false;save();render()};
A.skuall=()=>{const l=DB.products.filter(p=>!p.barcode);if(!l.length)return toast('كل المنتجات إلها كود');ask(`إعطاء كود قصير لـ ${l.length} منتج؟`,'إعطاء الأكواد',()=>{for(const p of l)p.barcode=nextSku();flush();logA(`أكواد قصيرة لـ ${l.length} منتج`);toast('تم ✅ بتلاقي الكود جنب كل منتج');render()})};
/* نهاية p18.js */
/* ============ ورقة معايرة الطباعة (اللابتوب) ============ */
A.calprint=async()=>{if(!(window.khDesktop&&window.khDesktop.print))return toast('هالخيار للابتوب');const W=S().paper===58?58:80,dpm=8,cv=document.createElement('canvas');cv.width=W*dpm;cv.height=330;const x=cv.getContext('2d');
 x.fillStyle='#fff';x.fillRect(0,0,cv.width,cv.height);x.fillStyle='#000';x.strokeStyle='#000';x.textAlign='center';
 x.font='bold 26px sans-serif';x.fillText('ورقة المعايرة',cv.width/2,34);x.font='18px sans-serif';x.fillText('الأرقام بالمليمتر من اليسار',cv.width/2,62);
 for(let mm=0;mm<=W;mm++){const px=mm*dpm,L=mm%10===0?60:mm%5===0?40:20;x.lineWidth=mm%10===0?3:1;x.beginPath();x.moveTo(px+.5,80);x.lineTo(px+.5,80+L);x.stroke();if(mm%10===0&&mm>0&&mm<W){x.font='bold 20px sans-serif';x.fillText(String(mm),px,165)}}
 x.lineWidth=3;x.strokeRect(1.5,190,cv.width-3,60);x.font='bold 18px sans-serif';x.fillText('◀ أول رقم ظاهر عاليسار = الإزاحة',cv.width/2,214);x.fillText('آخر رقم ظاهر عاليمين − الإزاحة = العرض ▶',cv.width/2,240);
 x.font='16px sans-serif';x.fillText('مثال: إذا ظهر من 4 لـ 76 ← الإزاحة 4، والعرض 72',cv.width/2,280);x.fillText('اختار الأرقام من الإعدادات ← الطابعة',cv.width/2,306);
 try{toast('عم نطبع ورقة المعايرة…');const r=await window.khDesktop.print({img:cv.toDataURL('image/png'),printer:S().wprinter||'',widthMm:W,printMm:W,offMm:0,ratio:cv.height/cv.width});if(r&&r.ok===false)throw new Error(r.err||'');toast('طلعت؟ شوف أول وآخر رقم ظاهر، واختار العرض والإزاحة تحت',8000)}catch(e){toast('تعذّرت الطباعة'+errT(e),8000)}};
/* نهاية ورقة المعايرة */
/* ============ الدفع المختلط: كاش وشام كاش، بالليرة والدولار بنفس الفاتورة ============ */
const SPL=[['cs','كاش','SYP'],['cu','كاش','USD'],['ss','شام كاش','SYP'],['su','شام كاش','USD']];
const splCur=c=>{const k=window.__k34;if(c==='USD')return '$';if(c==='O')return k&&k.OCODE()==='TRY'?'ل.ت':'ل.س';return k&&k.LCODE()==='TRY'?'ل.ت':'ل.س'};const splOn=([k,,c])=>c!=='O'||!!(window.__k34&&window.__k34.rateO()>0);const splName=c=>c==='USD'?'دولار':c==='O'?(window.__k34&&window.__k34.OCODE()==='TRY'?'تركي':'سوري'):(window.__k34&&window.__k34.LCODE()==='TRY'?'تركي':'ليرة');const splMoney=(v,c)=>c==='O'&&window.__k34?window.__k34.fmtX(v,window.__k34.OCODE()):money(v,c);
function splitCalc(){const sp=ui.pay.split||(ui.pay.split={cs:'',cu:'',ss:'',su:''}),cur=S().cur,r=S().rate;let paid=0,sham=0;
 for(const [k,,c] of SPL){const v=conv(num(sp[k]),c,cur,r);paid+=v;if(k[0]==='s')sham+=v}return {paid:roundM(paid),sham:roundM(sham)}}
function splitBox(){const sp=ui.pay.split||(ui.pay.split={cs:'',cu:'',ss:'',su:''}),t=payTotal(),r=S().rate;
 const need=c=>c===S().cur?money(t):money(c==='USD'?Math.round(conv(t,S().cur,'USD',r)*100)/100:Math.round(conv(t,S().cur,'SYP',r)),c);
 return `<p class="note" style="margin:0 0 6px">اكتب شو دفع الزبون بكل طريقة. المطلوب: <b>${need('SYP')}</b> أو <b>${need('USD')}</b></p>
 <div class="g2">${SPL.filter(splOn).map(([k,t,c],i)=>`<label class="f" style="margin:0 0 8px">${t} <b>${splCur(c)}</b><input id="sp_${k}" data-i="psplit" data-k="${k}" inputmode="decimal" value="${esc(sp[k])}" placeholder="0"${i===0?' data-focus':''}></label>`).join('')}</div>
 <input type="hidden" id="paid" value="${splitCalc().paid}"><input type="hidden" id="psham" value="${splitCalc().sham}">`}
IN.psplit=(v,el)=>{const sp=ui.pay.split||(ui.pay.split={});sp[el.dataset.k]=v;const c=splitCalc();ui.pay.paid=c.paid;ui.pay.ps=c.sham;const p=$('#paid'),s=$('#psham');if(p)p.value=c.paid;if(s)s.value=c.sham;const r=$('#rem');if(r)r.textContent=remText()};
{const f=makeSale;makeSale=function(...a){const m=ui.pay&&ui.pay.method,sp=ui.pay&&ui.pay.split,s=f(...a);
 if(s&&m==='mix'&&sp){const o={};let any=0;for(const [k] of SPL){const v=num(sp[k]);if(v>0){o[k]=v;any=1}}
  if(any){s.split=o;s.ps=roundM(Math.min(s.paid,splitCalc().sham));if(o.su>0&&s.cur!=='USD'){s.shc='USD';s.shu=o.su}else{delete s.shc;delete s.shu}
   logA(`فاتورة ${s.no}: دفع مختلط ${SPL.filter(([k])=>o[k]).map(([k,t,c])=>t+' '+splMoney(o[k],c).replace(/<[^>]+>/g,'')).join(' + ')}`);flush()}}
 return s}}
const splitText=s=>s&&s.split?SPL.filter(([k])=>s.split[k]>0).map(([k,t,c])=>`${t} ${splName(c)}: ${splMoney(s.split[k],c).replace(/<[^>]+>/g,'')}`).join('\n'):'';
{const f=P.sale;P.sale=p=>{let h=f(p);const s=DB.sales.find(x=>x.id===p.id);if(!s||!s.split)return h;
 return h.replace('<div class="kv"><span>المدفوع</span>',SPL.filter(([k])=>s.split[k]>0).map(([k,t,c])=>`<div class="kv"><span>${t} ${splName(c)}</span><b class="num">${splMoney(s.split[k],c)}</b></div>`).join('')+'<div class="kv"><span>المدفوع</span>')}}
{const f=receiptText;receiptText=function(s){let t=f(s);const x=splitText(s);if(x){t=t.replace(/شام كاش: [^\n]*\n/,'');t+='\n'+x+'\n'}return t}}
/* الصندوق: كم دولار كاش لازم يكون بالجارور */
const cashUsdSum=(st,en)=>DB.sales.reduce((a,s)=>a+(!s.refunded&&s.split&&s.t>st&&s.t<=en?(+s.split.cu||0):0),0);
{const f=tabClose;tabClose=function(){let h=f();const c=drawerCalc(),u=cashUsdSum(c.since,Date.now()+1);if(!(u>0))return h;
 const cur=S().cur,uc=roundM(conv(u,'USD',cur,S().rate));
 const box=`<div class="card mt" style="margin-bottom:0;padding:10px 12px;background:var(--lowbg)"><b>💵 كاش بالدولار</b><div class="kv"><span>دولار كاش المفروض بالجارور</span><b class="num">${usd(u)}</b></div><small class="sub">يعني من المبلغ المتوقع، ${money(uc)} موجودين كدولار، والباقي ليرة.</small></div>`;
 return h.replace('<label class="f mt">المبلغ الموجود فعلياً',box+'<label class="f mt">المبلغ الموجود فعلياً')}}
{const f=monText;monText=function(since){const t=f(since),u=cashUsdSum(since,Date.now()+1);return u>0?t+`\n💵 كاش وصل بالدولار: ${usd(u)}`:t}}
{const f=reportText;reportText=function(k,hp){let t=f(k,hp);const [st,en]=prange(k),u=cashUsdSum(st-1,en);if(!(u>0))return t;return t+`\n💵 منها كاش بالدولار: ${usd(u)}`}}
/* نهاية الدفع المختلط */
/* ============ النسخ: عند الخنساء (كبسة) + على درايف الزبون نفسو ============ */
if(!LITE){
 {const f=setView;setView=function(){let h=f();
  h=h.replace("<h3>النسخ السحابي (Google Drive)</h3>","<h3>النسخ الاحتياطي</h3>");
  h=h.replace("نسخة من بياناتك بتنحفظ كل يوم على السحابة، إذا ضاع الجهاز أو انكسر بترجّعها","إذا ضاع الجهاز أو انكسر، بترجع بياناتك كاملة");
  h=h.replace(opt('نسخة يومية تلقائية','',sw(S().cloud!==false,'cloudtg','')),opt('نسخة تلقائية عند الخنساء','كل يوم لحالها، ونحنا منرجّعلك ياها وقت ما تحتاج',sw(S().cloud!==false,'cloudtg','')));
  const my=`<div style="border-top:1px solid var(--line);margin-top:10px;padding-top:10px"><b>☁️ نسخة على Google Drive تبعك</b><p class="note" style="margin:4px 0 8px">${isNative()?'بتنفتح قائمة، اختار منها <b>Drive</b> وحساب جوجل تبعك.':'بيطلعلك تختار وين تحفظ: اختار مجلد <b>Google Drive</b> إذا مثبّت عاللابتوب، أو احفظها وارفعها على drive.google.com'}</p>
   <button class="btn ghost wide" data-a="mydrive">☁️ رفع نسخة على Google Drive تبعي</button>${S().myDriveAt?`<p class="note" style="margin-top:6px">آخر مرة: ${dt(S().myDriveAt)}</p>`:''}</div>`;
  return h.replace('<p class="note">احتفظ بالرقمين، بتحتاجهن لترجّع النسخة على جهاز جديد</p>','<p class="note">احتفظ بالرقمين، بتحتاجهن لترجّع النسخة على جهاز جديد</p>'+my)}}
 A.mydrive=async()=>{toast(isNative()?'اختار Drive من القائمة ✅':'اختار وين بدك تحفظ الملف',5000);
  const ok=await shareFile(bkName(Date.now()),'application/json',JSON.stringify(Object.assign({kh:'backup',v:VERSION},DB)));if(ok!==false){S().myDriveAt=Date.now();S().lastShare=Date.now();logA('نسخة على درايف الزبون');save();render()}};
}
/* نهاية النسخ */
/* ============ مشاركة قائمة الأسعار (PDF خفيف ومرتب) ============ */
A.plopen=()=>{ui.pl=ui.pl||{cat:'',usd:false,hide:true};open('plist',{},true)};
SH.plist=()=>{const o=ui.pl,cats=[['','كل الأقسام']].concat(DB.cats.map(c=>[c,c]));const n=plItems().length;
 return `<h3>📄 قائمة الأسعار</h3><p class="note">ملف PDF مرتب وخفيف، بتبعتو للزبائن عالواتساب.</p>
 <p class="note" style="margin:6px 0">القسم</p><div class="chips" style="flex-wrap:wrap">${cats.map(([v,t])=>`<button class="chip ${o.cat===v?'on':''}" data-a="plcat" data-v="${esc(v)}">${esc(t)}</button>`).join('')}</div>
 ${opt('السعر بالدولار كمان','',sw(o.usd,'pltg','usd'))}${opt('إخفاء المواد الخلصانة','',sw(o.hide,'pltg','hide'))}
 <button class="btn pri wide mt" data-a="plgo" ${n?'':'disabled'}>📤 جهّز وشارك (${n} مادة)</button>`};
A.plcat=d=>{ui.pl.cat=d.v;render()};A.pltg=d=>{ui.pl[d.k]=!ui.pl[d.k];render()};
function plItems(){const o=ui.pl||{};return DB.products.filter(p=>(!o.cat||p.cat===o.cat)&&!(o.hide&&p.track&&p.stock<=0)).sort((a,b)=>String(a.cat||'').localeCompare(String(b.cat||''),'ar')||String(a.name).localeCompare(String(b.name),'ar'))}
async function plPDF(){const o=ui.pl,l=plItems(),W=1240,H=1754,M=70,pages=[],FN='Tahoma, "Segoe UI", Arial, sans-serif',cur=S().cur,r=S().rate;let cv,x,y;
 const T=(s,px,py,sz,al,col,bold)=>{x.font=`${bold?'bold ':''}${sz}px ${FN}`;x.fillStyle=col||'#121A2B';x.textAlign=al||'right';x.fillText(String(s),px,py)};
 const fit=(s,w,sz)=>{x.font=`${sz}px ${FN}`;s=String(s);if(x.measureText(s).width<=w)return s;while(s.length>3&&x.measureText(s+'…').width>w)s=s.slice(0,-1);return s+'…'};
 const page=()=>{cv=document.createElement('canvas');cv.width=W;cv.height=H;x=cv.getContext('2d');x.direction='rtl';x.fillStyle='#fff';x.fillRect(0,0,W,H);pages.push(cv);
  x.fillStyle='#14233F';x.fillRect(0,0,W,150);T(S().store||APPNAME,W-M,70,44,'right','#fff',1);T('قائمة الأسعار',W-M,122,28,'right','#F2A71B',1);
  T(isoD(Date.now()),M,70,24,'left','#C9D2E3');if(o.cat)T(o.cat,M,122,26,'left','#fff',1);
  x.fillStyle='#EEF1F6';x.fillRect(0,H-70,W,70);x.fillStyle='#5E6A80';x.textAlign='center';x.font=`22px ${FN}`;x.fillText(`${S().phone?'📞 '+S().phone+'   ·   ':''}صفحة ${pages.length}`,W/2,H-28);y=190};
 const need=h=>{if(y+h>H-90)page()};page();
 const cols=o.usd?[.5,.25,.25]:[.68,.32];let lastCat=null;
 const hdr=()=>{x.fillStyle='#14233F';x.fillRect(M,y,W-2*M,50);let cx=W-M-16;['المادة','السعر'].concat(o.usd?['بالدولار']:[]).forEach((t,i)=>{const w=cols[i]*(W-2*M);T(t,i===2?cx-w+32:cx,y+34,24,i===2?'left':'right','#fff',1);cx-=w});y+=56};
 let zebra=0;
 for(const p of l){const c=p.cat||'بدون قسم';
  if(c!==lastCat){need(130);if(!o.cat){y+=lastCat===null?0:16;T(c,W-M,y+34,30,'right','#14233F',1);x.fillStyle='#F2A71B';x.fillRect(W-M-110,y+46,110,5);y+=62}hdr();lastCat=c;zebra=0}
  const us=String(p.units||'').split(/[،,]/).map(s=>s.trim()).filter(Boolean).map(parseOpt).filter(u=>u.f>1),pr=curPrice(p);
  const rh=44+us.length*34;need(rh);if(zebra++%2){x.fillStyle='#F6F8FB';x.fillRect(M,y,W-2*M,rh)}
  let cx=W-M-16;const w0=cols[0]*(W-2*M);T(fit(p.name,w0-30,28),cx,y+32,28,'right','#121A2B',1);
  const w1=cols[1]*(W-2*M);T(money(pr),cx-w0,y+32,28,'right','#121A2B',1);
  if(o.usd){const w2=cols[2]*(W-2*M);T('$'+fmt(Math.round(conv(pr,cur,'USD',r)*100)/100),cx-w0-w1-w2+32,y+32,26,'left','#2E7D4F',1)}
  us.forEach((u,i)=>{const up=u.p>0?roundM(u.p):roundM(pr*u.f),yy=y+44+i*34+22;T(`${u.n} (${u.f})`,cx-30,yy,22,'right','#5E6A80');T(money(up),cx-w0,yy,23,'right','#5E6A80',1);if(o.usd)T('$'+fmt(Math.round(conv(up,cur,'USD',r)*100)/100),cx-w0-w1-cols[2]*(W-2*M)+32,yy,22,'left','#2E7D4F')});
  y+=rh;x.fillStyle='#E3E8F0';x.fillRect(M,y,W-2*M,1)}
 const imgs=pages.map(c=>{const b=atob(c.toDataURL('image/jpeg',.68).split(',')[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return {b:u,w:W,h:H}});return pdfBytes(imgs)}
A.plgo=async()=>{toast('عم نجهّز القائمة…',8000);try{const u=await plPDF();window.__lastPl=u;const nm=`أسعار-${(S().store||'المحل').replace(/[\\/:*?"<>|\s]+/g,'-')}${ui.pl.cat?'-'+ui.pl.cat.replace(/[\\/:*?"<>|\s]+/g,'-'):''}.pdf`;
 await shareFile(nm,'application/pdf',u8b64(u),true);logA('مشاركة قائمة الأسعار'+(ui.pl.cat?': '+ui.pl.cat:''));toast(`جاهزة ✅ (${Math.max(1,Math.round(u.length/1024))} KB)`)}catch(e){toast('ما زبطت: '+(e&&e.message||e),5000)}};
/* نهاية قائمة الأسعار */
/* الموبايل: بخانة البحث بشاشة الأصناف، الكود القصير + Enter بيضيف فوراً */
document.addEventListener('keydown',e=>{const g=e.target;if(e.key!=='Enter'||!g||!g.dataset||g.dataset.i!=='pkq')return;const v=g.value.trim();if(!v)return;const cn=g.dataset.cn||'sale';
 const p=codeAdd(v,cn);if(!p){const l=pkFiltered();if(l.length===1){e.preventDefault();ui.varPick=(S().unitAsk??FACT)?null:'plain';addCart(cn,l[0],1);beep();ui.pk.q='';render()}return}e.preventDefault();beep();ui.pk.q='';toast(`${p.name} ✅`,1500);render()},true);
