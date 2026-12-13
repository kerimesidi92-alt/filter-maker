/* أيقونات خطّية أنيقة بدل الإيموجي (النص الأصلي يبقى داخل العنصر كي لا يتأثر أي منطق) */
(()=>{
const P=(d,x='')=>`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'>${d}${x}</svg>`;
const I={
 folder:P("<path d='M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/>"),
 folderOpen:P("<path d='M3 8V6a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V9'/><path d='M3.5 19h14.7a2 2 0 0 0 1.9-1.4L22 11H6.3a2 2 0 0 0-1.9 1.4z'/>"),
 sparkle:P("<path d='M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z'/><path d='M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z'/>"),
 heart:P("<path d='M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z'/>"),
 flower:P("<circle cx='12' cy='12' r='2.2'/><path d='M12 9.8C10.5 7 10.8 4.5 12 3c1.2 1.5 1.5 4 0 6.8zM14.2 12c2.8-1.5 5.3-1.2 6.8 0-1.5 1.2-4 1.5-6.8 0zM12 14.2c1.5 2.8 1.2 5.3 0 6.8-1.2-1.5-1.5-4 0-6.8zM9.8 12c-2.8 1.5-5.3 1.2-6.8 0 1.5-1.2 4-1.5 6.8 0z'/>"),
 calendar:P("<rect x='3.5' y='5' width='17' height='15' rx='2.5'/><path d='M3.5 10h17M8 3v4M16 3v4'/><path d='M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01'/>"),
 scissors:P("<circle cx='6' cy='6.5' r='2.5'/><circle cx='6' cy='17.5' r='2.5'/><path d='M8 8l12 9.5M8 16l12-9.5'/>"),
 frame:P("<rect x='3.5' y='3.5' width='17' height='17' rx='2.5'/><rect x='7' y='7' width='10' height='10' rx='1'/>"),
 star:P("<path d='M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8z'/>"),
 snow:P("<path d='M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5L12 6.8l2.5-2.3M9.5 19.5L12 17.2l2.5 2.3'/>"),
 ring:P("<circle cx='12' cy='15' r='5.5'/><path d='M9 6.5L12 3l3 3.5-3 3z'/>"),
 cap:P("<path d='M2.5 9.5L12 5l9.5 4.5L12 14z'/><path d='M6.5 11.8V16c0 1.6 2.5 3 5.5 3s5.5-1.4 5.5-3v-4.2M21.5 9.5V15'/>"),
 balloon:P("<path d='M12 3c3.6 0 6 2.7 6 6 0 3.6-3 6.2-6 7-3-.8-6-3.4-6-7 0-3.3 2.4-6 6-6z'/><path d='M12 16l-1 2h2zM12 18c0 1.8-1.2 2.4-1.2 3.5'/>"),
 party:P("<path d='M4 20L9 7l8 8z'/><path d='M14 4v2M19 9h2M17.5 5.5l1.2-1.2M10 20l2-5'/>"),
 leaf:P("<path d='M5 19c0-8 5-13 14-14 0 9-5 14-13 14z'/><path d='M5 19c3-4 6-7 10-9'/>"),
 save:P("<path d='M5 4h11l3 3v13H5z'/><path d='M8 4v5h7V4M8 20v-6h8v6'/>"),
 film:P("<rect x='3.5' y='4.5' width='17' height='15' rx='2'/><path d='M8 4.5v15M16 4.5v15M3.5 9h4.5M3.5 15h4.5M16 9h4.5M16 15h4.5'/>"),
 gear:P("<circle cx='12' cy='12' r='3'/><path d='M12 3.5v2.5M12 18v2.5M3.5 12H6M18 12h2.5M6 6l1.8 1.8M16.2 16.2L18 18M18 6l-1.8 1.8M7.8 16.2L6 18'/>"),
 pencil:P("<path d='M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19z'/><path d='M14.5 6.5l3 3'/>"),
 plus:P("<path d='M12 5v14M5 12h14'/>"),
 up:P("<path d='M12 19V6M6 11l6-6 6 6'/>"),
 letters:P("<path d='M3 18L7.5 6 12 18M4.7 14h5.6'/><path d='M14.5 12h3.6a2 2 0 0 1 0 4h-3.6zM14.5 12V8h3a2 2 0 0 1 0 4'/>"),
 scroll:P("<path d='M7 4h11a2 2 0 0 1 2 2v1H9v11a2 2 0 0 1-4 0V6a2 2 0 0 1 2-2z'/><path d='M9 7v11a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2V7M12 11h5M12 15h5'/>"),
 bubbles:P("<circle cx='9' cy='14' r='5'/><circle cx='17' cy='7.5' r='2.8'/><circle cx='18' cy='16.5' r='1.7'/>"),
 rainbow:P("<path d='M3 18a9 9 0 0 1 18 0M6.5 18a5.5 5.5 0 0 1 11 0M10 18a2 2 0 0 1 4 0'/>"),
 ribbon:P("<path d='M12 3a4 4 0 0 1 4 4c0 3-4 5-4 5S8 10 8 7a4 4 0 0 1 4-4z'/><path d='M10 11l-3 9 5-3 5 3-3-9'/>"),
 dove:P("<path d='M3 13c4 2 8 1.5 10-1.5l2-5c1-2 4-2.5 5.5-1L18 8l3 1.5-3.5 2c-.5 4.5-4.5 8-10 6.5L3 18z'/>"),
 veil:P("<path d='M12 3c4 0 6 3 6 6 0 3-1 4-1 7 0 2 .6 3.5 1.5 5H5.5C6.4 19.5 7 18 7 16c0-3-1-4-1-7 0-3 2-6 6-6z'/>"),
 layers:P("<path d='M12 3.5l9 4.5-9 4.5L3 8z'/><path d='M3 12.5l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5'/>"),
 cloud:P("<path d='M7 18a4 4 0 0 1-.6-7.9A5.5 5.5 0 0 1 17 9a4.5 4.5 0 0 1 0 9z'/>"),
 chute:P("<path d='M3 11a9 8 0 0 1 18 0c-1.5-1.5-3-1.5-4.5 0-1.5-1.5-3-1.5-4.5 0-1.5-1.5-3-1.5-4.5 0-1.5-1.5-3-1.5-4.5 0z'/><path d='M5 11.5L12 20M19 11.5L12 20M12 11v9'/>"),
 gift:P("<rect x='4' y='9' width='16' height='11' rx='1.5'/><path d='M3 9h18v3H3zM12 9v11M12 9S9 8 9 6a2 2 0 0 1 3 0 2 2 0 0 1 3 0c0 2-3 3-3 3z'/>")
};
const M={'📁':'folder','📂':'folderOpen','🗂️':'layers','🗂':'layers','✨':'sparkle','💫':'sparkle','🤍':'heart','❤️':'heart','❤':'heart','💙':'heart','🌹':'flower','🌸':'flower','🌼':'flower','🌷':'flower','💐':'flower','🎓':'cap','🖼️':'frame','🖼':'frame','📅':'calendar','🗓':'calendar','🗓️':'calendar','✂️':'scissors','✂':'scissors','⭐':'star','❄️':'snow','❄':'snow','💍':'ring','🎈':'balloon','🎊':'party','🎉':'party','🍃':'leaf','🍂':'leaf','💾':'save','🎞️':'film','🎞':'film','🎬':'film','⚙️':'gear','⚙':'gear','✏️':'pencil','✏':'pencil','➕':'plus','⬆️':'up','⬆':'up','🔠':'letters','📜':'scroll','🫧':'bubbles','🌈':'rainbow','🎗️':'ribbon','🎗':'ribbon','🕊️':'dove','🕊':'dove','👰':'veil','🪂':'chute','🎁':'gift'};
const keys=Object.keys(M).sort((a,b)=>b.length-a.length),RE=new RegExp('('+keys.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','g');
const css=Object.entries(I).map(([k,v])=>`.ic.i-${k}{--s:url("data:image/svg+xml,${encodeURIComponent(v)}")}`).join('');
const st=document.createElement('style');st.textContent=css+'.ic{display:inline-block;width:1.15em;height:1.15em;vertical-align:-.2em;margin:0 .1em;overflow:hidden;white-space:nowrap;text-indent:-99em;background-color:currentColor;-webkit-mask:var(--s) center/contain no-repeat;mask:var(--s) center/contain no-repeat}button .ic,summary .ic{opacity:.9}';document.head.append(st);
function conv(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentNode&&n.parentNode.classList&&n.parentNode.classList.contains('ic')?NodeFilter.FILTER_REJECT:(n.nodeValue.length>1||n.nodeValue.charCodeAt(0)>255)&&RE.test(n.nodeValue)?(RE.lastIndex=0,NodeFilter.FILTER_ACCEPT):(RE.lastIndex=0,NodeFilter.FILTER_REJECT)});
 const L=[];while(w.nextNode())L.push(w.currentNode);
 for(const n of L){const t=n.nodeValue,f=document.createDocumentFragment();let last=0,m;RE.lastIndex=0;while((m=RE.exec(t))){if(m.index>last)f.append(t.slice(last,m.index));const s=document.createElement('span');s.className='ic i-'+M[m[0]];s.textContent=m[0];f.append(s);last=m.index+m[0].length}if(last<t.length)f.append(t.slice(last));n.replaceWith(f)}}
let q=false;const mo=new MutationObserver(ms=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;conv(document.body)})});
const go=()=>{conv(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();
