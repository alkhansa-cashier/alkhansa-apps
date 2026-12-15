/* ============ p38: الخصم بيحدّث المدفوع + ما في كاميرا عاللابتوب ============ */
/* لما ينعمل خصم والمدفوع كان قد الإجمالي القديم بالضبط، المدفوع (وخانات الكاش/الشام كاش) بينزل للإجمالي الجديد،
   فما بيطلع الفرق «باقي» أو «بخشيش» غلط */
if(typeof SH!=='undefined'&&SH.pay){const f=SH.pay;SH.pay=p=>{if(ui.pay){const t=payTotal(),o=ui.pay._t;
 if(o!=null&&Math.abs(o-t)>=0.01){const m=ui.pay.method,sp=ui.pay.split;
  if((m==='cash'||m==='sham')&&sp){const v=Object.values(sp).map(x=>parseFloat(String(x).replace(/,/g,''))||0).filter(x=>x);if(v.length===1&&Math.abs(v[0]-o)<1){ui.pay.splitM=null;ui.pay.split=null;ui.pay.paid=t}}
  else if(m!=='mix'&&m!=='debt'&&Math.abs((ui.pay.paid||0)-o)<1)ui.pay.paid=t;
  ui.pay.tip=false}
 ui.pay._t=t}return f(p)}}
{const f=A.checkout;if(f)A.checkout=(...a)=>{const r=f(...a);if(ui.pay)ui.pay._t=payTotal();return r}}
/* اللابتوب: ما في مسح بالكاميرا أبداً (القارئ أو الكتابة بس) */
if(DESK()){const st=document.createElement('style');st.textContent='[data-a="scan"],[data-a="scanfield"],[data-a="pvscan"],[data-a="hscan"],[data-a="campause"]{display:none!important}';document.head.appendChild(st)}
/* نهاية p38.js */
