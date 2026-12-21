/* التقويم: نفس صفحة تقويمات «لمسة خاصة» داخل صانع الفلترات */
let calItem=null;
const calStart={mode:'month',date:'2027-01-03',lang:'fr',col:19,fMon:'Pinyon Script',fDay:'Cinzel',fNum:'Cormorant Garamond',heart:'thick'};
function calSend(){$('cal').contentWindow.postMessage({kind:'kerima-cal-init',bg:'#3a302c',edit:!!calItem,state:calItem?calItem.cal:calStart},location.origin)}
function openCal(o){calItem=o||null;const f=$('cal');f.style.display='block';if(!f.getAttribute('src'))f.src='calendar.html?v=2';else calSend()}
addEventListener('message',async e=>{const f=$('cal');if(e.source!==f.contentWindow||e.origin!==location.origin)return;const m=e.data||{};
 if(m.kind==='kerima-cal-ready')calSend();
 else if(m.kind==='kerima-cal-close')f.style.display='none';
 else if(m.kind==='kerima-cal'&&String(m.png).startsWith('data:image/png')){await loadImg(m.png);img(m.png);f.style.display='none';
  if(calItem&&items.includes(calItem)){snap();calItem.src=m.png;calItem.cal=m.state;done();panel()}else add(I(m.png,540,1500,500,{cal:m.state}))}});
const _panelC=panel;panel=function(){_panelC();
 if(!sel){const m=[...$('panel').querySelectorAll('button')].find(b=>b.textContent==='المونوغرام');m?.after(btn('📅 تقويم',()=>openCal()))}
 if(sel?.cal)$('panel').prepend(row(btn('🗓 عدّلي التقويم (التاريخ، اللغة، الخلفية)',()=>openCal(sel),'p')))
 if(sel?.mg)$('panel').prepend(row(btn('عدّلي حروف المونوغرام',()=>openMono(sel),'p')));
 else if(sel&&sel.t==='img'&&!sel.cal&&String(sel.src).startsWith('data:image/png'))$('panel').prepend(row(btn('اصنعي مونوغراماً مكان هذه الصورة',()=>openMono(sel))))};
/* لمسة على التقويم (بدون سحب) تفتحه مباشرة لتغيير التاريخ؛ المكان والحجم يبقيان */
const _upC=c.onpointerup;c.onpointerup=e=>{const d=drag,o=d&&d.mode==='move'&&!d.go&&(d.o.cal||d.o.mg)&&pts.size===1?d.o:null;_upC(e);if(o)(o.cal?openCal:openMono)(o)};
