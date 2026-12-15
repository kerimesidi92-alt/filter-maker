/* الحرف المقطوع: فتحة شفافة في وسط الكتابة بين خطين رفيعين. o.cut = نصف ارتفاع الفتحة نسبةً إلى حجم الخط */
const CUT=.15;
/* مركز الحبر الفعلي للحرف، فيبقى ما فوق الفتحة مساوياً لما تحتها في أي خط */
const inkMid=o=>{x.save();x.font=o.size+'px "'+o.font+'"';x.textBaseline='middle';const m=x.measureText(/^[A-ZÀ-Ö]{1,2}$/.test(o.text)?'H':o.text);x.restore();return(m.actualBoundingBoxDescent-m.actualBoundingBoxAscent)/2};
const _one3=one;one=function(g,o){if(!o.cut||o.t!=='text'||o.nh)return _one3(g,o);
 const h=o.cut*o.size,cy=inkMid(o)+(o.cdy||0)*o.size,w=box(o)[0]*.95,a=o.r*Math.PI/180,turn=()=>{g.translate(o.x,o.y);g.rotate(a)};
 g.save();const m=g.getTransform();turn();g.beginPath();g.rect(-4000,-4000,8000,4000+cy-h);g.rect(-4000,cy+h,8000,4000);g.setTransform(m);g.clip();_one3(g,o);g.restore();
 g.save();turn();g.globalAlpha=o.op??1;g.fillStyle=paint(g,o.color,w);if(o.sh){g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=12;g.shadowOffsetY=2}
 const th=Math.max(2,o.size*.006);if(!o.nl){g.fillRect(-w/2,cy-h-th,w,th);g.fillRect(-w/2,cy+h,w,th)}g.restore()};
/* الشريط الشفاف: يمسح كل ما تحته في الترتيب (حروف، صور، كتابة)، وما تضيفينه بعده يظهر فوقه */
VEC.cutBand=[1,.25];
const BAND='v:cutBand',BIG=/^[A-Za-zÀ-ÖØ-öø-ÿ&]{1,2}$/,home=new WeakMap();
const _thumb=thumb;thumb=async function(list){for(const o of list)home.set(o,list);return _thumb(list)};
const bandsFor=o=>{const list=home.get(o)||items,i=list.indexOf(o);return i<0?[]:list.slice(i+1).filter(b=>b.src===BAND)};
const _one4=one;one=function(g,o){
 if(o.src===BAND){const[w,h]=box(o),th=2.5;g.save();g.translate(o.x,o.y);g.rotate(o.r*Math.PI/180);g.globalAlpha=o.op;g.fillStyle=paint(g,o.color||'#ffffff',w);if(o.sh){g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=12;g.shadowOffsetY=2}
  g.fillRect(-w/2,-h/2,w,th);g.fillRect(-w/2,h/2-th,w,th);g.restore();return}
 const list=bandsFor(o);if(!list.length)return _one4(g,o);
 g.save();for(const b of list){const[w,h]=box(b),m=g.getTransform();g.translate(b.x,b.y);g.rotate(b.r*Math.PI/180);g.beginPath();g.rect(-4000,-4000,8000,8000);g.rect(-w/2,-h/2,w,h);g.setTransform(m);g.clip('evenodd')}
 _one4(g,o);g.restore()};
const bigs=()=>items.filter(o=>o.t==='text'&&BIG.test(o.text.trim())&&o.size>=150);
function addBand(){const L=bigs();let cx=540,cy=400,w=640;
 if(L.length){const a=Math.min(...L.map(o=>o.x-box(o)[0]/2)),b=Math.max(...L.map(o=>o.x+box(o)[0]/2));cx=Math.round((a+b)/2);w=Math.min(1040,Math.round(b-a));cy=Math.round(L.reduce((s,o)=>s+o.y+inkMid(o),0)/L.length)}
 const h=L.length?L[0].size*.3:140;add(I(BAND,cx,cy,w,{color:'#ffffff',sh:1,sy:+(h/(w*.25)).toFixed(3)}))}
let abc=false;
function letterGrid(){const g=el('div',{className:'row'});g.dir='ltr';g.style.cssText='flex-wrap:wrap;justify-content:center';
 for(const ch of'ABCDEFGHIJKLMNOPQRSTUVWXYZÉ&'){const b=btn(ch,()=>{const n=bigs().length;add(T(ch,400,360,'Cormorant Garamond',{x:[390,700,540][Math.min(n,2)],sh:1}))});b.style.cssText="width:46px;min-width:46px;padding:6px 0;font:24px 'Cormorant Garamond'";g.append(b)}
 return g}
const initials=()=>{const pair=[['{I1}',385],['{I2}',700]].filter((_,i)=>!i||!here().one);
 const list=fresh(pair.map(([t,x])=>T(t,400,430,'Cormorant Garamond',{x:pair.length>1?x:540,sh:1,cut:CUT,...(own(items)?{nm:own(items)}:{})})),false);
 for(const o of list.slice(0,-1))items.push(o);add(list[list.length-1])};
const _panelS=panel;panel=function(){_panelS();const P=$('panel');
 if(sel&&sel.src===BAND){const o=sel;P.prepend(el('p',{},'يمسح ما تحته. للكتابة داخله: أضيفي الكتابة بعده.'),row(btn('امسحي كل ما تحته',()=>{arrange(true);panel()},'p')))}
 else if(sel&&items.some((b,i)=>b.src===BAND&&i>items.indexOf(sel))){P.prepend(row(btn('⬆️ أظهريه فوق الشريط',()=>{arrange(true);panel()},'p')))}
 if(!sel){const m=[...P.querySelectorAll('button')].find(b=>b.textContent==='📅 تقويم');
  if(m){const bar=row(btn('✂️ حرفا العروسين',initials),btn('🔠 كل الحروف',()=>{abc=!abc;panel()},abc?'on':''),btn('▭ شريط شفاف',addBand));bar.classList.add('menu');m.parentElement.after(bar);if(abc)bar.after(letterGrid())}return}
 if(sel.t!=='text')return;const o=sel,set=v=>{snap();o.cut=v;done();panel();draw()};
 P.prepend(row(btn(o.cut?'✂️ أغلقي الفتحة':'✂️ افتحي الحرف',()=>set(o.cut?0:CUT),o.cut?'':'p'),...(o.cut?[btn('الفتحة أوسع',()=>set(Math.min(.3,+(o.cut+.02).toFixed(2)))),btn('أضيق',()=>set(Math.max(.04,+(o.cut-.02).toFixed(2))))]:[])))};

/* تصميم «حرفان وورد»: الحرفان والأسماء تتبع ما يُكتب في «الأسماء» */
(()=>{const C='Cinzel',S=(t,y,size,font,k={})=>T(t,y,size,font,{sh:1,...k}),head=(y,s)=>S('THE WEDDING OF THE YEAR',y,s,C,{ls:3});
const n='جديد: حرفان وورد';
TPL[n]=()=>[S('{I1}{I2}',255,290,'Bodoni Moda',{cut:.16,slot:[540,1630,148]}),
 I('lib/spark/rose-line.webp',292,308,168,{flip:true,r:12,sh:1}),I('lib/spark/rose-line.webp',790,196,158,{r:-8,sh:1}),S('مبروك للعرسان',222,56,'Amiri'),
 head(445,29),S('{s1}  |  {s2}',494,32,C,{ls:4}),S('03 . 01 . 2027',540,26,C,{ls:5}),
 S('{K1}',1600,58,'Amiri',{x:775}),S('{K2}',1600,58,'Amiri',{x:305}),S('{F1}',1672,22,C,{x:775,ls:2}),S('{F2}',1672,22,C,{x:305,ls:2}),
 ...monoPair('{M1}','{M2}',540,1630,.62).map(o=>({...o,mono:[540,1630,148,1]})),
 head(1742,27),I('lib/spark/blossom-line.webp',540,1848,200,{sh:1})];
BUILT['تصاميم جديدة'].push(n)})();
/* حدود فقط: o.ol = سماكة الخط بالبكسل، فيظهر النص خطًا فارغًا من الداخل ويتغير مع الاسم */
const _one5=one;one=function(g,o){if(!o.ol||o.t!=='text'||o.nh)return _one5(g,o);
 const w=box(o)[0];g.save();g.translate(o.x,o.y);g.rotate(o.r*Math.PI/180);g.globalAlpha=o.op??1;
 g.font=o.size+'px "'+o.font+'"';g.letterSpacing=(o.ls||0)+'px';g.textAlign='center';g.textBaseline='middle';g.direction=/[؀-ۿ]/.test(o.text)?'rtl':'ltr';
 g.strokeStyle=paint(g,o.color,w);g.lineWidth=o.ol;g.lineJoin='miter';
 const ls=o.text.split('\n');ls.forEach((l,i)=>g.strokeText(l,0,(i-(ls.length-1)/2)*o.size*o.sp));g.restore()};
