/* «شريط شفاف»: الشفافية تنزل إلى 0، وخيار «بلا حواف» يخفي الخطين ويبقى المسح كما هو */
(function(){const _oneB=one;one=function(g,o){if(o.src===BAND&&(o.nb||o.op<=0))return;return _oneB(g,o)};
 const _pB=panel;panel=function(){_pB();if(sel?.src!==BAND)return;const P=$('panel'),o=sel;
  for(const s of P.querySelectorAll('.sl'))if(s.querySelector('span')?.textContent==='الشفافية'){const i=s.querySelector('input');i.min=0}
  const b=btn(o.nb?'إظهار الحواف':'بلا حواف',()=>{snap();o.nb=!o.nb;done();panel()});
  const first=P.querySelector('.sl');(first?first.parentNode:P).insertBefore(row(b),first||null)}})();

/* «للأمام» و«للخلف»: ضغطة واحدة تنقل العنصر فوق (أو تحت) أقرب عنصر يلمسه، فيظهر التغيير فوراً */
(function(){const hit=(a,b)=>{const[aw,ah]=box(a),[bw,bh]=box(b),ra=Math.hypot(aw,ah)/2,rb=Math.hypot(bw,bh)/2;return Math.hypot(a.x-b.x,a.y-b.y)<ra+rb};
 const move=toFront=>{const o=sel,i=items.indexOf(o);if(i<0)return;const d=toFront?1:-1;let j=i+d;
  while(j>=0&&j<items.length&&!hit(o,items[j]))j+=d;
  if(j<0)j=0;if(j>=items.length)j=items.length-1;if(j===i)return;
  items.splice(i,1);items.splice(j,0,o);done()};
 const _pS=panel;panel=function(){_pS();if(!sel)return;for(const b of $('panel').querySelectorAll('button')){const t=b.textContent.trim();
  if(t==='للأمام'||t==='للخلف'){const f=t==='للأمام';b.onclick=e=>{e.preventDefault();e.stopPropagation();move(f)}}}}})();
