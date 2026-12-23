/* نقل التصاميم: اختيار تصميم أو عدة تصاميم، ثم اختيار المجلد (يظهر محدداً)، ثم «انقلي»، ثم تأكيد. لا شيء ينتقل بضغطة خطأ */
(function(){
const CSS=`#mvShade{position:fixed;inset:0;z-index:300;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:14px}
#mvShade .box{background:#fff;border-radius:16px;padding:14px;width:min(440px,100%);max-height:88%;overflow:auto;color:#3b2a30}
#mvShade h3{margin:0 0 6px;font-size:18px}#mvShade p{margin:4px 0 10px;font-size:14px;color:#7a5f68}
#mvShade .fl{display:flex;flex-direction:column;gap:6px;margin:8px 0}
#mvShade .fl button{width:100%;text-align:start;padding:12px 14px;border-radius:12px;border:2px solid #ead9de;background:#fff;font-size:15px;touch-action:manipulation}
#mvShade .fl button.on{border-color:#c45b78;background:#fbe9ed;font-weight:700}
#mvShade .fl button.on::after{content:'  محدد';font-size:12px;color:#c45b78;font-weight:600}
#mvShade .acts{position:sticky;bottom:-14px;background:#fff;padding:10px 0 4px;display:flex;gap:8px;flex-wrap:wrap}
#mvShade .acts button{flex:1;min-width:120px;padding:12px;border-radius:12px;font-size:15px;touch-action:manipulation}
#mvShade button.go{background:#c45b78;color:#fff;border:0}#mvShade button.go:disabled{opacity:.4}
#mvShade .chosen{font-size:14px;margin:6px 0;color:#3b2a30}
#mvBar{position:sticky;top:44px;z-index:6;background:#fff;border:2px solid #c45b78;border-radius:14px;padding:8px 10px;margin:6px 0;display:flex;gap:6px;flex-wrap:wrap;align-items:center}
#mvBar b{margin-inline-end:auto;font-size:15px}#mvBar button{touch-action:manipulation}
.des>div.mvOn>button:first-child{outline:4px solid #c45b78;outline-offset:2px}
.des>div.mvOn::before{content:'محدد';position:absolute;top:6px;inset-inline-end:6px;z-index:3;background:#c45b78;color:#fff;font-size:12px;padding:1px 8px;border-radius:10px}
.des.mvMode>div>button:first-child{cursor:pointer}`;
document.head.append(el('style',{textContent:CSS}));
const word=n=>n===1?'تصميماً واحداً':n===2?'تصميمين':n<=10?n+' تصاميم':n+' تصميماً';

/* النافذة: اختيار المجلد ثم التأكيد */
async function moveMany(ids,from,title){if(!ids.length)return;
 const shade=el('div',{id:'mvShade'}),box=el('div',{className:'box'});shade.append(box);document.body.append(shade);
 const close=()=>shade.remove();shade.addEventListener('click',e=>{if(e.target===shade)close()});
 const own=await userFolders(),all=[...new Set([...own,...FOLDERS])].filter(x=>x!==ALL&&x!=='المصدَّرة'&&x!==from&&!String(x).endsWith(' › الكل')).sort((a,b)=>a.localeCompare(b,'ar'));
 let pick='';
 function choose(){box.textContent='';
  const name=el('input',{className:'f',placeholder:'أو اكتبي اسم مجلد جديد',dir:'auto'}),list=el('div',{className:'fl'}),chosen=el('div',{className:'chosen'});
  const go=btn('',()=>confirm_(),'go');
  const show=()=>{const v=name.value.trim()||pick;chosen.textContent=v?'المجلد المختار: «'+v+'»':'لم تختاري مجلداً بعد';go.disabled=!v;go.textContent=v?'انقلي '+word(ids.length):'اختاري مجلداً'};
  const bs=all.map(x=>{const b=btn(x,()=>{pick=x;name.value='';bs.forEach(q=>q.className=q===b?'on':'');show()});if(x===pick)b.className='on';return b});
  name.oninput=()=>{if(name.value.trim()){pick='';bs.forEach(q=>q.className='')}show()};
  list.append(...bs);
  box.append(el('h3',{},'انقلي '+(ids.length===1&&title?'«'+title+'»':word(ids.length))+' إلى:'),el('p',{},'اضغطي على المجلد فيظهر محدداً، ثم اضغطي «انقلي». لن ينتقل شيء قبل التأكيد.'),chosen,name,list,
   el('div',{className:'acts'},btn('إلغاء',close),go));show()}
 function confirm_(){const v=box.querySelector('input').value.trim()||pick;if(!v)return;box.textContent='';
  box.append(el('h3',{},'هل تنقلين '+word(ids.length)+'؟'),
   el('p',{},'من «'+from+'» إلى «'+v+'». '+(ids.length===1?'التصميم لن يبقى':'التصاميم لن تبقى')+' في «'+from+'».'),
   el('div',{className:'acts'},btn('لا، رجوع',()=>{pick=v;choose()}),btn('نعم، انقليها',async e=>{e.target.disabled=true;e.target.textContent='جار النقل...';await doMove(ids,v);done(v)},'go')))}
 async function doMove(ids,to){if(to===ALL||to==='المصدَّرة')return;const my=await userDesigns();
  if(!all.includes(to)&&!own.includes(to))await kset('folders',[...own,to]);
  const there=my.filter(d=>d.folder===to&&!ids.includes(d.id)),numbered=!BUILT[to]&&(!there.length||there.every(d=>d.n));
  const order=my.filter(d=>ids.includes(d.id)).sort((a,b)=>(a.n||0)-(b.n||0));let next=Math.max(0,...there.map(k=>k.n||0));const nn=new Map(order.map(d=>[d.id,++next]));
  const ok=await kset('designs',my.map(d=>{if(!ids.includes(d.id))return d;const{n,...rest}=d;return{...rest,folder:to,...(numbered?{n:nn.get(d.id)}:{})}}));
  if(!ok)alertBox('تعذر الحفظ الدائم في هذا المتصفح')}
 function done(to){box.textContent='';box.append(el('h3',{},'تم النقل'),el('p',{},'تم نقل '+(ids.length===1?'تصميم واحد':word(ids.length))+' إلى «'+to+'».'),el('div',{className:'acts'},btn('حسناً',()=>{close();stop();panel()},'go')))}
 choose()}
window.moveMany=moveMany;
/* النسخ: يمكن اختيار عدة مجلدات معاً، ثم «انسخي»، ثم تأكيد. الأصل يبقى مكانه */
async function copyMany(entries,from){if(!entries.length)return;
 const shade=el('div',{id:'mvShade'}),box=el('div',{className:'box'});shade.append(box);document.body.append(shade);
 const close=()=>shade.remove();shade.addEventListener('click',e=>{if(e.target===shade)close()});
 const own=await userFolders(),all=[...new Set([...own,...FOLDERS])].filter(x=>x!==ALL&&x!=='المصدَّرة'&&x!==from&&!String(x).endsWith(' › الكل')).sort((a,b)=>a.localeCompare(b,'ar'));
 const my0=await userDesigns(),strs=entries.map(e=>JSON.stringify(e.items));
 const hasAll=x=>strs.every(st=>my0.some(d=>d.folder===x&&JSON.stringify(d.items)===st));
 const picks=new Set(),one=entries.length===1;
 const folderWord=n=>n===1?'مجلد واحد':n===2?'مجلدين':n<=10?n+' مجلدات':n+' مجلداً';
 function choose(){box.textContent='';
  const name=el('input',{className:'f',placeholder:'أو اكتبي اسم مجلد جديد',dir:'auto'}),list=el('div',{className:'fl'}),chosen=el('div',{className:'chosen'});
  const go=btn('',()=>confirm_(),'go');
  const targets=()=>{const t=[...picks];const v=name.value.trim();if(v&&v!==ALL&&v!=='المصدَّرة'&&v!==from&&!t.includes(v))t.push(v);return t};
  const show=()=>{const t=targets();chosen.textContent=t.length?'المجلدات المختارة ('+t.length+'): '+t.map(x=>'«'+x+'»').join('، '):'لم تختاري مجلداً بعد';go.disabled=!t.length;go.textContent=t.length?'انسخي إلى '+folderWord(t.length):'اختاري مجلداً أو أكثر'};
  const bs=all.map(x=>{const there=hasAll(x),b=btn(x,()=>{if(there)return;picks.has(x)?picks.delete(x):picks.add(x);b.className=picks.has(x)?'on':'';show()});
   if(there){b.disabled=true;b.textContent=x+'  (موجود فيه)';b.style.opacity='.5'}else if(picks.has(x))b.className='on';return b});
  name.oninput=show;list.append(...bs);
  box.append(el('h3',{},'انسخي '+(one?'«'+entries[0].title+'»':word(entries.length))+' إلى:'),el('p',{},'اضغطي على مجلد أو أكثر فتظهر محددة، ثم اضغطي «انسخي». '+(one?'التصميم يبقى':'التصاميم تبقى')+' في مكانه الأصلي أيضاً، ولن يُنسخ شيء قبل التأكيد.'),chosen,name,list,
   el('div',{className:'acts'},btn('إلغاء',close),go));show()}
 function confirm_(){const v=box.querySelector('input').value.trim(),t=[...picks];if(v&&v!==ALL&&v!=='المصدَّرة'&&v!==from&&!t.includes(v))t.push(v);if(!t.length)return;box.textContent='';
  box.append(el('h3',{},'هل تنسخين '+(one?'هذا التصميم':word(entries.length))+'؟'),
   el('p',{},'إلى '+folderWord(t.length)+': '+t.map(x=>'«'+x+'»').join('، ')+'. '+(one?'التصميم يبقى':'التصاميم تبقى')+' في «'+from+'» أيضاً.'),
   el('div',{className:'acts'},btn('لا، رجوع',()=>{if(v)picks.add(v);choose()}),btn('نعم، انسخيها',async e=>{e.target.disabled=true;e.target.textContent='جار النسخ...';const n=await doCopy(t);done(t,n)},'go')))}
 async function doCopy(t){let my=await userDesigns();const fol=await userFolders(),nf=t.filter(x=>!all.includes(x)&&!fol.includes(x));if(nf.length)await kset('folders',[...fol,...nf]);
  let id=Date.now(),added=0;const out=[...my];
  for(const x of t){const there=out.filter(d=>d.folder===x),numbered=!BUILT[x]&&there.every(d=>d.n);let next=Math.max(0,...there.map(d=>d.n||0));
   entries.forEach((e,i)=>{if(out.some(d=>d.folder===x&&JSON.stringify(d.items)===strs[i]))return;
    out.push({id:id++,folder:x,title:e.title,copy:true,...(numbered?{n:++next}:{}),items:JSON.parse(strs[i])});added++})}
  const ok=await kset('designs',out);if(!ok)alertBox('تعذر الحفظ الدائم في هذا المتصفح');return added}
 function done(t,n){box.textContent='';box.append(el('h3',{},'تم النسخ'),el('p',{},'تم نسخ '+(one?'التصميم':word(entries.length))+' إلى '+folderWord(t.length)+'.'),el('div',{className:'acts'},btn('حسناً',()=>{close();stop();panel()},'go')))}
 choose()}
window.copyMany=copyMany;
copyTo=async function(list,title,from){return copyMany([{items:JSON.parse(JSON.stringify(list)),title}],from)};

/* زر «انقلي إلى مجلد» في كل تصميم يستعمل النافذة الجديدة */
moveTo=async function(id,title,from){return moveMany([id],from,title)};

/* اختيار عدة تصاميم داخل المجلد */
let on=false;const picked=new Set();
function cardsWithIds(){const out=[],keep=moveTo;let got=null;moveTo=async id=>{got=id};
 try{for(const d of document.querySelectorAll('#panel .des > div')){const b=[...d.querySelectorAll('button')].find(x=>x.textContent.includes('انقلي إلى مجلد'));if(!b)continue;got=null;b.onclick();if(got!=null){d.dataset.mvid=got;out.push(d)}}}finally{moveTo=keep}return out}
function stop(){on=false;picked.clear();document.getElementById('mvBar')?.remove();document.querySelectorAll('.des.mvMode').forEach(g=>g.classList.remove('mvMode'));document.querySelectorAll('.mvOn').forEach(c=>c.classList.remove('mvOn'));addStart()}
function bar(){let b=document.getElementById('mvBar');const des=document.querySelector('#panel .des');if(!des)return;
 if(!b){b=el('div',{id:'mvBar'});des.before(b)}b.textContent='';
 const cards=cardsWithIds(),n=picked.size,cp=btn(n?'انسخي المحدد ('+n+')':'انسخي المحدد',async()=>{const my=await userDesigns(),ids=[...picked].map(x=>isNaN(+x)?x:+x);copyMany(my.filter(d=>ids.includes(d.id)).map(d=>({items:fresh(d.items,true,{orn:true,font:true}),title:d.title||'تصميمي'})),folder)});cp.disabled=!n;const go=btn(n?'انقلي المحدد ('+n+')':'انقلي المحدد',()=>moveMany([...picked].map(x=>isNaN(+x)?x:+x),folder),'p');go.disabled=!n;
 b.append(el('b',{},'محدد: '+n+' من '+cards.length),btn('تحديد الكل',()=>{cards.forEach(c=>{picked.add(c.dataset.mvid);c.classList.add('mvOn')});bar()}),
  btn('إلغاء التحديد',()=>{picked.clear();cards.forEach(c=>c.classList.remove('mvOn'));bar()}),cp,go,btn('إنهاء',stop))}
function start(){on=true;picked.clear();document.getElementById('mvStart')?.remove();const des=document.querySelector('#panel .des');if(!des)return;des.classList.add('mvMode');bar()}
/* في وضع الاختيار: الضغط على صورة التصميم يحدده بدل أن يفتحه */
document.addEventListener('click',e=>{if(!on)return;const hold=e.target.closest('#panel .des.mvMode > div > button:first-child');if(!hold)return;
 const c=hold.parentNode;if(!c.dataset.mvid)cardsWithIds();e.stopPropagation();e.preventDefault();if(!c.dataset.mvid)return;
 const id=c.dataset.mvid;if(picked.has(id)){picked.delete(id);c.classList.remove('mvOn')}else{picked.add(id);c.classList.add('mvOn')}bar()},true);
function addStart(){const des=document.querySelector('#panel .des');if(!des||typeof folder==='undefined'||folder===ALL||document.getElementById('mvStart')||document.getElementById('mvBar'))return;
 if(!cardsWithIds().length)return;const r=row(btn('اختاري عدة تصاميم لنسخها أو نقلها',start));r.id='mvStart';r.style.margin='6px 0';des.before(r)}
new MutationObserver(()=>{const des=document.querySelector('#panel .des');if(!des){if(on){on=false;picked.clear()}return}
 if(on&&!des.classList.contains('mvMode')){on=false;picked.clear();document.getElementById('mvBar')?.remove()}addStart()}).observe($('panel'),{childList:true,subtree:true});
})();
