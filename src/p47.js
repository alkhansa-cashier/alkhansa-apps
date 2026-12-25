/* ============ p47: المورد: كشف حساب (طباعة وواتساب)، دين سابق، مصدر الدفعة، وسند الدفع لمورد أو عامل ============ */
if(!POUL&&!LITE){
const sL=id=>DB.sledger.filter(l=>l.sid===id&&!l.cx&&!l.rev&&l.amt).sort((a,b)=>a.t-b.t),cu=l=>l.cur==='USD'?'USD':(l.cur||S().cur),isPay=l=>l.amt<0;
const src=l=>!isPay(l)?'':!l.drawer?'من برّا الصندوق':l.box==='sham'?'شام كاش':'كاش';
const nm=l=>l.op?'رصيد سابق':isPay(l)?'دفعة':'فاتورة'+(l.no?' '+l.no:'');
const nt=l=>{const n=(l.note||'').trim();return l.op||n===nm(l)?'':n};
const M=(v,c)=>money(roundM(v,c),c);
/* إذا كل الحركات بعملة وحدة، الكشف كلو بهالعملة. وإذا مخلوطة، كل حركة بعملتها والرصيد محسوب على سعر الصرف */
function stm(id){const L=sL(id),cs=[...new Set(L.map(cu))],one=cs.length<2,c=one?(cs[0]||S().cur):S().cur;let run=0;
 const rows=L.map(l=>{run+=one?l.amt:conv(l.amt,cu(l),c);return {l,run}});
 const sum=f=>cs.map(k=>{const v=L.filter(l=>cu(l)===k&&f(l)).reduce((a,l)=>a+Math.abs(l.amt),0);return v?M(v,k):''}).filter(Boolean).join(' + ')||M(0,c);
 return {rows,c,one,inv:sum(l=>!isPay(l)),pay:sum(isPay),rem:roundM(run,c)}}
const other=(v,c)=>{const o=c==='USD'?'SYP':'USD';return M(conv(v,c,o),o)};
const remT=s=>s.rem<0?['إلنا عندو (دافعين زيادة)',M(-s.rem,s.c)]:['الباقي إلو علينا',M(s.rem,s.c)];
{const f=P.sup;P.sup=p=>{let h=f(p);const x=DB.suppliers.find(y=>y.id===p.id);if(!x)return h;const s=stm(x.id),r=remT(s);
 h=h.replace(/<div class="tag lg"[^>]*>[^<]*<\/div>(<div class="badge">[^<]*<\/div>)?/,()=>`<div class="tag lg" style="font-size:24px;margin:6px 0">${s.rem<0?M(0,s.c):r[1]}</div><div class="note">≈ ${other(Math.max(0,s.rem),s.c)}</div>${s.rem<0?`<div class="badge">رصيد لنا عنده: ${r[1]}</div>`:''}<div class="kv mt"><span>مجموع الفواتير والديون</span><b>${s.inv}</b></div><div class="kv"><span>مجموع يلي دفعناه</span><b style="color:var(--ok)">${s.pay}</b></div>`);
 h=h.replace(/<button class="btn wa wide mt" data-a="supwa"[^>]*>[\s\S]*?<\/button>/,'');
 const b=`<div class="g2 mt"><button class="btn ghost" data-a="supprint" data-id="${x.id}">${ic('print')} طباعة كشف حساب</button><button class="btn wa" data-a="supstwa" data-id="${x.id}">${ic('wa')} إرسال الكشف</button></div><button class="btn ghost wide mt" data-a="opensheet" data-v="supop" data-id="${x.id}">${ic('plus')} تسجيل دين سابق</button></div><h2 class="sec">الحركات</h2>`;
 return h.replace(/<\/div>\s*<h2 class="sec">الحركات<\/h2>/,()=>b)}}
A.supstwa=d=>{const x=DB.suppliers.find(y=>y.id===d.id);if(!x)return;const s=stm(x.id),R=s.rows.slice(-25);if(!R.length)return toast('ما في حركات بهالحساب لسا');
 if(!x.phone)toast('ما في رقم لهالمورد، اختارو من الواتساب',4000);
 openWA(x.phone,`📋 كشف حساب: ${x.name}\n${S().store||''} · ${isoD(Date.now())}\n────────────\n${s.rows.length>25?`(آخر 25 حركة من ${s.rows.length})\n`:''}${R.map(({l})=>`${isoD(l.t)} | ${nm(l)}${nt(l)?' · '+nt(l):''} | ${M(Math.abs(l.amt),cu(l))}`).join('\n')}\n────────────\nمجموع الفواتير والديون: ${s.inv}\nمجموع المدفوع: ${s.pay}\n*${s.rem<0?'لنا عندكم':'الباقي لكم'}: ${M(Math.abs(s.rem),s.c)}*${s.one?'':`\n(محسوب على سعر صرف ${fmt(S().rate)})`}`)};
A.supprint=d=>{const x=DB.suppliers.find(y=>y.id===d.id);if(!x)return;const s=stm(x.id);if(!s.rows.length)return toast('ما في حركات بهالحساب لسا');
 const g=a4Sheet('كشف حساب مورد','بتاريخ '+isoD(Date.now()));g.kv([['المورد',x.name]].concat(x.phone?[['الهاتف',x.phone]]:[]));
 g.table([['التاريخ',160],['البيان',0],['فاتورة / دين',200],['مدفوع',200],['الباقي للمورد',220]],s.rows.map(({l,run})=>{const v=M(Math.abs(l.amt),cu(l));return [isoD(l.t),nm(l)+(nt(l)?' · '+nt(l):''),isPay(l)?'':v,isPay(l)?v:'',M(run,s.c)]}),null);
 g.kv([['مجموع الفواتير والديون',s.inv],['مجموع المدفوع',s.pay],[s.rem<0?'لنا عند المورد':'الباقي للمورد',M(Math.abs(s.rem),s.c)]].concat(s.one?[]:[['سعر الصرف',fmt(S().rate)+' (الأرصدة محسوبة عليه)']]));g.sign();
 window.__a4.a4Out(g.done(),'كشف-حساب-'+x.name)};
/* ---------- الدولار قدّام: المبلغ بعملتو يلي انكتب فيها، وجنبو المقابل ---------- */
const sm=t=>`<small style="display:block;font-weight:600;opacity:.75">≈ ${t}</small>`;
const mix=L=>{const o={};for(const [v,c] of L)o[c]=(o[c]||0)+v;return Object.keys(o).filter(c=>o[c]).map(c=>M(o[c],c)).join(' + ')||M(0,S().cur)};
window.__supTot=()=>{const L=DB.suppliers.map(x=>stm(x.id)).filter(s=>s.rem>0);if(!L.length)return '';const u=L.reduce((a,s)=>a+conv(s.rem,s.c,'USD'),0),l=L.reduce((a,s)=>a+conv(s.rem,s.c,'SYP'),0);return L.every(s=>s.c==='USD')?M(u,'USD')+sm(M(l,'SYP')):M(l,'SYP')+sm(M(u,'USD'))};
window.__supRow=(id,b)=>{const s=stm(id);return s.c===S().cur?'':'علينا '+M(s.rem,s.c)+'<br><small>≈ '+money(b)+'</small>'};
const plus=h=>{if(!(S().rate>0))return h;const u=S().cur==='USD',re=u?/(<b class="num"[^>]*>|font-weight:800;?[^"]*">|<\/span><b>|>الرصيد |المجموع<\/span><span>)(\$-?[\d,.]+)(<\/b>|<\/div>|<\/span>)/g:/(<b class="num"[^>]*>|font-weight:800;?[^"]*">|<\/span><b>|>الرصيد |المجموع<\/span><span>)(-?[\d,.]+ ل\.س)(<\/b>|<\/div>|<\/span>)/g;
 return h.replace(re,(m,a,n,z)=>{const v=num(n.replace(/[^\d.-]/g,'').replace(/\.$/,''));return v?a+n+sm(other(v,S().cur))+z:m})};
for(const k of ['fin','partners','partner'])if(P[k]){const f=P[k];P[k]=p=>plus(f(p))}
P.assets=()=>{accInit();const C=[],B=[];const rows=DB.assets.map(a=>{const c=a.cur||S().cur,x=assetBook(a),bk=conv(x.book,S().cur,c),dp=conv(x.dep,S().cur,c);C.push([+a.cost||0,c]);B.push([bk,c]);
 return `<button class="li" data-a="delasset" data-id="${a.id}"><div class="gr"><b>${esc(a.name)}</b><small>${dt(a.t)} · العمر ${fmt(a.life||0)} سنة · الاهتلاك ${M(dp,c)}</small></div><div class="lt"><b class="num">${M(bk,c)}</b><small>من ${M(+a.cost||0,c)}</small><small>≈ ${other(bk,c)}</small></div></button>`}).join('');
 return head('الأصول الثابتة','',true)+`<main class="main"><div class="g2">${kpi('الكلفة',mix(C))}${kpi('القيمة الحالية',mix(B))}</div><p class="note">متل: سيارة، برادات، مكيفات، معدات. البرنامج بيحسب الاهتلاك كل سنة لحالو.</p>
 ${rows||empty('tag','لا توجد أصول')}<div style="height:70px"></div></main><button class="fab" data-a="opensheet" data-v="aform">${ic('plus')} إضافة أصل</button>`};
SHEET_RESET.aform=()=>{ui.vcur='USD';ui.abox='?'};
{const f=A.asave;A.asave=(...a)=>ui.abox==='?'?toast('اختار من وين اندفع: الصندوق، شام كاش، أو مسجل سابقاً',4000):f(...a)}
/* ---------- دين سابق ---------- */
const opF=()=>`<div class="frow"><label class="f">المبلغ<input id="opamt" inputmode="decimal" placeholder="0"></label><div style="margin-bottom:12px">${seg('opcur',ui.opcur||S().cur,[['SYP','ل.س'],['USD','$']])}</div></div>`;
const keep=ids=>{const o={};ids.forEach(i=>{const e=$('#'+i);if(e)o[i]=e.value});render();ids.forEach(i=>{const e=$('#'+i);if(e&&o[i]!=null)e.value=o[i]})};
A.opcur=d=>{ui.opcur=d.v;keep(['opamt','opnote','opdate','sname','sphone','snote'])};
const addOp=(sid,a,c,note,t)=>{DB.sledger.push({id:uid(),sid,amt:a,cur:c,op:1,rf:1,note:note||'رصيد سابق',t:t||Date.now()});logA(`دين سابق للمورد ${(DB.suppliers.find(x=>x.id===sid)||{}).name||''}: ${money(a,c)}`)};
SHEET_RESET.supop=()=>{ui.opcur=null};{const f=SHEET_RESET.supform;SHEET_RESET.supform=()=>{if(f)f();ui.opcur=null}}
SH.supop=p=>{const x=DB.suppliers.find(y=>y.id===p.id);if(!x)return '';return `<h3>دين سابق للمورد ${esc(x.name)}</h3><p class="note">المبلغ يلي كان إلو عليك قبل ما تبلش بالبرنامج. ما بيزيد المخزون وما بينقص من الصندوق.</p>${opF()}<label class="f">تاريخ الدين<input id="opdate" type="date" value="${isoToday()}"></label><label class="f">ملاحظة (اختياري)<input id="opnote"></label><button class="btn pri wide" data-a="supopsave" data-id="${x.id}">${ic('check')} حفظ</button>`};
A.supopsave=d=>{const a=num(val('opamt'));if(!(a>0))return toast('اكتب مبلغ الدين');const v=val('opdate'),t=v&&v!==isoToday()?new Date(v+'T12:00:00').getTime():0;addOp(d.id,a,ui.opcur||S().cur,val('opnote'),t);flush();toast('انحفظ الدين السابق ✅');back()};
wrapA('supopsave','buy');
{const f=SH.supform;SH.supform=p=>{const h=f(p);return p.id?h:h.replace(/(<button class="btn pri wide" data-a="savesup")/,()=>`<div class="card" style="background:var(--lowbg);padding:12px;margin:0 0 12px"><b>إلو دين سابق عليك؟ (اختياري)</b><div class="mt">${opF()}</div></div><button class="btn pri wide" data-a="savesup"`)}}
{const f=A.savesup;A.savesup=(d,...r)=>{const a=d.id?0:num(val('opamt')),c=ui.opcur||S().cur,n=DB.suppliers.length,z=f(d,...r);if(a>0&&DB.suppliers.length>n){addOp(DB.suppliers[DB.suppliers.length-1].id,a,c);flush()}return z}}
/* ---------- دفعة المورد: من وين ---------- */
const TGL=()=>opt('من صندوق الكاشير','',sw(ui.edrawer!==false,'edrawer',''));
{const f=SH.spay;SH.spay=p=>{const h=f(p),t=TGL();if(!h.includes(t))return h;const s=stm(p.id);return h.replace(t,()=>`<div class="f">من وين الدفع؟<div class="mt">${seg('spsrc',ui.spsrc||'cash',[['cash','كاش'],['sham','شام كاش'],['out','من برّا الصندوق']])}</div></div>`).replace('</h3>',()=>`</h3><div class="kv"><span>${remT(s)[0]}</span><b>${remT(s)[1]}</b></div>`)}}
{const f=SHEET_RESET.spay;SHEET_RESET.spay=()=>{if(f)f();ui.spsrc='cash';ui.edrawer=true}}
A.spsrc=d=>{ui.spsrc=d.v;ui.edrawer=d.v!=='out';keep(['pamt','pnote'])};
/* ---------- سند دفع: لمورد أو عامل ---------- */
{const f=SH.vform;if(f)SH.vform=p=>{const h=f(p);if((ui.vt||'in')==='in')return h;return h.replace('</h3>',()=>`</h3><div class="card" style="background:var(--lowbg);padding:12px;margin:0 0 12px"><b>الدفعة لمورد أو عامل؟</b><p class="note" style="margin:4px 0 8px">اختارو من هون، مشان تنقص من حسابو ومن الصندوق سوا.</p><div class="g2"><button class="btn ghost" data-a="vpick" data-v="sup">${ic('box')} دفعة لمورد</button><button class="btn ghost" data-a="vpick" data-v="wk">${ic('users')} راتب عامل</button></div></div>`)}}
A.vpick=d=>swap('vpick',{k:d.v},true);
SH.vpick=p=>{const w=p.k==='wk',L=w?DB.workers:DB.suppliers;return `<h3>${w?'لأي عامل؟':'لأي مورد؟'}</h3>${L.map(x=>{const s=w?null:stm(x.id);return `<button class="li" data-a="vpgo" data-v="${p.k}" data-id="${x.id}" style="margin:0 0 8px"><span class="av">${esc((x.name||'?')[0])}</span><div class="gr"><b>${esc(x.name)}</b><small>${w?`الراتب ${money(x.salary,x.cur)}`:s.rem>0?'الباقي إلو '+M(s.rem,s.c):'ما إلو شي'}</small></div></button>`}).join('')||empty('users',w?'لا يوجد عمال':'لا يوجد موردين',w?'ضيفهم من الحسابات ← الموارد البشرية':'ضيفهم من الحسابات ← الموردين والمشتريات')}`};
A.vpgo=d=>{const n=d.v==='wk'?'wpay':'spay';if(SHEET_RESET[n])SHEET_RESET[n]();swap(n,d.v==='wk'?{id:d.id,k:'sal'}:{id:d.id},true)};
if(EDITION!=='dev'){
/* ---------- البيع بالدين: الدين بينكتب بالعملة يلي بتختارها، وإذا البضاعة كلها بالدولار بيختار الدولار لحالو ---------- */
const dcDef=()=>{const L=carts.sale.map(i=>i.pid&&prodById(i.pid));return L.length&&L.every(p=>p&&p.cur==='USD')?'USD':S().cur};
const dcOf=()=>(ui.pay&&ui.pay.dc)||dcDef();
{const f=SH.pay;SH.pay=p=>{const h=f(p);if(!ui.pay||ui.pay.method!=='debt')return h;const c=dcOf();return h.replace(/(<button[^>]*data-a="dosale")/,`<div class="card" style="background:var(--lowbg);padding:12px;margin:8px 0"><b>الدين بينكتب عليه:</b><div class="mt">${seg('paydc',c,[['USD','دولار $'],['SYP','سوري']])}</div>${c!==S().cur?`<p class="note" style="margin:6px 0 0">بينحسب على سعر ${fmt(S().rate)}، وبيضل ${c==='USD'?'دولار':'سوري'} لو تغيّر سعر الصرف.</p>`:''}</div>$1`)}}
A.paydc=d=>{const e=$('#paid');if(e)ui.pay.paid=num(e.value);ui.pay.dc=d.v;render()};
{const f=makeSale;makeSale=function(...a){const c=ui.pay?dcOf():S().cur,s=f(...a);if(s&&s.remaining>0&&s.cid&&c!==s.cur){const l=DB.ledger.find(y=>y.sid===s.id&&y.amt>0);if(l){l.amt=roundM(conv(s.remaining,s.cur,c,s.rate||S().rate),c);l.cur=c;l.note+=` · ${money(s.remaining,s.cur)} على سعر ${fmt(s.rate||S().rate)}`;s.dbc=c;s.dba=l.amt;flush()}}return s}}
{const f=refundSale;refundSale=function(s,...a){const was=s&&s.refunded;const r=f.call(this,s,...a);if(s&&s.dbc&&!was&&s.refunded){const l=DB.ledger.filter(y=>y.sid===s.id&&y.amt<0).pop();if(l){l.amt=-s.dba;l.cur=s.dbc;flush()}}return r}}
}
{const f=vAcc;vAcc=function(){return plus(f())}}
if(window.vBuy){const f=window.vBuy;window.vBuy=function(){return plus(f())}}
}
/* نهاية p47 */
