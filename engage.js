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
'خطوبة: خاتم جانبي مرصّع':()=>[I('lib/19/p4/n2_16w.webp',945,1122,500),...inRing(944,985,40),...side()],
'خطوبة: خيط الجوهرة':()=>[I('lib/19/p4/n2_01w.webp',926,1068,500),...inRing(940,962,56),IM('lib/14/p2/cal_s03.webp',480,230,500,W),S('{s1}  &  {s2}',1690,84,'Pinyon Script',{x:430}),S(date,1800,28,'Cinzel',{x:430,ls:6})],
'خطوبة: خاتمان متشابكان':()=>[IM('lib/14/p2/cal_s03.webp',540,220,540,W),S(date,370,28,'Cinzel',{ls:6}),IM('lib/11/p1/r27_n.webp',540,1500,420,W),S('{I1}',1550,92,'Pinyon Script',{x:432}),S('♥',1552,30,'Cormorant Garamond',{x:536}),S('{I2}',1545,92,'Pinyon Script',{x:650}),names(1775,64)],
'خطوبة: مودة ورحمة':()=>[IM('lib/14/p2/cal_mawadda3.webp',540,270,390,W),IM('lib/11/p1/r30_n.webp',540,1555,270),S('{s1}  &  {s2}',1730,78,'Great Vibes'),S(date,1830,26,'Cinzel',{ls:6})],
'خطوبة: الثريتان':()=>[IM('lib/spark/chand-silver.webp',150,190,290),IM('lib/spark/chand-silver.webp',930,190,290),IM('lib/14/p2/cal_s03.webp',540,250,440,W),IM('lib/11/p1/u170_rr.webp',540,1500,300),names(1730,64),S('{s1}  &  {s2}',1825,34,'Cinzel',{ls:4})],
'خطوبة: الإطار المزخرف':()=>[I('lib/19/p2/fr_x_f17.webp',540,960,1030,{sy:1.14,color:'#ffffff'}),S('مبروك الخطوبة',260,92,'Aref Ruqaa'),S('Our Engagement',385,58,'Pinyon Script'),IM('lib/11/p1/u169_rr.webp',540,1520,400),names(1715,62),S(date,1805,26,'Cinzel',{ls:6})],
'خطوبة: خلقناكم أزواجا':()=>[IM('lib/14/p1/cal_heartzawj.webp',540,270,370,W),IM('lib/inline/09_vframe_cB1.svg',540,960,1000,{sy:1.23,color:'#ffffff'}),S('أحمد',1600,120,'Aref Ruqaa',{x:825}),IM('lib/11/p1/r30_n.webp',540,1600,200),S('مريم',1600,120,'Aref Ruqaa',{x:255}),S(date,1760,30,'Cinzel',{ls:7})]});
const F='الخطوبة';BUILT[F]=['خطوبة: خاتما الحرير','خطوبة: قلب مبروك','خطوبة: الدعاء والعروسان','خطوبة: الدعاء والفضة','خطوبة: خاتمان بين الاسمين','خطوبة: خاتم الألماس','خطوبة: إطار أبيض','خطوبة: زوايا بيضاء','خطوبة: خاتم وورد جانبي','خطوبة: خاتم جانبي مرصّع','خطوبة: خيط الجوهرة','خطوبة: خاتمان متشابكان','خطوبة: مودة ورحمة','خطوبة: الثريتان','خطوبة: الإطار المزخرف','خطوبة: خلقناكم أزواجا','أنيق: خطوبة','متحرك: خطوبة','متحرك: ثلج'];
FOLDERS.splice(FOLDERS.indexOf('خطوبة'),0,F)})();
