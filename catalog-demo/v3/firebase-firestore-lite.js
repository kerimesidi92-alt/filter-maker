/* نسخة تجربة فقط: تحفظ في هذا المتصفح (IndexedDB)، ولا شيء يصل إلى Firebase */
const DBP=new Promise(ok=>{const r=indexedDB.open('catalog-demo',1);r.onupgradeneeded=()=>r.result.createObjectStore('docs');r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)});
const tx=async(mode,fn)=>{const d=await DBP;return new Promise((ok,no)=>{const t=d.transaction('docs',mode),s=t.objectStore('docs'),r=fn(s);t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>no(t.error)})};
const all=async()=>{const d=await DBP;return new Promise(ok=>{const out={},c=d.transaction('docs').objectStore('docs').openCursor();c.onsuccess=()=>{const x=c.result;if(x){out[x.key]=x.value;x.continue()}else ok(out)}})};
export const getFirestore=()=>({});
export function doc(base,...segs){const path=base&&base.type==='col'?[base.path,...segs].join('/'):segs.join('/');return{type:'doc',path,id:path.split('/').pop()}}
export function collection(db,...segs){return{type:'col',path:segs.join('/')}}
export const where=(f,op,v)=>({f,op,v});export const orderBy=()=>null;
export const query=(c,...cons)=>({type:'col',path:c.path,cons:cons.filter(Boolean)});
const snap=(path,d)=>({id:path.split('/').pop(),exists:()=>d!==undefined,data:()=>d});
export async function getDoc(r){return snap(r.path,await tx('readonly',s=>s.get(r.path)))}
export async function getDocs(q){const s=await all(),out=[];for(const[p,d]of Object.entries(s)){if(!p.startsWith(q.path+'/'))continue;if(p.slice(q.path.length+1).includes('/'))continue;
 if((q.cons||[]).every(c=>c.op==='=='?d[c.f]===c.v:c.op==='>'?d[c.f]>c.v:true))out.push(snap(p,d))}return{docs:out,forEach:f=>out.forEach(f),size:out.length}}
export async function setDoc(r,d){await tx('readwrite',s=>s.put(JSON.parse(JSON.stringify(d)),r.path))}
export async function updateDoc(r,d){const old=await tx('readonly',s=>s.get(r.path))||{};await tx('readwrite',s=>s.put({...old,...d},r.path))}
export async function deleteDoc(r){await tx('readwrite',s=>s.delete(r.path))}
