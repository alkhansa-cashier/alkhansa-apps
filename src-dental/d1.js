'use strict';
/* ============ d1: الأساس ============ */
const APPNAME='الخنساء لعيادات الأسنان',KEY='kh_dental2',OLDK='kh_pro_dental',DAY=864e5;
const KHB={v:parseInt('__KHV__',10)||0,f:'__KHF__',k:'__KHK__'};
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const lat=s=>String(s==null?'':s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/٫/g,'.').replace(/[٬،]/g,',');
const num=v=>{const n=parseFloat(lat(v).replace(/,/g,'').replace(/[^\d.\-]/g,''));return isFinite(n)?n:0};
const r2=v=>Math.round((+v||0)*100)/100,rc=(v,c)=>c==='D'?r2(v):Math.round(+v||0);
const fmt=n=>r2(n).toLocaleString('en-US',{maximumFractionDigits:2});
const CUR={S:'ل.س',D:'$'},fm=(v,c)=>c==='D'?`<bdi dir="ltr">${v<0?'-':''}$${fmt(Math.abs(v))}</bdi>`:`<bdi>${fmt(v)} ل.س</bdi>`,fmT=(v,c)=>c==='D'?`\u2066${v<0?'-':''}$${fmt(Math.abs(v))}\u2069`:`${fmt(v)} ل.س`;
const add=(o,c,v)=>{c=c||S().cur;o[c]=rc((o[c]||0)+v,c);return o},mb0=o=>!(o.S||o.D);
const mb=(o,z)=>{const l=[];if(o.D)l.push(fm(o.D,'D'));if(o.S)l.push(fm(o.S,'S'));return l.join(' <span class="mut">و</span> ')||(z!=null?z:fm(0,S().cur))};
const mbT=o=>{const l=[];if(o.D)l.push(fmT(o.D,'D'));if(o.S)l.push(fmT(o.S,'S'));return l.join(' و ')||fmT(0,S().cur)};
const p2=n=>String(n).padStart(2,'0'),iso=t=>{const d=new Date(t);return `${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`},hm=t=>{const d=new Date(t);return `${d.getHours()}:${p2(d.getMinutes())}`};
const DN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],day0=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()},addD=(t,n)=>{const d=new Date(t);d.setDate(d.getDate()+n);return d.getTime()};
const h12=t=>{const d=new Date(t),h=d.getHours();return `${h%12||12}:${p2(d.getMinutes())}`},ap12=t=>new Date(t).getHours()<12?'ص':'م',dfull=t=>`${DN[new Date(t).getDay()]} ${new Date(t).getDate()}/${new Date(t).getMonth()+1}`;
const dAgo=t=>{const n=Math.round((day0(Date.now())-day0(t))/DAY);return n===0?'اليوم':n===1?'مبارح':n===-1?'بكرا':n===2?'من يومين':n>2&&n<11?`من ${n} أيام`:iso(t)};
const cnt=(n,o,w,p)=>n===1?o:n===2?w:n>2&&n<11?`${n} ${p}`:`${n} ${o}`;
const IC={home:'M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z',cal:'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4',users:'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 4.5a3.3 3.3 0 010 6.300M17.500 14.500c2.200.700 3.500 2.700 3.500 5.500',bell:'M6 16V11a6 6 0 0112 0v5l1.500 2h-15zM10 21h4',lab:'M10 3h4M11 3v6l-6 10a1.300 1.300 0 001 2h12a1.300 1.300 0 001-2l-6-10V3M8 15h8',cash:'M3 7h18v11H3zM12 15a2.500 2.500 0 100-5 2.500 2.500 0 000 5zM6.500 12.500h.01M17.500 12.500h.01',box:'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',set:'M12 15a3 3 0 100-6 3 3 0 000 6zM12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M5.600 18.400l1.800-1.800M16.600 7.400l1.800-1.800',plus:'M12 5v14M5 12h14',srch:'M11 18a7 7 0 100-14 7 7 0 000 14zM16.500 16.500L21 21',x:'M6 6l12 12M18 6L6 18',back:'M9 5l7 7-7 7',ok:'M5 12.500l4.500 4.500L19 7.500',tel:'M6 3h3.500l1.500 5-2.200 1.500a12 12 0 005.700 5.700L16 13l5 1.500V18a3 3 0 01-3 3C10.500 21 3 13.500 3 6a3 3 0 013-3z',wa:'M4 20l1.300-4A8 8 0 1112 20a8 8 0 01-4-1zM9 9c0 3.500 2.500 6 6 6l1-1.800-2.200-1-1 1a5 5 0 01-2-2l1-1-1-2.200z',print:'M7 9V4h10v5M7 17H4v-7h16v7h-3M7 14h10v6H7z',edit:'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',del:'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10.500 11v5M13.500 11v5',img:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.500 9.500h.01',rx:'M6 3h9l4 4v14H6zM9 11h7M9 15h7M9 7h3',tooth:'M8 3.500c-3 0-4.500 2.300-4.500 5 0 3.500 1.700 5 2 8 .2 2.300.7 4 1.800 4 1.700 0 1.300-5.500 4.700-5.500s3 5.500 4.700 5.500c1.100 0 1.600-1.700 1.800-4 .3-3 2-4.500 2-8 0-2.700-1.500-5-4.500-5-1.800 0-2.600.9-4 .9s-2.200-.9-4-.9z',clock:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3.500 2',eye:'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 15a3 3 0 100-6 3 3 0 000 6z',pen:'M4 17c3-6 5-8 6-7s-3 6-1 6 4-5 5.500-4-1 4 .5 4 3-1.500 5-3M4 21h16',more:'M5 12h.01M12 12h.01M19 12h.01',chart:'M4 20V4M4 20h16M8 16v-4M12.500 16V8M17 16v-6',down:'M12 4v11M7 11l5 5 5-5M5 20h14',lock:'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3',phone:'M8 3h8v18H8zM11 18h2',warn:'M12 4l9 16H3zM12 10v4.500M12 17.200h.01',zoom:'M11 18a7 7 0 100-14 7 7 0 000 14zM16.500 16.500L21 21M11 8v6M8 11h6'};
const ic=(n,s)=>`<svg class="i" viewBox="0 0 24 24" ${s||n==='more'?`style="${s?`width:${s}px;height:${s}px;`:''}${n==='more'?'stroke-width:3.4':''}"`:''}><path d="${IC[n]||''}"/></svg>`;
/* ---------- البيانات ---------- */
const COLS=['pats','appts','txs','pays','exps','recs','rxs','labs','imgs','staff','svcs','stock','insts','cons','fus','dels'];
const fresh=()=>{const o={v:2,sv:0,set:{name:'',phone:'',addr:'',doc:'',logo:'',cur:'D',rate:0,openH:9,closeH:21,slot:30,num:'fdi',shareNet:true,rxs:null,users:[],num0:1},log:[],seq:{p:0,r:0},lic:{dev:String(Math.floor(1e7+Math.random()*9e7)),serial:0,until:0,first:Date.now(),last:0},ready:false};for(const c of COLS)o[c]=[];return o};
let DB=fresh();const S=()=>DB.set,ui={};
const stamp=o=>{o.m=Math.max(Date.now(),(o.m||0)+1);return o};
const put=(c,o)=>{if(!o.id)o.id=uid();stamp(o);const i=DB[c].findIndex(x=>x.id===o.id);if(i<0)DB[c].push(o);else if(DB[c][i]!==o)DB[c][i]=Object.assign(DB[c][i],o);save();return o};
const del=(c,id)=>{DB[c]=DB[c].filter(x=>x.id!==id);DB.dels.push({id:c+':'+id,m:Date.now()});save()};
const by=(c,id)=>DB[c].find(x=>x.id===id),pat=id=>by('pats',id),doc=id=>by('staff',id);
function logA(x){DB.log.unshift({t:Date.now(),u:meName(),x});if(DB.log.length>1500)DB.log.length=1500}
let idb=null;const idbOpen=()=>new Promise(r=>{try{const q=indexedDB.open('kh_dental',1);q.onupgradeneeded=()=>{const d=q.result;d.createObjectStore('kv');d.createObjectStore('img')};q.onsuccess=()=>{idb=q.result;r()};q.onerror=()=>r();setTimeout(r,4000)}catch(e){r()}});
const idbDo=(st,md,f)=>new Promise((r,j)=>{if(!idb)return j(new Error('noidb'));const t=idb.transaction(st,md),q=f(t.objectStore(st));t.oncomplete=()=>r(q&&q.result);t.onerror=t.onabort=()=>j(t.error)});
const imgPut=(id,d)=>idbDo('img','readwrite',s=>s.put(d,id)),imgGet=id=>idbDo('img','readonly',s=>s.get(id)).catch(()=>null),imgDel=id=>idbDo('img','readwrite',s=>s.delete(id)).catch(()=>{});
let sT,dirty=false;function save(){dirty=true;clearTimeout(sT);sT=setTimeout(flush,350)}
function flush(){clearTimeout(sT);if(!dirty)return;dirty=false;DB.sv=Date.now();const j=JSON.stringify(DB);let ls=false;try{if(j.length<2200000){localStorage.setItem(KEY,j);ls=true}else localStorage.removeItem(KEY)}catch(e){try{localStorage.removeItem(KEY)}catch(_){}}
 idbDo('kv','readwrite',s=>s.put(j,'db')).catch(()=>{if(!ls)toast('ما انحفظت البيانات! الجهاز ممتلئ. خود نسخة احتياطية من الإعدادات',9000)})}
addEventListener('pagehide',()=>flush());document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
function adopt(d){const f=fresh();DB=Object.assign(f,d);DB.set=Object.assign(fresh().set,d.set||{});DB.seq=Object.assign({p:0,r:0},d.seq||{});DB.lic=Object.assign(fresh().lic,d.lic||{});for(const c of COLS)if(!Array.isArray(DB[c]))DB[c]=[]}
async function load(){await idbOpen();let a=null,b=null;try{a=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}try{const j=await idbDo('kv','readonly',s=>s.get('db'));if(j)b=JSON.parse(j)}catch(e){}
 const d=a&&b?((a.sv||0)>=(b.sv||0)?a:b):a||b;if(d)adopt(d);else{let o=null;try{o=JSON.parse(localStorage.getItem(OLDK)||'null')}catch(e){}if(o&&o.set&&o.clients)await fromOld(o)}
 seedSvcs()}
/* نقل بيانات النسخة القديمة بدون ما نمسحها */
async function fromOld(o){const s=S(),os=o.set||{},c=/\$|دولار|usd/i.test(os.cur||'')?'D':'S',M=o.m||1;Object.assign(s,{name:os.name||'',phone:os.phone||'',addr:os.addr||'',doc:os.manager||'',logo:os.logo||'',cur:c,openH:os.openH||9,closeH:os.closeH||21,slot:os.slot||30});
 for(const p of o.clients||[]){const n=Object.assign({},p,{m:M});if(p.gender)n.gender=/نث/.test(p.gender)?'f':'m';if(p.photo&&String(p.photo).startsWith('data:')){const id=uid();await imgPut(id,p.photo).catch(()=>{});DB.imgs.push({id,cid:p.id,t:p.t||Date.now(),ty:'oth',m:M});n.ph=id}delete n.photo;DB.pats.push(n)}
 for(const p of o.clients||[])for(const x of (p.photos||p.imgs||[])){const d=typeof x==='string'?x:(x&&(x.d||x.src||x.img));if(d&&String(d).startsWith('data:')){const id=uid();await imgPut(id,d).catch(()=>{});DB.imgs.push({id,cid:p.id,t:(x&&x.t)||Date.now(),ty:'oth',note:(x&&x.n)||'',m:M})}}
 for(const x of o.staff||[])DB.staff.push({id:x.id,name:x.name,phone:x.phone||'',role:/سكرت|مساعد|ممرض|استقبال/.test(x.role||'')?'as':'dr',pct:+x.pct||0,sal:+x.sal||0,sc:c,m:M});
 for(const x of o.appts||[])DB.appts.push({id:x.id,cid:x.cid,t:x.t,dur:+x.dur||s.slot,sid:x.sid||'',why:x.svc||x.why||x.note||'',st:x.st==='a'?(day0(x.t)===day0(Date.now())?'w':'d'):({b:'b',d:'d',n:'n',x:'x'})[x.st]||'b',m:M});
 for(const x of o.recs||[]){if(x.tooth){const k=x.miss?'miss':guessK(x.tx);DB.txs.push({id:x.id,cid:x.cid,tn:[+x.tooth],k,n:x.miss?'مفقود':x.tx||'',p:+x.price||0,c,st:x.miss?'old':x.st==='p'?'need':'done',nc:x.st==='p'?0:1,t:x.t,ct:x.t,sid:x.sid||'',note:x.note||'',m:M})}
  else DB.recs.push({id:x.id,cid:x.cid,t:x.t,x:[x.cc&&'الشكوى: '+x.cc,x.dx&&'التشخيص: '+x.dx,x.tx&&'العلاج: '+x.tx,x.rx&&'الدواء: '+x.rx,x.next&&'الجاية: '+x.next].filter(Boolean).join('\n'),sid:x.sid||'',m:M})}
 for(const x of o.invs||[])DB.txs.push({id:x.id,cid:x.cid,tn:[],k:'inv',n:(x.items||[]).map(i=>i.n).join('، ')||('فاتورة '+x.no),p:+x.total||0,c,st:'done',t:x.t,ct:x.t,sid:((x.items||[]).find(i=>i.sid)||{}).sid||'',m:M});
 for(const x of o.pays||[])DB.pays.push({id:x.id,cid:x.cid,t:x.t,a:+x.amt||0,c,ra:+x.amt||0,rc:c,mt:/cash|كاش/.test(x.method||'cash')?'cash':'sham',ty:'pay',no:x.no||0,m:M});
 for(const x of o.exps||[])if(+x.amt)DB.exps.push({id:x.id,t:x.t,a:+x.amt,c,cat:x.cat||'مصروف',note:x.note||'',mt:'cash',sid:x.sid||'',m:M});
 for(const x of o.svcs||[])DB.svcs.push({id:x.id,n:x.n,p:+x.p||0,c,k:guessK(x.n),m:M});DB.svDone=1;
 DB.seq.p=(o.seq||{}).c||DB.pats.length;DB.seq.r=(o.seq||{}).r||0;DB.log=(o.log||[]).slice(0,500);DB.lic.old=DB.pats.length>0?1:0;DB.ready=!!(o.ready||s.name);logA('نقل بيانات النسخة السابقة');save()}
/* ---------- واجهة ---------- */
function toast(m,ms,u){const o=$('.toast');if(o)o.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.innerHTML=`<span>${esc(m)}</span>${u?'<button data-a="undo">تراجع</button>':''}`;ui.undo=u||null;document.body.appendChild(d);clearTimeout(ui.tt);ui.tt=setTimeout(()=>d.remove(),ms||(u?6000:2600))}
const P={},SH={},A={},IN={};let route={n:'home'},hist=[],sheets=[];
const go=(n,p)=>{hist.push(route);if(hist.length>40)hist.shift();route=Object.assign({n},p||{});sheets=[];ui.q='';render(true)};
const tabGo=n=>{hist=[];route={n};sheets=[];ui.sel=[];ui.q='';render(true)};
const sh=(n,p)=>{sheets.push(Object.assign({n},p||{}));drawSh(true)};
const closeSh=()=>{sheets.pop();drawSh();render()};
function back(){if($('.view')){$('.view').remove();return true}if(ui.show){ui.show=null;const s=$('.show');if(s)s.remove();return true}if(sheets.length){closeSh();return true}if(ui.sel&&ui.sel.length&&route.n==='pat'){ui.sel=[];render();return true}if(hist.length){route=hist.pop();render(true);return true}if(route.n!=='home'){tabGo('home');return true}return false}
const NAV=[['home','اليوم','home'],['cal','المواعيد','cal'],['pats','المرضى','users'],['fol','المتابعات','bell'],['labs','المخبر','lab'],['money','الصندوق','cash'],['more','الإدارة','set']];
const drip=(id,s)=>s;
function render(top){if(!sheets.length&&$('#ovs').firstChild)$('#ovs').innerHTML='';if(!DB.ready){$('#app').innerHTML='';$('#app').style.display='block';$('#app').innerHTML=P.start();return}$('#app').style.display='';
 if(S().users.length&&!ui.me)return drawLock();const L=$('.lock');if(L)L.remove();
 const mEl=$('main'),y=mEl?mEl.scrollTop:0,cs=$('.cscroll'),cx=cs?cs.scrollLeft:0,cl=$('.cal'),cy=cl?cl.scrollTop:0,ae=document.activeElement,aid=ae&&ae.id&&/INPUT|TEXTAREA/.test(ae.tagName)&&!ae.closest('.sheet')?ae.id:null,ss=aid?[ae.selectionStart,ae.selectionEnd,ae.value]:null;
 const fc=folCount(),tabn=NAV.some(n=>n[0]===route.n)?route.n:route.n==='pat'?'pats':'more',vis=NAV.filter(n=>n[0]!=='money'||can('cash'));
 $('#app').innerHTML=`<nav class="side" aria-label="القائمة"><div class="brand">${S().logo?`<img src="${S().logo}" alt="">`:`<span class="lg" style="color:var(--pri)">${ic('tooth',24)}</span>`}<div><b>${esc(S().name||'عيادتي')}</b><small>${esc(S().doc||'')}</small></div></div>
 ${vis.map(n=>`<button class="nv ${tabn===n[0]?'on':''}" data-a="tab" data-v="${n[0]}">${ic(n[2])}${n[1]}${n[0]==='fol'&&fc?`<i>${fc}</i>`:''}</button>`).join('')}
 <span class="sp"></span>${S().users.length?`<button class="nv" data-a="lockme">${ic('lock')}${esc(meName())}</button>`:''}<div class="ft">الخنساء للتصميم والبرمجة<br><bdi>+963 934 664 381</bdi></div></nav>
 <div class="wrap">${(P[route.n]||P.home)(route)}</div>
 <nav class="bot">${[['home','اليوم','home'],['cal','المواعيد','cal'],0,['pats','المرضى','users'],['more','القائمة','more']].map(n=>n?`<button class="${tabn===n[0]||(n[0]==='more'&&!['home','cal','pats'].includes(tabn))?'on':''}" data-a="${n[0]==='more'?'menu':'tab'}" data-v="${n[0]}">${ic(n[2],23)}${n[1]}${n[0]==='more'&&fc?`<i>${fc}</i>`:''}</button>`:`<button class="add" data-a="quick" aria-label="إضافة"><span>${ic('plus',24)}</span></button>`).join('')}</nav>`;
 const M=$('main');if(M)M.scrollTop=top?0:y;const c2=$('.cscroll');if(c2)c2.scrollLeft=top?0:cx;const c3=$('.cal');if(c3)c3.scrollTop=top?(ui.calY||0):cy;
 if(aid){const e=document.getElementById(aid);if(e){e.focus({preventScroll:true});if(ss[2]&&!e.value)e.value=ss[2];try{e.setSelectionRange(ss[0],ss[1])}catch(_){}}}loadImgs()}
function drawSh(top){const o=$('#ovs'),old=$('.sheet'),y=old&&!top?old.scrollTop:0;if(!sheets.length){o.innerHTML='';return}const s=sheets[sheets.length-1],r=SH[s.n](s);o.innerHTML=`<div class="ov" data-a="ovx"><div class="sheet ${r.w?'wide':''}" role="dialog" aria-label="${esc(r.t)}"><div class="hd"><h2>${r.t}</h2><button class="ib" data-a="shx" aria-label="إغلاق">${ic('x')}</button></div>${r.h}</div></div>`;const e=$('.sheet');e.scrollTop=y;if(r.f)r.f(e);loadImgs();if(top&&innerWidth>860){const f=$('[data-focus]',e);if(f)f.focus()}}
const reSh=()=>{const v={};$$('.sheet input,.sheet textarea,.sheet select').forEach(e=>{if(e.id)v[e.id]=e.type==='checkbox'?e.checked:e.value});drawSh();for(const k in v){const e=document.getElementById(k);if(e&&!e.dataset.nk){if(e.type==='checkbox')e.checked=v[k];else e.value=v[k]}}};
const val=id=>{const e=document.getElementById(id);return e?String(e.value||'').trim():''};
const top=(t,x,noS)=>`<header class="top ${hist.length?'sub':''}">${hist.length?`<button class="ib" data-a="back" aria-label="رجوع">${ic('back')}</button>`:''}<h1>${t}</h1>${noS?'<span style="flex:1" class="dsk"></span>':`<div class="srch">${ic('srch')}<input id="gq" placeholder="دوّر عن مريض: اسم، رقم، هاتف" value="${esc(ui.q||'')}" autocomplete="off"><div id="gr"></div></div>`}${x||''}</header>`;
const seg=(a,v,l,w)=>`<div class="seg ${w?'w':''}" role="group">${l.map(([k,t])=>`<button class="${String(v)===String(k)?'on':''}" data-a="${a}" data-v="${k}">${t}</button>`).join('')}</div>`;
const fld=(id,l,v,o)=>{o=o||{};return `<label class="f">${l}${o.ta?`<textarea id="${id}" placeholder="${esc(o.ph||'')}" ${o.fo?'data-focus':''}>${esc(v||'')}</textarea>`:o.op?`<select id="${id}">${o.op.map(([k,t])=>`<option value="${esc(k)}" ${String(k)===String(v||'')?'selected':''}>${esc(t)}</option>`).join('')}</select>`:`<input id="${id}" value="${esc(v==null?'':v)}" type="${o.ty||'text'}" ${o.n?'inputmode="decimal"':''} placeholder="${esc(o.ph||'')}" ${o.fo?'data-focus':''} autocomplete="off">`}</label>`};
const empty=(t,s,b)=>`<div class="empty"><b>${t}</b>${s||''}${b?`<br>${b}`:''}</div>`;
const ask=(t,b,f,red)=>{ui.askf=f;sh('ask',{t,b,red})};SH.ask=p=>({t:'تأكيد',h:`<p style="margin-bottom:16px">${p.t}</p><div class="g2"><button class="btn ${p.red?'red':'p'}" data-a="askok">${p.b}</button><button class="btn" data-a="shx">لا، رجوع</button></div>`});
Object.assign(A,{tab:d=>tabGo(d.v),back:()=>back(),shx:()=>closeSh(),ovx:(d,el,e)=>{if(e.target===el)closeSh()},askok:()=>{const f=ui.askf;sheets.pop();drawSh();f&&f();render()},undo:()=>{const u=ui.undo,t=$('.toast');if(t)t.remove();ui.undo=null;if(u){u();save();render()}},sh:d=>sh(d.v,d),go:d=>go(d.v,d),menu:()=>sh('menu'),quick:()=>sh('quick'),lockme:()=>{ui.me=null;ui.pin='';render()}});
SH.menu=()=>({t:'القائمة',h:`<div class="g2">${NAV.slice(3).filter(n=>n[0]!=='money'||can('cash')).map(n=>`<button class="btn" style="justify-content:flex-start;min-height:56px" data-a="tab" data-v="${n[0]}">${ic(n[2])}${n[1]}${n[0]==='fol'&&folCount()?` <span class="bd r">${folCount()}</span>`:''}</button>`).join('')}</div>`});
SH.quick=()=>({t:'شو بدك تعمل؟',h:`<div class="g2">${[['apnew','موعد جديد','cal'],['pnew','مريض جديد','users'],['qpay','قبض دفعة','cash'],['qexp','مصروف','down']].map(x=>`<button class="btn" style="justify-content:flex-start;min-height:58px" data-a="${x[0]}">${ic(x[2])}${x[1]}</button>`).join('')}</div>`});
const GUARD=new Set(['psave','apsave','tx','svtx','paysave','expsave','rxsave','labsave','instsave','addimg','consave','apst','txst','demo']);
document.addEventListener('click',e=>{const tt=e.target.closest('.tth');if(tt&&A.tth){const o=e.target.closest('.oz');return A.tth({t:tt.dataset.t,z:o&&o.dataset.z,ctl:e.ctrlKey||e.shiftKey},tt,e)}
 const el=e.target.closest('[data-a]');if(!el){if(ui.q&&!e.target.closest('.srch')){ui.q='';const g=$('#gr'),q=$('#gq');if(g)g.innerHTML='';if(q)q.value=''}return}const n=el.dataset.a;if(GUARD.has(n)&&!licCan()&&!ui.nog){sheets=[];sh('act');return}const f=A[n];if(f)f(Object.assign({},el.dataset),el,e);else console.error('no action',n)});
document.addEventListener('input',e=>{const f=IN[e.target.dataset.i||e.target.id];if(f)f(e.target.value,e.target)});
document.addEventListener('change',e=>{const f=IN['c_'+(e.target.dataset.i||e.target.id)];if(f)f(e.target.value,e.target)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(ui.q){ui.q='';const g=$('#gr'),q=$('#gq');if(g)g.innerHTML='';if(q)q.value='';return}back()}
 if((e.ctrlKey&&e.code==='KeyK')||(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))){const q=$('#gq');if(q){e.preventDefault();q.focus()}}
 if((e.key==='Enter'||e.key===' ')&&document.activeElement&&document.activeElement.classList.contains('tth')){e.preventDefault();A.tth({t:document.activeElement.dataset.t})}
 if(e.key==='Enter'&&e.target.id==='gq'){const b=$('#gr [data-a]');if(b)b.click()}
 if(e.key==='Enter'&&e.target.tagName==='INPUT'&&e.target.closest('.sheet')){const b=$('.sheet .btn.p:not([disabled])');if(b){e.preventDefault();b.click()}}});
try{history.pushState({k:1},'');addEventListener('popstate',()=>{if(back())history.pushState({k:1},'');else history.back()})}catch(e){}
/* ---------- صلاحيات ---------- */
const meName=()=>{const u=S().users.find(x=>x.id===ui.me);return u?u.n:''},role=()=>{if(!S().users.length)return 'own';const u=S().users.find(x=>x.id===ui.me);return u?u.r:'sec'};
const can=k=>{const r=role();return r==='own'||(k==='cash'&&r==='sec')||(k==='del'&&r==='dr')};
function drawLock(){const U=S().users;if(!ui.pw)ui.pw=U[0].id;$('#app').innerHTML='';let L=$('.lock');if(!L){L=document.createElement('div');L.className='lock';document.body.appendChild(L)}L.innerHTML=`<div><h1 style="text-align:center;margin-bottom:14px">${esc(S().name||'العيادة')}</h1><div class="chips" style="justify-content:center">${U.map(u=>`<button class="chip ${ui.pw===u.id?'on':''}" style="${ui.pw===u.id?'background:#fff;color:var(--pri2)':'background:transparent;color:#fff;border-color:#ffffff55'}" data-a="pwho" data-v="${u.id}">${esc(u.n)}</button>`).join('')}</div><div class="dots">${[0,1,2,3].map(i=>`<i class="${(ui.pin||'').length>i?'on':''}"></i>`).join('')}</div><div class="pad">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>k===''?'<span></span>':`<button data-a="pin" data-v="${k}">${k}</button>`).join('')}</div></div>`}
A.pwho=d=>{ui.pw=d.v;ui.pin='';drawLock()};A.pin=d=>{ui.pin=d.v==='⌫'?(ui.pin||'').slice(0,-1):((ui.pin||'')+d.v).slice(0,4);if(ui.pin.length===4){const u=S().users.find(x=>x.id===ui.pw);if(u&&u.pin===ui.pin){ui.me=u.id;ui.pin='';logA('دخول '+u.n);render(true);return}ui.pin='';drawLock();toast('الرمز غلط');return}drawLock()};
document.addEventListener('keydown',e=>{if($('.lock')&&/^\d$/.test(lat(e.key)))A.pin({v:lat(e.key)});else if($('.lock')&&e.key==='Backspace')A.pin({v:'⌫'})});
/* ---------- واتساب ومشاركة ---------- */
const waNum=p=>{let n=lat(p).replace(/\D/g,'');if(n.startsWith('00'))n=n.slice(2);else if(n.startsWith('0')&&n.length===10&&n[1]==='9')n='963'+n.slice(1);else if(n.startsWith('05')&&n.length===11)n='90'+n.slice(1);else if(n.startsWith('9')&&n.length===9)n='963'+n;return n};
const wa=(p,t)=>window.open(`https://wa.me/${waNum(p||'')}?text=${encodeURIComponent(t)}`,'_blank');
const isNative=()=>!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform()),DK=()=>window.khDesktop||null;
const u8b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
async function saveFile(name,mime,u8){name=name.replace(/[\\/:*?"<>|]+/g,'-');if(isNative()){const Q=window.Capacitor.Plugins||{};try{const r=await Q.Filesystem.writeFile({path:name,data:u8b64(u8),directory:'CACHE'});await Q.Share.share({title:name,url:r.uri});return true}catch(e){if(!/cancel/i.test(String(e&&e.message)))toast('ما قدرنا نحفظ الملف: '+(e&&e.message||e),6000);return false}}
 const b=new Blob([u8],{type:mime}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000);return true}
/* نهاية d1 */
