/* Example film. Voice rows (index, start-end, text):
    0   0.00-  4.66  ஆயிரம் வருஷத்துக்கு முன்னாடி, ஒரு தமிழ் ராஜா கடலையே தாண்டி போய் ஜெயிச்சார்னா நம்புவீங்களா?
    1   5.01-  6.68  அவர் பேரு ராஜேந்திர சோழன்.
    2   6.92-  9.89  அப்பா ராஜராஜ சோழன் கட்டினது தஞ்சை பெரிய கோவில்.
    3  10.22- 12.94  ஆனா மகனோட கனவு அதைவிட பெருசு.
    4  13.22- 15.44  படையோட கங்கை வரைக்கும் போய் ஜெயிச்சார்.
    5  15.74- 20.06  அந்த வெற்றிக்காகவே கங்கைகொண்ட சோழபுரம்னு ஒரு புது தலைநகரமே கட்டினார்.
    6  20.56- 25.22  அப்புறம் பெரிய கப்பல் படையோட கடல் தாண்டி போய், ஸ்ரீவிஜய ராஜ்ஜியத்தையே வென்றார்.
    7  25.66- 27.12  ஆயிரத்து இருபத்தி அஞ்சுல,
    8  27.36- 28.58  தமிழனோட கப்பல் படை
    9  28.80- 30.77  தென்கிழக்கு ஆசியாவையே மிரள வச்சது.
   my_assets.js for this film:
     PERSON('king_dream',{pose:'think',face:'think',hat:'crown',body:'robe',color:'#B0241A',extra:'bang'});
     PERSON('king_win',{pose:'cheer',face:'happy',hat:'crown',body:'robe',color:'#B0241A'});
     PERSON('king_father',{pose:'point',face:'smile',hat:'crown',body:'robe',color:'#2D5F8A'});
     A('stone',200,140,`<path d="M10 30 L150 10 L190 40 L190 120 L40 132 L10 100Z" fill="#C2B091" stroke="#5E4E33" stroke-width="5" stroke-linejoin="round"/><path d="M10 30 L40 60 L190 40 M40 60 L40 132" fill="none" stroke="#5E4E33" stroke-width="4"/>`);
*/
// Rajendra Chola - director's plan
// row 0 | 1000 years back, a Tamil king crossed the sea | S.stage | calendar rolling back + king + ship | ஆயிரம், தமிழ், கடலையே | கடல் தாண்டி ஜெயிச்சாரா?
// row 1 | his name | S.title | cut letters | ராஜேந்திர
// row 2 | father built the Thanjavur temple | S.stage | stones flow from the father, the temple rises | கட்டினது, தஞ்சை
// row 3 | the son's dream is bigger | S.stage | small temple vs a map that grows | கனவு, பெருசு
// row 4 | army to the Ganga | S.map india | soldier travels the route | கங்கை
// row 5 | new capital for that victory | S.stage | flag, name slams, city pops up around the temple | கங்கைகொண்ட, புது
// row 6 | navy crosses the sea to Srivijaya | S.map bay | ship route in two legs | கடல், ஸ்ரீவிஜய
// row 7-8 | in 1025 the Tamil navy | S.bignum + fleet | year rolls, ships sail in | ஆயிரத்து, கப்பல்
// row 9 | shook South-East Asia | S.end | king cheering
FILM({finalHit: L(9), look:'vintage', dress:['scroll','sword','crown','shield','oldmap'],
 scenes: [
  S.stage({at:0, board:'navy', mood:'tense', title:'ஆயிரம் வருஷம் முன்னாடி',
    actors:{ cal:{calendar:['2026','1800','1400','1025'], pos:[420,600], w:380, head:'வருஷம்'},
             king:{spr:'man_king', pos:[1060,600], w:330, label:'ஒரு தமிழ் ராஜா'},
             ship:{spr:'ship', pos:[1560,640], w:380},
             clock:{clock:[0.3,2.2], pos:[760,250], r:110, turns:-6} },
    beats:[ {at:L(0)+.25, flip:'cal'}, {at:L(0)+.8, flip:'cal'}, {at:L(0)+1.35, flip:'cal', bounce:'cal'},
            {at:L(0,'தமிழ்'), enter:'king'},
            {at:L(0,'கடலையே'), enter:'ship', arrow:{from:'king', to:'ship', curve:-70}},
            {at:L(0,'நம்புவீங்களா'), text:{text:'கடல் தாண்டி ஜெயிச்சாரா?', pos:[1460,250], style:'yel', size:62, fit:760}, shake:'ship'} ]}),
  S.title({at:L(1)-.1, pre:'அவர் பேரு…', word:'ராஜேந்திர சோழன்', wordAt:L(1,'ராஜேந்திர'), board:'red'}),
  S.stage({at:L(2)-.1, board:'kraft', mood:'warm', enter:'left',
    actors:{ dad:{spr:'king_father', pos:[360,600], w:330, label:'அப்பா ராஜராஜ சோழன்'},
             pile:{group:{spr:'stone', n:8, cols:4, w:120}, pos:[860,760]},
             temple:{spr:'temple', pos:[1470,540], w:430, label:'தஞ்சை பெரிய கோவில்'} },
    beats:[ {at:L(2,'கட்டினது'), flow:{from:'pile', to:[1470,640], n:8, dur:1.0}},
            {at:L(2,'தஞ்சை'), enter:'temple'},
            {at:L(2,'கோவில்'), bounce:'temple', mark:{who:'temple', kind:'tick'}} ]}),
  S.stage({at:L(3)-.1, board:'cream', mood:'sneaky', enter:'up',
    actors:{ son:{spr:'king_dream', pos:[380,610], w:340, label:'மகன்'},
             small:{spr:'temple', pos:[900,700], w:170, label:'அப்பாவோட கோவில்'},
             dream:{spr:'oldmap', pos:[1450,520], w:260} },
    beats:[ {at:L(3)+.05, text:{text:'ஆனா…', pos:[960,230], style:'red', size:80, until:L(3,'பெருசு')-.05}},
            {at:L(3,'கனவு'), enter:'dream', arrow:{from:'son', to:'dream', curve:-90}},
            {at:L(3,'பெருசு'), grow:{who:'dream', to:1.75}, say:{who:'son', text:'என் கனவு இன்னும் பெருசு!', side:'up', size:54}} ]}),
  S.map({at:L(4)-.1, region:'india', title:'படையோட வடக்கே', titleAt:L(4),
     places:[{name:'சோழ நாடு', lon:79.1, lat:10.8, at:L(4)+.1, side:'left'},{name:'கங்கை', lon:88, lat:24.5, at:L(4,'கங்கை'), style:'blue'}],
     routes:[{from:'சோழ நாடு', to:'கங்கை', at:L(4,'கங்கை'), dur:1.3, by:'man_soldier', byW:130, flag:true, curve:.12}]}),
  S.stage({at:L(5)-.1, board:'mint', mood:'bright', enter:'left',
    actors:{ win:{spr:'king_win', pos:[330,620], w:330},
             flag:{spr:'flag', pos:[640,560], w:200},
             army:{group:{spr:'man_soldier', n:4, cols:4, w:150}, pos:[1380,640]},
             city:{spr:'temple', pos:[1400,600], w:380, label:'புது தலைநகரம்'} },
    beats:[ {at:L(5)+.15, text:{text:'வெற்றி!', pos:[470,250], style:'red', size:84}, bounce:'win'},
            {at:L(5,'கங்கைகொண்ட'), text:{text:'கங்கைகொண்ட சோழபுரம்', pos:[1300,170], style:'blk', size:66, fit:1000}, exit:'army'},
            {at:L(5,'புது'), enter:'city', burst:{spr:'house', n:7, from:[1400,640], r:300, w:120}},
            {at:L(5,0.86), mark:{who:'city', kind:'circle'}, bounce:'city'} ]}),
  S.map({at:L(6)-.1, region:'bay', title:'பெரிய கப்பல் படை', titleAt:L(6,'பெரிய'),
     places:[{name:'சோழ நாடு', lon:79.8, lat:10.8, at:L(6)+.1, side:'left'},{name:'கடாரம்', lon:100.4, lat:5.7, at:L(6,'கடல்')+.9},{name:'ஸ்ரீவிஜயம்', lon:104.7, lat:-3, at:L(6,'ஸ்ரீவிஜய'), style:'yel'}],
     routes:[{from:'சோழ நாடு', to:'கடாரம்', at:L(6,'கடல்'), dur:1.4, by:'ship', curve:-.12},{from:'கடாரம்', to:'ஸ்ரீவிஜயம்', at:L(6,'ஸ்ரீவிஜய'), dur:.9, by:'ship', flag:true, curve:.1}]}),
  S.stage({at:L(7)-.1, board:'navy', mood:'tense', enter:'up',
    actors:{ year:{num:{from:1000}, pos:[960,330], size:190, fw:640, label:'கி.பி.'},
             fleet:{group:{spr:'ship', n:5, cols:5, w:250, dx:330}, pos:[960,780]} },
    beats:[ {at:L(7)+.05, count:{who:'year', to:1025, dur:1.2}, enter:'fleet'},
            {at:L(8), text:{text:'தமிழனோட கப்பல் படை', pos:[960,560], style:'yel', size:60}} ]}),
  S.end({at:L(9)-.1, hero:'king_win', text:'தென்கிழக்கு ஆசியாவே\nமிரண்டுச்சு!', textAt:L(9)+.25, style:'red', object:'ship', objectAt:L(9,'மிரள')})
 ]});
