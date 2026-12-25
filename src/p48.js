/* ============ p48: موبايل البيع + لابتوب الأساس: نقل الفواتير والديون مع إنقاص المخزون، وتحديث بضاعة الموبايل من اللابتوب ============ */
if(!LITE){
const pack=()=>({kh:'xfer',v:VERSION,main:DESK()?1:0,dev:DB.lic.dev,from:S().store,t:Date.now(),products:DB.products,cats:DB.cats,customers:DB.customers,ledger:DB.ledger,sales:DESK()?[]:DB.sales,sids:DB.sales.map(s=>s.id),set:{cur:S().cur,rate:S().rate}});
A.xferout=()=>{const d=pack(),D=!!d.main;logA(D?'إرسال البضاعة للموبايل':'إرسال فواتير الموبايل للابتوب');shareFile(`${D?'khansa-items':'khansa-sales'}-${dday(Date.now())}.khansa`,'application/json',JSON.stringify(d))};
const stockMove=(it,k,pid)=>{const p=pid&&prodById(pid);if(!p)return;const q=r3(num(it.qty)*(it.uq||1));if(p.track)p.stock=r3(num(p.stock)-k*q);p.sold=Math.max(0,r3((p.sold||0)+k*q));if(it.vk&&typeof vAdj==='function')vAdj(p.id,it.vk,-k*q)};
mergeXfer=function(d){const c={p:0,u:0,c:0,s:0,l:0,main:!!d.main},had=new Set(DB.products.map(p=>p.id)),pm={},cm={};
 for(const p of d.products||[]){const o=DB.products.find(x=>x.id===p.id||(p.barcode&&x.barcode===p.barcode));if(o){pm[p.id]=o.id;if(d.main&&!DESK()){const id=o.id;Object.assign(o,p,{id});c.u++}}else{DB.products.push(p);pm[p.id]=p.id;c.p++;if(p.cat&&!DB.cats.includes(p.cat))DB.cats.push(p.cat)}}
 if(d.main&&!DESK()&&d.set){S().cur=d.set.cur||S().cur;S().rate=+d.set.rate||S().rate}
 for(const k of d.cats||[])if(!DB.cats.includes(k))DB.cats.push(k);
 for(const x of d.customers||[]){const n=norm(x.name||''),o=DB.customers.find(y=>y.id===x.id)||DB.customers.find(y=>x.phone&&y.phone===x.phone)||DB.customers.find(y=>n&&norm(y.name||'')===n&&(!x.phone||!y.phone));if(o)cm[x.id]=o.id;else{DB.customers.push(x);cm[x.id]=x.id;c.c++}}
 /* بضاعة الموبايل صارت متل اللابتوب: منرجع ننقّص الفواتير يلي لسا ما وصلت للابتوب */
 if(d.main&&!DESK()){const got=new Set(d.sids||[]);for(const s of DB.sales)if(!got.has(s.id)&&!s.refunded)s.items.forEach(i=>stockMove(i,1,i.pid))}
 const other=d.dev&&d.dev!==DB.lic.dev,no=x=>other&&typeof x==='number'?'م'+x:x,nn={};
 const inc=(d.main&&!DESK()?[]:d.sales||[]).slice().sort((a,b)=>a.t-b.t);
 for(const s of inc){const o=DB.sales.find(y=>y.id===s.id);
  if(o){if(s.refunded&&!o.refunded){o.refunded=s.refunded;o.items.forEach(i=>stockMove(i,-1,i.pid))}if(s.retq){o.retq=o.retq||{};for(const i in s.retq)o.retq[i]=Math.max(o.retq[i]||0,s.retq[i])}continue}
  const x=JSON.parse(JSON.stringify(s));nn[x.id]=[x.no,x.no=no(x.no)];x.cid=x.cid?cm[x.cid]||x.cid:'';x.items.forEach(i=>{if(i.pid)i.pid=pm[i.pid]||i.pid});if(other)x.xdev=d.dev;
  if(!x.refunded)x.items.forEach(i=>{if(had.has(i.pid))stockMove(i,1,i.pid)});DB.sales.push(x);c.s++}
 for(const l of d.ledger||[]){const cid=cm[l.cid]||l.cid;if(DB.ledger.some(y=>y.id===l.id)||!DB.customers.some(y=>y.id===cid))continue;const e=Object.assign({},l,{cid}),z=nn[l.sid];if(z&&z[0]!==z[1])e.note=String(e.note||'').replace('رقم '+z[0],'رقم '+z[1]);DB.ledger.push(e);c.l++}
 DB.sales.sort((a,b)=>b.t-a.t);S().xferIn=Date.now();logA(d.main&&!DESK()?`تحديث البضاعة من اللابتوب: ${c.p} جديد، ${c.u} تحديث`:`استلام من جهاز آخر: ${c.s} فاتورة، ${c.l} حركة دين، ${c.c} زبون، ${c.p} منتج`);flush();return c};
CH.xfer=async(v,el)=>{const f=el.files&&el.files[0];if(!f)return;let d;try{d=JSON.parse(await readFile(f))}catch(e){return toast('الملف غير صالح')}el.value='';
 if(d&&d.settings&&!d.kh||d&&d.kh==='backup')return toast('هاد ملف نسخة احتياطية، استعيده من "استعادة من ملف"');
 if(!d||d.kh!=='xfer')return toast('هاد الملف مو ملف نقل من '+APPNAME);
 if(d.dev&&d.dev===DB.lic.dev)return toast('هاد الملف طالع من هالجهاز نفسو. افتحو عالجهاز التاني',5000);
 const up=d.main&&!DESK(),have=new Set(DB.sales.map(s=>s.id)),nw=(d.sales||[]).filter(s=>!have.has(s.id)),tot=['USD','SYP'].map(k=>{const t=nw.filter(s=>!s.refunded&&(s.cur||S().cur)===k).reduce((a,s)=>a+s.total,0);return t?money(roundM(t,k),k):''}).filter(Boolean).join(' + ');
 if(d.main&&DESK())return toast('هاد ملف بضاعة طالع من لابتوب. بينفتح عالموبايل بس',5000);
 const back_=(d.sales||[]).some(s=>s.refunded&&DB.sales.some(o=>o.id===s.id&&!o.refunded));
 if(!up&&!nw.length&&!back_&&!(d.ledger||[]).some(l=>!DB.ledger.some(y=>y.id===l.id)))return toast('كل يلي بهالملف واصل من قبل، ما في شي جديد',4000);
 ask(up?`تحديث البضاعة والأسعار والكميات من اللابتوب؟ (${(d.products||[]).length} منتج) فواتير الموبايل بتضل متل ما هي.`:`وصل ${nw.length} فاتورة جديدة${tot?' بمجموع '+tot:''}. بتنضاف الفواتير والديون، وبينقص المخزون لحالو. نكمّل؟`,up?'تحديث':'استلام',()=>{const c=mergeXfer(d);setTimeout(()=>toast(up?`تحدّثت البضاعة ✅ ${c.u+c.p} منتج`:`وصل ${c.s} فاتورة و${c.l} حركة دين ✅ ونقص المخزون`,4500),300)})};
{const f=setView;setView=function(){const D=DESK();return f().replace('بتطلع ملف فيه المنتجات والزبائن والفواتير، والجهاز التاني بيدمجها بدون تكرار',D?'بيع من الموبايل واستلم الفواتير هون: بتنضاف مع الديون، وبينقص المخزون لحالو. ولو استلمت نفس الملف مرتين ما بيتكرر شي.':'بيع من الموبايل وابعت الفواتير للابتوب. ومن اللابتوب بيجيك ملف البضاعة والأسعار والكميات.').replace(/(data-a="xferout">(?:<svg[\s\S]*?<\/svg>)?) تصدير/,`$1 ${D?'إرسال البضاعة للموبايل':'إرسال فواتيري للابتوب'}`).replace(/(<label class="btn ghost">(?:<svg[\s\S]*?<\/svg>)?) استلام<input type="file" data-c="xfer"/,`$1 ${D?'استلام فواتير الموبايل':'استلام بضاعة اللابتوب'}<input type="file" data-c="xfer"`)}}
}
/* نهاية p48 */
