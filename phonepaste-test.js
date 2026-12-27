/* اللصق على الهاتف: زر «لصق» يضع النص أو الصورة المنسوخة في التصميم، وقائمة «لصق» تظهر من جديد عند الضغط المطوّل في مربعات الكتابة */
(function(){
document.head.append(el('style',{textContent:'input,textarea,[contenteditable]{-webkit-touch-callout:default!important;-webkit-user-select:text!important;user-select:text!important}'}));
const ar=s=>/[\u0600-\u06FF]/.test(s);
const putText=t=>add(T(t,960,110,ar(t)?'Aref Ruqaa':'Great Vibes'));
const putImg=async b=>{const s=await shrink(await read(b));img(s);add(I(s,540,960,600))};
async function pasteNow(){const cb=navigator.clipboard;if(!cb){alertBox('هذا المتصفح لا يسمح باللصق من زر. اضغطي مطولاً في مربع الكتابة ثم «لصق».');return}
 try{if(cb.read){const its=await cb.read();for(const it of its){const ty=it.types.find(x=>x.startsWith('image/'));if(ty){await putImg(await it.getType(ty));return}}
   for(const it of its)if(it.types.includes('text/plain')){const t=(await (await it.getType('text/plain')).text()).replace(/\r/g,'').trim();if(t){putText(t);return}}}
  const t=((await cb.readText())||'').replace(/\r/g,'').trim();if(t){putText(t);return}alertBox('لا يوجد شيء منسوخ الآن')}
 catch(e){try{const t=((await cb.readText())||'').replace(/\r/g,'').trim();if(t){putText(t);return}}catch(_){}alertBox('لم يسمح الهاتف باللصق. اضغطي «لصق» في الفقاعة التي يظهرها الهاتف، أو اسمحي للمتصفح بالوصول إلى الحافظة.')}}
window.pasteNow=pasteNow;
const _pP=panel;panel=function(){_pP();if(sel||tab!=='add')return;const P=$('panel');if(P.querySelector('[data-paste]'))return;
 const ph=[...P.querySelectorAll('button')].find(b=>/صورة من هاتفك/.test(b.textContent));if(!ph)return;const b=btn('لصق المنسوخ',pasteNow);b.dataset.paste=1;ph.after(b)};
})();
