/* Example film. Voice rows (index, start-end, text):
    0   0.30-  2.43  டீ கடையில UPI ல பத்து ரூபா கட்டுறீங்க.
    1   2.78-  4.58  ஒரு நொடிக்குள்ள பணம் போயிடுது.
    2   4.93-  5.93  ஆனா எப்படி?
    3   6.28-  7.42  QR ஸ்கேன் பண்ணதும்,
    4   7.77-  9.70  உங்க phone ஒரு request அனுப்புது.
    5  10.05- 12.05  அது NPCI னு ஒரு நடுவர் கிட்ட போகுது.
    6  12.40- 14.13  NPCI உங்க bank கிட்ட கேக்குது:
    7  14.48- 15.48  பணம் இருக்கா?
    8  15.83- 16.83  இருந்தா,
    9  17.18- 19.18  உங்க account ல பத்து ரூபா குறையுது.
   10  19.53- 22.40  அதே நொடியில கடைக்காரர் account ல பத்து ரூபா ஏறுது.
   11  22.75- 25.15  இதெல்லாம் சில நொடிக்குள்ள முடிஞ்சிடுது.
   12  25.50- 26.57  இன்னைக்கு ஊர் ஊரா,
   13  26.92- 27.98  கடை கடையா UPI தான்.
   14  28.33- 29.33  சின்ன QR,
   15  29.68- 30.68  பெரிய புரட்சி.
   my_assets.js for this film:
     A('qr',260,300,`<rect x="0" y="0" width="260" height="300" rx="18" fill="#FBF8F0" stroke="#161616" stroke-width="6"/>
      <rect x="0" y="0" width="260" height="56" rx="18" fill="#2D6AA3"/><rect x="0" y="36" width="260" height="20" fill="#2D6AA3"/>
      <text x="130" y="40" font-family="Arial" font-weight="900" font-size="30" fill="#fff" text-anchor="middle">SCAN &amp; PAY</text>
      ${[[30,76],[170,76],[30,216]].map(([x,y])=>`<rect x="${x}" y="${y}" width="60" height="60" fill="#161616"/><rect x="${x+10}" y="${y+10}" width="40" height="40" fill="#FBF8F0"/><rect x="${x+20}" y="${y+20}" width="20" height="20" fill="#161616"/>`).join('')}
      ${Array.from({length:60},(_,i)=>{const x=100+(i*37%7)*10,y=80+(i*53%20)*10;return (i*7919%3)?`<rect x="${x}" y="${y}" width="10" height="10" fill="#161616"/>`:''}).join('')}
      ${Array.from({length:30},(_,i)=>{const x=170+(i*13%8)*10,y=150+(i*29%13)*10;return (i*31%2)?`<rect x="${x}" y="${y}" width="10" height="10" fill="#161616"/>`:''}).join('')}`);
     A('server',280,320,`<defs><linearGradient id="srv_g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4A5868"/><stop offset="1" stop-color="#1E2733"/></linearGradient></defs>
      <rect x="10" y="10" width="260" height="300" rx="16" fill="url(#srv_g)" stroke="#111" stroke-width="6"/>
      ${[0,1,2,3].map(i=>`<rect x="34" y="${36+i*68}" width="212" height="50" rx="8" fill="#2B3644" stroke="#0E141B" stroke-width="3"/><circle cx="62" cy="${61+i*68}" r="9" fill="${i%2?'#2FD27A':'#FFD21F'}"/><path d="M90 ${54+i*68} h130 M90 ${68+i*68} h90" stroke="#6E7E90" stroke-width="5" stroke-linecap="round"/>`).join('')}`);
     A('envelope',260,180,`<rect x="6" y="6" width="248" height="168" rx="12" fill="#FFF6E0" stroke="#7A5A28" stroke-width="6"/><path d="M10 14 L130 100 L250 14" fill="none" stroke="#7A5A28" stroke-width="6" stroke-linejoin="round"/>
      <rect x="150" y="118" width="84" height="38" rx="8" fill="#D8402B"/><text x="192" y="146" font-family="Arial" font-weight="900" font-size="26" fill="#fff" text-anchor="middle">₹10</text>`);
     A('teacup',240,220,`<path d="M30 50 H180 C180 150 150 200 105 200 C60 200 30 150 30 50Z" fill="#FBF8F0" stroke="#5E563F" stroke-width="6"/><path d="M180 80 C230 80 230 150 172 150" fill="none" stroke="#5E563F" stroke-width="14"/><path d="M180 80 C230 80 230 150 172 150" fill="none" stroke="#FBF8F0" stroke-width="6"/>
      <ellipse cx="105" cy="54" rx="72" ry="14" fill="#B5702C"/><path d="M80 32 q-14 -18 0 -30 M110 30 q-14 -18 0 -30 M140 32 q-14 -18 0 -30" fill="none" stroke="#9AA3AD" stroke-width="5" stroke-linecap="round"/>`);
     PERSON('tea_seller',{pose:'give',face:'happy',hat:'towel',body:'apron',color:'#2F7D4F'});
     PERSON('you_phone',{pose:'hold',face:'smile',hat:'hair',body:'shirt',color:'#2D6AA3',hold:'phone'});
     PERSON('you_think',{pose:'think',face:'think',hat:'hair',body:'shirt',color:'#2D6AA3',extra:'q'});
*/
// How UPI works - director's plan
// rows 0-1 | you pay 10 at a tea shop, the money is gone in a second | S.stage | you + phone, tea seller, QR, a coin flies | டீ, பத்து, நொடி
// row 2    | but how? | S.words | the question as type
// rows 3-5 | scan -> phone sends a request -> NPCI | S.stage | QR, phone, envelope flies to the server | QR, request, NPCI
// rows 6-7 | NPCI asks your bank: is there money? | S.stage | server and bank talk, the question pops | bank, பணம்
// rows 8-10| your balance -10, shop balance +10 | S.stage | two banks, two counters, notes fly | குறையுது, ஏறுது
// row 11   | all in a few seconds | S.chain recap | phone -> server -> bank -> shop | 
// rows 12-13| everywhere in India today | S.map india | cities pin one after another | ஊர், கடை
// rows 14-15| small QR, big revolution | S.end
FILM({finalHit: L(15), look:'pop', dress:['coin','note100','qr','teacup'],
 scenes: [
  S.stage({at:0, board:'yel', mood:'bright',
    actors:{ you:{spr:'you_phone', pos:[380,600], w:330, label:'நீங்க'},
             tea:{spr:'teacup', pos:[860,720], small:true, w:200},
             seller:{spr:'tea_seller', pos:[1520,600], w:330, label:'டீ கடை'},
             qr:{spr:'qr', pos:[1080,420], w:200, in:'flip'} },
    beats:[ {at:L(0,'UPI'), enter:'qr', arrow:{from:'you', to:'qr', curve:-50}},
            {at:L(0,'பத்து'), flow:{spr:'coin', from:'you', to:'seller', n:1, dur:.8, w:120}, text:{text:'₹10', pos:[960,230], style:'red', size:90}},
            {at:L(1), say:{who:'seller', text:'வந்துடுச்சு!'}, bounce:'seller'},
            {at:L(1,'போயிடுது'), stamp:{who:'seller', kind:'ok'}} ]}),
  S.words({at:L(2)-.1, words:[{t:'ஒரு நொடி', at:L(2)-.05, spr:'clock'},{t:'ஆனா', at:L(2,'ஆனா')},{t:'எப்படி?', at:L(2,'எப்படி'), style:'red', big:true}]}),
  S.stage({at:L(3)-.1, board:'cream', mood:'sneaky', enter:'left', title:'Scan பண்ணதும்…',
    actors:{ seller:{spr:'tea_seller', pos:[200,620], w:220},
             qr:{spr:'qr', pos:[430,560], w:200},
             phone:{spr:'phone', pos:[820,580], w:220, label:'உங்க phone'},
             npci:{spr:'server', pos:[1540,560], w:300, label:'NPCI'} },
    beats:[ {at:L(3)+.1, text:{text:'Scan!', pos:[630,380], style:'blk', size:56, pop:true}, shake:'phone', focus:['qr','phone'], zoom:1.25},
            {at:L(4), text:{text:'Request', pos:[1170,360], style:'blk', size:60}, bounce:'phone'},
            {at:L(4,'request'), flow:{spr:'envelope', from:'phone', to:[1180,560], n:1, dur:.8, w:170}, burst:{spr:'envelope', from:'phone', n:5, r:170, w:70}},
            {at:L(5), focus:'wide', enter:'npci', flow:{spr:'envelope', from:[1180,560], to:'npci', n:1, dur:.7, w:170}},
            {at:L(5,'நடுவர்'), text:{text:'நடுவர்', pos:[1540,240], style:'yel', size:70}, bounce:'npci'} ]}),
  S.stage({at:L(6)-.1, board:'navy', mood:'tense', enter:'up',
    actors:{ npci:{spr:'server', pos:[420,580], w:300, label:'NPCI'},
             bank:{spr:'bank', pos:[1300,600], w:400, label:'உங்க bank'},
             others:{group:{spr:'bank', n:3, cols:1, w:150, dy:250}, pos:[1730,560]} },
    beats:[ {at:L(6,'bank'), arrow:{from:'npci', to:'bank', curve:-80}},
            {at:L(7), say:{who:'npci', text:'பணம் இருக்கா?', side:'up', size:64, hold:true}, shake:'bank'},
            {at:L(7)+.6, burst:{spr:'coin', from:'bank', n:6, r:260, w:90}} ]}),
  S.stage({at:L(8)-.1, board:'mint', mood:'bright', enter:'left',
    actors:{ me:{spr:'you_phone', pos:[170,660], w:230},
             mine:{spr:'bank', pos:[560,640], w:340, label:'உங்க account'},
             tea:{spr:'teacup', pos:[1790,760], w:170},
             shop:{spr:'tea_seller', pos:[1380,640], w:300, label:'கடைக்காரர் account'},
             a:{num:{from:1000, prefix:'₹'}, pos:[560,230], size:96, fw:380},
             b:{num:{from:2000, prefix:'₹'}, pos:[1380,230], size:96, fw:420} },
    beats:[ {at:L(8)+.2, stamp:{who:'mine', kind:'ok'}},
            {at:L(9,'பத்து'), count:{who:'a', to:990, dur:.6}, mark:{who:'a', kind:'underline', color:'red'}},
            {at:L(10), flow:{spr:'coin', from:'mine', to:'shop', n:1, dur:1.0, w:130}},
            {at:L(10,'ஏறுது'), count:{who:'b', to:2010, dur:.6}, bounce:'shop', mark:{who:'b', kind:'circle', color:'grn'}} ]}),
  S.chain({at:L(11)-.1, title:'சில நொடிக்குள்ள', steps:[{spr:'phone', label:'Phone', at:L(11)},{spr:'server', label:'NPCI', at:L(11)+.5},{spr:'bank', label:'Bank', at:L(11)+1},{spr:'tea_seller', label:'கடை', at:L(11,'முடிஞ்சிடுது')}]}),
  S.map({at:L(12)-.1, region:'india', title:'ஊர் ஊரா UPI', titleAt:L(12),
     places:[{name:'சென்னை', lon:80.27, lat:13.08, at:L(12)+.1},{name:'மும்பை', lon:72.88, lat:19.08, at:L(12)+.45, side:'left'},{name:'டெல்லி', lon:77.21, lat:28.61, at:L(12,'ஊரா')},{name:'கொல்கத்தா', lon:88.36, lat:22.57, at:L(13)},{name:'பெங்களூரு', lon:77.59, lat:12.97, at:L(13,'கடையா'), side:'left'},{name:'குவாஹாட்டி', lon:91.74, lat:26.14, at:L(13,'UPI')}]}),
  S.end({at:L(14)-.1, hero:'you_phone', text:'சின்ன QR,\nபெரிய புரட்சி!', textAt:L(14), style:'blue', object:'qr', objectAt:L(15), echo:['coin','note100','qr']})
 ]});
