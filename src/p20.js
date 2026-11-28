/* ============ p20: الخنساء للمناحل (المناحل، الخلايا، الفحص، التغذية، العلاج، القطاف، التقسيم، الترحيل، ملصقات الخلايا) ============ */
if(EDITION==='bee'){
if(tab==='pos')tab='bee';
const yards=()=>DB.yards||(DB.yards=[]),hives=()=>DB.hives||(DB.hives=[]),bacts=()=>DB.bacts||(DB.bacts=[]);
const D1=864e5,now=()=>Date.now(),yearStart=()=>{const d=new Date();d.setMonth(0,1);d.setHours(0,0,0,0);return d.getTime()};
const HST={ok:['قوية','ok'],weak:['ضعيفة','low'],ql:['بلا ملكة','out'],sw:['تطريد','low'],sick:['مريضة','out'],dead:['نافقة',''],sold:['مبيوعة','']};
const ALIVE=h=>h.st!=='dead'&&h.st!=='sold';
const HTYPES=['لانجستروث','دادانت','بلدي (طين/قش)','نوكليوس'],BREEDS=['سوري','كرنيولي','إيطالي','بكفاست','هجين'];
const FOODS=['شراب سكري 1:1','شراب سكري 2:1','عجينة سكرية','بديل حبوب لقاح','عجينة بروتين'];
const TREATS=[['فاروا','حمض الأوكساليك'],['فاروا','أبيستان'],['فاروا','حمض الفورميك'],['نوزيما','فوماجيلين'],['تعفن الحضنة','—'],['دبور','مصائد']];
const HPROD=['عسل','شمع','عكبر (بروبوليس)','غذاء ملكات','حبوب لقاح','طرود نحل','ملكات'];
const HKIND=['زهور برية','حمضيات','يانسون','سدر','قطن','جبلي','زعتر','كينا'];
const yName=id=>(yards().find(y=>y.id===id)||{}).name||'—';
const hByNo=no=>hives().find(h=>String(h.no)===String(no).replace(/^H/i,''));
const lastInspDays=h=>{const t=h.li||h.t;return t?Math.floor((now()-t)/D1):999};
const hiveAge=h=>h.qy?new Date().getFullYear()-(+h.qy):0;
function nextNo(){let m=0;for(const h of hives()){const n=+h.no;if(n>m)m=n}return m+1}
function yStats(yid){let n=0,ok=0,weak=0,ql=0,dead=0,str=0,due=0;for(const h of hives()){if(yid&&h.yid!==yid)continue;if(!ALIVE(h)){if(h.st==='dead')dead++;continue}n++;str+=+h.str||0;if(h.st==='ok')ok++;else if(h.st==='ql')ql++;else weak++;if(lastInspDays(h)>14)due++}return {n,ok,weak,ql,dead,avg:n?Math.round(str/n*10)/10:0,due}}
function harvSum(st,en,yid){const o={};for(const a of bacts())if(a.k==='harv'&&a.t>=st&&a.t<=en&&(!yid||a.yid===yid))o[a.prod]=r3((o[a.prod]||0)+(+a.kg||0));return o}
function wdActive(yid){const t=now();return bacts().filter(a=>a.k==='treat'&&a.wd>0&&a.t+a.wd*D1>t&&(!yid||a.yid===yid))}

/* ============ الشاشة الرئيسية ============ */
function vBee(){const s=yStats(''),hv=harvSum(yearStart(),now()+1,''),wd=wdActive(''),oldQ=hives().filter(h=>ALIVE(h)&&hiveAge(h)>=2).length;
 const al=[];if(s.due)al.push(`<button class="warn" data-a="beego" data-v="due">${ic('bell')}<span style="flex:1">${fmt(s.due)} خلية ما انفحصت من أكتر من أسبوعين</span><u>عرض</u></button>`);
 if(s.ql)al.push(`<button class="warn" data-a="beego" data-v="ql">${ic('bell')}<span style="flex:1">${fmt(s.ql)} خلية بلا ملكة، بدها معالجة</span><u>عرض</u></button>`);
 for(const a of wd.slice(0,3))al.push(`<div class="warn">${ic('bell')}<span style="flex:1">🚫 لا تقطف من ${esc(yName(a.yid))} قبل ${isoD(a.t+a.wd*D1)} (علاج ${esc(a.prod||a.dis)})</span></div>`);
 if(oldQ)al.push(`<button class="warn" data-a="beego" data-v="oldq">${ic('bell')}<span style="flex:1">${fmt(oldQ)} ملكة عمرها سنتين أو أكتر، فكّر بتبديلها</span><u>عرض</u></button>`);
 return head('المنحل',rateChip())+`<main class="main">${licBanner()}${notices()}
 <div class="g2 accg">${kpi('خلايا حية',fmt(s.n))}${kpi('قوة النحل',`${s.avg} إطار`)}${kpi('قوية / ضعيفة',`${fmt(s.ok)} / ${fmt(s.weak+s.ql)}`,s.ql)}${kpi('عسل هالسنة',fmt(hv['عسل']||0)+' كغ')}</div>
 ${al.join('')}
 <div class="g2 mt"><button class="btn pri" data-a="opensheet" data-v="yardform">${ic('plus')} منحل جديد</button><button class="btn ghost" data-a="hivesadd">${ic('plus')} إضافة خلايا</button></div>
 <div class="g2 mt" style="grid-template-columns:repeat(4,minmax(0,1fr))">${[['insp','🔎','فحص'],['feed','🍯','تغذية'],['treat','💊','علاج'],['harv','🫙','قطاف']].map(([k,i,t])=>`<button class="btn ghost" data-a="bact" data-v="${k}" style="flex-direction:column;padding:10px 4px"><span style="font-size:22px">${i}</span>${t}</button>`).join('')}</div>
 <div class="srch mt">${ic('search')}<input data-i="hq" placeholder="رقم الخلية أو امسح ملصقها" inputmode="search" value="${esc(ui.hq||'')}"><button class="ib sm" data-a="hscan" aria-label="مسح">${ic('scan')}</button></div>
 <h2 class="sec">المناحل <span class="cnt">${yards().length}</span></h2>
 ${yards().map(y=>{const t=yStats(y.id),pct=t.n?Math.round(t.ok/t.n*100):0;return `<button class="li" data-a="open" data-v="yard" data-id="${y.id}"><span class="av">🐝</span><div class="gr"><b>${esc(y.name)}</b><small>${fmt(t.n)} خلية · متوسط ${t.avg} إطار${y.loc?' · '+esc(y.loc):''}</small>
  <div style="height:6px;border-radius:4px;background:var(--line);margin-top:6px;overflow:hidden"><div style="height:100%;width:${pct}%;background:var(--ok)"></div></div></div>${t.due?`<span class="badge low">${fmt(t.due)} فحص</span>`:t.ql?`<span class="badge out">${t.ql} بلا ملكة</span>`:'<span class="badge ok">تمام</span>'}</button>`}).join('')||empty('box','ما في مناحل لهلأ','ابدأ بزر "منحل جديد": اسم الموقع وكم خلية فيه')}
 ${bacts().length?`<h2 class="sec">آخر الأعمال</h2>${bacts().slice(-8).reverse().map(actLi).join('')}`:''}
 <button class="btn ghost wide mt" data-a="opensheet" data-v="beerep">📊 تقرير المنحل</button>
 <div style="height:70px"></div></main>`+navBar()}
window.vBee=vBee;
const AK={insp:'🔎 فحص',feed:'🍯 تغذية',treat:'💊 علاج',harv:'🫙 قطاف',move:'🚚 ترحيل',split:'➗ تقسيم',queen:'👑 ملكة',add:'➕ خلايا جديدة',loss:'⚫ نفوق'};
function actLi(a){const n=(a.hids||[]).length;return `<div class="li"><div class="gr"><b>${AK[a.k]||a.k}${a.k==='harv'?` · ${fmt(a.kg)} كغ ${esc(a.prod)}${a.kind?' '+esc(a.kind):''}`:a.k==='feed'?` · ${esc(a.food)}${a.kg?' '+fmt(a.kg)+' كغ':''}`:a.k==='treat'?` · ${esc(a.dis)} (${esc(a.prod)})`:a.k==='move'?` → ${esc(yName(a.to))}`:''}</b><small>${dt(a.t)} · ${esc(yName(a.yid))}${n?` · ${fmt(n)} خلية`:''}${a.cost>0?' · '+money(a.cost,a.cur):''}${a.note?' · '+esc(a.note):''}</small></div></div>`}
IN.hq=v=>{ui.hq=v;const h=v&&hByNo(v.trim());if(h&&String(h.no)===v.trim().replace(/^H/i,'')){}};
document.addEventListener('keydown',e=>{const g=e.target;if(e.key!=='Enter'||!g||!g.dataset||g.dataset.i!=='hq')return;e.preventDefault();const h=hByNo(g.value.trim());if(h){ui.hq='';open('hive',{id:h.id})}else toast('ما في خلية بهالرقم')},true);
A.hscan=()=>open('scan',{hive:true});
{const f=onCode;onCode=function(code){const t=topE();if(t&&t.name==='scan'&&t.p&&t.p.hive){const h=hByNo(String(code).trim());beep(!!h);if(h){back(()=>open('hive',{id:h.id}))}else toast('ما في خلية: '+code);return}return f(code)}}
A.beego=d=>{ui.yf=d.v;open('yard',{id:'',f:d.v})};

/* ============ المنحل (موقع) والخلايا ============ */
SH.yardform=p=>{const y=p.id?yards().find(x=>x.id===p.id):{name:'',loc:'',note:''};return `<h3>${p.id?'تعديل منحل':'منحل جديد'}</h3><label class="f">اسم المنحل / الموقع<input id="y_n" value="${esc(y.name)}" placeholder="مثلاً: منحل الوادي" data-focus></label>
 <label class="f">المكان (اختياري)<input id="y_l" value="${esc(y.loc||'')}" placeholder="القرية، المنطقة، المرعى"></label>${p.id?'':`<div class="g2"><label class="f">كم خلية فيه هلأ؟<input id="y_c" inputmode="numeric" placeholder="0"></label><label class="f">نوع الخلايا<select id="y_t" class="inp">${HTYPES.map(t=>`<option>${t}</option>`).join('')}</select></label></div><p class="note">البرنامج بيرقّم الخلايا لحالو، وبتقدر تطبعلها ملصقات.</p>`}
 <label class="f">ملاحظات<input id="y_o" value="${esc(y.note||'')}"></label><button class="btn pri wide" data-a="yardsave" data-id="${p.id||''}">${ic('check')} حفظ</button>${p.id&&!hives().some(h=>h.yid===p.id&&ALIVE(h))?`<button class="btn ghost bad wide mt" data-a="yarddel" data-id="${p.id}">${ic('trash')} حذف المنحل</button>`:''}`};
A.yardsave=d=>{const n=val('y_n').trim();if(!n)return toast('اكتب اسم المنحل');if(d.id){const y=yards().find(x=>x.id===d.id);Object.assign(y,{name:n,loc:val('y_l'),note:val('y_o')});flush();back();return}
 const y={id:uid(),name:n,loc:val('y_l'),note:val('y_o'),t:now()};yards().push(y);const c=Math.min(100000,Math.round(num(val('y_c'))));if(c>0)addHives(y.id,c,val('y_t'));logA('منحل جديد: '+n+(c?` (${c} خلية)`:''));flush();back();toast('انحفظ ✅'+(c?` ورقّمنا ${fmt(c)} خلية`:''))};
A.yarddel=d=>guardPin(()=>ask('حذف المنحل؟','حذف',()=>{DB.yards=yards().filter(y=>y.id!==d.id);flush();back(null,2)},true));
function addHives(yid,c,type,breed,str){let no=nextNo();const t=now(),ids=[];for(let i=0;i<c;i++){const h={id:uid()+i.toString(36),no:no++,yid,type:type||HTYPES[0],breed:breed||'',qy:new Date().getFullYear(),str:+str||8,st:'ok',li:0,t};hives().push(h);ids.push(h.id)}bacts().push({id:uid(),k:'add',t,yid,hids:ids.length<=2000?ids:[],cnt:c,note:`${fmt(c)} خلية (${no-c} - ${no-1})`});return ids}
A.hivesadd=()=>{if(!yards().length)return toast('سجّل منحل أول');open('hiveadd',{},true)};
SH.hiveadd=()=>`<h3>إضافة خلايا</h3><label class="f">بأي منحل؟<select id="ha_y" class="inp">${yards().map(y=>`<option value="${y.id}">${esc(y.name)}</option>`).join('')}</select></label>
 <div class="g2"><label class="f">العدد<input id="ha_c" inputmode="numeric" data-focus></label><label class="f">قوة الخلية (إطارات نحل)<input id="ha_s" inputmode="numeric" value="8"></label></div>
 <div class="g2"><label class="f">النوع<select id="ha_t" class="inp">${HTYPES.map(t=>`<option>${t}</option>`).join('')}</select></label><label class="f">سلالة النحل<select id="ha_b" class="inp"><option value="">—</option>${BREEDS.map(t=>`<option>${t}</option>`).join('')}</select></label></div>
 <label class="f">ثمنها الكلي (إذا شاريها)<input id="ha_p" inputmode="decimal" placeholder="اتركه فاضي إذا من تقسيم أو قديمة"></label>
 <p class="note">بتاخد الأرقام من ${fmt(nextNo())} وطالع.</p><button class="btn pri wide" data-a="hasave">${ic('check')} إضافة</button>`;
A.hasave=()=>{const c=Math.round(num(val('ha_c')));if(!(c>0))return toast('اكتب العدد');if(c>100000)return toast('الحد 100,000 خلية بالمرة');const y=val('ha_y'),p=num(val('ha_p'));addHives(y,c,val('ha_t'),val('ha_b'),val('ha_s'));
 if(p>0)DB.expenses.push({id:uid(),amt:p,cur:S().cur,cat:'شراء خلايا',note:`${c} خلية لـ ${yName(y)}`,t:now(),drawer:false});logA(`إضافة ${c} خلية لـ ${yName(y)}`);flush();back();toast(`انضافو ${fmt(c)} خلية ✅`)};

/* صفحة المنحل: الخلايا، تحديد جماعي، صفحات */
P.yard=p=>{const y=yards().find(x=>x.id===p.id),f=p.f||ui.yf2||'all',q=(ui.yq||'').trim(),PG=60,pg=ui.ypg||0;
 let l=hives().filter(h=>(p.id?h.yid===p.id:true)&&(f==='dead'?!ALIVE(h):ALIVE(h)));
 if(f==='due')l=l.filter(h=>lastInspDays(h)>14);else if(f==='ql')l=l.filter(h=>h.st==='ql');else if(f==='weak')l=l.filter(h=>h.st!=='ok');else if(f==='oldq')l=l.filter(h=>hiveAge(h)>=2);
 if(q)l=l.filter(h=>String(h.no).startsWith(q.replace(/^H/i,'')));
 l.sort((a,b)=>(+a.no)-(+b.no));const sel=ui.hsel||(ui.hsel=new Set()),tot=l.length,pages=Math.max(1,Math.ceil(tot/PG)),pp=Math.min(pg,pages-1),view=l.slice(pp*PG,pp*PG+PG),t=y?yStats(y.id):null;
 ui.ylist=l.map(h=>h.id);
 return head(y?y.name:({due:'بدها فحص',ql:'بلا ملكة',oldq:'ملكات قديمة',weak:'ضعيفة'}[f]||'الخلايا'),y?`<button class="ib" data-a="opensheet" data-v="yardform" data-id="${y.id}" aria-label="تعديل">${ic('edit')}</button>`:'',true)+`<main class="main">
 ${t?`<div class="g2 accg">${kpi('خلايا',fmt(t.n))}${kpi('متوسط القوة',t.avg+' إطار')}${kpi('قوية',fmt(t.ok))}${kpi('بدها فحص',fmt(t.due),t.due)}</div>`:''}
 ${y?`<div class="chips mt">${[['all','الكل'],['due','بدها فحص'],['weak','ضعيفة'],['ql','بلا ملكة'],['oldq','ملكات قديمة'],['dead','نافقة/مبيوعة']].map(([k,tt])=>`<button class="chip ${f===k?'on':''}" data-a="yf" data-id="${y.id}" data-v="${k}">${tt}</button>`).join('')}</div>`:''}
 <div class="srch mt">${ic('search')}<input data-i="yq" placeholder="رقم الخلية" inputmode="numeric" value="${esc(q)}"></div>
 <div class="opt"><div class="gr"><b>${fmt(tot)} خلية</b><small>${ui.hmulti?(sel.size?`محدد ${fmt(sel.size)} · اكبس لتحدد أو تلغي`:'اكبس على الخلايا لتحددها'):'اكبس على خلية لتفتحها'}</small></div><button class="btn sm ${ui.hmulti?'pri':'ghost'}" data-a="hmode">☑️ تحديد</button><button class="btn sm ghost" data-a="hselall">${sel.size&&sel.size>=tot?'إلغاء الكل':'الكل'}</button></div>
 <div class="hgrid">${view.map(h=>{const on=sel.has(h.id),s=HST[h.st]||HST.ok;return `<button class="hcell ${on?'on':''} ${s[1]}" data-a="htap" data-id="${h.id}"><b>${h.no}</b><small>${h.str||0} إطار</small><i>${s[0]}</i>${lastInspDays(h)>14&&ALIVE(h)?'<em>!</em>':''}</button>`}).join('')||'<p class="note">ما في خلايا</p>'}</div>
 ${pages>1?`<div class="frow mt" style="justify-content:center;gap:10px"><button class="btn sm ghost" data-a="ypg" data-v="${pp-1}" ${pp?'':'disabled'}>‹ السابق</button><span class="note">صفحة ${pp+1} من ${fmt(pages)}</span><button class="btn sm ghost" data-a="ypg" data-v="${pp+1}" ${pp<pages-1?'':'disabled'}>التالي ›</button></div>`:''}
 <p class="note mt">${sel.size?`على ${fmt(sel.size)} خلية محددة:`:'على كل خلايا هالقائمة:'}</p>
 <div class="g2" style="grid-template-columns:repeat(3,minmax(0,1fr))">${[['insp','🔎 فحص'],['feed','🍯 تغذية'],['treat','💊 علاج'],['harv','🫙 قطاف'],['move','🚚 ترحيل'],['labels','🏷️ ملصقات']].map(([k,tt])=>`<button class="btn ghost" data-a="${k==='labels'?'hlabels':'bact'}" data-v="${k}" data-y="${y?y.id:''}">${tt}</button>`).join('')}</div>
 ${y?`<h2 class="sec">أعمال هالمنحل</h2>${bacts().filter(a=>a.yid===y.id).slice(-15).reverse().map(actLi).join('')||'<p class="note">لسا ما في</p>'}`:''}
 <div style="height:40px"></div></main>`};
A.yf=d=>{ui.yf2=d.v;ui.ypg=0;ui.hsel=new Set();const t=topE();if(t)t.p.f=d.v;render()};
A.ypg=d=>{ui.ypg=+d.v;render()};
IN.yq=v=>{ui.yq=v;ui.ypg=0;render();setTimeout(()=>{const e=document.querySelector('[data-i=yq]');if(e){e.focus();e.setSelectionRange(e.value.length,e.value.length)}},10)};
A.htap=d=>{const s=ui.hsel||(ui.hsel=new Set());if(!ui.hmulti){open('hive',{id:d.id});return}s.has(d.id)?s.delete(d.id):s.add(d.id);render()};
A.hmode=()=>{ui.hmulti=!ui.hmulti;if(!ui.hmulti)ui.hsel=new Set();render()};
A.hselall=()=>{const s=ui.hsel||(ui.hsel=new Set()),l=ui.ylist||[];if(s.size>=l.length){s.clear();ui.hmulti=false}else{l.forEach(id=>s.add(id));ui.hmulti=true}render()};
{const f=back;}/* ما منلمس الرجوع */
const targetIds=yid=>{const s=ui.hsel;if(s&&s.size)return [...s];const l=topE()&&topE().name==='yard'?ui.ylist:null;if(l)return l.slice();return hives().filter(h=>ALIVE(h)&&(!yid||h.yid===yid)).map(h=>h.id)};

/* ============ صفحة الخلية ============ */
P.hive=p=>{const h=hives().find(x=>x.id===p.id);if(!h)return head('خلية','',true)+'<main class="main"></main>';const s=HST[h.st]||HST.ok,L=bacts().filter(a=>a.hids&&a.hids.includes(h.id)).slice(-25).reverse(),ins=(DB.binsp||[]).filter(i=>i.hid===h.id).slice(-10).reverse();
 return head('خلية رقم '+h.no,`<button class="ib" data-a="opensheet" data-v="hiveedit" data-id="${h.id}" aria-label="تعديل">${ic('edit')}</button>`,true)+`<main class="main">
 <div class="card"><div class="opt" style="padding-top:0"><div class="gr"><b style="font-size:18px">${esc(yName(h.yid))}</b><small>${esc(h.type||'')}${h.breed?' · '+esc(h.breed):''}</small></div><span class="badge ${s[1]}">${s[0]}</span></div>
 <div class="kv"><span>قوة الخلية</span><b>${h.str||0} إطار نحل</b></div><div class="kv"><span>الملكة</span><b>${h.qy?'من سنة '+h.qy+(hiveAge(h)>=2?' ⚠️':''):'—'}</b></div><div class="kv"><span>آخر فحص</span><b>${h.li?dt(h.li)+` (${lastInspDays(h)} يوم)`:'ما انفحصت'}</b></div>${h.src?`<div class="kv"><span>أصلها من</span><b>خلية ${esc((hives().find(x=>x.id===h.src)||{}).no||'')}</b></div>`:''}${h.note?`<p class="note">${esc(h.note)}</p>`:''}</div>
 ${ALIVE(h)?`<button class="btn pri wide" data-a="hinsp" data-id="${h.id}">🔎 فحص هالخلية</button><div class="g2 mt"><button class="btn ghost" data-a="hsplit" data-id="${h.id}">➗ تقسيم (طرد جديد)</button><button class="btn ghost" data-a="hqueen" data-id="${h.id}">👑 ملكة جديدة</button><button class="btn ghost" data-a="hone" data-v="feed" data-id="${h.id}">🍯 تغذية</button><button class="btn ghost" data-a="hone" data-v="treat" data-id="${h.id}">💊 علاج</button></div>
 <div class="g2 mt"><button class="btn ghost bad" data-a="hloss" data-id="${h.id}" data-v="dead">⚫ نافقة</button><button class="btn ghost" data-a="hloss" data-id="${h.id}" data-v="sold">💰 انباعت</button></div>`:`<button class="btn ghost wide" data-a="hrevive" data-id="${h.id}">إرجاعها للخلايا الحية</button>`}
 <h2 class="sec">الفحوصات</h2>${ins.map(i=>`<div class="li"><div class="gr"><b>${dt(i.t)} · ${i.str} إطار · ${(HST[i.st]||HST.ok)[0]}</b><small>${[i.q?'شفت الملكة':'',i.eggs?'في بيض':'',i.brood?'حضنة '+i.brood+' إطار':'',i.honey?'عسل '+i.honey+' إطار':'',i.tem?'العصبية '+i.tem+'/5':'',(i.dis||[]).join('، '),i.note||''].filter(Boolean).join(' · ')}</small></div></div>`).join('')||'<p class="note">ما في فحوصات</p>'}
 <h2 class="sec">السجل</h2>${L.map(actLi).join('')||'<p class="note">ما في</p>'}<div style="height:40px"></div></main>`};
SH.hiveedit=p=>{const h=hives().find(x=>x.id===p.id);return `<h3>تعديل خلية ${h.no}</h3><div class="g2"><label class="f">الرقم<input id="he_no" value="${esc(h.no)}"></label><label class="f">المنحل<select id="he_y" class="inp">${yards().map(y=>`<option value="${y.id}" ${y.id===h.yid?'selected':''}>${esc(y.name)}</option>`).join('')}</select></label></div>
 <div class="g2"><label class="f">النوع<select id="he_t" class="inp">${HTYPES.map(t=>`<option ${t===h.type?'selected':''}>${t}</option>`).join('')}</select></label><label class="f">السلالة<select id="he_b" class="inp"><option value="">—</option>${BREEDS.map(t=>`<option ${t===h.breed?'selected':''}>${t}</option>`).join('')}</select></label></div>
 <label class="f">سنة الملكة<input id="he_q" inputmode="numeric" value="${esc(h.qy||'')}"></label><label class="f">ملاحظات<input id="he_o" value="${esc(h.note||'')}"></label><button class="btn pri wide" data-a="hesave" data-id="${h.id}">${ic('check')} حفظ</button>`};
A.hesave=d=>{const h=hives().find(x=>x.id===d.id),no=val('he_no').trim();if(no&&no!==String(h.no)&&hByNo(no))return toast('هالرقم مستعمل لخلية تانية');Object.assign(h,{no:no||h.no,yid:val('he_y'),type:val('he_t'),breed:val('he_b'),qy:+val('he_q')||h.qy,note:val('he_o')});flush();back()};
A.hloss=d=>{const h=hives().find(x=>x.id===d.id);ask(d.v==='dead'?`تسجيل الخلية ${h.no} نافقة؟`:`تسجيل الخلية ${h.no} مبيوعة؟`,'تأكيد',()=>{h.st=d.v;bacts().push({id:uid(),k:'loss',t:now(),yid:h.yid,hids:[h.id],note:d.v==='dead'?'نفوق':'بيع'});flush();render()})};
A.hrevive=d=>{const h=hives().find(x=>x.id===d.id);h.st='weak';flush();render()};
A.hsplit=d=>{const h=hives().find(x=>x.id===d.id);ask(`تقسيم الخلية ${h.no}: بتطلع خلية جديدة برقم ${nextNo()}، وبتنقص قوة الأم.`,'تقسيم',()=>{const n=Math.max(2,Math.floor((+h.str||0)/2)),k={id:uid(),no:nextNo(),yid:h.yid,type:h.type,breed:h.breed,qy:new Date().getFullYear(),str:n,st:'ql',li:now(),t:now(),src:h.id,note:'طرد من '+h.no};h.str=Math.max(1,(+h.str||0)-n);hives().push(k);bacts().push({id:uid(),k:'split',t:now(),yid:h.yid,hids:[h.id,k.id],note:`${h.no} ← ${k.no}`});logA(`تقسيم ${h.no} → ${k.no}`);flush();toast(`طلعت الخلية ${k.no} ✅ (لسا بدها ملكة)`,5000);render()})};
A.hqueen=d=>{const h=hives().find(x=>x.id===d.id);h.qy=new Date().getFullYear();if(h.st==='ql')h.st='weak';bacts().push({id:uid(),k:'queen',t:now(),yid:h.yid,hids:[h.id],note:'ملكة جديدة'});flush();toast('انسجّلت الملكة الجديدة 👑');render()};
A.hone=d=>{ui.hsel=new Set([d.id]);A.bact({v:d.v,y:''})};
A.hinsp=d=>{ui.hsel=new Set([d.id]);A.bact({v:'insp',y:''})};

/* ============ الأعمال: فحص، تغذية، علاج، قطاف، ترحيل (لخلية أو لمجموعة أو لمنحل كامل) ============ */
A.bact=d=>{const k=d.v,ids=targetIds(d.y||'');if(!ids.length)return toast('ما في خلايا');const one=ids.length===1?hives().find(h=>h.id===ids[0]):null;
 ui.ba={k,ids,yid:d.y||(one?one.yid:(topE()&&topE().name==='yard'&&topE().p.id)||''),one:one&&one.id,str:one?String(one.str||8):'',st:one?one.st:'ok',q:true,eggs:true,brood:'',honey:'',tem:'3',dis:[],food:FOODS[0],kg:'',cost:'',prod:k==='harv'?'عسل':TREATS[0][1],dsz:TREATS[0][0],wd:k==='treat'?'14':'',hk:HKIND[0],to:'',note:''};
 if(!ui.ba.yid&&k!=='insp'&&yards().length===1)ui.ba.yid=yards()[0].id;open('bact',{},true)};
SH.bact=()=>{const o=ui.ba,n=o.ids.length,tgt=o.one?`خلية رقم ${(hives().find(h=>h.id===o.one)||{}).no}`:`${fmt(n)} خلية${o.yid?' · '+yName(o.yid):''}`;
 const yardSel=o.yid?'':`<label class="f">المنحل<select id="ba_y" class="inp" data-c="bay"><option value="">كل المناحل</option>${yards().map(y=>`<option value="${y.id}">${esc(y.name)}</option>`).join('')}</select></label>`;
 let b='';
 if(o.k==='insp')b=`<div class="g2"><label class="f">قوة النحل (إطارات)<input data-i="bav" data-k="str" inputmode="numeric" value="${esc(o.str)}" placeholder="${o.one?'':'اتركه فاضي ليضل متل ما هو'}"></label><label class="f">إطارات حضنة<input data-i="bav" data-k="brood" inputmode="numeric" value="${esc(o.brood)}"></label></div>
  <label class="f">إطارات عسل/غذاء<input data-i="bav" data-k="honey" inputmode="numeric" value="${esc(o.honey)}"></label>
  <p class="note" style="margin:4px 0">الحالة</p><div class="chips" style="flex-wrap:wrap">${Object.entries(HST).filter(([k])=>k!=='dead'&&k!=='sold').map(([k,[t]])=>`<button class="chip ${o.st===k?'on':''}" data-a="bast" data-v="${k}">${t}</button>`).join('')}</div>
  <div class="chips mt"><button class="chip ${o.q?'on':''}" data-a="batg" data-k="q">👑 شفت الملكة</button><button class="chip ${o.eggs?'on':''}" data-a="batg" data-k="eggs">🥚 في بيض</button></div>
  <p class="note" style="margin:8px 0 4px">أمراض أو مشاكل</p><div class="chips" style="flex-wrap:wrap">${['فاروا','نوزيما','تعفن حضنة','دبور','عث الشمع','تطريد','جوع'].map(x=>`<button class="chip ${o.dis.includes(x)?'on':''}" data-a="badis" data-v="${x}">${x}</button>`).join('')}</div>
  <label class="f mt">العصبية (1 هادية - 5 عصبية)<input data-i="bav" data-k="tem" inputmode="numeric" value="${esc(o.tem)}"></label>`;
 else if(o.k==='feed')b=`<label class="f">نوع الغذاء<select class="inp" data-c="bafood">${FOODS.map(f=>`<option ${f===o.food?'selected':''}>${f}</option>`).join('')}</select></label><div class="g2"><label class="f">الكمية الكلية (كغ أو لتر)<input data-i="bav" data-k="kg" inputmode="decimal" value="${esc(o.kg)}"></label><label class="f">التكلفة<input data-i="bav" data-k="cost" inputmode="decimal" value="${esc(o.cost)}"></label></div>${num(o.kg)>0&&n?`<p class="note">يعني ${fmt(r3(num(o.kg)/n))} لكل خلية</p>`:''}`;
 else if(o.k==='treat')b=`<p class="note" style="margin:0 0 4px">المرض</p><div class="chips" style="flex-wrap:wrap">${[...new Set(TREATS.map(t=>t[0]))].map(x=>`<button class="chip ${o.dsz===x?'on':''}" data-a="badz" data-v="${x}">${x}</button>`).join('')}</div>
  <label class="f mt">الدوا<input data-i="bav" data-k="prod" list="trl" value="${esc(o.prod)}"><datalist id="trl">${TREATS.map(t=>`<option value="${t[1]}">`).join('')}</datalist></label><div class="g2"><label class="f">فترة الأمان قبل القطاف (يوم)<input data-i="bav" data-k="wd" inputmode="numeric" value="${esc(o.wd)}"></label><label class="f">التكلفة<input data-i="bav" data-k="cost" inputmode="decimal" value="${esc(o.cost)}"></label></div>`;
 else if(o.k==='harv'){const wd=wdActive(o.yid);b=`${wd.length?`<div class="warn">${ic('bell')}<span>⚠️ في علاج بهالمنحل، فترة الأمان لـ ${isoD(Math.max(...wd.map(a=>a.t+a.wd*D1)))}</span></div>`:''}<p class="note" style="margin:0 0 4px">المنتج</p><div class="chips" style="flex-wrap:wrap">${HPROD.map(x=>`<button class="chip ${o.prod===x?'on':''}" data-a="bapr" data-v="${x}">${x}</button>`).join('')}</div>
  ${o.prod==='عسل'?`<label class="f mt">نوع العسل<input data-i="bav" data-k="hk" list="hkl" value="${esc(o.hk)}"><datalist id="hkl">${HKIND.map(x=>`<option value="${x}">`).join('')}</datalist></label>`:''}
  <label class="f">الكمية (${o.prod==='طرود نحل'||o.prod==='ملكات'?'عدد':'كغ'})<input data-i="bav" data-k="kg" inputmode="decimal" value="${esc(o.kg)}"></label>${opt('ضيفها للمخزون للبيع','بتطلع بشاشة البيع وبتنقص لما تبيع',sw(o.stk!==false,'batg2','stk'))}`}
 else if(o.k==='move')b=`<label class="f">لوين؟<select class="inp" data-c="bato"><option value="">اختار المنحل</option>${yards().filter(y=>y.id!==o.yid).map(y=>`<option value="${y.id}" ${o.to===y.id?'selected':''}>${esc(y.name)}</option>`).join('')}</select></label><label class="f">تكلفة النقل<input data-i="bav" data-k="cost" inputmode="decimal" value="${esc(o.cost)}"></label>`;
 return `<h3>${AK[o.k]}</h3><p class="note">على: <b>${tgt}</b></p>${o.one||ui.hsel&&ui.hsel.size?'':yardSel}${b}<label class="f">ملاحظة<input data-i="bav" data-k="note" value="${esc(o.note)}"></label><label class="f">التاريخ<input type="date" id="ba_d" value="${isoD(Date.now())}"></label><button class="btn pri wide" data-a="basave">${ic('check')} حفظ</button>`};
IN.bav=(v,el)=>{ui.ba[el.dataset.k]=v};
CH.bay=v=>{ui.ba.yid=v;ui.ba.ids=targetIds(v);render()};CH.bafood=v=>{ui.ba.food=v};CH.bato=v=>{ui.ba.to=v};
A.bast=d=>{ui.ba.st=d.v;render()};A.batg=d=>{ui.ba[d.k]=!ui.ba[d.k];render()};A.batg2=d=>{ui.ba[d.k]=ui.ba[d.k]===false;render()};
A.badis=d=>{const l=ui.ba.dis;const i=l.indexOf(d.v);i<0?l.push(d.v):l.splice(i,1);render()};
A.badz=d=>{ui.ba.dsz=d.v;const t=TREATS.find(x=>x[0]===d.v);if(t)ui.ba.prod=t[1];render()};A.bapr=d=>{ui.ba.prod=d.v;render()};
A.basave=()=>{const o=ui.ba,dv=val('ba_d'),t=dv&&dv!==isoD(Date.now())?new Date(dv+'T12:00:00').getTime():now(),ids=o.ids,set=new Set(ids),cost=num(o.cost),cur=S().cur;
 const yid=o.yid||(ids.length?(hives().find(h=>h.id===ids[0])||{}).yid:'');const store=ids.length<=5000?ids:[];
 if(o.k==='insp'){const str=o.str===''?null:Math.round(num(o.str));(DB.binsp=DB.binsp||[]);
  for(const h of hives())if(set.has(h.id)){if(str!=null)h.str=str;h.st=o.st;h.li=t;if(ids.length<=200)DB.binsp.push({id:uid(),hid:h.id,t,str:h.str,st:o.st,q:o.q,eggs:o.eggs,brood:num(o.brood)||0,honey:num(o.honey)||0,tem:num(o.tem)||0,dis:o.dis.slice(),note:o.note})}
  if(DB.binsp.length>60000)DB.binsp.splice(0,DB.binsp.length-60000);bacts().push({id:uid(),k:'insp',t,yid,hids:store,cnt:ids.length,note:[(HST[o.st]||[''])[0],o.dis.join('، '),o.note].filter(Boolean).join(' · ')})}
 else if(o.k==='feed'){bacts().push({id:uid(),k:'feed',t,yid,hids:store,cnt:ids.length,food:o.food,kg:num(o.kg),cost,cur,note:o.note});if(cost>0)DB.expenses.push({id:uid(),amt:cost,cur,cat:'تغذية النحل',note:`${o.food} · ${ids.length} خلية`,t,drawer:false})}
 else if(o.k==='treat'){bacts().push({id:uid(),k:'treat',t,yid,hids:store,cnt:ids.length,dis:o.dsz,prod:o.prod,wd:Math.round(num(o.wd)),cost,cur,note:o.note});if(cost>0)DB.expenses.push({id:uid(),amt:cost,cur,cat:'علاجات النحل',note:`${o.prod} · ${ids.length} خلية`,t,drawer:false})}
 else if(o.k==='harv'){const kg=num(o.kg);if(!(kg>0))return toast('اكتب الكمية');const wd=wdActive(yid);if(wd.length&&o.prod==='عسل'&&!o.wdok){o.wdok=true;return toast('⚠️ في علاج وفترة الأمان ما خلصت. إذا متأكد اكبس حفظ مرة تانية',6000)}
  const nm=o.prod==='عسل'?'عسل '+(o.hk||'').trim():o.prod;bacts().push({id:uid(),k:'harv',t,yid,hids:store,cnt:ids.length,prod:o.prod,kind:o.prod==='عسل'?o.hk:'',kg,note:o.note});
  if(o.stk!==false){let p=DB.products.find(x=>norm(x.name)===norm(nm));if(!p){p={id:uid(),name:nm,price:0,cur:S().cur,cost:0,track:true,stock:0,cat:'منتجات المنحل',barcode:''};DB.products.push(p);if(!DB.cats.includes('منتجات المنحل'))DB.cats.push('منتجات المنحل')}p.track=true;p.stock=r3((+p.stock||0)+kg);if(!p.price)toast(`انضاف ${fmt(kg)} لـ "${nm}" بالمخزون. حط سعرو من المنتجات`,6000)}}
 else if(o.k==='move'){if(!o.to)return toast('اختار المنحل');for(const h of hives())if(set.has(h.id))h.yid=o.to;bacts().push({id:uid(),k:'move',t,yid,to:o.to,hids:store,cnt:ids.length,cost,cur,note:o.note});if(cost>0)DB.expenses.push({id:uid(),amt:cost,cur,cat:'ترحيل النحل',note:`${ids.length} خلية → ${yName(o.to)}`,t,drawer:false})}
 logA(`${AK[o.k]}: ${ids.length} خلية`);flush();ui.ba=null;ui.hsel=new Set();ui.hmulti=false;back();toast(`انحفظ ✅ (${fmt(ids.length)} خلية)`)};

/* ============ ملصقات الخلايا (باركود برقم الخلية) ============ */
A.hlabels=d=>{const ids=targetIds(d.y||''),l=hives().filter(h=>ids.includes(h.id)).sort((a,b)=>(+a.no)-(+b.no));if(!l.length)return toast('ما في خلايا');if(l.length>2400)return toast('الحد 2400 ملصق بالمرة، حدد أقل');
 ask(`طباعة ${fmt(l.length)} ملصق (${Math.ceil(l.length/24)} ورقة A4)؟`,'جهّز',async()=>{toast('عم نجهّز…',8000);const o=S(),k=[o.labName,o.labPrice];o.labName=true;o.labPrice=false;
  try{const u=await labelsA4PDF(l.map(h=>({name:`خلية ${h.no} · ${yName(h.yid)}`,barcode:'H'+h.no,price:0,cur:S().cur})));await shareFile(`ملصقات-خلايا-${isoD(Date.now())}.pdf`,'application/pdf',u8b64(u),true);toast('جاهزين ✅ اطبعهن على ورق لاصق A4 (24)')}catch(e){toast('ما زبط: '+(e&&e.message||e),5000)}finally{o.labName=k[0];o.labPrice=k[1]}})};

/* ============ التقرير ============ */
SH.beerep=()=>{const y0=ui.byr||new Date().getFullYear(),st=new Date(y0,0,1).getTime(),en=new Date(y0+1,0,1).getTime()-1,cur=S().cur;
 const rows=yards().map(y=>{const s=yStats(y.id),h=harvSum(st,en,y.id),c=DB.expenses.filter(e=>e.t>=st&&e.t<=en&&/النحل|خلايا/.test(e.cat||'')&&(e.note||'').length).length;return {y,s,h}});
 const tot=harvSum(st,en,''),cost=roundM(DB.expenses.filter(e=>e.t>=st&&e.t<=en&&/النحل|خلايا/.test(e.cat||'')).reduce((a,e)=>a+conv(e.amt,e.cur,cur),0));
 const sales=roundM(DB.sales.filter(s=>!s.refunded&&s.t>=st&&s.t<=en).reduce((a,s)=>a+conv(s.total,s.cur,cur,s.rate),0)),alive=yStats('').n,dead=hives().filter(h=>h.st==='dead').length;
 return `<h3>📊 تقرير المنحل ${y0}</h3><div class="chips">${[y0-1,y0,y0+1].filter(x=>x<=new Date().getFullYear()).map(x=>`<button class="chip ${x===y0?'on':''}" data-a="byr" data-v="${x}">${x}</button>`).join('')}</div>
 <div class="kv mt"><span>الخلايا الحية</span><b>${fmt(alive)}</b></div><div class="kv"><span>النفوق</span><b>${fmt(dead)}${alive+dead?` (${Math.round(dead/(alive+dead)*100)}%)`:''}</b></div>
 ${Object.entries(tot).map(([k,v])=>`<div class="kv"><span>${esc(k)}</span><b>${fmt(v)} ${k==='طرود نحل'||k==='ملكات'?'':'كغ'}</b></div>`).join('')||'<p class="note">ما في قطاف بهالسنة</p>'}
 ${tot['عسل']&&alive?`<div class="kv"><span>متوسط العسل للخلية</span><b>${fmt(r3(tot['عسل']/alive))} كغ</b></div>`:''}
 <div class="kv"><span>المبيعات</span><b>${money(sales)}</b></div><div class="kv"><span>تكاليف (تغذية، علاج، ترحيل، شراء)</span><b style="color:var(--bad)">− ${money(cost)}</b></div>
 <div class="tag lg mt" style="display:flex;justify-content:space-between;padding:12px"><span>الصافي التقريبي</span><span>${money(roundM(sales-cost))}</span></div>
 <h2 class="sec">حسب المنحل</h2>${rows.map(r=>`<div class="li"><div class="gr"><b>${esc(r.y.name)}</b><small>${fmt(r.s.n)} خلية · ${Object.entries(r.h).map(([k,v])=>k+' '+fmt(v)).join(' · ')||'ما في قطاف'}${r.h['عسل']&&r.s.n?` · ${fmt(r3(r.h['عسل']/r.s.n))} كغ/خلية`:''}</small></div></div>`).join('')}
 <button class="btn wa wide mt" data-a="beewa">${ic('wa')} إرسال التقرير</button>`};
A.byr=d=>{ui.byr=+d.v;render()};
A.beewa=()=>{const y0=ui.byr||new Date().getFullYear(),st=new Date(y0,0,1).getTime(),en=new Date(y0+1,0,1).getTime()-1,tot=harvSum(st,en,''),s=yStats('');
 shareText(`🐝 *تقرير ${S().store||'المنحل'} ${y0}*\nالخلايا الحية: ${fmt(s.n)} · متوسط القوة ${s.avg} إطار\n`+Object.entries(tot).map(([k,v])=>`${k}: ${fmt(v)}`).join('\n')+'\n──────────\n'+yards().map(y=>{const t=yStats(y.id),h=harvSum(st,en,y.id);return `${y.name}: ${fmt(t.n)} خلية${h['عسل']?' · عسل '+fmt(h['عسل'])+' كغ':''}`}).join('\n'))};
{const f=reportText;reportText=function(k,hp){let t=f(k,hp);const [st,en]=prange(k),h=harvSum(st,en,''),L=bacts().filter(a=>a.t>=st&&a.t<=en);if(!L.length)return t;
 return t+`\n──────────\n🐝 *المنحل*\nالخلايا الحية: ${fmt(yStats('').n)}\n`+Object.entries(h).map(([a,v])=>`قطاف ${a}: ${fmt(v)}`).join('\n')+`\nفحوصات: ${L.filter(a=>a.k==='insp').reduce((x,a)=>x+(a.cnt||0),0)} · تغذية: ${L.filter(a=>a.k==='feed').length} · علاج: ${L.filter(a=>a.k==='treat').length}`}}
/* شكل خانات الخلايا */
document.head.insertAdjacentHTML('beforeend',`<style>.hgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:8px;margin-top:10px}.hcell{background:var(--card);border:2px solid var(--line);border-radius:14px;padding:8px 4px;display:flex;flex-direction:column;align-items:center;gap:2px;position:relative;min-height:74px}
.hcell b{font-size:18px}.hcell small{font-size:11px;color:var(--mut)}.hcell i{font-style:normal;font-size:11px;font-weight:700}.hcell.ok i{color:var(--ok)}.hcell.low i{color:#B7791F}.hcell.out i{color:var(--bad)}.hcell.on{border-color:var(--pri);background:var(--okbg);box-shadow:0 0 0 2px var(--pri)}.hcell em{position:absolute;top:4px;inset-inline-start:6px;font-style:normal;color:var(--bad);font-weight:800}</style>`);
window.__k20={yards,hives,bacts,addHives,yStats,harvSum};
}
/* نهاية p20.js */
