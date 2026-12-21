/* مزامنة: ما تصنعينه (تصاميم، مجلدات، زخارف، صور، خطوط، أسماء) يُحفظ في حسابك ويظهر في كل أجهزتك.
   القاعدة: لا شيء يُمحى من السحابة؛ الحذف علامة فقط. */
(()=>{
const VER='13.5.0',BASE='https://www.gstatic.com/firebasejs/'+VER+'/firebase-';
const CONFIG={apiKey:'AIzaSyDR8TjrKONGnyepjkNjsiJCZXjdvaFgibE',authDomain:'filter-maker-9e1b9.firebaseapp.com',projectId:'filter-maker-9e1b9',appId:'1:458394373254:web:e486dad0dfc72c70ad1507'};
const KEYS=['designs','folders','hidden','myorn','mypics','fonts','names','trash'],LONG=2000,PART=900000,MARK='\u0001blob:';
/* d تصميم، f مجلد، h قالب محذوف، o زخرفة، p صورة، t خط، x تصميم في المحذوفات */
const LISTS={d:['designs',v=>v.id],f:['folders',v=>v],h:['hidden',v=>v],o:['myorn',v=>v.id],p:['mypics',v=>v.id],t:['fonts',v=>v.name],x:['trash',v=>v.id]};
const rawSet=kset;let touched=0,running=false,again=false,timer=0,last=0,user=null,F=null,state='out',why='';

const hex=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const seen=new Map(),jh=new Map(),f64=new Map();
/* نحفظ ترميز الخطوط حتى لا نعيده في كل مزامنة (كان يبطئ التطبيق) */
const fontData=f=>{const k=f.name+':'+(f.buf&&f.buf.byteLength);let v=f64.get(k);if(v===undefined){v=b64(f.buf);f64.set(k,v)}return v};
async function pack(value){const blobs=new Map();
 const walk=async v=>{if(typeof v==='string'){if(v.length<LONG)return v;let h=seen.get(v);if(!h){h=await hex(v);seen.set(v,h)}blobs.set(h,v);return MARK+h}
  if(Array.isArray(v)){const a=[];for(const x of v)a.push(await walk(x));return a}
  if(v&&typeof v==='object'){const o={};for(const k of Object.keys(v))if(v[k]!==undefined)o[k]=await walk(v[k]);return o}return v};
 const j=JSON.stringify(await walk(value));let h=jh.get(j);if(!h){h=await hex(j);if(jh.size>3000)jh.clear();jh.set(j,h)}return{j,h,blobs,value}}

const look=d=>JSON.stringify([d.folder,d.title||'',(d.items||[]).map(o=>Object.keys(o).filter(k=>!['tk','of','mono'].includes(k)).sort().map(k=>[k,o[k]]))]);
const tags=d=>(d.items||[]).filter(o=>o.tk||o.mono).length;
const hasNames=n=>!!n&&['a1','a2','s1','s2','f1','f2','mono'].some(k=>n[k]);
async function readLocal(){const raw={};for(const k of KEYS)raw[k]=await kget(k);const map=new Map();
 for(const[p,[key,id]]of Object.entries(LISTS))for(const item of raw[key]||[]){const value=p==='t'?{name:item.name,data:fontData(item)}:item;map.set(p+':'+id(item),await pack(value))}
 if(hasNames(raw.names))map.set('n',await pack(raw.names));return{map,raw}}

/* السحابة */
const col=n=>F.fs.collection(F.db,'users',user.uid,n),ref=(n,id)=>F.fs.doc(F.db,'users',user.uid,n,id);
async function listCloud(){const out=new Map();(await F.fs.getDocs(col('rec'))).forEach(s=>out.set(decodeURIComponent(s.id),s.data()));return out}
async function listSince(t){const out=new Map();(await F.fs.getDocs(F.fs.query(col('rec'),F.fs.where('t','>',t)))).forEach(s=>out.set(decodeURIComponent(s.id),s.data()));return out}
let forceFull=false;
const put=(key,data)=>F.fs.setDoc(ref('rec',encodeURIComponent(key)),data);
async function putBlob(h,text){const n=Math.ceil(text.length/PART);for(let i=n-1;i>=0;i--)await F.fs.setDoc(ref('blobs',i?h+'_'+i:h),{n,s:text.slice(i*PART,(i+1)*PART)})}
async function getBlob(h){const first=await F.fs.getDoc(ref('blobs',h));if(!first.exists())throw new Error('missing blob');let{n,s}=first.data();
 for(let i=1;i<n;i++){const part=await F.fs.getDoc(ref('blobs',h+'_'+i));if(!part.exists())throw new Error('missing blob');s+=part.data().s}return s}
async function unpack(j,cache){const walk=async v=>{if(typeof v==='string'){if(!v.startsWith(MARK))return v;const h=v.slice(MARK.length);if(!cache.has(h))cache.set(h,await getBlob(h));return cache.get(h)}
  if(Array.isArray(v)){const a=[];for(const x of v)a.push(await walk(x));return a}
  if(v&&typeof v==='object'){const o={};for(const k of Object.keys(v))o[k]=await walk(v[k]);return o}return v};
 return walk(JSON.parse(j))}

async function syncOnce(){const mark=touched,local=await readLocal();
 let meta=await kget('sync');const fresh=!meta||meta.uid!==user.uid;
 if(fresh){meta={uid:user.uid,base:{},blobs:[]};if(!await kget('presync'))await rawSet('presync',local.raw)}
 /* قراءة كاملة للسحابة نادرة (حصة Firebase المجانية محدودة)؛ الباقي نقرأ فيه الجديد فقط */
 const full=fresh||forceFull||!meta.pull||Date.now()-meta.pull>6048e5;forceFull=false;const started=Date.now();
 const cloud=full?await listCloud():await listSince(meta.pull-300000);
 const base={...meta.base},sent=new Set(meta.blobs),cache=new Map();
 for(const q of local.map.values())for(const[h,s]of q.blobs)cache.set(h,s);
 const down=[],up=[];
 const keys=full?new Set([...local.map.keys(),...cloud.keys()]):new Set([...cloud.keys(),...[...local.map].filter(([k,q])=>q.h!==(base[k]??null)).map(([k])=>k),...Object.keys(base).filter(k=>!local.map.has(k))]);
 for(const key of keys){
  const mine=local.map.get(key),doc=cloud.get(key),l=mine?mine.h:null,r=doc&&!doc.del?doc.h:null,b=base[key]??null;
  if(!doc&&!full){if(mine)up.push([key,mine]);else{const s=await F.fs.getDoc(ref('rec',encodeURIComponent(key)));if(s.exists()&&!s.data().del)up.push([key,null,s.data()]);else delete base[key]}}
  else if(!doc){if(mine)up.push([key,mine]);else delete base[key]}
  else if(l===r){if(l)base[key]=l;else delete base[key]}
  else if(l===b)down.push([key,doc.del?null:doc]);
  else if(r===b)up.push([key,mine||null,doc]);
  else if(!mine)down.push([key,doc]);
  else if(!r)up.push([key,mine]);
  else if(key==='n'){const theirs=await unpack(doc.j,cache),both={...theirs};for(const[k,v]of Object.entries(mine.value))if(v||!(k in both))both[k]=v;
   const q=await pack(both);down.push([key,{j:q.j,h:q.h}]);up.push([key,q])}
  else if(key.startsWith('d:')){const theirs=await unpack(doc.j,cache);
   /* نفس الشكل والفرق في وسوم الأسماء المخفية فقط: لا نكرره، ونُبقي النسخة ذات الوسوم الأكثر */
   if(look(theirs)===look(mine.value)){if(tags(mine.value)>tags(theirs))up.push([key,mine]);else down.push([key,doc]);continue}
   /* عُدّل في جهازين: نُبقي النسختين */const copy={...mine.value,id:Date.now()+Math.floor(Math.random()*1000)};
   const q=await pack(copy);down.push([key,doc]);down.push(['d:'+copy.id,{j:q.j,h:q.h}]);up.push(['d:'+copy.id,q])}
  else up.push([key,mine])}
 /* أولاً ننزّل كل ما نحتاجه، ثم نكتب دفعة واحدة */
 const got=[];for(const[key,doc]of down)got.push([key,doc?await unpack(doc.j,cache):null,doc?doc.h:null]);
 if(mark!==touched){again=true;return}
 if(got.length)await applyLocal(local.raw,got);
 for(const[key,,h]of got){if(h)base[key]=h;else delete base[key]}
 let pull=meta.pull||0;const save=()=>rawSet('sync',{uid:user.uid,base,blobs:[...sent],pull});await save();
 let n=0;for(const[key,q,old]of up){say('busy',++n+' / '+up.length);
  if(q){for(const[h,s]of q.blobs)if(!sent.has(h)){await putBlob(h,s);sent.add(h)}
   await put(key,{h:q.h,j:q.j,del:false,t:Date.now()});base[key]=q.h}
  else{await put(key,{h:old.h,j:old.j,del:true,t:Date.now()});delete base[key]}
  if(n%10===0)await save()}
 pull=started;await save()}

async function applyLocal(raw,got){const changed=new Set();
 for(const[p,[key,id]]of Object.entries(LISTS)){const mine=got.filter(([k])=>k.startsWith(p+':'));if(!mine.length)continue;
  let list=[...(raw[key]||[])];
  for(const[k,value]of mine){const name=k.slice(2),at=list.findIndex(x=>String(id(x))===name);
   if(value===null){if(at>=0)list.splice(at,1);continue}
   let item=value;
   if(p==='t'){item={name:value.name,buf:unb64(value.data)};await addFont(item.name,item.buf).catch(()=>{})}
   if(at>=0)list[at]=item;
   else if(p==='d'){const i=list.findIndex(x=>x.id>item.id);list.splice(i<0?list.length:i,0,item)}
   else list.push(item)}
  if(!await rawSet(key,list))throw new Error('storage');changed.add(key)}
 const names=got.find(([k])=>k==='n');
 if(names){NM=names[1]||{};await rawSet('names',NM);await rawSet('kept2',1);changed.add('names')}
 if(changed.has('myorn'))MINE=await kget('myorn');
 if(changed.has('mypics'))await showPics();
 const a=document.activeElement;if(!(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)))panel();
 draw()}

let dirty=false;
async function run(){if(!user)return;if(running){again=true;return}running=true;dirty=false;say('busy');
 try{if(!await DB)throw new Error('storage');do{again=false;await syncOnce()}while(again&&user);last=Date.now();say('ok')}
 catch(e){console.warn('sync',e);
  if(e&&e.code==='permission-denied'){say('err','هذا الحساب غير مسموح له. ادخلي بحساب Google الذي أنشأنا به Firebase.');await F.auth.signOut(F.a)}
  else say('err',navigator.onLine?'تعذرت المزامنة الآن. تصاميمك باقية في هذا الجهاز.':'لا يوجد إنترنت. ستتم المزامنة عند عودته.')}
 finally{running=false}}
const later=ms=>{clearTimeout(timer);timer=setTimeout(run,ms)};
kset=async function(k,v){const out=await rawSet(k,v);if(KEYS.includes(k)){touched++;if(user){dirty=true;say(state)}}return out};
/* الحفظ في الجهاز فوري؛ الإرسال إلى السحابة بزر «زامني» أو كل 5 دقائق إن وُجد تغيير، أو عند مغادرة الصفحة */
setInterval(()=>{if(user&&dirty&&!running&&navigator.onLine)run()},300000);
addEventListener('pagehide',()=>{if(user&&dirty&&!running)run()});
addEventListener('online',()=>{if(dirty)later(500)});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(user&&dirty&&!running)run()}else if(Date.now()-last>20000)later(300)});

/* الزر في الأعلى */
const button=el('button',{id:'cloud',type:'button'},'☁ دخول');$('undo').before(button);
function say(s,text=''){state=s;why=text;button.textContent=s==='out'?'☁ دخول':s==='busy'?'☁ …':s==='ok'?(dirty?'☁ زامني':'☁ ✓'):'☁ !';button.title=text;
 const note=$('cloudNote');if(note)note.textContent=words()}
const words=()=>state==='ok'&&dirty?'يوجد تعديلات محفوظة في هذا الجهاز لم تُرسل بعد. اضغطي «زامني» أو انتظري 5 دقائق.':state==='ok'?'✓ كل تصاميمك محفوظة في حسابك. افتحي التطبيق في أي جهاز وادخلي بنفس الحساب.':state==='busy'?'جار الحفظ… '+why+' — أبقي التطبيق مفتوحاً.':why||'ادخلي بحساب Google لتُحفظ تصاميمك وتظهر في كل أجهزتك.';
function sheet(){$('msg').textContent='';const note=el('p',{id:'cloudNote',role:'status'},words());$('prev').textContent='';$('prev').append(note);
 if(user)$('prev').append(el('p',{dir:'ltr'},user.email||''),row(btn('زامني الآن',()=>{forceFull=true;run()},'p'),btn('خروج',async()=>{await F.auth.signOut(F.a);sheet()})));
 $('sheet').style.display='block'}
button.onclick=()=>{
 if(user){if(dirty&&!running){run();return}return sheet()}
 if(!F){alertBox('تعذر تحميل خدمة الدخول. تأكدي من الإنترنت ثم أعيدي فتح التطبيق.');return}
 const g=new F.auth.GoogleAuthProvider();g.setCustomParameters({prompt:'select_account'});
 F.auth.signInWithPopup(F.a,g).then(()=>sheet(),e=>{if(!/popup-closed|cancelled-popup/.test(e.code||''))alertBox('تعذر الدخول. جرّبي من Safari أو Chrome. ('+(e.code||e.message)+')')})};

(async()=>{try{const[app,auth,fs]=await Promise.all(['app','auth','firestore-lite'].map(n=>import(BASE+n+'.js')));
 const a0=app.initializeApp(CONFIG),a=auth.getAuth(a0);F={auth,fs,a,db:fs.getFirestore(a0)};
 /* ننتظر اكتمال فتح التطبيق */
 while(!hist.length)await new Promise(r=>setTimeout(r,100));
 auth.onAuthStateChanged(a,u=>{user=u;if(u)later(100);else if(state!=='err')say('out');else button.textContent='☁ دخول'})}
catch(e){console.warn('sync unavailable',e)}})();
})();
