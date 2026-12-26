/* المكتبة: بحث وأقسام مرتبة بدل القائمة الطويلة، ونصوص المناسبات عربية وإنجليزية على حدة */
(()=>{
 const i=ASSETS.findIndex(a=>a[0]==='نصوص المناسبات');
 if(i>=0){const all=ASSETS[i][1],en=n=>n<=11||n>=58,num=s=>+(s[0].match(/p(\d+)\./)||[])[1];
  ASSETS.splice(i,1,['نصوص المناسبات بالعربية',all.filter(s=>!en(num(s)))],['نصوص المناسبات بالإنجليزية',all.filter(s=>en(num(s)))])}
})();
const LIBG=[['الجديد وصوري',/^(صوري|جديد)$/],['خطوط وفواصل',/فواصل|فاصلة|أشرطة الزهور/],['إطارات وزوايا',/إطارات|زوايا|نوافذ/],['كتابة: نصوص وآيات',/نصوص|خط عربي|آيات|عبارات|حرف &/],['خواتم وقلوب',/خواتم|ما لا نهاية/],['زهور وأغصان',/زهور|أزهار|أغصان|ورود|باقات|أكاليل وأقواس/],['أطفال وتخرج',/أطفال|تخرج|قبعات|مراحل/],['زخارف',/زخارف|أكاليل|إكاليل|رسومات|لوحات|الأشرطة/],['مناسبات وأشياء',/./]];
let libQ='';
function libUI(P){
 const q=el('input',{type:'search',placeholder:'ابحثي عن قسم: خواتم، زهور، فواصل…',value:libQ});q.style.cssText='width:100%;box-sizing:border-box;padding:9px 12px;border:1px solid #ead9de;border-radius:20px;font-size:15px;margin:4px 0 8px';
 const box=el('div'),g=el('div',{className:'thumbs'}),title=el('h3',{});title.style.margin='10px 0 0';
 const groups=LIBG.map(([n])=>[n,[]]);ASSETS.forEach((c,k)=>{const j=LIBG.findIndex(([,r])=>r.test(c[0]));groups[j][1].push(k)});
 const show=()=>{title.textContent=ASSETS[cat][0]+' ('+ASSETS[cat][1].length+')';g.textContent='';for(const[full,th]of ASSETS[cat][1]){const b=btn('',async()=>{await loadImg(full);img(full);add(I(full,540,900,520))});b.append(el('img',{src:th,loading:'lazy',alt:''}));g.append(b)}};
 const chips=()=>{box.textContent='';const s=libQ.trim();for(const[n,ks]of groups){const list=ks.filter(k=>!s||ASSETS[k][0].includes(s)||n.includes(s));if(!list.length)continue;const h=el('div',{},n);h.style.cssText='font-size:13px;color:#8a6b74;margin:8px 0 4px';const r=el('div');r.style.cssText='display:flex;flex-wrap:wrap;gap:5px';
  for(const k of list){const b=btn(ASSETS[k][0]+' ('+ASSETS[k][1].length+')',()=>{cat=k;chips();show();title.scrollIntoView({block:'nearest'})},k===cat?'p':'');b.style.cssText+=';font-size:13px;padding:5px 10px';r.append(b)}box.append(h,r);if(list.includes(cat))box.append(title,g)}
  if(!box.childNodes.length)box.append(el('p',{},'لا يوجد قسم بهذا الاسم'))};
 q.oninput=()=>{libQ=q.value;chips()};
 if(cat>=ASSETS.length)cat=0;P.append(q,box);chips();show()}
