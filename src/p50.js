/* ============ p50: المطاعم: الكاشير بيبعت تقرير اليوم بس، والأسبوع والشهر وأي فترة تانية برمز صاحب المطعم ============ */
if(KIND==='rest'&&!LITE){
const nlLong=()=>(S().netLock||(/عوافي/.test(S().store||'')?'long':'all'))==='long';
const lim=()=>ownerLocked()&&!ui.repFull;
const yd=()=>isoD(Date.now()-864e5),isY=()=>new Date().getHours()<6&&ui.rper==='custom'&&ui.rfrom===yd()&&ui.rto===yd();
const fixR=()=>{if(lim()&&ui.rper!=='today'&&!isY())ui.rper='today'};
{const f=A.opensheet;A.opensheet=(d,el,e)=>{if(d.v!=='report'||!ownerLocked())return f(d,el,e);ui.rper='today';
 if(seeStats()||nlLong()){ui.repFull=false;return open('report',{},true)}ui.repFull=true;return f(d,el,e)}}
{const f=A.repnow;A.repnow=(d,el,e)=>{ui.repFull=false;return f(ownerLocked()?{v:'today'}:d,el,e)}}
{const f=SH.report;SH.report=p=>{fixR();const h=f(p);if(!lim())return h;const n=new Date().getHours()<6;
 let r=h.replace(/<div class="chips"[\s\S]*?<\/div>/,`<div class="chips" style="flex-wrap:wrap"><button class="chip ${ui.rper==='today'?'on':''}" data-a="rper" data-v="today">اليوم</button>${n?`<button class="chip ${isY()?'on':''}" data-a="repyd">أمس</button>`:''}<button class="chip" data-a="repfull">🔒 فترة تانية</button></div>`);
 if(isY())r=r.replace(/<div class="g2">[\s\S]*?<\/label><\/div>/,'');
 return S().owner?r.replace('id="rowner"','id="rowner" readonly'):r}}
A.repyd=()=>{ui.rfrom=ui.rto=yd();ui.rper='custom';render()};
A.repfull=()=>{ui.pinUntil=0;guardPin(()=>{ui.pinUntil=0;ui.repFull=true;ui.rper='today';const t=topE();if(!(t&&t.name==='report'))open('report',{},true);else render()})};
{const f=A.rper;A.rper=(d,el,e)=>lim()&&d.v!=='today'?A.repfull():f(d,el,e)}
{const f=A.sendreport;A.sendreport=(d,el,e)=>{fixR();const o=S().owner;if(lim()&&o){const x=$('#rowner');if(x)x.value=o}return f(d,el,e)}}
}
/* نهاية p50 */
