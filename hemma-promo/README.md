# Hemma Handcraft — animated brand promo

A 30-second, 1920×1080 Remotion film for
[hemmahandcraft.com](https://handyman2.pages.dev/). Built as a separate project
from the Handwerk promo in `../handwerk-promo`.

## Direction

A warm, editorial “quiet craft” film. Cream paper, forest green, terracotta
accents, Lora serif display type and Manrope microtype. The brand’s arch
monogram is the recurring motif: it draws itself in the intro, frames portraits
and project photos, and sweeps across the screen as the scene transition.

All depth is CSS-based (perspective, layered planes, parallax, soft shadows) —
no WebGL.

## Timeline

| Frames  | Time      | Scene                                                       |
| ------- | --------- | ----------------------------------------------------------- |
| 0–96    | 0.0–3.2s  | Intro — arch mark draws, wordmark lockup                    |
| 96–336  | 3.2–11.2s | Hero — “Making your home feel right, one repair at a time.” |
| 336–516 | 11.2–17.2s| About — “Good work starts with good people.”                |
| 516–696 | 17.2–23.2s| Services — eight things, done properly                      |
| 696–816 | 23.2–27.2s| Work — four arched project cards                            |
| 816–900 | 27.2–30.0s| Outro — “Let’s get that to-do list moving.”                 |

Arch wipes land at frames **96, 336, 516, 696, 816**.

## Commands

```bash
npm install
npm run dev                 # Remotion Studio
npx remotion render HemmaPromo out/hemma-promo.mp4 --concurrency=4
node scripts/make-audio.mjs # regenerate the 30s score
npx tsc --noEmit            # type-check
```

## Structure

- `src/Composition.tsx` — 900-frame timeline, audio and arch wipes
- `src/scenes/` — Intro, Hero, About, Services, Work, Outro
- `src/components/` — ArchMark, ArchSweep, Brand, Chrome, Grain, Vignette,
  SectionTag, Arrow
- `src/theme.ts` — palette, fonts and easing
- `public/images/` — source-site photography
- `public/fonts/` — Lora (roman + italic) and Manrope WOFF2
- `public/audio/score.wav` — generated warm ambient score
- `scripts/make-audio.mjs` — felt piano, pads, upright bass, room texture

## Credits

Photography and copy are taken from the Hemma Handcraft demo site for this
promo. Project stories and testimonials on the site are marked as samples.
