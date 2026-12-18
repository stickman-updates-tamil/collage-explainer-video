# Raw scene spec (for `S.raw`, `extra:[...]` and fully custom scenes)

Use this when no template fits a moment, or to add items to a template scene through `extra:[...]`. A raw scene is a plain object inside `scenes:[...]` (or wrapped as `S.raw({...})`); template scenes and raw scenes mix freely.

Engine additions since the first version are at the end of this file.

```js
const G = FX.grid(10, 5, 800, 340, 220, 240);           // 10 positions, 5 per row, from (800,340), step 220 x 240
FILM({
 finalHit: L(9),                                        // time of the last big statement (music lands there); dur and voice are filled in from the timings
 scenes: [
  // experiment: Rs1000 = 10 notes = 10 biryanis
  {at: 8.6, board: 'graph', enter: 'up', mood: 'bright',
   cam: [[8.6,960,540,1.06],[10.8,960,540,1],[19.5,960,540,1],[20.5,2400,540,1]],   // [time, centre x, centre y, zoom]
   items: [
    {spr:'calendar', w:300, id:'cal', x:330, y:450, r:-4, in:['pop',10.98], out:['to',13.1], to:[-570,450]},
    {txt:'இன்று', size:44, color:'#FFF6E8', follow:'cal', dx:5, dy:-85},                 // glued to the calendar
    ...G.map(([x,y],i)=>({spr:'biryani', w:205, x, y, flipIn:15.12+i*.14})),            // plates appear by flipping in
    ...G.map(([x,y],i)=>({spr:'note100', w:212, x, y, r:FX.rnd(i)*9,
        in:['from',11.15+i*.11], from:[2150,1250,50], flipOut:15+i*.14})),              // notes dealt in, then flip away
    {lab:'₹100', size:86, fw:720, x:1160, y:840, in:['pop',11.2],
        says: FX.seq(10,11.45,.11).map((t,i)=>[t,'₹'+(i+1)*100]), bump: FX.seq(10,11.45,.11)},
    {ink:'M1500 825 l46 52 l110 -150', color:'grn', w:16, draw:[17.3,17.55]},           // marker tick
    {lab:'செலவு பண்ணல', style:'red', size:70, x:1240, y:840, r:-2, in:['slap',18.45], out:['pop',19.3]}
   ]}
 ]});
```

**Film:** `finalHit`, `scenes` (`dur` and `voice` come from the timings automatically; give them only to override). Items draw in array order (later is on top). A scene ends when the next one starts.

**Scene:** `at` · `board` (`cream navy yel red graph mint kraft` or a hex) · `enter` (`cut` default, `left`, `up` = paper slides in) · `mood` (`sneaky bright tense dark warm none`; picks the music) · `cam` keys · `glow:[x,y]` spotlight for dark boards · `ground:y` dark road strip · `punch:true` impact zoom and shake · `sfx:[[t,name,(x)]]` with `boom scratch riser kaching bell whistle` · `items`.

**Item types** (each also takes `x y r sc id`):

| Type | Fields |
|---|---|
| `spr:'name'` | `w` width, `flipX` |
| `lab:'html'` torn-paper label | `style` `yel blk red wht grn blue kraft` (or `bg`, `color`), `size`, `font`, `fw` fixed width (required when the text changes), `px py pb`, `css` |
| `txt:'html'` bare text | `font`, `size`, `color`, `shadow:'ink'` |
| `ink:'SVG path d'` marker stroke | `color`, `w`, `draw:[t0,t1]`, `arrow:true`, `erase:t`, `fill`, `ease:'io'` |
| `ring:radius` dashed circle | `color`, `w`, `spin` |
| `hl:[w,h]` highlighter swipe | `x` is its left edge, `draw:[t0,t1]` |
| `rays:true`, `confetti:[t0,xmin,xmax]` | |

Fonts: `sans` (default, bold), `serif` (heavy, for hero words), `hand`, `cond`, `fat`, `type`, `marker`. The last four are Latin only.

**Animation fields**

| Field | Meaning |
|---|---|
| `in:[kind,t,(dur)]` | `pop` `slap` `fade` `cut` · `from` with `from:[x,y,r]` · `rise` with `riseBy`. No `in` = there from the scene start |
| `out:[kind,t,(dur)]` | `pop` `cut` `fade` · `to` with `to:[x,y]` · `fly` (a page flying off; 4th value is direction 1 or -1) |
| `keys:[[t0,t1,{x,y,r,sc,o,arc,lift},(ease)]]` | move to these values between t0 and t1; `arc` adds a hop; ease `io` (default) `o3` `i3` `back` `lin` |
| `flipIn:t` `flipOut:t` | card flip; pair a `flipOut` on one item with a `flipIn` 0.12 s later on another at the same place |
| `follow:'id'` with `dx dy` | glued to another item (text on a tag, a sign on a shop); inherits its motion and visibility |
| `follow:['id',t0]` with `dx dy` | carried by that item from t0 (a hand taking a note) |
| `says:[[t,'text'],...]` | change the text at times |
| `count:[t0,t1,from,to,step]` | rolling number; put `{v}` in the text; `doneColor` |
| `bump:[t,...]` `shake:[t0,t1,amp]` `bounce:[t0,dur,amp]` `pulse:true` | small accents |
| `wob` | hand-made jitter, default 0.5; `0` for items that must sit exactly (text over a sprite, hands) |
| `bleed:true` `over:true` | tell the checker a crop or an overlap is intended |

**Helpers:** `FX.grid(n,cols,x0,y0,dx,dy)` · `FX.seq(n,t0,step)` · `FX.rnd(i)` (-0.5..0.5, stable) · `FX.word('INFLATION',{x,y,step:98,size:146,t0})` ransom-note cut letters for the key term (spread it: `...FX.word(...)`).

Sound effects are created from these events automatically (pop, slap, slide, marker scribble, counter ticks, scene change). You add only the special ones through `sfx`.


## Newer item types and fields

| Type / field | Meaning |
|---|---|
| `paper:[w,h]` | a torn paper panel in `color`; `grow:[t0,t1]` makes it rise from its bottom edge (bars) |
| `dots:radius` | a halftone disc behind a hero object; `color`, `op` opacity |
| `map:{lon:[w,e],lat:[s,n]}` with `w` | a real coastline map sheet (land from Natural Earth, no country borders); `sea`, `land` colours. `GEO({lon,lat,w,x,y})` returns a function `(lon,lat) -> [x,y]` for placing items on it. Normally use `S.map` instead |
| `along:[[x,y],...]` + `travel:[t0,t1,(ease)]` | the item follows that path between t0 and t1; `face:true` flips it to face the direction of travel; `dx dy` offset |
| `fit:px` on `lab` / `txt` | shrinks the font until the text is at most that wide |
| `in:['from',t,dur]` | the third value is the travel time (default 0.3 s) |
| a line break in a label | write `\n` in the text |
| `shape:'<svg markup>'` with `box:[w,h]` | a flat vector shape drawn straight (dials, needles, bars); `pivot:'50% 50%'` sets its turning point |
| `float:[dx,dy,period]` `sway:[deg,period]` `spin:[deg/s,t0,t1]` | idle motion: drifting, rocking, turning |
| `hud:true` | the item ignores the camera (scene titles that must stay put) |
| `deco:true` | set dressing: the checker does not treat it as content |
| scene `enter` | `cut left right up down zoom` |
| scene `creep` | a slow push-in over the whole scene, e.g. `creep:.04` |
| film `look`, `dress` | see SKILL.md: the film's colour treatment and its set-dressing sprites |

Motion rigs return item lists to spread into `items`: `M.flow`, `M.calendar`, `M.clock`, `M.stack`, `M.burst`, `M.rain`, `M.chart`, `M.scale`, `M.mark`, `M.path(a,b,arc)` (a curved path for `along`). Their fields are listed in SKILL.md under Motion.

Times in raw scenes use the same helpers as templates: `L(i)`, `L(i,'word')`, `LE(i)`, `DUR`.
