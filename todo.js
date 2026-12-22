/* مجلد «للتعديل»: تصاميم الزفاف والخطوبة التي تحتاج تعديل الكلمات، كل تصميم بجانب نسخته.
   التصميم يبقى في مجلده الأصلي، ويخرج من هذه القائمة بعد حفظ التعديل عليه أو بزر «تم». */
const TODO='للتعديل',TODO_COL={W:'#3c5a96',E:'#c25b74'};
const todoTop=f=>String(f||'').split(' › ')[0];
/* حفظ التعديل: تصميم من القائمة لا يُرسل كلماته إلى نسخة المناسبة الأخرى، ثم يخرج من القائمة */
{const _save=saveEdit;saveEdit=async function(){const list=await userDesigns(),me=editing&&editing.id&&list.find(d=>d.id===editing.id);
 if(!me||!me.todo)return _save();
 const copy=JSON.parse(JSON.stringify(items)),old=me.items,up=new Map();lastTwins=0;
 for(const d of list)if(d.id!==me.id&&d.folder!=='المصدَّرة'&&todoTop(d.folder)===todoTop(me.folder)&&!d.todo&&sameShape(d.items,old)){const m=new Map();old.forEach((o,i)=>{const t=d.items[i];if(o.t==='text'&&t&&o.text!==t.text)m.set(o.text,t.text)});
  up.set(d.id,copy.map(o=>o.t==='text'&&m.has(o.text)?{...o,text:m.get(o.text)}:JSON.parse(JSON.stringify(o))))}
 const ok=await kset('designs',list.map(d=>{if(d.id===me.id){const{todo,...rest}=d;return{...rest,items:copy}}return up.has(d.id)?{...d,items:up.get(d.id)}:d}));
 if(ok)lastTwins=up.size;return ok}}
async function todoPanel(P){const box_=el('div');P.append(box_);const my=(await userDesigns()).filter(d=>d.todo);if(!box_.isConnected)return;
 const by=new Map();for(const d of my)(by.get(d.todo.g)||by.set(d.todo.g,[]).get(d.todo.g)).push(d);
 box_.append(row(btn('→ المجلدات',()=>{folder=null;panel()})),H(TODO+' ('+my.length+')'),el('p',{},'كل صف فيه تصميم الزفاف (أزرق) ونسخته في الخطوبة (وردي). اضغطي على التصميم لفتحه وعدّليه في مكانه، ثم «احفظي التعديل على نفس التصميم» فيخرج من هنا. وإن كان صحيحاً اضغطي «تم».'));
 if(!my.length){box_.append(el('p',{},'لا شيء ينتظر التعديل.'));return}
 const legend=row(...['W','E'].map(s=>{const b=el('span',{},s==='W'?'زفاف':'خطوبة');b.style.cssText='background:'+TODO_COL[s]+';color:#fff;border-radius:8px;padding:2px 10px;font-size:13px';return b}));box_.append(legend);
 for(const[g,list]of[...by].sort((a,b)=>a[0]-b[0])){list.sort((a,b)=>(a.todo.s===b.todo.s?0:a.todo.s==='W'?-1:1)||String(a.folder).localeCompare(String(b.folder))||(a.n||0)-(b.n||0));
  const h=el('div',{},String(g));h.style.cssText='font-weight:700;margin:14px 0 4px;color:#7d1f35';const grid=el('div',{className:'des'});grid.style.gridTemplateColumns='repeat(auto-fill,minmax(120px,1fr))';box_.append(h,grid);
  for(const d of list){const l=fresh(d.items,true,{orn:true,font:true}),w=el('div'),bar=el('div',{},todoTop(d.folder)+' › '+String(d.folder).split(' › ').slice(1).join(' › ')+' '+(d.n||''));
   bar.style.cssText='background:'+TODO_COL[d.todo.s]+';color:#fff;border-radius:8px 8px 0 0;padding:3px 6px;font-size:12px;text-align:center';
   const hold=el('button',{ariaLabel:bar.textContent,onclick:async()=>{const now=fresh(d.items,true,{orn:true,font:true});hold.style.opacity=.5;await ready(now);hold.style.opacity='';setEditing({id:d.id,folder:d.folder});apply(now);showBar()}});
   hold.style.cssText='padding:0;border-radius:0 0 10px 10px;aspect-ratio:9/16;width:100%';
   w.append(bar,hold,btn('تم',async()=>{const all=await userDesigns();await kset('designs',all.map(x=>{if(x.id!==d.id)return x;const{todo,...rest}=x;return rest}));panel()},'x'));grid.append(w);lazyThumb(hold,l)}}}
{const _tp=tplPanel;tplPanel=async function(P){if(folder===TODO)return todoPanel(P);await _tp(P);if(folder)return;
 const n=(await userDesigns()).filter(d=>d.todo).length;if(!n)return;const go=()=>{folder=TODO;panel()};
 /* زر في أعلى القائمة */
 if(!grp&&!P.querySelector('#todoBtn')){const b=btn(TODO+' ('+n+')',go,'p');b.id='todoBtn';P.prepend(row(b))}
 /* ومجلد ظاهر أول قسم «الأعراس» وأول مجلدات الزفاف والخطوبة */
 const tile=()=>{const t=btn('📁 '+TODO+' ('+n+')',go);t.className='todoTile';t.style.cssText='border:2px solid #c25b74;font-weight:700;color:#7d1f35';return t};
 if(P.querySelector('.todoTile'))return;
 if(grp){if(grp==='زفاف'||grp==='خطوبة'){const g=P.querySelector('.grid.folders');if(g)g.prepend(tile())}return}
 for(const h of P.querySelectorAll('h3'))if(h.textContent.includes('الأعراس')){const g=h.nextElementSibling;if(g&&g.classList.contains('folders'))g.prepend(tile());break}}}
