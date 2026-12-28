/* «التاريخ»: أشكال التاريخ الـ42 من «لمسة خاصة»، تُضاف صورة بيضاء ويمكن تعديلها بلمسة */
(function(){
var DMON={ar:['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],
 fr:['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre']};
var DWD={ar:['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'],fr:['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi']};
var DDST=['big','line','box','stack','words','cols','dots','pill','ring','lines','mono','caps','tall','twoln','bars','sq','long','diam','slash','under','vert','rule','sep3','brk','star','heart','dring','bigm','frame2','cal','wk','ord','mrow','serif','tag','dbl','arc','fold','lbl','neon','corner','half'];
function dateHtmlD(st,over){var r=dateHtml0D(st,over);if(st.dgt==='a'){r=r.replace(/>([^<]*)</g,function(m,x){return '>'+x.replace(/[0-9]/g,function(d){return String.fromCharCode(1632+ +d)})+'<'});}return r;}
function dateHtml0D(st,over){
  var id=over||st.dst,d=new Date(st.date+'T00:00:00'),dd=d.getDate(),mm=d.getMonth(),yy=d.getFullYear(),mn=DMON[st.lang][mm],wd=DWD[st.lang][d.getDay()],p2=function(n){return (n<10?'0':'')+n},ar=st.lang==='ar',tm=st.time||'20:00';
  var fs=function(n){return 'font-size:calc('+n+'cqw*var(--s,1))'};
  if(id==='line')return '<div style="'+fs(5.2)+'">'+p2(dd)+' / '+p2(mm+1)+' / '+yy+'</div>';
  if(id==='box')return '<div class="dbox" style="'+fs(5.2)+'">'+dd+' &nbsp;·&nbsp; '+mn+' &nbsp;·&nbsp; '+yy+'</div>';
  if(id==='stack')return '<div style="display:flex;flex-direction:column;align-items:center;line-height:1"><b style="'+fs(18)+';font-weight:700">'+dd+'</b><span style="'+fs(5)+';margin-top:1.5cqw;letter-spacing:.15em">'+(ar?mn:mn.toUpperCase())+' '+yy+'</span></div>';
  if(id==='words')return '<div style="'+fs(5)+'">'+wd+' '+dd+' '+mn+' '+yy+'</div>';
  if(id==='cols')return '<div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:3cqw;width:100%"><div style="'+fs(4)+';line-height:1.3"><div style="opacity:.7">'+(ar?'يوم':'Jour')+'</div><b>'+wd+'</b></div><div style="border-inline:.35cqw solid currentColor;padding-inline:3cqw;line-height:1.1"><b style="'+fs(11)+'">'+dd+'</b><div style="'+fs(4)+'">'+mn+'</div><div style="'+fs(4)+'">'+yy+'</div></div><div style="'+fs(4)+';line-height:1.3"><div style="opacity:.7">'+(ar?'الساعة':'Heure')+'</div><b>'+tm+'</b></div></div>';
  if(id==='dots')return '<div style="'+fs(6)+';letter-spacing:.25em;font-weight:700">'+p2(dd)+' . '+p2(mm+1)+' . '+yy+'</div>';
  if(id==='pill')return '<div style="'+fs(5)+';background:'+st.ac+';color:'+st.bg+';padding:1.2cqw 6cqw;border-radius:99px;font-weight:700">'+dd+' '+mn+' '+yy+'</div>';
  if(id==='ring')return '<div style="display:flex;align-items:center;gap:3cqw"><div style="width:calc(15cqw*var(--s,1));height:calc(15cqw*var(--s,1));border:.5cqw solid currentColor;border-radius:50%;display:grid;place-items:center;'+fs(8)+';font-weight:700">'+dd+'</div><div style="'+fs(4.6)+';line-height:1.35;text-align:start"><div>'+mn+'</div><div>'+yy+'</div></div></div>';
  if(id==='lines')return '<div style="border-block:.8cqw double currentColor;padding:1.4cqw 5cqw;'+fs(5.4)+';letter-spacing:.08em">'+dd+' &nbsp;'+mn+'&nbsp; '+yy+'</div>';
  if(id==='mono')return '<div style="'+fs(8)+';letter-spacing:.18em;font-weight:700">'+p2(dd)+'.'+p2(mm+1)+'.'+String(yy).slice(2)+'</div>';

  if(id==='tall')return '<div style="display:flex;align-items:center;gap:3cqw"><b style="'+fs(15)+';line-height:1;font-weight:700">'+dd+'</b><div style="'+fs(4.4)+';line-height:1.3;text-align:start;border-inline-start:.35cqw solid currentColor;padding-inline-start:2.5cqw"><div>'+mn+'</div><div>'+yy+'</div></div></div>';
  if(id==='twoln')return '<div style="'+fs(6)+';line-height:1.3">'+dd+' '+mn+'<div style="'+fs(4.4)+';letter-spacing:.2em">'+yy+'</div></div>';
  if(id==='bars'){var bi='<i style="display:block;width:.35cqw;height:1.2em;background:currentColor"></i>';return '<div style="display:flex;align-items:center;gap:3cqw;'+fs(5)+'"><span>'+dd+'</span>'+bi+'<span>'+mn+'</span>'+bi+'<span>'+yy+'</span></div>';}
  if(id==='sq')return '<div style="display:flex;align-items:center;gap:3cqw"><div style="width:calc(14cqw*var(--s,1));height:calc(14cqw*var(--s,1));border:.5cqw solid currentColor;display:grid;place-items:center;'+fs(8)+';font-weight:700">'+dd+'</div><div style="'+fs(4.6)+';line-height:1.35;text-align:start"><div>'+mn+'</div><div>'+yy+'</div></div></div>';
  if(id==='long')return '<div style="'+fs(4.6)+';line-height:1.4"><div style="letter-spacing:.12em">'+wd+'</div><div style="'+fs(6)+'">'+dd+' '+mn+' '+yy+'</div></div>';
  if(id==='diam'){var di='<i style="display:block;width:1.6cqw;height:1.6cqw;background:currentColor;transform:rotate(45deg)"></i>';return '<div style="display:flex;align-items:center;gap:2.5cqw;'+fs(5)+'">'+di+'<span>'+dd+' '+mn+' '+yy+'</span>'+di+'</div>';}
  if(id==='slash')return '<div style="'+fs(9)+';font-weight:700;letter-spacing:.06em">'+p2(dd)+'/'+p2(mm+1)+'/'+yy+'</div>';
  if(id==='under')return '<div style="'+fs(5.6)+';padding-bottom:1.2cqw;border-bottom:.35cqw solid currentColor">'+dd+' '+mn+' '+yy+'</div>';
  if(id==='vert')return '<div style="display:flex;flex-direction:column;align-items:center;line-height:1.1;'+fs(5)+'"><span>'+mn+'</span><b style="'+fs(14)+'">'+dd+'</b><span>'+yy+'</span></div>';
  if(id==='rule')return '<div style="display:flex;align-items:center;gap:3cqw;'+fs(5)+'"><i style="display:block;width:9cqw;height:.3cqw;background:currentColor"></i><span>'+dd+' '+mn+' '+yy+'</span><i style="display:block;width:9cqw;height:.3cqw;background:currentColor"></i></div>';
  if(id==='sep3'){var sv='<i style="display:block;width:.35cqw;height:1.1em;background:currentColor;opacity:.7"></i>';return '<div style="display:flex;align-items:center;gap:3.2cqw;'+fs(9)+';font-weight:700">'+'<span>'+p2(dd)+'</span>'+sv+'<span>'+p2(mm+1)+'</span>'+sv+'<span>'+yy+'</span></div>';}
  if(id==='brk')return '<div style="'+fs(5.2)+';padding:.6cqw 4cqw;border-inline:.5cqw solid currentColor;border-radius:1.2cqw">'+dd+' &nbsp;'+mn+'&nbsp; '+yy+'</div>';
  if(id==='star')return '<div style="'+fs(5)+';display:flex;align-items:center;gap:2.5cqw"><span style="'+fs(4)+'">&#10022;</span><span>'+dd+' '+mn+' '+yy+'</span><span style="'+fs(4)+'">&#10022;</span></div>';
  if(id==='heart')return '<div style="'+fs(5)+';display:flex;align-items:center;gap:2.5cqw"><span style="'+fs(4)+'">&#9825;</span><span>'+dd+' '+mn+' '+yy+'</span><span style="'+fs(4)+'">&#9825;</span></div>';
  if(id==='dring')return '<div style="display:flex;flex-direction:column;align-items:center;gap:1.4cqw"><div style="width:calc(15cqw*var(--s,1));height:calc(15cqw*var(--s,1));border:.35cqw solid currentColor;border-radius:50%;display:grid;place-items:center;outline:.3cqw solid currentColor;outline-offset:.9cqw;'+fs(8)+';font-weight:700">'+dd+'</div><div style="'+fs(4.4)+';letter-spacing:.1em;margin-top:1.4cqw">'+mn+' '+yy+'</div></div>';
  if(id==='bigm')return '<div style="display:flex;flex-direction:column;align-items:center;line-height:1.05"><span style="'+fs(13)+'">'+mn+'</span><span style="'+fs(5)+';letter-spacing:.12em">'+dd+' &nbsp;·&nbsp; '+yy+'</span></div>';
  if(id==='frame2')return '<div style="'+fs(5)+';border:.9cqw double currentColor;padding:1.6cqw 6cqw;line-height:1.3;text-align:center"><b style="'+fs(8)+'">'+dd+'</b><div>'+mn+' '+yy+'</div></div>';
  if(id==='wk')return '<div style="display:flex;flex-direction:column;align-items:center;line-height:1.15"><span style="'+fs(4.4)+';letter-spacing:.3em;opacity:.8">'+(ar?wd:wd.toUpperCase())+'</span><b style="'+fs(15)+'">'+dd+'</b><span style="'+fs(5)+'">'+mn+' '+yy+'</span></div>';
  if(id==='ord')return '<div style="'+fs(5.6)+';display:flex;align-items:baseline;gap:2cqw"><b style="'+fs(12)+'">'+dd+'</b><span>'+mn+'</span><span style="opacity:.7">'+yy+'</span></div>';
  if(id==='mrow')return '<div style="display:flex;align-items:center;gap:3cqw;'+fs(5)+'"><span>'+mn+'</span><span style="width:6cqw;height:.4cqw;background:currentColor"></span><b style="'+fs(9)+'">'+dd+'</b><span style="width:6cqw;height:.4cqw;background:currentColor"></span><span>'+yy+'</span></div>';
  if(id==='serif')return '<div style="'+fs(6)+';letter-spacing:.1em;border-top:.4cqw solid currentColor;border-bottom:.4cqw solid currentColor;padding:1.4cqw 5cqw">'+dd+' '+mn+' '+yy+'</div>';
  if(id==='tag')return '<div style="'+fs(5)+';background:currentColor;padding:1.4cqw 6cqw;border-radius:1cqw"><span style="color:'+st.bg+'">'+dd+' / '+p2(mm+1)+' / '+yy+'</span></div>';
  if(id==='dbl')return '<div style="'+fs(5)+';text-align:center;line-height:1.5"><div style="letter-spacing:.2em">'+wd+'</div><div style="width:30cqw;height:.7cqw;border-top:.3cqw solid currentColor;border-bottom:.3cqw solid currentColor;margin:1cqw auto"></div><div>'+dd+' '+mn+' '+yy+'</div></div>';
  if(id==='arc')return '<div style="display:flex;align-items:center;gap:2.4cqw"><div style="width:calc(13cqw*var(--s,1));height:calc(13cqw*var(--s,1));border:.5cqw solid currentColor;border-radius:50% 50% 50% 0;display:grid;place-items:center;'+fs(7)+';font-weight:700">'+dd+'</div><div style="'+fs(4.6)+';line-height:1.35;text-align:start"><div>'+mn+'</div><div style="opacity:.75">'+yy+'</div></div></div>';
  if(id==='fold')return '<div style="'+fs(5)+';display:grid;grid-template-columns:auto auto auto;border:.4cqw solid currentColor;text-align:center"><span style="padding:1.2cqw 4cqw">'+dd+'</span><span style="padding:1.2cqw 4cqw;border-inline:.4cqw solid currentColor">'+mn+'</span><span style="padding:1.2cqw 4cqw">'+yy+'</span></div>';
  if(id==='lbl')return '<div style="'+fs(4.4)+';text-align:center;line-height:1.5"><div style="opacity:.7;letter-spacing:.2em">'+(ar?'التاريخ':'DATE')+'</div><b style="'+fs(7)+'">'+dd+' '+mn+' '+yy+'</b><div style="opacity:.7;margin-top:.6cqw">'+tm+'</div></div>';
  if(id==='neon')return '<div style="'+fs(8)+';font-weight:700;letter-spacing:.12em;text-shadow:0 0 1.2cqw currentColor,0 0 3cqw currentColor">'+p2(dd)+'.'+p2(mm+1)+'</div>';
  if(id==='corner')return '<div style="'+fs(5)+';padding:2cqw 6cqw;position:relative;border:.3cqw solid currentColor;border-radius:0 3cqw 0 3cqw">'+dd+' '+mn+' '+yy+'</div>';
  if(id==='half')return '<div style="display:flex;align-items:stretch;border:.4cqw solid currentColor;border-radius:1.4cqw;overflow:hidden;text-align:center"><div style="background:currentColor;padding:1.4cqw 4cqw;display:grid;place-items:center"><b style="color:'+st.bg+';'+fs(9)+'">'+dd+'</b></div><div style="padding:1.4cqw 4cqw;'+fs(4.6)+';line-height:1.4"><div>'+mn+'</div><div style="opacity:.75">'+yy+'</div></div></div>';
  if(id==='cal')return '<div style="width:calc(24cqw*var(--s,1));border:.4cqw solid currentColor;border-radius:1.4cqw;overflow:hidden;text-align:center"><div style="background:currentColor;padding:.6cqw 0"><span style="color:'+st.bg+';'+fs(4)+'">'+mn+'</span></div><div style="'+fs(12)+';font-weight:700;line-height:1.2;padding:.6cqw 0">'+dd+'</div><div style="'+fs(4)+';padding-bottom:.8cqw">'+yy+'</div></div>';
  if(id==='caps')return '<div style="'+fs(5.4)+';letter-spacing:.14em">'+(ar?mn:mn.slice(0,3).toUpperCase())+' &nbsp;'+dd+' &nbsp;·&nbsp; '+yy+'</div>';
  return '<div class="dbig"><span>'+(st.lang==='fr'?mn.toUpperCase():mn)+'</span><b>'+dd+'</b><span>'+yy+'</span></div>';
}

var DFONT={ar:'Amiri',fr:'Cormorant Garamond'};
document.head.append(el('style',{textContent:`.dbig b{font-size:calc(11cqw*var(--s,1));line-height:1;font-weight:700}.dbig span{font-size:calc(4.2cqw*var(--s,1));line-height:1.2}.dbig{display:flex;align-items:center;gap:3cqw;border-block:.35cqw solid currentColor;padding-block:1.2cqw}.dbox{border:.4cqw solid currentColor;padding:1.2cqw 4cqw}
#dsheet{display:none;position:fixed;left:0;right:0;top:var(--catTabsH,0px);bottom:0;background:#fff;z-index:6;overflow:auto;direction:rtl;font-family:inherit}
#dsheet .dh{position:sticky;top:0;background:#fff;display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid #eee0e4;z-index:2;flex-wrap:wrap}
#dsheet .dh b{flex:1;font-size:17px}#dsheet .dg{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;padding:12px}
#dsheet .dc{border:1px solid #eee0e4;border-radius:12px;overflow:hidden;background:#fff;cursor:pointer;padding:0;text-align:center}
#dsheet .dc .n{display:block;background:#c25b74;color:#fff;font-weight:700;font-size:15px;padding:3px 0}
#dsheet .dc .pv{background:#2b2326;color:#fff;padding:14px 6px;min-height:92px;display:flex;align-items:center;justify-content:center}
#dsheet .dc .cq{container-type:inline-size;width:100%;display:flex;justify-content:center;white-space:nowrap}
#dsheet .dc.on{outline:3px solid #c25b74}#dsheet.solid .cq *{opacity:1!important;-webkit-text-stroke:.03em currentColor}#dsheet.solid .cq b,#dsheet.solid .cq span{font-weight:700}`}));
const S={date:new Date().toISOString().slice(0,10),lang:'ar',dgt:'',dst:'big',ac:'#ffffff',bg:'#000000',time:'20:00'};let editing=null;
const sh=el('div',{id:'dsheet'});document.body.append(sh);
function html(st,k){return dateHtmlD(st,k)}
function openDate(o){editing=o||null;if(o&&o.date)Object.assign(S,o.date);sh.style.display='block';build()}
window.openDate=openDate;
function build(){sh.innerHTML='';const head=el('div',{className:'dh'});
 const di=el('input',{type:'date',value:S.date});di.onchange=()=>{if(di.value){S.date=di.value;build()}};
 const lb=(t,v)=>{const b=btn(t,()=>{S.lang=v;if(v==='fr')S.dgt='';build()},S.lang===v?'p':'');return b};
 const dg=btn(S.dgt==='a'?'أرقام عربية: نعم':'أرقام عربية: لا',()=>{S.dgt=S.dgt==='a'?'':'a';build()});
 const sd=btn(S.solid?'غامق: نعم':'غامق: لا',()=>{S.solid=!S.solid;build()},S.solid?'p':'');head.append(el('b',{},'التاريخ'),di,lb('العربية','ar'),lb('Français','fr'));if(S.lang==='ar')head.append(dg);head.append(sd);sh.classList.toggle('solid',!!S.solid);head.append(btn('إغلاق',()=>{sh.style.display='none'}));
 const g=el('div',{className:'dg'});
 DDST.forEach((k,i)=>{const c=el('button',{className:'dc'+(editing&&S.dst===k?' on':'')});c.append(el('span',{className:'n'},String(i+1)));
  const pv=el('div',{className:'pv'}),cq=el('div',{className:'cq'});cq.style.fontFamily="'"+DFONT[S.lang]+"',serif";cq.innerHTML=html(S,k);pv.append(cq);c.append(pv);
  c.onclick=()=>pick(k);g.append(c)});
 sh.append(head,g)}
/* رسم الشكل كما يظهر في الصفحة إلى صورة، بعرض 1080 مثل التصميم */
async function render(st){const host=el('div');host.style.cssText='position:fixed;left:-6000px;top:0;width:1080px;container-type:inline-size;color:#fff;white-space:nowrap;display:flex;justify-content:center;direction:'+(st.lang==='ar'?'rtl':'ltr')+';font-family:\''+DFONT[st.lang]+'\',serif';
 const inner=el('div');inner.style.cssText='display:inline-flex;justify-content:center';inner.innerHTML=html(st);host.append(inner);document.body.append(host);
 try{await document.fonts.load('40px "'+DFONT[st.lang]+'"');await document.fonts.load('bold 40px "'+DFONT[st.lang]+'"')}catch(e){}
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 const els=[...inner.querySelectorAll('*')];const texts=[];const tw=document.createTreeWalker(inner,NodeFilter.SHOW_TEXT);let tn;while(tn=tw.nextNode())if(tn.nodeValue.trim())texts.push(tn);
 const hr=host.getBoundingClientRect();let L=1e9,T=1e9,R=-1e9,B=-1e9;const grow=r=>{if(!r.width&&!r.height)return;L=Math.min(L,r.left);T=Math.min(T,r.top);R=Math.max(R,r.right);B=Math.max(B,r.bottom)};
 els.forEach(e=>grow(e.getBoundingClientRect()));texts.forEach(t=>{const rg=document.createRange();rg.selectNodeContents(t);grow(rg.getBoundingClientRect())});
 const pad=34;L-=pad;T-=pad;R+=pad;B+=pad;const W=Math.ceil(R-L),H=Math.ceil(B-T);const cv=el('canvas',{width:W,height:H}),g=cv.getContext('2d');g.translate(-L,-T);
 const alpha=e=>{if(st.solid)return 1;let a=1;for(let n=e;n&&n!==host;n=n.parentElement)a*=+getComputedStyle(n).opacity;return a};
 const angle=e=>{let a=0;for(let n=e;n&&n!==host;n=n.parentElement){const t=getComputedStyle(n).transform;if(t&&t!=='none'){const m=new DOMMatrix(t);a+=Math.atan2(m.b,m.a)}}return a};
 const rad=(cs,w,h)=>['TopLeft','TopRight','BottomRight','BottomLeft'].map(k=>{const v=cs['border'+k+'Radius'];const p=parseFloat(v)||0;return /%/.test(v)?Math.min(w,h)*p/100:p});
 for(const e of els){const cs=getComputedStyle(e),w=e.offsetWidth,h=e.offsetHeight;if(!w||!h)continue;const r=e.getBoundingClientRect(),cx=(r.left+r.right)/2,cy=(r.top+r.bottom)/2,an=angle(e);
  g.save();g.globalAlpha=alpha(e);g.translate(cx,cy);g.rotate(an);const rr=rad(cs,w,h);
  const bgc=cs.backgroundColor;if(bgc&&!/rgba\(\s*0,\s*0,\s*0,\s*0\)|transparent/.test(bgc)){g.fillStyle=bgc;g.beginPath();g.roundRect(-w/2,-h/2,w,h,rr);g.fill()}
  const bw=['Top','Right','Bottom','Left'].map(s=>cs['border'+s+'Style']!=='none'?parseFloat(cs['border'+s+'Width'])||0:0),bc=cs.borderTopColor;
  const dash=st=>st==='dashed'?[8,6]:st==='dotted'?[1,6]:[];
  if(bw.every(v=>v>0&&Math.abs(v-bw[0])<.5)&&rr.some(v=>v>0)){g.strokeStyle=bc;g.lineWidth=bw[0]*(st.solid?1.8:1);g.setLineDash(dash(cs.borderTopStyle));g.lineCap='round';g.beginPath();g.roundRect(-w/2+bw[0]/2,-h/2+bw[0]/2,w-bw[0],h-bw[0],rr.map(v=>Math.max(0,v-bw[0]/2)));g.stroke()}
  else{const sides=[['Top',[-w/2,-h/2,w/2,-h/2]],['Right',[w/2,-h/2,w/2,h/2]],['Bottom',[-w/2,h/2,w/2,h/2]],['Left',[-w/2,-h/2,-w/2,h/2]]];
   sides.forEach(([s,[x1,y1,x2,y2]],i)=>{const v=bw[i];if(!v)return;g.strokeStyle=cs['border'+s+'Color'];g.lineWidth=v*(st.solid?1.8:1);g.setLineDash(dash(cs['border'+s+'Style']));g.lineCap=cs['border'+s+'Style']==='dotted'?'round':'butt';
    const o=v/2,ix=i===1?-o:i===3?o:0,iy=i===0?o:i===2?-o:0;g.beginPath();g.moveTo(x1+ix,y1+iy);g.lineTo(x2+ix,y2+iy);g.stroke()})}
  if(cs.outlineStyle!=='none'&&parseFloat(cs.outlineWidth)>0){const ow=parseFloat(cs.outlineWidth),off=parseFloat(cs.outlineOffset)||0,e2=off+ow/2;g.strokeStyle=cs.outlineColor;g.lineWidth=ow*(st.solid?1.8:1);g.setLineDash([]);g.beginPath();g.roundRect(-w/2-e2,-h/2-e2,w+2*e2,h+2*e2,rr.map(v=>v>0?v+e2:0));g.stroke()}
  g.restore()}
 for(const t of texts){const p=t.parentElement,cs=getComputedStyle(p),rg=document.createRange();rg.selectNodeContents(t);const rects=[...rg.getClientRects()];if(!rects.length)continue;
  const an=angle(p);g.save();g.globalAlpha=alpha(p);g.fillStyle=cs.color;g.font=cs.fontStyle+' '+cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;g.letterSpacing=cs.letterSpacing==='normal'?'0px':cs.letterSpacing;
  const ts=cs.textShadow;if(ts&&ts!=='none'){const m=ts.match(/(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px/);if(m){g.shadowColor=cs.color;g.shadowBlur=+m[3]*1.5}}
  const txt=t.nodeValue.replace(/\s+/g,' ').trim(),rtl=/[\u0600-\u06ff]/.test(txt)||cs.direction==='rtl';g.direction=rtl?'rtl':'ltr';
  const r=rg.getBoundingClientRect(),m=g.measureText(txt),A=m.fontBoundingBoxAscent,D=m.fontBoundingBoxDescent;const base=r.top+(r.height-(A+D))/2+A;
  const SW=st.solid?Math.max(1.5,parseFloat(cs.fontSize)*.045):0;if(SW){g.lineWidth=SW;g.strokeStyle=cs.color;g.lineJoin='round'}
  if(an){g.translate((r.left+r.right)/2,(r.top+r.bottom)/2);g.rotate(an);g.textAlign='center';g.textBaseline='middle';if(SW)g.strokeText(txt,0,0);g.fillText(txt,0,0)}
  else{g.textAlign='center';g.textBaseline='alphabetic';if(SW)g.strokeText(txt,(r.left+r.right)/2,base);g.fillText(txt,(r.left+r.right)/2,base)}
  g.restore()}
 host.remove();return cv}
async function pick(k){S.dst=k;const cv=await render(S);const url=cv.toDataURL('image/png').replace('data:image/png','data:image/png');await loadImg(url);img(url);
 const w=Math.min(900,cv.width);const st={...S};
 if(editing&&items.includes(editing)){snap();editing.src=url;editing.date=st;editing.size=editing.size||w;sh.style.display='none';done();panel()}
 else{sh.style.display='none';add(I(url,540,950,w,{date:st}))}}
window.renderDate=render;
const _pD=panel;panel=function(){_pD();const P=$('panel');
 if(!sel){const cb=[...P.querySelectorAll('button')].find(b=>/تقويم/.test(b.textContent));if(cb&&!P.querySelector('[data-date-btn]')){const b=btn('التاريخ',()=>openDate());b.dataset.dateBtn=1;cb.after(b)}}
 if(sel?.date){{const o=sel;P.prepend(row(btn(o.date.solid?'غامق: نعم':'غامق: لا',async()=>{const st={...o.date,solid:!o.date.solid};const cv=await render(st);const url=cv.toDataURL('image/png');await loadImg(url);img(url);snap();o.src=url;o.date=st;done();panel()},o.date.solid?'p':'')))}for(const b of P.querySelectorAll('button'))if(b.textContent==='اصنعي مونوغراماً مكان هذه الصورة')b.closest('.row')?.remove();P.prepend(row(btn('عدّلي التاريخ (اليوم، اللغة، الشكل)',()=>openDate(sel),'p')))}};
})();
