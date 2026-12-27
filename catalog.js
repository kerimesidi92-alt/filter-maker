/* كتالوج الزبائن: رابط لمناسبة واحدة، فيه صور صغيرة عليها علامة، والزبون يختار فيصلك طلبه على واتساب.
   لا يغيّر شيئاً في تصاميمك: يقرأ المجلد المفتوح فقط، ويضع نسخ العرض في Firebase (catalogs). */
(()=>{
const BASE=window.CAT_BASE||'https://www.gstatic.com/firebasejs/13.5.0/firebase-';
/* روابطك الخاصة على qaaty.com/c (دون اسم حساب GitHub) */
const PAGE=window.CAT_BASE?location.origin+location.pathname.replace(/[^/]*$/,'')+'c.html?demo#':'https://qaaty.com/c/#';
const BIZPAGE=window.CAT_BASE?PAGE.replace('c.html?demo#','k-test.html?demo#'):'https://lamsakhasa.com/k/#',pageFor=biz=>biz?BIZPAGE:PAGE;
/* كتالوج الشركاء (كل التصاميم معاً، للمشاهدة فقط) على صفحة المشروع */
const ALLPAGE='https://lamsakhasa.com/k/#';
const W=432,H=768;
const cnt=n=>n===1?'تصميم واحد':n===2?'تصميمان':n>=3&&n<=10?n+' تصاميم':n+' تصميماً';
let FB=null;
async function fb(){if(FB)return FB;const[app,auth,fs]=await Promise.all(['app','auth','firestore-lite'].map(n=>import(BASE+n+'.js')));
 if(window.CAT_BASE&&!app.getApps().length)app.initializeApp({});
 for(let i=0;i<100&&!app.getApps().length;i++)await new Promise(r=>setTimeout(r,100));
 const a0=app.getApps()[0];if(!a0)throw new Error('no app');FB={fs,db:fs.getFirestore(a0),auth:auth.getAuth(a0)};return FB}
const me=async()=>{try{const f=await fb();if(f.auth.authStateReady)await f.auth.authStateReady();return f.auth.currentUser}catch(e){return null}};

/* الإعدادات: اسم المتجر ورقما واتساب */
const getSet=async()=>({brand:'',waApp:'',waMe:'',...(await kget('catset')||{})});
const digits=v=>{let d=String(v||'').replace(/[^\d]/g,'');if(d.length===8)return'222'+d;return d.replace(/^00/,'')};

/* النافذة */
const css=`#catS{display:none;position:fixed;inset:0;z-index:120;background:#fbf7f5;overflow:auto;padding:14px 14px 40px;color:#3b2a30;touch-action:pan-y}
#catS *{touch-action:pan-y}#catS .in{max-width:560px;margin:auto}#catS h2{font-size:18px;margin:6px 0 12px}#catS h3{font-size:14px;color:#9a7a83;margin:16px 0 6px}
#catS label{display:block;font-size:13px;margin:10px 0 2px;color:#6b5560}#catS .note{font-size:13px;color:#7a6570;line-height:1.7;margin:6px 0}
#catS .card{background:#fff;border:1px solid #ead9de;border-radius:14px;padding:12px;margin:10px 0}
#catS .pick{display:flex;gap:8px;flex-wrap:wrap}#catS .pick button{flex:1;min-width:120px}
#catS .link{direction:ltr;font-size:13px;word-break:break-all;background:#fbf2f4;border-radius:10px;padding:8px;margin:8px 0;-webkit-user-select:text;user-select:text}
#catS textarea.rules{direction:ltr;font:12px ui-monospace,monospace;height:220px;background:#fbf2f4}
#catS .bar{height:8px;background:#f1e3e7;border-radius:6px;overflow:hidden;margin:10px 0}#catS .bar i{display:block;height:100%;width:0;background:#c25b74;transition:width .2s}
#catS .prev{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:8px;margin-top:8px}#catS .prev canvas{width:100%;border-radius:8px}
#catS .off{opacity:.55}#catS .err{color:#b0304f}
#catS.biz{background:#fff;color:#16264a;font-family:Almarai,system-ui,sans-serif}#catS.biz h3,#catS.biz label,#catS.biz .note{color:#5a6584}#catS.biz .err{color:#b0304f}
#catS.biz .card{border-color:#e8dcc0}#catS.biz button{background:#fff;color:#16264a;border-color:#d9cfb6}#catS.biz button.on{background:#16264a;color:#fff;border-color:#16264a}
#catS.biz button.p{background:linear-gradient(90deg,#d6b568,#e8c77a);color:#16264a;border-color:#d6b568}#catS.biz .link{background:#f7f3ea}#catS.biz .bar{background:#efe7d4}#catS.biz .bar i{background:#d6b568}
#catS .pv{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px}#catS .pv div{text-align:center;font-weight:700}#catS .pv img{width:100%;border-radius:8px;display:block;margin-top:4px}`;
document.head.append(el('style',{textContent:css}));
const S=el('div',{id:'catS'}),IN=el('div',{className:'in'});S.append(IN);document.body.append(S);
/* تبويبان في أعلى التطبيق: التطبيق، والكتالوج والصور */
document.head.append(el('style',{textContent:`#catTabs{display:flex;gap:0;background:#fff;border-bottom:1px solid #eee0e4;position:relative;z-index:121;flex:none}
#catTabs button{flex:1;border:0;border-radius:0;background:none;padding:11px 6px;font-size:14px;color:#7a6570;border-bottom:3px solid transparent;box-shadow:none}
#catTabs button.on{color:#3b2a30;font-weight:700;border-bottom-color:#c25b74}
.catPair{display:flex;gap:6px;flex-wrap:nowrap;max-width:440px}.catPair button{flex:1 1 0;min-width:0;white-space:nowrap;padding:8px 6px;font-size:13px;overflow:hidden;text-overflow:ellipsis}
#sheet,#panel.all{top:var(--catTabsH,0px)!important;bottom:0!important;height:auto!important}
#cal,#mono{top:var(--catTabsH,0px)!important;bottom:0!important;height:calc(100% - var(--catTabsH,0px))!important}`}));
const TABS=el('div',{id:'catTabs',role:'tablist'}),tApp=el('button',{role:'tab',textContent:'التطبيق'}),tCat=el('button',{role:'tab',textContent:'الكتالوج والصور للزبائن'});
TABS.append(tApp,tCat);const APP=document.getElementById('app');if(APP)APP.prepend(TABS);
const tabsH=()=>{if(APP)document.documentElement.style.setProperty('--catTabsH',Math.max(0,TABS.getBoundingClientRect().bottom)+'px')};addEventListener('resize',tabsH);setTimeout(tabsH,300);
const syncTabs=()=>{tabsH();const c=S.style.display==='block';tApp.className=c?'':'on';tCat.className=c?'on':'';tApp.setAttribute('aria-selected',!c);tCat.setAttribute('aria-selected',c);S.style.top=APP?TABS.getBoundingClientRect().bottom+'px':'0'};
/* «رجوع» يعيد إلى الشاشة السابقة، لا إلى التطبيق */
let STK=[];const cur=()=>({nodes:[...IN.childNodes],biz:S.classList.contains('biz'),top:S.scrollTop});
const setBiz=v=>S.classList.toggle('biz',!!v);
const open=(...kids)=>{if(S.style.display==='block'&&IN.childNodes.length&&!IN.dataset.tmp)STK.push(cur());delete IN.dataset.tmp;IN.textContent='';IN.append(...kids);S.style.display='block';S.scrollTop=0;syncTabs()};
const loading=(t,biz)=>{if(S.style.display==='block'&&IN.childNodes.length&&!IN.dataset.tmp)STK.push(cur());IN.textContent='';IN.dataset.tmp='1';setBiz(biz);IN.append(el('p',{className:'note'},t||'جار التحميل...'));S.style.display='block';syncTabs()};
const close=()=>{S.style.display='none';IN.textContent='';delete IN.dataset.tmp;STK=[];setBiz(false);syncTabs()};
const goBack=()=>{const p=STK.pop();if(!p){close();return}delete IN.dataset.tmp;IN.textContent='';IN.append(...p.nodes);setBiz(p.biz);S.style.display='block';S.scrollTop=p.top||0;syncTabs()};
tApp.onclick=()=>close();tCat.onclick=()=>hub();addEventListener('resize',()=>{if(S.style.display==='block')syncTabs()});syncTabs();
document.head.append(el('style',{textContent:'#catS .fpk{display:flex;flex-direction:column;gap:6px;margin:8px 0}#catS .fpk button{width:100%;text-align:start;padding:12px 14px;border-radius:12px;border:2px solid #ead9de;background:#fff;font-size:15px;color:inherit;touch-action:manipulation}#catS .fpk button.on{border-color:#c45b78;background:#fbe9ed;font-weight:700;color:#3b2a30}#catS .fpk button.on::after{content:"  محدد";font-size:12px;color:#c45b78}#catS.biz .fpk button,#catS.biz .fpk button.on{color:#16264a}#catS.biz .fpk button.on{border-color:#16264a;background:#f4efe2}#catS.biz .fpk button.on::after{color:#16264a}'}));
const back=(fn)=>row(btn('رجوع',fn||goBack));
/* «تم» يرجع مباشرة إلى بداية تبويب «الكتالوج والصور للزبائن» */
const doneRow=()=>{const r=row(btn('تم',()=>hub(),'p'));r.style.marginTop='14px';r.firstChild.style.minWidth='160px';return r};
const field=(label,value,ph,type='text')=>{const i=el('input',{className:'f',value:value||'',placeholder:ph||'',type,dir:'auto'});return[el('label',{},label),i]};

/* اسم المناسبة من اسم المجلد */
const niceName=f=>f.replace(/ › الكل$/,'').replace(/ › /g,' - ');

/* أسماء الكتالوج وصور الإرسال (التصميم في التطبيق لا يتغير):
   زفاف وخطوبة: العروس «خداجة محمد» / Khadaje Mouhamed، والعريس «داه سيدي» / Dah Sidi، بنفس لغة الكتابة الأصلية.
   الحنة: «فلانة» كما كانت. باقي المجلدات (مواليد، تخرج...): الأسماء الأصلية كما هي */
const ANON={a1:'فلان',a2:'فلانة',s1:'فلان',s2:'فلانة',f1:'فلان فلان فلان',f2:'فلانة فلان فلان'};
/* الكتالوج والصور يأخذان أسماء التطبيق المختارة الآن في «الأسماء» كما هي */
const COUPLE={get a1(){return NM.a1},get a2(){return NM.a2},get s1(){return NM.s1},get s2(){return NM.s2},get f1(){return NM.f1},get f2(){return NM.f2}};
const _w=(a,f,s)=>{const A=String(a||'').trim().split(/\s+/),L=String(f||'').trim().split(/\s+/);return{ar:[A[0]||'',A.slice(1).join(' ')],la:[s||title(L[0]||''),title(L.slice(1).join(' '))]}};
const CW={get m(){return _w(NM.a1,NM.f1,NM.s1)},get f(){return _w(NM.a2,NM.f2,NM.s2)}};
const EXTRA=[['MARYAM','f'],['مريم','f']];
/* أسماء نساء كأمثلة في تصاميم الحنة: تصير «فلانة» في الكتالوج كما في النسخ التي وافقتِ عليها */
const HENNA_F=['خديجة','فاطمة','عيشة','عائشة','آمنة','امنة','زينب','سلمى','خولة','سعاد','مريم','Fatima','Aicha','Khadija','Amina','Zeinab','Salma','Khawla','Maryam','Khadaje','Kadaje'];
const STOP=new Set(['ولد','بنت','بن','ال','و','ould','mint','ben','bint','el','al','de','the','and','mr','mrs']);
const kindOf=f=>{f=String(f||'');return /^(زفاف|خطوبة|ذكرى الزواج|الرجوع)/.test(f)?'couple':/حن/.test(f)?'henna':'full'};
const isAr=w=>/[\u0600-\u06ff]/.test(w);
/* كل كلمة من الأسماء الحقيقية: لمن هي (m/f)، وهل هي الاسم الأول */
function realNames(nm){const out=[];for(const[k,v]of Object.entries(nm||{})){if(typeof v!=='string'||!/[12]$/.test(k)||/^(data:|https?:)/.test(v))continue;
  const who=/2$/.test(k)?'f':'m';v.replace(/ـ/g,'').split(/[\s&,.|]+/).filter(w=>w.length>=2&&!STOP.has(w.toLowerCase())).forEach((w,i)=>out.push([w,who,i===0]))}
 for(const[w,who]of EXTRA)out.push([w,who,true]);
 const seen=new Map();for(const r of out){const l=r[0].toLowerCase();if(!seen.has(l)||(r[2]&&!seen.get(l)[2]))seen.set(l,r)}
 return[...seen.values()].sort((a,b)=>b[0].length-a[0].length)}
const caseLike=(src,rep)=>isAr(rep)?rep:src===src.toUpperCase()&&src!==src.toLowerCase()?rep.toUpperCase():src===src.toLowerCase()?rep.toLowerCase():rep;
const pat=w=>[...w].map(c=>c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join(isAr(w)?'ـ*':'');
function scrub(list,names,kind){if(!names.length)return list;
 return list.map(o=>{if(o.t!=='text'||o.mono||typeof o.text!=='string')return o;let t=o.text;
  /* سطر اسم الحنة بالحروف اللاتينية (Henna of X / X Thenat) يصير «فلانة اتحنات» كما في النسخ التي وافقتِ عليها */
  if(kind==='henna')for(const w of HENNA_F)t=t.replace(new RegExp('(^|[^\\p{L}])('+pat(w)+')(?=$|[^\\p{L}])','giu'),(m,a)=>a+'فلانة');
  if(kind==='henna'&&/^\s*(henna\s+of\s+\p{L}+|\p{L}+\s+t(h|e)h?e?nat)\s*$/iu.test(t))return{...o,text:'فلانة اتحنات'};
  for(const[w,who,first]of names)t=t.replace(new RegExp('(^|[^\\p{L}])('+pat(w)+')(?=$|[^\\p{L}])','giu'),(m,a,hit)=>{
   if(kind==='henna')return a+(who==='f'?'فلانة':'فلان');const set=CW[who][isAr(hit)?'ar':'la'];return a+caseLike(hit,first?set[0]:set[1])});
  if(kind==='couple')for(const who of['m','f'])for(const sc of['ar','la']){const fa=CW[who][sc][1];t=t.replace(new RegExp('('+fa+')(\\s+'+fa+')+','giu'),'$1')}
  return t===o.text?o:{...o,text:t}})}
/* توازن الاسمين في التصميم الواحد، لكل لغة وحدها: إن ظهر اسم المرأة الأول فقط، يظهر اسم الرجل الأول فقط؛
   وإن ظهر اسمها كاملاً، يظهر اسمه كاملاً. «Mr & Mrs» تبقى باسم الرجل الثاني. */
function balance(list){const T=list.filter(o=>o.t==='text'&&!o.mono&&typeof o.text==='string');if(!T.length)return list;
 const B='(^|[^\\p{L}])',E='(?=$|[^\\p{L}])',rx=(...w)=>new RegExp(B+w.map(x=>'('+pat(x)+')').join('(\\s+)')+E,'giu');
 let out=list;
 for(const sc of['ar','la']){const[m1,m2]=CW.m[sc],[f1,f2]=CW.f[sc],all=out.filter(o=>o.t==='text'&&!o.mono&&typeof o.text==='string').map(o=>o.text).join('\n');
  const has=r=>{r.lastIndex=0;return r.test(all)},mFull=has(rx(m1,m2)),fFull=has(rx(f1,f2)),mAny=has(rx(m1)),fAny=has(rx(f1));
  let fix=null;
  if(mFull&&fAny&&!fFull)fix=t=>t.replace(rx(m1,m2),(m,a,x)=>a+x);
  else if(fFull&&mAny&&!mFull)fix=t=>t.replace(new RegExp(B+'('+pat(m1)+')'+E+'(?!\\s+'+pat(m2)+')','giu'),(m,a,x)=>a+x+' '+caseLike(x,m2));
  if(fix)out=out.map(o=>o.t!=='text'||o.mono||typeof o.text!=='string'?o:(t=>t===o.text?o:{...o,text:t})(fix(o.text)))}
 return out}
window.__catBalance=balance;
/* الحروف الكبيرة (الأحرف الأولى والمونوغرام) تبقى كما في التصميم */
const KEEP=['{I1}','{I2}','{M1}','{M2}','{L1}','{L2}'];
/* باقي المجلدات: الاسم الأول يبقى، والاسم الكامل (أكثر من كلمة) يصير «داه سيدي» / «خداجة محمد» */
function fullOnly(list,nm){const ph=[];for(const k of['a1','a2','f1','f2']){const v=String(nm[k]||'').replace(/ـ/g,'').trim();if(v.split(/\s+/).length>1)ph.push([v,COUPLE[k]])}
 ph.sort((a,b)=>b[0].length-a[0].length);if(!ph.length)return list;
 return list.map(o=>{if(o.t!=='text'||o.mono||typeof o.text!=='string')return o;let t=o.text;
  for(const[v,rep]of ph)t=t.replace(new RegExp('(^|[^\\p{L}])('+v.split(/\s+/).map(pat).join('\\s+')+')(?=$|[^\\p{L}])','giu'),(m,a,hit)=>a+(isAr(rep)?rep:hit===hit.toUpperCase()?rep.toUpperCase():hit===hit.toLowerCase()?rep.toLowerCase():title(rep)));
  return t===o.text?o:{...o,text:t}})}
function anon(list,folder){const kind=kindOf(folder);
 if(kind==='full'){const all=NM,keep={};for(const k of KEEP)try{const v=TOKEN[k]();keep[k]=TOKEN[k];TOKEN[k]=()=>v}catch(e){}
  const ov={};for(const k of['a1','a2','f1','f2'])if(String(all[k]||'').trim().split(/\s+/).length>1)ov[k]=COUPLE[k];
  NM={...all,...ov};try{return fullOnly(fresh(list.map(o=>{if(!o.nm)return o;const q={...o};delete q.nm;return q}),true,{orn:true}),all)}catch(e){return fullOnly(list,all)}finally{NM=all;Object.assign(TOKEN,keep)}}
 const clean=list.map(o=>{if(!o.nm)return o;const q={...o};delete q.nm;return q}),all=NM,names=kind==='couple'?[]:realNames({...all,...Object.assign({},...list.map(o=>o.nm||{}))});
 const keep={};for(const k of KEEP)try{const v=TOKEN[k]();keep[k]=TOKEN[k];TOKEN[k]=()=>v}catch(e){}
 NM={...all,...(kind==='couple'?{}:ANON)};const fin=l=>kind==='couple'?balance(l):l;try{return fin(scrub(fresh(clean,true,{orn:true}),names,kind))}catch(e){return fin(scrub(list,names,kind))}finally{NM=all;Object.assign(TOKEN,keep)}}
window.__catAnon=anon;
/* صورة العرض: صغيرة، على خلفية داكنة، وعليها علامة مائية في كل مكان */
async function preview(list,brand,tel,clean){await prepare(list);const t=el('canvas',{width:W,height:H}),g=t.getContext('2d');
 g.fillStyle='#000';g.fillRect(0,0,W,H);
 g.save();g.scale(W/1080,H/1920);list.forEach(o=>{try{one(g,o)}catch(e){}});g.restore();
 if(!clean)wmark(g,W,H,[tel,brand].filter(Boolean));return t}
/* علامة صغيرة متكررة: الرقم واسم المشروع، كل قطعة تُرسم وحدها حتى تبقى الأرقام بترتيبها */
function wmark(g,w,h,parts){if(!parts.length)parts=['للعرض فقط'];g.save();g.translate(w/2,h/2);g.rotate(-Math.PI/6);
 g.fillStyle='rgba(255,255,255,.22)';g.font='600 '+Math.max(7,w*.044)+'px Almarai,system-ui,sans-serif';g.textBaseline='middle';
 const ar=p=>/[\u0600-\u06ff]/.test(p),gap=w*.09,ws=parts.map(p=>{g.direction=ar(p)?'rtl':'ltr';return g.measureText(p).width}),step=h*.096,L=h*1.2;
 for(let i=0,yy=-h;yy<=h;i++,yy+=step){let xx=-L+(i%2)*w*.14,k=0;while(xx<L){const p=parts[k%parts.length],pw=ws[k%parts.length];
   if(ar(p)){g.direction='rtl';g.textAlign='right';g.fillText(p,xx+pw,yy)}else{g.direction='ltr';g.textAlign='left';g.fillText(p,xx,yy)}xx+=pw+gap;k++}}
 g.restore()}

/* التصاميم الظاهرة الآن في المجلد المفتوح، بنفس الترتيب والأرقام */
async function shown(){const cards=[...document.querySelectorAll('#panel .des > div')].filter(d=>d.querySelector('button')?.list);
 const mine=await userDesigns(),byKey=new Map();
 for(const d of mine){try{byKey.set(JSON.stringify(fresh(d.items,true,{orn:true,font:true})),d)}catch(e){}}
 return cards.map((d,i)=>{const hold=d.querySelector('button'),list=hold.list,num=d.querySelector('.num,input[type=number]'),k=JSON.stringify(list),own=byKey.get(k);
  return{list,no:num?(num.value||num.textContent):String(i+1),label:hold.ariaLabel||'',ref:own?{id:own.id,folder:own.folder}:{key:hold.ariaLabel||'',folder}}})}

/* تصاميم مجلد من البيانات مباشرة (للمناسبة كاملة بمجلداتها) */
async function folderCards(f,my0,hid0){const my=my0||await userDesigns(),hid=hid0||await hiddenB(),B=BUILT[f]||[];
 const saved=my.filter(d=>d.folder===f).reverse();if(saved.length&&saved.every(d=>d.n))saved.sort((a,b)=>a.n-b.n);
 const out=saved.map((d,i)=>({list:fresh(d.items,true,{orn:true,font:true}),no:String(d.n||B.length+i+1),ref:{id:d.id,folder:d.folder}}));
 for(const k of B.filter(k=>!hid.includes(k)))out.push({list:tpl(k),no:String(B.indexOf(k)+1),ref:{key:k,folder:f}});
 return out}
function addGroupButton(){if(!grp||folder||document.getElementById('catG')||document.querySelector('#panel .des'))return;
 const back_=[...document.querySelectorAll('#panel button')].find(b=>b.textContent.includes('المجلدات'));if(!back_)return;
 const box=catRows(grp,'كل مجلدات '+grp);box.id='catG';back_.parentNode.after(box)}
/* زرّان للمشروع وزرّان لك، كلٌّ في سطر بلونه */
function catRows(g,what){const pair=(t,a,b)=>{const w=el('div',{},el('b',{},t),el('div',{className:'catPair'},a,b));return w};
 const r1=pair('لمسة خاصة',btn('صور المشروع',()=>photoSheet(g,true)),btn('كتالوج المشروع',()=>makeSheet(g,'app'))),
  r2=pair('خاص بي',btn('صوري الخاصة',()=>photoSheet(g,false)),btn('كتالوجي الخاص',()=>makeSheet(g,'me')));
 r1.style.cssText='background:#f4efe2;border-radius:14px;padding:6px 10px 8px;color:#16264a;margin:4px 0';r2.style.cssText='background:#fbe9ed;border-radius:14px;padding:6px 10px 8px;color:#7a2f43;margin:4px 0';
 for(const r of[r1,r2]){r.firstChild.style.cssText='display:block;font-size:13px;margin-bottom:4px';r.querySelectorAll('button').forEach(b=>b.style.background='#fff')}
 const d=el('div',{},el('p',{style:'margin:8px 0 2px;font-size:13px;color:#9a7a83'},'للزبائن ('+what+'):'),r1,r2);return d}
/* زر في كل مجلد */
function addButton(){const des=document.querySelector('#panel .des');if(!des||document.getElementById('catB'))return;
 const rowEl=des.parentNode&&[...des.parentNode.children].find(e=>e.classList&&e.classList.contains('row'));if(!rowEl)return;
 const box=catRows(undefined,'هذا المجلد');box.id='catB';rowEl.after(box)}
function addListButton(){return;const P=$('panel'),inp=P.querySelector('input[placeholder="اسم مجلد جديد"]');if(!inp||document.getElementById('catL'))return;
 const b=btn('الكتالوج والصور للزبائن',()=>hub());b.id='catL';const r=row(b);r.style.marginTop='10px';inp.parentNode.append(r)}
new MutationObserver(()=>{addButton();addListButton();addGroupButton()}).observe($('panel'),{childList:true,subtree:true});

/* صنع رابط */
async function gather(g){const f=g||folder;let secs=[];
 if(g){const hid=await hiddenB(),my=await userDesigns(),fol=[...new Set([...FOLDERS,...await userFolders()])];
  for(const k of fol.filter(k=>k.startsWith(g+' › ')&&!isAllF(k)&&!hid.includes('#folder:'+k))){const cards=await folderCards(k,my,hid);if(cards.length)secs.push({name:k.slice(g.length+3),cards,on:true})}
  if(!secs.length){const cards=await folderCards(g,my,hid);if(cards.length)secs.push({name:g,cards,on:true})}}
 else secs=[{name:niceName(f),cards:await shown(),on:true}];
 return secs.filter(x=>x.cards.length)}
const folderPicks=(secs,onChange,label)=>{if(secs.length<2)return'';const boxes=[],all=v=>{secs.forEach((x,i)=>{x.on=v;boxes[i].checked=v});onChange()};
 return el('div',{},el('label',{},label),el('div',{className:'pick'},btn('تحديد الكل',()=>all(true)),btn('إلغاء تحديد الكل',()=>all(false))),el('div',{className:'fpk'},...secs.map(x=>{const b=el('button',{type:'button'},x.name+' ('+x.cards.length+')');b.checked=x.on;
   const paint=()=>{b.className=x.on?'on':'';b.setAttribute('aria-pressed',x.on?'true':'false')};b.onclick=()=>{x.on=!x.on;b.checked=x.on;paint();onChange()};
   Object.defineProperty(b,'checked',{get:()=>x.on,set:v=>{x.on=!!v;paint()},configurable:true});paint();boxes.push(b);return b})))};
async function makeSheet(g,kind,pre){const f=g||folder,set=await getSet(),secs=pre||await gather(g);
 if(!secs.length){goBack();alertBox('لا توجد تصاميم في هذا المجلد.');return}setBiz(kind==='app');
 const count=()=>secs.filter(x=>x.on).reduce((t,x)=>t+x.cards.length,0),info=el('p',{className:'note'});
 const say_=()=>info.textContent=pre?'سيرى شركاؤك '+cnt(count())+' معاً في صفحة واحدة، مرتبة حسب المجلدات وبأرقامها، للمشاهدة فقط: دون زر واتساب ودون علامة لمسة خاصة. الأسماء فيها حسب قاعدة الكتالوج.':'سيرى الزبون '+cnt(count())+(g?' من مجلدات «'+g+'» التي تختارينها':' من مجلد «'+f+'» فقط')+'، بأرقامها، دون أسعار. الصور صغيرة وعليها علامة مائية، ولا يمكن حفظها من الصفحة.';say_();
 const picks=folderPicks(secs,say_,pre?'المجلدات التي يراها الشريك':'المجلدات التي يراها الزبون');
 const[tl,ti]=field(pre?'العنوان كما يراه الشريك':'اسم المناسبة كما يراه الزبون',pre?'كل المناسبات':niceName(f),'مثلاً: الزواج');
 const SKIP=/^(كل التصاميم|المصدَّرة|عام|new|متحركة|الرجوع|تصاميم من صوري|للتعديل|بلا عبارة)$/i;
 const hidO=await hiddenB(),occ=[...new Set([...FOLDERS,...await userFolders()].filter(x=>!hidO.includes('#folder:'+x)).map(x=>String(x).split(' › ')[0].trim()).filter(x=>x&&!SKIP.test(x)&&!x.includes(' - ')&&!hidO.includes('#folder:'+x)))];
 const occB=occ.map(n=>{const b=btn(n,()=>{ti.value=n;occB.forEach(x=>x.className=x===b?'on':'')});if(n===ti.value)b.className='on';return b});
 ti.oninput=()=>occB.forEach(x=>x.className=x.textContent===ti.value.trim()?'on':'');
 const occRow=el('div',{className:'pick'},...occB);
 const[nl,nt]=field(pre?'ملاحظة لكِ فقط (لا يراها الشريك)':'ملاحظة لكِ فقط (لا يراها الزبون)','',pre?'مثلاً: اسم الشريك':'مثلاً: اسم الزبونة أو رقمها');
 let who=kind||(set.waApp?'app':set.waMe?'me':'');
 const bApp=btn('كتالوج المشروع (لمسة خاصة)'+(set.waApp?'':' - أضيفي رقمه'),()=>pick('app')),bMe=btn('كتالوجي الخاص'+(set.waMe?'':' - أضيفي رقمك'),()=>pick('me'));
 function pick(w){if(w==='app'&&!set.waApp||w==='me'&&!set.waMe){linksSheet(true);return}who=w;bApp.className=w==='app'?'on':'';bMe.className=w==='me'?'on':''}
 if(who&&(who==='app'?set.waApp:set.waMe))pick(who);else if(who){bApp.className=who==='app'?'on':'';bMe.className=who==='me'?'on':''}
 let once=false;const bOpen=btn('يبقى يعمل حتى أوقفه',()=>mode(false)),bOnce=btn('يُفتح مرة واحدة فقط',()=>mode(true));
 function mode(v){once=v;bOpen.className=v?'':'on';bOnce.className=v?'on':''}mode(false);
 const say=el('p',{className:'note',role:'status'}),bar=el('div',{className:'bar'},el('i')),go=btn('اصنعي الرابط',()=>build(),'p');bar.style.display='none';
 const pinfo=()=>'سيرى شركاؤك '+cnt(count())+' معاً في صفحة واحدة، مرتبة حسب المجلدات وبأرقامها، للمشاهدة فقط: دون زر واتساب ودون علامة لمسة خاصة. الأسماء فيها حسب قاعدة الكتالوج.';
 if(pre){occRow.style.display='none';info.textContent=pinfo();picks.addEventListener&&picks.addEventListener('click',()=>setTimeout(()=>info.textContent=pinfo()))}
 open(back(),el('h2',{},pre?'كتالوج الشركاء: كل التصاميم معاً':kind==='app'?'كتالوج المشروع (لمسة خاصة)':kind==='me'?'كتالوجي الخاص':'كتالوج للزبون'),
  el('div',{className:'card'},info,picks,tl,occRow,ti,nl,nt,
   ...(kind?[]:[el('label',{},'نوع الكتالوج'),el('div',{className:'pick'},bApp,bMe)]),...(pre?[]:[el('p',{className:'note'},'كتالوج المشروع بألوان لمسة خاصة ويصل الطلب إلى رقم المشروع، فيستطيع شركاؤك إرسال رابطه. كتالوجك الخاص بألوان تطبيقك ويصل الطلب إلى رقمك.')]),
   el('label',{},'الرابط'),el('div',{className:'pick'},bOpen,bOnce),el('p',{className:'note'},(pre?'«مرة واحدة»: بعد أن يفتحه شريكك ويخرج منه، أو يعيد فتحه، يتوقف الرابط.':'«مرة واحدة»: بعد أن يفتحه الزبون ويخرج منه، أو يعيد فتحه، يتوقف الرابط.')+' يمكنك تشغيله له من جديد من «روابطي».')),
  row(go),bar,say);
 async function build(){const u=await me();if(!u){say.className='note err';say.textContent='ادخلي أولاً بحسابك من زر «☁ دخول» في الأعلى، ثم عودي إلى هنا.';return}
  if(!pre&&(!who||!(who==='app'?set.waApp:set.waMe))){say.className='note err';say.textContent=who==='app'?'أضيفي رقم واتساب المشروع أولاً من «الأرقام والإعدادات».':'أضيفي رقم واتساب أولاً.';return}
  const use=secs.filter(x=>x.on);if(!use.length){say.className='note err';say.textContent='اختاري مجلداً واحداً على الأقل.';return}
  const list=use.flatMap((x,si)=>x.cards.map(c=>({...c,s:si}))),names=use.map(x=>x.name);
  const title=ti.value.trim()||niceName(f),wa=who==='app'?set.waApp:set.waMe,biz=who==='app',brand=biz?(set.brand||'لمسة خاصة'):(set.myBrand||''),w8=String(wa||'').slice(-8),tel=w8.length===8?w8.replace(/(\d\d)(?=\d)/g,'$1 '):'';
  go.disabled=true;bar.style.display='block';say.className='note';
  const{fs,db}=await fb(),id=[...crypto.getRandomValues(new Uint8Array(12))].map(b=>'abcdefghijkmnpqrstuvwxyz23456789'[b%32]).join('');
  try{
   const ref=fs.doc(db,'catalogs',id);
   await fs.setDoc(ref,{uid:u.uid,on:false,once,used:false,title,brand:pre?'':brand,theme:biz?'biz':'me',wa:pre?'':wa,n:list.length,secs:names,t:Date.now(),v:2,...(pre?{all:true}:{})});
   const pend=[];let sent=0;const tick=()=>{say.textContent='جار تجهيز الصور '+sent+' / '+list.length;bar.firstChild.style.width=(sent/list.length*100)+'%'};tick();
   for(let i=0;i<list.length;i++){const cv=await preview(anon(list[i].list,(list[i].ref||{}).folder),brand,tel,!!pre);
    pend.push(fs.setDoc(fs.doc(db,'catalogs',id,'p',String(i+1).padStart(4,'0')),{n:i+1,s:list[i].s,img:cv.toDataURL('image/jpeg',.72)}).then(()=>{sent++;tick()}));
    if(pend.length>=8){await Promise.all(pend);pend.length=0}}
   await Promise.all(pend);
   await fs.setDoc(fs.doc(db,'catalogs',id,'own','map'),{uid:u.uid,folder:f,who,note:nt.value.trim(),list:list.map((d,i)=>({n:i+1,no:d.no,...d.ref}))});
   await fs.updateDoc(ref,{on:true});
   done_(id,title,once,list.length,!!pre)}
  catch(e){console.warn('catalog',e);go.disabled=false;say.className='note err';
   say.textContent=e&&e.code==='permission-denied'?'Firebase لم يسمح بعد بالكتالوج. افتحي «الأرقام والإعدادات» واتبعي خطوة Firebase مرة واحدة.':'تعذر صنع الرابط. تأكدي من الإنترنت وجرّبي مرة أخرى.'}}
 function done_(id,title,once,total,all){const url=(all?ALLPAGE:pageFor(who==='app'))+id;setBiz(who==='app');
  open(back(),el('h2',{},'الرابط جاهز'),el('div',{className:'card'},el('p',{className:'note'},'كتالوج «'+title+'»، '+cnt(total)+(once?'، يُفتح مرة واحدة فقط.':'.')),el('div',{className:'link'},url),
   el('div',{className:'pick'},btn('انسخي الرابط',async e=>{try{await navigator.clipboard.writeText(url);e.target.textContent='نُسخ'}catch(err){e.target.textContent='انسخيه يدوياً من فوق'}},'p'),
    btn('أرسليه',()=>{if(navigator.share)navigator.share({title,url}).catch(()=>{});else window.open('https://wa.me/?text='+encodeURIComponent(url))}),
    btn('معاينة',()=>showPreview(id,title,who==='app')))),
   el('p',{className:'note'},'«معاينة» تريك الصور هنا كما يراها الزبون، ولا تستهلك الرابط. لا تفتحي رابط «مرة واحدة» بنفسك، لأنه يتوقف بعد أول فتح.'),
   el('p',{className:'note'},'يمكنك إيقاف هذا الرابط متى شئت من '+(who==='app'?'«روابط المشروع»':'«روابطي الخاصة»')+' في «الكتالوج والصور للزبائن».'),doneRow())}}

/* صور للإرسال (مثل «مرة واحدة» في واتساب): كل صورة فيها 6 تصاميم مرقمة، تُصنع من التصاميم الحالية بضغطة */
const LAY={6:[3,2],20:[5,4],30:[6,5],40:[8,5],50:[10,5],60:[10,6],100:[10,10]};
const colsFor=n=>n<=6?3:n<=20?5:n<=30?6:n<=40?8:n<=100?10:Math.ceil(Math.sqrt(n*1.1));
async function sheetCanvas(cards,from,title,brand,biz,per,tel){const nn=cards.length,m=Math.max(nn,per||0),big=m>100,cols=colsFor(m),rows=Math.max(1,Math.ceil(nn/cols)),SW=m<=6?1080:big?Math.round(2000*cols/10):2000,GAP=Math.round(SW*.013),CW=(SW-GAP*(cols+1))/cols,
  BAR=Math.max(44,Math.round(CW*.27)),DH=CW*16/9,HEAD=Math.round(SW*.1),SH=Math.round(HEAD+GAP+rows*(BAR+DH+GAP)),t=el('canvas',{width:SW,height:SH}),g=t.getContext('2d'),k=SW/1080;
 await document.fonts.load('700 40px Almarai','ا').catch(()=>{});
 g.fillStyle=biz?'#ffffff':'#fbf7f5';g.fillRect(0,0,SW,SH);g.textBaseline='middle';
 g.fillStyle=biz?'#16264a':'#c25b74';g.font='800 '+Math.round(44*k)+'px Almarai,system-ui,sans-serif';g.direction='rtl';g.textAlign='right';g.fillText(brand||'',SW-30*k,HEAD/2);
 g.fillStyle=biz?'#5a6584':'#7a6570';g.font='700 '+Math.round(32*k)+'px Almarai,system-ui,sans-serif';g.textAlign='left';g.fillText(title+'  '+from+' - '+(from+cards.length-1),30*k,HEAD/2);
 for(let i=0;i<cards.length;i++){const col=i%cols,row=Math.floor(i/cols),x=SW-GAP-CW-col*(CW+GAP),y=HEAD+GAP+row*(BAR+DH+GAP),r=Math.max(6,CW*.04);
  g.fillStyle=biz?'#f4efe2':'#f1e3e7';g.beginPath();g.roundRect(x,y,CW,BAR,[r,r,0,0]);g.fill();
  g.fillStyle=biz?'#16264a':'#3b2a30';g.font='800 '+Math.round(BAR*.8)+'px Almarai,system-ui,sans-serif';g.textAlign='center';g.direction='ltr';g.fillText(String(from+i),x+CW/2,y+BAR/2+3);
  const list=anon(cards[i].list,(cards[i].ref||{}).folder);await prepare(list);
  g.save();g.beginPath();g.roundRect(x,y+BAR,CW,DH,[0,0,r,r]);g.clip();g.fillStyle='#000';g.fillRect(x,y+BAR,CW,DH);
  g.translate(x,y+BAR);g.scale(CW/1080,DH/1920);list.forEach(o=>{try{one(g,o)}catch(e){}});g.restore();
  if(tel||brand){g.save();g.beginPath();g.rect(x,y+BAR,CW,DH);g.clip();g.translate(x,y+BAR);wmark(g,CW,DH,[tel,brand].filter(Boolean));g.restore()}}
 return t}
async function photoSheet(g,biz){const f=g||folder,set=await getSet(),secs=await gather(g);
 if(!secs.length){goBack();alertBox('لا توجد تصاميم في هذا المجلد.');return}setBiz(biz);
 let split=false,per=50;const info=el('p',{className:'note'}),partsOf=len=>split?Math.ceil(len/per):1,say_=()=>{const use=secs.filter(x=>x.on),n=use.reduce((t,x)=>t+partsOf(x.cards.length),0);
  info.textContent='ستُصنع '+n+' صورة'+(split?'، في كل صورة '+per+' تصميماً، والأخيرة فيها ما بقي':'، كل مجلد في صورة واحدة مهما كان عدده')+'. الأرقام واضحة، والأسماء فيها «فلان» و«فلانة»، وتصميمك في التطبيق لا يتغير.'};
 const oneB=btn('كلها في صورة واحدة',()=>mode(false)),splitB=btn('قسّميها إلى أجزاء',()=>mode(true));
 const num=el('input',{className:'f',type:'number',min:1,max:500,value:per,inputMode:'numeric'});num.oninput=()=>{const v=Math.round(+num.value);if(v>=1){per=v;quick.forEach(q=>q.className=+q.textContent===per?'on':'');say_()}};
 const quick=[20,30,40,50,60].map(v=>{const q=btn(String(v),()=>{per=v;num.value=v;quick.forEach(x=>x.className=x===q?'on':'');say_()});if(v===per)q.className='on';return q});
 const splitBox=el('div',{},el('label',{},'كم تصميماً في كل جزء؟'),num,el('div',{className:'pick'},...quick));
 function mode(v){split=v;oneB.className=v?'':'on';splitB.className=v?'on':'';splitBox.style.display=v?'':'none';say_()}
 const say=el('p',{className:'note',role:'status'}),bar=el('div',{className:'bar'},el('i')),go=btn('اصنعي الصور',()=>build(),'p');bar.style.display='none';
 open(back(),el('h2',{},biz?'صور المشروع (لمسة خاصة)':'صوري الخاصة'),el('div',{className:'card'},folderPicks(secs,say_,'المجلدات'),el('label',{},'كيف تريدين الصور؟'),el('div',{className:'pick'},oneB,splitB),splitBox,info),row(go),bar,say);mode(false);
 async function build(){const use=secs.filter(x=>x.on);if(!use.length){say.textContent='اختاري مجلداً واحداً على الأقل.';return}
  const brand=biz?(set.brand||'لمسة خاصة'):(set.myBrand||''),jobs=[],w8=String((biz?set.waApp:set.waMe)||'').slice(-8),tel=w8.length===8?w8.replace(/(\d\d)(?=\d)/g,'$1 '):'';let n=1;
  for(const x of use){const size=split?per:x.cards.length;for(let i=0;i<x.cards.length;i+=size){jobs.push({name:x.name,cards:x.cards.slice(i,i+size),from:n});n+=Math.min(size,x.cards.length-i)}}
  go.disabled=true;bar.style.display='block';const files=[],shows=el('div',{className:'prev'});shows.style.gridTemplateColumns='repeat(auto-fill,minmax(150px,1fr))';
  for(let j=0;j<jobs.length;j++){say.textContent='جار صنع الصور '+(j+1)+' / '+jobs.length;bar.firstChild.style.width=((j+1)/jobs.length*100)+'%';
   const c=await sheetCanvas(jobs[j].cards,jobs[j].from,jobs[j].name,brand,biz,split?per:0,tel),blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));
   files.push(new File([blob],(jobs[j].name+'-'+jobs[j].from).replace(/[\\/:*?"<>|]/g,'-')+'.jpg',{type:'image/jpeg'}));c.style.cssText='width:100%;border-radius:8px;border:1px solid #ead9de';shows.append(c)}
  const share=btn('شاركي الصور',async()=>{try{if(navigator.canShare&&navigator.canShare({files}))await navigator.share({files});else throw 0}catch(e){if(e&&e.name==='AbortError')return;for(const fl of files)el('a',{href:URL.createObjectURL(fl),download:fl.name}).click()}},'p');
  const save=btn('نزّلي الصور',()=>{for(const fl of files)el('a',{href:URL.createObjectURL(fl),download:fl.name}).click()});
  open(back(),el('h2',{},'الصور جاهزة'),el('p',{className:'note'},files.length+' صورة. بعد أي تعديل في تصاميمك اضغطي الزر من جديد فتُصنع بالتعديل.'),row(share,save),shows,doneRow())}}

/* مكان واحد بجانبين: جانب المشروع وجانبي الخاص */
async function occasions(){const hid=await hiddenB(),SK=/^(كل التصاميم|المصدَّرة|عام|new|متحركة|الرجوع|تصاميم من صوري|للتعديل|بلا عبارة)$/i,all=[...new Set([...FOLDERS,...await userFolders()])].filter(x=>!hid.includes('#folder:'+x));
 return [...new Set(all.map(x=>String(x).split(' › ')[0].trim()))].filter(x=>x&&!SK.test(x)&&!x.includes(' - ')&&!hid.includes('#folder:'+x))}
async function partnerSheet(){loading('جار تحميل كل التصاميم...',true);const occs=await occasions(),hid=await hiddenB(),fol=[...new Set([...FOLDERS,...await userFolders()])];
 if(fol.some(x=>String(x).split(' › ')[0]==='الرجوع')&&!occs.includes('الرجوع'))occs.push('الرجوع');
 const secs=[];for(const o of occs){for(const x of await gather(o))secs.push({...x,name:x.name===o?o:o+' - '+x.name,on:!/^(بلا عبارة|للتعديل)$/.test(x.name)})}
 if(!secs.length){goBack();alertBox('لا توجد تصاميم.');return}makeSheet('كل التصاميم','app',secs)}
async function hub(){const set=await getSet(),fmt=w=>{const d=String(w||'').slice(-8);return d.length===8?d.replace(/(\d\d)(?=\d)/g,'$1 '):'لم يُضف بعد'};
 const side=(biz)=>{const c=el('div',{className:'card'});
  c.style.cssText=biz?'background:#fff;border:2px solid #e8c77a;color:#16264a;font-family:Almarai,system-ui,sans-serif':'background:#fbe9ed;border:2px solid #e7b9c5;color:#7a2f43';
  const h=el('h3',{},biz?'جانب المشروع: لمسة خاصة':'جانبي الخاص');h.style.cssText='margin:2px 0 4px;font-size:19px;color:'+(biz?'#16264a':'#7a2f43');
  const n=el('p',{className:'note'},'واتساب: ','\u2066'+fmt(biz?set.waApp:set.waMe)+'\u2069',biz?' · يمكن لشركائك إرسال روابطه':' · لكِ وحدك');
  const b1=btn(biz?'صور المشروع':'صوري الخاصة',()=>pickOcc(biz,'pic')),b2=btn(biz?'كتالوج المشروع':'كتالوجي الخاص',()=>pickOcc(biz,'cat')),b3=btn(biz?'روابط المشروع':'روابطي الخاصة',()=>linksSheet(false,biz?'app':'me')),b4=biz?btn('كتالوج الشركاء: كل التصاميم معاً للمشاهدة',()=>partnerSheet()):null;
  for(const b of[b1,b2,b3])b.style.cssText=biz?'background:#16264a;color:#fff;border-color:#16264a':'background:#fff;color:#7a2f43;border-color:#e7b9c5';
  if(b4)b4.style.cssText='display:block;width:100%;margin-top:10px;background:#fff;color:#16264a;border:2px solid #16264a;white-space:normal';
  c.append(h,n,el('div',{className:'pick'},b1,b2,b3),...(b4?[b4]:[]));return c};
 STK=[];IN.textContent='';delete IN.dataset.tmp;setBiz(false);open(el('h2',{},'الكتالوج والصور للزبائن'),el('p',{className:'note'},'اختاري الجانب، ثم الصور أو الكتالوج، ثم المناسبة.'),side(true),side(false),row(btn('الأرقام والإعدادات',()=>linksSheet(true))))}
async function pickOcc(biz,what){loading('',biz);const list=await occasions();setBiz(biz);
 open(back(),el('h2',{},(what==='pic'?(biz?'صور المشروع':'صوري الخاصة'):(biz?'كتالوج المشروع':'كتالوجي الخاص'))+': اختاري المناسبة'),
  el('div',{className:'pick'},...list.map(o=>btn(o,()=>{loading('جار تحميل تصاميم «'+o+'»...',biz);setTimeout(()=>what==='pic'?photoSheet(o,biz):makeSheet(o,biz?'app':'me'),30)}))))}

/* الروابط والإعدادات */
async function linksSheet(focusNums,only){const set=await getSet(),u=await me();
 const[bl,bi]=field('اسم المشروع في كتالوج المشروع',set.brand||'لمسة خاصة','لمسة خاصة'),
  [al,ai]=field('رقم واتساب المشروع',set.waApp,'مثلاً: 22244005480','tel'),[ml,mi]=field('رقم واتساب الخاص بي',set.waMe,'مثلاً: 22233863382','tel'),[nl,ni]=field('اسمك في كتالوجك الخاص (اختياري)',set.myBrand,'');
 const said=el('span',{role:'status',className:'note'});
 const saveB=btn('احفظي',async()=>{const v={brand:bi.value.trim(),myBrand:ni.value.trim(),waApp:digits(ai.value),waMe:digits(mi.value)};await kset('catset',v);ai.value=v.waApp;mi.value=v.waMe;said.textContent='حُفظ'},'p');
 const list=el('div'),rbox=el('div');setBiz(only==='app');
 /* رسالة الزبون: الصقيها فيجد التطبيق التصميم ويفتحه */
 const msg=el('textarea',{className:'f',rows:3,placeholder:'مثلاً: أريد التصميم رقم 5 من قسم «بسيط» في كتالوج «زفاف». (رمز الكتالوج: ...)'}),msgSay=el('p',{className:'note'});
 const msgB=btn('أين هذا التصميم؟',()=>{const t=msg.value,id=(t.match(/رمز الكتالوج:\s*([a-z0-9]{12})/i)||[])[1],n=+((t.match(/رقم\s*(\d+)/)||[])[1]||0);
  if(!id||!n){msgSay.textContent='لم أجد رقم التصميم ورمز الكتالوج في الرسالة. الصقي رسالة الزبون كما وصلت.';return}
  const c=[...list.querySelectorAll('.card')].find(x=>x.dataset.id===id);if(!c){msgSay.textContent='هذا الرمز ليس من روابط هذه الصفحة.';return}
  msgSay.textContent='';c.scrollIntoView({block:'center'});c._num.value=n;c._find.click()});
 const msgBox=el('div',{className:'card'},el('label',{},'وصلتك رسالة من زبون؟'),el('p',{className:'note'},'الصقي رسالته هنا، فيدلك التطبيق على التصميم الذي اختاره ويفتحه للتعديل. «رمز الكتالوج» في الرسالة يقول من أي رابط جاء الزبون.'),msg,row(msgB),msgSay);
 const parts=only?[back(),el('h2',{},only==='app'?'روابط المشروع (لمسة خاصة)':'روابطي الخاصة'),msgBox,list]:[back(),el('h2',{},'الأرقام والإعدادات'),
  el('div',{className:'card'},bl,bi,al,ai,ml,mi,nl,ni,el('p',{className:'note'},'اكتبي الرقم مع رمز الدولة، أو 8 أرقام فقط فيُضاف رمز موريتانيا 222.'),row(saveB,said)),
  el('h3',{},'كل الروابط'),list,
  rbox];
 open(...parts);if(focusNums)ai.focus();
 /* إذا رجعتِ إلى التطبيق بعد أن فتح الزبون الرابط، تتحدّث الحالة */
 const again=()=>{if(only&&document.visibilityState==='visible'&&list.isConnected){document.removeEventListener('visibilitychange',again);IN.dataset.tmp='1';linksSheet(false,only)}};document.addEventListener('visibilitychange',again);
 if(!u){list.append(el('p',{className:'note'},'ادخلي من زر «☁ دخول» في الأعلى لتظهر روابطك.'));return}
 list.append(el('p',{className:'note'},'جار التحميل...'));
 try{const{fs,db}=await fb(),snap=await fs.getDocs(fs.query(fs.collection(db,'catalogs'),fs.where('uid','==',u.uid))),rows=[];snap.forEach(s=>rows.push({id:s.id,...s.data()}));
  /* تنظيف: الرابط المتوقف يُحذف وحده بعد 7 أيام من توقفه، والذي يعمل يبقى */
  const now=Date.now(),keep=[];for(const r of rows){if(r.del){delLink(r.id,r.n).catch(()=>{});continue}const live=r.on&&!(r.once&&r.used);if(live){keep.push(r);continue}
   const at=stopAt(r);if(!at){try{await fs.updateDoc(fs.doc(db,'catalogs',r.id),{offAt:now});r.offAt=now}catch(e){}keep.push(r);continue}
   if(now-at>7*DAY){delLink(r.id,r.n).catch(()=>{})}else keep.push(r)}
  rows.length=0;rows.push(...keep);
  rows.sort((a,b)=>b.t-a.t);list.textContent='';list.append(el('p',{className:'note'},'الروابط المتوقفة تُحذف وحدها بعد 7 أيام من توقفها، والتي تعمل تبقى.'));rbox.append(el('p',{className:'note'},'خطوة Firebase تمت، والروابط تعمل عند الزبائن.'));
  if(!rows.length)list.append(el('p',{className:'note'},'لا توجد روابط بعد.'));
  const biz=rows.filter(r=>r.theme==='biz'),mine=rows.filter(r=>r.theme!=='biz');
  if(biz.length&&only!=='me'){list.append(el('h3',{},'روابط كتالوج المشروع'));for(const r of biz)list.append(linkCard(r))}
  if(mine.length&&only!=='app'){list.append(el('h3',{},'روابط كتالوجي الخاص'));for(const r of mine)list.append(linkCard(r))}}
 catch(e){list.textContent='';list.append(el('p',{className:'note err'},e&&e.code==='permission-denied'?'أكملي خطوة Firebase أدناه أولاً.':'تعذر تحميل الروابط الآن.'));if(e&&e.code==='permission-denied')rbox.append(el('h3',{},'خطوة Firebase (مرة واحدة فقط)'),rulesCard(u))}}
/* معاينة داخل التطبيق: تقرأ صور الرابط من Firebase بحسابك، ولا تغيّر حالته */
async function showPreview(id,title,biz){loading('جار تحميل المعاينة...',biz);try{const{fs,db}=await fb(),q=await fs.getDocs(fs.collection(db,'catalogs',id,'p')),ps=[];q.forEach(d=>ps.push(d.data()));ps.sort((a,b)=>a.n-b.n);
 open(back(),el('h2',{},'معاينة: '+title),el('p',{className:'note'},'هكذا تظهر التصاميم للزبون، واحداً واحداً في صفحته. المعاينة لا تستهلك الرابط.'),el('div',{className:'pv'},...ps.map(p=>el('div',{},'تصميم '+p.n,el('img',{src:p.img,alt:'تصميم '+p.n})))))}
 catch(e){open(back(),el('p',{className:'note err'},'تعذر تحميل المعاينة الآن.'))}}
/* حذف رابط نهائياً: صوره ثم بياناته ثم الرابط نفسه */
/* أسرع: لا تُحمَّل الصور قبل حذفها (أرقامها معروفة)، ويُوقف الرابط أولاً، ثم تُحذف الصور معاً على دفعات */
async function delLink(id,n,tick){const{fs,db}=await fb(),ref=fs.doc(db,'catalogs',id);
 try{await fs.updateDoc(ref,{on:false,del:Date.now()})}catch(e){}
 if(!n){try{const s=await fs.getDoc(ref);n=s.exists()?(s.data().n||0):0}catch(e){}}
 let ids=[];if(n)for(let i=1;i<=n;i++)ids.push(String(i).padStart(4,'0'));else{const q=await fs.getDocs(fs.collection(db,'catalogs',id,'p'));q.forEach(d=>ids.push(d.id))}
 let done=0;for(let i=0;i<ids.length;i+=25){await Promise.all(ids.slice(i,i+25).map(x=>fs.deleteDoc(fs.doc(db,'catalogs',id,'p',x)).catch(e=>{throw e})));done=Math.min(ids.length,i+25);if(tick)tick(done,ids.length)}
 try{await fs.deleteDoc(fs.doc(db,'catalogs',id,'own','map'))}catch(e){}await fs.deleteDoc(ref)}
const DAY=864e5,stopAt=r=>r.on?(r.once&&r.used?(r.usedAt||0):0):(r.offAt||0);
function linkCard(r){const{fs,db}=FB,url=(r.all?ALLPAGE:pageFor(r.theme==='biz'))+r.id,d=new Date(r.t),c=el('div',{className:'card'});
 const live=r.on&&!(r.once&&r.used),state=el('p',{className:'note'},(live?'يعمل':r.on?'فُتح مرة وتوقف':'متوقف')+(r.once?' · مرة واحدة':'')+' · '+cnt(r.n)+' · واتساب '+r.wa+' · '+d.toLocaleDateString('ar'));
 if(!live)c.classList.add('off');
 const tg=btn(live?'إيقاف الرابط':'تشغيل الرابط',async()=>{try{const v=live?{on:false,offAt:Date.now()}:{on:true,used:false,offAt:null};await fs.updateDoc(fs.doc(db,'catalogs',r.id),v);Object.assign(r,v);c.replaceWith(linkCard(r))}catch(e){state.textContent='تعذر التغيير الآن.'}});
 const ask=el('div',{className:'card',style:'display:none;background:#fbf2f4'}),delB=btn('احذفي',()=>{ask.style.display=ask.style.display==='none'?'block':'none'});
 ask.append(el('p',{className:'note'},'سيُحذف هذا الرابط نهائياً، ولن يفتحه أي زبون بعد الآن. تصاميمك في التطبيق لا تتغير.'),
  el('div',{className:'pick'},btn('نعم، احذفيه',async e=>{e.target.disabled=true;const say=el('p',{className:'note'},'جار حذف رابط «'+r.title+'»...');c.replaceWith(say);try{await delLink(r.id,r.n,(d,t)=>{if(t>50)say.textContent='جار حذف رابط «'+r.title+'»... '+d+' / '+t});say.textContent='حُذف رابط «'+r.title+'».'}catch(err){say.replaceWith(c);e.target.disabled=false;state.textContent='تعذر الحذف الآن. جربي مرة أخرى، وما بقي منه يُكمَل حذفه وحده عند فتح الروابط.'}}),btn('لا',()=>{ask.style.display='none'})));
 const num=el('input',{className:'f',type:'number',min:1,placeholder:'رقم التصميم الذي اختاره الزبون'}),where=el('p',{className:'note'});
 c.dataset.id=r.id;const find=btn('أين هو؟',async()=>{const n=+num.value;if(!n)return num.focus();try{const m=(await fs.getDoc(fs.doc(db,'catalogs',r.id,'own','map'))).data(),x=m&&m.list.find(k=>k.n===n);
   if(!x){where.textContent='لا يوجد تصميم بهذا الرقم.';return}
   where.textContent='';where.append('في مجلد «'+x.folder+'»، رقمه هناك '+x.no+'. ',btn('افتحيه للتعديل',async()=>{
    if(x.id){const d=(await userDesigns()).find(k=>k.id===x.id);if(!d){where.textContent='هذا التصميم لم يعد في التطبيق.';return}setEditing({id:d.id,folder:d.folder});apply(fresh(d.items,true,{orn:true,font:true}))}
    else if(TPL[x.key]){setEditing({folder:x.folder});apply(tpl(x.key))}else{where.textContent='لم أجده.';return}
    close();try{showBar()}catch(e){}},'p'))}catch(e){where.textContent='تعذر البحث الآن.'}});
 const noteP=el('p',{className:'note'});fs.getDoc(fs.doc(db,'catalogs',r.id,'own','map')).then(d=>{const m=d.data();if(m&&m.note)noteP.textContent='ملاحظتك: '+m.note}).catch(()=>{});
 c.append(el('b',{},r.title),noteP,state,el('div',{className:'link'},url),
  el('div',{className:'pick'},btn('انسخي الرابط',async e=>{try{await navigator.clipboard.writeText(url);e.target.textContent='نُسخ'}catch(err){}}),btn('معاينة',()=>showPreview(r.id,r.title,r.theme==='biz')),tg,delB),ask,
  el('label',{},'الزبون اختار رقماً؟'),num,row(find),where);c._num=num;c._find=find;return c}
function rulesCard(u){const uid=u?u.uid:'ادخلي أولاً ليظهر رقم حسابك هنا',em=u&&u.email?u.email:'بريدك';
 const own=`request.auth != null && request.auth.uid == '${uid}' && request.auth.token.email == '${em}' && request.auth.token.email_verified == true`;
 const rules=`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid && request.auth.token.email == '${em}' && request.auth.token.email_verified == true;
    }
    function owner() {
      return ${own};
    }
    function isOpen(d) {
      return d.on == true && !(d.get('once', false) == true && d.get('used', false) == true);
    }
    match /catalogs/{c} {
      allow get: if isOpen(resource.data) || owner();
      allow list, create, delete: if owner();
      allow update: if owner() || (resource.data.on == true && resource.data.get('once', false) == true && resource.data.get('used', false) != true && request.resource.data.used == true && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['used', 'usedAt']));
      match /p/{n} {
        allow read: if isOpen(get(/databases/$(database)/documents/catalogs/$(c)).data) || owner();
        allow write: if owner();
      }
      match /own/{d} {
        allow read, write: if owner();
      }
    }
  }
}`;
 const t=el('textarea',{className:'rules f',readOnly:true,value:rules});
 return el('div',{className:'card'},el('p',{className:'note'},'حتى يفتح الزبون الرابط دون حساب، يجب أن يسمح Firebase بقراءة الكتالوج فقط. هذا لا يفتح تصاميمك ولا أي شيء آخر في حسابك.'),
  el('p',{className:'note'},'في موقع Firebase: Firestore Database ثم Rules. احذفي كل ما في الصندوق، والصقي هذا النص مكانه، ثم Publish. النص فيه حفظ تصاميمك كما هو، وفيه الكتالوج.'),t,
  row(btn('انسخي النص',async e=>{try{await navigator.clipboard.writeText(rules);e.target.textContent='نُسخ'}catch(err){t.select()}})))}
})();
