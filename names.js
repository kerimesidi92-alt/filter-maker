/* أسماء الخانة تخص التصميم المفتوح فقط وتُحفظ معه (o.nm). الزخرفة مكان الحرفين باختيارك فقط */
const HAS=/\{[sSAFMrLwIK][12]\}|\{mr\}|\{fam\w*\}|\{afrah\w*\}|أحمد|مريم|Ahmed|Mariem|AHMED|MARIEM/;
const R1=/\{(s1|A1|F1|r1|L1|M1|w1|I1|K1)\}|أحمد|Ahmed|AHMED/,R2=/\{(s2|A2|F2|r2|L2|M2|w2|I2|K2)\}|مريم|Mariem|MARIEM/;
const isAr=t=>/[؀-ۿ]/.test(t),tokens=named;
/* زخرفتها هي الأصل لأسماء أصحابها؛ لأسماء أخرى الحرفان العاديان ما لم تختر غير ذلك */
const wantMono=()=>!!NM.mono&&(NM.useMono===true||NM.useMono!==false&&monoKey()===NM.monoFor);
const monoKey=()=>(NM.a1||'')+'|'+(NM.a2||'');
/* اسم واحد: نخفي ما يخص الاسم الثاني (دون حذفه) ليعود عند اختيار اسمين */
function single(list){const only=(o,a,b)=>o.t==='text'&&a.test(o.text)&&!b.test(o.text),pair=list.some(o=>only(o,R1,R2))&&list.some(o=>only(o,R2,R1));
 return list.map(o=>{if(o.mono)return{...o,nh:1};if(o.t!=='text')return o;let t=o.text;
  if(R1.test(t)&&R2.test(t))t=t.replace('{I1}{I2}','{I1}').replace(/\s+\|\s+\{s2\}/,'').replace(/\{[sw]2\}\s*(&|و)\s*(?=\{[sw]1\})/g,'').replace(/\s*(&|♥|\sو\s)\s*(\{s2\}|\{A2\}|MARIEM AHMED VALL|مريم|Mariem|MARIEM)/g,'');
  else if(R2.test(t)){if(pair)return{...o,nh:1};t=t.replace(/\{(s|A|F|r|L|M|w|I|K)2\}/g,'{$11}').replace('MARIEM AHMED VALL','AHMED SALEM').replace(/مريم/g,'أحمد').replace(/Mariem/g,'Ahmed').replace(/MARIEM/g,'AHMED')}
  else if(pair&&/^\s*(&|و|♥)\s*$/.test(t))return{...o,nh:1};
  return pair&&R1.test(t)?{...o,text:t,ox:o.x,x:540}:{...o,text:t}})}
/* خانة الزخرفة: حرفا الاسمين، أو زخرفتي إن اخترتها (وتبقى في تصاميمي المحفوظة ما دامت الأسماء نفسها) */
function slot(o,saved){const mine=chosenOrn();if(saved&&o.t==='img'&&!mine&&NM.useMono!==false&&monoKey()===NM.monoFor)return o;
 const[,,h]=o.mono,keep={r:o.r||0,op:o.op??1,...(o.an?{an:o.an,ad:o.ad,as:o.as}:{}),mono:o.mono};
 if(mine)return I(mine.src,o.x,o.y,Math.min(h/mine.ar,h*1.3),{...keep,color:o.color});
 const m=monoPair('{M1}','{M2}',o.x,o.y,h/200)[0];/* لا زخرفة لهذين الحرفين: يبقى المكان فارغاً بدل حروف مركبة */
 /* خانة فيها نموذج (mono[3]): تأتي مملوءة بآخر زخرفة في «زخارفي» لتحذفيها أو تبدليها */
 const demo=o.mono[3]&&NM.useMono!==false;if(demo&&MINE[0])return I(MINE[0].src,o.x,o.y,Math.min(h/MINE[0].ar,h*1.3),{...keep,color:o.color});
 return{...tokens([{...m,mono:undefined}])[0],y:o.t==='text'?o.y:m.y,...keep,color:o.color||'#ffffff',...(demo?{}:{nh:1})}}
/* keep: ما يبقى كما حُفظ — orn الزخرفة، font خطوط الأسماء */
function fresh(list,saved,keep={}){
 const back=list.map(o=>{const q={...o};if(q.nh)delete q.nh;if(q.ox!=null){q.x=q.ox;delete q.ox}
  if(q.tk&&!q.mono){q.text=q.tk;q.font=q.of||q.font;if(q.tk==='{M1}'&&q.sub!=null)q.sub='{M2}'}return q});
 return(NM.one?single(back):back).map((o,i)=>{const raw=back[i];
  if(o.mono){if(keep.orn){const q={...list[i]};if(q.t==='img')delete q.nh;return{...q,...(o.nh?{nh:1}:{})}}return{...slot(raw,saved),...(o.nh?{nh:1}:{})}}
  if(o.t!=='text')return o;
  const q=tokens([{...o}])[0];if(!HAS.test(raw.text))return q;
  const f=/\{I[12]\}/.test(raw.text)?null:isAr(q.text)?NM.fa:NM.fl;return{...q,tk:raw.text,of:raw.font,font:keep.font?list[i].font:f||raw.font}})}
named=list=>fresh(list,false);
/* تصاميم قديمة بلا علامة: نتعرف على الأسماء بمقارنتها بما تنتجه القوالب */
function oldMap(){const map={};for(const one of[false,true])for(const k in TPL){const raw=one?single(TPL[k]()):TPL[k]();for(const o of raw)if(o.t==='text'&&!o.mono&&!o.nh&&HAS.test(o.text)){const shown=tokens([o])[0].text;if(shown!==o.text)map[shown]={tk:o.text,of:o.font}}}return map}
function tag(list,map){return list.map(o=>{if(o.mono||o.tk)return o;if(o.t==='text'&&map[o.text])return{...o,...map[o.text]};if(NM.mono&&o.src===NM.mono)return{...o,mono:[o.x,o.y,o.size*NM.monoAR]};return o})}
/* مرة واحدة: علّمي الأسماء داخل المحفوظات دون تغيير شكلها */
async function upgradeNames(){NM=await kget('names')||NM;
 if(NM.v3&&!NM.v4){delete NM.useMono;NM.v4=1;await kset('names',NM);if(items.some(o=>o.mono)){items=fresh(items,true);done();await load()}panel();return}
 if(NM.v3)return;const map=oldMap(),list=await userDesigns();
 if(list.length&&!await kset('designs',list.map(d=>({...d,items:tag(d.items,map)}))))return;
 items=tag(items,map);NM={...NM,v3:1,v4:1,monoFor:monoKey()};delete NM.useMono;await kset('names',NM);panel()}
/* كل تصميم يحمل أسماءه الخاصة؛ أسماؤك الأصلية (NM) لا تتغير */
const own=list=>list.find(o=>o.nm)?.nm;
const _fresh=fresh;fresh=function(list,saved,keep){const mine=own(list);if(!mine)return _fresh(list,saved,keep);
 const all=NM;NM={...all,...mine};try{return _fresh(list,saved,keep).map(o=>o.tk||o.mono?{...o,nm:mine}:o)}finally{NM=all}};
const here=()=>({...NM,...own(items)});
let saving=0;
function setNames(next){const mine={...own(items),...next};clearTimeout(saving);saving=setTimeout(done,400);
 /* الزخرفة لا تتبدل إلا إذا غيّرتِ الأسماء أو اختيار الزخرفة */
 items=items.map((o,i)=>i?{...o,nm:undefined}:{...o,nm:mine});
 items=fresh(items,true,{orn:!['a1','a2','useMono'].some(k=>k in next),font:!('fa'in next||'fl'in next)});if(sel)sel=null;load()}
const _one2=one;one=function(g,o){if(!o.nh)_one2(g,o)};
const _box2=box;box=function(o){return o.nh?[0,0]:_box2(o)};
const _panelN=panel;panel=function(){_panelN();if(sel||tab!=='names')return;const P=$('panel');
 const stale=[...P.children].find(n=>n.tagName==='H3'&&n.textContent.startsWith('أسماء القوالب'));if(stale){while(stale.nextSibling)stale.nextSibling.remove();stale.remove()}
 const SAMPLE={a1:'أحمد',s1:'Ahmed',f1:'AHMED SALEM',a2:'مريم',s2:'Mariem',f2:'MARIEM AHMED VALL'};
 const field=(key,label)=>{const i=el('input',{className:'f',value:here()[key]??SAMPLE[key],onfocus:()=>setTimeout(()=>i.select()),placeholder:label,ariaLabel:label,dir:'auto'});i.dataset.key=key;i.oninput=()=>setNames({[key]:i.value.trim()});return i};
 const first=el('div',{},el('h3',{},''),field('a1','الاسم بالعربية (مع اللقب)'),field('s1','الاسم بالفرنسية'),field('f1','الاسم الكامل بالفرنسية'));
 const second=el('div',{},el('h3',{},'الاسم الثاني (العروس)'),field('a2','الاسم بالعربية (مع اللقب)'),field('s2','الاسم بالفرنسية'),field('f2','الاسم الكامل بالفرنسية'));
 const b2=el('button',{},'اسمان (زفاف وخطوبة)'),b1=el('button',{},'اسم واحد (تخرج وغيره)'),ml=el('button',{},'بلا زخرفة'),mb=el('button',{},'زخرفة الحرفين (من «زخارفي»)'),mrow=el('div',{className:'row'},el('small',{},'في وسط بعض القوالب مكان للزخرفة، ماذا تضعين فيه؟'),ml,mb);
 const show=()=>{const v=here();b1.className=v.one?'p':'';b2.className=v.one?'':'p';second.style.display=v.one?'none':'';first.firstChild.textContent=v.one?'الاسم':'الاسم الأول (العريس)';ml.className=v.useMono===false?'p':'';mb.className=v.useMono===false?'':'p';mrow.style.display=v.one?'none':''};
 b1.onclick=()=>{setNames({one:true});show()};b2.onclick=()=>{setNames({one:false});show()};ml.onclick=()=>{setNames({useMono:false});show()};mb.onclick=()=>{setNames({useMono:undefined});show()};
 const pick=(key,list,label)=>{const s=el('select',{className:'f',ariaLabel:label},el('option',{value:''},label+': كما في القالب'),...list.map(f=>el('option',{value:f},f)));s.value=here()[key]||'';s.dataset.key=key;s.onchange=()=>setNames({[key]:s.value});return s};
 const card=el('div',{},el('h3',{},'👰 أسماء هذا التصميم'),el('p',{},'تتغير وأنت تكتبين في التصميم المفتوح فقط، ولا تمس غيره.'),el('div',{className:'row'},b2,b1),first,second,el('h3',{},'الخط، ومكان الحرفين'),pick('fa',AR,'خط الأسماء العربية'),pick('fl',LA,'خط الأسماء الفرنسية'),mrow);
 show();P.firstElementChild.after(card);
 const rest=[];while(card.nextSibling){rest.push(card.nextSibling);card.nextSibling.remove()}
 const link=rest.find(n=>n.tagName==='INPUT'&&n.value==='و');if(link)link.after(el('div',{className:'row'},...['و','&','♥','+'].map(v=>btn(v,()=>link.value=v))));
 P.append(fold('newnames','➕ أضيفي أسماء ككتابة جديدة (اختياري)',...rest))};
