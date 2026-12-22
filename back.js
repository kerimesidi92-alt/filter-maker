/* مجلد «بلا عبارة»: التصميم المنقول إليه يحفظ مجلده الأصلي، وله زر يعيده إلى مجلده (أو مجلداته إن كان في أكثر من مجلد) بآخر رقم فيه */
const PLAIN='بلا عبارة';
const backLabel=d=>'أرجعيه إلى '+[...new Set(d.back.map(b=>String(b.folder).split(' › ').slice(1).join(' › ')))].join(' و ');
async function sendBack(id){const all=await userDesigns(),d=all.find(x=>String(x.id)===String(id));if(!d||!Array.isArray(d.back)||!d.back.length)return null;
 const last=(l,f)=>l.reduce((m,x)=>x.folder===f&&+x.n>m?+x.n:m,0);
 const[first,...rest]=d.back,{back,...me}=d,out=all.map(x=>x===d?{...me,folder:first.folder,n:last(all,first.folder)+1}:x);
 for(const e of rest){const c=JSON.parse(JSON.stringify(e));if(!c.items)c.items=JSON.parse(JSON.stringify(me.items));if(!c.id||out.some(x=>String(x.id)===String(c.id)))c.id=Date.now()+out.length;c.n=last(out,c.folder)+1;out.push(c)}
 const uf=await userFolders(),need=[...new Set(d.back.map(b=>b.folder))].filter(f=>!FOLDERS.includes(f)&&!uf.includes(f));if(need.length)await kset('folders',[...uf,...need]);
 return await kset('designs',out)?first.folder:null}
{const _tp=tplPanel;tplPanel=async function(P){await _tp(P);if(!folder||!String(folder).endsWith(' › '+PLAIN))return;
 const mine=(await userDesigns()).filter(d=>d.folder===folder&&Array.isArray(d.back)&&d.back.length);
 for(const card of P.querySelectorAll('.des > div')){const tag=card.querySelector('b.num'),d=tag&&mine.find(x=>String(x.n)===tag.textContent.trim());if(!d||card.querySelector('.backBtn'))continue;
  const b=btn(backLabel(d),async()=>{b.disabled=true;await sendBack(d.id);panel()},'x');b.classList.add('backBtn');card.append(b)}}}
{const _sb=showBar;showBar=function(){_sb();const id=editing&&editing.id;if(!id)return;
 userDesigns().then(all=>{const d=all.find(x=>String(x.id)===String(id)),bar=$('saveBar');if(!d||!Array.isArray(d.back)||!d.back.length||!bar||bar.querySelector('.backBtn'))return;
  const b=btn(backLabel(d),async()=>{b.disabled=true;const f=await sendBack(d.id);if(f){setEditing({id:d.id,folder:f});b.textContent='رجع إلى مكانه'}panel()});b.classList.add('backBtn');bar.append(row(b))})}}
