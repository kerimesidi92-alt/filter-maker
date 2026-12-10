/* مكان الأسماء: تغيير الأسماء يغيّر كل القوالب والتصاميم المحفوظة، باسم واحد أو اسمين */
const HAS=/\{[sSAFMrL][12]\}|\{mr\}|\{fam\w*\}|\{afrah\w*\}|أحمد|مريم|Ahmed|Mariem|AHMED|MARIEM/;
const R1=/\{(s1|A1|F1|r1|L1|M1)\}|أحمد|Ahmed|AHMED/,R2=/\{(s2|A2|F2|r2|L2|M2)\}|مريم|Mariem|MARIEM/;
const isAr=t=>/[؀-ۿ]/.test(t),tokens=named;
const wantMono=()=>!!NM.mono&&NM.useMono!==false;
function single(list){const only=(o,a,b)=>o.t==='text'&&a.test(o.text)&&!b.test(o.text),pair=list.some(o=>only(o,R1,R2))&&list.some(o=>only(o,R2,R1)),out=[];
 for(const o of list){if(o.mono)continue;if(o.t!=='text'){out.push(o);continue}let t=o.text;
  if(R1.test(t)&&R2.test(t))t=t.replace(/\s*(&|♥|\sو\s)\s*(\{s2\}|\{A2\}|MARIEM AHMED VALL|مريم|Mariem|MARIEM)/g,'');
  else if(R2.test(t)){if(pair)continue;t=t.replace(/\{(s|A|F|r|L|M)2\}/g,'{$11}').replace('MARIEM AHMED VALL','AHMED SALEM').replace(/مريم/g,'أحمد').replace(/Mariem/g,'Ahmed').replace(/MARIEM/g,'AHMED')}
  else if(pair&&/^\s*(&|و|♥)\s*$/.test(t))continue;
  out.push({...o,text:t,...(pair&&R1.test(t)?{x:540}:{})})}
 return out}
named=list=>{if(NM.one)list=single(list);
 const out=tokens(list.map(o=>o.mono&&!wantMono()?{...o,mono:undefined}:o));
 return out.map((o,i)=>{const raw=list[i];
  if(raw.mono)return wantMono()?{...o,mono:raw.mono}:{...o,mono:raw.mono,tk:raw.text,of:raw.font};
  if(raw.t==='text'&&HAS.test(raw.text)){const f=isAr(o.text)?NM.fa:NM.fl;return{...o,tk:raw.text,of:raw.font,...(f?{font:f}:{})}}
  return o})};
/* تصاميم قديمة بلا علامة: نتعرف على الأسماء بمقارنتها بما تنتجه القوالب بالأسماء السابقة */
function oldMap(){const map={},keep=NM;for(const one of[false,true]){NM={...keep,one};for(const k in TPL){const raw=one?single(TPL[k]()):TPL[k]();for(const o of raw)if(o.t==='text'&&!o.mono&&HAS.test(o.text)){const shown=tokens([o])[0].text;if(shown!==o.text)map[shown]={tk:o.text,of:o.font}}}}NM=keep;return map}
function tag(list,map,old){return list.map(o=>{if(o.mono||o.tk)return o;if(o.t==='text'&&map[o.text])return{...o,...map[o.text]};if(old.mono&&o.src===old.mono)return{...o,mono:[o.x,o.y,o.size*old.monoAR]};return o})}
function renamed(list){return list.map(o=>{
 if(o.mono){const[,,h]=o.mono,keep={color:o.color||'#ffffff',...(o.an?{an:o.an,ad:o.ad,as:o.as}:{}),mono:[o.x,o.y,h]};
  if(wantMono())return o.t==='img'?{...o,src:NM.mono,size:h/NM.monoAR,mono:keep.mono}:I(NM.mono,o.x,o.y,h/NM.monoAR,keep);
  const m=monoPair('{M1}','{M2}',o.x,o.y,h/200)[0];return{...tokens([m])[0],...keep,tk:'{M1}',of:'Amiri'}}
 if(!o.tk||o.t!=='text')return o;const t=tokens([{t:'text',text:o.tk}])[0].text,f=isAr(t)?NM.fa:NM.fl;
 return{...o,text:t,font:f||o.of||o.font,...(o.tk==='{M1}'&&o.sub!=null?{sub:TOKEN['{M2}']()}:{})}})}
async function saveNames(next){const old={...NM},map=oldMap();NM={...NM,...next};await kset('names',NM);
 const list=await userDesigns();await kset('designs',list.map(d=>({...d,items:renamed(tag(d.items,map,old))})));
 items=renamed(tag(items,map,old));done();await load();return list.length}
const _panelN=panel;panel=function(){_panelN();if(sel||tab!=='names')return;const P=$('panel');
 const stale=[...P.children].find(n=>n.tagName==='H3'&&n.textContent.startsWith('أسماء القوالب'));if(stale){while(stale.nextSibling)stale.nextSibling.remove();stale.remove()}
 let one=!!NM.one,mono=NM.useMono!==false;
 const field=(key,label)=>{const i=el('input',{className:'f',value:NM[key]||'',placeholder:label,ariaLabel:label,dir:'auto'});i.dataset.key=key;return i};
 const first=el('div',{},el('h3',{},''),field('a1','الاسم بالعربية (مع اللقب)'),field('s1','الاسم بالفرنسية'),field('f1','الاسم الكامل بالفرنسية'));
 const second=el('div',{},el('h3',{},'الاسم الثاني (العروس)'),field('a2','الاسم بالعربية (مع اللقب)'),field('s2','الاسم بالفرنسية'),field('f2','الاسم الكامل بالفرنسية'));
 const b2=el('button',{},'اسمان (زفاف وخطوبة)'),b1=el('button',{},'اسم واحد (تخرج وغيره)');
 const mb=el('button',{},'زخرفتي مكان الحرفين');
 const show=()=>{b1.className=one?'p':'';b2.className=one?'':'p';second.style.display=one?'none':'';first.firstChild.textContent=one?'الاسم':'الاسم الأول (العريس)';mb.className=mono?'p':'';mb.style.display=NM.mono&&!one?'':'none'};
 b1.onclick=()=>{one=true;show()};b2.onclick=()=>{one=false;show()};mb.onclick=()=>{mono=!mono;show()};
 const pick=(key,list,label)=>{const s=el('select',{className:'f',ariaLabel:label},el('option',{value:''},label+': كما في القالب'),...list.map(f=>el('option',{value:f},f)));s.value=NM[key]||'';s.dataset.key=key;return s};
 const fa=pick('fa',AR,'خط الأسماء العربية'),fl=pick('fl',LA,'خط الأسماء الفرنسية');
 const status=el('p',{role:'status'}),go=el('button',{className:'p'},'✓ احفظي وغيّري كل التصاميم');
 go.onclick=async()=>{const next={one,useMono:mono};for(const i of card.querySelectorAll('[data-key]'))next[i.dataset.key]=i.value.trim();status.textContent='جار التغيير…';const n=await saveNames(next);status.textContent='✓ تغيرت الأسماء في كل القوالب وفي '+n+' تصميماً محفوظاً.'};
 const card=el('div',{},el('h3',{},'👰 أسماء كل التصاميم'),el('div',{className:'row'},b2,b1),first,second,el('h3',{},'الخط والزخرفة'),fa,fl,el('div',{className:'row'},mb),el('div',{className:'row'},go),status);
 show();P.firstElementChild.after(card)};
