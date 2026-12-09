/* ============ p35: باركود الدوا المربّع (GS1 DataMatrix)، إصلاح خانات التاريخ، لوغو وأشكال فواتير جديدة ============ */
document.head.insertAdjacentHTML('beforeend','<style>input[type=date],input[type=time],input[type=datetime-local]{direction:ltr;text-align:right;unicode-bidi:plaintext}</style>');
/* ---------- GS1: 01=GTIN، 17=تاريخ الانتهاء، 10=التشغيلة، 21=الرقم التسلسلي ---------- */
function gs1(raw){let s=String(raw||'').trim().replace(/^\](d2|C1|Q3|e0)/,'').replace(/[\u001d␝]/g,'\x1d').replace(/<GS>/gi,'\x1d');if(s[0]==='\x1d')s=s.slice(1);
 if(!/^01\d{14}/.test(s))return null;const o={};let i=0;const dt6=v=>{if(!/^\d{6}$/.test(v))return '';let y=2000+ +v.slice(0,2),m=+v.slice(2,4),d=+v.slice(4,6);if(m<1||m>12)return '';if(d===0)d=new Date(y,m,0).getDate();return `${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`};
 const varEnd=j=>{const g=s.indexOf('\x1d',j);if(g>=0)return g;for(let k=j+1;k<s.length;k++){const r=s.slice(k);if(/^17\d{6}(\x1d|10|21|$)/.test(r)&&dt6(r.slice(2,8)))return k;if(/^21./.test(r)&&k-j>=3)return k}return s.length};
 while(i<s.length){if(s[i]==='\x1d'){i++;continue}const ai=s.slice(i,i+2);
  if(ai==='01'){o.gtin=s.slice(i+2,i+16);i+=16}else if(ai==='17'||ai==='15'||ai==='11'){const d=dt6(s.slice(i+2,i+8));if(ai==='17')o.exp=d;i+=8}
  else if(ai==='10'||ai==='21'){const e=varEnd(i+2),v=s.slice(i+2,e);if(ai==='10')o.lot=v;else o.sn=v;i=e}else break}
 return o.gtin?o:null}
function prodByGtin(g){if(!g)return null;const c=[g,g.replace(/^0+/,''),g.slice(1),g.slice(-13),g.slice(-12),g.slice(-8)];for(const x of c){if(!x)continue;const p=prodByCode(x);if(p)return p}return null}
window.gs1=gs1;try{window.__dc=()=>drawerCalc()}catch(e){}window.prodByGtin=prodByGtin;
/* بالكاشير: إذا انمسح الباركود المربّع منلاقي الدوا من رقمو وبننبّه إذا منتهي */
if(typeof handleScan==='function'){const f=handleScan;handleScan=function(code,cn){const g=gs1(code);if(g){const p=prodByGtin(g.gtin);if(p){const r=f(p.barcode||g.gtin,cn);if(g.exp){const e=new Date(g.exp+'T00:00:00').getTime();if(e<Date.now())setTimeout(()=>toast(`⛔ هالعلبة منتهية الصلاحية (${g.exp})!`,6000),300);else if(e-Date.now()<60*864e5)setTimeout(()=>toast(`⚠️ هالعلبة بتنتهي قريباً: ${g.exp}`,5000),300)}return r}code=g.gtin.replace(/^0/,'')}return f(code,cn)}}
if(typeof codeAdd==='function'){const f=codeAdd;codeAdd=function(code,cn){const g=gs1(code);if(g){const p=prodByGtin(g.gtin);if(p){const r=f(p.barcode||g.gtin,cn);if(g.exp){const e=new Date(g.exp+'T00:00:00').getTime();if(e<Date.now())setTimeout(()=>toast(`⛔ هالعلبة منتهية الصلاحية (${g.exp})!`,6000),300);else if(e-Date.now()<60*864e5)setTimeout(()=>toast(`⚠️ هالعلبة بتنتهي قريباً: ${g.exp}`,5000),300)}return r||p}}return f.apply(this,arguments)}}
/* ---------- لوغو المحل + أشكال فواتير جديدة ---------- */
const TMPLS=[['classic','كلاسيك'],['compact','مختصرة'],['big','خط كبير'],['modern','عصرية'],['table','جدول'],['elegant','أنيقة']];
{const f=receiptCanvas;receiptCanvas=async function(s){const T=S().tmpl||'classic';const base=['modern','table','elegant'].includes(T)?await rcNew(s,T):await f(s);if(!S().logo||['modern','table','elegant'].includes(T))return base;
 try{const im=await loadImg(S().logo);if(!im)return base;const W=base.width,lw=Math.round(W*.42),lh=Math.round(im.height*lw/im.width),pad=Math.round(W*.03),cv=document.createElement('canvas');cv.width=W;cv.height=base.height+lh+pad*2;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,cv.height);x.drawImage(im,(W-lw)/2,pad,lw,lh);x.drawImage(base,0,lh+pad*2);return cv}catch(e){return base}}}
async function rcNew(s,T){const W=S().paper===58?384:(S().pw||576),k=W/576,pad=Math.round(18*k),m=v=>money(v,s.cur),c=s.cid&&custById(s.cid);
 const cv=document.createElement('canvas');cv.width=W;cv.height=4000;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,4000);x.direction='rtl';x.fillStyle='#000';x.strokeStyle='#000';
 const F=(px,b)=>`${b?'800':'500'} ${Math.round(px*k)}px system-ui,Tahoma,sans-serif`;let y=pad;
 const T_=(t,px,b,al,col,xx,yy)=>{x.font=F(px,b);x.textAlign=al||'right';x.fillStyle=col||'#000';x.fillText(String(t),xx!=null?xx:al==='center'?W/2:al==='left'?pad:W-pad,yy!=null?yy:y+Math.round(px*k*.95))};
 const nl=px=>{y+=Math.round(px*k*1.45)};const hr=(dash)=>{y+=Math.round(4*k);x.setLineDash(dash?[6*k,5*k]:[]);x.lineWidth=Math.max(1,2*k);x.beginPath();x.moveTo(pad,y);x.lineTo(W-pad,y);x.stroke();x.setLineDash([]);y+=Math.round(10*k)};
 let logo=null;try{if(S().logo)logo=await loadImg(S().logo)}catch(e){}
 if(T==='modern'){let ly=pad,lh2=0;const lw=Math.round(90*k);if(logo)lh2=Math.min(Math.round(logo.height*lw/logo.width),Math.round(70*k));const hh=pad+(logo?lh2+8*k:0)+Math.round((S().phone?80:50)*k)+pad;x.fillStyle='#000';x.fillRect(0,0,W,hh);if(logo){x.fillStyle='#fff';x.fillRect((W-lw)/2-4*k,ly-4*k,lw+8*k,lh2+8*k);x.drawImage(logo,(W-lw)/2,ly,lw,lh2);ly+=lh2+12*k}y=ly;T_(S().store||'فاتورة',30,1,'center','#fff');nl(30);if(S().phone){T_(S().phone,20,0,'center','#fff');nl(20)}y=hh+Math.round(14*k)}
 else{if(logo){const lw=Math.round(W*(T==='elegant'?.36:.3)),lh2=Math.round(logo.height*lw/logo.width);x.drawImage(logo,(W-lw)/2,y,lw,lh2);y+=lh2+Math.round(10*k)}
  if(T==='elegant'){T_(S().store||'',34,1,'center');nl(34);if(S().phone){T_(S().phone,20,0,'center');nl(20)}if(S().addr){T_(String(S().addr).slice(0,40),18,0,'center');nl(18)}hr();y-=Math.round(10*k);hr()}
  else{T_(S().store||'',30,1,'center');nl(30);if(S().phone){T_(S().phone,20,0,'center');nl(20)}hr()}}
 T_((s.quote?'عرض سعر':'فاتورة')+' رقم '+s.no,22,1,'right');T_(dt(s.t),20,0,'left');nl(22);
 if(s.by){T_('الكاشير: '+s.by,19,0);nl(19)}if(c){T_('الزبون: '+c.name,20,1);nl(20)}if(s.whole){T_('فاتورة جملة',20,1,'center');nl(20)}if(s.refunded){T_('فاتورة مُسترجعة',22,1,'center');nl(22)}
 hr(T!=='elegant');
 const cut=(t,n)=>t.length>n?t.slice(0,n-1)+'…':t;
 if(T==='table'){const cx=[W-pad,Math.round(W*.42),Math.round(W*.24),pad];x.fillStyle='#000';x.fillRect(pad,y,W-2*pad,Math.round(34*k));y+=Math.round(5*k);T_('الصنف',19,1,'right','#fff',cx[0]-6*k);T_('كمية',19,1,'center','#fff',cx[1]);T_('سعر',19,1,'center','#fff',cx[2]);T_('المجموع',19,1,'left','#fff',cx[3]+6*k);y+=Math.round(36*k);
  for(const i of s.items){T_(cut(i.name,W>400?18:13),20,1,'right','#000',cx[0]);T_(fq(i.qty),20,0,'center','#000',cx[1]);T_(fmt(i.price),19,0,'center','#000',cx[2]);T_(fmt(roundM(i.price*i.qty,s.cur)),20,1,'left','#000',cx[3]);nl(22);if(i.note){T_('  '+cut(i.note,30),17,0);nl(17)}x.strokeStyle='#bbb';x.lineWidth=1;x.beginPath();x.moveTo(pad,y-Math.round(3*k));x.lineTo(W-pad,y-Math.round(3*k));x.stroke();x.strokeStyle='#000';y+=Math.round(4*k)}}
 else{for(const i of s.items){T_(cut(i.name,W>400?26:18),22,1);T_(m(roundM(i.price*i.qty,s.cur)),22,1,'left');nl(22);T_(`${fq(i.qty)} × ${m(i.price)}`,18,0,'right','#444');nl(18);if(i.note){T_(cut(i.note,34),17,0,'right','#444');nl(17)}y+=Math.round(4*k)}}
 hr(T==='modern');
 if(s.disc){T_('المجموع',21);T_(m(s.sub),21,0,'left');nl(21);T_('الخصم'+(s.dpct?' '+s.dpct+'%':''),21,1);T_('−'+m(s.disc),21,1,'left');nl(21)}
 const bh=Math.round(56*k),by=y+Math.round(bh*.68);if(T==='modern'||T==='table'){x.fillStyle='#000';x.fillRect(pad,y,W-2*pad,bh);T_('الإجمالي',28,1,'right','#fff',W-pad-10*k,by);T_(m(s.total),30,1,'left','#fff',pad+10*k,by)}
 else{x.lineWidth=2*k;x.strokeRect(pad,y,W-2*pad,bh);T_('الإجمالي',28,1,'right','#000',W-pad-10*k,by);T_(m(s.total),30,1,'left','#000',pad+10*k,by)}y+=bh+Math.round(10*k);
 if(S().dual){const o=otherAmt(s.total,s.cur,s.rate);T_('ما يعادل',20);T_(money(o.v,o.c),20,0,'left');nl(20)}
 if(s.ocash){const K=window.__k34;T_('دفع '+(K?K.CNAME[s.oc]:''),20);T_(fmt(s.ocash)+(s.oc==='TRY'?' ل.ت':' ل.س'),20,0,'left');nl(20)}
 if(s.remaining>0){T_('المدفوع',20);T_(m(s.paid),20,0,'left');nl(20);T_('المتبقي',21,1);T_(m(s.remaining),21,1,'left');nl(21)}
 hr(true);T_(S().footer||'شكراً لزيارتكم 🌷',21,0,'center');nl(21);if(T==='elegant'){T_('★ ★ ★',18,0,'center','#666');nl(18)}y+=pad;
 const out=document.createElement('canvas');out.width=W;out.height=Math.ceil(y);out.getContext('2d').drawImage(cv,0,0);return out}
/* الإعدادات: اختيار الشكل + اللوغو */
{const f=setView;setView=function(){let h=f();const re=/<div class="seg">(?:(?!<\/div>)[\s\S])*?data-a="tmpl"[\s\S]*?<\/div>/;if(!re.test(h))return h;const cur=S().tmpl||'classic';
 const sg=`<div class="seg" style="flex-wrap:wrap">${TMPLS.map(([v,t])=>`<button class="${cur===v?'on':''}" data-a="tmpl" data-v="${v}">${t}</button>`).join('')}</div>`;
 const lg=`<div class="opt"><div class="gr"><b>🖼️ لوغو المحل على الفاتورة</b><small>${S().logo?'✅ مضاف':'صورة اللوغو (يفضّل خلفية بيضا)'}</small></div>${S().logo?`<img src="${S().logo}" style="height:38px;border-radius:6px;background:#fff">`:''}<label class="btn sm ghost" style="position:relative;overflow:hidden">${S().logo?'تغيير':'إضافة'}<input type="file" accept="image/*" data-c="logoimg" style="position:absolute;inset:0;opacity:0"></label>${S().logo?'<button class="ib sm bad" data-a="logodel">'+ic('trash')+'</button>':''}</div>`;
 return h.replace(re,sg).replace('data-a="tmplprev">',m=>m).replace(/(<button class="btn ghost wide mb" data-a="tmplprev">)/,lg+'$1')}}
CH.logoimg=async(v,el)=>{const fl=el.files&&el.files[0];if(!fl)return;try{const d=await squeezeImg(fl);const im=await loadImg(d);const c=document.createElement('canvas'),w=Math.min(360,im.width);c.width=w;c.height=Math.round(im.height*w/im.width);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);S().logo=c.toDataURL('image/png');flush();render();toast('انضاف اللوغو ✅ جرّب «معاينة شكل الفاتورة»',4000)}catch(e){toast('ما قدرت اقرا الصورة')}};
A.logodel=()=>{delete S().logo;flush();render()};
{const f=SH.tprev;if(f)SH.tprev=p=>f(p).replace(/شكل الفاتورة: [^<]*/,'شكل الفاتورة: '+((TMPLS.find(x=>x[0]===(S().tmpl||'classic'))||[])[1]||''))}
/* نهاية p35.js */
