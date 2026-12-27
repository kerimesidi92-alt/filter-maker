/* لمستان سريعتان على مكان في التصميم: تكبير العرض ×2.5 حول ذلك المكان. ولمستان مرة أخرى: رجوع إلى الحجم العادي */
(function(){let last=null,down=null;const VZ=window.VZ;if(!VZ)return;
 const set=(z,x,y)=>{VZ.z=z;VZ.x=x;VZ.y=y;c.style.transform=z>1.001?'translate('+x+'px,'+y+'px) scale('+z+')':'';draw()};
 c.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,t:e.timeStamp,id:e.pointerId,multi:false}});
 c.addEventListener('pointermove',e=>{if(down&&e.pointerId!==down.id)down.multi=true});
 c.addEventListener('pointerup',e=>{if(!down||down.multi||e.pointerId!==down.id)return;const d=down;down=null;
  const now=e.timeStamp;if(now-d.t>300||Math.hypot(e.clientX-d.x,e.clientY-d.y)>12){last=null;return}
  if(last&&now-last.t<380&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<45){last=null;
   if(VZ.z>1.05){set(1,0,0);return}
   const r=c.getBoundingClientRect(),ox=r.left+r.width/2-VZ.x,oy=r.top+r.height/2-VZ.y,z=2.5;
   set(z,(e.clientX-ox)*(1-z),(e.clientY-oy)*(1-z));return}
  last={t:now,x:e.clientX,y:e.clientY}});
})();
