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
/* شريط الحفظ يبقى ظاهراً أعلى القائمة مهما نزلتِ */
function showBar(){const P=$('panel'),y=P.scrollTop,h=P.scrollHeight;$('saveBar')?.remove();
 const bar=el('div',{id:'saveBar'});bar.style.cssText='position:sticky;top:-10px;z-index:3;background:#fff';
 if(editing&&items.length){const say=el('span',{role:'status'});bar.append(row(btn('💾 احفظي التعديل على نفس التصميم',async()=>{say.textContent=await saveEdit()?'✓ حُفظ':'تعذر الحفظ'},'p'),say))}
 if(bg)bar.append(row(btn('✕ أزيلي صورة المعاينة',()=>{bg=null;draw();panel()},'p')));
 if(bar.childNodes.length){P.prepend(bar);P.scrollTop=y+(y?P.scrollHeight-h:0)}}
/* كل قائمة تتذكر أين وصلتِ فيها */
const places={},place=()=>sel?'e':tab+folder;let shown='';
$('panel').addEventListener('scroll',()=>{const P=$('panel');if(!sel&&shown===place()&&(tab!=='tpl'||!folder||P.querySelector('.des')))places[shown]=P.scrollTop},{passive:true});
const _tplU=tplPanel;tplPanel=async function(P){const k=place();await _tplU(P);if(place()===k)P.scrollTop=places[k]||0};
const _panelU=panel;panel=function(){const P=$('panel'),keep=P.scrollTop,same=shown===place();shown='';
 if(!sel&&tab!=='edit')backTab=tab;
 _panelU();
 if(!sel&&tab==='letters'){while(P.children.length>1)P.lastChild.remove();
  const f=(v,label,set)=>{const i=el('input',{className:'f',value:v,placeholder:label,ariaLabel:label,dir:'auto',maxLength:2});i.oninput=()=>set(i.value.trim());return i};
  P.append(H('🔤 حرفان متداخلان'),f(monoA,'الحرف الكبير',v=>monoA=v),f(monoB,'الحرف الصغير الداخلي',v=>monoB=v),row(btn('أضيفيهما إلى التصميم',()=>{if(!monoA||!monoB)return;add(monoPair(monoA,monoB,540,960,2)[0])},'p')))}
 shown=place();showBar();
 if(!sel&&tab!=='tpl')P.scrollTop=places[shown]||0;else if(same)P.scrollTop=keep};
$('fbg').addEventListener('change',()=>setTimeout(()=>panel(),600));
