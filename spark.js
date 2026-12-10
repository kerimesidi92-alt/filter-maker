/* تصاميم متلألئة: خيوط لامعة وكتابة هادئة */
TOKEN['{w1}']=()=>firstWord(NM.a1||'أحمد');TOKEN['{w2}']=()=>firstWord(NM.a2||'مريم');
const TOPH={g:488,s:488,h:270,d:478};
(()=>{const G='foil:ذهبي فاتح',S='foil:فضي',W='#ffffff';
const rain=(n,h,k={})=>I('lib/spark/'+n+'.webp',540,h/2,1080,k);
const rule=(y,c,w=170)=>{const col=c===W?W:c===S?'#d6dadf':'#e8c77a',len=w-22;return[...[-1,1].map(k=>I('v:lnTS',540+k*(22+len/2),y,len,{color:col,th:2})),I('v:divider',540,y,120,{color:col})]};
const top=(c,y=0)=>[T('Celebrating the wedding of',215+y,40,'Cinzel'),T('Save the Date',320+y,124,'Pinyon Script',{color:c}),...rule(410+y,c),T('03  ·  Janvier  ·  2027',465+y,42,'Cinzel')];
const split=(c,line)=>[T('{A1}',1520,86,'Aref Ruqaa',{x:790,color:c}),T('{A2}',1520,86,'Aref Ruqaa',{x:290,color:c}),T('&',1575,70,'Pinyon Script'),T('{F1}',1630,32,'Cinzel',{x:790}),T('{F2}',1630,32,'Cinzel',{x:290}),...rule(1720,line)];
const orn=(c,line)=>[...monoPair('{M1}','{M2}',540,1330).map(o=>({...o,color:c===W?W:c,mono:[540,1330,330]})),T('{A1}',1585,70,'Amiri',{x:815}),T('{A2}',1585,70,'Amiri',{x:265}),T('و',1590,66,'Amiri',{color:line}),...rule(1680,line,260),T('{s1}',1750,70,'Pinyon Script',{x:370,color:c}),T('&',1750,62,'Pinyon Script',{color:c}),T('{s2}',1750,70,'Pinyon Script',{x:715,color:c})];
const fl=(n,x,y,w,r,k={})=>I('cert/lib/'+n+'.webp',x,y,w,{r,sh:1,...k});
Object.assign(TPL,{
'متلألئ: ورد':()=>[rain('rain-silver',TOPH.s),...top(W).map(o=>o.text&&o.text.includes('Janvier')?{...o,color:G}:o),T('{w2}  و  {w1}',1435,82,'Aref Ruqaa'),T('{s2} & {s1}',1535,62,'Pinyon Script'),
 fl('flowers/white-flowers',385,1700,170,-35),fl('flowers/white-flowers',695,1700,170,35,{flip:true}),fl('flowers23/rose_open',465,1725,120,-12),fl('flowers23/rose_open',615,1725,120,15),fl('flowers/rose-cream',540,1710,135,0)],
'متلألئ: ذهبي ١':()=>[rain('rain-gold',TOPH.g),...top(G),...split(W,G)],
'متلألئ: ذهبي ٢':()=>[rain('rain-gold',TOPH.g),...top(G),...orn(G,G)],
'متلألئ: فضي ١':()=>[rain('rain-silver',TOPH.s),...top(W),...split(W,S)],
'متلألئ: فضي ٢':()=>[rain('rain-silver',TOPH.s),...top(W),...orn(S,S)],
'هادئ: أبيض':()=>[...top(W,-35),...split(W,W)],
'هادئ: زخرفتي':()=>[rain('dust-gold',TOPH.d),T('Save the Date',200,140,'Great Vibes',{color:G}),T('03  ·  01  ·  2027',315,48,'Cinzel'),...rule(385,G),...orn(W,G).map(o=>o.font==='Pinyon Script'?{...o,color:G}:o)],
'هادئ: ذهبي':()=>[rain('rain-short',TOPH.h),T('The Wedding of',1270,92,'Pinyon Script'),T('{w2}',1465,140,'Gulzar',{x:775,color:G}),T('و',1465,110,'Gulzar',{color:G}),T('{w1}',1465,140,'Gulzar',{x:300,color:G}),...rule(1625,G,320),T('{s2}',1690,50,'Cinzel',{x:340}),T('&',1690,50,'Cinzel'),T('{s1}',1690,50,'Cinzel',{x:740}),T('03 Janvier 2027',1765,38,'Cinzel',{color:G})]});
})();
