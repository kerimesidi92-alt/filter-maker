/* عبارات زفاف وخطوبة جديدة من Pinterest (بخلفية شفافة)، قسمان في المكتبة بعد «نصوص المناسبات» */
(function(){
const mk=(p,n)=>Array.from({length:n},(_,i)=>{const f=p+String(i+1).padStart(2,'0');return['lib/phrases-new/'+f+'.webp','lib/phrases-new/t/'+f+'.webp']});
const at=ASSETS.findIndex(a=>a[0]==='نصوص المناسبات');
ASSETS.splice(at<0?ASSETS.length:at+1,0,['عبارات الزفاف الجديدة',mk('w',31)],['عبارات الخطوبة الجديدة',mk('e',19)]);
})();
