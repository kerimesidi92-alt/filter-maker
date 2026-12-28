/* «حرفان متداخلان»: حرف كبير وبداخله حرف صغير (مثل D وبداخله K)، عنصر عادي لا يستبدله التطبيق بالزخرفة. تغيّرين الحرفين من مربع الكتابة و«الحرف الداخلي» */
(function(){
const first=v=>String(v||'').trim().charAt(0).toUpperCase();
function addInterlock(){const a=first(NM.s1)||'A',b=first(NM.s2)||'M';const k=2.2;add(T(a,960-23*k,160*k,'Amiri',{x:540,sub:b,subS:.54,subX:0,subY:.206}))}
window.addInterlock=addInterlock;
const _pI=panel;panel=function(){_pI();if(sel||tab!=='add')return;const P=$('panel');if(P.querySelector('[data-ilk]'))return;
 const ref=[...P.querySelectorAll('button')].find(b=>/حرفا العروسين/.test(b.textContent));if(!ref)return;const b=btn('حرفان متداخلان',addInterlock);b.dataset.ilk=1;ref.after(b)};
})();
