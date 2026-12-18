---
name: collage-explainer-video
description: Make a Vox-style paper-collage explainer video (1080p MP4 with sound) from a voice-over or a script, on any topic. Tamil and English built in. Not for editing camera footage.
---

# Paper-collage explainer video

You are the creative director. The engine, 131 pictures, a people builder, real maps, motion rigs (money flowing into a bank, calendars tearing, clocks spinning, piles growing, charts drawing, things spreading), sound design and the renderer are built. You write one file, `scenes.js`: one scene per idea in the voice-over. A scene is either a **free stage** (`S.stage`: you cast the actors and direct what happens on each word) or a **directed template** (a finished layout you fill in).

`CV=python3 <this skill's folder>/scripts/cv.py`

Quality comes first. Take the steps and the thinking the film needs; do not shorten the plan, skip a review pass or reuse one layout to save effort. Files to leave closed: `engine.js`, `templates.js`, `motion.js`, `assets_lib.js`, `cv.py`, `cv_audio.py` (everything they offer is described here or in `references/`).

## Workflow

```
$CV init <short-name>                         # project folder ~/collage/<short-name> + sandbox check
$CV timings <voice file> --script script.txt  # voice given: one row per spoken phrase (index, start, end, text)
$CV transcribe                                # voice given but no script: speech-to-text, then timings are complete
$CV timings --script script.txt               # no voice: timings estimated from the text
# plan (below), then write ~/collage/<short-name>/scenes.js  (+ my_assets.js for this film's own pictures)
$CV check                                     # build errors, cropped / overlapping / tiny text, lines with nothing new
$CV review                                    # pass 1, 2, 3: every frame at 24 fps + voice sync + motion; one sheet per pass
$CV rate 8.6 "good: ... wrong: ..."           # your honest score for the pass you just looked at
$CV go                                        # render + sound + final MP4 (prints FINAL <path>)
```

- Ask the user only for what is missing (the voice file or the script). Style, colours, music and pictures are your decisions.
- Save the user's script to `script.txt` first. With **only audio**, run `timings <voice>` then `transcribe` (whisper-medium; a one-time download of about 1 GB, then roughly 2 s per second of audio; run it again if a call stops early, it resumes). Fix obvious recognition slips from context; ask only if a name or number is unclear. If it prints SPEECH MODEL NOT REACHABLE, ask for the script once.
- Row start and end times are measured from the audio and exact. The text on each row is fitted by speaking rate: read the table once and move a word to the neighbouring row if a row is clearly wrong.
- `sheet t1 t2 ...` shows any moments you want to look at (nine frames per image).
- Send the final MP4 with one line per scene group. Say that music and effects are generated and that you could not listen to them; `go --no-music` gives voice and effects only.
- Change requests: edit that moment in `scenes.js`, `check`, pass 3 again, `go`.
- Everything is on disk in `~/collage/<name>`; after an interruption run the same command again.

## Direct the film before writing it (this decides how good it is)

A viewer skips when the screen stops changing, when it is half empty, when it looks like the last scene, or when a picture does not make sense. Plan against all four.

**1. The film's world.** Decide once, at the top of `scenes.js`:
- `look`: `collage` (classic Vox paper), `vintage` (sepia; history, biography), `news` (stark black, red, yellow; politics, crime, investigations), `lab` (cool blue-green; science, medicine, tech), `pop` (bright; money tips, apps, lifestyle). Pick by topic and mood; a channel that uses one look for everything looks copied.
- `dress`: 4 to 6 sprites that belong to this world (history: `scroll sword crown shield oldmap`; money: `coin note100 piggy calendar`). They float in the corners of scenes as set dressing, so no frame is bare. Never a sprite that contradicts the story (a phone showing ₹1,000 when the story's balance is ₹500).

**2. One row at a time, write the plan as comments**, one line per voice row:

`// row 4 | what the viewer must understand | what HAPPENS on screen (a verb) | scene kind | cue word`

The middle column is the important one. Not "a temple and a label" but "stones fly from the father into the temple, the temple rises". Every row needs a verb. The visual metaphors that work:

| The line is about | Show it as |
|---|---|
| money moving, paying, saving, people migrating | a **flow**: the things travel from the source into the target while a counter runs |
| time passing, years, a date | a **calendar** tearing pages, a **clock** spinning |
| growing, piling up, adding | a **stack** growing piece by piece, a **chart** line drawing up, `grow` |
| falling, losing value | a chart line drawing down, a counter rolling down, things leaving (`exit`, `flow` out) |
| spreading, one becoming many | a **burst** / `S.spread` |
| two things compared, a trade-off | a **scale** tipping, `S.versus` |
| what is inside something | `S.inside`: the camera dives in |
| a list of examples | `S.montage` of many pictures |
| a short punchy statement | `S.words`: the words themselves are the picture |
| a journey, a war, trade, a spread across places | `S.map` |
| a decision, a question, a feeling | the character `say`s it, `swap`s to another pose, `bounce`s, `shake`s |

**3. The rules the checker enforces** (`check` prints `plan:` lines when they break):
- **Something changes on screen at least every 3 seconds**: a beat, a travel, a count, a camera move. A scene longer than 7 s gets split.
- **A full frame**: 5 or more pictures on screen while each row is spoken (`review` reports `thin` rows). Fill it with what the line is about: the group, the pile, the people around the subject, the things that flow, not random props.
- **No repetition**: never the same template twice in a row, no template more than 3 times (`S.stage` and `S.map` excepted), at least 5 kinds in a film of 6 or more scenes. Vary the board colour and the scene `enter` (`cut left right up down zoom`) too.
- **Cue on the word.** Every beat lands on the word that names it: `L(4,'கங்கை')`, not the start of the row.
- **Facts are true.** Dates, numbers, names, places on the map, and cause → effect. If you are not sure, keep it off the screen.

`references/example_history.js` (a history film) and `references/example_upi.js` (a money and tech film) are two complete films directed this way, with their plans. Read one before your first film.

## Times

After `timings`, these work anywhere in `scenes.js`:

| Call | Meaning |
|---|---|
| `L(i)` | start of voice row i |
| `L(i,'word')` | the moment that word is spoken inside row i (a word, or the first part of it, exactly as it is written in the table) |
| `L(i,0.5)` | a fraction of the way through row i |
| `LE(i)` | end of row i |
| `DUR` | film length |

Start each scene 0.1 s before its first row: `at: L(4)-.1`. The first scene starts at `at:0`. `check` reports a word that is not in its row. The film's `dur` and `voice` are filled in for you.

## The free stage: `S.stage`

Most scenes should be stages. You cast the actors, then direct beats; the stage handles entrances from the right edge, halos, labels, travel paths, counters, sound cues and a camera that follows the action.

```js
S.stage({at:L(8)-.1, board:'mint', enter:'left', title:'ஒரு சின்ன experiment',
  actors:{ me:   {spr:'you_phone', pos:'farleft', w:230},
           cash: {group:{spr:'note100', n:10, cols:5, w:150}, pos:[760,470]},
           bank: {spr:'bank', pos:'right', big:true, label:'Bank'},
           bal:  {num:{from:0, prefix:'₹'}, pos:[1520,190], size:96},
           cal:  {calendar:['2024','2025','2026'], pos:'bottomleft', w:200} },
  beats:[ {at:L(8,'பணம்'),  flow:{from:'cash', to:'bank', dur:2, count:{who:'bal', to:1000}}},
          {at:L(9),         flip:'cal', bounce:'bank'},
          {at:L(9,'வட்டி'), flip:'cal', count:{who:'bal', to:1050}, say:{who:'me', text:'₹50 வட்டி!'}, mark:{who:'bal', kind:'circle'}} ]})
```

**Positions**: `farleft midleft left center right midright farright topleft top topright bottomleft bottom bottomright`, or `[x,y]` on the 1920 × 1080 frame.

**Actors** (each takes `pos`, `label`, `style`, `at`; an actor named in a beat's `enter` waits off screen until then):

| Actor | Fields |
|---|---|
| `spr` | a picture; `w` (or `big` / `small`), `r`, `flipX`, `in:'pop'`/`'flip'` (default: slides in from the nearest edge), `dots:false` |
| `group` | `{spr, n, cols, w, dx, dy}`: a grid of the same thing (notes, people, ships) |
| `num` | `{from, prefix, suffix, year}`: a number on a paper slip that `count` beats roll; `size`, `fw`. Years print without commas |
| `text` | a label that `retext` beats change; `size`, `fit`, `slap:false` |
| `calendar` | a list of pages, first on top: `['2024','2025']`; `w`, `head` (the red strip). Each `flip` beat tears one page |
| `clock` | `true` or `[t0,t1]` spin window; `r`, `turns` (negative turns backwards) |
| `stack` | `{spr, n, w, step, at}`: a pile that builds itself |

**Beats** (`at` plus any of these; several in one beat happen together):

| Beat | Does |
|---|---|
| `enter:'name'` / `exit:'name'` | bring an actor in / send it off the nearest edge (also lists) |
| `flow:{from, to, spr, n, dur, w, arc, count:{who, to}}` | `n` things travel from an actor or position into another, landing one by one; from a `group` they take the group's own items; `count` rolls a number as they land |
| `move:{who, to, dur, arc}` | the actor walks / slides to a position |
| `swap:{who, to}` | the actor flips into another picture (a new pose, the thing it becomes) |
| `say:{who, text, side:'up'/'down', size, until, hold}` | a speech label slaps on next to the actor; it leaves at the next beat unless `hold` |
| `count:{who, to, dur}` | roll a `num` actor |
| `retext:{who, text}` | change a `text` actor's words |
| `flip:'cal'` | tear a calendar page |
| `grow:{who, to}` | scale an actor (a dream getting bigger, a debt growing) |
| `bounce` `shake` | a reaction (names or lists) |
| `mark:{who, kind:'circle'/'cross'/'tick'/'underline', color}` | a marker stroke on an actor |
| `arrow:{from, to, label, curve, color}` | a hand-drawn arrow between two actors |
| `stamp:{who, kind:'ok'/'no'}` | a rubber stamp flips onto an actor |
| `burst:{from, spr, n, r, w}` | copies fly out of an actor and stay floating |
| `rain:{spr or sprs, n, dur, w}` | things fall through the frame |
| `text:{text, pos, style, size, until}` | a free label on the frame |
| `focus:'name'` / `['a','b']` / `'wide'`, `zoom` | aim the camera (by default it follows the beat's action) |

The camera never parks: between beats more than about 2.5 s apart it drifts on its own. A stage scene should still have a beat every 1 to 3 seconds.

## Scene templates

Use templates for the moments they were made for and stages for the rest. Every template takes `at` (required) and, optionally, `board` (`cream navy yel red graph mint kraft blue`), `mood` (`sneaky bright tense dark warm none`; picks the music), `enter` (`cut left up`), `cam` (your own camera keys) and `extra:[...]` (raw items added on top, see `references/raw_spec.md`). Every `...At` slot is a time and has a sensible default; give the ones that should hit a word. Text slots take a `\n` for a line break; long labels wrap and shrink by themselves.

```js
FILM({finalHit: L(9),                 // the last big statement: the music lands there
 scenes: [
  S.hook({at:0, hero:'man_king', say:'ஆயிரம் வருஷம் முன்னாடி…', sayAt:L(0), object:'ship', objectAt:L(0,'கடலையே'), sub:'கடல் தாண்டி ஜெயிச்சாரா?', subAt:L(0,'நம்புவீங்களா')}),
  S.title({at:L(1)-.1, pre:'அவர் பேரு…', word:'ராஜேந்திர சோழன்', wordAt:L(1,'ராஜேந்திர'), board:'red'}),
  S.map({at:L(6)-.1, region:'bay', title:'பெரிய கப்பல் படை', titleAt:L(6,'பெரிய'),
     places:[{name:'சோழ நாடு', lon:79.8, lat:10.8, at:L(6)+.1, side:'left'},
             {name:'கடாரம்', lon:100.4, lat:5.7, at:L(6,'கடல்')+.9},
             {name:'ஸ்ரீவிஜயம்', lon:104.7, lat:-3, at:L(6,'ஸ்ரீவிஜய'), style:'yel'}],
     routes:[{from:'சோழ நாடு', to:'கடாரம்', at:L(6,'கடல்'), dur:1.4, by:'ship', curve:-.12},
             {from:'கடாரம்', to:'ஸ்ரீவிஜயம்', at:L(6,'ஸ்ரீவிஜய'), dur:.9, by:'ship', flag:true, curve:.1}]}),
  S.end({at:L(9)-.1, hero:'king_win', text:'தென்கிழக்கு ஆசியாவே\nமிரண்டுச்சு!', textAt:L(9)+.25, style:'red', object:'ship', objectAt:L(9,'மிரள')})
 ]});
```

Film options: `FILM({look, dress, finalHit, seed, scenes})`. Every template and stage gets a layered backdrop (torn paper bands, halftone, doodles) and the film's set dressing in two corners automatically; give a scene `layers:false` or `dress:false` to turn them off, or `dress:3` for more.

| Template | Slots (**bold** = required) | What happens |
|---|---|---|
| `S.hook` | **hero**, **say**, sayAt, object, objectAt, sub, subAt, q:false | Dark spotlight board. The character slides in, the statement slaps on, the surprising object flies in, question marks pop, the question lands below |
| `S.twist` | **text**, hero | One red beat with a scratch and a boom: the "but..." moment. Keep it under 3 s |
| `S.title` | **word**, wordAt, pre, sub | The key term as ransom-note cut letters on a black strip; `pre` is a small lead-in ("அதுக்கு பேரு…"), `sub` a line under it |
| `S.map` | **region**, title, places, routes, zoom, follow:false | Real coastline map, full screen. Places pin on their words, routes are drawn while a ship / plane / person travels them, the camera follows. Details below |
| `S.focus` | **spr**, label, labelAt, w, color, notes:[{text, at, style}] (up to 4) | One object rises in the middle; call-out notes fly in and point at it. With one note the object moves right and the note is large |
| `S.say` | **who**, **text**, textAt, object, objectAt, reply:{who, text, at} | A character speaks. `object` shows what they are talking about; `reply` brings a second character with an answer |
| `S.count` | **item**, **n**, cols, dealAt, counter:{prefix, each, suffix}, flipTo + flipAt + flipCounter, take:{k, at, label, by}, hero, title | n things are dealt into a grid while a counter runs; they can flip into what they buy or become; `take` makes k of them fly away (with `by:'thief'` someone takes them) |
| `S.bignum` | **to**, from, countAt:[t0,t1], prefix, suffix, label, hero, sub, subAt, kaching:false | One number rolls up on a paper slip and turns red when it lands |
| `S.bars` | **bars**:[{label, value, at, color}], title, prefix, unit, hero, max | Torn-paper bars grow one by one with rolling values |
| `S.versus` | **left**, **right**: {spr, label, at, verdict:'ok'/'no', verdictAt, note, noteAt}, title | Two sides slide in from the edges, a VS lands between, verdict stamps flip on |
| `S.chain` | **steps**:[{spr, label, at}] (2 to 5), title, wideAt | Cause → effect: the camera walks from step to step while red arrows are drawn, then pulls back to show the whole chain |
| `S.timeline` | **events**:[{year, label, spr, at}] | A line is drawn; each year stamps on, its picture drops in; the camera walks along |
| `S.points` | **points**:[{spr, text, at}] (2 to 4), title | Numbered paper cards rise one by one |
| `S.crowd` | who, n, target:{spr, label, at}, marchAt, arriveAt, defeat:{at}, result:{text, at}, flag, title | A group waits, then marches on the target as the voice says so. `defeat` throws the target off the screen. Without `target` they just march across |
| `S.transform` | **from**:{spr, label}, **to**:{spr, label}, flipAt, arrowLabel, title | A becomes B: an arrow is drawn and B flips in |
| `S.end` | **text**, textAt, hero, sub, object, objectAt, stamp:'ok'/'no', style, confetti:false | The take-away with the hero, confetti, and an object or stamp |
| `S.flow` | **to**:{spr, label}, from:{spr, label} (or a grid of `item`), item, n, flowAt, dur, counter:{from, to, prefix, suffix, label}, after:{text} | Things pour from the source into the target, landing one by one, while a counter rolls |
| `S.time` | **pages**:['2016','2020','2026'], flipAt, flipEnd, head, change:{from:{spr,label}, to:{spr,label}, at}, value:{label, from, to, prefix, suffix, spr, shrink}, title | A calendar tears its pages and a clock spins; beside it one thing changes with the years, or a value rolls |
| `S.spread` | **spr**, from:{spr, label}, n, spreadAt, counter:{from, to, suffix}, result:{text, at}, title | One becomes many: three rings of copies burst out while a counter climbs |
| `S.words` | **words**:[{t, at, spr, style, big}] (2 to 6) | Kinetic type on a dark board: each word slaps or slides in on its own moment, small pictures beside some |
| `S.montage` | **sprs**:[{spr, label, at}] (3 to 8), step, title | Many pictures fly in from all sides into one overlapping collage, the camera drifting across them |
| `S.inside` | **outer**, **inner**, revealAt, outerLabel, label, labelAt, notes:[{text, at}] (up to 2) | The camera dives into the outer thing and comes out on what is inside it |
| `S.chart` | **pts**:[numbers], labels, drawAt, dur, prefix, suffix, hero, heroAfter, note:{text, at}, startLabel, color | A line chart draws itself with a dot riding the line; the hero reacts when it lands |
| `S.scale` | **left**, **right**: {spr, label}, heavier:'left'/'right', tipAt, result:{text, at}, title | A balance tips towards the heavier side |
| `S.stage` | **actors**, **beats** | Anything you can direct: see above |
| `S.raw` | a raw scene | Anything else: `references/raw_spec.md` |

### Maps

`region`: `india south_asia tamilnadu bay se_asia asia east_asia middle_east europe africa n_america s_america australia indian_ocean world`, or your own box `{lon:[west,east], lat:[south,north]}`. The map shows coastlines only (no country borders), so it is right for any period of history.

- `places:[{name, lon, lat, at, side:'left', style, label:false}]`: a red pin and a label. Use real coordinates (decimal degrees, east and north positive). Labels avoid each other; `side:'left'` puts the label left of the pin.
- `routes:[{from, to, at, dur, by, byW, flag, curve, stay, zoom}]`: `from` / `to` are place names (or `[lon,lat]`). `by` is any sprite (`ship`, `plane`, `train`, `man_soldier`, your own; `by:false` draws the line only). `flag:true` plants a flag at the destination. `curve` bends the line (negative bends the other way). Consecutive routes with the same `by` continue as one journey.
- `zoom:{to:'place', at, z}` pushes in on a place without a route.

## People

The library people are plain stickmen on a paper card. For a named or recurring character, build them in `my_assets.js` (one line each) and use the name like any sprite:

```js
PERSON('king_dream', {pose:'think', face:'think', hat:'crown', body:'robe', color:'#B0241A', extra:'bang'});
PERSON('nurse',      {pose:'hold',  face:'smile', hat:'cap',   body:'coat', hold:'tube'});
```

| Option | Values |
|---|---|
| `pose` | `stand cheer point think walk run hold raise shock sad give fight` |
| `face` | `smile happy sad angry shock think sick neutral sleep` |
| `hat` | `crown helmet turban cap grad hardhat hair bun towel band` |
| `body` + `color` | `shirt robe coat armor dress apron` |
| `hold` (right hand) | `sword spear flag staff book phone bag torch money mic hammer plant tube`; `shield:true` for the left hand |
| `extra` | `sweat q bang tear zzz heart` |

Keep one character's hat, body and colour the same in every pose. Ready-made: `man_think man_happy man_shock man_sad man_point man_walk man_run man_cheer man_angry man_sleep man_phone` (the viewer, "you"), `man_king man_soldier man_fight man_flag man_torch man_farmer man_worker man_merchant man_student man_teacher man_scientist man_doctor man_reporter man_sick` (fever: wet cloth, sweat), `woman woman_happy woman_think woman_sad woman_doctor woman_teacher`, `thief` (bust), `hand` (arm reaching left; `flipX` for right).

## Picture library

Sprites marked ♪ bring their own sound when they arrive.

| Group | Sprites |
|---|---|
| Money | `note50` `note100` `note200` `note500` (generic rupee notes), `coin` ♪ (₹10), `coin1` ♪ (₹1), `coins` ♪, `sack` ♪, `piggy` ♪, `tag` (blank price tag), `chart_up`, `chart_down`, `bank`, `cart` |
| Science / tech | `atom` `dna` `microscope` `flask` `testtube` `beaker` `cell` `magnet` `telescope` `satellite` `planet` `chip` `robot` (all ♪), `sun` `moon` `globe` `rocket` ♪ `battery` ♪ `lightning` ♪ `gear` `bulb` `laptop` `phone` `phone_blank` `tower` (mobile tower) |
| Nature | `tree` `seedling` `drop` ♪ `rain` ♪ `cloud` `fire` ♪ `apple` `cow` |
| Medicine / body | `heart` ♪ `brain` `lungs` `tooth` `virus` ♪ `bacteria` ♪ `pill` `tablets` `medicine` (bottle) `syringe` `thermometer` `stethoscope` `bandage` `firstaid` `xray` `hospital` `ambulance` ♪ |
| History / culture | `crown` ♪ `castle` ♪ `temple` ♪ (stone vimana tower) `pyramid` `pillar` `scroll` ♪ `oldmap` ♪ `book` ♪ `books` ♪ `sword` ♪ `shield` ♪ `ship` (sailing ship) `flag` `hourglass` ♪ `trophy` ♪ |
| Places / transport | `shop` (biryani shop), `house`, `school`, `factory`, `bus` ♪ `car` ♪ `train` ♪ `plane` ♪ |
| Things | `calendar` ♪ `clock` ♪ `magnifier` `biryani` `lock` `key` `gift` ♪ `camera` ♪ `mic` `play` `target` `warning` ♪ `stamp_ok` ♪ `stamp_no` ♪ |

Use the sprite that *is* the noun being said. If the noun is not here and it matters to the story, draw it: `references/assets.md` (a sprite is about 10 lines of SVG; `check` turns it into a paper cut-out).

## Three review passes (`go` will not run without them)

Each `review` checks every frame at 24 fps by itself (cropped, overlapping or tiny text, a label hiding a picture, text against the edge, empty frames), how full the frame is (5 or more pictures while each row is spoken), the voice sync (each row gets its new picture within 0.7 s of its first word; nothing long before its words; no scene cut in the middle of a row; no 2.4 s without motion), the motion (scenes where things only pop into place, too many slaps, a parked camera) and numbers on screen against the script. It prints the issues with an AUTO SCORE and makes one sheet:

| Pass | Sheet | You judge |
|---|---|---|
| 1 Layout | the worst moments found (or nine spread frames) | hero picture big and clear, nothing on a face, no empty half-frame, colours right |
| 2 Sync + logic | one tile per voice row with the spoken words printed under it, and a list of every object on screen for that row | does the picture show what the words say at that moment; does every object pass the logic check |
| 3 Final | nine frames across the film | as a viewer with the sound off: is the story clear, does the hook grab, does the ending land |

Look at the sheet, then `rate <0-10> "<good / wrong>"`. Score it the way a strict editor would; a 9 for a film with a weak scene helps nobody. Fix everything you and the checker found before the next pass. Pass 3 needs 8.5 or more (yours and the auto score) with no must-fix issue; otherwise fix and `review` again. If a scene is still weak after two fixes, change its template.

## Logic check (every picture must make sense)

1. **Every object earns its place.** It is named in the row, is what the row is about, or is the subject carried over. If you cannot say why it is there in five words, remove it.
2. **Read it like a stranger.** Something small at a mouth reads as a cigarette; a stick in a hand reads as a weapon; a thermometer alone reads as weather. A metaphor (soldiers for the immune system) needs a label that says what it stands for.
3. **Use the picture that already says it.** Fever = `man_sick`. Ruler = a `PERSON` with a crown. Do not build meaning from loose props beside a plain stickman.
4. **Facts are true**, and cause → effect matches how it really works. Map pins are at the real coordinates.
5. **One character, one look** through the film.
6. **Words on screen are the speaker's own key words**, same language and script, four or fewer. Numbers on screen agree with the voice and with each other.

## Motion (no "gum gum" films)

A film where things pop into place while the camera sits still feels like a slideshow. Stages and templates already move things the right way. When you add `extra` items or write raw scenes, keep the same grammar:

1. Things arrive by travelling (`in:['from',t]` + `from:[x,y,r]`, `rise`, `flipIn`, `along`+`travel`) and leave by moving (`out:['to',t]`, `out:['fly',t]`). `pop` is for small labels; `slap` for the one big statement of a scene.
2. Cause → effect on one board: one thing does something to another (money flows into the bank and the balance rolls; the virus bursts out and the counter climbs).
3. The camera goes to the next idea and pushes in on the word being said.
4. A label that changes uses `says` or `count` with `bump`, not a new label.
5. Idle things breathe: `float:[dx,dy,period]`, `sway:[degrees,period]`, `spin:[deg/s,t0,t1]`.
6. The motion rigs are open for raw scenes: spread them into `items`:
   `...M.flow({spr,n,from:[x,y],to:[x,y],at,dur,w,arc})`, `...M.calendar({x,y,w,pages,flips:[t..],at,head})`, `...M.clock({x,y,r,at,spin:[t0,t1],turns})`, `...M.stack({spr,n,x,y,w,at,step})`, `...M.burst({spr,n,x,y,r,at,w})`, `...M.rain({sprs,n,at,dur})`, `...M.chart({pts,x,y,w,h,at,dur,labels})`, `...M.scale({x,y,w,left,right,tip,at,tipAt})`, `...M.mark('circle',x,y,rx,ry,t)`.

## Other languages

Tamil and Latin scripts are built in. For another script run `$CV font <fontsource-package>` (for example `noto-sans-devanagari`) and add the line it prints to `FILM`.

## If something fails

- `check` prints `scenes.js: <message>` for a syntax or slot error (templates name the missing slot), and `unknown sprite` for a picture that is neither in the library nor in `my_assets.js`.
- `init` installs what is missing through pip and npm (browser and ffmpeg included). If it still ends with `ERROR`, this sandbox cannot film the page: tell the user plainly and stop; do not try another renderer.
- `references/example_inflation.js` is a 67 s film written entirely as raw scenes, for when you need to see how a custom moment is built by hand.
