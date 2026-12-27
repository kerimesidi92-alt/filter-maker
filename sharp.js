/* التصميم يظهر على الشاشة مصغّراً بجودة عالية، حتى لا تختفي الخطوط الرفيعة في الحروف الصغيرة
   (مثل الخط الأوسط في E) وحتى لا يتقطّع الخط العربي. الحفظ والتصدير كما هما من اللوحة الأصلية */
(function(){const S=$('stage'),cv=el('canvas',{id:'cview','aria-hidden':'true'});
 cv.style.cssText='position:absolute;pointer-events:none;border-radius:10px;z-index:1';S.append(cv);
 document.head.append(el('style',{textContent:'#stage{overflow:hidden}#c,#cview{transform-origin:50% 50%}'}));
 const t1=document.createElement('canvas'),t2=document.createElement('canvas');
 function paint(){const W=c.offsetWidth,H=c.offsetHeight;if(!W||!H||c.style.display==='none'){cv.style.display='none';return}cv.style.display='';
  cv.style.left=c.offsetLeft+'px';cv.style.top=c.offsetTop+'px';cv.style.width=W+'px';cv.style.height=H+'px';cv.style.transform=c.style.transform||'';
  const z=VZ.z||1,dpr=devicePixelRatio||1,bw=Math.min(1080,Math.round(W*z*dpr)),bh=Math.round(bw*1920/1080);
  if(cv.width!==bw||cv.height!==bh){cv.width=bw;cv.height=bh}
  let src=c,w=1080,h=1920;const tmp=[t1,t2];let k=0;
  while(w/2>=bw){const t=tmp[k++%2];const nw=Math.round(w/2),nh=Math.round(h/2);if(t.width!==nw||t.height!==nh){t.width=nw;t.height=nh}const g=t.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.clearRect(0,0,nw,nh);g.drawImage(src,0,0,w,h,0,0,nw,nh);src=t;w=nw;h=nh}
  const g=cv.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.clearRect(0,0,bw,bh);g.drawImage(src,0,0,w,h,0,0,bw,bh)}
 const _dV=draw;draw=function(clean,t){_dV(clean,t);if(!clean)paint()};
 new ResizeObserver(()=>paint()).observe(c);addEventListener('resize',()=>setTimeout(paint,50));
 /* إصبعان على مكان فارغ (ولا عنصر محدد): تكبير وتحريك عرض التصميم. وإصبعان مع عنصر محدد: تكبير العنصر كما هو */
 const VZ=window.VZ={z:1,x:0,y:0};const P=new Map();let g0=null;
 const apply=()=>{c.style.transform=VZ.z>1.001?'translate('+VZ.x+'px,'+VZ.y+'px) scale('+VZ.z+')':'';paint()};
 const mid=()=>{const[a,b]=[...P.values()];return{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(b.x-a.x,b.y-a.y)||1}};
 c.addEventListener('pointerdown',e=>{P.set(e.pointerId,{x:e.clientX,y:e.clientY});if(P.size===2&&!sel){const m=mid();g0={...m,z:VZ.z,tx:VZ.x,ty:VZ.y}}});
 c.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});if(!g0||P.size<2||sel)return;
  const m=mid();VZ.z=Math.max(1,Math.min(5,g0.z*m.d/g0.d));VZ.x=g0.tx+(m.x-g0.x);VZ.y=g0.ty+(m.y-g0.y);apply()});
 const up=e=>{P.delete(e.pointerId);if(P.size<2&&g0){g0=null;if(VZ.z<1.08){VZ.z=1;VZ.x=0;VZ.y=0;apply()}}};
 c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 setTimeout(paint,300)})();
