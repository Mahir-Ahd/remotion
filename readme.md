# Remotion Promo Studio

A collection of programmatic promo films built with [Remotion](https://www.remotion.dev/), React and TypeScript. Each film lives in its own self-contained project with a custom timeline, visual system, assets and generated score.

## Projects

### Handwerk

`handwerk-promo/`

A 30-second cinematic brand promo for Handwerk. Swiss red, near-black and white, with extruded 3D typography, red slab wipes, workshop texture and a frame-synced electronic score.

- Composition: `HandwerkPromo`
- Format: 1920×1080, 30 fps, 30 seconds
- Output: `handwerk-promo/out/handwerk-promo.mp4`

### Hemma Handcraft

`hemma-promo/`

A 30-second editorial “quiet craft” film for [hemmahandcraft.com](https://handyman2.pages.dev/). Cream, forest green and terracotta, Lora display type and Manrope microtype, with the brand’s arch monogram used as the framing device and scene transition.

- Composition: `HemmaPromo`
- Format: 1920×1080, 30 fps, 30 seconds
- Output: `hemma-promo/out/hemma-promo.mp4`

### Next promo

`new-promo/` is a reserved workspace for the next film.

## Quick start

Each project has its own dependencies. Install and start the one you want to work on:

```bash
cd handwerk-promo
npm install
npm run dev -- --port 3000
```

```bash
cd hemma-promo
npm install
npm run dev -- --port 3001
```

Remotion Studio opens at the printed URL, normally `http://localhost:3000`.

## Rendering

Handwerk:

```bash
cd handwerk-promo
npm run render
```

Hemma:

```bash
cd hemma-promo
npx remotion render HemmaPromo out/hemma-promo.mp4 --concurrency=4
```

Rendered files are written to each project’s `out/` directory. Those files are intentionally ignored by Git; re-render them with the commands above.

## Audio

Both scores are synthesised from scratch — no stock music or sample packs:

- `handwerk-promo/scripts/make-audio.mjs` builds the complete Handwerk score and sound design. Regenerate with `npm run audio`.
- `hemma-promo/scripts/make-audio.mjs` builds the warm felt-piano, pad and bass score. Regenerate with `node scripts/make-audio.mjs`.

Scene cuts and sound cues share timeline constants in each project’s source, so audio stays aligned with the edit.

## Repository layout

```text
.
├── handwerk-promo/   # Handwerk promo project
├── hemma-promo/      # Hemma Handcraft promo project
├── new-promo/        # Reserved for the next promo
├── index.html        # Handwerk landing page
└── readme.md
```

## Requirements

- Node.js `^20.19.0`, `^22.13.0`, or `>=24`
- npm
- Remotion downloads and manages its own FFmpeg build for rendering

## Notes

- All depth and camera movement are built with CSS/DOM transforms rather than WebGL, which keeps headless rendering reliable.
- Hemma’s photography and copy come from its demo site; sample project stories are labelled as samples in the film.
- Run `npx tsc --noEmit` inside either project to type-check before rendering.
