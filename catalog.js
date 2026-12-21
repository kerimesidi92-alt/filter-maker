/* كتالوج الزبائن: رابط لمناسبة واحدة، فيه صور صغيرة عليها علامة، والزبون يختار فيصلك طلبه على واتساب.
   لا يغيّر شيئاً في تصاميمك: يقرأ المجلد المفتوح فقط، ويضع نسخ العرض في Firebase (catalogs). */
(()=>{
const BASE=window.CAT_BASE||'https://www.gstatic.com/firebasejs/13.5.0/firebase-';
const PAGE=location.origin+location.pathname.replace(/[^/]*$/,'')+(window.CAT_BASE?'c.html?demo#':'c.html#');
const W=432,H=768;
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
#catS .off{opacity:.55}#catS .err{color:#b0304f}`;
document.head.append(el('style',{textContent:css}));
const S=el('div',{id:'catS'}),IN=el('div',{className:'in'});S.append(IN);document.body.append(S);
const open=(...kids)=>{IN.textContent='';IN.append(...kids);S.style.display='block';S.scrollTop=0};
const close=()=>{S.style.display='none';IN.textContent=''};
const back=(fn=close)=>row(btn('رجوع',fn));
const field=(label,value,ph,type='text')=>{const i=el('input',{className:'f',value:value||'',placeholder:ph||'',type,dir:'auto'});return[el('label',{},label),i]};

/* اسم المناسبة من اسم المجلد */
const niceName=f=>f.replace(/ › الكل$/,'').replace(/ › /g,' - ');

/* صورة العرض: صغيرة، على خلفية داكنة، وعليها علامة مائية في كل مكان */
async function preview(list,mark){await prepare(list);const t=el('canvas',{width:W,height:H}),g=t.getContext('2d');
 const bgG=g.createLinearGradient(0,0,0,H);bgG.addColorStop(0,'#5a4a4f');bgG.addColorStop(.55,'#3a3034');bgG.addColorStop(1,'#241e21');g.fillStyle=bgG;g.fillRect(0,0,W,H);
 g.save();g.scale(W/1080,H/1920);list.forEach(o=>{try{one(g,o)}catch(e){}});g.restore();
 g.save();g.translate(W/2,H/2);g.rotate(-Math.PI/6);g.fillStyle='rgba(255,255,255,.2)';g.font='600 19px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';
 const line=(mark+'   ·   ').repeat(7);for(let i=0,y=-H;y<=H;i++,y+=74)g.fillText(line,(i%2)*60,y);g.restore();
 g.save();g.fillStyle='rgba(255,255,255,.34)';g.font='700 26px system-ui,sans-serif';g.textAlign='center';g.translate(W/2,H/2);g.rotate(-Math.PI/6);g.fillText(mark,0,0);g.restore();
 return t}

/* التصاميم الظاهرة الآن في المجلد المفتوح، بنفس الترتيب والأرقام */
async function shown(){const cards=[...document.querySelectorAll('#panel .des > div')].filter(d=>d.querySelector('button')?.list);
 const mine=await userDesigns(),byKey=new Map();
 for(const d of mine){try{byKey.set(JSON.stringify(fresh(d.items,true,{orn:true,font:true})),d)}catch(e){}}
 return cards.map((d,i)=>{const hold=d.querySelector('button'),list=hold.list,num=d.querySelector('.num,input[type=number]'),k=JSON.stringify(list),own=byKey.get(k);
  return{list,no:num?(num.value||num.textContent):String(i+1),label:hold.ariaLabel||'',ref:own?{id:own.id,folder:own.folder}:{key:hold.ariaLabel||'',folder}}})}

/* تصاميم مجلد من البيانات مباشرة (للمناسبة كاملة بمجلداتها) */
async function folderCards(f){const my=await userDesigns(),hid=await hiddenB(),B=BUILT[f]||[];
 const saved=my.filter(d=>d.folder===f).reverse();if(saved.length&&saved.every(d=>d.n))saved.sort((a,b)=>a.n-b.n);
 const out=saved.map((d,i)=>({list:fresh(d.items,true,{orn:true,font:true}),no:String(d.n||B.length+i+1),ref:{id:d.id,folder:d.folder}}));
 for(const k of B.filter(k=>!hid.includes(k)))out.push({list:tpl(k),no:String(B.indexOf(k)+1),ref:{key:k,folder:f}});
 return out}
function addGroupButton(){if(!grp||folder||document.getElementById('catG')||document.querySelector('#panel .des'))return;
 const back_=[...document.querySelectorAll('#panel button')].find(b=>b.textContent.includes('المجلدات'));if(!back_)return;
 const b=btn('كتالوج للزبون: كل مجلدات '+grp,()=>makeSheet(grp));b.id='catG';back_.parentNode.append(b)}
/* زر في كل مجلد */
function addButton(){const des=document.querySelector('#panel .des');if(!des||document.getElementById('catB'))return;
 const rowEl=des.parentNode&&[...des.parentNode.children].find(e=>e.classList&&e.classList.contains('row'));if(!rowEl)return;
 const b=btn('كتالوج للزبون',()=>makeSheet(),'');b.id='catB';rowEl.append(b)}
function addListButton(){const P=$('panel'),inp=P.querySelector('input[placeholder="اسم مجلد جديد"]');if(!inp||document.getElementById('catL'))return;
 const b=btn('كتالوج الزبائن: روابطي وأرقام واتساب',()=>linksSheet());b.id='catL';const r=row(b);r.style.marginTop='10px';inp.parentNode.append(r)}
new MutationObserver(()=>{addButton();addListButton();addGroupButton()}).observe($('panel'),{childList:true,subtree:true});

/* صنع رابط */
async function makeSheet(g){const f=g||folder,set=await getSet();let secs=[];
 if(g){const hid=await hiddenB(),fol=[...new Set([...FOLDERS,...await userFolders()])];
  for(const k of fol.filter(k=>k.startsWith(g+' › ')&&!isAllF(k)&&!hid.includes('#folder:'+k))){const cards=await folderCards(k);if(cards.length)secs.push({name:k.slice(g.length+3),cards,on:true})}}
 else secs=[{name:niceName(f),cards:await shown(),on:true}];
 secs=secs.filter(x=>x.cards.length);
 if(!secs.length){alertBox('لا توجد تصاميم في هذا المجلد.');return}
 const count=()=>secs.filter(x=>x.on).reduce((t,x)=>t+x.cards.length,0),info=el('p',{className:'note'});
 const say_=()=>info.textContent='سيرى الزبون '+count()+' تصميماً'+(g?' من مجلدات «'+g+'» التي تختارينها':' من مجلد «'+f+'» فقط')+'، بأرقامها، دون أسعار. الصور صغيرة وعليها علامة مائية، ولا يمكن حفظها من الصفحة.';say_();
 const picks=secs.length>1?el('div',{},el('label',{},'المجلدات التي يراها الزبون'),...secs.map(x=>{const c=el('input',{type:'checkbox',checked:true});c.onchange=()=>{x.on=c.checked;say_()};
   const l=el('label',{},c,' '+x.name+' ('+x.cards.length+')');l.style.cssText='display:flex;gap:8px;align-items:center;font-size:15px;color:#3b2a30;margin:8px 0';return l})):'';
 const[tl,ti]=field('اسم المناسبة كما يراه الزبون',niceName(f),'مثلاً: الزواج');
 let who=set.waApp?'app':set.waMe?'me':'';
 const bApp=btn('كتالوج المشروع (لمسة خاصة)'+(set.waApp?'':' - أضيفي رقمه'),()=>pick('app')),bMe=btn('كتالوجي الخاص'+(set.waMe?'':' - أضيفي رقمك'),()=>pick('me'));
 function pick(w){if(w==='app'&&!set.waApp||w==='me'&&!set.waMe){linksSheet(true);return}who=w;bApp.className=w==='app'?'on':'';bMe.className=w==='me'?'on':''}
 if(who)pick(who);
 let once=false;const bOpen=btn('يبقى يعمل حتى أوقفه',()=>mode(false)),bOnce=btn('يُفتح مرة واحدة فقط',()=>mode(true));
 function mode(v){once=v;bOpen.className=v?'':'on';bOnce.className=v?'on':''}mode(false);
 const say=el('p',{className:'note',role:'status'}),bar=el('div',{className:'bar'},el('i')),go=btn('اصنعي الرابط',()=>build(),'p');bar.style.display='none';
 open(back(),el('h2',{},'كتالوج للزبون'),
  el('div',{className:'card'},info,picks,tl,ti,
   el('label',{},'نوع الكتالوج'),el('div',{className:'pick'},bApp,bMe),el('p',{className:'note'},'كتالوج المشروع بألوان لمسة خاصة ويصل الطلب إلى رقم المشروع، فيستطيع شركاؤك إرسال رابطه. كتالوجك الخاص بألوان تطبيقك ويصل الطلب إلى رقمك.'),
   el('label',{},'الرابط'),el('div',{className:'pick'},bOpen,bOnce),el('p',{className:'note'},'«مرة واحدة»: بعد أن يفتحه الزبون ويخرج منه، أو يعيد فتحه، يتوقف الرابط. يمكنك تشغيله له من جديد من «روابطي».')),
  row(go),bar,say);
 async function build(){const u=await me();if(!u){say.className='note err';say.textContent='ادخلي أولاً بحسابك من زر «☁ دخول» في الأعلى، ثم عودي إلى هنا.';return}
  if(!who){say.className='note err';say.textContent='أضيفي رقم واتساب أولاً.';return}
  const use=secs.filter(x=>x.on);if(!use.length){say.className='note err';say.textContent='اختاري مجلداً واحداً على الأقل.';return}
  const list=use.flatMap((x,si)=>x.cards.map(c=>({...c,s:si}))),names=use.map(x=>x.name);
  const title=ti.value.trim()||niceName(f),wa=who==='app'?set.waApp:set.waMe,biz=who==='app',brand=biz?(set.brand||'لمسة خاصة'):(set.myBrand||''),mark=brand||'للعرض فقط';
  go.disabled=true;bar.style.display='block';say.className='note';
  const{fs,db}=await fb(),id=[...crypto.getRandomValues(new Uint8Array(12))].map(b=>'abcdefghijkmnpqrstuvwxyz23456789'[b%32]).join('');
  try{
   const ref=fs.doc(db,'catalogs',id);
   await fs.setDoc(ref,{uid:u.uid,on:false,once,used:false,title,brand,theme:biz?'biz':'me',wa,n:list.length,secs:names,t:Date.now(),v:2});
   for(let i=0;i<list.length;i++){say.textContent='جار تجهيز الصور '+(i+1)+' / '+list.length;bar.firstChild.style.width=((i+1)/list.length*100)+'%';
    const cv=await preview(list[i].list,mark);
    await fs.setDoc(fs.doc(db,'catalogs',id,'p',String(i+1).padStart(4,'0')),{n:i+1,s:list[i].s,img:cv.toDataURL('image/jpeg',.72)})}
   await fs.setDoc(fs.doc(db,'catalogs',id,'own','map'),{uid:u.uid,folder:f,who,list:list.map((d,i)=>({n:i+1,no:d.no,...d.ref}))});
   await fs.updateDoc(ref,{on:true});
   done_(id,title,once,list.length)}
  catch(e){console.warn('catalog',e);go.disabled=false;say.className='note err';
   say.textContent=e&&e.code==='permission-denied'?'Firebase لم يسمح بعد بالكتالوج. افتحي «روابطي وأرقام واتساب» واتبعي خطوة Firebase مرة واحدة.':'تعذر صنع الرابط. تأكدي من الإنترنت وجرّبي مرة أخرى.'}}
 function done_(id,title,once,total){const url=PAGE+id;
  open(back(),el('h2',{},'الرابط جاهز'),el('div',{className:'card'},el('p',{className:'note'},'كتالوج «'+title+'»، '+total+' تصميماً'+(once?'، يُفتح مرة واحدة فقط.':'.')),el('div',{className:'link'},url),
   el('div',{className:'pick'},btn('انسخي الرابط',async e=>{try{await navigator.clipboard.writeText(url);e.target.textContent='نُسخ'}catch(err){e.target.textContent='انسخيه يدوياً من فوق'}},'p'),
    btn('أرسليه',()=>{if(navigator.share)navigator.share({title,url}).catch(()=>{});else window.open('https://wa.me/?text='+encodeURIComponent(url))}),
    btn('افتحيه',()=>window.open(url,'_blank')))),
   el('p',{className:'note'},'يمكنك إيقاف هذا الرابط متى شئت من «روابطي وأرقام واتساب» في قائمة المجلدات.'))}}

/* الروابط والإعدادات */
async function linksSheet(focusNums){const set=await getSet(),u=await me();
 const[bl,bi]=field('اسم المشروع في كتالوج المشروع',set.brand||'لمسة خاصة','لمسة خاصة'),
  [al,ai]=field('رقم واتساب المشروع',set.waApp,'مثلاً: 22212345678','tel'),[ml,mi]=field('رقم واتساب الخاص بي',set.waMe,'مثلاً: 22212345678','tel'),[nl,ni]=field('اسمك في كتالوجك الخاص (اختياري)',set.myBrand,'');
 const said=el('span',{role:'status',className:'note'});
 const saveB=btn('احفظي',async()=>{const v={brand:bi.value.trim(),myBrand:ni.value.trim(),waApp:digits(ai.value),waMe:digits(mi.value)};await kset('catset',v);ai.value=v.waApp;mi.value=v.waMe;said.textContent='حُفظ'},'p');
 const list=el('div');
 const parts=[back(),el('h2',{},'كتالوج الزبائن'),
  el('div',{className:'card'},bl,bi,al,ai,ml,mi,nl,ni,el('p',{className:'note'},'اكتبي الرقم مع رمز الدولة، أو 8 أرقام فقط فيُضاف رمز موريتانيا 222.'),row(saveB,said)),
  el('h3',{},'روابطي'),list,
  el('h3',{},'خطوة Firebase (مرة واحدة فقط)'),rulesCard(u)];
 open(...parts);if(focusNums)ai.focus();
 if(!u){list.append(el('p',{className:'note'},'ادخلي من زر «☁ دخول» في الأعلى لتظهر روابطك.'));return}
 list.append(el('p',{className:'note'},'جار التحميل...'));
 try{const{fs,db}=await fb(),snap=await fs.getDocs(fs.query(fs.collection(db,'catalogs'),fs.where('uid','==',u.uid))),rows=[];snap.forEach(s=>rows.push({id:s.id,...s.data()}));
  rows.sort((a,b)=>b.t-a.t);list.textContent='';
  if(!rows.length)list.append(el('p',{className:'note'},'لا توجد روابط بعد. افتحي مجلد مناسبة واضغطي «كتالوج للزبون».'));
  const biz=rows.filter(r=>r.theme==='biz'),mine=rows.filter(r=>r.theme!=='biz');
  if(biz.length){list.append(el('h3',{},'روابط كتالوج المشروع'));for(const r of biz)list.append(linkCard(r))}
  if(mine.length){list.append(el('h3',{},'روابط كتالوجي الخاص'));for(const r of mine)list.append(linkCard(r))}}
 catch(e){list.textContent='';list.append(el('p',{className:'note err'},e&&e.code==='permission-denied'?'أكملي خطوة Firebase أدناه أولاً.':'تعذر تحميل الروابط الآن.'))}}
function linkCard(r){const{fs,db}=FB,url=PAGE+r.id,d=new Date(r.t),c=el('div',{className:'card'});
 const live=r.on&&!(r.once&&r.used),state=el('p',{className:'note'},(live?'يعمل':r.on?'فُتح مرة وتوقف':'متوقف')+(r.once?' · مرة واحدة':'')+' · '+r.n+' تصميماً · واتساب '+r.wa+' · '+d.toLocaleDateString('ar'));
 if(!live)c.classList.add('off');
 const tg=btn(live?'إيقاف الرابط':'تشغيل الرابط',async()=>{try{const v=live?{on:false}:{on:true,used:false};await fs.updateDoc(fs.doc(db,'catalogs',r.id),v);Object.assign(r,v);c.replaceWith(linkCard(r))}catch(e){state.textContent='تعذر التغيير الآن.'}});
 const num=el('input',{className:'f',type:'number',min:1,placeholder:'رقم التصميم الذي اختاره الزبون'}),where=el('p',{className:'note'});
 const find=btn('أين هو؟',async()=>{const n=+num.value;if(!n)return num.focus();try{const m=(await fs.getDoc(fs.doc(db,'catalogs',r.id,'own','map'))).data(),x=m&&m.list.find(k=>k.n===n);
   if(!x){where.textContent='لا يوجد تصميم بهذا الرقم.';return}
   where.textContent='';where.append('في مجلد «'+x.folder+'»، رقمه هناك '+x.no+'. ',btn('افتحيه للتعديل',async()=>{
    if(x.id){const d=(await userDesigns()).find(k=>k.id===x.id);if(!d){where.textContent='هذا التصميم لم يعد في التطبيق.';return}setEditing({id:d.id,folder:d.folder});apply(fresh(d.items,true,{orn:true,font:true}))}
    else if(TPL[x.key]){setEditing({folder:x.folder});apply(tpl(x.key))}else{where.textContent='لم أجده.';return}
    close();try{showBar()}catch(e){}},'p'))}catch(e){where.textContent='تعذر البحث الآن.'}});
 c.append(el('b',{},r.title),state,el('div',{className:'link'},url),
  el('div',{className:'pick'},btn('انسخي الرابط',async e=>{try{await navigator.clipboard.writeText(url);e.target.textContent='نُسخ'}catch(err){}}),btn('افتحيه',()=>window.open(url,'_blank')),tg),
  el('label',{},'الزبون اختار رقماً؟'),num,row(find),where);return c}
function rulesCard(u){const uid=u?u.uid:'ادخلي أولاً ليظهر رقم حسابك هنا';
 const rules=`    match /catalogs/{c} {
      allow get: if (resource.data.on == true && !(resource.data.get('once', false) == true && resource.data.get('used', false) == true)) || (request.auth != null && request.auth.uid == '${uid}');
      allow list, create, delete: if request.auth != null && request.auth.uid == '${uid}';
      allow update: if (request.auth != null && request.auth.uid == '${uid}') || (resource.data.on == true && resource.data.get('once', false) == true && resource.data.get('used', false) != true && request.resource.data.used == true && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['used', 'usedAt']));
      match /p/{n} {
        allow read: if (get(/databases/$(database)/documents/catalogs/$(c)).data.on == true && !(get(/databases/$(database)/documents/catalogs/$(c)).data.get('once', false) == true && get(/databases/$(database)/documents/catalogs/$(c)).data.get('used', false) == true)) || (request.auth != null && request.auth.uid == '${uid}');
        allow write: if request.auth != null && request.auth.uid == '${uid}';
      }
      match /own/{d} {
        allow read, write: if request.auth != null && request.auth.uid == '${uid}';
      }
    }`;
 const t=el('textarea',{className:'rules f',readOnly:true,value:rules});
 return el('div',{className:'card'},el('p',{className:'note'},'حتى يفتح الزبون الرابط دون حساب، يجب أن يسمح Firebase بقراءة الكتالوج فقط. هذا لا يفتح تصاميمك ولا أي شيء آخر في حسابك.'),
  el('p',{className:'note'},'في موقع Firebase: Firestore Database ثم Rules. الصقي هذا النص قبل آخر قوسين «}» في الصفحة، ثم Publish.'),t,
  row(btn('انسخي النص',async e=>{try{await navigator.clipboard.writeText(rules);e.target.textContent='نُسخ'}catch(err){t.select()}})))}
})();
