/* ============ p44: مقاس فاتورة المبيعات: حرارية 80 ملم أو ورقة A4 (لطابعة المكتب) ============ */
if(!LITE){
const A4W=1240,A4H=1754,A4M=70,A4F='Tahoma, "Segoe UI", Arial, sans-serif';
function invA4Pages(s){if(HAL&&window.halInv)return window.halInv(s);const pages=[],c=s.cid&&custById(s.cid),m=v=>money(v,s.cur);let cv,x,y;
 const T=(t,px,py,sz,al,col,b)=>{x.font=`${b?'bold ':''}${sz}px ${A4F}`;x.fillStyle=col||'#121A2B';x.textAlign=al||'right';x.fillText(String(t),px,py)};
 const R=(px,py,w,h,col)=>{x.fillStyle=col;x.fillRect(px,py,w,h)};
 const logo=S().logo?(()=>{const im=new Image();im.src=S().logo;return im})():null;
 const page=()=>{cv=document.createElement('canvas');cv.width=A4W;cv.height=A4H;x=cv.getContext('2d');x.direction='rtl';R(0,0,A4W,A4H,'#fff');pages.push(cv);
  R(0,0,A4W,170,'#14233F');R(0,170,A4W,6,'#F2A71B');
  let tx=A4W-A4M;if(logo&&logo.complete&&logo.naturalWidth){try{const h=110,w=Math.min(220,h*logo.naturalWidth/logo.naturalHeight);R(A4W-A4M-w-10,28,w+10,h+4,'#fff');x.drawImage(logo,A4W-A4M-w-5,30,w,h);tx=A4W-A4M-w-34}catch(e){}}
  T(S().store||APPNAME,tx,78,40,'right','#fff',1);if(S().addr)T(String(S().addr).slice(0,60),tx,120,22,'right','#C9D3E6');
  T('فاتورة مبيعات',A4M,72,38,'left','#F2A71B',1);if(S().phone)T('☎ '+S().phone,A4M,118,22,'left','#C9D3E6');
  y=220};
 const foot=(i,n)=>{R(0,A4H-60,A4W,60,'#EEF2F8');T(`${S().footer||'شكراً لتعاملكم معنا'}`,A4W-A4M,A4H-24,20,'right','#5E6A80');T(`صفحة ${i} من ${n}`,A4M,A4H-24,18,'left','#5E6A80')};
 page();
 /* معلومات الفاتورة والزبون */
 R(A4M,y,A4W-2*A4M,c?150:110,'#F6F8FB');const col1=A4W-A4M-24,col2=A4W/2-10;
 T('رقم الفاتورة:',col1,y+42,22,'right','#5E6A80');T(String(s.no),col1-170,y+42,24,'right','#121A2B',1);
 T('التاريخ:',col2,y+42,22,'right','#5E6A80');T(dt(s.t),col2-110,y+42,22,'right','#121A2B',1);
 if(s.by){T('الكاشير:',col1,y+88,22,'right','#5E6A80');T(s.by,col1-170,y+88,22,'right','#121A2B',1)}
 T('الدفع:',col2,y+88,22,'right','#5E6A80');T(s.remaining>0?(s.paid>0?'نقدي جزئي + دين':'دين (آجل)'):'نقدي',col2-110,y+88,22,'right','#121A2B',1);
 if(c){T('الزبون:',col1,y+132,22,'right','#5E6A80');T(c.name+(c.phone?'  ·  '+c.phone:''),col1-170,y+132,22,'right','#121A2B',1)}
 y+=(c?150:110)+30;
 /* جدول الأصناف */
 const cx={n:A4W-A4M-14,name:A4W-A4M-80,q:470,p:330,t:A4M+150};
 const hdr=()=>{R(A4M,y,A4W-2*A4M,52,'#14233F');T('#',cx.n,y+34,21,'right','#fff',1);T('الصنف',cx.name,y+34,21,'right','#fff',1);T('الكمية',cx.q,y+34,21,'center','#fff',1);T('السعر',cx.p,y+34,21,'center','#fff',1);T('المجموع',cx.t,y+34,21,'center','#fff',1);y+=56};
 hdr();
 s.items.forEach((it,k)=>{if(y>A4H-330){page();hdr()}if(k%2)R(A4M,y-4,A4W-2*A4M,46,'#F6F8FB');let nm=String(it.name||'')+(it.note?' ('+it.note+')':'');if(nm.length>46)nm=nm.slice(0,45)+'…';
  T(k+1,cx.n,y+28,20,'right','#5E6A80');T(nm,cx.name,y+28,21,'right');T(uqT(it.pid,it.qty),cx.q,y+28,21,'center');T(m(it.price),cx.p,y+28,21,'center');T(m(roundM(it.price*it.qty,s.cur)),cx.t,y+28,21,'center','#121A2B',1);y+=46});
 R(A4M,y+4,A4W-2*A4M,2,'#14233F');y+=30;
 /* المجاميع */
 if(y>A4H-420){page()}
 const bx=A4M,bw=470;let by=y;const line=(a,b,big,col)=>{T(a,bx+bw-20,by+(big?40:32),big?26:22,'right',big?'#fff':'#5E6A80',big);T(b,bx+20,by+(big?40:32),big?30:23,'left',col||(big?'#fff':'#121A2B'),1);by+=big?60:44};
 R(bx,y,bw,10,'#fff');
 if(s.disc){line('المجموع',m(s.sub));line('الخصم'+(s.dpct?' '+s.dpct+'%':''),'−'+m(s.disc),0,'#DC2626')}
 R(bx,by,bw,60,'#14233F');line('الإجمالي',m(s.total),1);
 if(S().dual){try{const o=otherAmt(s.total,s.cur,s.rate);line('ما يعادل',money(o.v,o.c))}catch(e){}}
 if(s.remaining>0){line('المدفوع',m(s.paid));line('المتبقي (دين)',m(s.remaining),0,'#DC2626')}
 /* عدد القطع والتوقيع */
 const pcs=s.items.reduce((a,i)=>a+num(i.qty),0);T(`عدد الأصناف: ${s.items.length}  ·  عدد القطع: ${fq(pcs)}`,A4W-A4M,y+36,22,'right','#5E6A80');
 const sy=Math.max(by,y+120)+60;if(sy<A4H-150){x.strokeStyle='#9AA6BA';x.lineWidth=2;x.beginPath();x.moveTo(A4W-A4M-300,sy);x.lineTo(A4W-A4M,sy);x.moveTo(A4W-A4M-700,sy);x.lineTo(A4W-A4M-400,sy);x.stroke();T('توقيع المستلم',A4W-A4M-150,sy+32,20,'center','#5E6A80');T('الختم',A4W-A4M-550,sy+32,20,'center','#5E6A80')}
 pages.forEach((p,i)=>{x=p.getContext('2d');foot(i+1,pages.length)});
 return pages}
const cvJpeg=cv=>{const u=cv.toDataURL('image/jpeg',0.92),bin=atob(u.split(',')[1]),b=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)b[i]=bin.charCodeAt(i);return {u,b,w:cv.width,h:cv.height}};
async function a4Print(s){try{if(S().logo){await new Promise(r=>{const im=new Image();im.onload=im.onerror=r;im.src=S().logo;setTimeout(r,800)})}
 const J=invA4Pages(s).map(cvJpeg);
 if(DESK()&&window.khDesktop&&window.khDesktop.printPages){toast('عم تفتح نافذة الطباعة…');const r=await window.khDesktop.printPages({imgs:J.map(j=>j.u)});if(r&&r.ok)toast('انبعتت الفاتورة للطابعة ✅');else if(r&&r.err&&!/cancel/i.test(r.err))toast('ما زبطت الطباعة: '+r.err,6000);return}
 const pdf=pdfBytes(J);let st='';for(let i=0;i<pdf.length;i+=8192)st+=String.fromCharCode.apply(null,pdf.subarray(i,i+8192));await shareFile(`فاتورة-${s.no}.pdf`,'application/pdf',btoa(st),true)}catch(e){toast('ما زبطت فاتورة A4: '+(e&&e.message||e),6000)}}
async function a4Out(pages,fname){try{const J=pages.map(cvJpeg);
 if(DESK()&&window.khDesktop&&window.khDesktop.printPages){toast('عم تفتح نافذة الطباعة…');const r=await window.khDesktop.printPages({imgs:J.map(j=>j.u)});if(r&&r.ok)toast('انبعت للطابعة ✅');else if(r&&r.err&&!/cancel/i.test(r.err))toast('ما زبطت الطباعة: '+r.err,6000);return}
 const pdf=pdfBytes(J);let st='';for(let i=0;i<pdf.length;i+=8192)st+=String.fromCharCode.apply(null,pdf.subarray(i,i+8192));await shareFile(fname+'.pdf','application/pdf',btoa(st),true)}catch(e){toast('ما زبطت الطباعة: '+(e&&e.message||e),6000)}}
window.__a4={invA4Pages,a4Print,a4Out};
{const f=printSale;printSale=async function(s,auto){if(S().invPaper==='a4')return a4Print(s);return f.apply(this,arguments)}}
/* زر «A4» إضافي بصفحة الفاتورة، حتى لو الإعداد حراري */
A.a4inv=d=>{const s=DB.sales.find(x=>x.id===d.id);if(s)a4Print(s)};
{const f=P.sale;if(f)P.sale=p=>{let h=f(p);const s=DB.sales.find(x=>x.id===p.id);if(!s||S().invPaper==='a4')return h;const b=`<button class="btn ghost wide mt" data-a="a4inv" data-id="${s.id}">📄 طباعة A4 (ورقة كبيرة)</button>`;const i=h.lastIndexOf('</main>');return i>0?h.slice(0,i)+b+h.slice(i):h}}
/* الإعداد */
A.invpaper=d=>{S().invPaper=d.v;flush();render();toast(d.v==='a4'?'صارت الفواتير تنطبع على ورقة A4 ✅':'صارت الفواتير تنطبع عالطابعة الحرارية ✅')};
{const f=setView;setView=function(){let h=f();const i=h.indexOf('<h3>الطباعة</h3>');if(i<0)return h;const j=h.lastIndexOf('<div class="card">',i);const v=S().invPaper==='a4'?'a4':'th';
 const c=`<div class="card"><h3>🧾 مقاس فاتورة المبيعات</h3><div class="chips"><button class="chip ${v==='th'?'on':''}" data-a="invpaper" data-v="th">🧾 حرارية 80 ملم</button><button class="chip ${v==='a4'?'on':''}" data-a="invpaper" data-v="a4">📄 ورقة A4</button></div><p class="note">${v==='a4'?'كل فاتورة بتنطبع ورقة A4 مرتبة فيها اللوغو والزبون والأصناف والتوقيع، عأي طابعة مكتب. عاللابتوب بتطلع نافذة اختيار الطابعة، وعالموبايل بتطلع PDF.':'الفواتير بتنطبع عالطابعة الحرارية. وبصفحة كل فاتورة في زر «طباعة A4» إذا احتجت ورقة كبيرة لزبون.'}</p></div>`;
 return j>0?h.slice(0,j)+c+h.slice(j):h}}
}
/* نهاية p44 */
