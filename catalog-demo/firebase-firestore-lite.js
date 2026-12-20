/* نسخة تجربة فقط: تحفظ في هذا المتصفح، ولا شيء يصل إلى Firebase */
const K='catalog-demo',load=()=>JSON.parse(localStorage.getItem(K)||'{}'),save=s=>localStorage.setItem(K,JSON.stringify(s));
export const getFirestore=()=>({});
export function doc(base,...segs){const path=base&&base.type==='col'?[base.path,...segs].join('/'):segs.join('/');return{type:'doc',path,id:path.split('/').pop()}}
export function collection(db,...segs){return{type:'col',path:segs.join('/')}}
export const where=(f,op,v)=>({f,op,v});export const orderBy=()=>null;
export const query=(c,...cons)=>({type:'col',path:c.path,cons:cons.filter(Boolean)});
const snap=(path,d)=>({id:path.split('/').pop(),exists:()=>d!==undefined,data:()=>d});
export async function getDoc(r){if(window.MOCKDENY&&r.path.startsWith('catalogs'))throw Object.assign(new Error('denied'),{code:'permission-denied'});return snap(r.path,load()[r.path])}
export async function getDocs(q){const s=load(),out=[];for(const[p,d]of Object.entries(s)){if(!p.startsWith(q.path+'/'))continue;if(p.slice(q.path.length+1).includes('/'))continue;
 if((q.cons||[]).every(c=>c.op==='=='?d[c.f]===c.v:c.op==='>'?d[c.f]>c.v:true))out.push(snap(p,d))}return{docs:out,forEach:f=>out.forEach(f),size:out.length}}
export async function setDoc(r,d){const s=load();s[r.path]=JSON.parse(JSON.stringify(d));save(s)}
export async function updateDoc(r,d){const s=load();s[r.path]={...s[r.path],...d};save(s)}
export async function deleteDoc(r){const s=load();delete s[r.path];save(s)}
