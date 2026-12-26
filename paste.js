/* لصق مباشر: Ctrl+V يضع الصورة أو النص المنسوخ في التصميم المفتوح */
(()=>{
 const editable=t=>t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
 const shown=id=>{const e=document.getElementById(id);return e&&getComputedStyle(e).display!=='none'};
 const ar=s=>/[\u0600-\u06FF]/.test(s);
 document.addEventListener('paste',async e=>{
  if(editable(e.target)||editable(document.activeElement))return;
  if(!shown('app'))return;
  const cv=document.getElementById('c'),b=cv&&cv.getBoundingClientRect();if(!b||!b.width)return;
  const top=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2);if(!top||!document.getElementById('stage').contains(top))return;/* شاشة أخرى فوق التصميم */
  if(shown('sheet')||shown('mono')||shown('cal'))return;
  const cd=e.clipboardData;if(!cd)return;
  const files=[...(cd.files||[])].filter(f=>f.type.startsWith('image/'));
  if(!files.length)for(const it of cd.items||[])if(it.kind==='file'&&it.type.startsWith('image/')){const f=it.getAsFile();if(f)files.push(f)}
  if(files.length){e.preventDefault();let k=0;
   for(const f of files){try{const s=await shrink(await read(f));img(s);add(I(s,540+k*40,960+k*40,600))}catch(err){alertBox('تعذر لصق الصورة')}k++}
   return}
  const txt=(cd.getData('text/plain')||'').replace(/\r/g,'').trim();
  if(txt){e.preventDefault();add(T(txt,960,110,ar(txt)?'Aref Ruqaa':'Great Vibes'));return}
  if(cd.types&&[...cd.types].includes('Files')){e.preventDefault();alertBox('يمكن لصق الصور والنصوص فقط')}
 });
})();
