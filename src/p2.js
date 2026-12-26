(()=>{'use strict';
/* ============ الإعدادات الثابتة (بتتعدل من هون) ============ */
const VERSION='1.1.0';const EDITION='__ED__';const PARTS='__PT__'==='1';const FACT='__FT__'==='1';const POUL='__PL__'==='1';const WASH='__WS__'==='1';const HAL='__HL__'==='1';const LITE=EDITION==='orders',KIND=['shop','acc','phone','pharm','cloth','build','solar','whole','stone','stat','sweet','bake','vet','inst','dev','bee','farm','decor','fuel','cdel','moto','barber'].includes(EDITION)?'shop':'rest',APPNAME=PARTS?'الخنساء لقطع الغيار':FACT?'الخنساء للمعامل':POUL?'الخنساء لمذابح الفروج':WASH?'الخنساء لمغاسل السيارات':HAL?'الخنساء لسوق الهال':LITE?'الخنساء طلبات':EDITION==='fuel'?'الخنساء لمحطات الوقود':EDITION==='decor'?'الخنساء للديكور والإنارة والسيراميك':EDITION==='inst'?'الخنساء للتقسيط':EDITION==='dev'?'الخنساء للتطوير والاستثمار العقاري':EDITION==='cdel'?'الخنساء لتوصيل الألبسة':EDITION==='moto'?'الخنساء لوكالات الدراجات النارية':EDITION==='barber'?'الخنساء لصالونات الحلاقة والأكاديميات':EDITION==='farm'?'الخنساء للمشاريع الزراعية':EDITION==='bee'?'الخنساء للمناحل':EDITION==='stat'?'الخنساء للمكتبات والقرطاسية':EDITION==='sweet'?'الخنساء لمحلات الحلويات':EDITION==='bake'?'الخنساء للأفران والمخابز':EDITION==='vet'?'الخنساء للصيدليات البيطرية والزراعية':EDITION==='cloth'?'الخنساء للألبسة والأحذية':EDITION==='build'?'الخنساء لمواد البناء والأدوات الصحية':EDITION==='solar'?'الخنساء للطاقة الشمسية':EDITION==='stone'?'الخنساء للمناشر ومعامل الحجر':EDITION==='whole'?'الخنساء لتجار الجملة والموزعين':EDITION==='acc'?'الخنساء محاسب':EDITION==='phone'?'الخنساء موبايل':EDITION==='pharm'?'الخنساء صيدلية':EDITION==='rest'?'الخنساء للمطاعم':'الخنساء كاشير';
const ENM=({pharm:['الصيدلية','صيدلية الخنساء'],vet:['الصيدلية','صيدلية الخنساء البيطرية'],cloth:['المحل','الخنساء للألبسة'],barber:['الصالون','صالون الخنساء'],sweet:['المحل','حلويات الخنساء'],bake:['الفرن','فرن الخنساء'],fuel:['المحطة','محطة الخنساء'],farm:['المشروع','مشاريع الخير الزراعية'],wash:['المغسلة','مغسلة الخنساء'],hal:['المحل','محل الخنساء لسوق الهال']})[WASH?'wash':HAL?'hal':EDITION]||null;
const SUPPORT='963934664381';           // واتساب الدعم والتفعيل
const SECRET='Kh7#aNs4-c@sh1er/26x';    // سر توليد أكواد التفعيل (لازم يطابق صفحة المولّد)
const FREE_OPS=40;                      // عمليات البيع المجانية
const PACKS=[
 {id:1,type:'days',n:30,name:'اشتراك شهري',desc:'مبيعات بلا حدود لمدة 30 يوم',price:10},
 {id:2,type:'days',n:365,name:'اشتراك سنوي',desc:'مبيعات بلا حدود لمدة سنة كاملة',price:50},
 {id:3,type:'life',n:0,name:'مدى الحياة',desc:'العرض التوفيري: ادفع مرة واحدة واستخدم للأبد',price:150,best:true}
];
const DCODES={}; /* أكواد الخصم موقّفة: الموبايل 150$ واللابتوب 250$ مدى الحياة */const dcOff=()=>{const c=String(S().dcode||'').toUpperCase().trim();return DCODES[c]||0};const pkPrice=k=>k.type==='life'?k.price-dcOff():k.price;

/* ============ أدوات عامة ============ */
const $=(s,r=document)=>r.querySelector(s);
const app=$('#app');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const toLatin=s=>String(s==null?'':s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/٫/g,'.').replace(/٬/g,'');
const num=v=>{let s=toLatin(v).trim();const m=s.match(/^(\d+)\s*\/\s*(\d+)$/);if(m&&+m[2])return +m[1]/+m[2];const n=parseFloat(s.replace(/,/g,'.').replace(/[^\d.\-]/g,''));return isFinite(n)?n:0};
const r3=x=>Math.round(x*1000)/1000;
const fmt=n=>Number(n||0).toLocaleString('en-US',{maximumFractionDigits:2});
/* وحدة القياس: بنظام المذابح كل شي بالكيلو، إلا الصنف يلي وحدتو «قطعة». بباقي الأنظمة ما بيتغيّر شي */
const uomT=pid=>{if(!POUL||!pid)return '';const p=DB.products.find(x=>x.id===pid);return p&&p.uom==='pc'?'قطعة':'كغ'},uqT=(pid,q)=>POUL&&pid?fmt(q)+' '+uomT(pid):fq(q),perU=pid=>POUL&&pid?(uomT(pid)==='قطعة'?'للقطعة':'للكيلو'):'للوحدة',uqN=(n,q)=>{if(!POUL)return fq(q);const p=DB.products.find(x=>x.name===n);return p?uqT(p.id,q):fmt(q)};
const fq=q=>({0.25:'¼',0.5:'½',0.75:'¾'}[q]||fmt(q));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const p2=n=>String(n).padStart(2,'0');
const dt=t=>{const d=new Date(t);return `${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}`};
const dday=t=>{const d=new Date(t);return `${d.getFullYear()}${p2(d.getMonth()+1)}${p2(d.getDate())}`};
const norm=s=>toLatin(String(s||'').toLowerCase()).replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/\s+/g,' ').trim();
function hash(s){let a=2166136261,b=5381;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,16777619);b=(Math.imul(b,33)^c)>>>0}return ((a>>>0)^Math.imul(b,2654435761))>>>0}

let toastT;
function toast(msg,ms){const t=$('#toast');t.innerHTML=`<div>${esc(msg)}</div>`;clearTimeout(toastT);toastT=setTimeout(()=>t.innerHTML='',ms||2600)}
const errT=e=>{const m=e&&(e.message||e.errorMessage||(typeof e==='string'?e:''));return m?'\n('+String(m).slice(0,160)+')':''};

/* ============ قاعدة البيانات (محفوظة على الجهاز) ============ */
const fresh=()=>({v:1,ready:false,
 settings:{store:'',user:'',phone:'',logo:'',footer:'شكراً لتعاملكم معنا',cur:'SYP',rate:130,rounding:true,theme:'light',
  beep:true,vibrate:true,showLast:true,lowAlert:!LITE,lowAt:5,log:true,pin:'',quick:[0.25,0.5,1,2,3],cols:3,list:false,paper:80,pw:576,dark:1,ls:24,owner:'',kind:KIND,
  ownerName:'',costOn:KIND==='shop',tables:KIND==='rest'?10:0,wide:true,discOn:true,discs:[5,7,10],whole:false,users:[],askUser:false,dual:true,autoPrint:false,autoK:true,copies:1,drawer:false,tmpl:'classic',fs:1,bkRemind:'week',lastShare:0,lastAuto:0,rateAuto:true,rateAt:0,closeOn:false,labels:false,expiry:false,expDays:30,repWeek:true,repMonth:true,lastRepW:0,lastRepM:0,agreed:0},
 products:[],sales:[],customers:[],ledger:[],cats:[],log:[],orders:[],expenses:[],workers:[],suppliers:[],sledger:[],closes:[],mats:[],counts:[],reg:null,remote:null,seq:0,oseq:0,oday:'',
 lic:{dev:String(100000+Math.floor(Math.random()*900000)),serial:0,left:FREE_OPS,until:0,last:0,first:Date.now()}});
let DB=fresh();
const S=()=>DB.settings;
/* كل نظام على اللابتوب إلو تخزين لحالو (لأن كل أنظمة الخنساء عاللابتوب بتتشارك نفس مجلد البيانات) */
const SEP=EDITION!=='dev'&&EDITION!=='shop'&&!!(window.khDesktop&&window.khDesktop.print);
const SNAME=EDITION==='dev'?'khansa-dev':(PARTS||FACT||POUL||WASH||HAL)?'khansa-ed-'+(PARTS?'parts':FACT?'fact':WASH?'wash':HAL?'hal':'poultry'):SEP?'khansa-ed-'+EDITION:'khansa-cashier',LSK=EDITION==='dev'?'khansa-dev-db':(PARTS||FACT||POUL||WASH||HAL)?'khansa-ed-'+(PARTS?'parts':FACT?'fact':WASH?'wash':HAL?'hal':'poultry')+'-db':SEP?'khansa-ed-'+EDITION+'-db':'khansa-db';
const store={idb:null,mem:false,sep:SEP,
 legacy(){return new Promise(res=>{try{const r=indexedDB.open('khansa-cashier',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{const db=r.result;try{const q=db.transaction('kv').objectStore('kv').get('db');q.onsuccess=()=>{const v=q.result||null;if(v){res(v);return}try{const s=localStorage.getItem('khansa-db');res(s?JSON.parse(s):null)}catch(e){res(null)}};q.onerror=()=>res(null)}catch(e){res(null)}};r.onerror=()=>res(null)}catch(e){res(null)}})},
 markLegacy(ed){return new Promise(res=>{try{const r=indexedDB.open('khansa-cashier',1);r.onsuccess=()=>{const db=r.result;try{const os=db.transaction('kv','readwrite').objectStore('kv'),q=os.get('db');q.onsuccess=()=>{const v=q.result;if(v){v.claimedBy=ed;os.put(v,'db')}res()};q.onerror=()=>res()}catch(e){res()}};r.onerror=()=>res()}catch(e){res()}})},
 open(){return new Promise(res=>{try{const r=indexedDB.open(SNAME,1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{store.idb=r.result;res()};r.onerror=()=>res();r.onblocked=()=>res()}catch(e){res()}})},
 get(){return new Promise(res=>{if(store.idb){try{const q=store.idb.transaction('kv').objectStore('kv').get('db');q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null);return}catch(e){}}
  try{const s=localStorage.getItem(LSK);res(s?JSON.parse(s):null)}catch(e){store.mem=true;res(null)}})},
 set(v){if(store.idb){try{store.idb.transaction('kv','readwrite').objectStore('kv').put(v,'db');return}catch(e){}}
  try{localStorage.setItem(LSK,JSON.stringify(v))}catch(e){store.mem=true}}};
let saveT;
function save(){clearTimeout(saveT);saveT=setTimeout(flush,200)}
function flush(){clearTimeout(saveT);store.set(JSON.parse(JSON.stringify(DB)))}
function adopt(d){const f=fresh();DB=Object.assign(f,d);DB.settings=Object.assign(fresh().settings,d.settings||{});DB.lic=Object.assign(f.lic,d.lic||{});
 for(const k of ['products','sales','customers','ledger','cats','log','orders','expenses','workers','suppliers','sledger','closes','mats','counts'])if(!Array.isArray(DB[k]))DB[k]=[];
 if(!DB.lic.first)DB.lic.first=Date.now();if(!Array.isArray(DB.settings.users))DB.settings.users=[];DB.settings.kind=KIND;if(LITE){DB.settings.costOn=false;DB.settings.lowAlert=false;DB.settings.users=[]}}
function logA(x){if(!S().log)return;DB.log.unshift({t:Date.now(),x});if(DB.log.length>500)DB.log.length=500}

/* ============ العملات والأسعار ============ */
const money=(v,c)=>{c=c||S().cur;return c==='USD'?'$'+fmt(v):fmt(v)+' ل.س'};
const roundM=(v,c)=>{c=c||S().cur;if(c==='USD')return Math.round(v*100)/100;return S().rounding?Math.round(v/5)*5:Math.round(v)};
const conv=(v,from,to,rate)=>{rate=rate||S().rate||1;if(from===to)return v;return from==='USD'?v*rate:v/rate};
const pPrice=p=>roundM(conv(p.price,p.cur,S().cur));
const pCost=p=>p.cost?roundM(conv(p.cost,p.ccur||p.cur,S().cur)):0;
const prodById=id=>DB.products.find(p=>p.id===id);
const pHay=p=>norm((p.name||'')+' '+(p.cat||'')+' '+(p.barcode||'')+' '+String(p.units||'').replace(/[=@#,،]/g,' ')+(p.oem||p.xr||p.fit||p.brn?' '+toLatin([p.oem,p.xr,p.fit,p.brn].filter(Boolean).join(' ')).replace(/[,،;]/g,' ')+' '+toLatin([p.oem,p.xr].filter(Boolean).join(',')).split(/[,،;]/).map(x=>x.replace(/[\s\-\.\/_]/g,'')).join(' '):''));
const pMatch=(p,q)=>{if(!q)return true;const h=pHay(p);return q.split(' ').every(w=>h.includes(w))};
const pSort=(l,q)=>{if(!q)return l;const t=toLatin(q).trim();return l.slice().sort((a,b)=>((b.barcode===t)-(a.barcode===t))||((norm(b.name).startsWith(q))-(norm(a.name).startsWith(q))))};
const bcNorm=c=>toLatin(String(c||'')).replace(/[^0-9A-Za-z\-]/g,'');const bcKey=c=>bcNorm(c).replace(/^0+(?=\d)/,'').toUpperCase();
const prodByCode=c=>{c=bcNorm(c);if(!c)return null;const k=bcKey(c);return DB.products.find(p=>p.barcode===c)||DB.products.find(p=>p.barcode&&bcKey(p.barcode)===k)||null};
const custById=id=>DB.customers.find(c=>c.id===id);
/* مادة أولية بلا سعر بيع: ما بتطلع بالكاشير */
const noSell=p=>(FACT&&!!p.raw&&!(+p.price>0))||(WASH&&!!p.wsv),sellCats=()=>FACT||WASH?DB.cats.filter(c=>{const l=DB.products.filter(p=>p.cat===c);return !l.length||l.some(p=>!noSell(p))}):DB.cats;
const balance=cid=>roundM(DB.ledger.filter(l=>l.cid===cid).reduce((s,l)=>s+conv(l.amt,l.cur,S().cur),0));

/* ============ السلة ============ */
const carts={sale:[],quick:[]};
const cartTotal=c=>roundM(c.reduce((s,i)=>s+i.price*i.qty,0));
const cartCount=c=>r3(c.reduce((s,i)=>s+i.qty,0));
function addCart(cn,p,q){const cart=carts[cn];let it=cart.find(x=>x.pid===p.id);
 if(it)it.qty=r3(it.qty+q);else{it={pid:p.id,name:p.name,price:curPrice(p),cost:pCost(p),qty:q};cart.push(it)}return it}
const inCart=(cn,pid)=>{const it=carts[cn].find(x=>x.pid===pid);return it?it.qty:0};

/* ============ الصوت والاهتزاز ============ */
let actx;
function beep(ok){if(!S().beep)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();
 const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=ok===false?280:1500;g.gain.value=.16;o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+(ok===false?.28:.09))}catch(e){}}
function buzz(){if(S().vibrate&&navigator.vibrate){try{navigator.vibrate(45)}catch(e){}}}

/* ============ الترخيص والتفعيل ============ */
function licNow(){const l=DB.lic,n=Math.max(Date.now(),l.last||0);if(n-(l.last||0)>60000){l.last=n;save()}return n}
const licTime=()=>DB.lic.until>licNow();
const licLife=()=>!!(DB.lic.until&&DB.lic.until-Date.now()>36500*864e5);
const graceOut=()=>!licLife()&&!!(ADMIN_URL&&DB.lic.lastOk&&Date.now()-DB.lic.lastOk>7*864e5);
const licCan=()=>!DB.lic.blocked&&!graceOut()&&(licTime()||trialLeft()>0);
function licText(){if(DB.lic.blocked)return 'الاشتراك موقوف، تواصل مع الدعم';if(graceOut())return 'اتصل بالإنترنت للتحقق من الاشتراك';if(licTime()){const d=Math.ceil((DB.lic.until-licNow())/864e5);if(d>36500)return 'اشتراك مدى الحياة فعّال';return `الاشتراك فعّال، باقي ${d} يوم`}
 const t=trialLeft();return t>0?`تجربة مجانية: باقي ${t} ${t>2&&t<11?'أيام':'يوم'} من ${TRIAL_DAYS}`:'انتهت الفترة التجريبية، فعّل الاشتراك للمتابعة'}
const codeFor=(dev,serial,pk)=>String(pk)+String(hash(`${SECRET}|${dev}|${serial}|${pk}`)%1e7).padStart(7,'0');
const reqCode=()=>`${DB.lic.dev}-${DB.lic.serial+1}`;
function activate(code){code=toLatin(code).replace(/\D/g,'');if(code.length!==8)return 'الكود لازم يكون 8 أرقام';
 const pk=PACKS.find(p=>p.id===+code[0]),l=DB.lic;
 if(!pk||code!==codeFor(l.dev,l.serial+1,pk.id))return 'الكود غير صحيح لهذا الجهاز';
 l.serial++;if(pk.type==='life')l.until=Math.max(l.until,licNow())+200*365*864e5;else if(pk.type==='days')l.until=Math.max(l.until,licNow())+pk.n*864e5;else l.left+=pk.n;
 logA('تفعيل: '+pk.name);flush();return ''}

/* ============ البيع والإرجاع ============ */
const shamPart=s=>s.method==='sham'?s.paid:s.method==='mix'?Math.min(s.paid,s.ps||0):0,cashPart=s=>roundM(s.paid-shamPart(s));
/* الضريبة: excl فوق السعر، incl ضمن السعر */
function taxOf(cart,sub,disc){const o=S(),r=+o.taxRate||0;if(!r||(o.taxMode!=='excl'&&o.taxMode!=='incl'))return {add:0,tax:0};
 let tb=0;for(const i of cart){const p=i.pid&&prodById(i.pid);if(p&&p.taxEx)continue;tb+=i.price*i.qty}if(sub>0&&disc)tb*=Math.max(0,(sub-disc)/sub);
 if(o.taxMode==='excl'){const x=roundM(tb*r/100);return {add:x,tax:x}}return {add:0,tax:roundM(tb-tb/(1+r/100))}}
function makeSale(paid,method,cid,meta){const cart=carts.sale,cur=S().cur,sub=cartTotal(cart),disc=discAmt(sub),tx=taxOf(cart,sub,disc),total=roundM(sub-disc+tx.add);
 paid=Math.max(0,Math.min(roundM(paid),total));const remaining=roundM(total-paid);
 const sale={id:uid(),no:++DB.seq,t:Date.now(),cur,rate:S().rate,total,paid,remaining,method,tax:tx.tax,taxM:tx.tax?S().taxMode:'',taxR:tx.tax?+S().taxRate:0,ps:method==='mix'?roundM(Math.min(paid,ui.pay.ps||0)):0,cid:cid||'',by:curUserName(),sub,disc,dpct:disc?(ui.pay.dp||0):0,whole:!!(S().whole&&ui.whole),
  items:cart.map(i=>Object.assign({pid:i.pid||'',name:i.name,price:i.price,cost:i.cost||0,qty:i.qty,note:i.note||''},i.uq>1?{uq:i.uq}:{}))};
 if(meta){sale.ord={no:meta.no,type:meta.type,table:meta.table||'',name:meta.name||'',phone:meta.phone||'',addr:meta.addr||''};if(meta.id)DB.orders=DB.orders.filter(o=>o.id!==meta.id)}
 for(const i of cart){const p=i.pid&&prodById(i.pid),q=r3(i.qty*(i.uq||1));if(p){if(p.track)p.stock=r3(p.stock-q);p.sold=r3((p.sold||0)+q)}}
 if(remaining>0&&cid)DB.ledger.push({id:uid(),cid,sid:sale.id,amt:remaining,cur,t:sale.t,note:'فاتورة رقم '+sale.no});
 if(!licTime())DB.lic.left=Math.max(0,DB.lic.left-1);
 DB.sales.unshift(sale);logA(`بيع رقم ${sale.no} بقيمة ${money(total)}`);carts.sale=[];flush();return sale}
function refundSale(s){if(s.refunded)return;s.refunded=Date.now();
 for(const i of s.items){const p=i.pid&&prodById(i.pid),q=r3(i.qty*(i.uq||1));if(p){if(p.track)p.stock=r3(p.stock+q);p.sold=Math.max(0,r3((p.sold||0)-q))}}
 if(s.remaining>0&&s.cid)DB.ledger.push({id:uid(),cid:s.cid,sid:s.id,amt:-s.remaining,cur:s.cur,t:Date.now(),note:'إرجاع فاتورة رقم '+s.no});
 logA(`إرجاع فاتورة رقم ${s.no}`);flush()}
const PERIODS={today:'اليوم',week:'آخر 7 أيام',month:'آخر 30 يوم',mon:'هالشهر',custom:'فترة محددة',all:'الكل'};
function pStart(k){if(k==='today'){const d=new Date();d.setHours(0,0,0,0);return d.getTime()}return k==='week'?Date.now()-7*864e5:k==='month'?Date.now()-30*864e5:0}
function stats(k){const [st,en]=prange(k),cur=S().cur,o={n:0,rev:0,profit:0,nocost:0,cash:0,sham:0,debt:0};
 for(const s of DB.sales){if(s.refunded||s.t<st||s.t>en)continue;o.n++;o.rev+=conv(s.total,s.cur,cur,s.rate);
  o.cash+=conv(cashPart(s),s.cur,cur,s.rate);o.sham+=conv(shamPart(s),s.cur,cur,s.rate);o.debt+=conv(s.remaining,s.cur,cur,s.rate);
  for(const i of s.items){if(i.cost>0)o.profit+=conv((i.price-i.cost)*i.qty,s.cur,cur,s.rate);else o.nocost++}if(s.disc)o.profit-=conv(s.disc,s.cur,cur,s.rate);o.disc=(o.disc||0)+conv(s.disc||0,s.cur,cur,s.rate)}
 return o}

/* ============ نص الفاتورة وواتساب ============ */
function receiptText(s){const m=v=>money(v,s.cur),c=s.cid&&custById(s.cid);
 let t=`🧾 *${S().store||'فاتورة مبيعات'}*\nفاتورة رقم ${s.no}\n${dt(s.t)}\n`;if(s.by)t+=`الكاشير: ${s.by}\n`;if(s.ord)t+=ordLabel(s.ord)+'\n';if(c)t+=`الزبون: ${c.name}\n`;t+='──────────\n';
 s.items.forEach((i,k)=>{t+=`${k+1}) ${i.name}${i.note?' ('+i.note+')':''}\n    ${uqT(i.pid,i.qty)} × ${m(i.price)} = ${m(roundM(i.price*i.qty,s.cur))}\n`});
 t+='──────────\n';if(s.disc)t+=`المجموع: ${m(s.sub)}\nالخصم${s.dpct?' '+s.dpct+'%':''}: −${m(s.disc)}\n`;t+=`*الإجمالي: ${m(s.total)}*\n`;if(S().dual){const o=otherAmt(s.total,s.cur,s.rate);t+=`ما يعادل: ${money(o.v,o.c)}\n`}if(s.remaining>0)t+=`المدفوع: ${m(s.paid)}\nالمتبقي: ${m(s.remaining)}\n`;
 if(S().phone)t+=`هاتف: ${S().phone}\n`;if(S().footer)t+=S().footer;return t}
function waNumber(p){p=toLatin(p).replace(/\D/g,'');if(p.startsWith('00'))p=p.slice(2);else if(p.startsWith('0'))p='963'+p.slice(1);return p}
function openWA(phone,text){const n=waNumber(phone||'');window.open(`https://wa.me/${n}?text=${encodeURIComponent(text)}`,'_blank')}

/* ============ حفظ ومشاركة الملفات ============ */
const isNative=()=>!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
const b64utf=s=>btoa(unescape(encodeURIComponent(s)));
function b64blob(b,mime){const bin=atob(b),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new Blob([u],{type:mime})}
async function shareFile(name,mime,data,isB64){
 if(isNative()){const P=window.Capacitor.Plugins||{};
  if(P.Filesystem&&P.Share){try{const r=await P.Filesystem.writeFile({path:name,data:isB64?data:b64utf(data),directory:'CACHE'});
    await P.Share.share({title:name,url:r.uri});return true}catch(e){if(String(e&&e.message).toLowerCase().includes('cancel'))return false}}
  toast('تعذّر حفظ الملف على هذا الجهاز');return false}
 const blob=isB64?b64blob(data,mime):new Blob([data],{type:mime});
 try{const f=new File([blob],name,{type:mime});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return true}}
 catch(e){if(e&&e.name==='AbortError')return false}
 try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);return true}
 catch(e){toast('تعذّر حفظ الملف');return false}}
async function shareText(text){try{if(navigator.share){await navigator.share({text});return}}catch(e){if(e&&e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(text);toast('تم نسخ النص')}catch(e){toast('تعذّرت المشاركة')}}

/* ============ CSV (بينفتح بإكسل) ============ */
const CSV_HEAD=['الاسم','الباركود','السعر','العملة','التكلفة','عملة التكلفة','الكمية','القسم'];
const csvCell=v=>{v=String(v==null?'':v);return /[",\n;]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
function productsCSV(){const rows=[CSV_HEAD].concat(DB.products.map(p=>[p.name,p.barcode||'',p.price,p.cur,p.cost||'',p.cost?(p.ccur||p.cur):'',p.track?p.stock:'',p.cat||'']));
 return '\uFEFF'+rows.map(r=>r.map(csvCell).join(',')).join('\r\n')}
function parseCSV(text){text=text.replace(/^\uFEFF/,'');const first=text.split(/\r?\n/)[0]||'';
 const d=(first.split(';').length>first.split(',').length)?';':(first.split('\t').length>first.split(',').length?'\t':',');
 const rows=[];let row=[],cell='',q=false;
 for(let i=0;i<text.length;i++){const ch=text[i];
  if(q){if(ch==='"'){if(text[i+1]==='"'){cell+='"';i++}else q=false}else cell+=ch}
  else if(ch==='"')q=true;else if(ch===d){row.push(cell);cell=''}
  else if(ch==='\n'){row.push(cell);rows.push(row);row=[];cell=''}else if(ch!=='\r')cell+=ch}
 if(cell||row.length){row.push(cell);rows.push(row)}
 return rows.filter(r=>r.some(c=>c.trim()))}
const curOf=(s,def)=>{s=String(s||'').toLowerCase();if(/\$|usd|دولار/.test(s))return 'USD';if(/syp|ل\.?س|ليرة/.test(s))return 'SYP';return def};
function importCSV(text){const rows=parseCSV(text);let add=0,upd=0;if(!rows.length)return null;
 if(/الاسم|name|اسم/i.test(rows[0][0]||''))rows.shift();
 for(const r of rows){const name=(r[0]||'').trim();if(!name)continue;const barcode=toLatin(r[1]||'').trim();
  const cur=curOf(r[3],S().cur),stockS=(r[6]||'').trim(),cat=(r[7]||'').trim();
  const data={name,barcode,price:num(r[2]),cur,cost:num(r[4]),ccur:curOf(r[5],cur),track:stockS!=='',stock:num(stockS),cat};
  let p=barcode&&prodByCode(barcode);if(!p)p=DB.products.find(x=>!x.barcode&&!barcode&&x.name===name);
  if(p){Object.assign(p,data);upd++}else{DB.products.push(Object.assign({id:uid(),sold:0,t:Date.now()+add},data));add++}
  if(cat&&!DB.cats.includes(cat))DB.cats.push(cat)}
 logA(`استيراد منتجات: ${add} جديد، ${upd} تحديث`);flush();return {add,upd}}

/* ============ الإيصال كصورة (للمعاينة والمشاركة والطباعة الحرارية) ============ */
const loadImg=src=>new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=src});
const otherAmt=(v,cur,rate)=>{const c=cur==='USD'?'SYP':'USD';return {c,v:roundM(conv(v,cur,c,rate),c)}};
async function receiptCanvas(s){const W=S().paper===58?384:(S().pw||576),k=W/576,T=S().tmpl||'classic',Z=T==='big'?1.22:T==='compact'?0.92:1,pad=Math.round(18*k),m=v=>money(v,s.cur);
 const F=(px,bold)=>`${bold?'800':'500'} ${Math.round(px*k*Z)}px system-ui,Tahoma,sans-serif`;
 const c=s.cid&&custById(s.cid),ops=[];let y=pad;
 const lhOf=px=>Math.round(px*k*Z*(T==='compact'?1.35:1.5));
 const txt=(t,px,bold,align)=>{const lh=lhOf(px);ops.push({k:'t',t,f:F(px,bold),align:align||'right',y:y+lh*.75});y+=lh};
 const two=(a,b,px,bold)=>{const lh=lhOf(px);ops.push({k:'t',t:a,f:F(px,bold),align:'right',y:y+lh*.75},{k:'t',t:b,f:F(px,bold),align:'left',y:y+lh*.75});y+=lh};
 const line=()=>{y+=Math.round(6*k);ops.push({k:'l',y});y+=Math.round(10*k)};
 const cut=(t,n)=>t.length>n?t.slice(0,n-1)+'…':t,nmax=T==='big'?20:26;
 txt(S().store||'فاتورة مبيعات',32,true,'center');if(S().phone&&T!=='compact')txt(S().phone,22,false,'center');line();
 if(s.quote)txt('عرض سعر',28,true,'center');if(T==='compact')two((s.quote?'عرض ':'فاتورة ')+s.no,dt(s.t),22,true);else{two(s.quote?'عرض سعر رقم':'فاتورة رقم',String(s.no),24,true);two('التاريخ',dt(s.t),22)}
 if(s.by&&T!=='compact')two('الكاشير',s.by,22);if(c)two('الزبون',c.name,22);if(s.cname)two('السيد',s.cname,22);if(s.wcar)two('السيارة',s.wcar,22,true);if(s.hship)two('الشحن',s.hship,22);
 if(s.ord){two('الطلب',ordLabel(Object.assign({},s.ord,{no:0})),22,true);if(s.ord.no)two('رقم الطلب',String(s.ord.no),22);if(s.ord.addr)txt(s.ord.addr,20)}
 if(s.whole)txt('فاتورة جملة',22,true,'center');if(s.refunded)txt('فاتورة مُسترجعة',24,true,'center');line();
 for(const i of s.items){const tot=m(roundM(i.price*i.qty,s.cur));
  if(T==='compact')two(cut(i.name,18)+(i.qty!==1?' ×'+uqT(i.pid,i.qty):''),tot,22,true);else{two(cut(i.name,nmax),tot,24,true);txt(`${uqT(i.pid,i.qty)} × ${m(i.price)}`,20)}
  if(i.note)txt((HAL?'':'ملاحظة: ')+i.note,20)}
 line();if(s.disc){two('المجموع',m(s.sub),22);two('الخصم'+(s.dpct?' '+s.dpct+'%':''),'−'+m(s.disc),22,true)}if(s.tax&&s.taxM==='excl'){if(!s.disc)two('المجموع',m(roundM(s.total-s.tax,s.cur)),22);two((S().taxName||'الضريبة')+' '+s.taxR+'%',m(s.tax),22)}two('الإجمالي',m(s.total),30,true);if(s.tax&&s.taxM==='incl')two('شامل '+(S().taxName||'الضريبة')+' '+s.taxR+'%',m(s.tax),20);if(s.tax&&S().taxNo)txt('الرقم الضريبي: '+S().taxNo,18,false,'center');if(S().dual){const o=otherAmt(s.total,s.cur,s.rate);two('ما يعادل',money(o.v,o.c),22)}
 if(s.method==='mix'){if(s.split&&typeof SPL!=='undefined'){for(const [k,t,c] of SPL)if(s.split[k]>0){const K=window.__k34,O=c==='O';two('دفع '+t+(c==='USD'?' $':O&&K&&K.OCODE()==='TRY'?' ل.ت':' ل.س'),O&&K?String(K.fmtX(s.split[k],K.OCODE())).replace(/<[^>]+>/g,''):money(s.split[k],c),22)}}else{two('دفع كاش',m(cashPart(s)),22);two('دفع شام كاش',m(shamPart(s)),22)}}if(s.remaining>0){two('المدفوع',m(s.paid),22);two('المتبقي',m(s.remaining),22,true)}
 if(T!=='compact'){line();if(S().footer)txt(S().footer,22,false,'center')}y+=pad;
 const cv=document.createElement('canvas');cv.width=W;cv.height=Math.ceil(y);const x=cv.getContext('2d');
 x.fillStyle='#fff';x.fillRect(0,0,W,cv.height);x.fillStyle='#000';x.strokeStyle='#000';x.direction='rtl';
 for(const o of ops){if(o.k==='l'){x.lineWidth=Math.max(1,Math.round(2*k));x.beginPath();x.moveTo(pad,o.y);x.lineTo(W-pad,o.y);x.stroke()}
  else{x.font=o.f;x.textAlign=o.align;const tx=o.align==='center'?W/2:o.align==='right'?W-pad:pad;x.fillText(o.t,tx,o.y);if(S().dark){x.lineWidth=S().dark*k*.8;x.strokeText(o.t,tx,o.y)}}}
 return cv}
function rasterBytes(cv,band){const w=cv.width,h=cv.height,d=cv.getContext('2d').getImageData(0,0,w,h).data,bw=Math.ceil(w/8),out=[0x1B,0x40],thr=[150,185,215][S().dark||0];band=band||48;
 for(let y0=0;y0<h;y0+=band){const hh=Math.min(band,h-y0);out.push(0x1D,0x76,0x30,0,bw&255,bw>>8,hh&255,hh>>8);
  for(let y=y0;y<y0+hh;y++)for(let bx=0;bx<bw;bx++){let b=0;for(let q=0;q<8;q++){const xx=bx*8+q;if(xx<w){const i=(y*w+xx)*4;if(d[i]*.299+d[i+1]*.587+d[i+2]*.114<thr)b|=0x80>>q}}out.push(b)}}
 out.push(0x1B,0x64,4,0x1D,0x56,1);return new Uint8Array(out)}
/* طريقة تانية: صورة على شكل خطوط 24 نقطة (ESC *) */
function escStarBytes(cv,ls){ls=ls||S().ls||24;const w=cv.width,h=cv.height,d=cv.getContext('2d').getImageData(0,0,w,h).data,thr=[150,185,215][S().dark||0],out=[0x1B,0x40,0x1D,0x4C,0,0,0x1D,0x57,w&255,w>>8,0x1B,0x33,ls];
 const on=(x,y)=>{if(y>=h)return 0;const i=(y*w+x)*4;return d[i]*.299+d[i+1]*.587+d[i+2]*.114<thr};
 const lite=(S().pq||'fast')==='fast',cw=lite?Math.ceil(w/2):w,px=lite?(x,y)=>on(2*x,y)||(2*x+1<w&&on(2*x+1,y)):on,mode=lite?32:33;
 for(let y0=0;y0<h;y0+=24){const row=[];let any=0;for(let x=0;x<cw;x++)for(let k=0;k<3;k++){let b=0;for(let q=0;q<8;q++)if(px(x,y0+k*8+q))b|=0x80>>q;if(b)any=1;row.push(b)}
  if(any){out.push(0x1B,0x2A,mode,cw&255,cw>>8);for(const b of row)out.push(b);out.push(0x0A)}else out.push(0x1B,0x4A,ls)}
 out.push(0x1B,0x32,0x1B,0x64,4,0x1D,0x56,1);return new Uint8Array(out)}
/* نص مباشر بخط الطابعة (إنجليزي وأرقام فقط) */
function textTestBytes(){const L=['AlKhansa Cashier','PRINT TEST 4 - TEXT MODE','--------------------------------','Item 1            2 x 650 = 1300','Item 2            1 x 100 =  100','--------------------------------','TOTAL                      1400','0123456789',''];
 const out=[0x1B,0x40,0x1B,0x61,1,0x1B,0x45,1];for(const l of L){for(const ch of l)out.push(ch.charCodeAt(0)&127);out.push(0x0A)}out.push(0x1B,0x64,4,0x1D,0x56,1);return new Uint8Array(out)}
/* ============ تجربة طباعة نص عربي مباشر (أسرع من الصورة) ============ */
const AR_F={0x621:[0xFE80,0],0x622:[0xFE81,1],0x623:[0xFE83,1],0x624:[0xFE85,1],0x625:[0xFE87,1],0x626:[0xFE89,2],0x627:[0xFE8D,1],0x628:[0xFE8F,2],0x629:[0xFE93,1],0x62A:[0xFE95,2],0x62B:[0xFE99,2],0x62C:[0xFE9D,2],0x62D:[0xFEA1,2],0x62E:[0xFEA5,2],0x62F:[0xFEA9,1],0x630:[0xFEAB,1],0x631:[0xFEAD,1],0x632:[0xFEAF,1],0x633:[0xFEB1,2],0x634:[0xFEB5,2],0x635:[0xFEB9,2],0x636:[0xFEBD,2],0x637:[0xFEC1,2],0x638:[0xFEC5,2],0x639:[0xFEC9,2],0x63A:[0xFECD,2],0x641:[0xFED1,2],0x642:[0xFED5,2],0x643:[0xFED9,2],0x644:[0xFEDD,2],0x645:[0xFEE1,2],0x646:[0xFEE5,2],0x647:[0xFEE9,2],0x648:[0xFEED,1],0x649:[0xFEEF,1],0x64A:[0xFEF1,2]};
const AR_LA={0x622:0xFEF5,0x623:0xFEF7,0x625:0xFEF9,0x627:0xFEFB};
const CP864={160:160,162:192,163:163,164:164,166:219,171:151,172:220,173:161,176:128,177:147,183:129,187:152,188:149,189:148,215:222,247:221,946:144,966:146,1548:172,1563:187,1567:191,1600:224,1617:241,1632:176,1633:177,1634:178,1635:179,1636:180,1637:181,1638:182,1639:183,1640:184,1641:185,8729:130,8730:131,8734:145,8776:150,9472:133,9474:134,9484:141,9488:140,9492:142,9496:143,9500:138,9508:136,9516:137,9524:139,9532:135,9618:132,9632:254,65149:240,65152:193,65153:194,65154:162,65155:195,65156:165,65157:196,65163:198,65165:199,65166:168,65167:169,65169:200,65171:201,65173:170,65175:202,65177:171,65179:203,65181:173,65183:204,65185:174,65187:205,65189:175,65191:206,65193:207,65195:208,65197:209,65199:210,65201:188,65203:211,65205:189,65207:212,65209:190,65211:213,65213:235,65215:214,65217:215,65221:216,65225:223,65226:197,65227:217,65228:236,65229:238,65230:237,65231:218,65232:247,65233:186,65235:225,65237:248,65239:226,65241:252,65243:227,65245:251,65247:228,65249:239,65251:229,65253:242,65255:230,65257:243,65259:231,65260:244,65261:232,65263:233,65264:245,65265:253,65266:246,65267:234,65269:249,65270:250,65271:153,65272:154,65275:157,65276:158},CP1256={160:160,162:162,163:163,164:164,165:165,166:166,167:167,168:168,169:169,171:171,172:172,173:173,174:174,175:175,176:176,177:177,178:178,179:179,180:180,181:181,182:182,183:183,184:184,185:185,187:187,188:188,189:189,190:190,215:215,224:224,226:226,231:231,232:232,233:233,234:234,235:235,238:238,239:239,244:244,247:247,249:249,251:251,252:252,338:140,339:156,402:131,710:136,1548:161,1563:186,1567:191,1569:193,1570:194,1571:195,1572:196,1573:197,1574:198,1575:199,1576:200,1577:201,1578:202,1579:203,1580:204,1581:205,1582:206,1583:207,1584:208,1585:209,1586:210,1587:211,1588:212,1589:213,1590:214,1591:216,1592:217,1593:218,1594:219,1600:220,1601:221,1602:222,1603:223,1604:225,1605:227,1606:228,1607:229,1608:230,1609:236,1610:237,1611:240,1612:241,1613:242,1614:243,1615:245,1616:246,1617:248,1618:250,1657:138,1662:129,1670:141,1672:143,1681:154,1688:142,1705:152,1711:144,1722:159,1726:170,1729:192,1746:255,8204:157,8205:158,8206:253,8207:254,8211:150,8212:151,8216:145,8217:146,8218:130,8220:147,8221:148,8222:132,8224:134,8225:135,8226:149,8230:133,8240:137,8249:139,8250:155,8364:128,8482:153};
function arShape(s){const c=[...s].map(x=>x.codePointAt(0)).filter(x=>!(x>=0x64B&&x<=0x652)),o=[];const T=x=>AR_F[x]?AR_F[x][1]:x===0x640?2:-1;
 for(let i=0;i<c.length;i++){const x=c[i];if(!AR_F[x]){o.push(x);continue}
  const pj=i>0&&T(c[i-1])===2;
  if(x===0x644&&AR_LA[c[i+1]]){o.push(AR_LA[c[i+1]]+(pj?1:0));i++;continue}
  const nj=T(x)===2&&i+1<c.length&&T(c[i+1])>0;const [b,t]=AR_F[x];
  o.push(t===0?b:t===1?b+(pj?1:0):b+(pj&&nj?3:nj?2:pj?1:0))}return o}
function arVisual(cps){const tk=[];let cur=null;const ltr=x=>(x>=48&&x<=57)||(x>=65&&x<=122)||x===46||x===44||x===37||x===36;
 for(const x of cps){const l=ltr(x);if(cur&&cur.l===l)cur.a.push(x);else{cur={l,a:[x]};tk.push(cur)}}
 return tk.reverse().flatMap(t=>t.l?t.a:t.a.reverse())}
function arEnc864(cps){const fb=x=>{if(CP864[x]!=null)return CP864[x];for(const [b] of Object.values(AR_F)){if(x>=b&&x<b+4){for(const y of [x===b+3?b+2:x,b+1,b])if(CP864[y]!=null)return CP864[y]}}for(const v of Object.values(AR_LA))if(x===v+1&&CP864[v]!=null)return CP864[v];return 63};
 return cps.map(x=>x<128?x:fb(x))}
function arEnc1256(s){return arVisual([...s].map(x=>x.codePointAt(0))).map(x=>x<128?x:(CP1256[x]!=null?CP1256[x]:63))}
function arTestBytes(){const W='الخنساء كاشير: سعر 1250',out=[0x1B,0x40,0x1C,0x2E,0x1B,0x61,2];const asc=t=>{for(const ch of t)out.push(ch.charCodeAt(0)&127)};
 for(const n of [22,28,37,63,92]){out.push(0x1B,0x74,n);asc(`A${n}: `);out.push(...arEnc864(arVisual(arShape(W))),0x0A)}
 for(const n of [32,50,56,63,92]){out.push(0x1B,0x74,n);asc(`B${n}: `);out.push(...arEnc1256(W),0x0A)}
 out.push(0x1B,0x74,0,0x1B,0x64,4,0x1D,0x56,1);return new Uint8Array(out)}
const HEAT=[0x1B,0x37,7,200,2];
const BLE_SVC=['000018f0-0000-1000-8000-00805f9b34fb','e7810a71-73ae-499d-8c15-faa9aef0c3f2','49535343-fe7d-4ae5-8fa9-9fafd205e455','0000ff00-0000-1000-8000-00805f9b34fb','0000fff0-0000-1000-8000-00805f9b34fb'];
const ble={c:{ch:null,name:''},k:{ch:null,name:''}};
const DESK=()=>!!(window.khDesktop&&window.khDesktop.print);
const canBLE=()=>!DESK()&&!!(navigator.bluetooth||NB());
async function bleConnect(slot){slot=slot||'c';if(NB())return nbConnect(slot);const dev=await navigator.bluetooth.requestDevice({acceptAllDevices:true,optionalServices:BLE_SVC});
 const g=await dev.gatt.connect();let pick=null;
 for(const sv of await g.getPrimaryServices()){let cs=[];try{cs=await sv.getCharacteristics()}catch(e){}
  for(const c of cs){if(c.properties.write){pick=c;break}if(!pick&&c.properties.writeWithoutResponse)pick=c}if(pick&&pick.properties.write)break}
 if(!pick)throw new Error('لم يتم العثور على قناة طباعة في هذا الجهاز');
 ble[slot].ch=pick;ble[slot].name=dev.name||'طابعة';dev.addEventListener('gattserverdisconnected',()=>{ble[slot].ch=null})}
/* إرسال منتظم: مع تأكيد استلام كل دفعة لحتى ما تضيع بيانات (الخطوط البيضا) */
async function blePrint(bytes,slot){slot=slot||'c';if(!bs(slot).ch)await bleConnect(slot);const c=ble[slot].ch;
 const ps=S().pspeed||'f';if(ps!=='n'&&c.wchunk>=100&&c.properties.writeWithoutResponse){const sz=c.wchunk,gap=ps==='x'?8:22;for(let i=0;i<bytes.length;i+=sz){await c.writeValueWithoutResponse(bytes.slice(i,i+sz));await sleep(gap)}return}
 const resp=!!c.properties.write;let size=c.chunk||(resp?500:20);
 for(let i=0,n=0;i<bytes.length;n++){const part=bytes.slice(i,i+size);
  try{if(resp)await(c.writeValueWithResponse?c.writeValueWithResponse(part):c.writeValue(part));else{await c.writeValueWithoutResponse(part);if(n%6===5)await sleep(6)}}
  catch(e){if(size>20&&i===0){size=size>180?180:20;c.chunk=size;continue}throw e}
  i+=size}}

/* ============ المطعم: الطلبات وورقة المطبخ ============ */
const OTYPE={dine:'صالة',take:'سفري',del:'توصيل'};
const ordLabel=o=>(o.no?'طلب '+o.no+'، ':'')+(OTYPE[o.type]||'سفري')+(o.type==='dine'&&o.table?' طاولة '+o.table:'')+(o.type==='del'&&o.name?'، '+o.name:'');
function nextOrderNo(){if((S().oreset||(KIND==='rest'?'close':'hour'))!=='close'){const d=dday(Date.now()-(S().ohour==null?5:+S().ohour)*3600e3);if(DB.oday!==d){DB.oday=d;DB.oseq=0}}return ++DB.oseq}
const ago=t=>{const m=Math.max(0,Math.round((Date.now()-t)/60000));return m<1?'أقل من دقيقة':m<60?m+' دقيقة':Math.floor(m/60)+' ساعة و'+(m%60)+' دقيقة'};
const ordTotal=o=>roundM(o.items.reduce((s,i)=>s+conv(i.price,o.cur||S().cur,S().cur)*i.qty,0));
async function kitchenCanvas(o,lines,add){const W=S().paper===58?384:(S().pw||576),k=W/576,pad=Math.round(18*k);
 const F=(px,b)=>`${b?'800':'500'} ${Math.round(px*k)}px system-ui,Tahoma,sans-serif`;
 const mx=document.createElement('canvas').getContext('2d');const ops=[];let y=pad;
 const wrap=(t,f)=>{mx.font=f;const out=[];let cur='';for(const w of String(t).split(' ')){const tr=cur?cur+' '+w:w;if(mx.measureText(tr).width>W-2*pad&&cur){out.push(cur);cur=w}else cur=tr}out.push(cur);return out};
 const txt=(t,px,b,al)=>{const f=F(px,b),lh=Math.round(px*k*1.35);for(const ln of wrap(t,f)){ops.push({t:ln,f,al:al||'right',y:y+lh*.8});y+=lh}};
 const line=()=>{y+=Math.round(6*k);ops.push({l:1,y});y+=Math.round(12*k)};
 txt(o.st||'المطبخ',24,false,'center');txt('طلب '+o.no,58,true,'center');txt(ordLabel(Object.assign({},o,{no:0})),30,true,'center');
 txt(dt(Date.now()),22,false,'center');if(add)txt('إضافة على الطلب',30,true,'center');line();
 for(const l of lines){txt(`${fq(l.qty)} × ${l.name}`,36,true);if(l.note)txt('← '+l.note,28)}
 line();y+=pad;
 const cv=document.createElement('canvas');cv.width=W;cv.height=Math.ceil(y);const x=cv.getContext('2d');
 x.fillStyle='#fff';x.fillRect(0,0,W,cv.height);x.fillStyle='#000';x.strokeStyle='#000';x.direction='rtl';
 for(const op of ops){if(op.l){x.lineWidth=Math.max(1,Math.round(3*k));x.setLineDash([Math.round(10*k),Math.round(6*k)]);x.beginPath();x.moveTo(pad,op.y);x.lineTo(W-pad,op.y);x.stroke()}
  else{x.font=op.f;x.textAlign=op.al;const tx=op.al==='center'?W/2:op.al==='right'?W-pad:pad;x.fillText(op.t,tx,op.y);if(S().dark){x.lineWidth=S().dark*k*.8;x.strokeText(op.t,tx,op.y)}}}
 return cv}

/* ============ التقرير لصاحب المحل ============ */
function prange(k){const now=Date.now();
 if(k==='custom'){const f=new Date((ui.rfrom||isoD(now))+'T00:00:00').getTime(),t=new Date((ui.rto||isoD(now))+'T23:59:59').getTime();return [f,t]}
 if(k==='mon'){const d=new Date();d.setDate(1);d.setHours(0,0,0,0);return [d.getTime(),now+1]}
 return [pStart(k),now+1]}
const isoD=t=>{const d=new Date(t);return `${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`};
const plabel=k=>k==='custom'?`من ${ui.rfrom||isoD(Date.now())} إلى ${ui.rto||isoD(Date.now())}`:PERIODS[k];
function reportText(k,hideProfit){const o=stats(k),[st,en]=prange(k),cnt={},m=v=>money(roundM(v));
 const refs=DB.sales.filter(s=>s.refunded&&s.t>=st&&s.t<=en).length,ex=expTotal(st,en);
 const amt={},cat={};for(const s of DB.sales){if(s.refunded||s.t<st||s.t>en)continue;for(const i of s.items){const q=i.qty*(i.uq||1)>0?i.qty:i.qty;cnt[i.name]=(cnt[i.name]||0)+i.qty;amt[i.name]=(amt[i.name]||0)+conv(i.price*i.qty,s.cur,S().cur,s.rate);if(cat[i.name]==null){const p=i.pid&&prodById(i.pid);cat[i.name]=(p&&p.cat)||''}}}
 const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,5),ty={dine:0,take:0,del:0};
 for(const s of DB.sales)if(!s.refunded&&s.t>=st&&s.t<=en&&s.ord&&ty[s.ord.type]!==undefined)ty[s.ord.type]++;
 let t=`📊 *تقرير ${plabel(k)}*\n${S().store||''}\n${dt(Date.now())}\n──────────\nعدد الفواتير: ${o.n}\nالمبيعات: ${m(o.rev)}\nكاش: ${m(o.cash)}\nشام كاش: ${m(o.sham)}\n${LITE?'':`ديون جديدة: ${m(o.debt)}\n`}`;
 const pu=KIND==='rest'?purTotal(st,en):0;
 if(LITE){}else if(!S().costOn){if(!hideProfit)t+=`${pu?`مشتريات مواد: ${m(pu)}\n`:''}المصاريف والرواتب: ${m(ex)}\n*الصافي: ${m(o.rev-ex-pu)}*\n`}else if(hideProfit)t+='الربح: •••\n';else t+=`ربح البيع: ${m(o.profit)}${o.nocost?' (بعض الأصناف بلا سعر تكلفة)':''}\nالمصاريف: ${m(ex)}\n*صافي الربح: ${m(o.profit-ex)}*\n`;
 if(KIND==='rest')t+=`صالة: ${ty.dine} · سفري: ${ty.take} · توصيل: ${ty.del}\n`;if(o.disc)t+=`خصومات: ${m(o.disc)}\n`;
 if(refs)t+=`فواتير مُسترجعة: ${refs}\n`;
 if(typeof salesPhys==='function'){const ph=salesPhys(st,en);if(ph.cash.USD||ph.sham.USD)t+=`💵 بالدرج: كاش ${money(ph.cash.SYP,'SYP')} + ${money(ph.cash.USD,'USD')}\n   شام كاش ${money(ph.sham.SYP,'SYP')} + ${money(ph.sham.USD,'USD')}\n`}
 const names=Object.keys(cnt);if(names.length){if(S().repAll!==false){const g={};for(const n of names)(g[cat[n]||'']=g[cat[n]||'']||[]).push(n);
  t+='──────────\n🧾 *كل شي انباع:*\n';for(const [c,l] of Object.entries(g).sort((a,b)=>a[0].localeCompare(b[0],'ar'))){if(c)t+=`\n▪️ *${c}*\n`;l.sort((a,b)=>cnt[b]-cnt[a]);for(const n of l)t+=`${n}: ${uqN(n,r3(cnt[n]))} = ${m(amt[n])}\n`}
  t+=`\nعدد الأصناف: ${names.length} · ${POUL?'مجموع الكميات':'مجموع القطع'}: ${fq(r3(names.reduce((a,n)=>a+cnt[n],0)))}\n`}else t+='──────────\nالأكثر مبيعاً:\n'+top.map(([n,q],i)=>`${i+1}) ${n}: ${uqN(n,r3(q))}`).join('\n')+'\n'}
 return t+'──────────\n'+APPNAME}


function usdS(v){try{if(S().usdShow===false||!(v>0))return '';const c=S().cur==='USD'?'SYP':'USD',x=conv(v,S().cur,c,S().rate);return `<small class="usdx" style="display:block;font-size:11.5px;color:var(--mut);font-weight:600">≈ ${money(c==='USD'?Math.round(x*100)/100:Math.round(x),c)}</small>`}catch(e){return ''}}

function eqM(v,c){c=c||S().cur;const o=c==='USD'?'SYP':'USD',x=conv(+v||0,c,o,S().rate);return money(o==='USD'?Math.round(x*100)/100:Math.round(x),o)}
function dm(v,c){c=c||S().cur;return `${money(v,c)} <small style="opacity:.7;font-weight:600">≈ ${eqM(v,c)}</small>`}
