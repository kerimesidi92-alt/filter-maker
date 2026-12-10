/* مجلد «تصاميم جديدة»: كتابة موريتانية هادئة */
(()=>{const C='Cinzel',Im='Imperial Script',Th='Tholoth',Am='Amiri';
const S=(t,y,size,font,k={})=>T(t,y,size,font,{sh:1,...k});
const V=(n,px,y,w,k={})=>I('v:'+n,px,y,w,{color:'#ffffff',...k});
const bar=(px,y,len=40)=>V('lnTS',px,y,len,{r:90,th:2});
const line=(px,y,len)=>V('lnTS',px,y,len,{th:2});
const dateV=(y)=>[S('03',y,36,C),bar(540,y+44,34),S('01',y+88,36,C),bar(540,y+132,34),S('2027',y+176,36,C)];
const pair=(y,fy,size=58)=>[S('{A1}',y,size,Am,{x:805}),S('{A2}',y,size,Am,{x:275}),S('{F1}',fy,28,C,{x:805}),S('{F2}',fy,28,C,{x:275})];
const pic=(src,y,w,k={})=>I(src,540,y,w,{sh:1,...k});
const W={color:'#ffffff'};
const L=()=>[
/* 1 */[S('عقد قران',200,96,Th),S('The Wedding of the Year',285,34,C),S('Save the Date',348,58,Im),...dateV(425),pic('lib/11/p1/ring_b2.webp',1555,170),...pair(1560,1650)],
/* 2 */[S('ألف مبروك',205,92,Th),S('Celebrating the wedding of',292,34,C),S('Save the Date',355,60,Im),S('{A1}',1430,66,Am),pic('lib/26/p1/wrings.webp',1525,230,W),S('{A2}',1620,66,Am),line(540,1690,300),S('{F1}',1735,30,C),S('{F2}',1785,30,C),S('03 . 01 . 2027',1850,28,C)],
/* 3 */[pic('lib/14/p1/cal_allahumma.webp',225,560,W),S('For the Wedding of the Year',452,32,C),V('divider',540,502,220),S('{s1} & {s2}',1250,82,Im),I('lib/spark/cal-month.png',540,1535,600,{cal:{...calStart,mode:'month'}}),S('{A1}',1790,50,Am,{x:790}),V('heart',540,1792,40),S('{A2}',1790,50,Am,{x:290})],
/* 4 */[S('The Wedding of',250,112,Im),
 S('{F1}',700,27,C,{x:1030,r:90,ls:3}),S('&',915,30,C,{x:1030,r:90}),S('{F2}',1180,27,C,{x:1030,r:90,ls:3}),S('03 . 01 . 2027',960,30,C,{x:52,r:-90,ls:8}),bar(52,720,120),bar(52,1200,120),
 S('{A1}',1600,58,Am,{x:805}),V('swashHeart',540,1595,110),S('{A2}',1600,58,Am,{x:275}),S('{s1}',1690,70,Im,{x:805}),S('{s2}',1690,70,Im,{x:275})],
/* 5 */[pic('lib/14/p2/cal_line_mawadda.webp',210,820,W),S('Wedding of',345,66,Im),S('03 . 01 . 2027',415,32,C),
 S('{s1}',1370,100,Im,{x:330}),S('{F1}',1445,32,C,{x:360}),S('&',1520,86,Im,{x:540}),S('{F2}',1590,32,C,{x:660}),S('{s2}',1670,100,Im,{x:760}),line(540,1760,160),S('The wedding of the year',1805,28,C)],
/* 6 */[pic('lib/14/p1/cal_heartmb.webp',250,330,W),S('For the wedding of',455,34,C),S('{A1}',530,54,Am),S('{A2}',605,54,Am),
 pic('lib/spark/leaf-white.webp',1635,210,{x:930}),pic('lib/spark/leaf-white.webp',1635,210,{x:150,flip:true}),S('حب',1490,120,Th),S('{F1}',1600,40,C),S('{F2}',1655,40,C),S('03 . 01 . 2027',1740,34,C)],
/* 7 */[S('ختامه مسك',200,82,Th),S('Celebrating the wedding of',285,32,C),...dateV(360),
 ...monoPair('{M1}','{M2}',540,1420).map(o=>({...o,mono:[540,1420,230]})),S('{s1} & {s2}',1620,84,Im),line(540,1688,220),S('{F1}',1735,28,C),S('{F2}',1782,28,C)],
/* 8 */[S('عمر واحد واخترته معك',195,80,'Gulzar'),S('Save the Date',295,76,Im),S('03',385,52,C,{x:420}),bar(480,385,60),S('Janvier',370,30,C,{x:600}),S('2027',405,30,C,{x:600}),
 S('The wedding of',1480,34,C),S('{A1}',1570,58,Am,{x:810}),S('{A2}',1570,58,Am,{x:270}),bar(540,1560,34),S('&',1625,38,C),bar(540,1690,34),S('{F1}',1665,30,C,{x:810}),S('{F2}',1665,30,C,{x:270})]
];
const names=['خواتم بين الاسمين','اسم فوق اسم','الدعاء والتقويم','على الجانبين','مودة ورحمة','حب','زخرفتي','عمر واحد'].map(n=>'جديد: '+n);
names.forEach((n,i)=>TPL[n]=()=>L()[i]);
BUILT['تصاميم جديدة']=names;
})();
