/* تغيير لون عدة عناصر معاً: من «العناصر» تختارين العناصر ثم اللون الجديد */
let rcOn=false,rcSel=new Set();
const RC_NAMES={'#ffffff':'أبيض','#000000':'أسود','#e8c77a':'ذهبي','#c0c0c0':'فضي','#f4b9c6':'وردي فاتح','#c25b74':'وردي','#7d1f35':'عنابي','#9fc3a1':'أخضر فاتح','#2f5d46':'أخضر','#8fb6e8':'أزرق فاتح','#1f2f5c':'كحلي','#d9c2a7':'بيج','#b48ad1':'بنفسجي'};
const rcCol=o=>o.t==='text'?(o.color||'#ffffff'):(o.color||'');
const rcPhoto=o=>o.t==='img'&&!isV(o)&&!o.color;/* صورة بألوانها الأصلية */
const rcName=v=>v===''?'ألوان الصورة الأصلية':v.startsWith('foil:')?v.slice(5):(RC_NAMES[v.toLowerCase()]||'لون آخر');
function rcDot(v){const d=el('span');d.style.cssText='display:inline-block;width:18px;height:18px;border-radius:50%;border:1px solid #d8c9cc;vertical-align:middle;margin-inline-end:6px;background:'+(v===''?'linear-gradient(135deg,#f4b9c6,#9fc3a1,#8fb6e8)':FOIL[v]?'linear-gradient(135deg,'+[FOIL[v][3],FOIL[v][2],FOIL[v][1],FOIL[v][0]]+')':v);return d}
function rcPanel(P){
 const live=items.filter(o=>o.t!=='fx');for(const o of[...rcSel])if(!live.includes(o))rcSel.delete(o);
 P.append(row(btn('تم',()=>{rcOn=false;rcSel.clear();panel()},'p'),btn('اختاري الكل',()=>{live.forEach(o=>{if(!rcPhoto(o))rcSel.add(o)});panel()}),btn('إلغاء الاختيار',()=>{rcSel.clear();panel()})));
 /* اختيار سريع حسب اللون الحالي */
 const groups=new Map();live.forEach(o=>{const v=rcCol(o);groups.set(v,(groups.get(v)||[]).concat(o))});
 P.append(H('اختاري حسب اللون الحالي'));const g=el('div',{className:'row'});
 for(const[v,list]of groups){const all=list.every(o=>rcSel.has(o)),b=btn('',()=>{list.forEach(o=>all?rcSel.delete(o):rcSel.add(o));panel()},all?'on':'');b.append(rcDot(v),rcName(v)+' ('+list.length+')');g.append(b)}
 P.append(g);
 /* اللون الجديد */
 P.append(H(rcSel.size?'اللون الجديد لـ '+rcSel.size+' عنصر':'اختاري عنصراً واحداً على الأقل'));
 if(rcSel.size){const cr=el('div',{className:'row'}),put=v=>{rcSel.forEach(o=>{o.color=v});done();panel()};
  for(const v of[...COLS.slice(0,2),...Object.keys(FOIL),...COLS.slice(2)]){const b=btn('',()=>put(v),'dot');b.style.background=FOIL[v]?'linear-gradient(135deg,'+[FOIL[v][3],FOIL[v][2],FOIL[v][1],FOIL[v][0]]+')':v;b.setAttribute('aria-label',rcName(v));cr.append(b)}
  const i=el('input',{type:'color',value:'#ffffff'});i.onchange=()=>put(i.value);cr.prepend(i);P.append(cr);
  if([...rcSel].some(o=>o.t==='img'))P.append(row(btn('أرجعي الصور إلى ألوانها الأصلية',()=>{rcSel.forEach(o=>{if(o.t==='img'&&!isV(o))o.color=''});done();panel()})));
  if([...rcSel].some(rcPhoto))P.append(el('p',{},'تنبيه: الصور التي بألوانها الأصلية (مثل الورد) تصير كلها بلون واحد.'))}
 /* قائمة العناصر */
 P.append(H('العناصر (الأمامي أولاً)'));
 [...live].reverse().forEach(o=>{const t=el('canvas',{width:96,height:56}),gx=t.getContext('2d'),[w,h]=box(o),k=Math.min(88/w,50/h);gx.fillStyle='#8d7a78';gx.fillRect(0,0,96,56);gx.translate(48,28);gx.scale(k,k);one(gx,{...o,x:0,y:0,r:o.r||0,op:1});t.style.borderRadius='8px';
  const cb=el('input',{type:'checkbox',checked:rcSel.has(o)});cb.style.cssText='width:24px;height:24px;flex:none;accent-color:#c25b74';
  const lab=el('span',{dir:'auto'},o.t==='text'?o.text.replace(/\n/g,' '):isV(o)?'شكل / خط':o.cal?'تقويم':o.mg?'مونوغرام':rcPhoto(o)?'صورة بألوانها الأصلية':'صورة ملوّنة');lab.style.cssText='flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
  const r=el('label',{},cb,t,lab,rcDot(rcCol(o)));r.style.cssText='display:flex;gap:8px;margin:5px 0;align-items:center;padding:4px 8px;border-radius:12px;border:1.5px solid '+(rcSel.has(o)?'#c25b74':'#ead9de');
  cb.onchange=()=>{cb.checked?rcSel.add(o):rcSel.delete(o);panel()};P.append(r)})}
const _elsRC=elsPanel;
elsPanel=function(P){if(rcOn)return rcPanel(P);
 if(items.some(o=>o.t!=='fx'))P.append(row(btn('غيّري لون عدة عناصر معاً',()=>{rcOn=true;rcSel=new Set();panel()},'p')));
 return _elsRC(P)};
{const _eo=$('els').onclick;$('els').onclick=()=>{rcOn=false;rcSel.clear();_eo()}}
