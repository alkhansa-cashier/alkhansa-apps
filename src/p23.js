/* ============ p23: الزبائن والديون (تطبيق ديون كامل) + دفع جزئي واضح + لوحة الصيدلية الجديدة ============ */
/* أرصدة كل عملة لحالها: الدين بالدولار بيضل دولار والسوري سوري */
function rCur(v,c){return c==='USD'?Math.round(v*100)/100:Math.round(v)}
function netM(m){m={USD:rCur(m.USD||0,'USD'),SYP:rCur(m.SYP||0,'SYP')};if(Math.abs(m.USD)<0.01)m.USD=0;if(Math.abs(m.SYP)<1)m.SYP=0;
 if(m.USD&&m.SYP&&Math.sign(m.USD)!==Math.sign(m.SYP)){if(Math.abs(conv(m.USD,'USD','SYP'))>=Math.abs(m.SYP)){m.USD=rCur(m.USD+conv(m.SYP,'SYP','USD'),'USD');m.SYP=0}else{m.SYP=rCur(m.SYP+conv(m.USD,'USD','SYP'),'SYP');m.USD=0}}
 if(Math.abs(m.USD)<0.01)m.USD=0;if(Math.abs(m.SYP)<1)m.SYP=0;return m}
function sumCurM(list,fa,fc){const m={USD:0,SYP:0};for(const x of list){const c=fc(x)==='USD'?'USD':'SYP';m[c]+=+fa(x)||0}return m}
function balC(cid){return netM(sumCurM(DB.ledger.filter(l=>l.cid===cid),l=>l.amt,l=>l.cur))}
function bTxt(m,abs){const l=['USD','SYP'].filter(c=>m[c]).map(c=>money(abs?Math.abs(m[c]):m[c],c));return l.length?l.join(' + '):'0'}
function bSign(m){return m.USD>0||m.SYP>0?1:m.USD<0||m.SYP<0?-1:0}
window.balC=balC;
if(!LITE){
const K23={};
const D23=864e5,day0=()=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime()};
const cv=(a,c)=>conv(a,c||S().cur,S().cur);
const ago=t=>{if(!t)return '';const d=Math.floor((day0()-new Date(t).setHours(0,0,0,0))/D23);return d<=0?'اليوم':d===1?'مبارح':d<30?'من '+d+' يوم':d<365?'من '+Math.floor(d/30)+' شهر':'من سنة وأكتر'};
const AVC=['#2B6CB0','#2F855A','#B7791F','#C53030','#6B46C1','#00838F','#D53F8C','#4A5568'];
const avc=n=>{let h=0;for(const ch of String(n||''))h=(h*31+ch.charCodeAt(0))%997;return AVC[h%AVC.length]};
const av=(n,sz)=>`<span class="k23av" style="background:${avc(n)};${sz?`width:${sz}px;height:${sz}px;font-size:${Math.round(sz*.42)}px`:''}">${esc((n||'?').trim()[0]||'?')}</span>`;
const otherCur=()=>S().cur==='USD'?'SYP':'USD';
const both=a=>`${money(a)}<small class="k23alt">≈ ${money(otherCur()==='USD'?Math.round(conv(a,S().cur,'USD')*100)/100:Math.round(conv(a,S().cur,'SYP')),otherCur())}</small>`;
/* معلومات الزبون */
function cInfo(c){const led=DB.ledger.filter(l=>l.cid===c.id),bc=balC(c.id),b=bSign(bc)*Math.abs(balance(c.id))||0,last=led.reduce((m,l)=>Math.max(m,l.t||0),0),
 pays=led.filter(l=>l.amt<0),lastPay=pays.reduce((m,l)=>l.t>(m?m.t:0)?l:m,null),firstOpen=b>0?led.filter(l=>l.amt>0).reduce((m,l)=>Math.min(m,l.t||Infinity),Infinity):0;
 const late=b>0&&Date.now()-Math.max(lastPay?lastPay.t:0,0)>30*D23&&Date.now()-firstOpen>30*D23;return {led,b,bc,last,lastPay,late}}
/* ستايل */
(function(){if(document.getElementById('k23css'))return;const st=document.createElement('style');st.id='k23css';st.textContent=`
.k23av{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:50%;color:#fff;font-weight:800;font-size:18px;flex:none}
.k23alt{display:block;font-size:11px;color:var(--mut);font-weight:600;margin-top:2px}
.k23hero{background:linear-gradient(135deg,#14233F,#24406E);color:#fff;border-radius:20px;padding:16px;margin-bottom:12px;box-shadow:0 8px 24px rgba(20,35,63,.25)}
.k23hero small{color:#C9D3E6}.k23hero .k23alt{color:#AFC0DD}
.k23hero .k23big{font-size:28px;font-weight:900;margin:2px 0;color:#F2A71B}
.k23row{display:flex;gap:8px;margin-top:12px}.k23row>div{flex:1;background:rgba(255,255,255,.09);border-radius:12px;padding:8px 6px;text-align:center}
.k23row b{display:block;font-size:16px}.k23row small{font-size:11px}
.k23chips{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;scrollbar-width:none}.k23chips::-webkit-scrollbar{display:none}
.k23chips button{flex:none;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:20px;padding:6px 12px;font:inherit;font-size:13px;font-weight:700}
.k23chips button.on{background:var(--pri);color:var(--onpri);border-color:var(--pri)}
.k23c{display:flex;align-items:center;gap:10px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:10px 12px;margin-bottom:8px;width:100%;text-align:right;font:inherit;color:inherit}
.k23c .gr{flex:1;min-width:0}.k23c .gr b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.k23c .gr small{color:var(--mut);font-size:12px}
.k23c .amt{text-align:left;font-weight:800}.k23c .amt.bad{color:var(--bad)}.k23c .amt.ok{color:var(--ok)}
.k23pill{display:inline-block;font-size:10.5px;font-weight:800;border-radius:10px;padding:1px 7px;margin-inline-start:4px;vertical-align:middle}
.k23pill.late{background:var(--badbg);color:var(--bad)}.k23pill.acc{background:var(--lowbg);color:var(--low)}.k23pill.cr{background:var(--okbg);color:var(--ok)}
.k23wa{width:36px;height:36px;border-radius:50%;border:0;background:#25D366;color:#fff;display:inline-flex;align-items:center;justify-content:center;flex:none}
.k23wa .ic{width:18px;height:18px;fill:#fff}
.k23acts{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0 4px}
.k23acts button{border:0;border-radius:14px;padding:10px 2px;font:inherit;font-size:12px;font-weight:800;display:flex;flex-direction:column;align-items:center;gap:4px;background:rgba(255,255,255,.12);color:#fff}
.k23acts button .ic{width:22px;height:22px;fill:currentColor}.k23acts button:disabled{opacity:.4}
.k23acts button.wa{background:#25D366}.k23acts button.gold{background:#F2A71B;color:#1B1403}
.k23mv{display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid var(--line);background:var(--card);width:100%;text-align:right;font:inherit;color:inherit;border-inline:0;border-top:0}
.k23mv .dot{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none;font-size:16px}
.k23mv .dot.d{background:var(--badbg)}.k23mv .dot.p{background:var(--okbg)}
.k23mv .gr{flex:1;min-width:0}.k23mv .gr small{color:var(--mut);font-size:11.5px}
.k23mv .lt{text-align:left}.k23mv .lt small{display:block;color:var(--mut);font-size:11px}
.k23list{border:1px solid var(--line);border-radius:16px;overflow:hidden;margin-bottom:12px}
.k23st{width:100%;border-collapse:collapse;font-size:12px;background:var(--card)}.k23st th{background:var(--soft);padding:6px;text-align:right}.k23st td{padding:6px;border-bottom:1px solid var(--line)}
.k23st td.n{text-align:left;font-variant-numeric:tabular-nums;white-space:nowrap}
.k23tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
.k23tile{border:0;border-radius:16px;padding:12px;text-align:right;font:inherit;display:flex;align-items:center;gap:10px}
.k23tile .n{font-size:24px;font-weight:900;line-height:1}.k23tile small{display:block;font-size:12px;font-weight:700;margin-top:3px}
.k23tile .e{font-size:24px}
.k23grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px}
.k23grid button{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:16px;padding:10px 2px;font:inherit;font-size:11.5px;font-weight:800;display:flex;flex-direction:column;align-items:center;gap:6px;line-height:1.3}
.k23grid .ci{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:20px}
.k23bars{display:flex;align-items:flex-end;gap:5px;height:46px;margin-top:10px}
.k23bars div{flex:1;background:rgba(242,167,27,.45);border-radius:4px 4px 0 0;min-height:3px}.k23bars div.t{background:#F2A71B}
.k23bl{display:flex;gap:5px}.k23bl span{flex:1;text-align:center;font-size:9.5px;color:#AFC0DD}
.k23srch{display:flex;align-items:center;gap:8px;background:var(--card);border:1.5px solid var(--line);border-radius:14px;padding:4px 12px;margin-bottom:12px}
.k23srch input{flex:1;border:0;background:transparent;font:inherit;padding:8px 0;color:inherit;outline:0}
.k23exp{display:flex;align-items:center;gap:10px;padding:9px 12px;border-bottom:1px solid var(--line);background:var(--card);width:100%;font:inherit;color:inherit;border-inline:0;border-top:0;text-align:right}
.k23exp .gr{flex:1;min-width:0}.k23exp small{color:var(--mut);font-size:11.5px}
.k23d{border-radius:10px;padding:3px 8px;font-size:11.5px;font-weight:800;white-space:nowrap}
.k23sec{display:flex;justify-content:space-between;align-items:center;margin:14px 2px 6px}.k23sec b{font-size:15px}.k23sec button{border:0;background:none;color:var(--mut);font:inherit;font-size:12.5px;font-weight:700}
`;document.head.appendChild(st)})();

/* ===================== قائمة الزبائن ===================== */
const CF=[['all','الكل'],['debt','عليهم دين'],['late','متأخرين'],['acc','على الحساب'],['cr','إلهم رصيد']];
function custRows(){const q=norm(ui.cq||''),f=ui.cf23||'all',so=ui.cs23||'amt';
 let l=DB.customers.filter(c=>!q||norm(c.name).includes(q)||(c.phone||'').includes(q)||toLatin(c.phone||'').includes(toLatin(q))).map(c=>({c,...cInfo(c)}));
 if(f==='debt')l=l.filter(x=>x.b>0);else if(f==='late')l=l.filter(x=>x.late);else if(f==='acc')l=l.filter(x=>x.c.acc);else if(f==='cr')l=l.filter(x=>x.b<0);
 l.sort(so==='name'?(a,z)=>a.c.name.localeCompare(z.c.name,'ar'):so==='last'?(a,z)=>z.last-a.last:(a,z)=>z.b-a.b||a.c.name.localeCompare(z.c.name,'ar'));
 if(!l.length)return empty('users',DB.customers.length?'ما في زبون مطابق':'ما في زباين لسّا','ضيف زبون لتسجّل عليه الديون وتتابعها');
 return l.map(({c,b,bc,last,late})=>`<div style="display:flex;gap:8px;align-items:center"><button class="k23c" data-a="cust" data-id="${c.id}">${av(c.name)}<div class="gr"><b>${esc(c.name)}${late?'<span class="k23pill late">متأخر</span>':''}${c.acc?'<span class="k23pill acc">على الحساب</span>':''}</b><small>${esc(c.phone||'بدون رقم')}${last?' · آخر حركة '+ago(last):''}</small></div>
 <div class="amt ${b>0?'bad':'ok'}">${b>0?bTxt(bc).replace(' + ','<br>'):b<0?'<small style="font-size:10.5px">إلو</small> '+bTxt(bc,1).replace(' + ','<br>'):'<span style="font-size:12px">✓ خالص</span>'}</div></button>${b>0&&c.phone?`<button class="k23wa" data-a="remind" data-id="${c.id}" aria-label="تذكير واتساب">${ic('wa')}</button>`:''}</div>`).join('')}
vCust=function(){const all=DB.customers.map(c=>({c,...cInfo(c)})),deb=all.filter(x=>x.b>0),tot=roundM(deb.reduce((s,x)=>s+x.b,0)),m0=new Date();m0.setDate(1);m0.setHours(0,0,0,0);
 const totM=netM(sumCurM(deb,x=>0,x=>'')),gotM=sumCurM(DB.ledger.filter(l=>l.amt<0&&l.t>=m0.getTime()),l=>-l.amt,l=>l.cur);deb.forEach(x=>{totM.USD=rCur(totM.USD+Math.max(0,x.bc.USD),'USD');totM.SYP=rCur(totM.SYP+Math.max(0,x.bc.SYP),'SYP')});
 const got=roundM(DB.ledger.filter(l=>l.amt<0&&l.t>=m0.getTime()).reduce((s,l)=>s-cv(l.amt,l.cur),0)),late=all.filter(x=>x.late).length,f=ui.cf23||'all',cnt={all:all.length,debt:deb.length,late,acc:all.filter(x=>x.c.acc).length,cr:all.filter(x=>x.b<0).length};
 return head('الزبائن والديون','')+`<main class="main"><div class="k23hero"><small>مجموع الديون اللي إلنا عند الزباين</small><div class="k23big">${bTxt(totM)}</div>${totM.USD&&totM.SYP?`<small class="k23alt">المجموع ≈ ${money(tot)}</small>`:''}
 <div class="k23row"><div><b>${deb.length}</b><small>زبون عليه دين</small></div><div><b>${late}</b><small>متأخر +30 يوم</small></div><div><b style="font-size:13px">${bTxt(netM(gotM)).replace(' + ','<br>')}</b><small>انقبض هالشهر</small></div></div></div>
 <div class="k23srch">${ic('search')}<input data-i="custq" value="${esc(ui.cq||'')}" placeholder="ابحث باسم الزبون أو رقمو…"></div>
 <div class="k23chips">${CF.filter(([k])=>k==='all'||cnt[k]).map(([k,t])=>`<button class="${f===k?'on':''}" data-a="cf23" data-v="${k}">${t} (${cnt[k]})</button>`).join('')}</div>
 <div style="display:flex;justify-content:space-between;align-items:center;margin:0 2px 8px"><small style="color:var(--mut)">ترتيب:</small>${seg('cs23',ui.cs23||'amt',[['amt','الأعلى دين'],['last','آخر حركة'],['name','الاسم']])}</div>
 <div id="custlist">${custRows()}</div><div style="height:80px"></div></main><button class="fab" data-a="newcust">${ic('plus')} زبون جديد</button>`+navBar()};
IN.custq=v=>{ui.cq=v;const e=$('#custlist');if(e)e.innerHTML=custRows()};
A.cf23=d=>{ui.cf23=d.v;render()};A.cs23=d=>{ui.cs23=d.v;render()};

/* ===================== صفحة الزبون ===================== */
const mvIcon=l=>l.amt<0?'💵':l.sid?'🧾':'📒';
function stmtRows(c){const led=DB.ledger.filter(l=>l.cid===c.id).sort((a,z)=>a.t-z.t);const m={USD:0,SYP:0};return led.map(l=>{m[l.cur==='USD'?'USD':'SYP']+=l.amt;return {l,run:bTxt(netM(m))}})}
function stmtText(c){const r=stmtRows(c),bc=balC(c.id);
 return `📋 كشف حساب: ${c.name}\n${S().store||''}\n────────────\n`+r.slice(-25).map(({l,run})=>`${new Date(l.t).toLocaleDateString('en-GB')} | ${l.note||(l.amt<0?'دفعة':'دين')} | ${l.amt>0?'+':'−'}${money(Math.abs(l.amt),l.cur)} | الرصيد ${run}`).join('\n')+`\n────────────\n${bSign(bc)<0?'إلكم عندنا رصيد: '+bTxt(bc,1):'الرصيد المستحق: '+bTxt(bSign(bc)>0?bc:{USD:0,SYP:0})}\nشكراً لتعاملكم 🌷`}
P.cust=p=>{const c=custById(p.id);if(!c)return head('زبون','',true)+'<main class="main"></main>';const {led,b,bc,lastPay,late}=cInfo(c),t=ui.ct23||'mv';
 const sales=DB.sales.filter(s=>s.cid===c.id&&!s.refunded).sort((a,z)=>z.t-a.t),buyM=sumCurM(sales,x=>x.total,x=>x.cur),paidM=sumCurM(led.filter(l=>l.amt<0).map(l=>({a:-l.amt,c:l.cur})).concat(sales.map(x=>({a:x.paid||0,c:x.cur}))),x=>x.a,x=>x.c),buy=roundM(sales.reduce((s,x)=>s+cv(x.total,x.cur),0)),paidAll=roundM(led.filter(l=>l.amt<0).reduce((s,l)=>s-cv(l.amt,l.cur),0)+sales.reduce((s,x)=>s+cv(x.paid||0,x.cur),0));
 const rows=stmtRows(c),rmap={};rows.forEach(r=>rmap[r.l.id]=r.run);
 const mv=led.slice().sort((a,z)=>z.t-a.t);
 return head(c.name,`<button class="ib" data-a="editcust" data-id="${c.id}" aria-label="تعديل">${ic('edit')}</button>`,true)+`<main class="main">
 <div class="k23hero"><div style="display:flex;align-items:center;gap:12px">${av(c.name,52)}<div style="flex:1;min-width:0"><b style="font-size:18px">${esc(c.name)}</b>${late?'<span class="k23pill late">متأخر</span>':''}${c.acc?'<span class="k23pill acc">على الحساب</span>':''}<small style="display:block">${c.phone?`<a href="tel:${esc(c.phone)}" style="color:#C9D3E6">📞 ${esc(c.phone)}</a>`:'بدون رقم هاتف'}</small></div></div>
 <div style="text-align:center;margin-top:12px"><small>${b<0?'إلو عندنا رصيد':'الرصيد المستحق عليه'}</small><div class="k23big">${b?bTxt(bc,1).replace(' + ','<br>'):money(0)}</div><small>${lastPay?`آخر دفعة: ${money(-lastPay.amt,lastPay.cur)} · ${ago(lastPay.t)}`:'ما دفع ولا دفعة لسّا'}</small></div>
 <div class="k23acts"><button class="gold" data-a="opensheet" data-v="paydebt" data-id="${c.id}" ${b>0?'':'disabled'}>${ic('money')}قبض دفعة</button><button data-a="opensheet" data-v="mdebt" data-id="${c.id}">${ic('plus')}دين جديد</button><button class="wa" data-a="remind" data-id="${c.id}" ${b>0?'':'disabled'}>${ic('wa')}تذكير</button><button data-a="stmt23" data-id="${c.id}">${ic('share')}كشف حساب</button></div>
 <div class="k23row"><div><b style="font-size:13px">${bTxt(buyM).replace(' + ','<br>')}</b><small>مجموع مشترياتو</small></div><div><b>${sales.length}</b><small>فاتورة</small></div><div><b style="font-size:13px">${bTxt(paidM).replace(' + ','<br>')}</b><small>مجموع اللي دفعو</small></div></div></div>
 <div class="k23chips">${[['mv','الحركات ('+led.length+')'],['inv','الفواتير ('+sales.length+')'],['st','كشف الحساب']].map(([k,x])=>`<button class="${t===k?'on':''}" data-a="ct23" data-v="${k}">${x}</button>`).join('')}</div>
 ${t==='mv'?(mv.length?`<div class="k23list">${mv.map(l=>`<${l.sid&&!/^(op|xt)$/.test(l.sid)?`button data-a="sale" data-id="${l.sid}"`:'div'} class="k23mv"><span class="dot ${l.amt<0?'p':'d'}">${mvIcon(l)}</span><div class="gr"><b style="font-size:13.5px">${esc(l.note||(l.amt<0?'دفعة':'دين'))}</b><small>${dt(l.t)}${l.by?' · '+esc(l.by):''}</small></div><div class="lt"><b class="num" style="color:var(--${l.amt>0?'bad':'ok'})">${l.amt>0?'+':'−'} ${money(Math.abs(l.amt),l.cur)}</b><small>الرصيد ${rmap[l.id]||money(0)}</small></div></${l.sid&&!/^(op|xt)$/.test(l.sid)?'button':'div'}>`).join('')}</div>`:empty('money','ما في حركات لسّا','لما تبيعو بالدين أو تسجّل دين يدوي، بيطلع هون'))
 :t==='inv'?(sales.length?`<div class="k23list">${sales.map(s=>`<button class="k23mv" data-a="sale" data-id="${s.id}"><span class="dot ${s.remaining>0?'d':'p'}">🧾</span><div class="gr"><b style="font-size:13.5px">فاتورة #${s.no} · ${(s.items||[]).length} صنف</b><small>${dt(s.t)}</small></div><div class="lt"><b class="num">${money(s.total,s.cur)}</b>${s.remaining>0?`<small style="color:var(--bad)">باقي ${money(s.remaining,s.cur)}</small>`:'<small style="color:var(--ok)">مدفوعة ✓</small>'}</div></button>`).join('')}</div>`:empty('table','ما في فواتير باسمو'))
 :`<div class="k23list"><table class="k23st"><tr><th>التاريخ</th><th>البيان</th><th>عليه</th><th>دفع</th><th>الرصيد</th></tr>${rows.map(({l,run})=>`<tr><td class="n">${new Date(l.t).toLocaleDateString('en-GB')}</td><td>${esc(l.note||'')}</td><td class="n" style="color:var(--bad)">${l.amt>0?money(l.amt,l.cur):''}</td><td class="n" style="color:var(--ok)">${l.amt<0?money(-l.amt,l.cur):''}</td><td class="n"><b>${run}</b></td></tr>`).join('')||'<tr><td colspan="5" style="text-align:center">ما في حركات</td></tr>'}</table></div>
 <button class="btn wa wide" data-a="stmt23" data-id="${c.id}">${ic('wa')} إرسال الكشف واتساب</button>`}
 <div class="card mt">${opt('زبون على الحساب','مكاتب السيارات والزبائن الدايمين: كل فاتورة إلو بتنسجّل دين لحالها',sw(!!c.acc,'custacc',c.id))}</div>
 <button class="btn ghost bad wide mt" data-a="delcust" data-id="${c.id}">${ic('trash')} حذف الزبون</button><div style="height:30px"></div></main>`};
A.ct23=d=>{ui.ct23=d.v;render()};
A.stmt23=d=>{const c=custById(d.id);if(!c)return;openWA(c.phone,stmtText(c))};
A.remind=d=>{const c=custById(d.id);if(!c)return;openWA(c.phone,`مرحباً ${c.name}،\nنذكّركم بأن المبلغ المتبقي عليكم لدى ${S().store||'متجرنا'} هو ${bTxt(balC(c.id))}.\nشكراً لكم.`)};
/* لما تفتح زبون جديد ارجع لتبويب الحركات */
{const f=A.cust;if(typeof f==='function')A.cust=(d,el,e)=>{ui.ct23='mv';return f(d,el,e)}}

/* ===================== دفع جزئي واضح: جزء هلّق والباقي دين ===================== */
if(typeof SH.pay==='function'){
{const f=SH.pay;SH.pay=p=>{let h=f(p);const m=ui.pay&&ui.pay.method;
 h=h.replace('data-v="debt">📒 دين</button>','data-v="debt">📒 دين / جزء</button>');
 if(m==='debt'){const t=payTotal();
  h=h.replace('<label class="f">دفعة مقدّمة (إذا دفع شي هلأ)<input id="paid"','<label class="f">قديش دفع هلّق؟ <small style="color:var(--mut)">(والباقي بينسجّل دين عليه)</small><input id="paid"');
  h=h.replace(/(<input id="paid"[^>]*><\/label>)/,`$1<div class="k23chips">${[['0','ولا شي'],['.25','ربع'],['.5','نص'],['.75','تلت أرباع']].map(([v,x])=>`<button data-a="ppart" data-v="${v}">${x}${+v?' · '+money(roundM(t*v)):''}</button>`).join('')}</div>`)}
 else if((m==='cash'||m==='sham'||m==='mix')&&h.includes('data-v="debt"'))h=h.replace(/(data-v="debt">📒 دين \/ جزء<\/button><\/div>(?:<\/div>)?)/,`$1<div class="note" style="margin:-4px 0 8px">💡 دفع قسم والباقي دين؟ اكبس <b>«📒 دين / جزء»</b></div>`);
 return h}}
A.ppart=d=>{const e=$('#paid');if(!e)return;const v=roundM(payTotal()*(+d.v||0));e.value=v;ui.pay.paid=v;e.dispatchEvent(new Event('input',{bubbles:true}));const r=$('#rem');if(r)r.textContent=remText()};
}

/* ===================== الصيدلية: لوحة جديدة ===================== */
if(typeof PHARM!=='undefined'&&PHARM){
const todayS=()=>{const t0=day0();return DB.sales.filter(s=>s.t>=t0&&!s.refunded)};
const sProfit=s=>{let p=0;for(const i of s.items||[])p+=((+i.price||0)-(+i.cost||0))*(+i.qty||0);return cv(p-(+s.disc||0),s.cur)};
const dBadge=d=>d<0?`<span class="k23d" style="background:var(--badbg);color:var(--bad)">منتهي</span>`:`<span class="k23d" style="background:${d<=30?'var(--badbg)':'var(--lowbg)'};color:${d<=30?'var(--bad)':'var(--low)'}">${d===0?'اليوم':'باقي '+d+' يوم'}</span>`;
vPhx=function(){if(!DB.batches)DB.batches=[];const s=S(),ex=DB.batches.filter(b=>b.qty>0&&b.exp),expd=ex.filter(b=>daysTo(b.exp)<0),soon=ex.filter(b=>daysTo(b.exp)>=0&&daysTo(b.exp)<=(+s.expD||90)),low=DB.products.filter(p=>p.track&&p.stock<=(+p.min||s.lowAt||5)),reqs=(DB.reqs||[]).filter(r=>!r.done).length;
 const ts=todayS(),tot=roundM(ts.reduce((a,x)=>a+cv(x.total,x.cur),0)),prof=roundM(ts.reduce((a,x)=>a+sProfit(x),0)),see=typeof seeStats!=='function'||seeStats(),debt=roundM(DB.customers.reduce((a,c)=>a+Math.max(0,balance(c.id)),0));
 const t0=day0(),days=[...Array(7)].map((_,i)=>{const st=t0-(6-i)*D23;return roundM(DB.sales.filter(x=>x.t>=st&&x.t<st+D23&&!x.refunded).reduce((a,x)=>a+cv(x.total,x.cur),0))}),mx=Math.max(1,...days),DN=['أحد','اتنين','تلاتا','أربعا','خميس','جمعة','سبت'];
 const wk={};for(const x of DB.sales)if(x.t>=t0-6*D23&&!x.refunded)for(const i of x.items||[])if(i.pid)wk[i.pid]=(wk[i.pid]||0)+(+i.qty||0);
 const top=Object.entries(wk).sort((a,z)=>z[1]-a[1]).slice(0,5).map(([id,q])=>({p:prodById(id),q})).filter(x=>x.p);
 const near=ex.slice().sort((a,z)=>(a.exp||'').localeCompare(z.exp||'')).slice(0,5);
 const hr=new Date().getHours(),hi=hr<12?'صباح الخير':hr<18?'نهارك سعيد':'مسا الخير';
 const tiles=[['expiry','⛔',expd.length,'أدوية منتهية','var(--badbg)','var(--bad)'],['expiry','⏳',soon.length,'قريبة الانتهاء','var(--lowbg)','var(--low)'],['short','📉',low.length,'نواقص','var(--soft)','var(--ink)'],['reqs','🙋',reqs,'طلبات زباين','var(--okbg)','var(--ok)']];
 const G=[['pos','🛒','بيع جديد','#FFEFD2'],['alts','🔎','البدائل','#E3EEFF'],['expiry','📅','الصلاحيات','#FBE3DF'],['short','📦','النواقص والطلبيات','#E8E2FA'],['rx','📝','الوصفات','#DDF3E8'],['meds','💊','بطاقات الأدوية','#E0F4F7'],['reqs','🙋','طلبات الزباين','#FDE6F1'],['cust','👥','الزباين والديون','#EDF1F6']];
 return head(s.store||'الصيدلية',rateChip())+`<main class="main">${licBanner()}
 <div class="k23hero"><small>${hi} 👋 · ${new Date().toLocaleDateString('ar-SY',{weekday:'long',day:'numeric',month:'long'})}</small>
 <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:6px"><div><small>مبيعات اليوم</small><div class="k23big" style="font-size:26px">${money(tot)}</div></div><div style="text-align:left"><small>${ts.length} فاتورة</small></div></div>
 <div class="k23bars">${days.map((v,i)=>`<div class="${i===6?'t':''}" style="height:${Math.max(6,Math.round(v/mx*100))}%"></div>`).join('')}</div><div class="k23bl">${days.map((_,i)=>`<span>${i===6?'اليوم':DN[new Date(t0-(6-i)*D23).getDay()]}</span>`).join('')}</div>
 <div class="k23row"><div><b style="font-size:14px">${see?money(prof):'•••'}</b><small>ربح اليوم</small></div><div><b style="font-size:14px">${money(debt)}</b><small>ديون الزباين</small></div><div><b>${DB.products.length}</b><small>صنف دوا</small></div></div></div>
 <div class="k23srch">${ic('search')}<input id="phq" placeholder="دوّر على دوا بالاسم التجاري أو العلمي…" onkeydown="if(event.key==='Enter')__k23.phgo()"><button class="btn sm pri" data-a="phgo">بحث</button></div>
 <div class="k23tiles">${tiles.map(([k,e,n,x,bg,fg])=>`<button class="k23tile" style="background:${bg};color:${fg}" data-a="open" data-v="${k}"><span class="e">${e}</span><div><div class="n">${n}</div><small>${x}</small></div></button>`).join('')}</div>
 <div class="k23grid">${G.map(([k,e,x,bg])=>`<button data-a="${k==='pos'||k==='cust'?'phtab':'open'}" data-v="${k}"><span class="ci" style="background:${bg}">${e}</span>${x}</button>`).join('')}</div>
 <div class="k23sec"><b>⏳ أقرب الأدوية للانتهاء</b><button data-a="open" data-v="expiry">الكل ‹</button></div>
 ${near.length?`<div class="k23list">${near.map(b=>{const p=prodById(b.pid),d=daysTo(b.exp);return `<button class="k23exp" data-a="opensheet" data-v="medform" data-id="${b.pid}"><span style="font-size:20px">💊</span><div class="gr"><b style="font-size:13.5px">${esc(p?p.name:'—')}</b><small>${p&&p.sci?'<bdi dir="ltr">'+esc(p.sci)+'</bdi> · ':''}${fmt(b.qty)} علبة · <bdi>${esc(b.exp)}</bdi></small></div>${dBadge(d)}</button>`}).join('')}</div>`:`<div class="card note" style="text-align:center">ما في أدوية عليها تاريخ انتهاء. ضيف الدفعات من المشتريات أو من بطاقة الدوا.</div>`}
 ${top.length?`<div class="k23sec"><b>🔥 الأكثر مبيعاً هالأسبوع</b></div><div class="k23list">${top.map((x,i)=>`<button class="k23exp" data-a="opensheet" data-v="medform" data-id="${x.p.id}"><span class="k23av" style="width:30px;height:30px;font-size:13px;background:${['#F2A71B','#8A9BB8','#C08457','#4A5568','#4A5568'][i]}">${i+1}</span><div class="gr"><b style="font-size:13.5px">${esc(x.p.name)}</b><small><bdi dir="ltr">${esc(x.p.sci||x.p.cat||'')}</bdi></small></div><b class="num">${fmt(x.q)} علبة</b></button>`).join('')}</div>`:''}
 <div style="height:80px"></div></main>`+navBar()};
A.phgo=()=>{const e=$('#phq'),v=e?e.value.trim():'';ui.aq=v;open('alts');setTimeout(()=>{try{A.aqgo&&A.aqgo()}catch(_){}},30)};
A.phtab=d=>home(d.v);
window.__k23={phgo:()=>A.phgo()};
/* بيانات تجريبية للصيدلية: أدوية حقيقية مع أسماء علمية ودفعات وتواريخ */
if(EDITION==='pharm'&&typeof DEMO_P!=='undefined'){
const PH=[['بنادول 500 ملغ 24 حبة',45,32,'مسكنات','Paracetamol 500mg','GSK','حب'],['سيتامول 500 ملغ',25,16,'مسكنات','Paracetamol 500mg','ابن حيان','حب'],['فيفادول شراب أطفال',35,24,'مسكنات','Paracetamol 120mg/5ml','آسيا','شراب'],
 ['بروفين 400 ملغ',40,28,'مسكنات','Ibuprofen 400mg','أوبري','حب'],['أوغمنتين 1 غ',190,145,'صادات','Amoxicillin + Clavulanate 1g','GSK','حب',1],['أموكسيل 500 ملغ',85,60,'صادات','Amoxicillin 500mg','الفارس','كبسول',1],
 ['زيثرومكس 500 ملغ',150,110,'صادات','Azithromycin 500mg','فايزر','حب',1],['أوميبرازول 20 ملغ',60,40,'هضمية','Omeprazole 20mg','ابن الهيثم','كبسول'],['غافيسكون شراب',95,70,'هضمية','Sodium alginate','ريكيت','شراب'],
 ['كونكور 5 ملغ',110,80,'قلبية وضغط','Bisoprolol 5mg','ميرك','حب',1],['نورفاسك 5 ملغ',95,68,'قلبية وضغط','Amlodipine 5mg','فايزر','حب',1],['غلوكوفاج 850 ملغ',70,50,'سكري','Metformin 850mg','ميرك','حب',1],
 ['كلاريتين 10 ملغ',65,45,'تحسس','Loratadine 10mg','باير','حب'],['فيتامين C فوار 1000',55,38,'فيتامينات','Ascorbic acid 1000mg','بيروكا','فوار'],['أوميغا 3 كبسول',150,105,'فيتامينات','Omega-3','نيتشرز','كبسول'],
 ['فولتارين جل',80,56,'مراهم','Diclofenac gel 1%','نوفارتس','جل'],['بيبانثين مرهم',75,52,'مراهم','Dexpanthenol 5%','باير','مرهم'],['بخاخ فنتولين',120,88,'تنفسية','Salbutamol 100mcg','GSK','بخاخ',1],
 ['حليب أطفال 400 غ',260,215,'أطفال','Infant formula','نان','علبة'],['كمامات طبية 50 قطعة',60,35,'مستلزمات','—','محلي','علبة']];
DEMO_P.length=0;PH.forEach(x=>DEMO_P.push([x[0],x[1],x[2],x[3]]));
{const f=seed;seed=function(k){f(k);if(k==='rest')return;DB.products=[];DB.cats=[];demoSeed();const iso=d=>{const x=new Date(Date.now()+d*D23);return x.toISOString().slice(0,10)};if(!DB.batches)DB.batches=[];
 DB.products.forEach((p,i)=>{const m=PH.find(x=>x[0]===p.name);if(!m)return;p.sci=m[4];p.co=m[5];p.form=m[6];if(m[7])p.rx=1;p.min=5;
  const dd=i===3?-12:i===7?18:i===12?45:i===5?70:200+((i*97)%500);const q1=i===3?2:Math.max(1,Math.round(p.stock*(i%3===0?.4:1))),q2=p.stock-(i===3?0:q1);
  if(i===3)p.stock+=2;DB.batches.push({id:uid(),pid:p.id,lot:'L'+(2400+i*13),exp:iso(dd),qty:q1,t:Date.now(),d:1});if(q2>0)DB.batches.push({id:uid(),pid:p.id,lot:'L'+(2600+i*17),exp:iso(dd+220),qty:q2,t:Date.now(),d:1})});
 const SN=['مستودع الشفاء للأدوية','شركة ابن حيان (مندوب)','مستودع الرازي'];(DB.suppliers||[]).filter(s=>s.d).forEach((s,i)=>{if(SN[i])s.name=SN[i]});
 if(!DB.reqs)DB.reqs=[];flush()}}
{const f=demoClear;demoClear=function(){f();if(DB.batches)DB.batches=DB.batches.filter(b=>!b.d);flush()}}
}
}
}
