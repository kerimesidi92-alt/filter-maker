/* التنقل بين تصاميم المجلد: زرّا «السابق» و«التالي» أعلى الشاشة، ويبقى المجلد مفتوحاً عند العودة إليه */
(function(){
 let holds=[],idx=-1,fol=null;
 const hdr=document.querySelector('header'),anchor=$('els');
 const mk=(id,t,fn)=>{const b=el('button',{id,textContent:t,onclick:fn});b.style.display='none';anchor.before(b);return b};
 const prev=mk('navPrev','› السابق',()=>go(-1)),cnt=el('span',{id:'navCnt'}),next=mk('navNext','التالي ‹',()=>go(1)),back=mk('navBack','📁 المجلد',()=>{tab='tpl';sel=null;panel();fit&&fit()});
 cnt.style.cssText='display:none;font-size:13px;white-space:nowrap';next.before(cnt);
 function show(){const on=holds.length>1&&idx>=0;for(const b of[prev,next,cnt])b.style.display=on?'':'none';back.style.display=holds.length&&idx>=0?'':'none';
  if(!on)return;cnt.textContent=(idx+1)+'/'+holds.length;prev.style.opacity=idx>0?1:.4;next.style.opacity=idx<holds.length-1?1:.4}
 function go(d){const j=idx+d;if(j<0||j>=holds.length)return;idx=j;holds[j]();show()}
 /* عند الضغط على تصميم في المجلد نحفظ ترتيب البطاقات الظاهرة قبل أن تُغلق الشاشة */
 $('panel').addEventListener('click',e=>{const b=e.target.closest('.des button');if(!b||b.classList.contains('x'))return;
  const all=[...$('panel').querySelectorAll('.des button:not(.x)')];const i=all.indexOf(b);if(i<0)return;
  holds=all.map(x=>x.onclick).filter(Boolean);idx=all.filter(x=>x.onclick).indexOf(b);fol=folder;show()},true);
})();
