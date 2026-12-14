import { smoothstep } from "./volume";

/**
 * The visual cut sheet, in composition frames at 30 fps.
 * These constants are the single source of truth for sound-to-picture sync.
 */
export const SCENES = {
  intro: { start: 0, duration: 84 }, // 0.00 - 2.80s
  hero: { start: 84, duration: 258 }, // 2.80 - 11.40s
  services: { start: 342, duration: 174 }, // 11.40 - 17.20s
  work: { start: 516, duration: 186 }, // 17.20 - 23.40s
  process: { start: 702, duration: 114 }, // 23.40 - 27.20s
  outro: { start: 816, duration: 84 }, // 27.20 - 30.00s
} as const;

export const FPS = 30;

export type SfxCue = {
  /** Global composition frame. */
  frame: number;
  /** File name inside public/audio/sfx, without the extension. */
  asset: string;
  durationInFrames: number;
  volume: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  /** Why this cue exists, in picture terms. */
  note: string;
};

export const SFX_CUES: SfxCue[] = [
  // ---------------------------------------------------------------------------
  // Opening // 0.00 - 2.80s
  // ---------------------------------------------------------------------------
  {
    frame: 0,
    asset: "impact-deep",
    durationInFrames: 84,
    volume: 0.9,
    fadeInFrames: 0,
    fadeOutFrames: 18,
    note: "Opening cinematic impact under the first black frame",
  },
  {
    frame: 5,
    asset: "metal-tick-d",
    durationInFrames: 15,
    volume: 0.22,
    fadeInFrames: 0,
    fadeOutFrames: 6,
    note: "Red square scales in beside the wordmark",
  },
  {
    frame: 8,
    asset: "metal-shimmer",
    durationInFrames: 75,
    volume: 0.4,
    fadeInFrames: 8,
    fadeOutFrames: 24,
    note: "HANDWERK letters rise out of their masks",
  },
  {
    frame: 47,
    asset: "riser-short",
    durationInFrames: 38,
    volume: 0.3,
    fadeInFrames: 2,
    fadeOutFrames: 4,
    note: "Soft sweep into the hero cut at 2.80s",
  },

  // ---------------------------------------------------------------------------
  // Hero // 2.80 - 11.40s
  // ---------------------------------------------------------------------------
  {
    frame: 84,
    asset: "impact-mid",
    durationInFrames: 60,
    volume: 0.75,
    fadeInFrames: 0,
    fadeOutFrames: 18,
    note: "Cut into the hero composition",
  },
  {
    frame: 92,
    asset: "whoosh-soft",
    durationInFrames: 26,
    volume: 0.22,
    fadeInFrames: 1,
    fadeOutFrames: 8,
    note: "Navigation and wordmark settle in",
  },
  {
    frame: 110,
    asset: "impact-soft",
    durationInFrames: 39,
    volume: 0.65,
    fadeInFrames: 0,
    fadeOutFrames: 14,
    note: "Built right. line reveal",
  },
  {
    frame: 117,
    asset: "metal-tick-b",
    durationInFrames: 15,
    volume: 0.42,
    fadeInFrames: 0,
    fadeOutFrames: 6,
    note: "Finished line reveal",
  },
  {
    frame: 124,
    asset: "impact-soft",
    durationInFrames: 39,
    volume: 0.55,
    fadeInFrames: 0,
    fadeOutFrames: 14,
    note: "Precisely. line reveal",
  },
  {
    frame: 124,
    asset: "metal-tick-c",
    durationInFrames: 15,
    volume: 0.4,
    fadeInFrames: 0,
    fadeOutFrames: 6,
    note: "Metallic accent on the red Precisely. line",
  },
  {
    frame: 130,
    asset: "whoosh-soft",
    durationInFrames: 24,
    volume: 0.15,
    fadeInFrames: 1,
    fadeOutFrames: 8,
    note: "Hairline rule draws under the headline",
  },
  {
    frame: 136,
    asset: "wood-tick-a",
    durationInFrames: 15,
    volume: 0.3,
    fadeInFrames: 0,
    fadeOutFrames: 6,
    note: "Underline and lede copy appear",
  },
  {
    frame: 142,
    asset: "ui-click-a",
    durationInFrames: 11,
    volume: 0.5,
    fadeInFrames: 0,
    fadeOutFrames: 6,
    note: "Primary Start a project button",
  },
  {
    frame: 148,
    asset: "ui-click-b",
    durationInFrames: 11,
    volume: 0.35,
    fadeInFrames: 0,
    fadeOutFrames: 6,
    note: "Secondary View our work button",
  },

  // ---------------------------------------------------------------------------
  // Services // 11.40 - 17.20s
  // ---------------------------------------------------------------------------
  {
    frame: 324,
    asset: "whoosh-down",
    durationInFrames: 42,
    volume: 0.4,
    fadeInFrames: 1,
    fadeOutFrames: 10,
    note: "Sweep down into Services",
  },
  {
    frame: 342,
    asset: "impact-mid",
    durationInFrames: 60,
    volume: 0.7,
    fadeInFrames: 0,
    fadeOutFrames: 18,
    note: "Services cut impact",
  },
  {
    frame: 342,
    asset: "workshop-bed",
    durationInFrames: 360,
    volume: 0.55,
    fadeInFrames: 30,
    fadeOutFrames: 45,
    note: "Low workshop room tone, plane and saw details through Services and Work",
  },
  {
    frame: 356,
    asset: "impact-soft",
    durationInFrames: 39,
    volume: 0.6,
    fadeInFrames: 0,
    fadeOutFrames: 14,
    note: "One team. heading reveal",
  },
  {
    frame: 360,
    asset: "wood-tick-a",
    durationInFrames: 15,
    volume: 0.45,
    fadeInFrames: 0,
    fadeOutFrames: 6,
    note: "Repairs row enters",
  },
  {
    frame: 362,
    asset: "impact-soft",
    durationInFrames: 39,
    volume: 0.52,
    fadeInFrames: 0,
    fadeOutFrames: 14,
    note: "Every trade. heading reveal",
  },
  {
    frame: 366,
    asset: "wood-tick-b",
    durationInFrames: 15,
    volume: 0.42,
    fadeInFrames: 0,
    fadeOutFrames: 6,
    note: "Renovation row enters",
  },
  {
    frame: 372,
    asset: "wood-tick-c",
    durationInFrames: 15,
    volume: 0.4,
    fadeInFrames: 0,
    fadeOutFrames: 6,
    note: "Installations row enters",
  },
  {
    frame: 378,
    asset: "wood-tick-d",
    durationInFrames: 15,
    volume: 0.44,
    fadeInFrames: 0,
    fadeOutFrames: 6,
    note: "Maintenance row enters",
  },
  {
    frame: 386,
    asset: "fill-sweep-a",
    durationInFrames: 33,
    volume: 0.5,
    fadeInFrames: 1,
    fadeOutFrames: 9,
    note: "Repairs red fill sweeps across the row",
  },
  {
    frame: 410,
    asset: "fill-sweep-b",
    durationInFrames: 33,
    volume: 0.46,
    fadeInFrames: 1,
    fadeOutFrames: 9,
    note: "Renovation red fill",
  },
  {
    frame: 434,
    asset: "fill-sweep-c",
    durationInFrames: 33,
    volume: 0.48,
    fadeInFrames: 1,
    fadeOutFrames: 9,
    note: "Installations red fill",
  },
  {
    frame: 458,
    asset: "fill-sweep-d",
    durationInFrames: 33,
    volume: 0.44,
    fadeInFrames: 1,
    fadeOutFrames: 9,
    note: "Maintenance red fill",
  },

  // ---------------------------------------------------------------------------
  // Work // 17.20 - 23.40s
  // ---------------------------------------------------------------------------
  {
    frame: 498,
    asset: "whoosh-up",
    durationInFrames: 42,
    volume: 0.38,
    fadeInFrames: 1,
    fadeOutFrames: 10,
    note: "Sweep up into Work",
  },
  {
    frame: 516,
    asset: "impact-mid",
    durationInFrames: 60,
    volume: 0.7,
    fadeInFrames: 0,
    fadeOutFrames: 18,
    note: "Work cut impact",
  },
  {
    frame: 528,
    asset: "impact-soft",
    durationInFrames: 39,
    volume: 0.55,
    fadeInFrames: 0,
    fadeOutFrames: 14,
    note: "Selected work heading reveal",
  },
  {
    frame: 528,
    asset: "card-fan",
    durationInFrames: 36,
    volume: 0.5,
    fadeInFrames: 2,
    fadeOutFrames: 10,
    note: "Six project cards fan into the track",
  },
  {
    frame: 536,
    asset: "ui-click-b",
    durationInFrames: 11,
    volume: 0.3,
    fadeInFrames: 0,
    fadeOutFrames: 6,
    note: "Archive caption appears",
  },
  {
    frame: 560,
    asset: "card-sweep-a",
    durationInFrames: 38,
    volume: 0.4,
    fadeInFrames: 2,
    fadeOutFrames: 10,
    note: "First project card reaches centre, 18.67s",
  },
  {
    frame: 560,
    asset: "impact-card-a",
    durationInFrames: 30,
    volume: 0.55,
    fadeInFrames: 0,
    fadeOutFrames: 10,
    note: "First active card accent",
  },
  {
    frame: 576,
    asset: "impact-card-b",
    durationInFrames: 30,
    volume: 0.42,
    fadeInFrames: 0,
    fadeOutFrames: 10,
    note: "Second active card accent, 19.20s",
  },
  {
    frame: 587,
    asset: "card-sweep-b",
    durationInFrames: 38,
    volume: 0.35,
    fadeInFrames: 2,
    fadeOutFrames: 10,
    note: "Third project card reaches centre, 19.57s",
  },
  {
    frame: 587,
    asset: "impact-card-c",
    durationInFrames: 30,
    volume: 0.45,
    fadeInFrames: 0,
    fadeOutFrames: 10,
    note: "Third active card accent",
  },
  {
    frame: 601,
    asset: "card-sweep-c",
    durationInFrames: 38,
    volume: 0.38,
    fadeInFrames: 2,
    fadeOutFrames: 10,
    note: "Fourth project card reaches centre, 20.03s",
  },
  {
    frame: 601,
    asset: "impact-card-d",
    durationInFrames: 30,
    volume: 0.5,
    fadeInFrames: 0,
    fadeOutFrames: 10,
    note: "Fourth active card accent",
  },
  {
    frame: 627,
    asset: "card-sweep-d",
    durationInFrames: 38,
    volume: 0.4,
    fadeInFrames: 2,
    fadeOutFrames: 10,
    note: "Fifth project card reaches centre, 20.90s",
  },
  {
    frame: 627,
    asset: "impact-card-e",
    durationInFrames: 30,
    volume: 0.52,
    fadeInFrames: 0,
    fadeOutFrames: 10,
    note: "Fifth active card accent",
  },

  // ---------------------------------------------------------------------------
  // Process // 23.40 - 27.20s
  // ---------------------------------------------------------------------------
  {
    frame: 684,
    asset: "whoosh-down",
    durationInFrames: 42,
    volume: 0.36,
    fadeInFrames: 1,
    fadeOutFrames: 10,
    note: "Sweep down into Process",
  },
  {
    frame: 702,
    asset: "impact-mid",
    durationInFrames: 60,
    volume: 0.68,
    fadeInFrames: 0,
    fadeOutFrames: 18,
    note: "Process cut impact",
  },
  {
    frame: 716,
    asset: "panel-slide",
    durationInFrames: 48,
    volume: 0.42,
    fadeInFrames: 2,
    fadeOutFrames: 10,
    note: "Portrait panel reveals and mechanically stops, 23.87 - 25.00s",
  },
  {
    frame: 718,
    asset: "ruler-tick-a",
    durationInFrames: 18,
    volume: 0.55,
    fadeInFrames: 0,
    fadeOutFrames: 8,
    note: "Measured line reveal",
  },
  {
    frame: 724,
    asset: "ruler-tick-b",
    durationInFrames: 18,
    volume: 0.55,
    fadeInFrames: 0,
    fadeOutFrames: 8,
    note: "Twice. line reveal",
  },
  {
    frame: 730,
    asset: "ruler-tick-c",
    durationInFrames: 18,
    volume: 0.55,
    fadeInFrames: 0,
    fadeOutFrames: 8,
    note: "Finished line reveal",
  },
  {
    frame: 736,
    asset: "ruler-tick-d",
    durationInFrames: 18,
    volume: 0.6,
    fadeInFrames: 0,
    fadeOutFrames: 8,
    note: "Once. line reveal",
  },
  {
    frame: 746,
    asset: "wood-tick-a",
    durationInFrames: 15,
    volume: 0.42,
    fadeInFrames: 0,
    fadeOutFrames: 6,
    note: "Careful preparation pillar",
  },
  {
    frame: 754,
    asset: "wood-tick-b",
    durationInFrames: 15,
    volume: 0.38,
    fadeInFrames: 0,
    fadeOutFrames: 6,
    note: "Clear communication pillar",
  },
  {
    frame: 762,
    asset: "wood-tick-c",
    durationInFrames: 15,
    volume: 0.42,
    fadeInFrames: 0,
    fadeOutFrames: 6,
    note: "Clean handover pillar",
  },
  {
    frame: 753,
    asset: "riser-long",
    durationInFrames: 63,
    volume: 0.4,
    fadeInFrames: 2,
    fadeOutFrames: 6,
    note: "Long build from 25.10s into the final CTA at 27.20s",
  },
  {
    frame: 798,
    asset: "whoosh-up",
    durationInFrames: 42,
    volume: 0.22,
    fadeInFrames: 1,
    fadeOutFrames: 10,
    note: "Final transition sweep under the red slab",
  },

  // ---------------------------------------------------------------------------
  // Final CTA // 27.20 - 30.00s
  // ---------------------------------------------------------------------------
  {
    frame: 816,
    asset: "impact-final",
    durationInFrames: 81,
    volume: 0.85,
    fadeInFrames: 0,
    fadeOutFrames: 24,
    note: "Powerful controlled impact as the final CTA lands",
  },
  {
    frame: 824,
    asset: "metal-shimmer",
    durationInFrames: 75,
    volume: 0.5,
    fadeInFrames: 8,
    fadeOutFrames: 24,
    note: "Metallic logo-reveal texture as the Handwerk mark appears",
  },
  {
    frame: 826,
    asset: "impact-soft",
    durationInFrames: 39,
    volume: 0.5,
    fadeInFrames: 0,
    fadeOutFrames: 14,
    note: "Let's build reveal",
  },
  {
    frame: 832,
    asset: "impact-soft",
    durationInFrames: 39,
    volume: 0.42,
    fadeInFrames: 0,
    fadeOutFrames: 14,
    note: "Something. reveal",
  },
  {
    frame: 832,
    asset: "metal-tick-b",
    durationInFrames: 15,
    volume: 0.4,
    fadeInFrames: 0,
    fadeOutFrames: 6,
    note: "Red accent on Something.",
  },
  {
    frame: 840,
    asset: "ui-click-a",
    durationInFrames: 11,
    volume: 0.4,
    fadeInFrames: 0,
    fadeOutFrames: 6,
    note: "Subline appears",
  },
  {
    frame: 846,
    asset: "ui-click-b",
    durationInFrames: 11,
    volume: 0.55,
    fadeInFrames: 0,
    fadeOutFrames: 6,
    note: "Start a project CTA button",
  },
  {
    frame: 848,
    asset: "ruler-tick-a",
    durationInFrames: 18,
    volume: 0.32,
    fadeInFrames: 0,
    fadeOutFrames: 8,
    note: "Email contact row",
  },
  {
    frame: 854,
    asset: "ruler-tick-b",
    durationInFrames: 18,
    volume: 0.28,
    fadeInFrames: 0,
    fadeOutFrames: 8,
    note: "Phone contact row",
  },
  {
    frame: 860,
    asset: "ruler-tick-c",
    durationInFrames: 18,
    volume: 0.3,
    fadeInFrames: 0,
    fadeOutFrames: 8,
    note: "Studio contact row",
  },
  {
    frame: 857,
    asset: "impact-resolve",
    durationInFrames: 43,
    volume: 0.75,
    fadeInFrames: 0,
    fadeOutFrames: 24,
    note: "Musical resolution at 28.57s, long tail faded cleanly to 30.00s",
  },
];

/** Volume envelope helpers live here so the timeline and music share them. */
export const gainForCue = (frame: number, cue: SfxCue) => {
  const fadeIn = cue.fadeInFrames ?? 2;
  const fadeOut = cue.fadeOutFrames ?? 8;
  const inGain = fadeIn <= 0 ? 1 : smoothstep(frame / fadeIn);
  const outGain =
    fadeOut <= 0
      ? 1
      : smoothstep((cue.durationInFrames - 1 - frame) / fadeOut);
  return cue.volume * inGain * outGain;
};
