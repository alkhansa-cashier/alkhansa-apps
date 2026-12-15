/* ============ p39: الخنساء للمشاريع الزراعية (زرعات وتكلفة كل زرعة، مستودع سماد وأدوية، بيع محصول بسوق الهال، حسابات الناس بالسوري والدولار) ============ */
if(EDITION==='farm'){
if(tab==='pos'||tab==='inv'||tab==='cust'||tab==='sales')tab='farm';
I.leaf='M5 21c0-9 5-15 15-16-1 10-7 15-16 16 M5 21c3-5 6-8 10-11';
const FC=()=>DB.fcrops||(DB.fcrops=[]),FI=()=>DB.fitems||(DB.fitems=[]),FP=()=>DB.fppl||(DB.fppl=[]),FM=()=>DB.fmov||(DB.fmov=[]);
const CURS=['USD','SYP'],CN={USD:'دولار',SYP:'سوري'};
const KINDS=['بطاطا','بطيخ','شمام','بندورة','خيار','كوسا','فليفلة','باذنجان','بصل','ثوم','قمح','شعير','فول','عدس','حمص','قطن','ذرة','زيتون','فستق حلبي','ملفوف','قرنبيط','خس','بقدونس'];
const ICATS=['سماد','أدوية زراعية','بذار وشتول','نايلون وشبك','مازوت ومحروقات','قطع ري وتنقيط','أخرى'];
const IUNITS=['كيس','كغ','طن','ليتر','عبوة','قطعة','رول','برميل'];
const CCATS=['حراثة وتجهيز أرض','بذار وشتول','سقاية ومازوت','مرشات ورش','نقل','أجور عمال','قطاف وتعبئة','صناديق وأكياس','إيجار أرض','كهربا ومولدة','أخرى'];
const ROLES=['تاجر / زبون','مورد','عامل','ناطور','مكتب بسوق الهال','شريك','أخرى'];
const SUNITS=['كغ','طن','صندوق','شوال','ربطة'];
const r2=(v,c)=>c==='USD'?Math.round(v*100)/100:Math.round(v);
const today=()=>isoD(Date.now());
const pT=s=>{const t=s?new Date(s+'T12:00:00').getTime():NaN;return isNaN(t)?Date.now():t};
const fv=id=>{const e=document.getElementById(id);return e?e.value:''};
const crop=id=>FC().find(c=>c.id===id),item=id=>FI().find(i=>i.id===id),per=id=>FP().find(p=>p.id===id);
const cName=id=>id?((crop(id)||{}).name||'زرعة محذوفة'):'عام (مو على زرعة)';
const pName=id=>(per(id)||{}).name||'';
const iName=id=>(item(id)||{}).name||'مادة محذوفة';
const M0=()=>({USD:0,SYP:0});
const mAdd=(m,c,v)=>{m[c==='USD'?'USD':'SYP']+=+v||0;return m};
const mNz=(m,c)=>Math.abs(m[c]||0)>=(c==='USD'?0.01:1);
const mTxt=(m,abs,sep)=>{const l=CURS.filter(c=>mNz(m,c)).map(c=>`<span dir="ltr" style="unicode-bidi:isolate">${money(r2(abs?Math.abs(m[c]):m[c],c),c)}</span>`);return l.length?l.join(sep||' و '):'0'};
const mK=m=>mTxt(m,false,'<br>');
const sgn=(v,c)=>`<span dir="ltr" style="unicode-bidi:isolate;color:${v<0?'var(--bad)':'var(--ok)'}">${v<0?'−':'+'}${money(r2(Math.abs(v),c),c)}</span>`;
const prK=m=>{const u=mUSD(m),l=CURS.filter(c=>mNz(m,c));return `<span style="color:${u<0?'var(--bad)':'var(--ok)'}">${money(r2(Math.abs(u),'USD'),'USD')}</span>${l.length>1?`<small style="display:block;font-size:12px;font-weight:600;color:var(--mut)">${l.map(c=>sgn(m[c],c)).join(' ')}</small>`:''}`};
const prB=m=>{const u=mUSD(m);return `<span class="badge ${u<0?'out':'ok'}">${u<0?'خسارة':'ربح'} ${money(r2(Math.abs(u),'USD'),'USD')}</span>`};
const mUSD=m=>r2((m.USD||0)+conv(m.SYP||0,'SYP','USD'),'USD');
const curSeg=(k,v)=>`<div class="seg">${CURS.map(c=>`<button class="${v===c?'on':''}" data-a="ffset" data-k="${k}" data-v="${c}">${c==='USD'?'$ دولار':'ل.س سوري'}</button>`).join('')}</div>`;
const defCur=()=>S().fcur||'USD';
const LK=()=>typeof ownerLocked==='function'&&ownerLocked();
const lockCard=t=>`<div class="card" style="text-align:center"><div style="font-size:28px">🔒</div><b>${t}</b><p class="note">بتبيّن بس لصاحب المشروع</p><button class="btn pri" data-a="opensheet" data-v="unlock">فتح برمز المدير</button></div>`;

/* ===== الحسابات من الحركات ===== */
function iStock(iid){const it=item(iid);if(!it)return {q:0,c:0};let q=+it.q0||0,val=(+it.q0||0)*(+it.c0||0);
 for(const m of FM()){if(m.k==='buy')for(const l of m.lines||[])if(l.iid===iid){const qq=+l.qty||0;q+=qq;val+=qq*conv(+l.pr||0,m.cur,it.cur)}
  if(m.k==='iss'&&m.iid===iid)q-=+m.qty||0}
 let bq=+it.q0||0;for(const m of FM())if(m.k==='buy')for(const l of m.lines||[])if(l.iid===iid)bq+=+l.qty||0;
 return {q:Math.round(q*1000)/1000,c:bq>0?val/bq:(+it.c0||0)}}
function pBal(pid){const b=M0();for(const m of FM()){if(m.pid!==pid)continue;const a=+m.amt||0,pd=+m.paid||0;
 if(m.k==='sale')mAdd(b,m.cur,a-pd);else if(m.k==='rcv')mAdd(b,m.cur,-a);else if(m.k==='buy'||m.k==='cost')mAdd(b,m.cur,-(a-pd));else if(m.k==='pay')mAdd(b,m.cur,a);else if(m.k==='adj')mAdd(b,m.cur,a)}
 return b}
function cStats(cid,st,en){const cost=M0(),rev=M0(),cats={},q={};let n=0;
 for(const m of FM()){if((m.cid||'')!==(cid||''))continue;if(st&&m.t<st)continue;if(en&&m.t>en)continue;
  if(m.k==='iss'||m.k==='cost'){mAdd(cost,m.cur,m.amt);const k=m.k==='iss'?((item(m.iid)||{}).cat||'مواد من المستودع'):m.cat||'أخرى';cats[k]=mAdd(cats[k]||M0(),m.cur,m.amt);n++}
  if(m.k==='sale'){mAdd(rev,m.cur,m.amt);n++;q[m.unit||'كغ']=(q[m.unit||'كغ']||0)+(+m.qty||0);if(+m.com>0){mAdd(cost,m.cur,m.com);cats['كمسيون سوق الهال']=mAdd(cats['كمسيون سوق الهال']||M0(),m.cur,m.com)}}}
 const pr=M0();for(const c of CURS)pr[c]=rev[c]-cost[c];return {cost,rev,pr,cats,q,n}}
const movsOf=f=>FM().filter(f).sort((a,b)=>b.t-a.t);
function mDesc(m){const c=m.cur;switch(m.k){
 case 'buy':return [`🧾 فاتورة شراء${m.pid?' من '+esc(pName(m.pid)):''}`,`${(m.lines||[]).map(l=>esc(iName(l.iid))+' × '+fmt(l.qty)).join('، ')}${+m.paid<+m.amt?` · واصل ${money(r2(+m.paid||0,c),c)}`:''}`,money(r2(m.amt,c),c)];
 case 'iss':return [`📦 صرف ${esc(iName(m.iid))} للزرعة`,`${fmt(m.qty)} ${esc((item(m.iid)||{}).unit||'')} · ${esc(cName(m.cid))}`,money(r2(m.amt,c),c)];
 case 'cost':return [`💸 ${esc(m.cat||'تكلفة')}`,`${esc(cName(m.cid))}${m.pid?' · على حساب '+esc(pName(m.pid)):''}${m.days?` · ${fmt(m.days)} يوم`:''}${m.pid&&+m.paid<+m.amt?` · واصل ${money(r2(+m.paid||0,c),c)}`:''}`,money(r2(m.amt,c),c)];
 case 'sale':return [`🥔 بيع ${esc(m.prod||'محصول')}${m.pid?' لـ '+esc(pName(m.pid)):''}`,`${fmt(m.qty)} ${esc(m.unit||'')} × ${money(m.pr,c)} · ${esc(cName(m.cid))}${+m.com>0?' · كمسيون '+money(r2(m.com,c),c):''}${+m.paid<+m.amt?` · واصل ${money(r2(+m.paid||0,c),c)}`:''}`,money(r2(m.amt,c),c)];
 case 'pay':return [`⬆️ دفعنا لـ ${esc(pName(m.pid))}`,'',money(r2(m.amt,c),c)];
 case 'rcv':return [`⬇️ قبضنا من ${esc(pName(m.pid))}`,'',money(r2(m.amt,c),c)];
 case 'adj':return [`📒 رصيد سابق`,m.amt>0?'إلنا عنده':'إلو علينا',money(r2(Math.abs(m.amt),c),c)]}return ['','','']}
const mLi=m=>{const [a,b,v]=mDesc(m);return `<button class="li" data-a="fmov" data-id="${m.id}"><div class="gr"><b>${a}</b><small>${dt(m.t)}${b?' · '+b:''}${m.note?' · '+esc(m.note):''}</small></div><b class="num">${v}</b></button>`};
const balTag=b=>{const pos=M0(),neg=M0();for(const c of CURS){if(b[c]>0)pos[c]=b[c];else if(b[c]<0)neg[c]=-b[c]}
 const out=[];if(mUSD(pos)>0.009||pos.SYP>=1)out.push(`<span class="badge low">إلنا ${mTxt(pos)}</span>`);if(mUSD(neg)>0.009||neg.SYP>=1)out.push(`<span class="badge out">علينا ${mTxt(neg)}</span>`);return out.join(' ')||'<span class="badge ok">خالص</span>'};

/* ===== الشاشة الرئيسية: الزرعات ===== */
function vFarm(){const f=ui.fcf||'on',L=FC().filter(c=>f==='all'?true:f==='on'?c.st!=='done':c.st==='done');
 const tc=M0(),tr=M0();for(const c of FC().filter(c=>c.st!=='done')){const s=cStats(c.id);for(const k of CURS){tc[k]+=s.cost[k];tr[k]+=s.rev[k]}}
 const tp=M0();for(const k of CURS)tp[k]=tr[k]-tc[k];
 const low=FI().filter(i=>+i.min>0&&iStock(i.id).q<=+i.min).length;
 return head('الزرعات',rateChip())+`<main class="main">${licBanner()}${notices()}
 ${LK()?`<div class="g2 accg">${kpi('زرعات شغالة',fmt(FC().filter(c=>c.st!=='done').length))}<div class="card" style="margin:0;display:flex;align-items:center;justify-content:center"><button class="btn sm ghost" data-a="opensheet" data-v="unlock">🔒 الأرباح للمدير</button></div></div>`:`<div class="g2 accg">${kpi('زرعات شغالة',fmt(FC().filter(c=>c.st!=='done').length))}${kpi('تكاليفها لهلأ',mK(tc))}${kpi('مبيعاتها',mK(tr))}${kpi(mUSD(tp)<0?'خسارة لهلأ (بالدولار تقريباً)':'ربح لهلأ (بالدولار تقريباً)',prK(tp))}</div>`}
 ${low?`<button class="warn" data-a="fgo" data-v="stor">${ic('bell')}<span style="flex:1">${fmt(low)} مادة بالمستودع قربت تخلص</span><u>عرض</u></button>`:''}
 <div class="g2 mt" style="grid-template-columns:repeat(4,minmax(0,1fr))">${[['fiss','📦','صرف من المستودع'],['fcost','💸','تكلفة'],['fwage','👷','أجرة عامل'],['fsale','🥔','بيع محصول']].map(([k,i,t])=>`<button class="btn ghost" data-a="fnew" data-v="${k}" style="flex-direction:column;padding:10px 4px;font-size:13px;line-height:1.3"><span style="font-size:22px">${i}</span>${t}</button>`).join('')}</div>
 <button class="btn pri wide mt" data-a="fnew" data-v="fcropf">${ic('plus')} زرعة جديدة</button>
 <div class="chips mt">${[['on','الشغالة'],['done','المنتهية'],['all','الكل']].map(([k,t])=>`<button class="chip ${f===k?'on':''}" data-a="fcf" data-v="${k}">${t}</button>`).join('')}</div>
 ${L.map(c=>{const s=cStats(c.id),p=mUSD(s.pr);return `<button class="li" data-a="open" data-v="fcrop" data-id="${c.id}"><span class="av">🌱</span><div class="gr"><b>${esc(c.name)}</b><small>${[c.land,c.area?fmt(c.area)+' '+(c.au||'دونم'):'',c.start?'من '+c.start:''].filter(Boolean).map(esc).join(' · ')}</small>${LK()?'':`<small>تكلفة ${mTxt(s.cost)} · مبيع ${mTxt(s.rev)}</small>`}</div>${LK()?'':s.n?prB(s.pr):'<span class="badge neu">جديدة</span>'}</button>`}).join('')||empty('box',f==='done'?'ما في زرعات منتهية':'ما في زرعات لهلأ','اكبس «زرعة جديدة» وسجّل البطاطا أو البطيخ أو أي زرعة، وكل شي بتصرفه عليها بيتجمّع بحسابها')}
 ${FM().length?`<h2 class="sec">آخر الحركات</h2>${movsOf(()=>true).slice(0,8).map(mLi).join('')}`:''}
 <div style="height:70px"></div></main>`+navBar()}

/* ===== صفحة الزرعة ===== */
P.fcrop=p=>{const c=crop(p.id);if(!c)return head('الزرعة','',true)+`<main class="main">${empty('box','الزرعة انحذفت','')}</main>`;
 const s=cStats(c.id),pu=mUSD(s.pr),area=+c.area||0,cats=Object.entries(s.cats).sort((a,b)=>mUSD(b[1])-mUSD(a[1])),mx=Math.max(1,...cats.map(x=>mUSD(x[1])));
 const ql=Object.entries(s.q).filter(x=>x[1]>0);
 const lk=LK();return head(c.name,lk?'':`<button class="ib" data-a="fnew" data-v="fcropf" data-id="${c.id}" aria-label="تعديل">${ic('edit')}</button>`,true)+`<main class="main">
 <div class="card"><div class="kv"><span>المحصول</span><b>${esc(c.kind||'—')}</b></div>${c.land?`<div class="kv"><span>الأرض</span><b>${esc(c.land)}</b></div>`:''}${area?`<div class="kv"><span>المساحة</span><b>${fmt(area)} ${esc(c.au||'دونم')}</b></div>`:''}<div class="kv"><span>من / لـ</span><b>${esc(c.start||'—')} ← ${esc(c.end||'—')}</b></div><div class="kv"><span>الحالة</span><b>${c.st==='done'?'منتهية':'شغالة'}</b></div></div>
 ${lk?lockCard('تكلفة الزرعة وربحها'):''}${lk?'':`<div class="g2 accg">${kpi('التكلفة',mK(s.cost))}${kpi('المبيعات',mK(s.rev))}</div><div class="card" style="text-align:center"><small style="color:var(--mut)">${pu<0?'الخسارة':'الربح'} بالدولار تقريباً</small><div style="font-size:24px;font-weight:900">${prK(s.pr)}</div></div>
 ${area||ql.length?`<div class="card"><h3>حسبة سريعة</h3>${area?`<div class="kv"><span>تكلفة الدونم</span><b class="num">${money(r2(mUSD(s.cost)/area,'USD'),'USD')}</b></div><div class="kv"><span>مبيع الدونم</span><b class="num">${money(r2(mUSD(s.rev)/area,'USD'),'USD')}</b></div>`:''}${ql.map(([u,q])=>`<div class="kv"><span>المباع</span><b class="num">${fmt(q)} ${esc(u)}</b></div>`+(u==='كغ'||u==='طن'?`<div class="kv"><span>تكلفة ${u==='طن'?'الطن':'الكيلو'} عليّ</span><b class="num">${money(r2(mUSD(s.cost)/q,'USD'),'USD')}</b></div>`:'')).join('')}<p class="note">الأرقام «بالدولار تقريباً» محسوبة على سعر الصرف الحالي.</p></div>`:''}`}
 <div class="g2 mt" style="grid-template-columns:repeat(4,minmax(0,1fr))">${[['fiss','📦','صرف مواد'],['fcost','💸','تكلفة'],['fwage','👷','أجرة عامل'],['fsale','🥔','بيع']].map(([k,i,t])=>`<button class="btn ghost" data-a="fnew" data-v="${k}" data-c="${c.id}" style="flex-direction:column;padding:10px 4px;font-size:13px"><span style="font-size:22px">${i}</span>${t}</button>`).join('')}</div>
 ${cats.length&&!lk?`<h2 class="sec">وين راحت التكاليف</h2><div class="card">${cats.map(([k,m])=>`<div style="margin:6px 0"><div class="kv" style="margin:0"><span>${esc(k)}</span><b class="num">${mTxt(m)}</b></div><div style="height:7px;border-radius:5px;background:var(--line);overflow:hidden"><div style="height:100%;width:${Math.round(mUSD(m)/mx*100)}%;background:var(--pri)"></div></div></div>`).join('')}</div>`:''}
 <h2 class="sec">حركات الزرعة <span class="cnt">${s.n}</span></h2>${movsOf(m=>m.cid===c.id).map(mLi).join('')||empty('list','ما في حركات لهلأ','اصرف سماد أو سجّل تكلفة أو بيع من الأزرار فوق')}
 ${lk?'':`<div class="g2 mt"><button class="btn ghost" data-a="fshare" data-id="${c.id}">${ic('wa')} مشاركة الحسبة</button><button class="btn ghost" data-a="fcropst" data-id="${c.id}">${c.st==='done'?'↩️ رجّعها شغالة':'✅ خلصت الزرعة'}</button></div>`}
 <div style="height:40px"></div></main>`};

/* ===== المستودع ===== */
function vFstor(){const q=(ui.fiq||'').trim(),vM=M0();let L=FI().slice();for(const i of L){const s=iStock(i.id);if(s.q>0)mAdd(vM,i.cur,s.q*s.c)}
 if(q)L=L.filter(i=>norm(i.name).includes(norm(q)));L.sort((a,b)=>a.name.localeCompare(b.name,'ar'));
 return head('المستودع',rateChip())+`<main class="main">${licBanner()}
 <div class="g2 accg">${kpi('عدد المواد',fmt(FI().length))}${LK()?'':kpi('قيمة المستودع',mK(vM))}</div>
 <div class="g2 mt"><button class="btn pri" data-a="fnew" data-v="fbuy">${ic('plus')} فاتورة شراء</button><button class="btn ghost" data-a="fnew" data-v="fiss">📦 صرف لزرعة</button></div>
 <button class="btn ghost wide mt" data-a="fnew" data-v="fitemf">${ic('plus')} مادة جديدة (سماد، دوا، بذار…)</button>
 <div class="srch mt">${ic('search')}<input data-i="fiq" placeholder="دوّر على مادة" value="${esc(q)}"></div>
 ${L.map(i=>{const s=iStock(i.id),lw=+i.min>0&&s.q<=+i.min;return `<button class="li" data-a="open" data-v="fitem" data-id="${i.id}"><span class="av">${i.cat==='أدوية زراعية'?'🧪':i.cat==='بذار وشتول'?'🌱':i.cat==='مازوت ومحروقات'?'⛽':'🧴'}</span><div class="gr"><b>${esc(i.name)}</b><small>${esc(i.cat||'')} · الكلفة ${money(r2(s.c,i.cur),i.cur)} لـ${esc(i.unit)}</small></div><span class="badge ${s.q<=0?'out':lw?'low':'ok'}">${fmt(s.q)} ${esc(i.unit)}</span></button>`}).join('')||empty('box','المستودع فاضي','ضيف المواد يلي عندك أو سجّل فاتورة شراء')}
 <div style="height:70px"></div></main>`+navBar()}
IN.fiq=v=>{ui.fiq=v;clearTimeout(ui.fiqT);ui.fiqT=setTimeout(()=>{render();const e=document.querySelector('[data-i=fiq]');if(e){e.focus();e.setSelectionRange(e.value.length,e.value.length)}},250)};
P.fitem=p=>{const i=item(p.id);if(!i)return head('المادة','',true)+`<main class="main">${empty('box','المادة انحذفت','')}</main>`;const s=iStock(i.id);
 const L=movsOf(m=>(m.k==='iss'&&m.iid===i.id)||(m.k==='buy'&&(m.lines||[]).some(l=>l.iid===i.id)));
 return head(i.name,LK()?'':`<button class="ib" data-a="fnew" data-v="fitemf" data-id="${i.id}" aria-label="تعديل">${ic('edit')}</button>`,true)+`<main class="main">
 <div class="g2 accg">${kpi('الموجود',fmt(s.q)+' '+esc(i.unit),s.q<=0)}${kpi('متوسط الكلفة',money(r2(s.c,i.cur),i.cur))}${kpi('القيمة',money(r2(Math.max(0,s.q)*s.c,i.cur),i.cur))}${kpi('التصنيف',esc(i.cat||'—'))}</div>
 <div class="g2 mt"><button class="btn pri" data-a="fnew" data-v="fiss" data-i="${i.id}">📦 صرف لزرعة</button><button class="btn ghost" data-a="fnew" data-v="fbuy" data-i="${i.id}">🧾 شراء</button></div>
 <h2 class="sec">حركات المادة</h2>${L.map(mLi).join('')||empty('list','ما في حركات','')}<div style="height:40px"></div></main>`};

/* ===== الحسابات (الناس) ===== */
function vFppl(){const f=ui.fpf||'all',q=(ui.fpq||'').trim(),pos=M0(),neg=M0();
 for(const p of FP()){const b=pBal(p.id);for(const c of CURS){if(b[c]>0)pos[c]+=b[c];else neg[c]-=b[c]}}
 let L=FP().filter(p=>f==='all'||p.role===f);if(q)L=L.filter(p=>norm(p.name).includes(norm(q))||String(p.phone||'').includes(q));
 L=L.map(p=>({p,b:pBal(p.id)})).sort((a,b)=>Math.abs(mUSD(b.b))-Math.abs(mUSD(a.b)));
 const roles=ROLES.filter(r=>FP().some(p=>p.role===r));
 return head('الحسابات',rateChip())+`<main class="main">${licBanner()}
 ${LK()?lockCard('أرصدة الناس'):`<div class="g2 accg">${kpi('إلنا عند الناس',mK(pos))}${kpi('علينا للناس',mK(neg),mUSD(neg)>0)}</div>`}
 <p class="note">كل شخص إلو حساب بالدولار وحساب بالسوري، وكل واحد بيضل بعملته.</p>
 <div class="g2 mt"><button class="btn pri" data-a="fnew" data-v="fperf">${ic('plus')} شخص جديد</button><button class="btn ghost" data-a="fnew" data-v="fcost" data-g="1">💸 مصروف عام</button></div>
 <div class="g2 mt"><button class="btn ghost" data-a="fnew" data-v="frcv">⬇️ قبضت من حدا</button><button class="btn ghost" data-a="fnew" data-v="fpay">⬆️ دفعت لحدا</button></div>
 <div class="srch mt">${ic('search')}<input data-i="fpq" placeholder="دوّر بالاسم أو الرقم" value="${esc(q)}"></div>
 ${roles.length>1?`<div class="chips mt">${[['all','الكل'],...roles.map(r=>[r,r])].map(([k,t])=>`<button class="chip ${f===k?'on':''}" data-a="fpf" data-v="${esc(k)}">${esc(t)}</button>`).join('')}</div>`:''}
 ${L.map(({p,b})=>`<button class="li" data-a="open" data-v="fper" data-id="${p.id}"><span class="av">${p.role==='عامل'||p.role==='ناطور'?'👷':p.role==='مورد'?'🏪':p.role==='مكتب بسوق الهال'?'🏬':'👤'}</span><div class="gr"><b>${esc(p.name)}</b><small>${esc(p.role||'')}${p.phone?' · '+esc(p.phone):''}</small></div><div style="text-align:end">${LK()?'':balTag(b)}</div></button>`).join('')||empty('users','ما في حدا لهلأ','ضيف التجار والموردين والعمال والناطور')}
 <div style="height:70px"></div></main>`+navBar()}
IN.fpq=v=>{ui.fpq=v;clearTimeout(ui.fpqT);ui.fpqT=setTimeout(()=>{render();const e=document.querySelector('[data-i=fpq]');if(e){e.focus();e.setSelectionRange(e.value.length,e.value.length)}},250)};
P.fper=p=>{const x=per(p.id);if(!x)return head('الحساب','',true)+`<main class="main">${empty('users','انحذف','')}</main>`;const b=pBal(x.id);
 const box=c=>{const v=b[c];return `<div class="card" style="margin:0;text-align:center"><small style="color:var(--mut)">حساب ${CN[c]}</small><div style="font-size:20px;font-weight:900;margin:4px 0;color:${v>0?'var(--low)':v<0?'var(--bad)':'var(--ok)'}">${money(r2(Math.abs(v),c),c)}</div><small>${v>0?'إلنا عنده':v<0?'إلو علينا':'خالص'}</small></div>`};
 const lk=LK();return head(x.name,lk?'':`<button class="ib" data-a="fnew" data-v="fperf" data-id="${x.id}" aria-label="تعديل">${ic('edit')}</button>`,true)+`<main class="main">
 <div class="card"><div class="kv"><span>الصفة</span><b>${esc(x.role||'—')}</b></div>${x.phone?`<div class="kv"><span>الرقم</span><b class="num">${esc(x.phone)}</b></div>`:''}${x.note?`<div class="kv"><span>ملاحظة</span><b>${esc(x.note)}</b></div>`:''}</div>
 ${lk?lockCard('حساب هالشخص'):`<div class="g2">${box('USD')}${box('SYP')}</div>`}
 <div class="g2 mt"><button class="btn pri" data-a="fnew" data-v="frcv" data-p="${x.id}">⬇️ قبضت منه</button><button class="btn ghost" data-a="fnew" data-v="fpay" data-p="${x.id}">⬆️ دفعتلو</button></div>
 <div class="g2 mt">${x.role==='عامل'||x.role==='ناطور'?`<button class="btn ghost" data-a="fnew" data-v="fwage" data-p="${x.id}">👷 أجرة / راتب</button>`:`<button class="btn ghost" data-a="fnew" data-v="fsale" data-p="${x.id}">🥔 بعتلو محصول</button>`}${lk?'':`<button class="btn ghost" data-a="fstmt" data-id="${x.id}">${ic('wa')} كشف حساب</button>`}</div>
 <h2 class="sec">الحركات</h2>${movsOf(m=>m.pid===x.id).map(mLi).join('')||empty('list','ما في حركات','')}<div style="height:40px"></div></main>`};

/* ===== التقارير ===== */
function vFrep(){if(LK())return head('التقارير','')+`<main class="main">${lockCard('التقارير والأرباح')}<div style="height:70px"></div></main>`+navBar();const pr=ui.fpr||'all',d=new Date();let st=0;if(pr==='m'){d.setDate(1);d.setHours(0,0,0,0);st=d.getTime()}else if(pr==='y'){d.setMonth(0,1);d.setHours(0,0,0,0);st=d.getTime()}
 const rows=FC().map(c=>({c,s:cStats(c.id,st)})).filter(x=>x.s.n),g=cStats('',st),T={cost:M0(),rev:M0()};
 for(const {s} of rows)for(const k of CURS){T.cost[k]+=s.cost[k];T.rev[k]+=s.rev[k]}
 const net=M0();for(const k of CURS)net[k]=T.rev[k]-T.cost[k]-g.cost[k];
 const vM=M0();for(const i of FI()){const s=iStock(i.id);if(s.q>0)mAdd(vM,i.cur,s.q*s.c)}
 const pos=M0(),neg=M0();for(const p of FP()){const b=pBal(p.id);for(const c of CURS){if(b[c]>0)pos[c]+=b[c];else neg[c]-=b[c]}}
 return head('التقارير',rateChip())+`<main class="main">${licBanner()}
 <div class="chips">${[['m','هالشهر'],['y','هالسنة'],['all','من الأول']].map(([k,t])=>`<button class="chip ${pr===k?'on':''}" data-a="fpr" data-v="${k}">${t}</button>`).join('')}</div>
 <div class="g2 accg">${kpi('مبيعات المحاصيل',mK(T.rev))}${kpi('تكاليف الزرعات',mK(T.cost))}${kpi('مصاريف عامة',mK(g.cost))}${kpi(mUSD(net)<0?'الصافي: خسارة (بالدولار تقريباً)':'الصافي (بالدولار تقريباً)',prK(net))}</div>
 <h2 class="sec">كل زرعة لحالها</h2>
 ${rows.map(({c,s})=>{const p=mUSD(s.pr);return `<button class="li" data-a="open" data-v="fcrop" data-id="${c.id}"><div class="gr"><b>${esc(c.name)}</b><small>تكلفة ${mTxt(s.cost)}</small><small>مبيع ${mTxt(s.rev)}</small></div>${prB(s.pr)}</button>`}).join('')||empty('chart','ما في حركات بهالفترة','')}
 <h2 class="sec">الوضع العام</h2><div class="card"><div class="kv"><span>قيمة المستودع</span><b class="num">${mTxt(vM)}</b></div><div class="kv"><span>إلنا عند الناس</span><b class="num">${mTxt(pos)}</b></div><div class="kv"><span>علينا للناس</span><b class="num">${mTxt(neg)}</b></div></div>
 <button class="btn ghost wide mt" data-a="frepwa">${ic('wa')} إرسال التقرير عالواتساب</button>
 <div style="height:70px"></div></main>`+navBar()}
window.vFarmTab=t=>t==='stor'?vFstor():t==='ppl'?vFppl():t==='frep'?vFrep():vFarm();
A.fcf=d=>{ui.fcf=d.v;render()};A.fpf=d=>{ui.fpf=d.v;render()};A.fpr=d=>{ui.fpr=d.v;render()};A.fgo=d=>{tab=d.v;render()};

/* ===== النماذج (sheets) — الحالة بـ ui.ff ===== */
const FF=()=>ui.ff||(ui.ff={});
IN.ff=(v,el)=>{FF()[el.dataset.k]=v;if(el.dataset.r)rTot()};
CH.ff=(v,el)=>{FF()[el.dataset.k]=v;render()};
A.ffset=d=>{FF()[d.k]=d.v;render()};
const inp=(k,label,o)=>{o=o||{};const v=FF()[k]==null?'':FF()[k];return `<label class="f"${o.st?` style="${o.st}"`:''}>${label}<input data-i="ff" data-k="${k}"${o.r?' data-r="1"':''} value="${esc(v)}"${o.num?' inputmode="decimal"':''}${o.date?' type="date"':''}${o.ph?` placeholder="${esc(o.ph)}"`:''}${o.list?` list="${o.list}"`:''}${o.focus?' data-focus':''}></label>`};
const sel=(k,label,opts,o)=>{o=o||{};const v=FF()[k]==null?'':FF()[k];return `<label class="f">${label}<select class="inp" data-c="ff" data-k="${k}">${o.blank?`<option value="">${o.blank}</option>`:''}${opts.map(([val,t])=>`<option value="${esc(val)}"${String(val)===String(v)?' selected':''}>${esc(t)}</option>`).join('')}</select></label>`};
const cropOpts=(g)=>(g?[['','عام (مو على زرعة)']]:[]).concat(FC().filter(c=>c.st!=='done'||c.id===FF().cid).map(c=>[c.id,c.name]));
const perOpts=f=>FP().filter(p=>!f||f(p)).sort((a,b)=>a.name.localeCompare(b.name,'ar')).map(p=>[p.id,p.name+(p.role?' ('+p.role+')':'')]);
const dl=(id,arr)=>`<datalist id="${id}">${arr.map(x=>`<option value="${esc(x)}">`).join('')}</datalist>`;
function rTot(){const f=FF();if(ui.fsheet==='fsale'){const t=r2(num(f.qty||0)*num(f.pr||0),f.cur);const e=document.getElementById('ftot');if(e)e.textContent=money(t,f.cur)}
 if(ui.fsheet==='fbuy'){let t=0;for(let i=0;i<(f.n||1);i++)t+=num(f['q'+i]||0)*num(f['p'+i]||0);const e=document.getElementById('ftot');if(e)e.textContent=money(r2(t,f.cur),f.cur)}
 if(ui.fsheet==='fiss'){const it=item(f.iid);const e=document.getElementById('ftot');if(e&&it){const s=iStock(it.id);e.textContent=money(r2(num(f.qty||0)*s.c,it.cur),it.cur)}}
 if(ui.fsheet==='fwage'&&f.days!==undefined&&f.rate!==undefined){const a=r2(num(f.days||0)*num(f.rate||0),f.cur);if(a>0){f.amt=String(a);const e=document.querySelector('[data-k=amt]');if(e)e.value=a}}}
A.fnew=d=>{if(d.id&&LK())return toast('التعديل بدو رمز المدير');const k=d.v;ui.fsheet=k;ui.ff={cur:defCur(),date:today()};const f=ui.ff;
 if(d.c)f.cid=d.c;if(d.p)f.pid=d.p;
 if(k==='fcropf'){if(d.id){const c=crop(d.id);Object.assign(f,{id:c.id,name:c.name,kind:c.kind||'',land:c.land||'',area:c.area||'',au:c.au||'دونم',start:c.start||'',end:c.end||'',note:c.note||''})}else Object.assign(f,{au:'دونم',start:today()})}
 if(k==='fitemf'){if(d.id){const i=item(d.id);Object.assign(f,{id:i.id,name:i.name,cat:i.cat,unit:i.unit,q0:i.q0||'',c0:i.c0||'',cur:i.cur,min:i.min||''})}else Object.assign(f,{cat:ICATS[0],unit:IUNITS[0]})}
 if(k==='fperf'){if(d.id){const p=per(d.id);Object.assign(f,{id:p.id,name:p.name,role:p.role,phone:p.phone||'',note:p.note||''})}else Object.assign(f,{role:ROLES[0],ob:'none'})}
 if(k==='fbuy'){f.n=1;if(d.i){f.i0=d.i;f.cur=(item(d.i)||{}).cur||f.cur}f.paid=''}
 if(k==='fiss'){if(d.i)f.iid=d.i}
 if(k==='fcost'){f.cat=CCATS[0];if(d.g)f.cid=''}
 if(k==='fwage'){f.cat='أجور عمال';f.days='';f.rate=''}
 if(k==='fsale'){f.unit='كغ';const c=f.cid&&crop(f.cid);if(c)f.prod=c.kind||c.name;f.paid=''}
 if(f.cid===undefined&&k!=='fcost'){const on=FC().filter(c=>c.st!=='done');if(on.length===1)f.cid=on[0].id}
 open(k,{},true)};

SH.fcropf=()=>{const f=FF();return `<h3>${f.id?'تعديل زرعة':'زرعة جديدة'}</h3>${inp('name','اسم الزرعة',{ph:'مثلاً: بطاطا ربيعية - أرض الوادي',focus:1})}
 ${inp('kind','المحصول',{ph:'بطاطا، بطيخ…',list:'fkinds'})}${dl('fkinds',KINDS)}${inp('land','الأرض / المكان (اختياري)',{ph:'مثلاً: أرض الطريق'})}
 <div class="g2">${inp('area','المساحة',{num:1,ph:'0'})}${sel('au','الوحدة',[['دونم','دونم'],['هكتار','هكتار'],['شجرة','شجرة']])}</div>
 <div class="g2">${inp('start','تاريخ البداية',{date:1})}${inp('end','القطاف المتوقع',{date:1})}</div>${inp('note','ملاحظات')}
 <button class="btn pri wide" data-a="fsavecrop">${ic('check')} حفظ</button>${f.id&&!FM().some(m=>m.cid===f.id)?`<button class="btn ghost bad wide mt" data-a="fdelcrop">${ic('trash')} حذف الزرعة</button>`:''}`};
A.fsavecrop=()=>{const f=FF(),n=(f.name||'').trim()||(f.kind||'').trim();if(!n)return toast('اكتب اسم الزرعة');const o={name:n,kind:(f.kind||'').trim(),land:f.land||'',area:num(f.area||0),au:f.au||'دونم',start:f.start||'',end:f.end||'',note:f.note||''};
 if(f.id)Object.assign(crop(f.id),o);else FC().push(Object.assign({id:uid(),t:Date.now(),st:'on'},o));flush();back();toast('انحفظت ✅')};
A.fdelcrop=()=>ask('حذف الزرعة؟','احذف',()=>{const i=FC().findIndex(c=>c.id===FF().id);if(i>=0)FC().splice(i,1);flush();back(null,2)});
A.fcropst=d=>{if(LK())return toast('بدها رمز المدير');const c=crop(d.id);c.st=c.st==='done'?'on':'done';flush();render();toast(c.st==='done'?'تسكّرت الزرعة، حسابها محفوظ':'رجعت شغالة')};

SH.fitemf=()=>{const f=FF();return `<h3>${f.id?'تعديل مادة':'مادة جديدة بالمستودع'}</h3>${inp('name','اسم المادة',{ph:'مثلاً: سماد يوريا 46%',focus:1})}
 <div class="g2">${sel('cat','التصنيف',ICATS.map(x=>[x,x]))}${sel('unit','الوحدة',IUNITS.map(x=>[x,x]))}</div>
 ${f.id?'':`<div class="g2">${inp('q0','الكمية الموجودة هلأ',{num:1,ph:'0'})}${inp('c0','كلفة الوحدة',{num:1,ph:'0'})}</div>`}
 <div class="opt"><div class="gr"><b>عملة الكلفة</b></div>${curSeg('cur',f.cur)}</div>
 ${inp('min','نبّهني إذا نزلت تحت (اختياري)',{num:1,ph:'0'})}
 <button class="btn pri wide" data-a="fsaveitem">${ic('check')} حفظ</button>${f.id&&!FM().some(m=>m.iid===f.id||(m.lines||[]).some(l=>l.iid===f.id))?`<button class="btn ghost bad wide mt" data-a="fdelitem">${ic('trash')} حذف المادة</button>`:''}`};
A.fsaveitem=()=>{const f=FF(),n=(f.name||'').trim();if(!n)return toast('اكتب اسم المادة');const o={name:n,cat:f.cat,unit:f.unit,cur:f.cur,min:num(f.min||0)};
 if(f.id)Object.assign(item(f.id),o);else FI().push(Object.assign({id:uid(),t:Date.now(),q0:num(f.q0||0),c0:num(f.c0||0)},o));flush();back();toast('انحفظت ✅')};
A.fdelitem=()=>ask('حذف المادة؟','احذف',()=>{const i=FI().findIndex(x=>x.id===FF().id);if(i>=0)FI().splice(i,1);flush();back(null,2)});

SH.fperf=()=>{const f=FF();return `<h3>${f.id?'تعديل':'شخص جديد'}</h3>${inp('name','الاسم',{ph:'مثلاً: أبو خالد - سوق الهال',focus:1})}${sel('role','الصفة',ROLES.map(x=>[x,x]))}
 ${inp('phone','رقم التلفون (اختياري)',{num:1,ph:'09xxxxxxxx'})}${inp('note','ملاحظة (اختياري)',{ph:'مثلاً: أجرته 100$ بالشهر'})}
 ${f.id?'':`<div class="opt"><div class="gr"><b>في حساب قديم بينكم؟</b></div><div class="seg">${[['none','لا'],['in','إلنا عنده'],['out','إلو علينا']].map(([k,t])=>`<button class="${f.ob===k?'on':''}" data-a="ffset" data-k="ob" data-v="${k}">${t}</button>`).join('')}</div></div>
 ${f.ob&&f.ob!=='none'?`<div class="g2">${inp('obu','بالدولار',{num:1,ph:'0'})}${inp('obs','بالسوري',{num:1,ph:'0'})}</div>`:''}`}
 <button class="btn pri wide" data-a="fsaveper">${ic('check')} حفظ</button>${f.id&&!FM().some(m=>m.pid===f.id)?`<button class="btn ghost bad wide mt" data-a="fdelper">${ic('trash')} حذف</button>`:''}`};
A.fsaveper=()=>{const f=FF(),n=(f.name||'').trim();if(!n)return toast('اكتب الاسم');const o={name:n,role:f.role,phone:toLatin(f.phone||'').trim(),note:f.note||''};
 if(f.id){Object.assign(per(f.id),o);flush();back();return}
 const p=Object.assign({id:uid(),t:Date.now()},o);FP().push(p);
 if(f.ob==='in'||f.ob==='out'){const sg=f.ob==='in'?1:-1;for(const [k,c] of [['obu','USD'],['obs','SYP']]){const a=num(f[k]||0);if(a>0)FM().push({id:uid(),t:Date.now(),k:'adj',pid:p.id,amt:sg*a,cur:c,note:'حساب قديم'})}}
 flush();back();toast('انضاف ✅')};
A.fdelper=()=>ask('حذف هالشخص؟','احذف',()=>{const i=FP().findIndex(x=>x.id===FF().id);if(i>=0)FP().splice(i,1);flush();back(null,2)});

/* شراء للمستودع */
SH.fbuy=()=>{const f=FF(),n=f.n||1,its=FI().slice().sort((a,b)=>a.name.localeCompare(b.name,'ar'));
 if(!its.length)return `<h3>فاتورة شراء</h3>${empty('box','ما في مواد بالمستودع','ضيف المادة أول (سماد، دوا…) وبعدين سجّل الفاتورة')}<button class="btn pri wide" data-a="fnew" data-v="fitemf">${ic('plus')} مادة جديدة</button>`;
 let tot=0;for(let i=0;i<n;i++)tot+=num(f['q'+i]||0)*num(f['p'+i]||0);
 return `<h3>🧾 فاتورة شراء للمستودع</h3>${sel('pid','من مين (المورد)',perOpts(),{blank:'— بدون اسم (كاش) —'})}
 <div class="opt"><div class="gr"><b>عملة الفاتورة</b></div>${curSeg('cur',f.cur)}</div>
 ${Array.from({length:n},(_,i)=>`<div class="card" style="padding:10px;margin:6px 0">${sel('i'+i,'المادة',its.map(x=>[x.id,x.name+' ('+x.unit+')']),{blank:'— اختار —'})}<div class="g2">${inp('q'+i,'الكمية',{num:1,ph:'0',r:1})}${inp('p'+i,'سعر الوحدة',{num:1,ph:'0',r:1})}</div></div>`).join('')}
 <div class="g2"><button class="btn ghost" data-a="fbline" data-v="1">${ic('plus')} سطر كمان</button>${n>1?`<button class="btn ghost" data-a="fbline" data-v="-1">${ic('minus')} شيل سطر</button>`:''}</div>
 <div class="kv mt"><span>المجموع</span><b class="num" id="ftot">${money(r2(tot,f.cur),f.cur)}</b></div>
 ${inp('paid','قديش دفعت هلأ؟ (فاضي = كلها)',{num:1,ph:'كل المبلغ'})}${inp('date','التاريخ',{date:1})}${inp('note','ملاحظة')}
 <button class="btn pri wide" data-a="fsavebuy">${ic('check')} حفظ الفاتورة</button>`};
A.fbline=d=>{const f=FF();f.n=Math.max(1,(f.n||1)+(+d.v));render()};
A.fsavebuy=()=>{const f=FF(),lines=[];for(let i=0;i<(f.n||1);i++){const iid=f['i'+i],q=num(f['q'+i]||0),p=num(f['p'+i]||0);if(iid&&q>0)lines.push({iid,qty:q,pr:p})}
 if(!lines.length)return toast('اختار مادة واكتب الكمية');const amt=r2(lines.reduce((a,l)=>a+l.qty*l.pr,0),f.cur),paid=String(f.paid||'').trim()===''?amt:Math.min(amt,num(f.paid));
 if(!f.pid&&paid<amt)return toast('إذا ما دفعت كلها لازم تختار المورد');
 FM().push({id:uid(),t:pT(f.date),k:'buy',pid:f.pid||'',lines,amt,cur:f.cur,paid,note:f.note||''});flush();back();toast('انحفظت وزاد المستودع ✅')};

/* صرف من المستودع لزرعة */
SH.fiss=()=>{const f=FF(),its=FI().filter(i=>iStock(i.id).q>0||i.id===f.iid).sort((a,b)=>a.name.localeCompare(b.name,'ar'));
 if(!FC().length)return `<h3>صرف من المستودع</h3>${empty('box','ما في زرعات','ضيف زرعة أول')}<button class="btn pri wide" data-a="fnew" data-v="fcropf">${ic('plus')} زرعة جديدة</button>`;
 const it=item(f.iid),s=it?iStock(it.id):null;
 return `<h3>📦 صرف من المستودع لزرعة</h3>${sel('cid','على أي زرعة',cropOpts(),{blank:'— اختار الزرعة —'})}
 ${sel('iid','شو صرفت',its.map(x=>{const st=iStock(x.id);return [x.id,`${x.name} — موجود ${fmt(st.q)} ${x.unit}`]}),{blank:'— اختار المادة —'})}
 ${inp('qty','الكمية'+(it?' ('+it.unit+')':''),{num:1,ph:'0',r:1})}
 ${it?`<div class="kv"><span>كلفتها على الزرعة</span><b class="num" id="ftot">${money(r2(num(f.qty||0)*s.c,it.cur),it.cur)}</b></div><p class="note">محسوبة على متوسط سعر الشراء: ${money(r2(s.c,it.cur),it.cur)} لـ${esc(it.unit)}</p>`:''}
 ${inp('date','التاريخ',{date:1})}${inp('note','ملاحظة',{ph:'مثلاً: رشة تانية'})}
 <button class="btn pri wide" data-a="fsaveiss">${ic('check')} صرف</button>`};
A.fsaveiss=()=>{const f=FF(),it=item(f.iid),q=num(f.qty||0);if(!f.cid)return toast('اختار الزرعة');if(!it)return toast('اختار المادة');if(!(q>0))return toast('اكتب الكمية');
 const s=iStock(it.id),go=()=>{FM().push({id:uid(),t:pT(f.date),k:'iss',cid:f.cid,iid:it.id,qty:q,unitc:s.c,amt:r2(q*s.c,it.cur),cur:it.cur,note:f.note||''});flush();back();toast('انصرفت وانحسبت على الزرعة ✅')};
 if(q>s.q+1e-9)return ask(`الموجود ${fmt(s.q)} ${it.unit} بس. بدك تكمّل وتصير الكمية بالسالب؟`,'كمّل',go);go()};

/* تكلفة مباشرة */
SH.fcost=()=>{const f=FF();return `<h3>💸 تكلفة ${f.cid===''?'عامة':'على زرعة'}</h3>${sel('cid','على أي زرعة',cropOpts(true))}
 ${sel('cat','نوع التكلفة',(f.cid===''?['إيجار','كهربا','مازوت','سيارة وتصليح','هاتف وإنترنت','ضيافة','أخرى']:CCATS).map(x=>[x,x]))}
 <div class="g2">${inp('amt','المبلغ',{num:1,ph:'0',focus:1})}<div><div class="f">العملة</div>${curSeg('cur',f.cur)}</div></div>
 ${sel('pid','على حساب حدا؟ (اختياري)',perOpts(),{blank:'— لا، دفعتها كاش —'})}
 ${f.pid?inp('paid','قديش دفعتلو هلأ؟ (فاضي = ولا شي)',{num:1,ph:'0'}):''}
 ${inp('date','التاريخ',{date:1})}${inp('note','تفاصيل',{ph:'مثلاً: نقلة سماد بالتراكتور'})}
 <button class="btn pri wide" data-a="fsavecost">${ic('check')} حفظ</button>`};
A.fsavecost=()=>{const f=FF(),a=num(f.amt||0);if(!(a>0))return toast('اكتب المبلغ');if(f.cid===undefined)f.cid='';
 const paid=f.pid?Math.min(a,num(f.paid||0)):a;FM().push({id:uid(),t:pT(f.date),k:'cost',cid:f.cid||'',cat:f.cat,amt:r2(a,f.cur),cur:f.cur,pid:f.pid||'',paid,note:f.note||''});flush();back();toast('انحفظت ✅')};

/* أجرة عامل / راتب ناطور */
SH.fwage=()=>{const f=FF(),ws=perOpts(p=>p.role==='عامل'||p.role==='ناطور');return `<h3>👷 أجرة عامل / راتب ناطور</h3>
 ${ws.length?sel('pid','مين',ws,{blank:'— اختار —'}):`<p class="note">ما في عمال مسجلين. ضيفهن من «الحسابات» ← شخص جديد (الصفة عامل أو ناطور).</p>`}
 ${sel('cid','على أي زرعة',cropOpts(true))}
 <div class="opt"><div class="gr"><b>الأجرة بأي عملة؟</b><small>كل عامل بيصير إلو حساب بالدولار وحساب بالسوري</small></div>${curSeg('cur',f.cur)}</div>
 <div class="g2">${inp('days','عدد الأيام (اختياري)',{num:1,ph:'0',r:1})}${inp('rate','يومية (اختياري)',{num:1,ph:'0',r:1})}</div>
 ${inp('amt','المبلغ الكلي',{num:1,ph:'0'})}${inp('paid','قديش دفعتلو هلأ؟ (فاضي = ولا شي)',{num:1,ph:'0'})}
 ${inp('date','التاريخ',{date:1})}${inp('note','تفاصيل',{ph:'مثلاً: قطاف 3 أيام / راتب شهر 12'})}
 <button class="btn pri wide" data-a="fsavewage">${ic('check')} حفظ</button>`};
A.fsavewage=()=>{const f=FF(),a=num(f.amt||0)||r2(num(f.days||0)*num(f.rate||0),f.cur);if(!f.pid)return toast('اختار العامل');if(!(a>0))return toast('اكتب المبلغ');
 const r=per(f.pid);FM().push({id:uid(),t:pT(f.date),k:'cost',cid:f.cid||'',cat:r&&r.role==='ناطور'?'نطارة':'أجور عمال',amt:r2(a,f.cur),cur:f.cur,pid:f.pid,paid:Math.min(a,num(f.paid||0)),days:num(f.days||0),note:f.note||''});flush();back();toast('انحفظت ✅')};

/* بيع محصول */
SH.fsale=()=>{const f=FF(),t=r2(num(f.qty||0)*num(f.pr||0),f.cur);return `<h3>🥔 بيع محصول</h3>${sel('cid','من أي زرعة',cropOpts(),{blank:'— اختار الزرعة —'})}
 ${sel('pid','لمين (التاجر / المكتب)',perOpts(),{blank:'— زبون كاش بدون اسم —'})}
 ${inp('prod','شو بعت',{ph:'بطاطا، بطيخ…',list:'fkinds'})}${dl('fkinds',KINDS)}
 <div class="g2">${inp('qty','الكمية',{num:1,ph:'0',r:1})}${sel('unit','الوحدة',SUNITS.map(x=>[x,x]))}</div>
 <div class="g2">${inp('pr','سعر الوحدة',{num:1,ph:'0',r:1})}<div><div class="f">العملة</div>${curSeg('cur',f.cur)}</div></div>
 <div class="kv"><span>المجموع</span><b class="num" id="ftot">${money(t,f.cur)}</b></div>
 ${inp('com','كمسيون سوق الهال / عمولة (اختياري)',{num:1,ph:'0'})}
 ${inp('paid','قديش قبضت هلأ؟ (فاضي = كلها)',{num:1,ph:'كل المبلغ'})}${inp('date','التاريخ',{date:1})}${inp('note','ملاحظة')}
 <button class="btn pri wide" data-a="fsavesale">${ic('check')} حفظ البيعة</button>`};
A.fsavesale=()=>{const f=FF(),q=num(f.qty||0),pr=num(f.pr||0);if(!f.cid)return toast('اختار الزرعة');if(!(q>0&&pr>0))return toast('اكتب الكمية والسعر');
 const amt=r2(q*pr,f.cur),paid=String(f.paid||'').trim()===''?amt:Math.min(amt,num(f.paid));if(!f.pid&&paid<amt)return toast('إذا ما قبضت كلها لازم تختار التاجر');
 FM().push({id:uid(),t:pT(f.date),k:'sale',cid:f.cid,pid:f.pid||'',prod:(f.prod||'').trim()||((crop(f.cid)||{}).kind||'محصول'),qty:q,unit:f.unit,pr,amt,cur:f.cur,paid,com:r2(num(f.com||0),f.cur),note:f.note||''});flush();back();toast('انحفظت البيعة ✅')};

/* قبض ودفع */
const payForm=k=>{const f=FF(),b=f.pid?pBal(f.pid):null;return `<h3>${k==='frcv'?'⬇️ قبضت من حدا':'⬆️ دفعت لحدا'}</h3>${sel('pid','مين',perOpts(),{blank:'— اختار —'})}
 ${b&&!LK()?`<p class="note">حسابه هلأ: ${balTag(b)}</p>`:''}
 <div class="g2">${inp('amt','المبلغ',{num:1,ph:'0',focus:1})}<div><div class="f">العملة</div>${curSeg('cur',f.cur)}</div></div>
 ${inp('date','التاريخ',{date:1})}${inp('note','ملاحظة')}<button class="btn pri wide" data-a="fsavepay" data-v="${k}">${ic('check')} حفظ</button>`};
SH.frcv=()=>payForm('frcv');SH.fpay=()=>payForm('fpay');
A.fsavepay=d=>{const f=FF(),a=num(f.amt||0);if(!f.pid)return toast('اختار الشخص');if(!(a>0))return toast('اكتب المبلغ');
 FM().push({id:uid(),t:pT(f.date),k:d.v==='frcv'?'rcv':'pay',pid:f.pid,amt:r2(a,f.cur),cur:f.cur,note:f.note||''});flush();back();toast('انحفظت ✅')};

/* تفاصيل حركة + حذف */
A.fmov=d=>open('fmovv',{id:d.id},true);
SH.fmovv=p=>{const m=FM().find(x=>x.id===p.id);if(!m)return '<p>انحذفت</p>';const [a,b,v]=mDesc(m);
 return `<h3>${a}</h3><div class="card"><div class="kv"><span>المبلغ</span><b class="num">${v}</b></div><div class="kv"><span>التاريخ</span><b>${dt(m.t)}</b></div>${b?`<p class="note">${b}</p>`:''}${m.note?`<p class="note">${esc(m.note)}</p>`:''}</div>
 <button class="btn ghost bad wide" data-a="fdelmov" data-id="${m.id}">${ic('trash')} حذف الحركة</button><p class="note">الحذف بيرجّع كل شي متل ما كان (المستودع والحسابات وكلفة الزرعة).</p>`};
A.fdelmov=d=>guardPin(()=>ask('حذف هالحركة؟','احذف',()=>{const i=FM().findIndex(x=>x.id===d.id);if(i>=0){logA('حذف حركة زراعية: '+mDesc(FM()[i])[0].replace(/<[^>]+>/g,''));FM().splice(i,1)}flush();back()}));

/* واتساب: كشف حساب، حسبة زرعة، تقرير */
const plain=s=>String(s).replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const shop=()=>S().store||S().shop||'';
A.fstmt=d=>{if(LK())return toast('بدها رمز المدير');const x=per(d.id),b=pBal(x.id),L=movsOf(m=>m.pid===x.id).slice(0,25).reverse();
 const bl=c=>b[c]>0?`إلنا عندك ${plain(money(r2(b[c],c),c))}`:b[c]<0?`إلك علينا ${plain(money(r2(-b[c],c),c))}`:`خالص`;
 const t=`كشف حساب: ${x.name}\n${shop()}\n\n${L.map(m=>{const [a,s,v]=mDesc(m);return `• ${dt(m.t)} ${plain(a)}: ${plain(v)}`}).join('\n')}\n\nحساب الدولار: ${bl('USD')}\nحساب السوري: ${bl('SYP')}`;
 openWA(x.phone||'',t)};
A.fshare=d=>{if(LK())return toast('بدها رمز المدير');const c=crop(d.id),s=cStats(c.id);const t=`حسبة زرعة: ${c.name}\n${c.area?`المساحة: ${fmt(c.area)} ${c.au||'دونم'}\n`:''}\nالتكاليف:\n${Object.entries(s.cats).map(([k,m])=>`• ${k}: ${plain(mTxt(m))}`).join('\n')}\n\nمجموع التكلفة: ${plain(mTxt(s.cost))}\nالمبيعات: ${plain(mTxt(s.rev))}\n${mUSD(s.pr)<0?'الخسارة':'الربح'} بالدولار تقريباً: ${plain(money(r2(Math.abs(mUSD(s.pr)),'USD'),'USD'))}`;openWA('',t)};
A.frepwa=()=>{if(LK())return toast('بدها رمز المدير');const rows=FC().map(c=>({c,s:cStats(c.id)})).filter(x=>x.s.n);const t=`تقرير المشاريع الزراعية\n${shop()}\n\n${rows.map(({c,s})=>`• ${c.name}: تكلفة ${plain(mTxt(s.cost))}، مبيع ${plain(mTxt(s.rev))}، ${mUSD(s.pr)<0?'خسارة':'ربح'} ≈ ${plain(money(r2(Math.abs(mUSD(s.pr)),'USD'),'USD'))}`).join('\n')}`;openWA(S().ownerWa||'',t)};

/* ===== الإعدادات ===== */
{const f=setView;setView=function(){const h=f(),c=card('🌾 إعدادات النظام الزراعي','',`<div class="opt"><div class="gr"><b>العملة الافتراضية للحركات</b><small>بتقدر تغيّرها بكل حركة</small></div>${CURS.map(()=>'').join('')}<div class="seg">${CURS.map(c=>`<button class="${defCur()===c?'on':''}" data-a="ffcur" data-v="${c}">${c==='USD'?'$':'ل.س'}</button>`).join('')}</div></div>
 <div class="g2 mt"><button class="btn ghost" data-a="fdemo">تعبئة بيانات تجريبية</button><button class="btn ghost bad" data-a="fdemox">مسح التجريبي</button></div>`);
 const mk='<div class="card"><h3>الدعم الفني</h3>';return h.includes(mk)?h.replace(mk,c+mk):h+c}}
A.ffcur=d=>{S().fcur=d.v;flush();render()};

/* ===== بيانات تجريبية ===== */
A.fdemo=()=>ask('تعبئة زرعتين تجريبيتين مع مستودع وتجار وعمال للعرض؟ (بتنمسح بكبسة من الإعدادات)','عبّي',()=>{const D=864e5,t0=Date.now(),sy=v=>Math.round(v*(S().rate||130)),d=n=>t0-n*D,mk=o=>Object.assign({id:uid(),demo:1,t:t0},o);
 const P1=mk({name:'أبو خالد - سوق الهال',role:'مكتب بسوق الهال',phone:'0933112233'}),P2=mk({name:'مؤسسة الحقل للأسمدة',role:'مورد',phone:'0944556677'}),P3=mk({name:'أبو علي الناطور',role:'ناطور',phone:'0955667788',note:'راتبه 100$ بالشهر'}),P4=mk({name:'ورشة أبو محمود',role:'عامل',phone:'0966778899',note:'يومية العامل '+fmt(sy(5))+' ل.س'}),P5=mk({name:'تاجر الخضرة أبو سامر',role:'تاجر / زبون',phone:'0988990011'});
 FP().push(P1,P2,P3,P4,P5);
 const C1=mk({name:'بطاطا ربيعية - أرض الوادي',kind:'بطاطا',land:'أرض الوادي',area:30,au:'دونم',start:isoD(d(110)),end:isoD(t0+10*D),st:'on'}),C2=mk({name:'بطيخ - أرض الطريق',kind:'بطيخ',land:'أرض الطريق',area:20,au:'دونم',start:isoD(d(80)),end:isoD(t0+30*D),st:'on'});FC().push(C1,C2);
 const I1=mk({name:'سماد يوريا 46%',cat:'سماد',unit:'كيس',cur:'USD',q0:10,c0:28,min:5}),I2=mk({name:'سماد NPK 20-20-20',cat:'سماد',unit:'كيس',cur:'USD',q0:0,c0:0,min:3}),I3=mk({name:'مبيد فطري',cat:'أدوية زراعية',unit:'عبوة',cur:'USD',q0:6,c0:12,min:2}),I4=mk({name:'بذار بطاطا هولندي',cat:'بذار وشتول',unit:'طن',cur:'USD',q0:0,c0:0}),I5=mk({name:'مازوت',cat:'مازوت ومحروقات',unit:'ليتر',cur:'SYP',q0:200,c0:Math.round(0.85*(S().rate||130)),min:50});FI().push(I1,I2,I3,I4,I5);
 const M=o=>FM().push(Object.assign({id:uid(),demo:1},o));
 M({t:d(115),k:'buy',pid:P2.id,lines:[{iid:I4.id,qty:6,pr:650},{iid:I2.id,qty:40,pr:32}],amt:5180,cur:'USD',paid:3000,note:'بذار وسماد الموسم'});
 M({t:d(108),k:'iss',cid:C1.id,iid:I4.id,qty:6,unitc:650,amt:3900,cur:'USD'});
 M({t:d(105),k:'cost',cid:C1.id,cat:'حراثة وتجهيز أرض',amt:600,cur:'USD',pid:'',paid:600,note:'فلاحة وتنعيم'});
 M({t:d(100),k:'iss',cid:C1.id,iid:I2.id,qty:20,unitc:32,amt:640,cur:'USD'});
 M({t:d(85),k:'iss',cid:C2.id,iid:I2.id,qty:12,unitc:32,amt:384,cur:'USD'});
 M({t:d(84),k:'cost',cid:C2.id,cat:'بذار وشتول',amt:900,cur:'USD',pid:'',paid:900,note:'شتول بطيخ مطعّم'});
 M({t:d(70),k:'iss',cid:C1.id,iid:I3.id,qty:3,unitc:12,amt:36,cur:'USD'});
 M({t:d(60),k:'iss',cid:C1.id,iid:I5.id,qty:120,unitc:Math.round(0.85*(S().rate||130)),amt:120*Math.round(0.85*(S().rate||130)),cur:'SYP',note:'سقاية'});
 M({t:d(55),k:'cost',cid:C1.id,cat:'أجور عمال',amt:sy(250),cur:'SYP',pid:P4.id,paid:sy(150),days:50,note:'تعشيب ورش'});
 M({t:d(40),k:'cost',cid:C2.id,cat:'مرشات ورش',amt:250,cur:'USD',pid:'',paid:250,note:'مرشات تنقيط'});
 for(const n of [3,2,1])M({t:d(n*30),k:'cost',cid:'',cat:'نطارة',amt:100,cur:'USD',pid:P3.id,paid:n>1?100:0,note:'راتب شهر'});
 M({t:d(12),k:'cost',cid:C1.id,cat:'قطاف وتعبئة',amt:sy(180),cur:'SYP',pid:P4.id,paid:0,days:36,note:'قطاف'});
 M({t:d(10),k:'cost',cid:C1.id,cat:'نقل',amt:sy(75),cur:'SYP',pid:'',paid:sy(75),note:'نقل لسوق الهال'});
 M({t:d(10),k:'sale',cid:C1.id,pid:P1.id,prod:'بطاطا',qty:42000,unit:'كغ',pr:0.2,amt:8400,cur:'USD',paid:5000,com:420});
 M({t:d(4),k:'sale',cid:C1.id,pid:P5.id,prod:'بطاطا',qty:12000,unit:'كغ',pr:0.22,amt:2640,cur:'USD',paid:2640,com:0});
 M({t:d(3),k:'buy',pid:P2.id,lines:[{iid:I1.id,qty:10,pr:27}],amt:270,cur:'USD',paid:0});
 M({t:d(2),k:'pay',pid:P2.id,amt:1000,cur:'USD',note:'دفعة على الحساب'});
 flush();tab='farm';render();toast('تعبّى التجريبي ✅')});
A.fdemox=()=>ask('مسح كل البيانات التجريبية؟','امسح',()=>{for(const k of ['fcrops','fitems','fppl','fmov'])DB[k]=(DB[k]||[]).filter(x=>!x.demo);flush();render();toast('انمسح ✅')});
}
/* نهاية p39.js */
