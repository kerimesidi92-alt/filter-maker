/* ثبات التمرير + رسم المصغّرات عند الحاجة فقط */
const _pFix=panel;
panel=function(){const P=$('panel'),k=P.scrollTop,p0=place(),folderView=tab==='tpl'&&!!folder;
 _pFix();
 if(!folderView&&p0===place()){P.scrollTop=k;requestAnimationFrame(()=>{if(p0===place())P.scrollTop=k})}};
/* المصغّرات: الظاهرة أولاً ثم الباقي في الخلفية، وتُحفظ في الجهاز فتظهر فوراً في المرة القادمة */
const thumbCache=new Map(),thumbPend=new Set();let thumbBusy=false,thumbMoved=true;
const thumbHash=s=>{let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return'th:'+(h2>>>0).toString(36)+(h1>>>0).toString(36)};
function thumbShow(h,url){if(h.querySelector('img'))return;const im=new Image();im.decoding='async';im.src=url;im.style.cssText='width:100%;height:100%;display:block;border-radius:10px';h.append(im)}
document.addEventListener('scroll',()=>{thumbMoved=true},{capture:true,passive:true});
async function thumbRun(){if(thumbBusy)return;thumbBusy=true;let order=[],n=0;
 try{while(thumbPend.size){
  if(thumbMoved||!order.length||++n%24===0){thumbMoved=false;const vh=innerHeight;order=[...thumbPend].filter(h=>h.isConnected).map(h=>{const r=h.getBoundingClientRect();return[r.bottom<0?-r.bottom:r.top>vh?r.top-vh:0,h]}).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
   for(const h of thumbPend)if(!h.isConnected)thumbPend.delete(h);if(!order.length)break}
  const h=order.shift();if(!h||!thumbPend.has(h))continue;thumbPend.delete(h);if(!h.isConnected)continue;
  const key=JSON.stringify(h.list);let url=thumbCache.get(key);
  if(!url){try{const c=await thumb(h.list);url=c.toDataURL('image/webp',.8);thumbCache.set(key,url);kset(thumbHash(key),url)}catch(e){continue}}
  if(h.isConnected)thumbShow(h,url);
  await new Promise(r=>setTimeout(r,0))}}
 finally{thumbBusy=false}}
function lazyThumb(hold,list){hold.list=list;const key=JSON.stringify(list),url=thumbCache.get(key);
 if(url){thumbShow(hold,url);return}
 kget(thumbHash(key)).then(u=>{if(typeof u==='string'&&u.startsWith('data:image')){thumbCache.set(key,u);thumbShow(hold,u)}else{thumbPend.add(hold);thumbMoved=true;thumbRun()}},()=>{thumbPend.add(hold);thumbRun()})}
/* زر الخلفية السوداء بجانب «تكبير»: يبدّل الخلفية الأصلية والسوداء؛ وصور المجلدات دائماً على خلفية سوداء */
window.DARKBG=false;try{window.DARKBG=localStorage.getItem('darkbg')==='1'}catch(e){}
document.head.append(el('style',{textContent:'@media(min-width:760px){#darkB{left:6px!important}}#darkB{position:absolute;left:78px;bottom:6px;font-size:11px;padding:4px 8px;touch-action:manipulation;z-index:2}#darkB.on{background:#222;color:#fff;border-color:#222}.des button:not(.x){background:#000!important;border-color:#000!important}'}));
function setDark(v){window.DARKBG=v;try{localStorage.setItem('darkbg',v?'1':'0')}catch(e){}const b=$('darkB');if(b){b.textContent=v?'◑ الخلفية الأصلية':'◐ خلفية سوداء';b.classList.toggle('on',v)}draw()}
const darkB=el('button',{id:'darkB',ariaLabel:'خلفية سوداء'},'◐ خلفية سوداء');darkB.onclick=()=>setDark(!window.DARKBG);$('stage').append(darkB);
setDark(window.DARKBG);
/* الأزرار (تكبير / خلفية سوداء) في شريط تحت التصميم، فلا تغطّي التصميم أبداً */
document.head.append(el('style',{textContent:'#stage{padding-bottom:44px!important}'}));
window.fit=function(){const s=$('stage').getBoundingClientRect(),k=Math.min((s.width-8)/1080,(s.height-8-44)/1920);c.style.width=1080*k+'px';c.style.height=1920*k+'px'};
setTimeout(()=>{try{fit()}catch(e){}},0);
