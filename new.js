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
(()=>{const C='Cinzel',Im='Imperial Script',Th='Tholoth',Am='Amiri',Cg='Cormorant Garamond',Gz='Gulzar';
const S=(t,y,size,font,k={})=>T(t,y,size,font,{sh:1,...k});
const P=(src,y,w,k={})=>I(src,540,y,w,{sh:1,...k});
const W={color:'#ffffff'};
const line=(x,y,len,k={})=>I('v:lnTS',x,y,len,{color:'#ffffff',th:2,...k});
const amp=(y,s=70,x=540)=>S('&',y,s,Im,{x});
const L=()=>[
/* 1 ستارة الكريستال */[P('lib/32/p1/004.webp',110,920),S('The Wedding of',450,100,Im),S('{A1}',1590,60,Am,{x:810}),amp(1595,96),S('{A2}',1590,60,Am,{x:270}),line(540,1690,520),S('{F1}',1740,30,C),S('{F2}',1788,30,C),S('03 . 01 . 2027',1855,28,C,{ls:6})],
/* 2 الأزهار المتدلية */[P('lib/03/p1/001.webp',130,1080),S('Save the Date',385,88,Im),S('03 . 01 . 2027',455,30,C,{ls:6}),S('{A1}',1500,76,Am),amp(1590,80),S('{A2}',1680,76,Am),S('{F1}',1775,28,C),S('{F2}',1820,28,C)],
/* 3 هلال الورد */[P('lib/14/p2/cal_s01.webp',200,430,W),S('For the Wedding of',325,34,C),S('{F1}',385,30,C),S('{F2}',430,30,C),P('cert/lib/bouquets/bq-white-ring.webp',1500,540),S('{A1}',1420,50,Am,{x:565}),amp(1495,68,565),S('{A2}',1570,50,Am,{x:565}),S('03 . 01 . 2027',1640,23,C,{x:565})],
/* 4 العروسان */[S('ألف مبروك',190,100,Th),S('Celebrating the wedding of',285,32,C),P('lib/10/p1/couple_mr1.webp',1600,380,{x:230}),S('{A1}',1500,66,Am,{x:740}),amp(1585,80,740),S('{A2}',1670,66,Am,{x:740}),line(740,1740,300),S('{F1}',1785,26,C,{x:740}),S('{F2}',1828,26,C,{x:740})],
/* 5 الفيونكة */[S('Celebrating the love of',190,34,C),S('{s1} & {s2}',280,100,Im),P('cert/lib/bows/bow-cream.webp',1480,190),S('{A1}',1660,58,Am,{x:790}),S('و',1665,46,Am),S('{A2}',1660,58,Am,{x:290}),S('{F1}',1745,28,C),S('{F2}',1790,28,C),S('03 . 01 . 2027',1860,26,C,{ls:6})],
/* 6 القوس */[P('lib/spark/arch.svg',985,980),P('lib/14/p2/cal_mawadda3.webp',320,300,W),S('{A1}',1500,58,Am),amp(1580,66),S('{A2}',1660,58,Am),S('{s1} & {s2}',1755,64,Im),S('03 . 01 . 2027',1830,26,C,{ls:6})],
/* 7 أسبوع الفرح */[S('Save the Date',230,126,Im),S('The Wedding of',335,34,C),S('{F1}',400,30,C),S('{F2}',445,30,C),P('lib/spark/cal-week.png',1505,760,{cal:{...calStart,mode:'week',stem:false}}),S('{A1}',1775,56,Am,{x:790}),I('v:heart',540,1777,40,W),S('{A2}',1775,56,Am,{x:290})],
/* 8 الفراشات */[S('عقد قران',200,96,Th),S('03 . 01 . 2027',295,30,C,{ls:6}),P('lib/spark/butterflies-white.webp',1380,300,{x:920}),S('{s1}',1530,110,Im,{x:300}),amp(1625,70,420),S('{s2}',1710,110,Im,{x:500}),line(330,1790,360),S('{A1}',1842,38,Am,{x:480}),S('و',1844,32,Am,{x:330}),S('{A2}',1842,38,Am,{x:180})],
/* 9 قلب البركة */[S('{s1}',190,120,Im,{x:430}),amp(270,60,540),S('{s2}',330,120,Im,{x:650}),P('lib/14/p1/cal_heart.webp',1520,330,W),S('{A1}',1760,50,Am,{x:830}),S('{A2}',1760,50,Am,{x:250}),S('03 . 01 . 2027',1830,28,C,{ls:6})],
/* 10 التاريخ الكبير */[S('The Wedding of',230,100,Im),S('03',1480,92,Cg,{x:180}),line(180,1545,100),S('01',1610,92,Cg,{x:180}),line(180,1675,100),S('27',1740,92,Cg,{x:180}),line(335,1610,350,{r:90}),S('{A1}',1500,70,Am,{x:700}),S('{F1}',1575,28,C,{x:700}),amp(1630,70,700),S('{A2}',1695,70,Am,{x:700}),S('{F2}',1770,28,C,{x:700})]
];
const names=['ستارة الكريستال','أزهار متدلية','إطار الورد','العروسان','الفيونكة','القوس','أسبوع الفرح','الفراشات','قلب البركة','التاريخ الكبير'].map(n=>'جديد: '+n);
names.forEach((n,i)=>TPL[n]=()=>L()[i]);
BUILT['تصاميم جديدة'].push(...names);
})();
(()=>{const C='Cinzel',Im='Imperial Script',Th='Tholoth',Am='Amiri';
const S=(t,y,size,font,k={})=>T(t,y,size,font,{sh:1,...k});
const P=(src,y,w,k={})=>I(src,540,y,w,{sh:1,...k});
const W={color:'#ffffff'};
const line=(x,y,len)=>I('v:lnTS',x,y,len,{color:'#ffffff',th:2});
const amp=(y,s=70,x=540)=>S('&',y,s,Im,{x});
/* ثريا نازلة من حافة السقف: السلسلة تبدأ من أعلى الشاشة */
const R_s=1.4111111111111112,R_l=1.8555555555555556;
const hang=(n,w,x=540,up=0)=>{const R={'chand-gold':690/640,'chand-silver':706/640,'chand-small':R_s,'chand-long':R_l};return I('lib/spark/'+n+'.webp',x,w*R[n]/2-up,w)};
const curtain=(n,w,r,cut,x=540)=>I('lib/32/p1/'+n+'.webp',x,w*r/2-w*r*cut,w);
const side=y=>[S('{A1}',y,58,Am,{x:810}),amp(y+4,86),S('{A2}',y,58,Am,{x:270})];
const stack=(y,x=540,sz=64)=>[S('{A1}',y,sz,Am,{x}),amp(y+85,72,x),S('{A2}',y+170,sz,Am,{x})];
const full=(y,x=540)=>[S('{F1}',y,28,C,{x}),S('{F2}',y+45,28,C,{x})];
const date=(y,x=540)=>S('03 . 01 . 2027',y,27,C,{x,ls:6});
const candle=y=>[P('lib/spark/candles.webp',y,260,{x:110}),P('lib/spark/candles.webp',y,260,{x:970,flip:true}),P('cert/lib/flowers/white-flowers.webp',y+110,230,{x:90,r:-20}),P('cert/lib/flowers/white-flowers.webp',y+110,230,{x:990,r:20,flip:true})];
const L=()=>[
/* 1 */[hang('chand-gold',660,540,75),P('lib/14/p2/cal_s01.webp',665,360,W),...side(1510),line(540,1595,460),...full(1645),date(1760)],
/* 2 */[hang('chand-gold',560,60,50),hang('chand-gold',560,1020,50),hang('chand-small',300,540),S('The Wedding of',525,96,Im),...side(1590),...full(1700),date(1820)],
/* 3 */[hang('chand-small',420,170),hang('chand-small',420,910),hang('chand-long',300,540),S('{s1} & {s2}',680,92,Im),...stack(1450),...full(1730),...candle(1700)],
/* 4 */[hang('chand-silver',680,540,80),P('lib/14/p2/cal_line_mawadda.webp',670,720,W),...stack(1390),...full(1655),date(1765)],
/* 5 */[hang('chand-small',330,150,70),hang('chand-long',400,540,110),hang('chand-small',330,930,70),P('lib/14/p1/cal_heartmb.webp',650,260,W),S('Celebrating the wedding of',820,30,C),...side(1590),line(540,1675,460),...full(1725),date(1840)],
/* 6 */[P('lib/03/p1/001.webp',130,1080),S('Save the Date',400,116,Im),date(490),...stack(1440),...full(1720)],
/* 7 */[curtain('005',1120,1,.33),S('The Wedding of',650,100,Im),...side(1590),line(540,1675,460),...full(1725),date(1840)],
/* 8 */[curtain('002',340,1464/736,.035,165),{...curtain('002',340,1464/736,.035,915),flip:true},P('lib/14/p2/cal_s01.webp',300,370,W),S('The Wedding of',455,66,Im),S('03 . 01 . 2027',525,26,C,{ls:5}),...stack(1480),...full(1750)]
];
const names=['ثريا ذهبية','ثلاث ثريات','ثريات وشموع','ثريا فضية','ثريات وألف مبروك','أزهار متدلية ٢','ستارة الثريا','شلالان'].map(n=>'جديد: '+n);
names.forEach((n,i)=>TPL[n]=()=>L()[i]);
BUILT['تصاميم جديدة'].push(...names);
})();
/* فراشات */
(()=>{const C='Cinzel',Im='Imperial Script',Th='Tholoth',Am='Amiri';
const S=(t,y,size,font,k={})=>T(t,y,size,font,{sh:1,...k});
const P=(src,y,w,k={})=>I(src,540,y,w,{sh:1,...k});
const W={color:'#ffffff'};
const line=(x,y,len,k={})=>I('v:lnTS',x,y,len,{color:'#ffffff',th:2,...k});
const B=(x,y,w,k={})=>I('lib/spark/butterflies-white.webp',x,y,w,k);
const L=()=>[
/* 27 فراشات على الجانبين */[P('lib/14/p2/cal_line_mawadda.webp',200,820,W),S('The Wedding of',335,70,Im),B(150,760,260),B(930,1180,260,{flip:true}),
 S('{A1}',1580,60,Am,{x:805}),S('&',1585,80,Im),S('{A2}',1580,60,Am,{x:275}),line(540,1680,420),S('{F1}',1730,29,C),S('{F2}',1778,29,C),S('03 . 01 . 2027',1845,28,C,{ls:6})],
/* 28 فراشات من فوق */[B(890,330,330),S('Save the Date',230,96,Im,{x:410}),S('03 . 01 . 2027',305,30,C,{x:410,ls:6}),
 S('{s1}',1500,120,Im,{x:430}),S('&',1585,70,Im),S('{s2}',1675,120,Im,{x:650}),S('{A1}',1800,46,Am,{x:760}),S('و',1805,34,Am),S('{A2}',1800,46,Am,{x:320})],
/* 29 فراشات حول الزخرفة */[S('ألف مبروك',210,92,Th),S('Celebrating the wedding of',330,32,C),
 ...monoPair('{M1}','{M2}',540,1440).map(o=>({...o,mono:[540,1440,230]})),B(200,1420,190),B(880,1420,190,{flip:true}),S('{s1} & {s2}',1650,84,Im),line(540,1718,220),S('{F1}',1765,28,C),S('{F2}',1812,28,C)],
/* 30 فراشات والتقويم */[P('lib/14/p1/cal_allahumma.webp',215,540,W),S('For the Wedding of',435,32,C),B(930,760,230),
 S('{s1} & {s2}',1270,86,Im),I('lib/spark/cal-month.png',540,1535,580,{cal:{...calStart,mode:'month'}}),S('{A1}',1800,48,Am,{x:790}),I('v:heart',540,1802,38,W),S('{A2}',1800,48,Am,{x:290})],
/* 31 ركنان متقابلان */[B(920,300,270),B(160,1560,270,{flip:true,flipV:true}),S('عقد قران',220,104,Th,{x:430}),S('03 . 01 . 2027',310,30,C,{x:430,ls:6}),
 S('{A1}',1540,66,Am,{x:640}),S('&',1625,70,Im,{x:640}),S('{A2}',1710,66,Am,{x:640}),S('{F1}',1800,27,C,{x:640}),S('{F2}',1845,27,C,{x:640})],
/* 32 فراشة وخط طويل */[S('The Wedding of',240,110,Im),B(140,640,230),B(940,1000,230,{flip:true}),
 S('{A1}',1520,72,Am),S('&',1605,64,Im),S('{A2}',1690,72,Am),line(540,1760,200),S('{F1}',1805,28,C),S('{F2}',1850,28,C)]
];
const names=['فراشات على الجانبين', 'فراشات من فوق', 'فراشات والزخرفة', 'فراشات والتقويم', 'فراشات ركنين', 'فراشات متفرقة'].map(n=>'جديد: '+n);
names.forEach((n,i)=>TPL[n]=()=>L()[i]);
BUILT['تصاميم جديدة'].push(...names);
})();
/* الثريات في «زهور وزخارف» */
ASSETS.unshift(['ثريات',[...['chand-gold','chand-silver','chand-small','chand-long'].map(n=>['lib/spark/'+n+'.webp','lib/spark/t/'+n+'.webp']),...['001','002','003','004','005'].map(n=>['lib/32/p1/'+n+'.webp','lib/32/p1/t/'+n+'.webp']),...['candles','lights'].map(n=>['lib/spark/'+n+'.webp','lib/spark/t/'+n+'.webp'])]]);

/* خطوط وزخارف فاصلة في «زهور وزخارف» */
ASSETS.unshift(['خطوط وزخارف فاصلة',Array.from({length:55},(_,i)=>{const n='d'+String(i+1).padStart(2,'0');return['lib/dividers/'+n+'.webp','lib/dividers/t/'+n+'.webp']})]);

/* نصوص المناسبات في «زهور وزخارف» */
ASSETS.unshift(['نصوص المناسبات',Array.from({length:85},(_,i)=>{const n='p'+String(i+1).padStart(2,'0');return['lib/phrases/'+n+'.webp','lib/phrases/t/'+n+'.webp']})]);

/* «جديد»: عناصر جديدة (خواتم وشريط) */
ASSETS.unshift(['جديد',['rings1','rings2','rings3','rings4','rings5'].map(n=>['lib/new/'+n+'.webp','lib/new/t/'+n+'.webp'])]);

/* «صوري»: صور تأتي من ملف تستورده صاحبة التطبيق، وتبقى في جهازها فقط */
async function showPics(){const list=await kget('mypics')||[];if(ASSETS[0]?.[0]==='صوري')ASSETS.shift();if(list.length)ASSETS.unshift(['صوري',list.map(p=>[p.src,p.src])])}
showPics();
