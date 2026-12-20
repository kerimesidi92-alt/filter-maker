/* نسخة تجربة فقط: حساب وهمي، ولا شيء يصل إلى Firebase */
const user={uid:'demo-user',email:''};const A={currentUser:user,authStateReady:async()=>{}};
export const getAuth=()=>A;export function onAuthStateChanged(a,cb){setTimeout(()=>cb(user),50);return()=>{}}
export class GoogleAuthProvider{setCustomParameters(){}}export const signInWithPopup=async()=>({user});export const signOut=async()=>{};
