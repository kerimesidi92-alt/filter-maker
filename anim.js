/* الحركة: مؤثرات تتكرر كل D ثوان، وزخارف ملتفة، وتصدير متحرك */
const D=8;let TM=null,FT=null,busy=false;
/* السرعة أقل من 1 تطيل دورة المؤثر (حتى 8 مرات) بدل أن تقطعها */
const SPEEDS=[.125,.25,.5,1,2,3,4,5,6,7,8],loopLen=()=>D/Math.min(1,...items.filter(o=>o.t==='fx').map(o=>o.speed||1));
const rnd=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
const ease=p=>{p=Math.max(0,Math.min(1,p));return 1-(1-p)**3};
const ANN={'':'بلا',write:'تُكتب',rise:'تصعد',zoom:'تظهر',right:'من اليمين',left:'من اليسار',drop:'تسقط وترتد',spin:'تلفّ',flip:'تنقلب',blur:'من الضباب',beat:'تنبض',float:'تطفو',swing:'تتمايل',jump:'تقفز',blink:'تومض',glow:'تتوهج',shine:'تلمع'};
const GOLD='foil:ذهبي فاتح',PAL=['#ff5d8f','#ffd166','#06d6a0','#4cc9f0','#b388ff','#ff9f1c'];
/* النوع: [الاسم، العدد، الحركة، الشكل، اللون] */
const KINDS={sparkle:['✨ نجوم تلمع',46,'tw','spark',GOLD],gold:['💫 ذهب',150,'fall','dot',GOLD],hearts:['🤍 قلوب',26,'rise','heart','#ffffff'],redhearts:['❤️ قلوب حمراء',26,'rise','heart','#e5384f'],
 petals:['🌸 بتلات وردية',30,'fall','petal','#f2b8c0'],rose:['🌹 بتلات حمراء',30,'fall','petal','#c9283e'],whitepetals:['🕊️ بتلات بيضاء',30,'fall','petal','#ffffff'],flowers:['🌼 زهور صغيرة',24,'fall','flower','#ffffff'],leaves:['🍃 أوراق',24,'fall','leaf','#9dbf8a'],
 confetti:['🎊 قصاصات ذهبية',70,'fall','paper',GOLD],colors:['🌈 قصاصات ملونة',90,'fall','paper','multi'],ribbons:['🎗️ أشرطة ملونة',30,'fall','ribbon','multi'],stars:['⭐ نجوم ملونة',40,'fall','star','multi'],caps:['🎓 قبعات تخرج',16,'fall','cap',GOLD],
 balloons:['🎈 بالونات مرسومة',16,'rise','balloon','multi'],bubbles:['🫧 فقاعات',28,'rise','bubble','#ffffff'],snow:['❄️ ثلج',110,'fall','dot','#ffffff']};
const C23='cert/lib/flowers23/',CAPS='cert/lib/caps/';
/* أشياء تشبه الحقيقة: صور من المكتبة، أو مجسمات مرسومة مرة واحدة */
const REAL={
 bl_gold:['🎈 بالون ذهبي',14,'rise','balloon3d',['gold']],bl_white:['🎈 بالون أبيض',14,'rise','balloon3d',['white']],bl_black:['🎈 بالون أسود',14,'rise','balloon3d',['black']],bl_pink:['🎈 بالون وردي',14,'rise','balloon3d',['pink']],
 bl_color:['🎈 بالونات ملونة',16,'rise','balloon3d',['red','blue','green','yellow','purple']],bl_mix:['🎈 ذهبي وأبيض وأسود',16,'rise','balloon3d',['gold','white','black','clear']],
 r_snow:['❄️ ثلج حقيقي',130,'fall','snow3d'],rp_red:['🌹 بتلات ورد حمراء',26,'fall','petal3d',['red']],rp_pink:['🌸 بتلات وردية',26,'fall','petal3d',['pink']],rp_white:['🤍 بتلات بيضاء',26,'fall','petal3d',['white']],
 f_red:['🌹 ورد أحمر',16,'fall','img',['cert/lib/flowers/rose.webp',C23+'rose_velvet.webp',C23+'cosmos_red.webp']],f_pink:['🌷 ورد وردي',16,'fall','img',[C23+'ranunculus.webp',C23+'gerbera_pink.webp']],
 f_white:['🤍 ورد أبيض',16,'fall','img',[C23+'rose_open.webp',C23+'peony_cream.webp',C23+'dahlia_white.webp']],f_blue:['💙 ورد أزرق',16,'fall','img',[C23+'camellia.webp',C23+'anemone_blue.webp',C23+'dahlia_blue.webp']],
 f_mix:['💐 ورد مشكّل',18,'fall','img',[C23+'rose_open.webp',C23+'ranunculus.webp',C23+'daisy_yellow.webp',C23+'rose_velvet.webp',C23+'camellia.webp']],f_goldleaf:['🍂 أوراق ذهبية',18,'fall','img',['cert/lib/branches/branch-gold.webp','cert/lib/branches/gold-leaf.webp']],
 g_black:['🎓 قبعات حقيقية سوداء',18,'fall','img',[CAPS+'cap-black.webp',CAPS+'cap-black2.webp']],g_red:['🎓 قبعات عنابية',18,'fall','img',[CAPS+'cap-burgundy.webp']],g_scroll:['📜 شهادات',14,'fall','img',['cert/lib/scroll/scroll-gold.webp','cert/lib/scroll/scroll-red.webp','cert/lib/scroll/scroll-seal.webp']],
 mine:['🖼️ صورتي تتساقط',18,'fall','img'],mineUp:['🖼️ صورتي تصعد',16,'rise','img']};
Object.assign(KINDS,REAL);
const FXCOL=['#ffffff',GOLD,'foil:ذهبي وردي','#e5384f','#f2b8c0','#4cc9f0','#9dbf8a','#111111','multi'];
const FX=(fx,color)=>({t:'fx',fx,color:color||(REAL[fx]?'':KINDS[fx][4]),x:-999,y:-999,size:100,r:0,op:1});
const sprites=new Map(),sprite=(key,w,h,paintIt)=>{if(!sprites.has(key)){const t=el('canvas',{width:w,height:h});paintIt(t.getContext('2d'));sprites.set(key,t)}return sprites.get(key)};
const BAL={gold:['#fff7d1','#e2b34c','#7d5410'],white:['#ffffff','#ebe8e4','#a5a09c'],black:['#85858f','#1d1d22','#000000'],pink:['#ffe6ee','#ef8fb0','#963a60'],red:['#ffb3b3','#d81f35','#6e0613'],blue:['#cdeeff','#2f8fd8','#0c3f70'],green:['#d4ffe6','#1fae78','#07543a'],yellow:['#fffbd0','#f5c518','#8f6a00'],purple:['#ecd9ff','#8b55d6','#3d1d73'],clear:['rgba(255,255,255,.75)','rgba(255,255,255,.16)','rgba(255,255,255,.38)']};
const balloon=name=>sprite('b'+name,200,250,g=>{const[a,b,c3]=BAL[name],body=()=>{g.beginPath();g.moveTo(100,232);g.bezierCurveTo(45,205,6,152,6,100);g.bezierCurveTo(6,45,48,6,100,6);g.bezierCurveTo(152,6,194,45,194,100);g.bezierCurveTo(194,152,155,205,100,232)};
 const gr=g.createRadialGradient(72,70,6,105,115,135);gr.addColorStop(0,a);gr.addColorStop(.48,b);gr.addColorStop(1,c3);body();g.fillStyle=gr;g.fill();g.save();body();g.clip();
 const glow=(x,y,rx,ry,ang,col)=>{g.save();g.translate(x,y);g.rotate(ang);g.scale(rx,ry);const r=g.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,col);r.addColorStop(.55,col);r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore()};
 if(name==='clear'){for(let i=0;i<70;i++){g.fillStyle=i%2?'#e2b34c':'#f6dc8e';g.beginPath();g.arc(30+rnd(i,5)*140,60+rnd(i,6)*140,3+rnd(i,7)*5,0,7);g.fill()}}
 glow(60,62,20,38,.6,'rgba(255,255,255,.92)');glow(48,122,6,16,.1,'rgba(255,255,255,.55)');glow(150,150,16,48,.55,'rgba(255,255,255,.28)');glow(118,205,40,16,0,'rgba(255,255,255,.22)');g.restore();
 g.fillStyle=name==='clear'?'rgba(255,255,255,.6)':b;g.beginPath();g.moveTo(100,229);g.lineTo(86,247);g.quadraticCurveTo(100,241,114,247);g.closePath();g.fill()});
const PET={red:['#ff7684','#bd1230','#650818'],pink:['#ffe1e8','#f49ab4','#c05a7c'],white:['#ffffff','#f6efe9','#cdbfb6']};
const petal=name=>sprite('p'+name,100,100,g=>{const[a,b,c3]=PET[name],gr=g.createRadialGradient(50,92,4,45,40,75);gr.addColorStop(0,c3);gr.addColorStop(.45,b);gr.addColorStop(1,a);g.fillStyle=gr;
 g.beginPath();g.moveTo(50,96);g.bezierCurveTo(14,84,-2,40,18,18);g.bezierCurveTo(30,3,44,8,52,17);g.bezierCurveTo(66,2,92,8,95,32);g.bezierCurveTo(98,60,78,86,50,96);g.fill();
 g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=1.5;for(const k of[-22,-8,9,23]){g.beginPath();g.moveTo(50,92);g.quadraticCurveTo(50+k*.5,60,50+k*1.5,26);g.stroke()}});
const softDot=()=>sprite('soft',64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.45,'rgba(255,255,255,.85)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
const crystal=()=>sprite('crystal',100,100,g=>{g.translate(50,50);g.strokeStyle='#fff';g.lineCap='round';g.shadowColor='rgba(255,255,255,.9)';g.shadowBlur=5;for(let k=0;k<6;k++){g.save();g.rotate(k*Math.PI/3);g.lineWidth=3.5;g.beginPath();g.moveTo(0,0);g.lineTo(0,-43);g.stroke();g.lineWidth=2;for(const[y,l]of[[-14,9],[-25,13],[-35,8]]){g.beginPath();g.moveTo(-l,y-l*.8);g.lineTo(0,y);g.lineTo(l,y-l*.8);g.stroke()}g.restore()}});
const photo=src=>{const i=img(src);if(!i.width)return null;const k=Math.min(1,240/Math.max(i.width,i.height));return sprite('i'+src,Math.max(1,Math.round(i.width*k)),Math.max(1,Math.round(i.height*k)),g=>g.drawImage(i,0,0,g.canvas.width,g.canvas.height))};
const sources=o=>o.src?[o.src]:KINDS[o.fx]&&KINDS[o.fx][3]==='img'?KINDS[o.fx][4]:[];
/* توزيع متساو على الشاشة (متتالية R2)، والسرعة عدد دورات صحيح فتتكرر بلا قفزة */
function fxDraw(g,o,t){const K=KINDS[o.fx];if(!K)return;const[,count,mv,shape,variants]=K,N=Math.round(count*(o.amt||1)),slow=Math.min(1,o.speed||1),sp=Math.max(1,o.speed||1),u=t*slow/D,list=shape==='img'?sources(o):variants;
 for(let i=0;i<N;i++){const cc=rnd(i,3),d=rnd(i,4),a=(1.5+i*.7548776662+(rnd(i,8)-.5)*.14)%1,b=(1.5+i*.5698402909+(rnd(i,9)-.5)*.14)%1,p=(u*(sp+i%2)+b)%1;
  let px=o.clear?(a<.5?a*580:790+(a-.5)*580):a*1080,py,s,al=1,rot=0;
  if(mv==='tw'){py=b*1920;al=Math.max(0,Math.sin((u*(sp*2+i%3)+d)*Math.PI*2));s=(8+cc*22)*(.5+al*.5)}
  else{py=mv==='rise'?2130-p*2350:p*2350-220;px+=Math.sin(p*(5+d*5)+i)*(shape==='dot'||shape==='snow3d'?20:45);rot=p*6.28*(1+d)+i;
   s={dot:2+cc*6,heart:12+cc*22,flower:12+cc*12,ribbon:11+cc*8,cap:18+cc*14,balloon:22+cc*20,bubble:10+cc*26,balloon3d:52+cc*36,petal3d:22+cc*20,img:54+cc*38,snow3d:3+cc*7}[shape]||10+cc*14;
   if(['heart','cap','balloon','balloon3d'].includes(shape))rot=Math.sin(p*9+i)*.18;
   if(shape==='img')rot=Math.sin(p*7+i)*.5;
   if(o.fx==='gold')al=.45+.55*Math.abs(Math.sin(u*Math.PI*8*sp+i))}
  s*=o.scale||1;
  if(shape==='balloon3d'||shape==='petal3d'||shape==='img'||shape==='snow3d'){
   g.save();g.translate(px,py);g.globalAlpha=o.op;
   if(shape==='balloon3d'){const sp3=balloon(variants[i%variants.length]);g.rotate(rot);g.strokeStyle=variants[i%variants.length]==='black'?'rgba(235,205,120,.8)':'rgba(255,255,255,.75)';g.lineWidth=2;g.beginPath();g.moveTo(0,s*1.22);for(let k=1;k<=18;k++){const q=k/18;g.lineTo(Math.sin(q*10+p*12+i)*s*.14*q,s*1.22+q*s*2.1)}g.stroke();g.drawImage(sp3,-s,-s*1.25,s*2,s*2.5)}
   else if(shape==='petal3d'){g.rotate(rot);g.scale(.25+.75*Math.abs(Math.cos(rot*1.3+i)),1);g.drawImage(petal(variants[0]),-s,-s,s*2,s*2)}
   else if(shape==='img'){const pic=list.length&&photo(list[i%list.length]);if(pic){const k=s*2/Math.max(pic.width,pic.height);g.rotate(rot);g.shadowColor='rgba(0,0,0,.28)';g.shadowBlur=10;g.shadowOffsetY=5;g.drawImage(pic,-pic.width*k/2,-pic.height*k/2,pic.width*k,pic.height*k)}}
   else if(i%11===0){g.rotate(rot*.4);g.drawImage(crystal(),-s*3,-s*3,s*6,s*6)}
   else{const near=i%9===0,r=near?s*3:s*1.3;g.globalAlpha=o.op*(near?.42:.9);g.drawImage(softDot(),-r,-r,r*2,r*2)}
   g.restore();continue}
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
const bounce=p=>{p=Math.max(0,Math.min(1,p));const n=7.5625,d=2.75;if(p<1/d)return n*p*p;if(p<2/d){p-=1.5/d;return n*p*p+.75}if(p<2.5/d){p-=2.25/d;return n*p*p+.9375}p-=2.625/d;return n*p*p+.984375};
const _one=one;one=function(g,o){
 if(o.t==='fx'){g.save();fxDraw(g,o,FT??1.3);g.restore();return}
 if(TM===null||!o.an)return _one(g,o);
 const a=o.an,v=o.as||1,t=(TM-(o.ad||0))*v,enter=['write','rise','zoom','right','left','drop','spin','flip','blur'].includes(a),out=enter?Math.min(1,(D-TM)/.35):1,[w,h]=box(o);
 /* عدد دورات صحيح في D حتى لا تقفز الحركة عند الإعادة */
 const wave=n=>TM/D*Math.max(1,Math.round(n*v))*Math.PI*2;
 let al=out,sx=1,sy=1,dx=0,dy=0,rot=0,blur=0;
 if(a==='rise'){const p=ease(t/.9);al*=p;dy=70*(1-p)}
 if(a==='zoom'){const p=ease(t/.8);al*=p;sx=sy=.65+.35*p}
 if(a==='right'||a==='left'){const p=ease(t/1);al*=p;dx=(a==='right'?1:-1)*600*(1-p)}
 if(a==='drop'){al*=Math.max(0,Math.min(1,t*4));dy=-(o.y+h)*(1-bounce(t/1.4))}
 if(a==='spin'){const p=ease(t/1.2);al*=p;rot=-Math.PI*2*(1-p);sx=sy=.3+.7*p}
 if(a==='flip'){const p=ease(t/1);al*=Math.min(1,p*2);sx=Math.cos((1-p)*Math.PI*1.5)||.01}
 if(a==='blur'){const p=ease(t/1.4);al*=p;blur=22*(1-p)}
 if(a==='beat')sx=sy=1+.07*Math.max(0,Math.sin(wave(8)))**3;
 if(a==='float')dy=16*Math.sin(wave(4));
 if(a==='swing')rot=.07*Math.sin(wave(4));
 if(a==='jump')dy=-45*Math.abs(Math.sin(wave(4)));
 if(a==='blink')al*=.35+.65*Math.abs(Math.cos(wave(4)/2));
 const q={...o,op:o.op*Math.max(0,al)};
 g.save();g.translate(o.x+dx,o.y+dy);g.rotate(rot);g.scale(sx,sy);g.translate(-o.x,-o.y);if(blur>.5)g.filter='blur('+blur+'px)';
 if(a==='write'){const p=Math.max(0,Math.min(1,t/1.5)),W=w+160,rtl=!(o.t==='text'&&!/[؀-ۿ]/.test(o.text));
  g.translate(o.x,o.y);g.rotate(o.r*Math.PI/180);g.beginPath();g.rect(rtl?W/2-W*p:-W/2,-h*1.5-60,W*p,h*3+120);g.clip();g.rotate(-o.r*Math.PI/180);g.translate(-o.x,-o.y)}
 if(a==='shine'){lg.clearRect(0,0,1080,1920);_one(lg,q);lg.save();lg.globalCompositeOperation='source-atop';
  const p=((TM*Math.max(1,Math.round(4*v))/D)%1)*1.4,cx=o.x-w/2-200+(w+400)*p,gr=lg.createLinearGradient(cx-90,o.y-40,cx+90,o.y+40);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,.95)');gr.addColorStop(1,'rgba(255,255,255,0)');
  lg.fillStyle=gr;lg.fillRect(0,0,1080,1920);lg.restore();g.drawImage(layer,0,0)}
 else if(a==='glow'){lg.clearRect(0,0,1080,1920);_one(lg,{...q,sh:0});g.save();g.shadowColor='rgba(255,224,150,.95)';g.shadowBlur=(6+34*(.5-.5*Math.cos(wave(4))))*(g.getTransform().a||1);g.drawImage(layer,0,0);g.drawImage(layer,0,0);g.restore()}
 else _one(g,q);
 g.restore()};
const _draw=draw;draw=function(clean,t){FT=t??null;TM=t==null?null:t%D;_draw(clean);TM=FT=null};
const moving=()=>items.some(o=>o.t==='fx'||o.an);
let pv=null,last=0,thumbs=0;const play=(tour)=>{pv={o:sel,t0:performance.now(),tour}};
c.addEventListener('pointerdown',()=>{pv=null});
(function loop(now){requestAnimationFrame(loop);if(busy)return;
 if(now-thumbs>140){thumbs=now;for(const b of document.querySelectorAll('.des button'))if(b.list&&b.firstChild&&b.list.some(o=>o.t==='fx'||o.an)){const g=b.firstChild.getContext('2d');g.clearRect(0,0,1080,1920);FT=now/1000;TM=FT%D;b.list.forEach(o=>one(g,o));TM=FT=null}}
 if(now-last<40||drag||pts.size)return;if(pv&&pv.o!==sel)pv=null;if(sel&&!pv)return;if(!pv&&!moving())return;last=now;
 const s=pv?Math.max(0,(now-pv.t0)/1000):now/1000;
 if(!pv||!pv.tour)return draw(false,s);
 const keys=Object.keys(ANN).filter(k=>k),n=Math.floor(s/3),lab=$('tourName');
 if(n>=keys.length){pv=null;if(lab)lab.textContent='';return draw()}
 const o=sel,old=o.an;o.an=keys[n];if(lab)lab.textContent=(n+1)+' / '+keys.length+' : '+ANN[keys[n]];draw(false,s%3);if(old)o.an=old;else delete o.an})(0);
/* لوحة التحكم */
let lastView=null;const _panel=panel;panel=function(){const keep=$('panel').scrollTop;_panel();const P=$('panel');
 if(sel){const o=sel,r=el('div',{className:'row'});r.style.flexWrap='wrap';for(const[k,v]of Object.entries(ANN)){const b=el('button',{className:(o.an||'')===k?'p':''},v);b.onclick=()=>{if(k)o.an=k;else delete o.an;done();panel();play()};r.append(b)}
  const all=el('button',{},'▶ شاهدي كل الحركات'),name=el('p',{id:'tourName'}),r2=el('div',{className:'row'});all.onclick=()=>play(true);r2.append(all);r2.style.flexWrap='wrap';name.style.cssText='margin:2px 0;font-weight:bold';
  const extra=[];
  if(o.an){const i=el('input',{type:'range',min:.15,max:3,step:.05,value:o.as||1,ariaLabel:'سرعة الحركة'});i.style.cssText='flex:1;min-width:120px';i.oninput=()=>{o.as=+i.value;if(!pv)play()};i.onchange=()=>{done();play()};const l=el('label',{},el('span',{},'سرعة الحركة'),i);l.style.cssText='display:flex;gap:8px;align-items:center;margin:4px 0';extra.push(l)}
  if(o.t==='img'&&!o.src.startsWith('v:')){const mk=(label,fx)=>{const b=el('button',{},label);b.onclick=()=>{items.splice(items.indexOf(o),1);items.push({...FX(fx),src:o.src});sel=null;tab='add';done();panel();fit()};return b};extra.push(el('div',{className:'row'},mk('🪂 اجعلي هذه الصورة تتساقط','mine'),mk('🎈 اجعليها تصعد','mineUp')))}
  P.prepend(el('h3',{},'حركة هذا العنصر'),r,...extra,r2,name)}
 else if(tab==='add'){const chips=keys=>{const r=el('div',{className:'row'});for(const k of keys){const on=items.some(o=>o.fx===k),b=el('button',{className:on?'p':''},KINDS[k][0]);b.onclick=()=>{if(on)items=items.filter(o=>o.fx!==k);else items.push(FX(k));done();load();panel()};r.append(b)}return r};
  const box2=el('div');for(const o of items.filter(o=>o.t==='fx'&&KINDS[o.fx])){
   const bar=(label,key,min,max,step)=>{const i=el('input',{type:'range',min,max,step,value:o[key]||1,ariaLabel:label});i.style.cssText='flex:1;min-width:120px';i.oninput=()=>{o[key]=+i.value;draw()};i.onchange=()=>done();const l=el('label',{},el('span',{},label),i);l.style.cssText='display:flex;gap:8px;align-items:center;margin:4px 0';return l};
   const cl=el('button',{className:o.clear?'p':''},'وسط فارغ للوجه');cl.onclick=()=>{o.clear=!o.clear;done();panel()};
   const del=el('button',{},'حذف المؤثر');del.onclick=()=>{items.splice(items.indexOf(o),1);done();panel()};
   const speedBar=o=>{const at=SPEEDS.findIndex(v=>v>=(o.speed||1)),i=el('input',{type:'range',min:0,max:SPEEDS.length-1,step:1,value:at,ariaLabel:'السرعة'});i.style.cssText='flex:1;min-width:120px';i.oninput=()=>{o.speed=SPEEDS[+i.value]};i.onchange=()=>done();const l=el('label',{},el('span',{},'السرعة'),i);l.style.cssText='display:flex;gap:8px;align-items:center;margin:4px 0';return l};
   const card=el('div',{},el('b',{},KINDS[o.fx][0]),speedBar(o),bar('الكمية','amt',.3,2.5,.1),bar('الحجم','scale',.5,3,.1),el('div',{className:'row'},cl,del));
   if(!REAL[o.fx]){const cols=el('div',{className:'row'});for(const col of FXCOL){const b=el('button',{ariaLabel:'لون'});b.style.cssText='width:30px;height:30px;min-width:30px;padding:0;border-radius:50%;border:'+(o.color===col?'3px solid #c25b74':'1px solid #ccc')+';background:'+(col==='multi'?'conic-gradient('+PAL.join()+')':FOIL[col]?'linear-gradient(135deg,'+FOIL[col][0]+','+FOIL[col][2]+')':col);b.onclick=()=>{o.color=col;done();panel()};cols.append(b)}card.append(cols)}
   card.style.cssText='border:1px solid #eadde0;border-radius:12px;padding:8px;margin:6px 0';box2.append(card)}
  const all=[el('h3',{},'✨ مؤثرات تشبه الحقيقة'),chips(Object.keys(REAL).filter(k=>!k.startsWith('mine'))),el('h3',{},'مؤثرات مرسومة'),chips(Object.keys(KINDS).filter(k=>!REAL[k])),box2];P.firstElementChild?P.firstElementChild.after(...all):P.append(...all)}
 /* لا تقفز القائمة عند الضغط داخلها */
 const view=sel||tab+folder;if(view===lastView)P.scrollTop=keep;lastView=view};
/* تصدير */
function zip(files){const tab=new Uint32Array(256).map((_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c}),crc=b=>{let c=-1;for(const v of b)c=tab[(c^v)&255]^(c>>>8);return(c^-1)>>>0},
 head=(n,list)=>{const a=new Uint8Array(n),v=new DataView(a.buffer);let p=0;for(const[s,x]of list){s===4?v.setUint32(p,x,true):v.setUint16(p,x,true);p+=s}return a},parts=[],dir=[];let off=0;
 for(const[name,data]of files){const nm=new TextEncoder().encode(name),c=crc(data),h=head(30,[[4,0x04034b50],[2,20],[2,0],[2,0],[2,0],[2,33],[4,c],[4,data.length],[4,data.length],[2,nm.length],[2,0]]);
  dir.push(head(46,[[4,0x02014b50],[2,20],[2,20],[2,0],[2,0],[2,0],[2,33],[4,c],[4,data.length],[4,data.length],[2,nm.length],[2,0],[2,0],[2,0],[2,0],[4,0],[4,off]]),nm);parts.push(h,nm,data);off+=30+nm.length+data.length}
 const size=dir.reduce((n,a)=>n+a.length,0);return new Blob([...parts,...dir,head(22,[[4,0x06054b50],[2,0],[2,0],[2,files.length],[2,files.length],[4,size],[4,off],[2,0]])],{type:'application/zip'})}
async function give(blob,name){const d=await dl;if(d)return d.save({filename:name,data:blob});const f=new File([blob],name,{type:blob.type});
 if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]}))return navigator.share({files:[f]});
 el('a',{href:URL.createObjectURL(blob),download:name}).click()}
async function frames(say){const t=el('canvas',{width:540,height:960}),g=t.getContext('2d'),out=[],L=loopLen(),N=Math.round(L*12);busy=true;
 try{for(let i=0;i<N;i++){draw(true,i/12);g.clearRect(0,0,540,960);g.drawImage(c,0,0,540,960);const b=await new Promise(r=>t.toBlob(r,'image/png'));out.push(['frame_'+String(i).padStart(3,'0')+'.png',new Uint8Array(await b.arrayBuffer())]);say(Math.round((i+1)/N*100)+'%')}}
 finally{busy=false;draw()}return zip(out)}
async function video(){const v=el('canvas',{width:720,height:1280}),g=v.getContext('2d'),type=['video/mp4','video/webm;codecs=vp9','video/webm'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m));if(!type)throw 0;
 const paintFrame=t=>{draw(true,t);if(bg){const k=Math.max(720/bg.width,1280/bg.height);g.drawImage(bg,(720-bg.width*k)/2,(1280-bg.height*k)/2,bg.width*k,bg.height*k)}else{const gr=g.createLinearGradient(0,0,0,1280);gr.addColorStop(0,'#78625c');gr.addColorStop(1,'#41302c');g.fillStyle=gr;g.fillRect(0,0,720,1280)}g.drawImage(c,0,0,720,1280)};
 busy=true;const L=loopLen();try{paintFrame(0);const rec=new MediaRecorder(v.captureStream(30),{mimeType:type,videoBitsPerSecond:6e6}),bits=[];rec.ondataavailable=e=>bits.push(e.data);const end=new Promise(r=>rec.onstop=r);rec.start();
  const t0=performance.now();await new Promise(ok=>(function f(now){const s=Math.max(0,(now-t0)/1000);paintFrame(s);s<L?requestAnimationFrame(f):ok()})(t0));rec.stop();await end;
  return new Blob(bits,{type:type.split(';')[0]})}finally{busy=false;draw()}}
const still=$('save').onclick;$('save').onclick=()=>{if(!moving())return still();keepExport();$('sheet').style.display='';alertBox('تصميم متحرك: اختاري ماذا تحفظين');
 const say=m=>$('msg').textContent=m,run=async f=>{try{await f();say('تم ✓')}catch(e){say('لم ينجح التصدير على هذا المتصفح')}};
 const mk=(label,f)=>{const b=el('button',{className:'p'},label);b.onclick=()=>run(f);return el('p',{},b)};
 $('prev').append(mk('🎬 فيديو (للمعاينة والإرسال)',async()=>{say('جار التسجيل… '+loopLen()+' ثانية');const b=await video();await give(b,b.type.includes('mp4')?'filter.mp4':'filter.webm')}),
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
 Object.assign(TPL,{
 'متحرك: تخرج حقيقي':()=>[FX('g_black'),FX('bl_mix'),T('مَبْرُوكُ التَّخَرُّج',240,120,'Amiri',{color:G,an:'drop'}),V('flourish',540,380,600,G,{an:'write',ad:1}),T('{s2}',1660,140,'Italianno',{color:'#ffffff',an:'write',ad:1.4}),T('CLASS OF 2027',1790,36,'Cinzel',{color:G,ls:8,an:'glow'})],
 'متحرك: ورد حقيقي':()=>[FX('f_white'),FX('rp_pink'),T('أَلْفُ مَبْرُوك',230,140,'Amiri',{color:'#ffffff',an:'blur'}),V('flourish',540,370,620,CH,{an:'zoom',ad:1}),T('{s1} & {s2}',1670,115,'Italianno',{color:'#ffffff',an:'right',ad:1.2})],
 'متحرك: ثلج':()=>[FX('r_snow'),A('s03',250,640,'#ffffff',{an:'glow'}),T('{s1} & {s2}',1670,115,'Italianno',{color:'#ffffff',an:'rise',ad:1})]});
 FOLDERS.splice(1,0,'متحركة');BUILT['متحركة']=Object.keys(TPL).filter(k=>k.startsWith('متحرك: '))}
