/* ===== p36: مربّع بحث بالإعدادات (كل الأنظمة ما عدا الصيدلية حالياً) ===== */
{
 const ON=EDITION!=='pharm';
 if(ON){
  const st=document.createElement('style');
  st.textContent='.setq{position:sticky;top:0;z-index:5;background:var(--bg,#EEF1F6);padding:0 0 10px}.setq .inp{font-size:15px}.setq-no{text-align:center;color:var(--mut);padding:24px 8px;display:none}.card.sq-hit{outline:2px solid var(--tag,#f59e0b);outline-offset:2px}';
  document.head.appendChild(st);
  const f=setView;
  setView=function(){const h=f();if(h.indexOf('<main class="main">')<0)return h;
   return h.replace('<main class="main">',`<main class="main"><div class="setq"><input class="inp" id="setq" type="search" autocomplete="off" placeholder="🔍 دوّر بالإعدادات… (مثلاً: طابعة، عملة، صلاحيات، نسخة احتياطية)" value="${esc(ui.setq||'')}"></div><div class="setq-no" id="setqno">ما لقينا شي بهالاسم، جرّب كلمة تانية</div>`)};
  const apply=()=>{const i=document.getElementById('setq');if(!i)return;const main=i.closest('main');if(!main)return;
   const q=norm(i.value||'');let n=0;
   main.querySelectorAll(':scope > .card, :scope > div > .card').forEach(c=>{
    if(!q){c.style.display='';c.classList.remove('sq-hit');return}
    const hit=norm(c.textContent+' '+Array.from(c.querySelectorAll('input,select,option')).map(x=>(x.placeholder||'')+' '+(x.tagName==='OPTION'?x.textContent:'')).join(' ')).includes(q);
    c.style.display=hit?'':'none';c.classList.toggle('sq-hit',hit);if(hit)n++});
   const no=document.getElementById('setqno');if(no)no.style.display=q&&!n?'block':'none'};
  addEventListener('input',e=>{if(e.target&&e.target.id==='setq'){ui.setq=e.target.value;apply()}});
  addEventListener('keydown',e=>{if(e.target&&e.target.id==='setq'&&e.key==='Escape'){e.stopPropagation();e.target.value='';ui.setq='';apply()}},true);
  let raf=0;new MutationObserver(()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;if(document.getElementById('setq')&&ui.setq)apply()})}).observe(document.documentElement,{childList:true,subtree:true});
 }
}
/* ===== شاشة البيع عاللابتوب: الفاتورة بتاخد الطول الباقي بالزبط (مع شريط التحديث أو التفعيل) ===== */
{
 let raf=0;
 const fit=()=>{raf=0;const d=document.querySelector('.dp2');if(!d)return;const top=Math.max(60,Math.round(d.getBoundingClientRect().top+(document.querySelector('main.main')?document.querySelector('main.main').scrollTop:0))+14);
  if(d.style.getPropertyValue('--dtop')!==top+'px')d.style.setProperty('--dtop',top+'px')};
 const q=()=>{if(!raf)raf=requestAnimationFrame(fit)};
 addEventListener('resize',q);
 new MutationObserver(q).observe(document.documentElement,{childList:true,subtree:true});
}
