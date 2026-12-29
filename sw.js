/* العمل بلا إنترنت: يحفظ التطبيق ومكتبته وخطوطه في الهاتف أول ما تُفتح، فيفتح التطبيق بعدها حتى بلا إنترنت.
   الصفحة والبرامج: تُجلب من الإنترنت أولًا (فتصل التحديثات فورًا) ثم من المحفوظ إن انقطع.
   الصور والخطوط: من المحفوظ أولًا (لا تتغير). لا يحذف شيئًا من تصاميمك، فهي محفوظة في هاتفك أصلًا. */
const SHELL='fm-shell-v1',MEDIA='fm-media-v1';
let SIM=false; // للتجربة فقط: يتصرف كأن الإنترنت مقطوع
self.addEventListener('message',e=>{if(e.data==='sim-offline')SIM=true;if(e.data==='sim-online')SIM=false});
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(SHELL);const page=new URL(self.registration.scope).pathname.endsWith('.html')?self.registration.scope:'./index.html';
  try{const r=await fetch(page,{cache:'no-cache'});const html=await r.clone().text();await c.put(page,r);
   const urls=[...html.matchAll(/(?:src|href)="([^"#]+?)"/g)].map(m=>m[1]).filter(u=>!/^(https?:|data:|mailto:)/.test(u));
   urls.push('monogram.html?v=4','calendar.html?v=2','app.webmanifest');
   await Promise.all(urls.map(u=>c.add(u).catch(()=>{})))}catch(err){}
  self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
const media=u=>/\/(lib|fonts)\//.test(u.pathname)||/\.(webp|png|jpe?g|woff2?|ttf|otf)$/i.test(u.pathname)||u.host==='www.gstatic.com';
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
 if(u.origin!==location.origin&&u.host!=='www.gstatic.com')return;
 if(media(u)){e.respondWith((async()=>{const c=await caches.open(MEDIA);const hit=await c.match(q,{ignoreSearch:u.origin===location.origin});if(hit)return hit;
   if(SIM)return Response.error();const r=await fetch(q);if(r.ok||r.type==='opaque')c.put(q,r.clone()).catch(()=>{});return r})());return}
 e.respondWith((async()=>{const c=await caches.open(SHELL);
   if(!SIM)try{const r=await fetch(q);if(r.ok)c.put(q,r.clone()).catch(()=>{});return r}catch(err){}
   return (await c.match(q))||(await c.match(q,{ignoreSearch:true}))||(q.mode==='navigate'?(await c.match(new URL(self.registration.scope).pathname.endsWith('.html')?self.registration.scope:'./index.html',{ignoreSearch:true})):null)||Response.error()})())});
