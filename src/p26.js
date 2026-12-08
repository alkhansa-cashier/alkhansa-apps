/* ============ p26: طباعة ملفات PDF بمقاس A4 عاللابتوب (نافذة اختيار الطابعة) ============ */
if(typeof DESK==='function'&&DESK()&&window.khDesktop&&window.khDesktop.printPages){
 let lastImgs=null;
 {const f=pdfBytes;pdfBytes=function(imgs){try{lastImgs=imgs.map(p=>{let s='';const b=p.b;for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return 'data:image/jpeg;base64,'+btoa(s)})}catch(e){lastImgs=null}return f.apply(this,arguments)}}
 {const f=shareFile;shareFile=async function(name,mime,data,isB64){if(mime!=='application/pdf')return f.apply(this,arguments);
  ui.pdoc={name,b64:isB64?data:btoa(unescape(encodeURIComponent(data))),imgs:lastImgs};lastImgs=null;open('pdoc',{},true);return true}}
 SH.pdoc=()=>{const d=ui.pdoc||{};return `<h3>📄 ${esc(String(d.name||'').replace(/\.pdf$/,''))}</h3><p class="note">الملف جاهز بمقاس A4</p>
  ${d.imgs&&d.imgs.length?`<button class="btn pri wide" data-a="pdocprint">${ic('print')} طباعة (بتختار الطابعة)</button>`:''}
  <button class="btn ghost wide mt" data-a="pdocopen">📂 فتح الملف (ومنو كمان بتطبع)</button>
  <button class="btn ghost wide mt" data-a="pdocsave">💾 حفظ بمجلد «الخنساء» بالمستندات</button>`};
 A.pdocprint=async()=>{const d=ui.pdoc;if(!d||!d.imgs)return;toast('عم تفتح نافذة الطباعة…');try{const r=await window.khDesktop.printPages({imgs:d.imgs});if(r&&r.ok)toast('انبعت للطابعة ✅');else if(r&&r.err&&!/cancel/i.test(r.err))toast('ما زبطت الطباعة، جرّب «فتح الملف» واطبع منو',6000)}catch(e){toast('ما زبطت الطباعة، جرّب «فتح الملف»',6000)}};
 A.pdocopen=async()=>{const d=ui.pdoc;if(!d)return;try{const r=await window.khDesktop.openFile({name:d.name,b64:d.b64});if(!r.ok)toast('انحفظ الملف بس ما انفتح: '+r.path,7000)}catch(e){toast('ما قدرت افتح الملف')}};
 A.pdocsave=async()=>{const d=ui.pdoc;if(!d)return;try{const r=await window.khDesktop.openFile({name:d.name,b64:d.b64,open:false});toast('انحفظ ✅ '+r.path,7000)}catch(e){toast('ما قدرت احفظ الملف')}};
}
/* نهاية p26.js */
