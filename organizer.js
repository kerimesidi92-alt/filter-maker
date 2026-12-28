/* «المنظّم» في المكتبة: مجلدات حسب النوع تعرض نفس صور المكتبة و«زخارفي» (مراجع فقط: لا نسخ ولا نقل ولا حذف، والأقسام الأصلية كما هي) */
(function(){
let PICS=[],V=null,TOP=0;
kget('mypics').then(v=>PICS=v||[]);
if(typeof showPics==='function'){const _s=showPics;showPics=async function(){await _s.apply(this,arguments);PICS=await kget('mypics')||[]}}
const sec=(n,o)=>ASSETS.filter(a=>a[0]===n)[o];
function items(refs){const out=[];for(const r of refs){
  if(r[0]==='S'){const s=sec(r[1],r[2]);if(s)for(const[f,t]of s[1])out.push({full:f,th:t})}
  else if(r[0]==='m'){const m=MINE.find(k=>k.id===r[1]);if(m)out.push({full:m.src,th:m.src,ar:m.ar})}
  else if(r[0]==='p'){const p=PICS.find(k=>k.id===r[1]);if(p)out.push({full:p.src,th:p.src})}
  else{const s=sec(r[0],r[1]),x=s&&s[1][r[2]];if(x)out.push({full:x[0],th:x[1]})}}
 const seen=new Set;return out.filter(x=>!seen.has(x.full)&&seen.add(x.full))}
async function put(x){await loadImg(x.full);img(x.full);add(x.ar?I(x.full,540,900,Math.min(420,420/x.ar)):I(x.full,540,900,520))}
const css=el('style',{},'.orgt{display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:8px;margin-top:6px}.orgt button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:4px;border-radius:12px;background:#fff;border:1px solid #ead9de}.orgt .im{width:100%;height:72px;border-radius:9px;background:#b9a7a4;display:flex;align-items:center;justify-content:center;overflow:hidden}.orgt img{max-width:100%;max-height:100%}.orgt b{font-size:13px;line-height:1.3}.orgt small{color:#8a7a7d}.orgh{display:flex;align-items:center;gap:8px;margin-top:6px}.orgh b{font-size:15px}');
document.head.append(css);
function show(P,g){g.textContent='';P.querySelector('.orgh')?.remove();
 if(V==='home'){g.className='orgt';ORGDATA.forEach(([n,refs],i)=>{const L=items(refs);if(!L.length)return;const b=btn('',()=>{TOP=P.scrollTop;V=i;show(P,g);P.scrollTop=0});
   const im=el('div',{className:'im'},el('img',{src:L[0].th,loading:'lazy',alt:''}));b.append(im,el('b',{},n),el('small',{},L.length+''));g.append(b)});return}
 const[n,refs]=ORGDATA[V],L=items(refs);g.className='thumbs';
 const h=el('div',{className:'orgh'},btn('رجوع إلى المنظّم',()=>{V='home';show(P,g);P.scrollTop=TOP}),el('b',{},n+' ('+L.length+')'));g.before(h);
 for(const x of L){const b=btn('',()=>put(x));b.append(el('img',{src:x.th,loading:'lazy',alt:''}));g.append(b)}}
const _pO=panel;panel=function(){_pO.apply(this,arguments);if(sel||tab!=='lib')return;const P=$('panel'),pick=P.querySelector('select'),g=P.querySelector('.thumbs');if(!pick||!g||pick.querySelector('[value=org]'))return;
 const op=el('option',{value:'org'},'المنظّم ('+ORGDATA.length+' مجلدًا)');pick.prepend(op);const orig=pick.onchange;
 pick.onchange=()=>{if(pick.value==='org'){V='home';show(P,g)}else{V=null;P.querySelector('.orgh')?.remove();g.className='thumbs';orig()}};
 if(V!==null){pick.value='org';const t=P.scrollTop;show(P,g);P.scrollTop=t}};
})();
