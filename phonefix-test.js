/* الهاتف: شريط الأزرار العلوي ينزل لسطر ثانٍ بدل أن يختفي «حفظ» و«العناصر» خارج الشاشة */
document.head.append(el('style',{textContent:'@media(max-width:759px){header{flex-wrap:wrap;row-gap:6px}header button{flex:none}}'}));
/* الشفافية نفسها في كل الأجهزة: النص الشفاف يُرسم كاملاً في طبقة ثم يُوضع بالشفافية،
   لأن متصفح آيفون يتجاهل الشفافية أحياناً مع ظل النص.
   والنص الشفاف بلا ظل، لأن ظله كان يُعتم الحروف التي تحته (مثل D وE تحت «&») */
(function(){const L=document.createElement('canvas'),lg=L.getContext('2d');const _oneT=one;
 one=function(g,o){if(o.t!=='text'||!(o.op<1)||o.nh||!g.canvas)return _oneT(g,o);
  const W=g.canvas.width,H=g.canvas.height;if(L.width!==W||L.height!==H){L.width=W;L.height=H}
  lg.setTransform(1,0,0,1,0,0);lg.clearRect(0,0,W,H);lg.setTransform(g.getTransform());
  const op0=o.op,sh0=o.sh;o.op=1;o.sh=0;try{_oneT(lg,o)}finally{o.op=op0;o.sh=sh0}
  g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=Math.max(0,o.op)*(g.globalAlpha||1);g.drawImage(L,0,0);g.restore()}})();
