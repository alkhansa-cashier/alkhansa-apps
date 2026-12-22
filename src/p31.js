/* ============ p31: ميزات إضافية اختيارية (الشيكات، سقف الدين، أعمار الديون، شرائح الأسعار، المندوبين والعمولات) — كلها مطفية افتراضياً ============ */
if(KIND==='shop'&&!LITE){
const XF=()=>S().xf||(S().xf={}),xon=k=>!!XF()[k];
const XL=[['tiers','🏷️ شرائح الأسعار','مفرق، جملة، جملة الجملة (ونص جملة إذا بدك)، وسعر خاص لزبون معيّن'],['clim','🚧 سقف الدين','حد أعلى لدين كل زبون، والنظام بينبّه إذا تجاوزو'],['aging','⏳ أعمار الديون','مين دينو صرلو 30 أو 60 أو 90 يوم'],['chq','🧾 الشيكات','شيكات واردة وصادرة، وتنبيه بموعد الاستحقاق'],['reps','🧑‍💼 المندوبين والعمولات','كل فاتورة باسم مندوب، وعمولتو بتنحسب لحالها']];
const D1=864e5;
/* ---------- بطاقة الإعدادات ---------- */
{const f=setView;setView=function(){let h=f();if(typeof ownerLocked==='function'&&ownerLocked())return h;
 const c=card('✨ ميزات إضافية','شغّل يلي بتحتاجو، والباقي بيضل مخفي',XL.map(([k,t,s])=>opt(t,s,sw(xon(k),'xftg',k))).join('')+
  `${xon('chq')||xon('aging')||xon('reps')?`<div class="g2 mt">${xon('chq')?`<button class="btn ghost" data-a="open" data-v="chq">🧾 الشيكات</button>`:''}${xon('aging')?`<button class="btn ghost" data-a="open" data-v="aging">⏳ أعمار الديون</button>`:''}${xon('reps')?`<button class="btn ghost" data-a="open" data-v="reps">🧑‍💼 المندوبين</button>`:''}</div>`:''}`);
 const mk='<div class="card"><h3>الدعم الفني</h3>';return h.includes(mk)?h.replace(mk,c+mk):h+c}}
{const f=setView;setView=function(){let h=f();if(!xon('tiers')||(typeof ownerLocked==='function'&&ownerLocked()))return h;const on=TRON();
 const box=`<div class="card"><h3>🏷️ شرائح الأسعار يلي بتطلع</h3><p class="note">المفرق دايماً موجود. اختار شو بدك يطلع كمان بشاشة البيع وبإضافة المنتج.</p>${[['h','نص جملة'],['w','جملة'],['g','جملة الجملة']].map(([k,n])=>opt(n,'',sw(on.includes(k),'trtg',k))).join('')}</div>`;
 const mk='<div class="card"><h3>الدعم الفني</h3>';return h.includes(mk)?h.replace(mk,box+mk):h+box}}
A.trtg=d=>guardPin(()=>{const on=TRON(),i=on.indexOf(d.k);if(i>=0)on.splice(i,1);else on.push(d.k);if(!on.includes(ui.tier))ui.tier='r';try{tierCart()}catch(e){}flush();render()});
A.xftg=d=>guardPin(()=>{XF()[d.k]=!XF()[d.k];if(d.k==='tiers'&&XF().tiers){S().whole=true}if(d.k==='tiers'&&!XF().tiers){ui.tier='r';try{repriceCart()}catch(e){}}flush();render()});
/* ---------- أزرار سريعة بتبويب الزبائن ---------- */
{const f=vCust;vCust=function(){let h=f();const b=[xon('aging')?`<button class="btn ghost" data-a="open" data-v="aging">⏳ أعمار الديون</button>`:'',xon('chq')?`<button class="btn ghost" data-a="open" data-v="chq">🧾 الشيكات</button>`:'',xon('reps')?`<button class="btn ghost" data-a="open" data-v="reps">🧑‍💼 المندوبين</button>`:''].filter(Boolean);
 if(!b.length)return h;return h.replace('<main class="main">',`<main class="main"><div class="g${Math.min(3,b.length)===1?'2':Math.min(3,b.length)}" style="margin-bottom:10px">${b.join('')}</div>`)}}

/* ================= أعمار الديون ================= */
function debtAge(cid){const L=DB.ledger.filter(l=>l.cid===cid).map(l=>({t:l.t,a:conv(l.amt,l.cur,S().cur)})).sort((a,b)=>a.t-b.t);const open=[];let credit=0;
 for(const l of L){if(l.a>0){let a=l.a;if(credit>0){const u=Math.min(credit,a);a-=u;credit-=u}if(a>0)open.push({t:l.t,a})}else{let p=-l.a;while(p>0&&open.length){const u=Math.min(p,open[0].a);open[0].a-=u;p-=u;if(open[0].a<=0.0001)open.shift()}credit+=p}}
 const now=Date.now(),b=[0,0,0,0];open.forEach(o=>{const d=(now-o.t)/D1;b[d<=30?0:d<=60?1:d<=90?2:3]+=o.a});return {b:b.map(x=>roundM(x)),old:open.length?Math.floor((now-open[0].t)/D1):0,tot:roundM(open.reduce((s,o)=>s+o.a,0))}}
const BK=[['حتى 30 يوم','var(--ok)'],['31 – 60 يوم','#B56A00'],['61 – 90 يوم','#C2410C'],['أكتر من 90 يوم','var(--bad)']];
P.aging=()=>{const f=ui.agf??-1,rows=DB.customers.map(c=>[c,debtAge(c.id)]).filter(([c,a])=>a.tot>0).sort((a,b)=>b[1].old-a[1].old),T=[0,0,0,0];rows.forEach(([c,a])=>a.b.forEach((v,i)=>T[i]+=v));
 const show=f<0?rows:rows.filter(([c,a])=>a.b[f]>0);
 return head('⏳ أعمار الديون','',true)+`<main class="main"><div class="g2">${BK.map(([t,col],i)=>`<button class="card" style="margin:0;text-align:right;${f===i?'border:2px solid '+col:''}" data-a="agf" data-v="${f===i?-1:i}"><small style="color:var(--mut)">${t}</small><div class="num" style="font-size:18px;font-weight:800;color:${col}">${money(roundM(T[i]))}</div><small>${rows.filter(([c,a])=>a.b[i]>0).length} زبون</small></button>`).join('')}</div>
 <p class="note">الدفعات بتنخصم من أقدم دين أول. اكبس على أي خانة لتفلتر.</p>
 ${show.map(([c,a])=>{const col=BK[a.old<=30?0:a.old<=60?1:a.old<=90?2:3][1];return `<div class="li"><button class="gr" style="background:none;border:0;text-align:right;padding:0;color:inherit" data-a="open" data-v="cust" data-id="${c.id}"><b>${esc(c.name)}</b><small>أقدم دين: <b style="color:${col}">${a.old} يوم</b>${c.lim&&xon('clim')?' · السقف '+money(c.lim):''}</small></button><b class="num" style="margin-inline-start:8px">${money(a.tot)}</b>${c.phone?`<button class="ib sm" data-a="remind" data-id="${c.id}">${ic('wa')}</button>`:''}</div>`}).join('')||empty('money','ما في ديون')}
 <div style="height:40px"></div></main>`};
A.agf=d=>{ui.agf=+d.v;render()};

/* ================= سقف الدين ================= */
const limOver=(cid,add)=>{const c=custById(cid);if(!c||!(+c.lim>0))return 0;const nb=roundM(balance(cid)+add);return nb>c.lim?nb:0};
{const f=A.dosale;A.dosale=(...a)=>{if(!xon('clim')||ui.climOk)return f(...a);const t=payTotal(),pe=$('#paid'),paid=pe?num(pe.value):t,cid=ui.saleCust;
 if(cid&&paid<t){const nb=limOver(cid,roundM(t-paid));if(nb){const c=custById(cid);ui.pay.paid=paid;ask(`⚠️ ${c.name} رح يتجاوز سقف الدين!\nسقفو: ${money(c.lim)}\nدينو بعد هالفاتورة: ${money(nb)}`,'بيع رغم ذلك',()=>guardPin(()=>setTimeout(()=>{ui.climOk=1;try{A.dosale()}finally{ui.climOk=0}},80)),true);return}}
 return f(...a)}}
SH.climf=p=>{const c=custById(p.id);return `<h3>🚧 سقف دين ${esc(c.name)}</h3><label class="f">أعلى دين مسموح (${money(0).replace(/[\d.,\s]/g,'')})<input id="cl_v" inputmode="decimal" value="${c.lim||''}" placeholder="فاضي = بدون سقف" data-focus></label><button class="btn pri wide" data-a="climsave" data-id="${c.id}">${ic('check')} حفظ</button>`};
A.climsave=d=>guardPin(()=>{const c=custById(d.id);c.lim=num(val('cl_v'))||0;flush();back();toast('انحفظ ✅')});

/* ================= شرائح الأسعار ================= */
const TRA=[['r','مفرق'],['h','نص جملة'],['w','جملة'],['g','جملة الجملة']];
const TRON=()=>{const s=S();if(!Array.isArray(s.tron))s.tron=(DB.products||[]).some(p=>+p.hprice>0)?['h','w','g']:['w','g'];return s.tron};
const TRS=()=>{const on=TRON();return TRA.filter(x=>x[0]==='r'||on.includes(x[0]))};
function tierPrice(p){const c=ui.saleCust&&custById(ui.saleCust),sp=c&&c.sp&&c.sp[p.id];if(sp&&+sp.p>0)return roundM(conv(+sp.p,sp.c||p.cur,S().cur));
 const t=ui.tier||'r';if(t==='w'&&+p.wprice>0)return roundM(conv(+p.wprice,p.cur,S().cur));if(t==='h'&&+p.hprice>0)return roundM(conv(+p.hprice,p.cur,S().cur));if(t==='g'){const gv=+p.gprice>0?+p.gprice:+p.wprice>0?+p.wprice:0;if(gv)return roundM(conv(gv,p.cur,S().cur))}const w=ui.whole;ui.whole=false;try{return curPrice(p)}finally{ui.whole=w}}
function tierCart(pid){for(const it of carts.sale){if(pid&&it.pid!==pid)continue;const p=it.pid&&prodById(it.pid);if(p&&!it.manual)it.price=tierPrice(p)}}
{const f=repriceCart;repriceCart=function(){f();if(xon('tiers'))tierCart()}}
{const f=addCart;addCart=function(cn,p,q){const r=f.apply(this,arguments);if(xon('tiers')&&cn==='sale'&&p&&p.id)tierCart(p.id);return r}}
{const f=A.pickcust;A.pickcust=d=>{f(d);const c=custById(d.id);if(c){if(xon('tiers')){ui.tier=c.tier||ui.tier||'r';tierCart()}if(xon('reps')&&c.rep&&ui.pay)ui.pay.rep=c.rep}render()}}
A.tierset=d=>{ui.tier=d.v;tierCart();render()};
const wmHTML=()=>opt('نوع البيع',ui.whole?'بأسعار الجملة':'بأسعار المفرق',seg('wmode',ui.whole?1:0,[[0,'مفرق'],[1,'جملة']]));
const tierSel=()=>{const v=ui.tier||'r',l=TRS();return `<select class="inp tiersel" data-c="tiersel" style="max-width:190px;font-weight:700">${l.map(([k,n])=>`<option value="${k}" ${k===v?'selected':''}>${n}</option>`).join('')}</select>`};
const tierHTML=()=>{const c=ui.saleCust&&custById(ui.saleCust),n=c&&c.sp?Object.keys(c.sp).length:0;return opt('السعر',n?`${n} سعر خاص لـ ${esc(c.name)}`:'',tierSel())};
CH.tiersel=v=>{ui.tier=v;tierCart();render()};
{const f=vPos;vPos=function(){let h=f();if(!xon('tiers'))return h;const w=wmHTML();if(h.includes(w))return h.split(w).join(tierHTML());const i=h.indexOf('<div class="pay"><div class="payrow">');return i<0?h:h.slice(0,i)+`<div class="mt">${tierHTML()}</div>`+h.slice(i)}}
{const f=SH.pay;SH.pay=p=>{let h=f(p);if(xon('tiers')){const w=wmHTML();if(h.includes(w))h=h.split(w).join('')}
 if(xon('reps')&&(DB.reps||[]).length){const r=ui.pay.rep||'';h=h.replace(/<button[^>]*data-a="dosale"/,m=>opt('المندوب','',`<select class="inp" data-c="payrep" style="max-width:170px"><option value="">— بدون —</option>${DB.reps.filter(x=>x.on!==false).map(x=>`<option value="${x.id}" ${r===x.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select>`)+m)}
 if(xon('clim')&&ui.saleCust){const c=custById(ui.saleCust);if(c&&+c.lim>0){const b=balance(c.id);h=h.replace(/<button[^>]*data-a="dosale"/,m=>`<div class="note" style="color:${b>=c.lim?'var(--bad)':'var(--mut)'}">🚧 سقف الدين ${money(c.lim)} · عليه هلّق ${money(Math.max(0,b))}</div>`+m)}}return h}}
CH.payrep=v=>{ui.pay.rep=v};
{const f=makeSale;makeSale=function(...a){const rep=xon('reps')&&ui.pay&&ui.pay.rep,tier=xon('tiers')?ui.tier||'r':'',s=f(...a);if(s){if(rep)s.rep=rep;if(tier&&tier!=='r')s.tier=tier;flush()}return s}}
/* سعر نص الجملة بفورم المنتج */
{const f=P.prod;P.prod=p=>{let h=f(p);if(!xon('tiers'))return h;const d=ui.pd||{},pr=d.id&&prodById(d.id),hv=d.hp!=null?d.hp:(pr&&pr.hprice)||'';
 const gv=d.gp!=null?d.gp:(pr&&pr.gprice)||'',on=TRON();
 const fld=(on.includes('h')?`<label class="f" style="margin:0 0 10px">سعر نص الجملة (اختياري)<input id="phw" data-i="phw" inputmode="decimal" value="${esc(hv)}" placeholder="اتركه فاضي إذا ما في"></label>`:'')+(on.includes('g')?`<label class="f" style="margin:0 0 10px">سعر جملة الجملة (اختياري)<input id="pgw" data-i="pgw" inputmode="decimal" value="${esc(gv)}" placeholder="فاضي = متل سعر الجملة"></label>`:'');
 if(h.includes('id="pw"'))return h.replace(/(<label[^>]*>[^<]*<input id="pw"[^>]*><\/label>)/,'$1'+fld);return h.replace('</datalist></label>','</datalist></label>'+fld)}}
{const f=A.saveprod;A.saveprod=(d,el,e)=>{const fe=$('#phw'),hv=fe?fe.value:null,ge=$('#pgw'),gv=ge?ge.value:null,x=readProd(),n=DB.products.length;if(ui.pd&&hv!=null)ui.pd.hp=hv;if(ui.pd&&gv!=null)ui.pd.gp=gv;f(d,el,e);if(hv==null&&gv==null)return;const p=x.id?prodById(x.id):(DB.products.length>n?DB.products[DB.products.length-1]:null);if(p){if(hv!=null)p.hprice=num(hv);if(gv!=null)p.gprice=num(gv);flush()}}}
/* أسعار خاصة للزبون */
SH.cspf=p=>{const c=custById(p.id),q=norm(ui.cspq||''),res=q?DB.products.filter(x=>norm(x.name).includes(q)||(x.barcode||'')===toLatin(ui.cspq).trim()).slice(0,6):[];return `<h3>🏷️ أسعار ${esc(c.name)}</h3>
 <label class="f">الشريحة الافتراضية لهالزبون${seg('csptier',c.tier||'r',TRS())}</label>
 ${Object.entries(c.sp||{}).map(([pid,s])=>{const x=prodById(pid);return x?`<div class="li" style="margin:4px 0"><div class="gr"><b>${esc(x.name)}</b><small>السعر العادي ${money(pPrice(x))}</small></div><b>${money(+s.p,s.c)}</b><button class="ib sm" data-a="cspdel" data-id="${c.id}" data-v="${pid}">${ic('trash')}</button></div>`:''}).join('')}
 <div class="srch mt">${ic('search')}<input data-i="cspq" value="${esc(ui.cspq||'')}" placeholder="ضيف سعر خاص لمنتج…"></div><div id="cspr">${res.map(x=>`<button class="li" data-a="cspadd" data-id="${c.id}" data-v="${x.id}" style="margin:4px 0"><div class="gr"><b>${esc(x.name)}</b></div><b>${money(pPrice(x))}</b></button>`).join('')}</div>`};
IN.cspq=v=>{ui.cspq=v;const t=topE(),e=$('#cspr');if(t&&e){const m=SH.cspf(t.p).match(/<div id="cspr">([\s\S]*)<\/div>$/);if(m)e.innerHTML=m[1]}};
A.csptier=d=>{const c=custById(topE().p.id);c.tier=d.v;flush();render()};
A.cspadd=d=>{ui.cspP=d.v;ui.cspC=d.id;open('cspv',{},true)};
SH.cspv=()=>{const x=prodById(ui.cspP);return `<h3>سعر خاص: ${esc(x.name)}</h3><p class="note">السعر العادي ${money(pPrice(x))}</p><label class="f">السعر الخاص (${x.cur==='USD'?'$':'ل.س'})<input id="csp_v" inputmode="decimal" data-focus></label><button class="btn pri wide" data-a="cspok">${ic('check')} حفظ</button>`};
A.cspok=()=>{const v=num(val('csp_v'));if(!(v>0))return toast('اكتب السعر');const c=custById(ui.cspC),x=prodById(ui.cspP);(c.sp=c.sp||{})[x.id]={p:v,c:x.cur};ui.cspq='';flush();back();render()};
A.cspdel=d=>{const c=custById(d.id);delete c.sp[d.v];flush();render()};

/* ---------- صفحة الزبون ---------- */
{const f=P.cust;P.cust=p=>{let h=f(p);const c=custById(p.id);if(!c)return h;const parts=[];
 if(xon('aging')){const a=debtAge(c.id);if(a.tot>0){const col=BK[a.old<=30?0:a.old<=60?1:a.old<=90?2:3][1];parts.push(`<div class="kv"><span>⏳ أقدم دين</span><b style="color:${col}">${a.old} يوم</b></div>`)}}
 if(xon('clim'))parts.push(`<div class="kv"><span>🚧 سقف الدين</span><b>${c.lim?money(c.lim):'بدون'} <button class="lk" data-a="opensheet" data-v="climf" data-id="${c.id}">تعديل</button></b></div>`);
 if(xon('tiers'))parts.push(`<div class="kv"><span>🏷️ الأسعار</span><b>${(TRA.find(x=>x[0]===(c.tier||'r'))||TRA[0])[1]}${c.sp&&Object.keys(c.sp).length?' · '+Object.keys(c.sp).length+' سعر خاص':''} <button class="lk" data-a="opensheet" data-v="cspf" data-id="${c.id}">تعديل</button></b></div>`);
 if(xon('reps')&&(DB.reps||[]).length)parts.push(`<div class="kv"><span>🧑‍💼 المندوب</span><b><select class="inp" data-c="custrep" data-id="${c.id}" style="padding:4px 8px"><option value="">— بدون —</option>${DB.reps.map(r=>`<option value="${r.id}" ${c.rep===r.id?'selected':''}>${esc(r.name)}</option>`).join('')}</select></b></div>`);
 if(xon('chq')){const cq=(DB.cheques||[]).filter(q=>q.cid===c.id&&q.st==='wait');if(cq.length)parts.push(`<div class="kv"><span>🧾 شيكات معلّقة</span><b>${cq.length} · ${money(roundM(cq.reduce((s,q)=>s+conv(q.amt,q.cur,S().cur),0)))}</b></div>`)}
 if(!parts.length)return h;const blk=`<div class="card" style="padding:6px 12px;margin-top:10px">${parts.join('')}</div>`;let i=h.indexOf('<div class="k23chips">');if(i<0)i=h.indexOf('<h2 class="sec">');return i<0?h.replace('</main>',blk+'</main>'):h.slice(0,i)+blk+h.slice(i)}}
CH.custrep=(v,el)=>{const c=custById(el.dataset.id);c.rep=v;flush()};

/* ================= الشيكات ================= */
const CQ=()=>DB.cheques||(DB.cheques=[]);
const CST={wait:['بانتظار الصرف','#B56A00','#FFEFD2'],paid:['انصرف ✓','#1F8A5B','#DDF3E8'],bounced:['مرتجع ✗','#C93B2B','#FBE3DF'],cancel:['ملغى','#5E6A80','#E4E9F2']};
const cB=s=>{const x=CST[s]||CST.wait;return `<span class="badge" style="background:${x[2]};color:${x[1]}">${x[0]}</span>`};
const cParty=q=>q.cid?((custById(q.cid)||{}).name||q.party||''):q.party||'';
P.chq=()=>{const dir=ui.cqd||'in',f=ui.cqf||'wait',t0=new Date().setHours(0,0,0,0),L=CQ().filter(q=>q.dir===dir&&(f==='all'||q.st===f)).sort((a,b)=>f==='wait'?a.due-b.due:b.t-a.t);
 const w=CQ().filter(q=>q.dir===dir&&q.st==='wait'),sum=l=>roundM(l.reduce((s,q)=>s+conv(q.amt,q.cur,S().cur),0)),soon=w.filter(q=>q.due<=t0+3*D1);
 return head('🧾 الشيكات',`<button class="btn sm pri" data-a="cqnew">${ic('plus')} شيك</button>`,true)+`<main class="main">${seg('cqd',dir,[['in','📥 واردة (إلنا)'],['out','📤 صادرة (علينا)']])}
 <div class="g2 mt"><div class="card" style="margin:0"><small style="color:var(--mut)">بانتظار الصرف</small><div class="num" style="font-size:18px;font-weight:800">${money(sum(w))}</div><small>${w.length} شيك</small></div><div class="card" style="margin:0"><small style="color:var(--mut)">مستحق خلال 3 أيام أو فات</small><div class="num" style="font-size:18px;font-weight:800;color:var(--bad)">${money(sum(soon))}</div><small>${soon.length} شيك</small></div></div>
 <div class="chips mt">${[['wait','المعلّقة'],['paid','المصروفة'],['bounced','المرتجعة'],['all','الكل']].map(([k,t])=>`<button class="chip ${f===k?'on':''}" data-a="cqf" data-v="${k}">${t}</button>`).join('')}</div>
 ${L.map(q=>{const late=q.st==='wait'&&q.due<t0,dd=Math.round((q.due-t0)/D1);return `<button class="li" data-a="open" data-v="cq" data-id="${q.id}"><div class="gr"><b>${esc(cParty(q))} ${cB(q.st)}</b><small>شيك ${esc(q.no||'')}${q.bank?' · '+esc(q.bank):''} · ${isoD(q.due)}${q.st==='wait'?` · <b style="color:${late?'var(--bad)':dd<=3?'#B56A00':'var(--mut)'}">${late?'فات بـ '+(-dd)+' يوم':dd===0?'اليوم':'بعد '+dd+' يوم'}</b>`:''}</small></div><b class="num">${money(q.amt,q.cur)}</b></button>`}).join('')||empty('list','ما في شيكات هون')}
 <div style="height:40px"></div></main>`};
A.cqd=d=>{ui.cqd=d.v;render()};A.cqf=d=>{ui.cqf=d.v;render()};
A.cqnew=()=>{ui.cqc='';ui.cqq='';open('cqform',{dir:ui.cqd||'in'},true)};
SH.cqform=p=>{const q=p.id?CQ().find(x=>x.id===p.id):{dir:p.dir||'in',cur:S().cur},k=ui.cqc&&custById(ui.cqc),cl=ui.cqq?custFiltered(ui.cqq).slice(0,5):[];
 return `<h3>${p.id?'تعديل شيك':q.dir==='in'?'📥 شيك وارد (من زبون)':'📤 شيك صادر (لتاجر)'}</h3>
 ${q.dir==='in'&&!p.id?(k?`<div class="li" style="margin:0 0 8px"><div class="gr"><b>👤 ${esc(k.name)}</b><small>عليه ${money(Math.max(0,balance(k.id)))}</small></div><button class="btn sm ghost" data-a="cqcx">تغيير</button></div>`:`<div class="srch">${ic('search')}<input data-i="cqq" value="${esc(ui.cqq||'')}" placeholder="الزبون (اختياري)"></div><div id="cqcl">${cl.map(c=>`<button class="li" data-a="cqc" data-id="${c.id}" style="margin:4px 0"><div class="gr"><b>${esc(c.name)}</b></div></button>`).join('')}</div>`):''}
 ${q.dir==='out'||p.id||!k?`<label class="f">${q.dir==='in'?'أو اسم الجهة':'لمين (التاجر)'}<input id="cq_pt" value="${esc(q.party||'')}"></label>`:''}
 <div class="g2"><label class="f">رقم الشيك<input id="cq_no" value="${esc(q.no||'')}" style="direction:ltr"></label><label class="f">البنك<input id="cq_b" value="${esc(q.bank||'')}"></label></div>
 <div class="g2"><label class="f">المبلغ<input id="cq_a" inputmode="decimal" value="${q.amt||''}"></label><label class="f">العملة<select id="cq_c" class="inp">${[['SYP','ل.س'],['USD','$']].concat(q.cur==='TRY'?[['TRY','ل.ت']]:[]).map(([v,t])=>`<option value="${v}" ${q.cur===v?'selected':''}>${t}</option>`).join('')}</select></label></div>
 <label class="f">تاريخ الاستحقاق<input id="cq_d" type="date" value="${q.due?isoD(q.due):isoD(Date.now()+30*D1)}"></label><label class="f">ملاحظة<input id="cq_n" value="${esc(q.note||'')}"></label>
 ${q.dir==='in'&&!p.id&&k?`<p class="note">لما ينصرف الشيك، المبلغ بينخصم من دين ${esc(k.name)} لحالو.</p>`:''}
 <button class="btn pri wide" data-a="cqsave" data-id="${p.id||''}" data-v="${q.dir}">${ic('check')} حفظ</button>`};
IN.cqq=v=>{ui.cqq=v;const e=$('#cqcl');if(e)e.innerHTML=custFiltered(v).slice(0,5).map(c=>`<button class="li" data-a="cqc" data-id="${c.id}" style="margin:4px 0"><div class="gr"><b>${esc(c.name)}</b></div></button>`).join('')};
const keepIn=fn=>{const v={};document.querySelectorAll('.sheet input[id],.sheet select[id]').forEach(e=>{if(e.type!=='file')v[e.id]=e.value});fn();Object.entries(v).forEach(([k,x])=>{const e=document.getElementById(k);if(e&&(e.type!=='date'||x))e.value=x})};
A.cqc=d=>keepIn(()=>{ui.cqc=d.id;ui.cqq='';render()});A.cqcx=()=>keepIn(()=>{ui.cqc='';render()});
A.cqsave=d=>{const amt=num(val('cq_a'));if(!(amt>0))return toast('اكتب المبلغ');const due=val('cq_d')?new Date(val('cq_d')+'T00:00:00').getTime():Date.now();
 const o={no:toLatin(val('cq_no')).trim(),bank:val('cq_b').trim(),amt,cur:val('cq_c'),due,note:val('cq_n').trim(),party:$('#cq_pt')?val('cq_pt').trim():''};
 if(d.id)Object.assign(CQ().find(x=>x.id===d.id),o);else{if(!ui.cqc&&!o.party)return toast(d.v==='in'?'اختار الزبون أو اكتب اسم الجهة':'اكتب اسم التاجر');CQ().push(Object.assign({id:uid(),t:Date.now(),dir:d.v,cid:d.v==='in'?ui.cqc||'':'',st:'wait',by:curUserName()},o))}
 logA(`${d.id?'تعديل':'تسجيل'} شيك ${o.no}: ${money(amt,o.cur)}`);flush();ui.cqc='';back();toast('انحفظ ✅')};
P.cq=p=>{const q=CQ().find(x=>x.id===p.id);if(!q)return head('شيك','',true)+'<main class="main"></main>';return head('شيك '+(q.no||''),`<button class="ib" data-a="opensheet" data-v="cqform" data-id="${q.id}">${ic('edit')}</button>`,true)+`<main class="main"><div class="card">
 <div class="opt" style="padding-top:0"><div class="gr"><b style="font-size:17px">${q.dir==='in'?'📥 وارد من':'📤 صادر لـ'} ${esc(cParty(q))}</b></div>${cB(q.st)}</div>
 ${[['رقم الشيك',q.no],['البنك',q.bank],['تاريخ الاستحقاق',isoD(q.due)],['ملاحظة',q.note],['تاريخ التسجيل',dt(q.t)]].filter(x=>x[1]).map(([a,b])=>`<div class="kv"><span>${a}</span><b>${esc(b)}</b></div>`).join('')}
 <div class="tag lg mt" style="display:flex;justify-content:space-between;padding:12px"><span>المبلغ</span><span>${money(q.amt,q.cur)}</span></div></div>
 ${q.st==='wait'?`<div class="g2"><button class="btn pri" data-a="cqst" data-id="${q.id}" data-v="paid">✅ انصرف</button><button class="btn ghost bad" data-a="cqst" data-id="${q.id}" data-v="bounced">✗ رجع بدون رصيد</button></div><button class="btn ghost wide mt" data-a="cqst" data-id="${q.id}" data-v="cancel">إلغاء الشيك</button>`:`<button class="btn ghost wide" data-a="cqst" data-id="${q.id}" data-v="wait">رجوع لبانتظار الصرف</button>`}
 ${q.lid?'<p class="note">✓ انخصم من دين الزبون</p>':''}<div style="height:40px"></div></main>`};
A.cqst=d=>{const q=CQ().find(x=>x.id===d.id);if(!q)return;const go=()=>{if(d.v==='paid'&&q.dir==='in'&&q.cid&&!q.lid){const l={id:uid(),cid:q.cid,amt:-q.amt,cur:q.cur,t:Date.now(),box:'chq',note:`شيك رقم ${q.no||''}${q.bank?' · '+q.bank:''}`,by:curUserName()};DB.ledger.push(l);q.lid=l.id}
 if(d.v!=='paid'&&q.lid){DB.ledger=DB.ledger.filter(l=>l.id!==q.lid);q.lid=''}q.st=d.v;q.st_t=Date.now();logA(`شيك ${q.no}: ${CST[d.v][0]}`);flush();render();toast(CST[d.v][0])};
 d.v==='wait'||d.v==='paid'?go():ask(d.v==='bounced'?'تسجيل الشيك مرتجع بدون رصيد؟':'إلغاء الشيك؟','تأكيد',go,true)};
{const f=notices;notices=function(){let h=f();try{if(xon('chq')){const t0=new Date().setHours(0,0,0,0),L=CQ().filter(q=>q.st==='wait'&&q.due<=t0+3*D1);if(L.length){const late=L.filter(q=>q.due<t0).length;h+=`<div class="warn">${ic('bell')}<span style="flex:1">🧾 ${L.length} شيك مستحق خلال 3 أيام${late?` (${late} فات موعدو)`:''}</span><button class="btn sm ghost" data-a="open" data-v="chq">عرض</button></div>`}}}catch(e){}return h}}

/* ================= المندوبين والعمولات ================= */
const RP=()=>DB.reps||(DB.reps=[]);
function repCalc(r,from){const L=DB.sales.filter(s=>s.rep===r.id&&!s.refunded&&s.t>=from),sales=roundM(L.reduce((a,s)=>a+conv(s.total,s.cur,S().cur),0)),prof=roundM(L.reduce((a,s)=>a+conv(s.items.reduce((x,i)=>x+(i.price-(i.cost||0))*i.qty*(i.uq||1),0)-(s.disc||0),s.cur,S().cur),0));
 const un=L.filter(s=>!s.repPaid),base=r.base==='profit'?roundM(un.reduce((a,s)=>a+conv(s.items.reduce((x,i)=>x+(i.price-(i.cost||0))*i.qty*(i.uq||1),0)-(s.disc||0),s.cur,S().cur),0)):roundM(un.reduce((a,s)=>a+conv(s.total,s.cur,S().cur),0));
 return {n:L.length,sales,prof,un,due:roundM(Math.max(0,base)*(+r.pct||0)/100)}}
P.reps=()=>{const days=ui.rpd||30,from=days?Date.now()-days*D1:0;return head('🧑‍💼 المندوبين',`<button class="btn sm pri" data-a="opensheet" data-v="rpform">${ic('plus')} مندوب</button>`,true)+`<main class="main">
 <div class="chips">${[[7,'أسبوع'],[30,'شهر'],[90,'3 أشهر'],[0,'الكل']].map(([k,t])=>`<button class="chip ${days===k?'on':''}" data-a="rpd" data-v="${k}">${t}</button>`).join('')}</div>
 ${RP().map(r=>{const c=repCalc(r,from),cc=repCalc(r,0);return `<div class="card"><div class="opt" style="padding-top:0"><div class="gr"><b style="font-size:17px">${esc(r.name)}</b><small>${esc(r.phone||'')} · عمولة ${r.pct||0}% من ${r.base==='profit'?'الربح':'المبيعات'}${r.on===false?' · موقوف':''}</small></div><button class="ib" data-a="opensheet" data-v="rpform" data-id="${r.id}">${ic('edit')}</button></div>
  <div class="kv"><span>فواتيرو</span><b>${c.n}</b></div><div class="kv"><span>مبيعاتو</span><b>${money(c.sales)}</b></div>${can('cost')!==false?`<div class="kv"><span>الربح من مبيعاتو</span><b>${money(c.prof)}</b></div>`:''}
  <div class="tag lg mt" style="display:flex;justify-content:space-between;padding:10px 12px"><span>عمولة مستحقة (ما انصرفت)</span><span>${money(cc.due)}</span></div>
  <div class="g2 mt"><button class="btn pri" data-a="rppay" data-id="${r.id}" ${cc.due>0?'':'disabled'}>💵 صرف العمولة</button>${r.phone?`<button class="btn wa" data-a="rpwa" data-id="${r.id}">${ic('wa')} كشف</button>`:'<span></span>'}</div></div>`}).join('')||empty('users','ضيف أول مندوب')}
 <p class="note">بتختار المندوب بشاشة الدفع، أو بتربط كل زبون بمندوبو من صفحة الزبون وبيطلع لحالو.</p><div style="height:40px"></div></main>`};
A.rpd=d=>{ui.rpd=+d.v;render()};
SH.rpform=p=>{const r=p.id?RP().find(x=>x.id===p.id):{base:'sales'};ui.rpb=ui.rpb&&ui.rpbId===(p.id||'')?ui.rpb:r.base||'sales';ui.rpbId=p.id||'';return `<h3>${p.id?'تعديل مندوب':'مندوب جديد'}</h3><label class="f">الاسم<input id="rp_n" value="${esc(r.name||'')}" data-focus></label><label class="f">الهاتف<input id="rp_p" inputmode="tel" value="${esc(r.phone||'')}"></label>
 <label class="f">نسبة العمولة %<input id="rp_c" inputmode="decimal" value="${r.pct||''}" placeholder="مثلاً 2"></label><label class="f">العمولة محسوبة من${seg('rpbase',ui.rpb,[['sales','المبيعات'],['profit','الربح']])}</label>
 ${p.id?opt('شغّال','',sw(r.on!==false,'rpon',p.id)):''}<button class="btn pri wide" data-a="rpsave" data-id="${p.id||''}">${ic('check')} حفظ</button>`};
A.rpbase=d=>keepIn(()=>{ui.rpb=d.v;render()});
A.rpsave=d=>{const n=val('rp_n').trim();if(!n)return toast('اكتب الاسم');const o={name:n,phone:toLatin(val('rp_p')).trim(),pct:num(val('rp_c')),base:ui.rpb||'sales'};if(d.id)Object.assign(RP().find(x=>x.id===d.id),o);else RP().push(Object.assign({id:uid(),t:Date.now(),on:true},o));ui.rpb='';flush();back()};
A.rpon=d=>{const r=RP().find(x=>x.id===d.k);r.on=r.on===false;flush();render()};
A.rppay=d=>{const r=RP().find(x=>x.id===d.id),c=repCalc(r,0);if(!(c.due>0))return;guardPin(()=>ask(`صرف عمولة ${r.name}: ${money(c.due)} عن ${c.un.length} فاتورة؟`,'صرف',()=>{c.un.forEach(s=>s.repPaid=Date.now());
 DB.expenses.push({id:uid(),amt:c.due,cur:S().cur,cat:'عمولات مندوبين',note:`${r.name} · ${c.un.length} فاتورة`,t:Date.now(),drawer:true,by:curUserName()});logA(`صرف عمولة ${r.name}: ${money(c.due)}`);flush();render();toast('انصرفت العمولة ✅')}))};
A.rpwa=d=>{const r=RP().find(x=>x.id===d.id),c=repCalc(r,0);openWA(r.phone,`🧑‍💼 كشف ${r.name} · ${isoD(Date.now())}\nفواتير ما انصرفت عمولتها: ${c.un.length}\nعمولتك (${r.pct}% من ${r.base==='profit'?'الربح':'المبيعات'}): ${money(c.due)}\n${S().store||''}`)};
/* اسم المندوب بالفاتورة */
{const f=P.sale;if(typeof f==='function')P.sale=p=>{let h=f(p);const s=DB.sales.find(x=>x.id===p.id);if(!s||!(s.rep||s.tier))return h;const r=s.rep&&RP().find(x=>x.id===s.rep);const add=`${r?`<div class="kv"><span>المندوب</span><b>${esc(r.name)}</b></div>`:''}${s.tier?`<div class="kv"><span>السعر</span><b>${(TRA.find(x=>x[0]===s.tier)||TRA[0])[1]}</b></div>`:''}`;const i=h.indexOf('<h2 class="sec">');return i<0?h:h.slice(0,i)+`<div class="card" style="padding:6px 12px">${add}</div>`+h.slice(i)}}
window.__k31={debtAge,tierPrice,repCalc,XF,tierSel,TRS};
}
IN.pgw=v=>{if(ui.pd)ui.pd.gp=v};IN.phw=v=>{if(ui.pd)ui.pd.hp=v};
/* نهاية p31.js */
