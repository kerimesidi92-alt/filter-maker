/* تسهيلات: قوائم تُطوى، أزرار − و +، حفظ على نفس التصميم، إزالة صورة المعاينة، حرفان متداخلان في مكانهما */
const opened=new Set();
function fold(key,title,...kids){const d=el('details',{open:opened.has(key)},el('summary',{},title),...kids);d.dataset.fold=key;d.ontoggle=()=>d.open?opened.add(key):opened.delete(key);return d}
function ranger(label,value,min,max,step,set,show,end){
 const i=el('input',{type:'range',min,max,step,value,dir:'ltr',ariaLabel:label}),n=el('b'),text=()=>n.textContent=show?show(+i.value):Math.round(i.value*100)/100;
 const go=()=>{set(+i.value);text();draw()};i.oninput=go;i.onchange=()=>{done();if(end)end()};
 const st=k=>btn(k>0?'+':'−',()=>{i.value=+i.value+k*step;go();i.onchange()});text();
 return el('div',{className:'sl',dir:'ltr'},st(-1),i,st(1),n,el('span',{dir:'rtl'},label))}
/* لا تكبير للشاشة ولا تحديد للنصوص، كأي تطبيق */
for(const ev of['gesturestart','dblclick','selectstart'])document.addEventListener(ev,e=>{if(!e.target.closest||!e.target.closest('input,textarea'))e.preventDefault()},{passive:false});
document.addEventListener('wheel',e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
/* التصميم المفتوح للتعديل */
let editing=null;kget('editing').then(v=>{if(v&&!editing){editing=v;panel()}});
function setEditing(v){editing=v;kset('editing',v)}
async function saveEdit(){const list=await userDesigns(),copy=JSON.parse(JSON.stringify(items));
 if(editing.id&&list.some(d=>d.id===editing.id)){if(!await kset('designs',list.map(d=>d.id===editing.id?{...d,items:copy}:d)))return false}
 else{const id=Date.now();if(!await kset('designs',[...list,{id,folder:editing.folder,items:copy}]))return false;setEditing({id,folder:editing.folder})}
 return true}
let monoA='',monoB='';
const _panelU=panel;panel=function(){const P=$('panel'),keep=P.scrollTop,same=P.dataset.u===String(sel?'e':tab+folder);
 _panelU();
 if(!sel&&tab==='letters'){while(P.children.length>1)P.lastChild.remove();
  const f=(v,label,set)=>{const i=el('input',{className:'f',value:v,placeholder:label,ariaLabel:label,dir:'auto',maxLength:2});i.oninput=()=>set(i.value.trim());return i};
  P.append(H('🔤 حرفان متداخلان'),f(monoA,'الحرف الكبير',v=>monoA=v),f(monoB,'الحرف الصغير الداخلي',v=>monoB=v),row(btn('أضيفيهما إلى التصميم',()=>{if(!monoA||!monoB)return;add(monoPair(monoA,monoB,540,960,2)[0])},'p')))}
 const bar=[];
 if(editing&&items.length){const say=el('span',{role:'status'});bar.push(row(btn('💾 احفظي التعديل على نفس التصميم',async()=>{say.textContent=await saveEdit()?'✓ حُفظ':'تعذر الحفظ'},'p'),say))}
 if(bg)bar.push(row(btn('✕ أزيلي صورة المعاينة',()=>{bg=null;draw();panel()},'p')));
 if(bar.length)P.prepend(...bar);
 if(same)P.scrollTop=keep;P.dataset.u=String(sel?'e':tab+folder)};
$('fbg').addEventListener('change',()=>setTimeout(()=>panel(),600));
