# Handwerk — 30s brand promo

A 1920×1080, 30 fps Remotion film for Handwerk. The edit is cut into six
scenes at fixed composition frames; every visual transition and sound cue
uses the same timeline constants.

## Commands

```console
npm install
npm run dev       # Remotion Studio
npm run audio     # regenerate the original score and sound-design WAVs
npm run preview   # half-resolution review render
npm run render    # final 1920×1080 render
npm run lint      # eslint + TypeScript
```

The generated film is written to `out/handwerk-promo.mp4`.

## Audio

All audio is synthesised from first principles by the scripts in
`scripts/audio`; no sample packs, stock music or runtime audio libraries are
used.

- `public/audio/music.wav` — original 84 BPM cinematic-electronic score in
  A minor, exactly 30 seconds long.
- `public/audio/sfx/` — original impacts, transitions, ticks, risers and
  workshop texture.
- `scripts/make-audio.mjs` — rebuilds the complete audio package.
  Regenerate it after changing any file in `scripts/audio`.
- `src/audio/cues.ts` — the single source of truth for scene frames and every
  frame-synced sound cue.
- `src/audio/Soundscape.tsx` — places the score and cue sequences on the
  Remotion timeline with numeric volume envelopes.

The old `public/audio/score.wav` is retained for reference but is not used by
the composition.
