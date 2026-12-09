/* ============ p32: شاشة بيع اللابتوب الجديدة (فاتورة جانبية، العملة فوق الفاتورة، أصناف سريعة، سعرين لكل مادة) + إخفاء الكاميرا عاللابتوب ============ */
if(KIND==='shop'&&!LITE&&typeof vPosD==='function'){
document.head.insertAdjacentHTML('beforeend',`<style>
html.desk [data-a=scan],html.desk [data-a=scanfield],html.desk [data-a=pvscan],html.desk [data-a=hscan],html.desk [data-a=campause]{display:none!important}
.dp2{display:grid;grid-template-columns:minmax(0,1fr) 390px;gap:16px;align-items:stretch}
.dp2>.dl{max-height:calc(100vh - 175px);overflow:auto;padding:2px 4px 8px}
.dp2>.dc{background:var(--card);border:1px solid var(--line);border-radius:16px;display:flex;flex-direction:column;max-height:calc(100vh - 175px);min-height:420px;overflow:hidden}
.dc .dch{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--line);background:var(--soft)}
.dc .dch b{flex:1;font-size:16px}.dc .dcur{border:1.5px solid var(--line);border-radius:10px;padding:6px 8px;background:var(--card);color:var(--txt);font:inherit;font-weight:700}
.dc .dcl{flex:1;overflow:auto;padding:6px 10px}.dc .dcl .li{margin:0 0 6px;padding:8px}
.dc .dcf{border-top:1px solid var(--line);padding:10px 12px;background:var(--soft)}
.dc .dtot{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:8px}.dc .dtot b{font-size:26px;font-weight:800}.dc .dtot small{display:block;color:var(--mut);font-size:13px;text-align:left}
.dqk{display:flex;gap:6px;overflow-x:auto;padding:2px 0 6px;margin-top:8px}.dqk button{flex:none;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:6px 10px;text-align:center;line-height:1.3}.dqk button b{display:block;font-size:13px}.dqk button span{font-size:12px;color:var(--pri);font-weight:700}
.dp2 .dres{grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:6px}.dp2 .dres button{padding:7px 8px;gap:2px;border-radius:10px}.dp2 .dres button b{font-size:13px;line-height:1.35}.dp2 .dres button .num{font-size:15px;font-weight:800;color:var(--pri)}.dp2 .dres button small{font-size:10.5px;line-height:1.3}
.dsec{font-size:13px;color:var(--mut);font-weight:700;margin:10px 2px 0}
</style>`);
const lcName=()=>{try{return LC[S().lc||'SYP'].name}catch(e){return 'ليرة سورية'}};
const quickItems=()=>DB.products.filter(p=>(+p.sold||0)>0).sort((a,b)=>(b.sold||0)-(a.sold||0)).slice(0,10);
const _vpd=vPosD;
vPosD=function(){if(S().deskNew===false)return _vpd();const cart=carts.sale,c=cart.length,cu=ui.saleCust&&custById(ui.saleCust),sh=topE()&&topE().sheet,t=cartTotal(cart),qk=quickItems();
 let tier='';try{if(window.__k31&&__k31.XF().tiers)tier=opt('السعر','',seg('tierset',ui.tier||'r',[['r','مفرق'],['h','نص جملة'],['w','جملة']]))}catch(e){}
 if(!tier&&S().whole)tier=opt('نوع البيع','',seg('wmode',ui.whole?1:0,[[0,'مفرق'],[1,'جملة']]));
 let h=head(APPNAME,rateChip())+`<main class="main">${licBanner()}<div class="dp2"><div class="dl">
 <input id="dq" class="dq" data-i="dq" value="${esc(ui.dq||'')}" placeholder="🔍 ابحث عن مادة أو امسح الباركود (F2)" autocomplete="off"${sh?'':' data-focus'}>
 <div class="chips mt"><button class="chip ${!ui.dcat?'on':''}" data-a="dcat" data-v="">الكل</button>${DB.cats.map(k=>`<button class="chip ${ui.dcat===k?'on':''}" data-a="dcat" data-v="${esc(k)}">${esc(k)}</button>`).join('')}</div>
 ${qk.length&&!ui.dq&&!ui.dcat?`<div class="dsec">⚡ الأكثر مبيعاً</div><div class="dqk">${qk.map(p=>`<button data-a="dadd" data-id="${p.id}"><b>${esc(p.name.length>18?p.name.slice(0,18)+'…':p.name)}</b><span>${money(curPrice(p))}</span></button>`).join('')}</div>`:''}
 <div id="dres" class="dres">${dRes()}</div>
 <div class="g2 mt"><button class="btn ghost" data-a="manual" data-v="sale">${ic('plus')} منتج يدوي</button><button class="btn ghost" data-a="open" data-v="quick">${ic('calc')} الحساب السريع</button></div>
 <p class="note" style="text-align:center;margin-top:10px">⌨️ F2 بحث · Enter إضافة · F9 دفع · F8 خصم · F1 فاتورة جديدة · Esc إغلاق</p></div>
 <div class="dc"><div class="dch"><b>🧾 الفاتورة ${c?`<span class="cnt">${c}</span>`:''}</b><select class="dcur" data-c="dcur" title="عملة الفاتورة"><option value="SYP" ${S().cur!=='USD'?'selected':''}>${esc(lcName())}</option><option value="USD" ${S().cur==='USD'?'selected':''}>دولار $</option></select></div>
 ${tier?`<div style="padding:2px 12px;border-bottom:1px solid var(--line)">${tier}</div>`:''}
 <div style="padding:8px 12px 0"><button class="btn ghost sm" style="width:100%" data-a="choosecust">${ic('user')} ${cu?esc(cu.name):'اختيار زبون (للدين)'}</button></div>
 <div class="dcl">${c?cart.map((it,i)=>cartLine(it,i,'sale')).join(''):empty('cart','الفاتورة فاضية','امسح الباركود أو اكبس على المادة')}</div>
 <div class="dcf"><div class="dtot"><span>الإجمالي</span><div><b>${money(t)}</b>${c?`<small>≈ ${(()=>{try{const o=otherAmt(t,S().cur,S().rate);return money(o.v,o.c)}catch(e){return ''}})()}</small>`:''}</div></div>
 <button class="btn pri wide" data-a="checkout" ${c?'':'disabled'} style="font-size:18px;padding:14px">${ic('check')} دفع <span class="kbd" style="color:inherit">F9</span></button>
 ${c?`<button class="btn ghost bad wide mt" data-a="cancelsale">${ic('x')} إلغاء الفاتورة</button>`:''}</div></div></div></main>`;
 return h+navBar()};
CH.dcur=v=>{const from=S().cur;if(v===from)return;const conv_=x=>conv(x,from,v);for(const k of ['sale','quick'])(carts[k]||[]).forEach(it=>{it.price=conv_(it.price);if(it.cost)it.cost=conv_(it.cost)});S().cur=v;for(const k of ['sale','quick'])(carts[k]||[]).forEach(it=>{it.price=roundM(it.price);if(it.cost)it.cost=roundM(it.cost)});
 try{repriceCart()}catch(e){}logA('عملة الفاتورة: '+(v==='USD'?'دولار':lcName()));save();render();toast('عملة الفاتورة: '+(v==='USD'?'دولار $':lcName()))};
/* إعداد: الرجوع للشاشة القديمة */
{const f=setView;setView=function(){let h=f();if(!DT())return h;const c=card('💻 شاشة البيع عاللابتوب','',opt('الشاشة الجديدة','الفاتورة عالجنب، والعملة فوقها، والأكثر مبيعاً',sw(S().deskNew!==false,'desknew','1')));const mk='<div class="card"><h3>الدعم الفني</h3>';return h.includes(mk)?h.replace(mk,c+mk):h+c}}
A.desknew=()=>{S().deskNew=S().deskNew===false;save();render()};
{const f=setView;setView=function(){let h=f();if(!store.sep||(typeof ownerLocked==='function'&&ownerLocked()))return h;const c=card('📂 بيانات قديمة على هاللابتوب','إذا كانت بيانات المحل مسجّلة قبل التحديث ومو ظاهرة',`<button class="btn ghost wide" data-a="legfind">🔎 دوّر على البيانات القديمة</button>`);const mk='<div class="card"><h3>الدعم الفني</h3>';return h.includes(mk)?h.replace(mk,c+mk):h+c}}
A.legfind=()=>guardPin(async()=>{const L=await store.legacy();if(!L||!L.settings)return toast('ما في بيانات قديمة على هاللابتوب');ui.legacy=L;ui.legRepl=1;open('legask',{},true)});
}
/* نهاية p32.js */
