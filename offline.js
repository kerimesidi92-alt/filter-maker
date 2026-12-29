/* العمل بلا إنترنت: تشغيل الحافظ، وزر في «زهور وزخارف» لتنزيل المكتبة كلها مرة واحدة */
(function(){
if(!('serviceWorker' in navigator))return;
const TEST=/offline-test/.test(location.pathname);
navigator.serviceWorker.register('sw.js',TEST?{scope:'offline-test.html'}:{}).catch(()=>{});
let busy=false,said='';
async function count(){const c=await caches.open('fm-media-v1');return (await c.keys()).length}
function allFiles(){const s=new Set;for(const[,L]of ASSETS)for(const[f,t]of L){if(!f.startsWith('data:'))s.add(f);if(t&&!t.startsWith('data:'))s.add(t)}
 for(const r of document.styleSheets)try{for(const x of r.cssRules)if(x.cssText.includes('@font-face')){const m=x.cssText.match(/url\("?([^")]+)"?\)/);if(m)s.add(new URL(m[1],r.href||location.href).pathname.replace(/^.*?\/(fonts\/)/,'$1'))}}catch(e){}
 return[...s]}
async function getAll(btnEl,st){if(busy)return;busy=true;const L=allFiles(),c=await caches.open('fm-media-v1');let k=0,done=0,bad=0;
 await Promise.all(Array.from({length:8},async()=>{while(k<L.length){const u=L[k++];try{if(!await c.match(u,{ignoreSearch:true})){const r=await fetch(u);if(r.ok)await c.put(u,r);else bad++}}catch(e){bad++}done++;if(done%20===0)st.textContent='جار التنزيل: '+done+' من '+L.length}}));
 busy=false;said=bad?('تم، وبقي '+bad+' ملفًا لم يُنزَّل. أعيدي المحاولة لاحقًا.'):'تم: المكتبة والخطوط كلها في هاتفك، والتطبيق يعمل بلا إنترنت.';st.textContent=said}
const _p=panel;panel=function(){_p.apply(this,arguments);if(sel||tab!=='lib')return;const P=$('panel');if(P.querySelector('[data-off]'))return;
 const st=el('p',{role:'status'},said||'');st.style.cssText='margin:4px 0;font-size:13px;color:#7a6a6d';
 const b=btn('تنزيل المكتبة كلها للعمل بلا إنترنت',()=>getAll(b,st));b.dataset.off=1;
 const box=el('div',{},b,st);box.style.cssText='margin:6px 0 8px';P.prepend(box);
 if(!said)count().then(n=>{if(!st.textContent)st.textContent=n?('محفوظ في هاتفك الآن: '+n+' ملفًا. ما تفتحينه يُحفظ تلقائيًا.'):'ما تفتحينه يُحفظ تلقائيًا. والزر ينزّل الكل مرة واحدة (حوالي 200 ميغابايت).'})};
})();
