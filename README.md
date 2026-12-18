# Collage Explainer Video — a free Claude skill

Turn a voice-over (or just a script) into a **Vox-style paper-collage explainer video**: a 1080p MP4 with motion graphics and sound design, on any topic. Tamil and English are built in.

Made for the viewers of [Stickman Updates Tamil](https://www.youtube.com/@stickman-updates-tamil).

## Download

**[⬇ collage-explainer-video.skill](https://github.com/stickman-updates-tamil/collage-explainer-video/releases/latest/download/collage-explainer-video.skill)** (latest release)

## Eppadi use panradhu (Tamil)

1. Mela irukura link-la `collage-explainer-video.skill` file-ai download pannunga.
2. Claude app-la skill-ai upload pannunga (tutorial video-la step by step kaattirukkom).
3. Pudhu chat open pannunga. Unga **voice-over audio** attach pannunga, adhoda **script**-aiyum paste pannunga.
4. Type pannunga: `/collage-explainer-video intha skill ah use panni edit panni final out kodu`
5. Claude video-vai render panni MP4 file-aa kudukkum.

### Honest-aa oru vishayam

- **Pro plan-la best-aa work aagum.**
- **Free plan-la** oru 30-second video-kke rendu moonu thadavai 5-hour limit mudiyalaam. Limit vandhaa adhe chat-la wait panni **Continue** kudunga; pudhu chat open pannaadheenga.
- Audio mattum kuduthaa Claude-aala sila neram adha kekka mudiyaadhu. Adhanaala **audio + script rendaiyum** mudhal message-laye kudunga.

## How to use (English)

1. Download `collage-explainer-video.skill` from the link above.
2. Upload it to Claude as a skill.
3. In a new chat, attach your voice-over audio and paste the exact script.
4. Type `/collage-explainer-video` and ask for the video.

It works best on a paid plan. On the free plan a 30-second film can take two or three usage windows; continue in the same chat when the limit resets.

## What is inside

- `SKILL.md`: the director's guide Claude follows
- `engine/`: the film engine, picture library, motion rigs, map data and fonts
- `scripts/`: timing, checks, sound design and rendering
- `references/`: three complete example films (inflation, UPI, history)

## Not for

Editing camera footage or screen recordings. This skill draws the whole film in code.

## Credits and licences

- Skill code and pictures: MIT (see `LICENSE`).
- Fonts: SIL Open Font License; the licence files are in `collage-explainer-video/engine/fonts/licenses/`.
- Coastlines: Natural Earth (public domain).
