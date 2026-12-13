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
