/* ============ p24: مزامنة التقسيط بين الموبايل واللابتوب عالواي فاي ============ */
if((EDITION==='inst'||EDITION==='dev'||EDITION==='moto'||EDITION==='barber')&&window.__k19){
const K24=window.__k19;
/* الحزمة: العقود والزباين والدفعات + مشتريات التجار */
function wsPack(){const d=K24.instPackBase();const sp=DB.sledger.filter(l=>l.ib||(l.drawer&&l.amt<0));d.suppliers=(DB.suppliers||[]).filter(s=>sp.some(l=>l.sid===s.id));d.sledger=sp;d.bexp=DB.expenses.filter(e=>e.ib);return d}
function wsMerge(x){const r=K24.instMerge(x);let ns=0;DB.suppliers=DB.suppliers||[];for(const s of x.suppliers||[])if(!DB.suppliers.some(y=>y.id===s.id))DB.suppliers.push(s);
 const hs=new Set(DB.sledger.map(l=>l.id));for(const l of x.sledger||[])if(!hs.has(l.id)){DB.sledger.push(l);ns++}
 const he=new Set(DB.expenses.map(e=>e.id));for(const e of x.bexp||[])if(!he.has(e.id)){DB.expenses.push(e);ns++}
 r.ns=ns;return r}
const wsMsg=r=>{const p=[];if(r.nc)p.push(r.nc+' عقد');if(r.np)p.push(r.np+' دفعة');if(r.nk)p.push(r.nk+' زبون');if(r.uc)p.push(r.uc+' تعديل');if(r.ns)p.push(r.ns+' حركة تجار');return p.length?p.join('، '):'ما في شي جديد'};
const PORT=8765;
const isDesk=()=>!!(window.khDesktop&&window.khDesktop.syncStart);

/* ================= اللابتوب: بيستقبل ================= */
let wsInfo=null;
async function wsStart(silent){if(!isDesk())return;const s=S();if(!s.wsCode){s.wsCode=String(Math.floor(1000+Math.random()*9000));save()}
 try{window.khDesktop.onSync(wsHandle);wsInfo=await window.khDesktop.syncStart({port:PORT,ed:EDITION,store:s.store||''});s.wsOn=true;save();if(!silent){toast('صار اللابتوب جاهز يستقبل ✅',3000);render()}}
 catch(e){wsInfo={err:String(e&&e.message||e)};if(!silent){toast('ما قدرت شغّل الاستقبال: '+wsInfo.err,6000);render()}}}
async function wsStop(){if(!isDesk())return;try{await window.khDesktop.syncStop()}catch(e){}wsInfo=null;S().wsOn=false;save();render()}
async function wsHandle(body){let x;try{x=JSON.parse(body)}catch(e){return {code:400,body:JSON.stringify({ok:0,err:'bad json'})}}
 if(!x||String(x.code||'')!==String(S().wsCode||'-'))return {code:403,body:JSON.stringify({ok:0,err:'code'})};
 if(!x.data||x.data.kh!=='inst-sync')return {code:400,body:JSON.stringify({ok:0,err:'data'})};
 const r=wsMerge(x.data),m=wsMsg(r);S().isyncAt=Date.now();S().isyncMsg='واي فاي من '+(x.name||'الموبايل')+': '+m;logA('مزامنة واي فاي: '+m);flush();
 if(r.nc||r.np||r.nk||r.uc||r.ns){toast('📡 وصل من الموبايل: '+m,6000);render()}
 const back=wsPack();back.master=true;return {code:200,body:JSON.stringify({ok:1,res:r,data:back,store:S().store||''})}}
if(isDesk())setTimeout(()=>{if(S().wsOn)wsStart(true)},1500);

/* ================= الموبايل: بيبعت وبيستلم ================= */
function http(method,url,obj,ms){ms=ms||15000;const CH=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.CapacitorHttp;
 if(CH&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())return CH.request({url,method,headers:{'Content-Type':'application/json'},data:obj||undefined,connectTimeout:ms,readTimeout:ms}).then(r=>({status:r.status,data:typeof r.data==='string'?(()=>{try{return JSON.parse(r.data)}catch(e){return r.data}})():r.data}));
 const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),ms);return fetch(url,{method,headers:obj?{'Content-Type':'application/json'}:{},body:obj?JSON.stringify(obj):undefined,signal:ac.signal}).then(async r=>{clearTimeout(tm);let d=null;try{d=await r.json()}catch(e){}return {status:r.status,data:d}}).catch(e=>{clearTimeout(tm);throw e})}
const cleanIP=v=>toLatin(String(v||'')).replace(/[^0-9.]/g,'').replace(/^\.+|\.+$/g,'');
let wsBusy=false;
async function wsSync(silent){const s=S(),ip=cleanIP(s.wsIP);if(wsBusy)return;if(!ip||!s.wsCode){if(!silent)toast('اكتب رقم اللابتوب (IP) والرمز أول');return}
 wsBusy=true;if(!silent){toast('عم زامن مع اللابتوب…',8000)}
 try{const r=await http('POST',`http://${ip}:${PORT}/kh/sync`,{code:s.wsCode,name:s.wsName||'موبايل',data:wsPack()},20000);
  if(r.status===403){s.wsMsg='❌ الرمز غلط';save();if(!silent)toast('الرمز غلط: شوف الرمز المكتوب عاللابتوب',6000);return}
  if(r.status!==200||!r.data||!r.data.ok)throw new Error('رد غريب '+r.status);
  const back=r.data.data?wsMerge(r.data.data):{nc:0,np:0,nk:0,uc:0,ns:0},sent=r.data.res||{};
  s.wsAt=Date.now();s.wsMsg=`✅ انبعت: ${wsMsg(sent)} · وصل: ${wsMsg(back)}`;s.wsLast=Date.now();save();flush();
  if(!silent)toast('تمت المزامنة ✅\nانبعت للابتوب: '+wsMsg(sent)+'\nوصل منو: '+wsMsg(back),7000);render()}
 catch(e){s.wsMsg='⚠️ ما لقيت اللابتوب ('+new Date().toLocaleTimeString('en-GB').slice(0,5)+')';save();if(!silent){toast('ما قدرت وصل للابتوب. تأكد: نفس الواي فاي، البرنامج مفتوح عاللابتوب، والاستقبال شغّال',7000);render()}}
 finally{wsBusy=false}}
/* البحث عن اللابتوب بالشبكة */
let wsScan=null;
async function wsFind(){if(wsScan)return;const subs=['192.168.1','192.168.0','192.168.8','192.168.100','192.168.43','192.168.137','192.168.2','192.168.10','192.168.88','10.0.0','10.0.1','172.20.10'];
 const last=cleanIP(S().wsIP).split('.').slice(0,3).join('.');if(last.split('.').length===3&&!subs.includes(last))subs.unshift(last);
 wsScan={n:0,tot:subs.length*254,found:null};render();
 const tryIP=async ip=>{try{const r=await http('GET',`http://${ip}:${PORT}/kh/ping`,null,1200);if(r.status===200&&r.data&&r.data.kh==='khansa-sync'&&r.data.ed===EDITION)return {ip,store:r.data.store}}catch(e){}return null};
 try{for(const sb of subs){if(wsScan.found)break;const L=[];for(let i=1;i<255;i++)L.push(sb+'.'+i);
   for(let i=0;i<L.length&&!wsScan.found;i+=48){const rs=await Promise.all(L.slice(i,i+48).map(tryIP));wsScan.n+=Math.min(48,L.length-i);const f=rs.find(Boolean);if(f)wsScan.found=f;const e=$('#wsprog');if(e)e.textContent=`عم دوّر… ${Math.round(wsScan.n*100/wsScan.tot)}%`}}
  const f=wsScan.found;wsScan=null;if(f){S().wsIP=f.ip;save();toast(`لقيت اللابتوب ✅ ${f.store?'('+f.store+') ':''}${f.ip}`,5000)}else toast('ما لقيت اللابتوب. اكتب الرقم يلي مكتوب عاللابتوب بإيدك',6000);render()}
 catch(e){wsScan=null;render()}}
setInterval(()=>{const s=S();if(!isDesk()&&s.wsAuto&&cleanIP(s.wsIP)&&s.wsCode&&!wsBusy&&document.visibilityState!=='hidden'&&Date.now()-(s.wsLast||0)>110000)wsSync(true)},30000);

/* ================= الواجهة ================= */
function wsBlock(){const s=S();
 if(isDesk()){const on=!!(s.wsOn&&wsInfo&&!wsInfo.err),ips=(wsInfo&&wsInfo.ips)||[];
  return `<div class="card" style="padding:12px;border:2px solid ${on?'var(--ok)':'var(--line)'}"><div class="opt" style="padding:0"><div class="gr"><b>📡 استقبال من الموبايل عالواي فاي</b><small>الموبايل بيبعت العقود والدفعات لحالو أول ما يكون عنفس الواي فاي</small></div>${sw(on,'wstog','')}</div>
  ${on?`<div class="g2 mt" style="text-align:center"><div class="card" style="margin:0;padding:10px"><small>رقم اللابتوب (IP)</small><div style="font-size:20px;font-weight:900;direction:ltr">${ips.length?ips.map(esc).join('<br>'):'—'}</div></div><div class="card" style="margin:0;padding:10px"><small>الرمز</small><div style="font-size:26px;font-weight:900;letter-spacing:4px;direction:ltr">${esc(s.wsCode)}</div></div></div>
  <p class="note">اكتب هالرقم والرمز بالموبايل مرة وحدة بس. إذا طلع ويندوز وسألك عن «الجدار الناري» اختار <b>سماح / Allow</b>.</p><button class="btn sm ghost" data-a="wsnewcode">تغيير الرمز</button>`:wsInfo&&wsInfo.err?`<p class="note" style="color:var(--bad)">${esc(wsInfo.err)}</p>`:''}</div>`}
 const sc=wsScan;
 return `<div class="card" style="padding:12px"><b>📡 مزامنة مع اللابتوب عالواي فاي</b><p class="note" style="margin:4px 0 8px">لما تكون عنفس الواي فاي تبع المحل، كل شي سجّلتو بينبعت للابتوب، وبيوصلك كل شي جديد منو.</p>
 <div class="g2"><label class="f" style="margin:0">رقم اللابتوب (IP)<input data-c="wsv" data-k="wsIP" inputmode="decimal" dir="ltr" placeholder="192.168.1.5" value="${esc(s.wsIP||'')}"></label><label class="f" style="margin:0">الرمز<input data-c="wsv" data-k="wsCode" inputmode="numeric" dir="ltr" placeholder="1234" value="${esc(s.wsCode||'')}"></label></div>
 <button class="btn ghost wide" data-a="wsfind" style="margin-top:8px" ${sc?'disabled':''}><span id="wsprog">${sc?'عم دوّر…':'🔍 دوّر على اللابتوب لحالك'}</span></button>
 <button class="btn pri wide" data-a="wssync" style="margin-top:8px">⇅ زامن هلّق</button>
 <div class="opt" style="padding:8px 0 0"><div class="gr"><b>مزامنة تلقائية</b><small>كل دقيقتين وقت البرنامج مفتوح وانت عالواي فاي</small></div>${sw(!!s.wsAuto,'wsauto','')}</div>
 ${s.wsMsg?`<p class="note" style="margin:6px 0 0">${esc(s.wsMsg)}${s.wsAt?' · آخر مزامنة ناجحة: '+dt(s.wsAt):''}</p>`:''}</div>
 <p class="note" style="text-align:center;margin:10px 0 4px">— أو بملف (إذا ما في واي فاي) —</p>`}
{const f=SH.isync;SH.isync=(...a)=>{let h=f(...a);const i=h.indexOf('<p class="note">');return i<0?wsBlock()+h:h.slice(0,i)+wsBlock()+h.slice(i)}}
A.wstog=()=>{if(S().wsOn&&wsInfo&&!wsInfo.err)wsStop();else wsStart(false)};
A.wsnewcode=()=>{S().wsCode=String(Math.floor(1000+Math.random()*9000));save();render();toast('رمز جديد: '+S().wsCode+' (غيّرو بالموبايل كمان)',5000)};
CH.wsv=(v,el)=>{S()[el.dataset.k]=el.dataset.k==='wsIP'?cleanIP(v):toLatin(String(v)).replace(/\D/g,'');save()};
A.wssync=()=>wsSync(false);A.wsfind=()=>wsFind();A.wsauto=()=>{S().wsAuto=!S().wsAuto;save();render();if(S().wsAuto)wsSync(true)};
/* زر بالرئيسية بيبيّن حالة المزامنة */
{const f=window.vInst;if(typeof f==='function'){const g=function(){const h=f();const s=S();if(isDesk()||!s.wsIP)return h;return h.replace('data-v="isync">⇅ نقل بين الأجهزة</button>',`data-v="isync">⇅ ${s.wsAt&&Date.now()-s.wsAt<600000?'متزامن ✅':'المزامنة'}</button>`)};vInst=g;window.vInst=g}}
window.__k24={wsPack,wsMerge,wsHandle,wsSync,wsStart};
}
/* نهاية p24.js */
