/* الحرف المقطوع: فتحة شفافة في وسط الكتابة بين خطين رفيعين. o.cut = نصف ارتفاع الفتحة نسبةً إلى حجم الخط */
const CUT=.15;
/* مركز الحبر الفعلي للحرف، فيبقى ما فوق الفتحة مساوياً لما تحتها في أي خط */
const inkMid=o=>{x.save();x.font=o.size+'px "'+o.font+'"';x.textBaseline='middle';const m=x.measureText(o.text);x.restore();return(m.actualBoundingBoxDescent-m.actualBoundingBoxAscent)/2};
const _one3=one;one=function(g,o){if(!o.cut||o.t!=='text'||o.nh)return _one3(g,o);
 const h=o.cut*o.size,cy=inkMid(o),w=box(o)[0]*.95,a=o.r*Math.PI/180,turn=()=>{g.translate(o.x,o.y);g.rotate(a)};
 g.save();const m=g.getTransform();turn();g.beginPath();g.rect(-4000,-4000,8000,4000+cy-h);g.rect(-4000,cy+h,8000,4000);g.setTransform(m);g.clip();_one3(g,o);g.restore();
 g.save();turn();g.globalAlpha=o.op??1;g.fillStyle=paint(g,o.color,w);if(o.sh){g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=12;g.shadowOffsetY=2}
 const th=Math.max(2,o.size*.006);g.fillRect(-w/2,cy-h-th,w,th);g.fillRect(-w/2,cy+h,w,th);g.restore()};
const initials=()=>{const pair=[['{I1}',385],['{I2}',700]].filter((_,i)=>!i||!here().one);
 const list=fresh(pair.map(([t,x])=>T(t,400,430,'Cormorant Garamond',{x:pair.length>1?x:540,sh:1,cut:CUT,...(own(items)?{nm:own(items)}:{})})),false);
 for(const o of list.slice(0,-1))items.push(o);add(list[list.length-1])};
const _panelS=panel;panel=function(){_panelS();const P=$('panel');
 if(!sel){const m=[...P.querySelectorAll('button')].find(b=>b.textContent==='📅 تقويم');m?.after(btn('✂️ حرف مقطوع',initials));return}
 if(sel.t!=='text')return;const o=sel,set=v=>{snap();o.cut=v;done();panel();draw()};
 P.prepend(row(btn(o.cut?'✂️ أغلقي الفتحة':'✂️ افتحي الحرف',()=>set(o.cut?0:CUT),o.cut?'':'p'),...(o.cut?[btn('الفتحة أوسع',()=>set(Math.min(.3,+(o.cut+.02).toFixed(2)))),btn('أضيق',()=>set(Math.max(.04,+(o.cut-.02).toFixed(2))))]:[])))};
