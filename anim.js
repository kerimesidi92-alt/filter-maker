/* الحركة: مؤثرات تتكرر كل D ثوان، وزخارف ملتفة، وتصدير متحرك */
const D=8;let TM=null,busy=false;
const rnd=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
const ease=p=>{p=Math.max(0,Math.min(1,p));return 1-(1-p)**3};
const ANN={'':'بلا',write:'تُكتب',rise:'تصعد',zoom:'تظهر',beat:'تنبض',float:'تطفو',shine:'تلمع'};
const GOLD='foil:ذهبي فاتح',PAL=['#ff5d8f','#ffd166','#06d6a0','#4cc9f0','#b388ff','#ff9f1c'];
/* النوع: [الاسم، العدد، الحركة، الشكل، اللون] */
const KINDS={sparkle:['✨ نجوم تلمع',46,'tw','spark',GOLD],gold:['💫 ذهب',150,'fall','dot',GOLD],hearts:['🤍 قلوب',26,'rise','heart','#ffffff'],redhearts:['❤️ قلوب حمراء',26,'rise','heart','#e5384f'],
 petals:['🌸 بتلات وردية',30,'fall','petal','#f2b8c0'],rose:['🌹 بتلات حمراء',30,'fall','petal','#c9283e'],whitepetals:['🕊️ بتلات بيضاء',30,'fall','petal','#ffffff'],flowers:['🌼 زهور صغيرة',24,'fall','flower','#ffffff'],leaves:['🍃 أوراق',24,'fall','leaf','#9dbf8a'],
 confetti:['🎊 قصاصات ذهبية',70,'fall','paper',GOLD],colors:['🌈 قصاصات ملونة',90,'fall','paper','multi'],ribbons:['🎗️ أشرطة ملونة',30,'fall','ribbon','multi'],stars:['⭐ نجوم ملونة',40,'fall','star','multi'],caps:['🎓 قبعات تخرج',16,'fall','cap',GOLD],
 balloons:['🎈 بالونات',16,'rise','balloon','multi'],bubbles:['🫧 فقاعات',28,'rise','bubble','#ffffff'],snow:['❄️ ثلج',110,'fall','dot','#ffffff']};
const FXCOL=['#ffffff',GOLD,'foil:ذهبي وردي','#e5384f','#f2b8c0','#4cc9f0','#9dbf8a','#111111','multi'];
const FX=(fx,color)=>({t:'fx',fx,color:color||KINDS[fx][4],x:-999,y:-999,size:100,r:0,op:1});
/* السرعة عدد دورات صحيح في كل D ثوان، فتتكرر الحركة بلا قفزة */
function fxDraw(g,o,t){const K=KINDS[o.fx];if(!K)return;const[,count,mv,shape]=K,N=Math.round(count*(o.amt||1)),sp=o.speed||1,u=t/D;
 for(let i=0;i<N;i++){const a=rnd(i,1),b=rnd(i,2),cc=rnd(i,3),d=rnd(i,4),p=(u*(sp+(i%3?0:1))+b)%1;
  let px=a*1080,py,s,al=1,rot=0;
  if(mv==='tw'){py=b*1920;al=Math.max(0,Math.sin((u*(sp*2+i%3)+d)*Math.PI*2));s=(8+cc*22)*(.5+al*.5)}
  else{py=mv==='rise'?2020-p*2120:p*2120-100;px+=Math.sin(p*(5+d*5)+i)*(shape==='dot'?20:45);rot=p*6.28*(1+d)+i;
   s={dot:2+cc*6,heart:12+cc*22,flower:12+cc*12,ribbon:11+cc*8,cap:18+cc*14,balloon:22+cc*20,bubble:10+cc*26}[shape]||10+cc*14;
   if(shape==='heart'||shape==='cap'||shape==='balloon')rot=Math.sin(p*9+i)*.25;
   if(o.fx==='gold')al=.45+.55*Math.abs(Math.sin(u*Math.PI*8*sp+i))}
  if(py>430&&py<1480&&px>230&&px<850){px=px<540?px-230+(a<.5?0:20):px+230;if(px>230&&px<850)continue}
  s*=o.scale||1;
  const col=o.color==='multi'?PAL[i%PAL.length]:o.color;
  g.save();g.translate(px,py);g.rotate(rot);g.globalAlpha=o.op*al;g.fillStyle=g.strokeStyle=paint(g,col,s*2);g.beginPath();
  if(shape==='spark'){g.moveTo(0,-s);g.quadraticCurveTo(0,0,s*.7,0);g.quadraticCurveTo(0,0,0,s);g.quadraticCurveTo(0,0,-s*.7,0);g.quadraticCurveTo(0,0,0,-s);g.fill()}
  else if(shape==='heart'){g.moveTo(0,s*.7);g.bezierCurveTo(-s*1.5,-s*.2,-s*.5,-s*1.2,0,-s*.4);g.bezierCurveTo(s*.5,-s*1.2,s*1.5,-s*.2,0,s*.7);g.fill()}
  else if(shape==='dot'){g.arc(0,0,s,0,7);g.fill()}
  else if(shape==='petal'){g.moveTo(-s,0);g.bezierCurveTo(-s*.3,-s,s,-s*.7,s,0);g.bezierCurveTo(s*.5,s*.8,-s*.4,s*.6,-s,0);g.fill()}
  else if(shape==='flower'){for(let k=0;k<5;k++){const q=k*1.2566;g.moveTo(Math.cos(q)*s*.55,Math.sin(q)*s*.55);g.arc(Math.cos(q)*s*.55,Math.sin(q)*s*.55,s*.48,0,7)}g.fill();g.beginPath();g.fillStyle='#ffd166';g.arc(0,0,s*.35,0,7);g.fill()}
  else if(shape==='leaf'){g.moveTo(-s*1.3,0);g.quadraticCurveTo(0,-s*.95,s*1.3,0);g.quadraticCurveTo(0,s*.95,-s*1.3,0);g.fill();g.beginPath();g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;g.moveTo(-s*1.5,0);g.lineTo(s,0);g.stroke()}
  else if(shape==='paper'){g.scale(1,Math.abs(Math.cos(rot*1.7))*.8+.2);g.rect(-s*.6,-s*.35,s*1.2,s*.7);g.fill()}
  else if(shape==='ribbon'){g.lineWidth=s*.4;g.lineCap='round';for(let k=0;k<=24;k++){const v=k/24,qx=Math.sin(v*9+p*25)*s*.8,qy=(v-.5)*s*6;k?g.lineTo(qx,qy):g.moveTo(qx,qy)}g.stroke()}
  else if(shape==='star'){for(let k=0;k<10;k++){const q=k*.6283-1.5708,r=k%2?s*.45:s;g.lineTo(Math.cos(q)*r,Math.sin(q)*r)}g.fill()}
  else if(shape==='cap')vec(g,'cap',s*3,g.fillStyle);
  else if(shape==='balloon'){g.ellipse(0,0,s*.85,s*1.1,0,0,7);g.moveTo(0,s);g.lineTo(-s*.18,s*1.32);g.lineTo(s*.18,s*1.32);g.fill();g.beginPath();g.lineWidth=2;g.moveTo(0,s*1.32);g.quadraticCurveTo(s*.5,s*2,0,s*2.8);g.stroke();g.beginPath();g.fillStyle='rgba(255,255,255,.45)';g.ellipse(-s*.35,-s*.45,s*.16,s*.3,.5,0,7);g.fill()}
  else{g.lineWidth=2.5;g.arc(0,0,s,0,7);g.stroke();g.beginPath();g.arc(-s*.35,-s*.35,s*.18,0,7);g.fill()}
  g.restore()}}
/* زخارف ملتفة: منحنيات تدقّ نحو طرفها */
VEC.flourish=[1,.26];VEC.curl=[1,1];
const SW={flourish:[[[0,0],[.11,-.09],[.27,.07],[.40,0],.018,.007],[[.40,0],[.50,-.06],[.47,-.12],[.42,-.10],.007,.003],[[.42,-.10],[.38,-.08],[.40,-.04],[.43,-.05],.003,.002],[[.03,.015],[.07,.10],[.20,.11],[.19,.05],.010,.002],[[.19,.05],[.18,.02],[.14,.03],[.15,.06],.002,.001],[[.22,-.012],[.28,-.085],[.34,-.09],[.37,-.055],.006,.001]],
 curl:[[[-.46,.48],[-.50,0],[-.30,-.46],[.18,-.45],.004,.022],[[.18,-.45],[.44,-.44],[.50,-.22],[.34,-.16],.022,.007],[[.34,-.16],[.22,-.12],[.18,-.27],[.28,-.29],.007,.002],[[-.36,.20],[-.36,-.14],[-.12,-.30],[.04,-.20],.003,.012],[[.04,-.20],[.14,-.12],[.04,0],[-.05,-.07],.012,.002],[[-.45,.10],[-.56,-.12],[-.50,-.34],[-.36,-.36],.008,.001]]};
const _vec=vec;vec=function(g,n,w,col,th){if(!SW[n])return _vec(g,n,w,col,th);g.fillStyle=col;
 for(const m of n==='flourish'?[1,-1]:[1])for(const q of SW[n])for(let i=0;i<=70;i++){const t=i/70,k=1-t,at=j=>k*k*k*q[0][j]+3*k*k*t*q[1][j]+3*k*t*t*q[2][j]+t*t*t*q[3][j];g.beginPath();g.arc(m*at(0)*w,at(1)*w,Math.max(.8,(q[4]+(q[5]-q[4])*t)*w/2),0,7);g.fill()}
 if(n==='flourish'){const r=w*.022;g.beginPath();g.moveTo(0,-r*1.8);g.lineTo(r,0);g.lineTo(0,r*1.8);g.lineTo(-r,0);g.fill()}};
const tints=new Map(),_tinted=tinted;tinted=function(i,col,w,h){const k=i.src+'|'+col+'|'+Math.round(w)+'x'+Math.round(h);if(!tints.has(k)){if(tints.size>60)tints.clear();tints.set(k,_tinted(i,col,w,h))}return tints.get(k)};
const _box=box;box=function(o){return o.t==='fx'?[0,0]:_box(o)};
const layer=el('canvas',{width:1080,height:1920}),lg=layer.getContext('2d');
const _one=one;one=function(g,o){
 if(o.t==='fx'){g.save();fxDraw(g,o,TM??1.3);g.restore();return}
 if(TM===null||!o.an)return _one(g,o);
 const t=TM-(o.ad||0),a=o.an,enter=a==='write'||a==='rise'||a==='zoom',out=enter?Math.min(1,(D-TM)/.35):1,[w,h]=box(o);
 let al=out,sc=1,dy=0;
 if(a==='rise'){const p=ease(t/.9);al*=p;dy=70*(1-p)}
 if(a==='zoom'){const p=ease(t/.8);al*=p;sc=.65+.35*p}
 if(a==='beat')sc=1+.055*Math.max(0,Math.sin(TM*Math.PI*2))**3;
 if(a==='float')dy=14*Math.sin(TM*Math.PI);
 const q={...o,op:o.op*Math.max(0,al)};
 g.save();g.translate(o.x,o.y+dy);g.scale(sc,sc);g.translate(-o.x,-o.y);
 if(a==='write'){const p=Math.max(0,Math.min(1,t/1.5)),W=w+160,rtl=!(o.t==='text'&&!/[؀-ۿ]/.test(o.text));
  g.translate(o.x,o.y);g.rotate(o.r*Math.PI/180);g.beginPath();g.rect(rtl?W/2-W*p:-W/2,-h*1.5-60,W*p,h*3+120);g.clip();g.rotate(-o.r*Math.PI/180);g.translate(-o.x,-o.y)}
 if(a==='shine'){lg.clearRect(0,0,1080,1920);_one(lg,q);lg.save();lg.globalCompositeOperation='source-atop';
  const p=(TM%2)/1.4,cx=o.x-w/2-200+(w+400)*p,gr=lg.createLinearGradient(cx-90,o.y-40,cx+90,o.y+40);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,.95)');gr.addColorStop(1,'rgba(255,255,255,0)');
  lg.fillStyle=gr;lg.fillRect(0,0,1080,1920);lg.restore();g.drawImage(layer,0,0)}
 else _one(g,q);
 g.restore()};
const _draw=draw;draw=function(clean,t){TM=t??null;_draw(clean);TM=null};
const moving=()=>items.some(o=>o.t==='fx'||o.an);
let pv=null,last=0,thumbs=0;const play=(tour)=>{pv={o:sel,t0:performance.now(),tour}};
c.addEventListener('pointerdown',()=>{pv=null});
(function loop(now){requestAnimationFrame(loop);if(busy)return;
 if(now-thumbs>140){thumbs=now;for(const b of document.querySelectorAll('.des button'))if(b.list&&b.firstChild&&b.list.some(o=>o.t==='fx'||o.an)){const g=b.firstChild.getContext('2d');g.clearRect(0,0,1080,1920);TM=(now/1000)%D;b.list.forEach(o=>one(g,o));TM=null}}
 if(now-last<40||drag||pts.size)return;if(pv&&pv.o!==sel)pv=null;if(sel&&!pv)return;if(!pv&&!moving())return;last=now;
 const s=pv?Math.max(0,(now-pv.t0)/1000):now/1000;
 if(!pv||!pv.tour)return draw(false,s%D);
 const keys=Object.keys(ANN).filter(k=>k),n=Math.floor(s/3),lab=$('tourName');
 if(n>=keys.length){pv=null;if(lab)lab.textContent='';return draw()}
 const o=sel,old=o.an;o.an=keys[n];if(lab)lab.textContent=(n+1)+' / '+keys.length+' : '+ANN[keys[n]];draw(false,s%3);if(old)o.an=old;else delete o.an})(0);
/* لوحة التحكم */
const _panel=panel;panel=function(){_panel();const P=$('panel');
 if(sel){const o=sel,r=el('div',{className:'row'});r.style.flexWrap='wrap';for(const[k,v]of Object.entries(ANN)){const b=el('button',{className:(o.an||'')===k?'p':''},v);b.onclick=()=>{if(k)o.an=k;else delete o.an;done();panel();play()};r.append(b)}
  const all=el('button',{},'▶ شاهدي كل الحركات'),name=el('p',{id:'tourName'}),r2=el('div',{className:'row'});all.onclick=()=>play(true);r2.append(all);r2.style.flexWrap='wrap';name.style.cssText='margin:2px 0;font-weight:bold';
  P.prepend(el('h3',{},'حركة هذا العنصر'),r,r2,name)}
 else if(tab==='add'){const r=el('div',{className:'row'});r.style.flexWrap='wrap';for(const[k,v]of Object.entries(KINDS)){const on=items.some(o=>o.fx===k),b=el('button',{className:on?'p':''},v[0]);b.onclick=()=>{if(on)items=items.filter(o=>o.fx!==k);else items.push(FX(k));done();panel()};r.append(b)}
  const box2=el('div');for(const o of items.filter(o=>o.t==='fx'&&KINDS[o.fx])){
   const bar=(label,key,min,max,step)=>{const i=el('input',{type:'range',min,max,step,value:o[key]||1,ariaLabel:label});i.style.cssText='flex:1;min-width:120px';i.oninput=()=>{o[key]=+i.value;draw()};i.onchange=()=>done();const l=el('label',{},el('span',{},label),i);l.style.cssText='display:flex;gap:8px;align-items:center;margin:4px 0';return l};
   const cols=el('div',{className:'row'});cols.style.flexWrap='wrap';for(const col of FXCOL){const b=el('button',{ariaLabel:'لون'});b.style.cssText='width:30px;height:30px;min-width:30px;padding:0;border-radius:50%;border:'+(o.color===col?'3px solid #c25b74':'1px solid #ccc')+';background:'+(col==='multi'?'conic-gradient('+PAL.join()+')':FOIL[col]?'linear-gradient(135deg,'+FOIL[col][0]+','+FOIL[col][2]+')':col);b.onclick=()=>{o.color=col;done();panel()};cols.append(b)}
   const card=el('div',{},el('b',{},KINDS[o.fx][0]),bar('السرعة','speed',1,8,1),bar('الكمية','amt',.3,2.5,.1),bar('الحجم','scale',.5,3,.1),cols);card.style.cssText='border:1px solid #eadde0;border-radius:12px;padding:8px;margin:6px 0';box2.append(card)}
  const all=[el('h3',{},'مؤثرات متحركة'),r,box2];P.firstElementChild?P.firstElementChild.after(...all):P.append(...all)}};
/* تصدير */
function zip(files){const tab=new Uint32Array(256).map((_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c}),crc=b=>{let c=-1;for(const v of b)c=tab[(c^v)&255]^(c>>>8);return(c^-1)>>>0},
 head=(n,list)=>{const a=new Uint8Array(n),v=new DataView(a.buffer);let p=0;for(const[s,x]of list){s===4?v.setUint32(p,x,true):v.setUint16(p,x,true);p+=s}return a},parts=[],dir=[];let off=0;
 for(const[name,data]of files){const nm=new TextEncoder().encode(name),c=crc(data),h=head(30,[[4,0x04034b50],[2,20],[2,0],[2,0],[2,0],[2,33],[4,c],[4,data.length],[4,data.length],[2,nm.length],[2,0]]);
  dir.push(head(46,[[4,0x02014b50],[2,20],[2,20],[2,0],[2,0],[2,0],[2,33],[4,c],[4,data.length],[4,data.length],[2,nm.length],[2,0],[2,0],[2,0],[2,0],[4,0],[4,off]]),nm);parts.push(h,nm,data);off+=30+nm.length+data.length}
 const size=dir.reduce((n,a)=>n+a.length,0);return new Blob([...parts,...dir,head(22,[[4,0x06054b50],[2,0],[2,0],[2,files.length],[2,files.length],[4,size],[4,off],[2,0]])],{type:'application/zip'})}
async function give(blob,name){const d=await dl;if(d)return d.save({filename:name,data:blob});const f=new File([blob],name,{type:blob.type});
 if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]}))return navigator.share({files:[f]});
 el('a',{href:URL.createObjectURL(blob),download:name}).click()}
async function frames(say){const t=el('canvas',{width:540,height:960}),g=t.getContext('2d'),out=[],N=D*12;busy=true;
 try{for(let i=0;i<N;i++){draw(true,i/12);g.clearRect(0,0,540,960);g.drawImage(c,0,0,540,960);const b=await new Promise(r=>t.toBlob(r,'image/png'));out.push(['frame_'+String(i).padStart(3,'0')+'.png',new Uint8Array(await b.arrayBuffer())]);say(Math.round((i+1)/N*100)+'%')}}
 finally{busy=false;draw()}return zip(out)}
async function video(){const v=el('canvas',{width:720,height:1280}),g=v.getContext('2d'),type=['video/mp4','video/webm;codecs=vp9','video/webm'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m));if(!type)throw 0;
 const paintFrame=t=>{draw(true,t);if(bg){const k=Math.max(720/bg.width,1280/bg.height);g.drawImage(bg,(720-bg.width*k)/2,(1280-bg.height*k)/2,bg.width*k,bg.height*k)}else{const gr=g.createLinearGradient(0,0,0,1280);gr.addColorStop(0,'#78625c');gr.addColorStop(1,'#41302c');g.fillStyle=gr;g.fillRect(0,0,720,1280)}g.drawImage(c,0,0,720,1280)};
 busy=true;try{paintFrame(0);const rec=new MediaRecorder(v.captureStream(30),{mimeType:type,videoBitsPerSecond:6e6}),bits=[];rec.ondataavailable=e=>bits.push(e.data);const end=new Promise(r=>rec.onstop=r);rec.start();
  const t0=performance.now();await new Promise(ok=>(function f(now){const s=Math.max(0,(now-t0)/1000);paintFrame(s%D);s<D?requestAnimationFrame(f):ok()})(t0));rec.stop();await end;
  return new Blob(bits,{type:type.split(';')[0]})}finally{busy=false;draw()}}
const still=$('save').onclick;$('save').onclick=()=>{if(!moving())return still();keepExport();$('sheet').style.display='';alertBox('تصميم متحرك: اختاري ماذا تحفظين');
 const say=m=>$('msg').textContent=m,run=async f=>{try{await f();say('تم ✓')}catch(e){say('لم ينجح التصدير على هذا المتصفح')}};
 const mk=(label,f)=>{const b=el('button',{className:'p'},label);b.onclick=()=>run(f);return el('p',{},b)};
 $('prev').append(mk('🎬 فيديو (للمعاينة والإرسال)',async()=>{say('جار التسجيل… 8 ثوان');const b=await video();await give(b,b.type.includes('mp4')?'filter.mp4':'filter.webm')}),
  mk('🗂️ صور متحركة شفافة (ZIP لبرنامج Lens Studio)',async()=>give(await frames(p=>say('جار التجهيز '+p)),'filter-frames.zip')),
  mk('🖼️ صورة ثابتة PNG',async()=>{$('sheet').style.display='none';await still()}))};
/* قوالب متحركة */
{const G=GOLD,R='foil:ذهبي وردي',CH='foil:شمبانيا',
 A=(n,y,w,color,x)=>I('lib/14/'+(/^(s0|mawadda)/.test(n)?'p2':'p1')+'/cal_'+n+'.webp',540,y,w,{color,sh:1,...x}),
 V=(n,x,y,w,color,e)=>I('v:'+n,x,y,w,{color,...e}),
 curls=col=>[V('curl',150,150,230,col,{an:'write'}),V('curl',930,150,230,col,{flip:true,an:'write'}),V('curl',150,1770,230,col,{flipV:true,an:'write',ad:.4}),V('curl',930,1770,230,col,{flip:true,flipV:true,an:'write',ad:.4})];
 Object.assign(TPL,{
 'متحرك: ألف مبروك':()=>[FX('sparkle'),T('أَلْفُ مَبْرُوك',230,140,'Amiri',{color:G,an:'shine'}),V('flourish',540,370,620,G,{an:'write',ad:.3}),T('{s1} & {s2}',1670,115,'Italianno',{color:'#ffffff',an:'write',ad:1}),V('flourish',540,1775,420,G,{an:'zoom',ad:1.6})],
 'متحرك: بارك الله':()=>[FX('gold'),T('بَارَكَ اللَّهُ لَكُمَا',215,100,'Amiri',{color:'#ffffff',an:'write'}),T('وَجَمَعَ بَيْنَكُمَا فِي خَيْر',350,72,'Amiri',{color:G,an:'write',ad:1}),V('flourish',540,1500,520,G,{an:'zoom',ad:1.5}),T('{A1}',1660,60,'Amiri',{x:790,an:'rise',ad:1.8}),T('و',1660,50,'Amiri',{color:G,an:'beat'}),T('{A2}',1660,60,'Amiri',{x:290,an:'rise',ad:1.8})],
 'متحرك: دعوة زواج':()=>[FX('hearts','#ffffff'),...curls(R),A('daawa3',300,560,R,{an:'zoom'}),T('{s1} & {s2}',1640,110,'Italianno',{color:R,an:'write',ad:1}),T('07 . 01 . 2027',1745,32,'Cinzel',{color:R,ls:5,an:'rise',ad:2})],
 'متحرك: خطوبة':()=>[FX('petals','#f2b8c0'),A('s03',250,640,'#ffffff',{an:'write'}),V('flourish',540,420,480,CH,{an:'zoom',ad:1.2}),T('{s1} & {s2}',1670,115,'Italianno',{color:'#ffffff',an:'rise',ad:1.4}),V('flourish',540,1780,420,CH,{flipV:true,an:'write',ad:2})],
 'متحرك: تخرج':()=>[FX('colors'),FX('caps'),T('مَبْرُوكُ التَّخَرُّج',240,120,'Amiri',{color:G,an:'zoom'}),V('flourish',540,380,600,'#ffffff',{an:'write',ad:.6}),T('{s2}',1660,140,'Italianno',{color:'#ffffff',an:'write',ad:1}),T('CLASS OF 2027',1790,36,'Cinzel',{color:G,ls:8,an:'beat'})],
 'متحرك: البسملة':()=>[FX('sparkle','#ffffff'),FX('gold'),A('bsm18',250,640,G,{an:'shine'}),A('g2',1650,880,'#ffffff',{an:'write',ad:.5}),V('flourish',540,1790,480,G,{an:'zoom',ad:2})]});
 FOLDERS.splice(1,0,'متحركة');BUILT['متحركة']=Object.keys(TPL).filter(k=>k.startsWith('متحرك: '))}
