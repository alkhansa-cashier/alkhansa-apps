/* ============ p45: تنبيه إذا الخصم غطّى كل الفاتورة (غالباً المبلغ المدفوع انكتب بخانة الخصم) ============ */
{const full=()=>{const sub=cartTotal(carts.sale);return S().discOn&&ui.pay&&(ui.pay.dp>0||ui.pay.da>0)&&sub>0&&discAmt(sub)>=sub};
 {const f=discBox;discBox=function(sub){const h=f(sub);return full()?h.replace(/<\/div>$/,'<div class="warn" id="dfull" style="margin-top:8px"><span>⚠️ الخصم مغطّي كل الفاتورة، والإجمالي صار صفر. إذا هاد المبلغ يلي دفعو الزبون، امسحو من هون واكتبو بخانة الدفع.</span></div></div>'):h}}
 {const f=A.dosale;A.dosale=(d,el,e)=>{if(ui.dfOk||!full())return f(d,el,e);const pe=$('#paid');if(pe)ui.pay.paid=num(pe.value);
  return ask('الخصم مغطّي كل الفاتورة ('+money(cartTotal(carts.sale))+') والإجمالي صفر.\nإذا هاد المبلغ يلي دفعو الزبون، ارجع وامسح الخصم.\nمتأكد إنها كلها خصم؟','كلها خصم',()=>setTimeout(()=>{ui.dfOk=true;try{A.dosale(d,el,e)}finally{ui.dfOk=false}},80))}}}
/* نهاية p45 */
