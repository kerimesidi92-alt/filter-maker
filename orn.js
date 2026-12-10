/* زخارفي: صور ترفعها صاحبة التطبيق (تبقى في جهازها)، ولكل زخرفة حرفان فتظهر تلقائياً عند تطابقهما مع الأسماء */
let MINE=[];
const pairKey=t=>[...String(t).replace(/[\s&+و♥]/g,m=>m==='و'&&String(t).replace(/\s/g,'').length<=2?m:'')].map(c=>c.replace(/[أإآ]/,'ا')).slice(0,2).sort().join('');
const nameKey=()=>pairKey(letters().join(''));
function chosenOrn(){if(NM.useMono===false)return null;if(wantMono())return{src:NM.mono,ar:NM.monoAR};
 const same=MINE.filter(e=>e.key&&e.key===nameKey());return same.find(e=>e.src===NM.mono)||same[0]||null}
/* إزالة الخلفية (أي لون سادة) وقصّ الفراغ */
async function cleanOrn(url){const i=await loadImg(url),k=Math.min(1,1200/Math.max(i.width,i.height)),t=el('canvas',{width:Math.round(i.width*k),height:Math.round(i.height*k)}),g=t.getContext('2d');g.drawImage(i,0,0,t.width,t.height);
 const im=g.getImageData(0,0,t.width,t.height),d=im.data,W=t.width,H=t.height;
 if(d[3]>20){/* لون الخلفية يُقدَّر من الأركان الأربعة، فيشمل الخلفيات الملونة والمتدرجة */
  const n=Math.max(2,Math.round(Math.min(W,H)*.03)),corner=(x0,y0)=>[0,1,2].map(c=>{const v=[];for(let y=y0;y<y0+n;y++)for(let x=x0;x<x0+n;x++)v.push(d[(y*W+x)*4+c]);return v.sort((p,q)=>p-q)[v.length>>1]}),
   C=[corner(0,0),corner(W-n,0),corner(0,H-n),corner(W-n,H-n)];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=(y*W+x)*4,u=x/(W-1),v=y/(H-1),at=c=>(C[0][c]*(1-u)+C[1][c]*u)*(1-v)+(C[2][c]*(1-u)+C[3][c]*u)*v,dist=Math.hypot(d[p]-at(0),d[p+1]-at(1),d[p+2]-at(2));d[p+3]=Math.max(0,Math.min(255,(dist-45)*3.2))}g.putImageData(im,0,0)}
 let a=W,b=H,e=0,f=0,solid=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>60){solid++;if(x<a)a=x;if(x>e)e=x;if(y<b)b=y;if(y>f)f=y}
 if(e<=a||f<=b||solid>W*H*.7)return null;
 const out=el('canvas',{width:e-a+1,height:f-b+1});out.getContext('2d').drawImage(t,-a,-b);return{src:out.toDataURL('image/png'),ar:out.height/out.width}}
/* تحديث خانة الزخرفة في التصميم المفتوح */
/* التصميم المحفوظ المفتوح لا يتأثر بما يتغير في «زخارفي» */
async function ornChanged(){if(!editing?.id){items=fresh(items,true);await load();done()}panel()}
let ornLetters=null,ornSaid='';
async function keepMine(list){MINE=list;if(!await kset('myorn',list))alert('تعذر الحفظ الدائم في هذا المتصفح')}
const inMine=o=>MINE.some(m=>m.src===o.src||m.from===o.src);
/* تُحفظ كما ظهرت بعد إزالة الخلفية، مع قصّ الفراغ حولها فقط */
async function trimmed(src){const i=await loadImg(src),t=el('canvas',{width:i.width,height:i.height}),g=t.getContext('2d');g.drawImage(i,0,0);const d=g.getImageData(0,0,t.width,t.height).data;
 let a=t.width,b=t.height,e=0,f=0;for(let y=0;y<t.height;y++)for(let x=0;x<t.width;x++)if(d[(y*t.width+x)*4+3]>20){if(x<a)a=x;if(x>e)e=x;if(y<b)b=y;if(y>f)f=y}
 if(e<=a||f<=b||(a===0&&b===0&&e===t.width-1&&f===t.height-1))return{src,ar:i.height/i.width};
 const out=el('canvas',{width:e-a+1,height:f-b+1});out.getContext('2d').drawImage(t,-a,-b);return{src:out.toDataURL('image/png'),ar:out.height/out.width,from:src}}
async function toggleMine(){const o=sel;
 if(inMine(o))await keepMine(MINE.filter(m=>m.src!==o.src&&m.from!==o.src));
 else{const two=prompt('ما حرفا هذه الزخرفة؟ مثال: ع م',letters().join(' '));if(two===null)return;await keepMine([{id:Date.now(),key:pairKey(two),...await trimmed(o.src)},...MINE])}
 panel()}
const ornFile=el('input',{type:'file',accept:'image/*',hidden:true,id:'forn'});document.body.append(ornFile);
ornFile.onchange=async()=>{const f=ornFile.files[0];ornFile.value='';if(!f)return;const q=await cleanOrn(await read(f)).catch(()=>null);
 if(!q)return alert('لم أستطع فصل الزخرفة عن الخلفية. قصّي الصورة حتى يبقى حول الزخرفة لون واحد.');
 const key=pairKey(ornLetters??letters().join('')),list=[{id:Date.now(),key,...q},...MINE];
 if(!await kset('myorn',list))alert('تعذر الحفظ الدائم في هذا المتصفح');MINE=list;ornSaid='✓ حُفظت في «زخارفي» بالحرفين: '+[...key].join(' ');await ornChanged()};
const _panelO=panel;panel=function(){_panelO();if(sel||tab!=='letters')return;const P=$('panel');
 const two=el('input',{className:'f',value:ornLetters??letters().join(' '),placeholder:'حرفا الزخرفة، مثال: ع م',ariaLabel:'حرفا الزخرفة',dir:'auto'});two.oninput=()=>ornLetters=two.value;
 const g=el('div',{className:'thumbs'});for(const m of MINE){const b=btn('',async()=>{await loadImg(m.src);img(m.src);const s=items.find(o=>o.slot)?.slot;if(!s)return add(I(m.src,540,900,Math.min(420,420/m.ar),{color:'#ffffff'}));
   items=items.filter(o=>!o.mono&&!MINE.some(k=>k.src===o.src&&Math.abs(o.y-s[1])<2));add(I(m.src,s[0],s[1],Math.min(s[2]/m.ar,s[2]*1.3),{color:'#ffffff'}))});b.append(el('img',{src:m.src,alt:m.key}));
  const del=btn('حذف',e=>confirmTap(e.target,async()=>{MINE=MINE.filter(k=>k.id!==m.id);await kset('myorn',MINE);panel()}),'x'),cap=el('input',{className:'f',value:[...m.key].join(' '),placeholder:'الحرفان',ariaLabel:'حرفا هذه الزخرفة',dir:'auto'});cap.style.cssText='padding:4px;text-align:center;margin:0';
  cap.onchange=async()=>{await keepMine(MINE.map(k=>k.id===m.id?{...k,key:pairKey(cap.value)}:k));ornSaid='✓ حُفظ الحرفان';await ornChanged()};
  const cell=el('div',{},b,cap,del);cell.style.cssText='display:flex;flex-direction:column;gap:3px;text-align:center';g.append(cell)}
 const box_=el('div',{},H('✨ زخارفي'),el('p',{},'اكتبي الحرفين، ثم ارفعي صورة زخرفتهما. تظهر وحدها في القوالب عندما تبدأ الأسماء بهذين الحرفين.'),two,row(btn('+ ارفعي صورة الزخرفة',()=>ornFile.click(),'p')),el('p',{role:'status'},ornSaid),g);ornSaid='';
 box_.append(el('p',{},'لتنتقل معك إلى هاتف أو متصفح آخر: احفظي نسخة هنا، ثم استرجعيها هناك مرة واحدة.'),row(btn('نسخة احتياطية',backup),btn('استرجاع نسخة',()=>$('fback').click())));
 P.append(box_)};
kget('myorn').then(v=>{MINE=v||[]});
