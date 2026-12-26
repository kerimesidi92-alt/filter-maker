/* «خط عربي»: صور لوحة Arabic calligraphy، قسمان: بلا خلفية، والأصل */
(()=>{const N=[...Array(120)].map((_,i)=>i+1);const mk=(k,l)=>l.map(n=>['lib/ac/'+k+'/'+n+'.webp','lib/ac/'+k+'/t/'+n+'.webp']);
const at=Math.max(0,ASSETS.findIndex(a=>a[0]==='جديد')+1);
ASSETS.splice(at,0,['خط عربي: بلا خلفية',mk('tr',N.filter(n=>n!==80))],['خط عربي: الأصل',mk('or',N)])})();
