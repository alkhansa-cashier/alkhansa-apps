/* ============ d3: رسم الأسنان ============ */
const UP=[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28],LO=[48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38],UPc=[55,54,53,52,51,61,62,63,64,65],LOc=[85,84,83,82,81,71,72,73,74,75],UPx=[16,55,54,53,12,11,21,22,63,64,65,26],LOx=[46,85,84,83,42,41,31,32,73,74,75,36];
const isKid=n=>n>50,quad=n=>Math.floor(n/10),pos=n=>n%10,isUp=n=>[1,2,5,6].includes(quad(n)),isR=n=>[1,4,5,8].includes(quad(n));
/* النوع: i قاطع مركزي، l رباعية، c ناب، p ضاحك، m رحى */
const ttype=n=>{const p=pos(n);if(isKid(n))return p===1?'i':p===2?'l':p===3?'c':'m';return p===1?'i':p===2?'l':p===3?'c':p<6?'p':'m'};
const TW={i:37,l:29,c:32,p:30,m:45},twd=n=>{const t=ttype(n);let w=TW[t];if(!isUp(n)){if(t==='i')w=25;if(t==='l')w=27;if(t==='c')w=30;if(t==='m')w=48}if(pos(n)===8&&!isKid(n))w-=6;return isKid(n)?Math.round(w*.92):w};
const f1=v=>Math.round(v*10)/10;
/* التاج (الجذر فوق عند y=0، حافة العض عند y=108) */
function crownP(n){const t=ttype(n),w=twd(n),u=isUp(n),x=v=>f1(v*w);
 if(t==='i'||t==='l'){const r=t==='l'?.1:.06;return `M${x(.24)} 66C${x(.12)} 76 ${x(.04)} 88 ${x(.07)} 100Q${x(.08)} 107 ${x(.2+r)} 107.5L${x(.8-r)} 108Q${x(.92)} 107 ${x(.93)} 100C${x(.96)} 88 ${x(.88)} 76 ${x(.76)} 66Q${x(.5)} 57 ${x(.24)} 66Z`}
 if(t==='c')return `M${x(.22)} 66C${x(.08)} 76 ${x(.02)} 86 ${x(.08)} 95Q${x(.2)} 103 ${x(.42)} 111Q${x(.5)} 114 ${x(.58)} 111Q${x(.82)} 102 ${x(.92)} 94C${x(.98)} 85 ${x(.9)} 75 ${x(.78)} 66Q${x(.5)} 56 ${x(.22)} 66Z`;
 if(t==='p')return `M${x(.2)} 67C${x(.05)} 76 ${x(.01)} 86 ${x(.07)} 95Q${x(.14)} 101 ${x(.32)} 105Q${x(.5)} 110 ${x(.68)} 105Q${x(.86)} 101 ${x(.93)} 95C${x(.99)} 86 ${x(.95)} 76 ${x(.8)} 67Q${x(.5)} 59 ${x(.2)} 67Z`;
 return `M${x(.13)} 68C${x(.02)} 76 ${x(-.01)} 88 ${x(.04)} 97Q${x(.08)} 104 ${x(.24)} 106Q${x(.4)} 107 ${x(.49)} 102Q${x(.6)} 107 ${x(.76)} 106Q${x(.92)} 104 ${x(.96)} 97C${x(1.01)} 88 ${x(.98)} 76 ${x(.87)} 68Q${x(.68)} 62 ${x(.5)} 66Q${x(.32)} 62 ${x(.13)} 68Z`}
/* الجذور: كل جذر [المسار، قناة العصب، الذروة] */
function rootsP(n){const t=ttype(n),w=twd(n),u=isUp(n),x=v=>f1(v*w),k=isKid(n)?12:0;
 const one=(a,b,ax,ay,c)=>({p:`M${x(a)} 70C${x(a+.03)} 50 ${x(ax-.13)} ${Math.max(26,ay+13)} ${x(ax-.05)} ${ay+3}Q${x(ax)} ${ay-2} ${x(ax+.06)} ${ay+3}C${x(ax+.15)} ${Math.max(26,ay+13)} ${x(b-.03)} 50 ${x(b)} 70Z`,c:`M${x(c||.5)} 82C${x((c||.5)*.5+ax*.5)} 60 ${x(ax)} 40 ${x(ax)} ${ay+5}`,a:[x(ax),ay]});
 if(t==='i')return [one(.25,.75,.5,(u?10:14)+k)];if(t==='l')return [one(.25,.75,.53,(u?12:12)+k)];if(t==='c')return [one(.23,.77,.53,1+k)];
 if(t==='p')return pos(n)===4&&u?[one(.42,.8,.72,14,.56),one(.2,.58,.32,12,.44)]:[one(.22,.78,.52,10)];
 if(u)return [one(.34,.68,.5,12+k,.5),one(.13,.44,.17,16+k,.36),one(.56,.87,.84,17+k,.64)];
 return [one(.12,.5,.24,13+k,.36),one(.5,.88,.78,15+k,.64)]}
const DEFS=`<linearGradient id="ge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EADBC0"/><stop offset=".35" stop-color="#F8F1E2"/><stop offset=".85" stop-color="#FFFDF8"/><stop offset="1" stop-color="#E9F0F2"/></linearGradient><linearGradient id="gRt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D9BE92"/><stop offset=".45" stop-color="#F1E0C0"/><stop offset="1" stop-color="#D2B585"/></linearGradient><linearGradient id="gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7A5E33" stop-opacity=".22"/><stop offset=".3" stop-color="#fff" stop-opacity=".28"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#7A5E33" stop-opacity=".2"/></linearGradient><linearGradient id="gm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7C8B95"/><stop offset=".4" stop-color="#E8EEF1"/><stop offset="1" stop-color="#74838D"/></linearGradient><linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EFA39C" stop-opacity="0"/><stop offset=".45" stop-color="#EB9A93" stop-opacity=".42"/><stop offset="1" stop-color="#DF7F79" stop-opacity=".82"/></linearGradient><linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D3A64B"/><stop offset=".5" stop-color="#F7DF9C"/><stop offset="1" stop-color="#C08F31"/></linearGradient>`;
const RED='#D3382F',BLU='#2563C9',ORG='#E08A1E';
/* حالة السن من سجلاتو. st: need بدو، go قيد العمل، done خلص، old موجود من قبل */
function toothState(L,n){const s={o:[],sf:{},miss:0,ext:0,imp:0,cr:0,pon:0,rct:0,post:0,apex:0,frac:0,ven:0,br:0,seal:0,impc:0,mob:0,wat:0};
 for(const r of L){if(!(r.tn||[]).includes(n))continue;const c=r.st==='need'?RED:r.st==='go'?ORG:BLU,done=r.st==='done'||r.st==='old';
  switch(r.k){case 'caries':for(const z of (r.sf||'O'))s.sf[z]={c:RED,k:'caries'};break;
   case 'fill':case 'inlay':for(const z of (r.sf||'O'))if(done||!(s.sf[z]&&s.sf[z].k==='fill'&&s.sf[z].c===BLU))s.sf[z]={c,k:'fill'};break;
   case 'rct':s.rct=c;break;case 'post':s.post=c;break;case 'crown':s.cr=c;s.crm=r.mat||'';break;case 'veneer':s.ven=c;break;case 'pontic':s.pon=c;break;
   case 'implant':s.imp=c;break;case 'ext':if(done)s.miss=1;else s.ext=c;break;case 'miss':s.miss=1;break;case 'apex':s.apex=done?0:RED;break;case 'frac':s.frac=done?0:RED;break;case 'ortho':s.br=c;break;case 'seal':s.seal=c;break;case 'impacted':s.impc=1;break;case 'mobile':s.mob=1;break;case 'watch':s.wat=1;break}}
 if(s.imp)s.miss=0;return s}
function toothG(n,s){const w=twd(n),cp=crownP(n),R=rootsP(n),ghost=s.miss&&!s.pon&&!s.imp;let h='';
 if(ghost)return `<g opacity=".34">${R.map(r=>`<path d="${r.p}" fill="none" stroke="#9AA7A9" stroke-width="1" stroke-dasharray="3 3"/>`).join('')}<path d="${cp}" fill="none" stroke="#9AA7A9" stroke-width="1.1" stroke-dasharray="3 3"/></g>`;
 if(s.imp){const a=w*.32,b=w*.68;h+=`<g><path d="M${f1(a)} 66L${f1(a+1.5)} 26Q${f1(w/2)} 14 ${f1(b-1.5)} 26L${f1(b)} 66Z" fill="url(#gm)" stroke="${s.imp}" stroke-width="1.4"/>${[30,37,44,51,58].map(y=>`<path d="M${f1(a-1.6)} ${y+3}L${f1(b+1.6)} ${y}" stroke="${s.imp}" stroke-width="1.7" stroke-linecap="round"/>`).join('')}<path d="M${f1(w*.4)} 62h${f1(w*.2)}v10h-${f1(w*.2)}z" fill="#9FB0B8"/></g>`}
 else if(!s.pon)h+=R.map(r=>`<path d="${r.p}" fill="url(#gRt)" stroke="#BFA06D" stroke-width=".9"/>`).join('');
 if(s.rct&&!s.imp&&!s.pon)h+=R.map(r=>`<path d="${r.c}" fill="none" stroke="${s.rct}" stroke-width="2.6" stroke-linecap="round"/>`).join('');
 if(s.post)h+=`<path d="${R[0].c}" fill="none" stroke="#5F6E77" stroke-width="4.4" stroke-linecap="round" stroke-dasharray="34 200"/>`;
 if(s.apex)h+=R.slice(0,ttype(n)==='m'?3:1).slice(-1).map(r=>`<circle cx="${r.a[0]}" cy="${r.a[1]+1}" r="7" fill="${RED}" fill-opacity=".28" stroke="${RED}" stroke-width="1.6"/>`).join('');
 const gold=s.cr&&s.crm==='metal';
 h+=`<path d="${cp}" fill="url(#${gold?'gd':'ge'})" stroke="${s.cr?s.cr:s.pon?s.pon:'#C9B48C'}" stroke-width="${s.cr||s.pon?2.6:1}"/>`;
 if(!gold)h+=`<path d="${cp}" fill="url(#gs)"/>`;
 if(ttype(n)==='m')h+=`<path d="M${f1(w*.49)} 100C${f1(w*.5)} 93 ${f1(w*.47)} 88 ${f1(w*.49)} 82" fill="none" stroke="#C7B08A" stroke-width=".9" opacity=".8"/>`;
 if(s.cr)h+=`<path d="${cp}" fill="${s.cr}" fill-opacity=".13"/>`;if(s.pon)h+=`<path d="${cp}" fill="${s.pon}" fill-opacity=".13"/>`;
 if(s.ven)h+=`<path d="${cp}" transform="translate(${f1(w*.11)} 15) scale(.78 .8)" fill="${s.ven}" fill-opacity=".2" stroke="${s.ven}" stroke-width="1.8"/>`;
 if(s.sf.B)h+=`<ellipse cx="${f1(w/2)}" cy="80" rx="${f1(w*.2)}" ry="6" fill="${s.sf.B.c}" fill-opacity=".85"/>`;
 if(s.frac)h+=`<path d="M${f1(w*.16)} 86l${f1(w*.2)} -6l${f1(w*.1)} 9l${f1(w*.2)} -8l${f1(w*.2)} 7" fill="none" stroke="${RED}" stroke-width="2.4" stroke-linejoin="round"/>`;
 if(s.br)h+=`<path d="M-3 88H${w+3}" stroke="#7B8A92" stroke-width="1.8"/><rect x="${f1(w/2-5)}" y="83" width="10" height="10" rx="2" fill="#E9EEF0" stroke="${s.br}" stroke-width="1.6"/><path d="M${f1(w/2)} 83v10" stroke="${s.br}" stroke-width="1.1"/>`;
 if(s.ext)h+=`<path d="M3 18L${w-3} 104M${w-3} 18L3 104" stroke="${s.ext}" stroke-width="3.4" stroke-linecap="round" opacity=".92"/>`;
 if(s.impc)h+=`<ellipse cx="${f1(w/2)}" cy="60" rx="${f1(w*.62)}" ry="55" fill="none" stroke="${RED}" stroke-width="1.8" stroke-dasharray="4 4"/>`;
 if(s.mob)h+=`<path d="M${f1(w*.1)} 118h${f1(w*.8)}M${f1(w*.1)} 118l5 -3.5M${f1(w*.1)} 118l5 3.5M${f1(w*.9)} 118l-5 -3.5M${f1(w*.9)} 118l-5 3.5" stroke="${ORG}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
 return h}
/* سطح الإطباق: خمس سطوح. فوق = دهليزي للفك العلوي */
function occl(n,s,sel){const t=ttype(n),w=twd(n),S2=Math.min(34,w*.86),H=t==='m'?31:t==='p'?30:t==='c'?25:20,x0=(w-S2)/2,ant='ilc'.includes(t),ix=S2*(ant?.24:.27),iy=H*(ant?.36:.3),L=x0,Rr=x0+S2,rr=ant?9:8.5;
 const id='oc'+n,out=t==='m'?`M${f1(L+rr)} 0H${f1(Rr-rr)}Q${f1(Rr)} 0 ${f1(Rr)} ${rr}V${f1(H-rr)}Q${f1(Rr)} ${H} ${f1(Rr-rr)} ${H}H${f1(L+rr)}Q${f1(L)} ${H} ${f1(L)} ${f1(H-rr)}V${rr}Q${f1(L)} 0 ${f1(L+rr)} 0Z`:`M${f1(L+S2/2)} 0C${f1(Rr-2)} 0 ${f1(Rr)} ${f1(H*.28)} ${f1(Rr)} ${f1(H*.5)}C${f1(Rr)} ${f1(H*.8)} ${f1(Rr-S2*.18)} ${H} ${f1(L+S2/2)} ${H}C${f1(L+S2*.18)} ${H} ${f1(L)} ${f1(H*.8)} ${f1(L)} ${f1(H*.5)}C${f1(L)} ${f1(H*.28)} ${f1(L+2)} 0 ${f1(L+S2/2)} 0Z`;
 const a=[L-1,-1],b=[Rr+1,-1],c=[Rr+1,H+1],d=[L-1,H+1],i1=[L+ix,iy],i2=[Rr-ix,iy],i3=[Rr-ix,H-iy],i4=[L+ix,H-iy],P=l=>l.map(q=>q.map(f1).join(',')).join(' ');
 const Z={B:P([a,b,i2,i1]),L:P([d,c,i3,i4]),O:P([i1,i2,i3,i4]),[isR(n)?'D':'M']:P([a,i1,i4,d]),[isR(n)?'M':'D']:P([b,i2,i3,c])};
 const F=z=>s.cr?s.cr:s.pon?s.pon:s.sf[z]?s.sf[z].c:s.seal&&z==='O'?s.seal:(s.rct&&z==='O'?s.rct:''),dim=s.miss&&!s.imp&&!s.pon;
 return `<g ${dim?'opacity=".35"':''}><clipPath id="${id}"><path d="${out}"/></clipPath><g clip-path="url(#${id})"><path d="${out}" fill="var(--enam,#FBF6EA)"/>${Object.keys(Z).map(z=>`<polygon class="oz" data-z="${z}" points="${Z[z]}" fill="${F(z)||'#fff'}" fill-opacity="${F(z)?(s.seal===F(z)&&!s.sf[z]?.45:.88):0}" stroke="#B9A67F" stroke-width=".7" stroke-opacity=".75"/>`).join('')}</g><path d="${out}" fill="none" stroke="${sel?'var(--pri)':'#B09C74'}" stroke-width="${sel?2:1.1}"/></g>`}
const NUMS={fdi:n=>n,uni:n=>{if(isKid(n)){const i=UPc.indexOf(n);return i>=0?'ABCDEFGHIJ'[i]:'KLMNOPQRST'[9-LOc.indexOf(n)]}const i=UP.indexOf(n);return i>=0?i+1:32-LO.indexOf(n)},pal:n=>isKid(n)?'ABCDE'[pos(n)-1]:pos(n)};
const tn=n=>NUMS[S().num||'fdi'](n);
const tName=n=>{const q={1:'علوي يمين',2:'علوي يسار',3:'سفلي يسار',4:'سفلي يمين',5:'علوي يمين',6:'علوي يسار',7:'سفلي يسار',8:'سفلي يمين'}[quad(n)],k=isKid(n)?{1:'ثنية لبنية',2:'رباعية لبنية',3:'ناب لبني',4:'رحى أولى لبنية',5:'رحى ثانية لبنية'}:{1:'ثنية',2:'رباعية',3:'ناب',4:'ضاحك أول',5:'ضاحك ثاني',6:'رحى أولى',7:'رحى ثانية',8:'رحى ثالثة (عقل)'};return `${k[pos(n)]} ${q}`};
/* تسمية مجموعة أسنان: لحد 3 بالأرقام، وأكتر من هيك اسم الفك أو مجال */
const tnL=l=>{if(!l||!l.length)return '';if(l.length<=3)return l.map(tn).join('،');const u=l.some(isUp),d=l.some(n=>!isUp(n));if(l.length>=8)return u&&d?'الفكين':u?'الفك العلوي':'الفك السفلي';const A=(isKid(l[0])?[...UPc,...LOc]:[...UP,...LO]),s=l.slice().sort((a,b)=>A.indexOf(a)-A.indexOf(b)),i=s.map(n=>A.indexOf(n));return i.every((v,k)=>!k||v===i[k-1]+1)?`${tn(s[0])} لـ ${tn(s[s.length-1])}`:s.map(tn).join('،')};
/* المخطط كامل */
function chart(L,o){o=o||{};const kid=o.kid,U=kid===2?UPx:kid?UPc:UP,W=kid===2?LOx:kid?LOc:LO,sel=o.sel||[],gap=3,wid=A=>A.reduce((a,n)=>a+twd(n)+gap,0)+10,TWd=Math.max(wid(U),wid(W))+14,H=o.noOcc?300:372;let h='';
 const row=(A,up)=>{let x=(TWd-wid(A))/2+2,out='',gum='',con='';const st=A.map(n=>toothState(L,n));
  A.forEach((n,i)=>{const w=twd(n),s=st[i],sl=sel.includes(n);if(i===A.length/2){gum+=`<rect x="${f1(x-gap)}" y="${up?56:H-94}" width="${gap+10}" height="38" fill="url(#gg)" ${up?'':`transform="rotate(180 ${f1(x-gap+6.5)} ${H-75})"`}/>`;x+=10}const mx=isR(n)?`translate(${w} 0) scale(-1 1)`:'';
   const y=up?22:H-22,fl=up?`translate(${f1(x)} ${y})`:`translate(${f1(x)} ${y}) scale(1 -1)`;
   out+=`<g class="tth ${sl?'on':''}" data-t="${n}" tabindex="0" role="button" aria-label="السن ${tn(n)}"><rect x="${f1(x-1.5)}" y="${up?2:H-2-(o.noOcc?140:168)}" width="${w+3}" height="${o.noOcc?140:168}" rx="9" class="tsel"/><g transform="${fl}"><g ${mx?`transform="${mx}"`:''}>${toothG(n,s)}</g></g>`;
   const ph=up?`translate(${f1(x)} 22)`:`translate(${f1(x)} ${H-22}) scale(1 -1)`;gum+=`<path transform="${ph}" d="M${-gap/2-.5} 34H${w+gap/2+.5}V72Q${f1(w*.9)} 70 ${f1(w*.78)} 66Q${f1(w/2)} 55 ${f1(w*.22)} 66Q${f1(w*.1)} 70 ${-gap/2-.5} 72Z" fill="url(#gg)" pointer-events="none"/>`;
   if(!o.noOcc)out+=`<g transform="translate(${f1(x)} ${up?138:H-138-(ttype(n)==='m'?31:ttype(n)==='p'?30:ttype(n)==='c'?25:20)}) ${up?'':''}">${up?occl(n,s,sl):`<g transform="translate(0 ${ttype(n)==='m'?31:ttype(n)==='p'?30:ttype(n)==='c'?25:20}) scale(1 -1)">${occl(n,s,sl)}</g>`}</g>`;
   out+=`<text x="${f1(x+w/2)}" y="${up?15:H-7}" class="tnum">${tn(n)}</text>${s.wat?`<circle cx="${f1(x+w-3)}" cy="${up?10:H-12}" r="3.6" fill="${ORG}"/>`:''}</g>`;
   if(i&&(st[i-1].pon||s.pon)&&(st[i-1].pon||st[i-1].cr)&&(s.pon||s.cr)){const yy=up?22+90:H-22-90,c=s.pon||s.cr;con+=`<path d="M${f1(x-gap-7)} ${yy}h${gap+14}" stroke="${c}" stroke-width="6" stroke-linecap="round" pointer-events="none"/>`}
   x+=w+gap});return out+gum+con};
 return `<svg class="chart" viewBox="0 0 ${TWd} ${H}" ${o.st?`style="${o.st}"`:''} xmlns="http://www.w3.org/2000/svg" direction="ltr"><defs>${DEFS}</defs><path d="M${f1(TWd/2)} 14V${H-14}" stroke="var(--line,#D5DEDC)" stroke-dasharray="2 5"/>${row(U,true)}${row(W,false)}</svg>`}
/* نهاية d3 */
