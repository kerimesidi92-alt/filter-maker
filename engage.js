/* مجلد «الخطوبة»: التصاميم التي اختارتها صاحبة التطبيق فقط */
(()=>{const S=(t,y,size,font,k={})=>T(t,y,size,font,{sh:1,...k}),IM=(src,x,y,w,e={})=>I(src,x,y,w,{sh:1,...e}),date='03 . 01 . 2027',names=(y,sz,k={})=>S('أحمد  و  مريم',y,sz,'Amiri',k),W={color:'#ffffff'};
const tall=()=>[IM('lib/14/p2/cal_s03.webp',540,230,540,W),S('{s1}',1405,104,'Great Vibes'),S('&',1500,60,'Cormorant Garamond'),S('{s2}',1595,104,'Great Vibes'),I('v:lnTS',540,1668,360,{color:'#ffffff',th:2}),S('{F1}',1710,24,'Cinzel',{ls:2}),S('{F2}',1748,24,'Cinzel',{ls:2}),S(date,1800,28,'Cinzel',{ls:6})];
/* حرفان داخل الخاتم: كل حرف في جهة وبينهما قلب */
const inRing=(x,y,z)=>[S('{I1}',y-z*.52,z,'Pinyon Script',{x:x-z*.52}),S('♥',y+2,z*.42,'Cormorant Garamond',{x}),S('{I2}',y+z*.56,z,'Pinyon Script',{x:x+z*.52})];
const side=()=>[IM('lib/14/p2/cal_s03.webp',500,230,520,W),...tall().slice(1)];
Object.assign(TPL,{
'خطوبة: خاتما الحرير':()=>[IM('lib/14/p2/cal_s03.webp',540,225,720,W),S('{s1} & {s2}',430,76,'Great Vibes'),IM('lib/11/p1/u169_rr.webp',540,1480,600),names(1765,62),S(date,1848,26,'Cinzel',{ls:6})],
'خطوبة: قلب مبروك':()=>[IM('lib/14/p1/cal_heartmb.webp',540,260,380,W),S('Engagement',510,76,'Pinyon Script'),IM('lib/11/p1/u169_rr.webp',540,1500,580),names(1765,60),S(date,1845,26,'Cinzel',{ls:6})],
'خطوبة: الدعاء والعروسان':()=>[IM('lib/14/p1/cal_bark.webp',540,210,940,W),S('مبروك الخطوبة',345,80,'Aref Ruqaa'),S(date,455,28,'Cinzel',{ls:6}),
 IM('lib/10/p1/s1_01_n.webp',920,1480,230),IM('lib/10/p1/s1_16_n.webp',165,1490,235),S('{K1}',1815,60,'Amiri',{x:895}),S('{K2}',1815,60,'Amiri',{x:180}),IM('lib/11/p1/r16_n.webp',540,1815,210)],
'خطوبة: الدعاء والفضة':()=>[IM('lib/14/p1/cal_baraka.webp',540,290,430,W),S('{s1}  &  {s2}',560,34,'Cinzel',{ls:5}),IM('lib/11/p1/ring_b2.webp',540,1545,310),names(1775,68),S(date,1858,24,'Cinzel',{ls:6})],
'خطوبة: خاتمان بين الاسمين':()=>[S('The Engagement of',250,100,'Pinyon Script'),S(date,370,30,'Cinzel',{ls:7}),IM('lib/11/p1/r08_n.webp',540,1590,230),S('أحمد',1590,112,'Aref Ruqaa',{x:855}),S('مريم',1590,112,'Aref Ruqaa',{x:225}),S('Ahmed',1730,76,'Great Vibes',{x:855}),S('Mariem',1730,76,'Great Vibes',{x:225})],
'خطوبة: خاتم الألماس':()=>[IM('lib/14/p2/cal_s03.webp',540,205,500,W),names(345,52),IM('lib/11/p1/ring_pave2.webp',540,1555,215),S('{s1} & {s2}',1718,80,'Pinyon Script'),S(date,1810,26,'Cinzel',{ls:6})],
'خطوبة: إطار أبيض':()=>[I('lib/inline/09_vframe_notch.svg',540,960,1010,{sy:1.232,color:'#ffffff'}),...tall()],
'خطوبة: زوايا بيضاء':()=>[I('lib/inline/09_vframe_cB.svg',540,960,1010,{sy:1.232,color:'#ffffff'}),...tall()],
'خطوبة: خاتم وورد جانبي':()=>[I('lib/19/p4/n2_12w.webp',770,1000,600),...inRing(973,996,46),...side()],
'خطوبة: خاتم جانبي مرصّع':()=>[I('lib/19/p4/n2_16w.webp',945,1122,500),...inRing(944,985,40),...side()]});
const F='الخطوبة';BUILT[F]=['خطوبة: خاتما الحرير','خطوبة: قلب مبروك','خطوبة: الدعاء والعروسان','خطوبة: الدعاء والفضة','خطوبة: خاتمان بين الاسمين','خطوبة: خاتم الألماس','خطوبة: إطار أبيض','خطوبة: زوايا بيضاء','خطوبة: خاتم وورد جانبي','خطوبة: خاتم جانبي مرصّع','أنيق: خطوبة','متحرك: خطوبة','متحرك: ثلج'];
FOLDERS.splice(FOLDERS.indexOf('خطوبة'),0,F)})();
