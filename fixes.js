/* ثبات التمرير + رسم المصغّرات عند الحاجة فقط */
const _pFix=panel;
panel=function(){const P=$('panel'),k=P.scrollTop,p0=place(),folderView=tab==='tpl'&&!!folder;
 _pFix();
 if(!folderView&&p0===place()){P.scrollTop=k;requestAnimationFrame(()=>{if(p0===place())P.scrollTop=k})}};
const thumbCache=new Map(),thumbQ=[];let thumbBusy=false;
const thumbIO=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){thumbIO.unobserve(e.target);thumbQ.push(e.target)}thumbRun()},{rootMargin:'500px 0px'});
async function thumbRun(){if(thumbBusy)return;thumbBusy=true;
 while(thumbQ.length){const h=thumbQ.shift();if(!h.isConnected)continue;const key=h.list&&JSON.stringify(h.list);
  let url=thumbCache.get(key);
  if(!url){try{const c=await thumb(h.list);url=c.toDataURL('image/webp',.8);thumbCache.set(key,url)}catch(e){continue}}
  if(!h.isConnected)continue;const im=new Image();im.src=url;im.style.cssText='width:100%;height:100%;display:block;border-radius:10px';h.append(im);
  await new Promise(r=>setTimeout(r,0))}
 thumbBusy=false}
function lazyThumb(hold,list){hold.list=list;const url=thumbCache.get(JSON.stringify(list));
 if(url){const im=new Image();im.src=url;im.style.cssText='width:100%;height:100%;display:block;border-radius:10px';hold.append(im)}else thumbIO.observe(hold)}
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
