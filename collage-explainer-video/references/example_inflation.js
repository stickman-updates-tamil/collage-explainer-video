// Full working example (67 s, Tamil): "Inflation is the thief of your 10th biryani". Read only if you are stuck.
const G=FX.grid(10,5,800,340,220,240), MON=['ஜன','பிப்','மார்','ஏப்','மே','ஜூன்','ஜூலை','ஆக','செப்','அக்','நவ','டிச'], [TX,TY]=G[9];
const tagTxt=(id,v,size,color)=>({txt:v,size,color:color||'brown',follow:id,dx:14,dy:4});
FILM({ look:'collage', dress:['coin','note100','piggy','calendar'],
 dur:67.3, finalHit:65.98,
 voice:[[0,2.25],[2.72,6.01],[6.54,8.23],[8.71,8.91],[9.21,10.37],[11.01,12.87],[13.41,16.93],[17.33,17.62],[17.99,22.4],[23.03,26.27],[26.69,27.71],[28.11,28.74],[29.47,30.88],[31.64,32.77],[33.33,36.05],[36.57,41.1],[41.7,43.2],[43.96,45.43],[45.93,46.68],[47.2,47.73],[48.1,48.78],[49.6,50.97],[51.29,53.54],[54.31,54.89],[55.39,58.83],[59.36,61.63],[62.47,62.94],[63.45,64.7],[65.04,66.64]],
 scenes:[
 // 1 HOOK: a gloved hand keeps taking notes
 {at:0,board:'navy',glow:[900,760],mood:'sneaky',cam:[[0,860,560,1.16],[2.6,900,560,1.3]],items:[
  ...[0,1,2,3,4].map(i=>({spr:'note100',w:330,x:700+i*16,y:590-i*13,r:-18+i*8,in:['pop',.02+i*.05,.25],wob:.6,
     ...(i==4?{follow:['h1',1.05],dx:-505,dy:-2}:i==3?{follow:['h2',1.92],dx:-505,dy:-2}:{})})),
  {ink:'M560 330 q40 70 90 110',arrow:true,color:'yel',w:8,draw:[.3,.55]},
  {lab:'உங்க பணம்',size:80,x:520,y:275,r:-5,in:['pop',.15]},
  {lab:'தினமும் திருட்டு!',style:'red',size:86,x:1090,y:850,r:4,in:['slap',1.22]},
  {spr:'hand',w:780,id:'h1',x:1269,y:540,r:-2,lift:30,wob:0,in:['from',.5,.42],from:[2855,480,-2],keys:[[1.05,1.5,{x:3055},'i3']],out:['cut',1.6]},
  {spr:'hand',w:780,id:'h2',x:1253,y:553,r:-2,lift:30,wob:0,in:['from',1.5,.32],from:[2855,493,-2],keys:[[1.92,2.4,{x:3055},'i3']]}]},
 // 2 ...but the bank balance never drops
 {at:2.6,board:'cream',enter:'left',mood:'sneaky',cam:[[2.6,960,540,1],[3.5,960,540,1],[4.25,860,545,1.42],[4.7,860,545,1.44],[5.05,1010,560,1.1],[6.4,1030,565,1.14]],items:[
  {spr:'hand',w:700,id:'h',x:938,y:890,r:-3,lift:20,wob:0,in:['cut',5.2],keys:[[5.2,6.25,{x:2218,y:940}]]},
  {spr:'note100',w:230,follow:'h',dx:-428,dy:-6,r:-5},
  {spr:'phone',w:400,x:640,y:610,r:-5,in:['rise',2.62,.43],riseBy:890},
  {hl:[300,76],x:495,y:535,r:-5,draw:[4.25,4.6]},
  {ink:'M1500 640 l34 40 l78 -104',color:'grn',w:13,draw:[5.05,5.3]},
  {lab:'BANK BALANCE',style:'blk',font:'cond',size:70,css:'letter-spacing:5px;',py:12,pb:6,x:1290,y:290,r:3,in:['pop',3.05]},
  {lab:'ஒரு ரூபா கூட குறையாது',style:'wht',size:64,x:1260,y:520,r:-3,in:['slap',4.85]}]},
 // 3 how?
 {at:6.4,board:'yel',mood:'sneaky',cam:[[6.4,960,540,1.12],[8.6,960,540,1]],items:[
  {spr:'man_think',w:340,x:470,y:600,r:-4,in:['pop',6.42,.25],wob:1},
  {txt:'அது எப்படி',font:'serif',size:150,x:1230,y:400,r:-2,in:['slap',6.58],wob:0},
  {txt:'சாத்தியம்<span style="color:#D8402B">?</span>',font:'serif',size:176,x:1260,y:630,r:-2,in:['slap',7.12],wob:0},
  {ink:'M900 770 q180 -26 350 -6 t330 -8',w:12,draw:[7.3,7.6]},
  ...[[830,230,-14,7.5],[1790,190,12,7.66],[1650,900,-8,7.82]].map(([x,y,r,t])=>({txt:'?',font:'fat',size:170,color:'red',x,y,r,in:['pop',t,.25],wob:1.5}))]},
 // 4 EXPERIMENT: Rs1000 = 10 notes = 10 biryanis; not spent, into the bank at 5%
 {at:8.6,board:'graph',enter:'up',mood:'bright',cam:[[8.6,960,540,1.06],[10.8,960,540,1],[13.25,960,540,1],[13.85,925,530,1.04],[14.75,925,530,1.05],[15.3,960,540,1],[19.55,960,540,1],[20.55,2400,540,1],[22.9,2480,530,1.1]],items:[
  {spr:'bank',w:720,x:2760,y:560,wob:.4},
  {spr:'calendar',w:300,id:'cal',x:330,y:450,r:-4,in:['pop',10.98],out:['to',13.1],to:[-570,450],wob:.6},
  {txt:'இன்று',size:44,color:'#FFF6E8',follow:'cal',dx:5,dy:-85},
  {txt:'₹',font:'fat',size:150,follow:'cal',dx:-4,dy:55},
  {spr:'biryani',w:370,x:330,y:420,r:6,in:['pop',13.42,.3],out:['to',17.95],to:[-570,420],wob:.7},
  {spr:'tag',w:250,id:'tg',x:340,y:705,r:-7,in:['slap',13.95],out:['to',17.95],to:[-560,705],wob:0},
  tagTxt('tg','₹100',60),
  ...G.map(([x,y],i)=>({spr:'biryani',w:205,x,y,r:FX.rnd(i,3)*18,flipIn:15.12+i*.14,flipOut:18.5+i*.03})),
  ...G.map(([x,y],i)=>({spr:'note100',w:212,x,y,r:FX.rnd(i,3)*9,in:['from',11.15+i*.11,.3],from:[2150,1250,50],flipOut:15+i*.14,flipIn:18.6+i*.03,
     keys:[[19.25+i*.03,19.85+i*.03,{x:1760+i*7,y:640-i*6,r:-14+i*3,lift:20}],[20.75+i*.06,21.25+i*.06,{x:2760,y:690,r:0,sc:.28,arc:120}]],out:['cut',21.25+i*.06]})),
  {ink:'M560 590 q200 -22 400 -4 t400 -10',color:'red',w:11,draw:[9.7,10.15],erase:10.7},
  {ink:'M1500 825 l46 52 l110 -150',color:'grn',w:16,draw:[17.3,17.55],erase:18},
  {ink:'M720 220 L1760 700',color:'red',w:20,op:.92,draw:[18.02,18.2],erase:19},
  {ink:'M1760 220 L720 700',color:'red',w:20,op:.92,draw:[18.2,18.38],erase:19},
  {lab:'சரி…',style:'wht',size:64,x:560,y:300,r:-7,in:['pop',8.72,.22],out:['to',10.7],to:[560,-400]},
  {lab:'ஒரு சின்ன <span style="font-family:\'Bebas Neue\';font-size:128px;letter-spacing:4px;color:#FFD21F;vertical-align:-10px">EXPERIMENT</span>',style:'blk',size:96,py:10,pb:2,x:960,y:470,r:-2,in:['slap',9.2],out:['to',10.7],to:[960,-430]},
  {lab:'₹100',size:86,fw:720,py:6,pb:0,x:1160,y:840,r:-1.5,in:['pop',11.2,.2],out:['pop',18],
     says:[...FX.seq(10,11.45,.11).map((t,i)=>[t,'₹'+(i+1)*100]),...FX.seq(10,15.12,.14).map((t,i)=>[t,(i+1)+' பிரியாணி'])],bump:[...FX.seq(10,11.45,.11),...FX.seq(10,15.12,.14)]},
  {lab:'கரெக்டா?',style:'wht',size:56,x:1660,y:945,r:5,in:['pop',17.36,.2],out:['pop',18]},
  {lab:'செலவு பண்ணல',style:'red',size:70,x:1240,y:840,r:-2,in:['slap',18.45],out:['pop',19.3]},
  {lab:'5% வட்டி',size:92,py:14,pb:6,x:2975,y:150,r:10,in:['slap',21]}]},
 // 5 ONE YEAR LATER: Rs1050, +Rs50, happy?
 {at:22.9,board:'mint',enter:'left',mood:'bright',sfx:[[26.7,'kaching',1490]],cam:[[22.9,620,540,1.22],[24.55,620,540,1.26],[25.1,1260,500,1.3],[26.45,1260,500,1.34],[26.95,960,540,1],[29.3,960,540,1.04]],items:[
  {spr:'calendar',w:420,id:'cal',x:560,y:590,r:-3},
  {txt:'2026',font:'cond',size:74,color:'#FFF6E8',css:'letter-spacing:4px;',fw:240,follow:'cal',dx:2,dy:-144,bleed:true,says:[[24.65,'2027']],bump:[24.65]},
  {txt:'ஜன',font:'serif',size:128,fw:380,follow:'cal',dx:-4,dy:78,bleed:true,says:[...MON.slice(1).map((m,k)=>[23.275+k*.125,m]),[24.65,'ஜன']]},
  ...MON.map((m,i)=>({lab:m,style:'wht',font:'serif',size:120,fw:330,py:40,pb:40,px:0,x:560,y:668,wob:0,bleed:true,in:['cut',23.275+i*.125],out:['fly',23.275+i*.125,.55,i%2?1:-1]})),
  {lab:'ஒரு வருஷம் கழிச்சு…',size:68,x:560,y:205,r:-3,in:['pop',23.02],out:['to',24.5],to:[560,-300]},
  {lab:'<div style="font-size:40px;font-weight:600;color:#5B6470;text-align:left">உங்க bank balance</div><div style="font-size:176px;letter-spacing:-3px;text-align:left;line-height:1.12">₹{v}</div>',style:'wht',fw:640,py:26,pb:12,px:46,x:1270,y:470,r:2,in:['pop',24.6,.3],count:[25.2,26.05,1000,1050,5],doneColor:'#1E7A45',wob:.4},
  {spr:'note50',w:270,x:1490,y:658,r:11,in:['slap',26.68]},
  {lab:'+₹50 லாபம்',style:'grn',size:84,x:1130,y:760,r:-5,in:['slap',26.78]},
  {spr:'man_happy',w:250,x:1750,y:720,r:5,in:['pop',28.08,.25],bounce:[28.1,1.3,46],wob:1},
  {lab:'சந்தோஷம் தானே?',style:'wht',size:58,x:1420,y:975,r:-2,in:['pop',28.16,.22]},
  {confetti:[28.1,980,1880]}]},
 // 6 BUT WAIT (music stops)
 {at:29.3,board:'red',mood:'none',punch:true,sfx:[[29.3,'scratch'],[29.5,'boom']],cam:[[29.3,960,540,1],[31.5,960,540,1.04]],items:[
  {rays:true},
  {spr:'man_shock',w:290,x:255,y:640,r:-7,in:['pop',29.42,.2],wob:2},
  {lab:'ஆனா…',style:'blk',size:78,x:700,y:290,r:-6,in:['pop',29.36,.2]},
  {txt:'ஒரு நிமிஷம்!',font:'serif',size:168,color:'#FFF6E8',shadow:'ink',x:1150,y:560,r:-3,in:['slap',29.5,.25],wob:1.5}]},
 // 7 same shop: Rs100 struck out, Rs110
 {at:31.5,board:'kraft',ground:944,mood:'tense',cam:[[31.5,820,560,1],[33.15,860,560,1.04],[33.85,1360,640,2.15],[36.4,1375,640,2.3]],items:[
  {spr:'shop',w:900,id:'shop',x:1100,y:586,in:['rise',31.52,.43],riseBy:914,wob:.35},
  {txt:'₹100',font:'hand',size:76,color:'wht',follow:'shop',dx:238,dy:104},
  {ink:'M1262 706 L1420 668',color:'#FF4B33',w:9,draw:[34.15,34.4]},
  {ink:'M430 420 q70 80 200 78',arrow:true,head:30,w:10,draw:[32,32.35]},
  {spr:'tag',w:230,id:'tg',x:1432,y:768,r:-9,lift:6,in:['slap',34.72],wob:0},
  tagTxt('tg','₹110',70,'#B3261E'),
  {lab:'அதே கடை',size:92,x:350,y:320,r:-5,in:['slap',31.72]},
  {spr:'man_happy',w:220,x:400,y:760,r:4,in:['from',31.7,1],from:[-300,760,-10],wob:1},
  {lab:'+₹10',style:'red',size:58,x:1640,y:470,r:7,in:['pop',35.25,.22]},
  {ink:'M1640 640 V520',arrow:true,head:24,color:'red',w:9,draw:[35.35,35.6]}]},
 // 8 more money, only 9 plates; where is the 10th?
 {at:36.4,board:'graph',enter:'left',mood:'tense',sfx:[[41.6,'riser']],cam:[[36.4,960,540,1],[38.4,960,540,1],[38.9,960,540,1.03],[41.55,960,540,1.03],[42.2,1500,620,1.85],[43.8,1530,620,1.96]],items:[
  ...G.slice(0,9).map(([x,y])=>({ring:98,x,y})),
  {ring:98,x:TX,y:TY,out:['cut',40.5]},{ring:98,x:TX,y:TY,color:'red',w:8,spin:true,in:['cut',40.5]},
  ...[0,1,2,3,4].map(i=>({spr:'note100',w:240,x:330+i*14,y:590-i*10,r:-16+i*8,in:['pop',36.7+i*.06,.25]})),
  {spr:'note50',w:190,x:440,y:690,r:14,in:['pop',37.05,.25]},
  ...G.slice(0,9).map(([x,y],i)=>({spr:'biryani',w:205,x,y,r:FX.rnd(i,3)*18,in:['slap',38.75+i*.17,.16]})),
  {spr:'note50',w:140,x:TX-8,y:TY-12,r:-8,in:['pop',40.52,.22],keys:[[41.75,42,{y:TY+46,sc:.75},'o3']]},
  {spr:'coin',w:64,x:TX+44,y:TY+34,in:['pop',40.62,.22],keys:[[41.75,42,{y:TY+78,sc:.8},'o3']]},
  {lab:'<span style="font-size:40px;font-weight:600;color:#5B6470">உங்க பணம்</span><br><span style="font-size:124px;color:#1E7A45;line-height:1.05">₹1050</span>',style:'wht',py:14,pb:2,px:40,x:360,y:300,r:-3,in:['pop',36.6]},
  {lab:'முன்னவிட அதிகம் ↑',style:'grn',size:52,x:360,y:850,r:2,in:['slap',37.5]},
  {lab:'1 × ₹110 = ₹110',size:70,fw:700,py:8,pb:2,x:1080,y:850,r:-1,in:['pop',38.75,.2],out:['pop',41.5],says:FX.seq(9,38.75,.17).map((t,i)=>[t,`${i+1} × ₹110 = ₹${(i+1)*110}`]),bump:FX.seq(9,38.75,.17)},
  {lab:'மீதி ₹60 — பத்தாது!',style:'red',size:46,x:1590,y:745,r:-2,in:['pop',40.72,.22],out:['pop',41.5]},
  {txt:'?',font:'fat',size:210,color:'red',css:'text-shadow:5px 6px 0 #FBF8F0;',x:TX,y:TY-34,r:-6,in:['pop',41.85,.25],pulse:true,wob:2},
  {lab:'பத்தாவது பிரியாணி எங்க போச்சு?',style:'blk',size:42,x:1560,y:815,r:-2,in:['slap',41.72]}]},
 // 9 REVEAL: the thief is INFLATION
 {at:43.8,board:'navy',glow:[880,960,600,560],mood:'dark',sfx:[[43.8,'boom'],[48.08,'boom']],cam:[[43.8,760,610,1.13],[45.5,770,600,1.17],[45.98,960,540,1],[49.3,975,545,1.04]],items:[
  {spr:'sack',w:250,x:205,y:880,r:-8,in:['rise',43.98,.42],riseBy:620},
  {spr:'thief',w:560,x:560,y:712,r:-2,in:['rise',43.86,.49],riseBy:888},
  {spr:'biryani',w:260,x:940,y:905,r:14,in:['slap',44.5]},
  {ink:'M1040 735 q-14 30 -34 52',arrow:true,head:22,color:'yel',w:7,draw:[44.85,45.05],erase:45.45},
  {ink:'M1130 625 q4 34 36 52',arrow:true,head:20,color:'wht',w:7,draw:[47.3,47.5]},
  {ink:'M1090 858 q200 -20 380 -6 t300 -8',color:'red',w:13,draw:[48.5,48.8]},
  {lab:'அந்த திருடனோட பேரு…',size:60,x:1120,y:330,r:-3,in:['pop',44],keys:[[45.5,45.95,{x:620,y:165}]]},
  {lab:'10-வது பிரியாணி',style:'wht',size:40,x:1090,y:690,r:-4,in:['pop',44.7,.22],out:['pop',45.45]},
  ...FX.word('INFLATION',{x:965,y:385,step:98,size:146,t0:45.9}),
  {lab:'தமிழ்ல',style:'wht',size:50,x:1110,y:585,r:-7,in:['pop',47.18,.22]},
  {lab:'பணவீக்கம்',font:'serif',size:128,py:16,pb:10,px:44,x:1350,y:745,r:-3,in:['slap',48.08,.22]}]},
 // 10 prices up -> buying power down
 {at:49.3,board:'cream',enter:'up',mood:'dark',sfx:[[52,'whistle',1860]],cam:[[49.3,560,540,1.28],[50.95,580,530,1.32],[51.45,1700,530,1.3],[53.2,1720,530,1.34],[53.75,1130,540,.9],[54.2,1130,540,.9]],items:[
  {ink:'M210 290 V830 H900',w:9,draw:[49.36,49.62]},
  {ink:'M210 770 L340 705 L430 730 L570 575 L660 605 L850 365',arrow:true,head:34,color:'red',w:14,draw:[49.7,50.9]},
  {ring:150,x:1860,y:520,color:'#8C7F66',w:6,in:['cut',51.6]},
  {ink:'M2095 400 V640',arrow:true,head:30,color:'blue',w:13,draw:[52.1,52.5]},
  {ink:'M1595 500 h60 M1595 540 h60',w:12,draw:[51.55,51.7]},
  ...[[340,620,'₹100',49.85],[570,490,'₹110',50.25],[800,285,'₹121',50.65]].flatMap(([x,y,v,t],k)=>[{spr:'tag',w:170,id:'t'+k,x,y,r:-12,in:['slap',t,.16],wob:.6},{txt:v,size:50,color:'brown',follow:'t'+k,dx:12,dy:3}]),
  {spr:'note100',w:310,x:1410,y:520,r:-5,in:['pop',51.42,.25]},
  {spr:'biryani',w:300,x:1860,y:520,r:8,in:['pop',51.6,.25],keys:[[52,53.3,{sc:.6}]]},
  {lab:'விலைவாசி ஏறும்போது',style:'red',size:62,x:520,y:190,r:-3,in:['slap',49.58]},
  {lab:'வாங்கும் சக்தி குறையுது',style:'blk',size:62,x:1700,y:190,r:2,in:['slap',51.3]},
  {lab:'அதே ₹100… கம்மியான பிரியாணி',style:'wht',size:46,x:1690,y:810,r:-2,in:['pop',52.55,.22]}]},
 // 11 LESSON: look at growth beyond prices
 {at:54.2,board:'graph',enter:'left',mood:'warm',cam:[[54.2,960,540,1.08],[55.3,960,540,1],[59.3,960,540,1],[61.2,985,535,1.03],[62.3,990,535,1.04]],items:[
  {ink:'M360 780 C700 700 1100 560 1500 400 L1500 640 C1100 700 700 740 360 780Z',fill:'rgba(216,64,43,.30)',draw:[60.55,60.8]},
  {ink:'M360 250 V850 H1640',w:9,draw:[55.25,55.6]},
  {ink:'M360 780 C700 740 1100 700 1500 640',color:'grn',w:15,draw:[55.5,56.9],ease:'io'},
  {ink:'M360 780 C700 700 1100 560 1500 400',color:'red',w:15,draw:[59.4,60.5],ease:'io'},
  {ink:'M1530 410 q26 110 0 222',w:8,draw:[60.7,60.9]},
  ...[[520,675,'₹1000',55.75],[1290,585,'₹1050',56.75]].flatMap(([x,y,v,t],k)=>[{spr:'tag',w:190,id:'g'+k,x,y,r:-8,in:['slap',t,.16],out:['pop',59.15],wob:.6},{txt:v,size:50,color:'brown',follow:'g'+k,dx:12,dy:3}]),
  {spr:'magnifier',w:270,x:390,y:800,lift:26,in:['pop',55.6,.25],keys:[[55.6,56.9,{x:1530,y:660}],[60.5,61.1,{x:1290,y:590}]],shake:[57.7,58.3,10],wob:1.2},
  {lab:'அதனால…',style:'blk',size:130,py:14,pb:6,x:960,y:500,r:-3,in:['slap',54.28],out:['pop',55.15]},
  {lab:'உங்க பணம் +5%',style:'grn',size:46,x:1080,y:792,r:3,in:['pop',56.6,.22]},
  {lab:'விலைவாசி +10%',style:'red',size:46,x:1640,y:330,r:-3,in:['pop',60.15,.22]},
  {lab:'இதை மட்டும் பாக்காதீங்க',style:'wht',size:62,css:'border:6px solid #D8402B;',x:860,y:400,r:-3,in:['slap',57.6],out:['pop',59.1]},
  {lab:'விலைவாசியை தாண்டி வளர்ந்திருக்கா?',size:56,x:800,y:300,r:-3,in:['slap',59.9]},
  {lab:'திருடு போன பங்கு',bg:'ink',color:'yel',size:36,x:1700,y:520,r:4,in:['pop',60.95,.2]}]},
 // 12 BUTTON: more money != rich (and the hand is still at work)
 {at:62.3,board:'yel',mood:'warm',cam:[[62.3,640,540,1.25],[64.7,660,540,1.28],[65.08,960,540,1],[67.3,960,540,1.04]],items:[
  ...[0,1,2,3,4,5,6,7,8].map(i=>({spr:'note100',w:330,x:430+i*4+FX.rnd(i,2)*26,y:720-i*34,r:FX.rnd(i,4)*14,in:['slap',63.4+i*.12,.15],...(i==8?{follow:['hand',66.5],dx:505,dy:-4}:{})})),
  {ink:'M740 500 h180',color:'red',w:26,draw:[65.78,65.88]},{ink:'M740 580 h180',color:'red',w:26,draw:[65.88,65.98]},{ink:'M890 430 L770 650',color:'red',w:26,draw:[65.98,66.1]},
  {ink:'M1290 400 l-20 -120 l80 70 l70 -110 l70 110 l80 -70 l-20 120 z',w:11,draw:[65.2,65.55]},
  {lab:'ஏன்னா…',style:'blk',size:128,py:14,pb:6,x:640,y:500,r:-5,in:['slap',62.42],keys:[[63.2,63.5,{x:340,y:200,sc:.5}]]},
  {lab:'பணம் அதிகமாகுறதும்',style:'blk',size:60,x:450,y:900,r:-2,in:['pop',63.5,.22]},
  {txt:'பணக்காரன்',font:'serif',size:112,x:1430,y:520,r:-2,in:['slap',65.08,.22],wob:0},
  {lab:'ஆகுறதும்',style:'blk',size:60,x:1430,y:668,r:2,in:['pop',65.42,.2]},
  {lab:'ஒண்ணு கிடையாது!',style:'red',size:76,x:1420,y:850,r:-3,in:['slap',65.98,.2]},
  {spr:'hand',w:760,id:'hand',flipX:true,x:-43,y:456,r:3,lift:28,wob:0,in:['from',66,.35],from:[-1055,456,3],keys:[[66.5,67.05,{x:-1143},'i3']]}]}
 ]});
