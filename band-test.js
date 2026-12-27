/* «شريط شفاف»: الشفافية تنزل إلى 0، وخيار «بلا حواف» يخفي الخطين ويبقى المسح كما هو */
(function(){const _oneB=one;one=function(g,o){if(o.src===BAND&&(o.nb||o.op<=0))return;return _oneB(g,o)};
 const _pB=panel;panel=function(){_pB();if(sel?.src!==BAND)return;const P=$('panel'),o=sel;
  for(const s of P.querySelectorAll('.sl'))if(s.querySelector('span')?.textContent==='الشفافية'){const i=s.querySelector('input');i.min=0}
  const b=btn(o.nb?'إظهار الحواف':'بلا حواف',()=>{snap();o.nb=!o.nb;done();panel()});
  const first=P.querySelector('.sl');(first?first.parentNode:P).insertBefore(row(b),first||null)}})();
