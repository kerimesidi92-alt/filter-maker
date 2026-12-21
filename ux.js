/* تسهيلات: قوائم تُطوى، أزرار − و +، حفظ على نفس التصميم، إزالة صورة المعاينة،  */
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
/* نسخ التصميم نفسه في المجلدات الأخرى: نفس العناصر، وقد تختلف الكتابة فقط (مثل Wedding/Engagement) */
const sameShape=(a,b)=>{const k=o=>{const r={...o};delete r.text;delete r.tk;delete r.of;delete r.mono;return JSON.stringify(r)};return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((o,i)=>k(o)===k(b[i]))};
let lastTwins=0;
async function saveEdit(){const list=await userDesigns(),copy=JSON.parse(JSON.stringify(items));lastTwins=0;
 if(editing.id&&list.some(d=>d.id===editing.id)){const old=list.find(d=>d.id===editing.id).items,up=new Map();
  /* التعديل يصل لكل نسخ هذا التصميم في المجلدات الأخرى، مع إبقاء كتابتها الخاصة */
  for(const d of list)if(d.id!==editing.id&&d.folder!=='المصدَّرة'&&sameShape(d.items,old)){const m=new Map();old.forEach((o,i)=>{const t=d.items[i];if(o.t==='text'&&t&&o.text!==t.text)m.set(o.text,t.text)});
   up.set(d.id,copy.map(o=>o.t==='text'&&m.has(o.text)?{...o,text:m.get(o.text)}:JSON.parse(JSON.stringify(o))))}
  if(!await kset('designs',list.map(d=>d.id===editing.id?{...d,items:copy}:up.has(d.id)?{...d,items:up.get(d.id)}:d)))return false;lastTwins=up.size}
 else{const id=Date.now();if(!await kset('designs',[...list,{id,folder:editing.folder,items:copy}]))return false;setEditing({id,folder:editing.folder})}
 return true}
/* شريط الحفظ يبقى ظاهراً أعلى القائمة مهما نزلتِ */
function placeBar(){}
function showBar(){const P=$('panel');$('saveBar')?.remove();P.style.paddingTop='';
 const bar=el('div',{id:'saveBar'}),wide=matchMedia('(min-width:760px)').matches;
 bar.style.cssText=wide?'position:sticky;top:-10px;z-index:3;background:#fff':'flex:none;background:#fff;padding:6px 10px;border-top:1px solid #eee0e4';
 if(editing&&items.length){const say=el('span',{role:'status'});bar.append(row(btn('💾 احفظي التعديل على نفس التصميم',async()=>{say.textContent=await saveEdit()?(lastTwins?'✓ حُفظ هنا وفي '+lastTwins+' نسخة في المجلدات الأخرى':'✓ حُفظ'):'تعذر الحفظ'},'p'),say))}
 if(bg)bar.append(row(btn('✕ أزيلي صورة المعاينة',()=>{bg=null;draw();panel()},'p')));
 if(!bar.childNodes.length){if(!wide)try{fit();draw()}catch(e){}return}
 if(wide)P.prepend(bar);else{P.parentNode.insertBefore(bar,P);try{fit();draw()}catch(e){}}}
/* كل قائمة تتذكر أين وصلتِ فيها */
const places={},place=()=>sel?'e':tab+folder;let shown='';
$('panel').addEventListener('scroll',()=>{const P=$('panel');if(!sel&&shown===place()&&(tab!=='tpl'||!folder||P.querySelector('.des')))places[shown]=P.scrollTop},{passive:true});
const _tplU=tplPanel;tplPanel=async function(P){const k=place();await _tplU(P);if(place()===k)P.scrollTop=places[k]||0};
const _panelU=panel;panel=function(){const P=$('panel'),keep=P.scrollTop,same=shown===place();shown='';
 if(!sel&&tab!=='edit')backTab=tab;
 _panelU();
 if(!sel&&tab==='letters')while(P.children.length>1)P.lastChild.remove();
 shown=place();showBar();
 if(!sel&&tab!=='tpl')P.scrollTop=places[shown]||0;else if(same)P.scrollTop=keep};
$('fbg').addEventListener('change',()=>setTimeout(()=>panel(),600));
/* المجلد يفتح دائماً على الشاشة كاملة، بلا أزرار القائمة؛ الضغط على تصميم أو «رجوع» يعيدك للتصميم */
document.head.append(el('style',{textContent:'#panel.all{position:fixed;inset:0;width:auto;height:auto;z-index:50;border-radius:0;padding-top:calc(10px + env(safe-area-inset-top))}#panel.all .menu,#panel.all #saveBar{display:none}#panel.all .des{grid-template-columns:repeat(auto-fill,minmax(104px,1fr))}#closeAll{position:sticky;top:0;z-index:5;width:100%;margin-bottom:6px}'}));
const leaveFolder=()=>{tab='add';$('panel').classList.remove('all');panel();fit()};
const _panelA=panel;panel=function(){_panelA();const P=$('panel'),on=!sel&&tab==='tpl'&&!!folder;P.classList.toggle('all',on);
 if(!on)return;for(const k of P.children)if([...k.querySelectorAll('button')].some(q=>/^(\+ إضافة|📅 تقويم|▭ شريط شفاف)$/.test(q.textContent)))k.classList.add('menu');
 const b=btn('✕ رجوع إلى التصميم',leaveFolder,'p');b.id='closeAll';P.prepend(b)};
$('panel').addEventListener('click',e=>{const b=e.target.closest('.des button');if(b&&!b.classList.contains('x'))setTimeout(leaveFolder)});

/* نقل تصميم محفوظ إلى مجلد آخر (يغادر مكانه الأصلي) */
async function moveTo(id,title,from){
 const shade=el('div',{id:'moveBox'}),box=el('div');shade.style.cssText='position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:14px';
 box.style.cssText='background:#fff;border-radius:16px;padding:14px;width:min(420px,100%);max-height:85%;overflow:auto';shade.append(box);document.body.append(shade);
 const close=()=>{shade.remove();panel()};
 async function go(x){const my=await userDesigns(),there=my.filter(d=>d.folder===x&&d.id!==id),numbered=!BUILT[x]&&there.length&&there.every(d=>d.n);
  const ok=await kset('designs',my.map(d=>{if(d.id!==id)return d;const{n,...rest}=d;return{...rest,folder:x,...(numbered?{n:Math.max(0,...there.map(k=>k.n))+1}:{})}}));
  if(!ok)alertBox('تعذر الحفظ الدائم في هذا المتصفح');close()}
 const own=await userFolders(),all=[...new Set([...own,...FOLDERS])].filter(x=>x!==ALL&&x!=='المصدَّرة'&&x!==from&&!x.endsWith(' › الكل'));
 const name=el('input',{className:'f',placeholder:'اسم مجلد جديد',dir:'auto'}),grid=el('div',{className:'grid folders'});
 for(const x of all)grid.append(btn('📁 '+x,()=>go(x)));
 box.append(el('h3',{},'انقلي «'+title+'» إلى:'),el('p',{},'اضغطي على المجلد. التصميم ينتقل ولا يبقى في المجلد الحالي.'),btn('إلغاء',()=>shade.remove(),'p'),name,
  row(btn('+ مجلد جديد وانقلي إليه',async()=>{const v=name.value.trim();if(!v||v===ALL||v==='المصدَّرة')return name.focus();if(!all.includes(v))await kset('folders',[...await userFolders(),v]);go(v)})),grid)}
/* نسخ تصميم إلى مجلد آخر (أو أكثر)؛ الأصل يبقى مكانه */
async function copyTo(list,title,from){const items_=JSON.parse(JSON.stringify(list)),str=JSON.stringify(items_);
 const shade=el('div',{id:'copyBox'}),box=el('div');shade.style.cssText='position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:14px';
 box.style.cssText='background:#fff;border-radius:16px;padding:14px;width:min(420px,100%);max-height:85%;overflow:auto';shade.append(box);document.body.append(shade);
 const close=()=>{shade.remove();panel()};
 async function put(x){const my=await userDesigns(),there=my.filter(d=>d.folder===x),numbered=!BUILT[x]&&there.every(d=>d.n);
  const ok=await kset('designs',[...my,{id:Date.now(),folder:x,title,copy:true,...(numbered?{n:Math.max(0,...there.map(d=>d.n))+1}:{}),items:items_}]);if(!ok)alertBox('تعذر الحفظ الدائم في هذا المتصفح')}
 async function show(){const my=await userDesigns(),own=await userFolders(),all=[...new Set([...own,...FOLDERS])].filter(x=>x!==ALL&&x!=='المصدَّرة'&&x!==from);
  box.textContent='';const name=el('input',{className:'f',placeholder:'اسم مجلد جديد',dir:'auto'}),grid=el('div',{className:'grid folders'});
  for(const x of all){const has=my.some(d=>d.folder===x&&JSON.stringify(d.items)===str),b=btn((has?'✓ ':'📁 ')+x,async()=>{if(has)return;b.disabled=true;await put(x);await show()},has?'p':'');grid.append(b)}
  box.append(el('h3',{},'انسخي «'+title+'» إلى:'),el('p',{},'اضغطي على مجلد أو أكثر، ثم «تم». التصميم يبقى في مكانه الأصلي أيضاً.'),btn('تم',close,'p'),name,
   row(btn('+ مجلد جديد وانسخي إليه',async()=>{const v=name.value.trim();if(!v||v===ALL||v==='المصدَّرة')return name.focus();if(!all.includes(v)&&v!==from)await kset('folders',[...await userFolders(),v]);if(v!==from)await put(v);await show()})),grid)}
 await show()}
