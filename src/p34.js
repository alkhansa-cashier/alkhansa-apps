/* ============ p34: ثلاث عملات بالفاتورة والدفع (دولار، ليرة سورية، ليرة تركية) ============ */
if(KIND==='shop'&&!LITE){
/* L = العملة المحلية المختارة بالإعدادات (مخزّنة داخلياً كـ SYP)، O = الليرة التانية */
const LCODE=()=>S().lc||'SYP',OCODE=()=>LCODE()==='TRY'?'SYP':'TRY';
const CNAME={SYP:'ليرة سورية',TRY:'ليرة تركية',USD:'دولار'};
function rateO(){if(OCODE()==='TRY')return 0;/* الليرة التركية ملغاة */const r=DB.remote||{};if(S().rateOman&&+S().rateO>0)return +S().rateO;const v=OCODE()==='TRY'?+r.rateTry:+r.rate;if(v>0)return v;return +S().rateO||0}
/* تحويل من عملة البيع الأساسية (S().cur) لأي عملة حقيقية والعكس */
function toX(v,c,up){const R=up?Math.ceil:Math.round;const usd=conv(v,S().cur,'USD');if(c==='USD')return R(usd*100-1e-9)/100;if(c===LCODE())return R(conv(usd,'USD','SYP')-1e-9);const r=rateO();return r?R(usd*r-1e-9):0}
function fromX(v,c){if(c==='USD')return conv(v,'USD',S().cur);if(c===LCODE())return conv(v,'SYP',S().cur);const r=rateO();return r?conv(v/r,'USD',S().cur):0}
function fmtX(v,c){if(c==='USD')return '$'+fmt(v);if(c===LCODE())return fmt(v)+' ل.س';return `<span class="nolc">${fmt(v)} ${c==='TRY'?'ل.ت':'ل.س'}</span>`}
const dispCur=()=>S().dcx==='O'&&rateO()?OCODE():S().cur==='USD'?'USD':LCODE();
window.__k34={LCODE,OCODE,rateO,toX,fromX,fmtX,dispCur,CNAME};
/* ---------- الدفع: كاش بالعملات التلاتة، شام كاش ليرة سورية ودولار ---------- */
if(typeof SPL!=='undefined'){
 if(!SPL.some(x=>x[0]==='co'))SPL.splice(1,0,['co','كاش','O']);
 const ckey=c=>c==='O'?OCODE():c==='SYP'?LCODE():c;
 splitCalc=function(){const sp=ui.pay.split||(ui.pay.split={cs:'',co:'',cu:'',ss:'',su:''});let paid=0,sham=0;for(const [k,,c] of SPL){const n=num(sp[k]);if(!n)continue;const v=c==='O'?fromX(n,OCODE()):conv(n,c,S().cur);paid+=v;if(k[0]==='s')sham+=v}return {paid:roundM(paid),sham:roundM(sham)}};
 /* شاشة الدفع: خانات كاش (محلي، تانية، دولار) وشام كاش (سوري، دولار) */
 {const f=SH.pay;SH.pay=p=>{let h=f(p);const m=ui.pay&&ui.pay.method;if(m!=='cash'&&m!=='sham')return h;if(!rateO()&&m==='cash')return h;
  const sp=ui.pay.split||{},t=payTotal(),L=LCODE(),O=OCODE();
  const fields=m==='cash'?[['cs',L],['co',O],['cu','USD']]:[['ss','SYP'],['su','USD']];
  const need=fields.map(([,c])=>`<b>${fmtX(toX(t,c,1),c)}</b>`).join(' أو ');
  const box=`<p class="note" style="margin:0 0 6px">المطلوب: ${need}<br>إذا دفع بأكتر من عملة اكتب كل وحدة بخانتها</p><div class="g3">${fields.map(([k,c])=>`<label class="f" style="margin:0 0 8px">${m==='cash'?'كاش':'شام كاش'} <b>${c==='USD'?'دولار $':CNAME[c]}</b><input id="sp_${k}" data-i="psplit" data-k="${k}" inputmode="decimal" value="${esc(sp[k]||'')}" placeholder="0"></label>`).join('')}</div>`;
  return h.replace(/<p class="note" style="margin:0 0 6px">المطلوب:[\s\S]*?<\/div><input type="hidden" id="paid"/,box+'<input type="hidden" id="paid"')}}
 /* لما تكون الفاتورة معروضة بالعملة التانية، المبلغ الأساسي بيتعبّى بخانتها */
 {const f=A.paym;A.paym=(d,el,e)=>{const r=f(d,el,e);if(d.v==='cash'&&ui.pay&&ui.pay.split&&S().dcx==='O'&&rateO()){const sp=ui.pay.split;sp.cs='';sp.cu='';sp.co=String(toX(payTotal(),OCODE(),1));const c=splitCalc();ui.pay.paid=c.paid;render()}return r}}
 {const f=A.checkout;A.checkout=(...a)=>{const r=f(...a);if(ui.pay&&S().dcx==='O'&&rateO()){setTimeout(()=>{if(ui.pay&&ui.pay.method==='cash'){if(!ui.pay.split)ui.pay.split={};const sp=ui.pay.split;sp.cs='';sp.cu='';sp.co=String(toX(payTotal(),OCODE(),1));ui.pay.splitM='cash';const c=splitCalc();ui.pay.paid=c.paid;render()}},30)}return r}}
 /* النص بالفاتورة المحفوظة */
 {const f=P.sale;P.sale=p=>{let h=f(p);const s=DB.sales.find(x=>x.id===p.id);if(!s||!s.ocash)return h;return h.replace(/<\/main>/,`<div class="card" style="padding:8px 12px"><div class="kv"><span>كاش ${CNAME[s.oc||OCODE()]}</span><b>${fmtX(s.ocash,s.oc||OCODE())}</b></div></div></main>`)}}
 {const f=makeSale;makeSale=function(...a){const sp=ui.pay&&ui.pay.split,s=f(...a);if(s&&sp&&num(sp.co)>0){if(s.split)delete s.split.co;s.ocash=num(sp.co);s.oc=OCODE();s.orate=rateO();flush()}return s}}
}
/* ---------- إعداد سعر الليرة التانية ---------- */
{const f=setView;setView=function(){let h=f();if(typeof ownerLocked==='function'&&ownerLocked()||OCODE()==='TRY')return h;const O=OCODE(),r=DB.remote||{},auto=O==='TRY'?+r.rateTry:+r.rate;
 const c=card(`💱 ${CNAME[O]} بالفاتورة والدفع`,`بتقدر تعرض الفاتورة وتقبض بالـ${CNAME[O]} كمان، حتى لو عملتك المحلية ${CNAME[LCODE()]}`,`${auto>0?`<div class="kv"><span>السعر التلقائي اليوم</span><b>1$ = ${fmt(auto)}</b></div>`:''}${opt('سعر يدوي','بدل السعر التلقائي',sw(!!S().rateOman||!(auto>0),'rateoman',''))}
  ${S().rateOman||!(auto>0)?`<label class="f">1 دولار = كم ${CNAME[O]}؟<input data-i="rateo" inputmode="decimal" value="${S().rateO||''}" placeholder="مثلاً ${O==='TRY'?'42':'13000'}"></label>`:''}`);
 const mk='<div class="card"><h3>الدعم الفني</h3>';return h.includes(mk)?h.replace(mk,c+mk):h+c}}
A.rateoman=()=>guardPin(()=>{S().rateOman=!S().rateOman;flush();render()});IN.rateo=v=>{S().rateO=num(v);flush()};
}
/* نهاية p34.js */
