/* مجموعتا أسماء في «الأسماء»: أسماؤكما الأصلية، ودحمان وخيرة. تضغطين واحدة فيظهر التطبيق كله بها، والكتالوج والصور يتبعانها */
(function(){
const ORIG={a1:'داه جدين',a2:'خداجة محمد لمين محم',s1:'Dah',s2:'Kadaje',f1:'DAH JEDEIN',f2:'KADAJE MED LMIN MAHAM'};
const NEW={a1:'دحمان أحمد',a2:'خيرة محمد',s1:'Dahmane',s2:'Kheira',f1:'DAHMANE AHMED',f2:'KHEIRA MOHAMED'};
const KEYS=['a1','a2','s1','s2','f1','f2'];
/* حيث يظهر اسم المرأة الأول فقط يظهر اسم الرجل الأول فقط */
TOKEN['{A1}']=()=>stretch(firstWord(NM.a1||'أحمد'));TOKEN['{K1}']=()=>kash(firstWord(NM.a1||'أحمد'));
const rest=v=>String(v||'').trim().split(/\s+/).slice(1).join(' ');
TOKEN['{famU1}']=()=>rest(NM.f1).toUpperCase();TOKEN['{famU2}']=()=>rest(NM.f2).toUpperCase();
TOKEN['{famUS2}']=()=>((NM.s2||'')+' '+(rest(NM.f2).split(/\s+/).pop()||'')).trim().toUpperCase();
/* الأسماء المكتوبة باليد في التصاميم تصير علامات تتبع المجموعة المختارة، والشكل كما هو */
const MAP={'Dah':'Ahmed','DAH':'AHMED','Kadaje':'Mariem','Khadaje':'Mariem','KADAJE':'MARIEM','KHADAJE':'MARIEM','DAH JEDEIN':'AHMED SALEM','KADAJE MED LMIN MAHAM':'MARIEM AHMED VALL',
 'Dah Jedein':'{F1}','Jedein':'{fam}','JEDEIN':'{famU1}','Med Lmin Maham':'{r2}','MED LMIN MAHAM':'{famU2}','KADAJE MAHAM':'{famUS2}',
 'Dah & Kadaje':'Ahmed & Mariem','Kadaje & Dah':'Mariem & Ahmed','داه  و  خداجة':'أحمد  و  مريم','داه و خداجة':'أحمد و مريم','Khadaje Thenat':'Mariem Thenat'};
const SKIP=/^(تصاميم للتصحيح|المصدَّرة|كل التصاميم|مولود|نجاح)/;
window.nameTag=list=>list.map(o=>{if(o.t!=='text'||o.tk||o.mono||typeof o.text!=='string')return o;const k=o.text.trim();return MAP[k]?{...o,tk:MAP[k],of:o.font}:o});
window.NSETS={orig:ORIG,new:NEW};
window.nameSet=()=>KEYS.every(k=>NM[k]===NEW[k])?'new':'orig';
/* التبديل: يُحفظ في «الأسماء» وينتقل مع المزامنة */
window.useSet=async function(k){const s=NSETS[k];const was=monoKey()===NM.monoFor;NM={...NM,...s,nset:k};if(was)NM.monoFor=monoKey();await kset('names',NM);items=fresh(items,true,{font:true});done();panel()};
const _pN=panel;panel=function(){_pN();if(tab!=='names')return;const P=$('panel');const cur=nameSet();
 const b1=btn('أسماؤنا: داه وخداجة',()=>useSet('orig'),cur==='orig'?'p':''),b2=btn('دحمان وخيرة',()=>useSet('new'),cur==='new'?'p':'');
 const box=el('div');box.style.cssText='border:2px solid #ead9de;border-radius:14px;padding:10px 12px;margin:6px 0 10px';
 box.append(el('b',{},'أسماء التطبيق'),el('p',{className:'note'},'اختاري الأسماء: كل التصاميم والكتالوج والصور تتبعها'),row(b1,b2));P.prepend(box)};
})();
