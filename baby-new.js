/* عبارات المواليد من Pinterest (بخلفية شفافة): ثلاثة أقسام في المكتبة قبل «أطفال» */
(function(){
const mk=(p,n)=>Array.from({length:n},(_,i)=>{const f=p+String(i+1).padStart(2,'0');return['lib/baby-new/'+f+'.webp','lib/baby-new/t/'+f+'.webp']});
const at=ASSETS.findIndex(a=>a[0]==='أطفال');
ASSETS.splice(at<0?ASSETS.length:at,0,['مواليد: Baby Boy',mk('b',20)],['مواليد: Baby Girl',mk('g',19)],['مواليد: ترحيب وولد أم بنت',mk('n',23)]);
})();
