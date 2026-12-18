# This film's own pictures

Both kinds go in `my_assets.js` in the project folder; the next `check` bakes them into paper cut-outs (halftone print, white scissor border, shadow).

## A person

`PERSON('name', {pose, face, hat, body, color, hold, shield, extra})` - the option values are listed in SKILL.md under People. `card:false` gives a cut-out figure without the paper page behind it (for a small figure travelling on a map).

## An object

```js
A('teacup', 260, 220, `
 <defs><linearGradient id="teacup_g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFDF6"/><stop offset="1" stop-color="#B9B2A0"/></linearGradient></defs>
 <path d="M30 60 H200 C200 150 170 200 115 200 C60 200 30 150 30 60Z" fill="url(#teacup_g)" stroke="#5E563F" stroke-width="4"/>
 <path d="M200 84 q52 4 44 44 q-8 36 -56 32" fill="none" stroke="#5E563F" stroke-width="12" stroke-linecap="round"/>
 <ellipse cx="115" cy="62" rx="85" ry="16" fill="#6B3410" stroke="#5E563F" stroke-width="4"/>`);
```

Rules:

- `A(name, width, height, svgInnerMarkup)`. Coordinates run from 0 to width and 0 to height. Take the lines it needs (10 to 30); a hero object deserves real detail: tiers on a tower, windows, a flag, a shadow side.
- Shade with gradients (light top-left, dark bottom-right). The halftone dots need tone to bite on; flat fills look dead.
- Outline shapes with a 2–4 px stroke in a darker shade of the fill.
- Gradient and clipPath ids must be unique: prefix them with the sprite name.
- Simple, bold, readable at 200 px wide. No tiny detail. No `<text>` unless it is a sign that is part of the object.
- A sheet of paper (a drawing on a white page) should not get a second border: `A(name, w, h, svg, {border:false})`.
- Do not draw real people, brand logos, or copies of real currency. The library notes are generic on purpose.
- Then use it like any other sprite: `{spr:'teacup', w:240, x:900, y:500, in:['pop',3.2]}`.
