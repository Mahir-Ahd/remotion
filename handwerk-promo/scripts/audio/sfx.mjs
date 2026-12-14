/**
 * Original sound-design library for the Handwerk promo.
 *
 * Each sound is synthesised from first principles (no sample packs), so the
 * project stays self-contained and deterministic. Files are written as
 * short, stereo 48 kHz WAVs and placed on the Remotion timeline by frame.
 */

import {
  Biquad,
  SR,
  TAU,
  applyReverb,
  clamp,
  createStereoBuffer,
  fadeEdges,
  filterBuffer,
  makeRandom,
  normalizePeak,
  panGains,
  smoothstep,
} from "./dsp.mjs";

const addPannedSample = (buffer, index, sample, pan) => {
  if (index < 0 || index >= buffer.left.length) return;
  const [left, right] = panGains(pan);
  buffer.left[index] += sample * left;
  buffer.right[index] += sample * right;
};

const addImpact = (
  buffer,
  {
    start = 0,
    duration = 2.4,
    subStart = 98,
    subEnd = 36,
    pitchDecay = 10,
    bodyDecay = 2.2,
    bodyLevel = 0.9,
    clickLevel = 0.15,
    midLevel = 0.14,
    midCenter = 520,
    ringLevel = 0.035,
    ringFrequencies = [430, 760, 1280],
    width = 0.08,
  } = {},
) => {
  const random = makeRandom(0x6f13 + Math.round(subEnd * 10));
  const startSample = Math.floor(start * SR);
  const endSample = Math.min(buffer.left.length, Math.ceil((start + duration) * SR));
  let phase = 0;
  let phaseSecond = 0;
  let clickLow = 0;
  let midLow = 0;
  let midBand = 0;
  const midFilter = new Biquad("bandpass", midCenter, 0.8);
  const ringPhases = ringFrequencies.map(() => random() * TAU);

  for (let i = startSample; i < endSample; i += 1) {
    const dt = (i - startSample) / SR;
    const envelope = Math.exp(-dt * bodyDecay) * smoothstep(dt / 0.0035);
    const frequency = subEnd + (subStart - subEnd) * Math.exp(-dt * pitchDecay);
    phase += (TAU * frequency) / SR;
    phaseSecond += (TAU * frequency * 2) / SR;

    const sub = Math.sin(phase) * bodyLevel;
    const harmonic = Math.sin(phaseSecond + 0.35) * 0.13;
    const noise = random() * 2 - 1;
    clickLow += (noise - clickLow) * 0.25;
    const click = (noise - clickLow) * Math.exp(-dt * 95) * clickLevel;
    midLow += (noise - midLow) * 0.04;
    midBand = midFilter.process(noise - midLow);
    const mid = midBand * Math.exp(-dt * 5.5) * midLevel;

    let ring = 0;
    for (let r = 0; r < ringFrequencies.length; r += 1) {
      const ringEnvelope =
        Math.exp(-dt * (2.8 + r * 1.3)) * smoothstep(dt / 0.012);
      ring +=
        Math.sin(TAU * ringFrequencies[r] * dt + ringPhases[r]) *
        ringEnvelope *
        ringLevel *
        (1 - r * 0.14);
    }

    const sample = (sub + harmonic) * envelope + click + mid + ring;
    const spread = width * Math.sin(TAU * 0.7 * dt);
    addPannedSample(buffer, i, sample, -spread);
    addPannedSample(buffer, i, sample, spread);
  }
};

const finishImpact = (buffer, targetDb, { wet = 0.3, fadeOut = 0.35 } = {}) => {
  applyReverb(buffer, {
    wet,
    highpass: 150,
    lowpass: 7200,
    room: 0.86,
    damping: 0.36,
    preDelay: 0.024,
  });
  fadeEdges(buffer, 0.004, fadeOut);
  normalizePeak(buffer, targetDb);
  return buffer;
};

export const createDeepImpact = () => {
  const buffer = createStereoBuffer(2.9);
  addImpact(buffer, {
    duration: 2.7,
    subStart: 104,
    subEnd: 34,
    pitchDecay: 8.5,
    bodyDecay: 1.45,
    bodyLevel: 0.95,
    clickLevel: 0.18,
    midLevel: 0.12,
    midCenter: 460,
    ringLevel: 0.04,
    ringFrequencies: [430, 760, 1280],
    width: 0.06,
  });
  return finishImpact(buffer, -5.0, { wet: 0.34, fadeOut: 0.45 });
};

export const createMidImpact = () => {
  const buffer = createStereoBuffer(2.0);
  addImpact(buffer, {
    duration: 1.8,
    subStart: 118,
    subEnd: 44,
    pitchDecay: 12,
    bodyDecay: 2.0,
    bodyLevel: 0.8,
    clickLevel: 0.16,
    midLevel: 0.16,
    midCenter: 620,
    ringLevel: 0.03,
    ringFrequencies: [520, 940, 1510],
    width: 0.08,
  });
  return finishImpact(buffer, -6.2, { wet: 0.26, fadeOut: 0.35 });
};

export const createSoftImpact = () => {
  const buffer = createStereoBuffer(1.3);
  addImpact(buffer, {
    duration: 1.15,
    subStart: 132,
    subEnd: 56,
    pitchDecay: 18,
    bodyDecay: 3.8,
    bodyLevel: 0.72,
    clickLevel: 0.12,
    midLevel: 0.12,
    midCenter: 780,
    ringLevel: 0.018,
    ringFrequencies: [680, 1120],
    width: 0.05,
  });
  return finishImpact(buffer, -7.6, { wet: 0.2, fadeOut: 0.26 });
};

export const createCardImpact = (variant = 0) => {
  const buffer = createStereoBuffer(1.0);
  addImpact(buffer, {
    duration: 0.85,
    subStart: 146 + variant * 4,
    subEnd: 68 + variant * 2,
    pitchDecay: 21 + variant * 1.4,
    bodyDecay: 5.0 + variant * 0.22,
    bodyLevel: 0.55,
    clickLevel: 0.1,
    midLevel: 0.2,
    midCenter: 960 + variant * 118,
    ringLevel: 0.012,
    ringFrequencies: [
      720 + variant * 24,
      1240 + variant * 38,
      1900 + variant * 46,
    ],
    width: 0.1 + variant * 0.015,
  });

  // A small shutter edge so card moves have a tactile, editorial feel.
  const random = makeRandom(0x91a1 + variant * 17);
  const start = Math.floor(0.015 * SR);
  const end = Math.floor(0.12 * SR);
  let low = 0;
  for (let i = start; i < end; i += 1) {
    const dt = (i - start) / SR;
    const noise = random() * 2 - 1;
    low += (noise - low) * 0.2;
    const sample = (noise - low) * Math.exp(-dt * 45) * 0.18;
    addPannedSample(buffer, i, sample, variant % 2 === 0 ? -0.22 : 0.22);
  }

  return finishImpact(buffer, -9.0, { wet: 0.18, fadeOut: 0.2 });
};

export const createFinalImpact = () => {
  const buffer = createStereoBuffer(2.7);
  addImpact(buffer, {
    duration: 2.5,
    subStart: 96,
    subEnd: 31,
    pitchDecay: 7.5,
    bodyDecay: 1.25,
    bodyLevel: 1,
    clickLevel: 0.2,
    midLevel: 0.14,
    midCenter: 380,
    ringLevel: 0.055,
    ringFrequencies: [392, 587, 988, 1568],
    width: 0.09,
  });
  return finishImpact(buffer, -4.4, { wet: 0.38, fadeOut: 0.5 });
};

export const createResolveImpact = () => {
  const buffer = createStereoBuffer(3.6);
  const random = makeRandom(0x4271);
  const length = buffer.left.length;
  let phaseA = 0;
  let phaseE = 0;
  let phaseHigh = 0;
  let low = 0;

  for (let i = 0; i < length; i += 1) {
    const t = i / SR;
    const body = Math.exp(-t * 1.15) * smoothstep(t / 0.004);
    phaseA += (TAU * 55) / SR;
    phaseE += (TAU * 82.4069) / SR;
    phaseHigh += (TAU * 220) / SR;
    const noise = random() * 2 - 1;
    low += (noise - low) * 0.02;
    const air = (noise - low) * Math.exp(-t * 2.4) * 0.028;

    const chord =
      Math.sin(phaseA) * 0.55 +
      Math.sin(phaseE + 0.2) * 0.28 +
      Math.sin(phaseHigh + 0.6) * 0.06;
    const shimmer =
      Math.sin(TAU * 1046.5 * t + 0.4) * Math.exp(-t * 2.2) * 0.018 +
      Math.sin(TAU * 1568 * t + 1.1) * Math.exp(-t * 2.7) * 0.012 +
      Math.sin(TAU * 2637 * t + 2.4) * Math.exp(-t * 3.1) * 0.007;

    const sample = (chord * body + shimmer + air) * 0.9;
    addPannedSample(buffer, i, sample, -0.04);
    addPannedSample(buffer, i, sample * 0.98, 0.04);
  }

  applyReverb(buffer, {
    wet: 0.4,
    highpass: 110,
    lowpass: 8000,
    room: 0.9,
    damping: 0.32,
    preDelay: 0.03,
  });
  fadeEdges(buffer, 0.005, 0.7);
  normalizePeak(buffer, -7.2);
  return buffer;
};

export const createWhoosh = ({
  direction = "up",
  duration = 1.4,
  soft = false,
  targetDb = -9.0,
  seed,
} = {}) => {
  const buffer = createStereoBuffer(duration);
  const random = makeRandom(seed ?? (direction === "up" ? 0x1a31 : 0x51a3));
  const leftFilter = new Biquad("bandpass", 800, 0.9);
  const rightFilter = new Biquad("bandpass", 880, 0.9);
  const lowLeft = new Biquad("lowpass", 160, 0.7);
  const lowRight = new Biquad("lowpass", 160, 0.7);
  let phase = 0;
  let lowNoiseLeft = 0;
  let lowNoiseRight = 0;

  for (let i = 0; i < buffer.left.length; i += 1) {
    const t = i / SR;
    const progress = clamp(t / duration, 0, 1);
    const rise = smoothstep(t / (duration * 0.43));
    const fall = smoothstep((duration - t) / (duration * 0.57));
    const envelope = rise * fall;
    const shape = direction === "up" ? progress : 1 - progress;
    const cutoff = soft ? 220 + 1800 * shape ** 1.5 : 260 + 6200 * shape ** 1.8;
    if (i % 32 === 0) {
      leftFilter.configure("bandpass", cutoff, soft ? 0.7 : 1.0);
      rightFilter.configure("bandpass", cutoff * 1.07, soft ? 0.7 : 1.0);
    }

    const noiseLeft = random() * 2 - 1;
    const noiseRight = random() * 2 - 1;
    lowNoiseLeft += (noiseLeft - lowNoiseLeft) * 0.03;
    lowNoiseRight += (noiseRight - lowNoiseRight) * 0.03;
    const bandLeft = leftFilter.process(noiseLeft);
    const bandRight = rightFilter.process(noiseRight);
    const airLeft = lowLeft.process(lowNoiseLeft);
    const airRight = lowRight.process(lowNoiseRight);

    const pan =
      direction === "up" ? -0.55 + progress * 1.1 : 0.55 - progress * 1.1;
    const [gainLeft, gainRight] = panGains(pan);
    const tonalProgress = direction === "up" ? progress : 1 - progress;
    phase += (TAU * (55 + 95 * tonalProgress)) / SR;
    const tonal = Math.sin(phase) * 0.08 * envelope;

    const sampleLeft = (bandLeft * 0.82 + airLeft * 0.28 + tonal) * envelope;
    const sampleRight = (bandRight * 0.82 + airRight * 0.28 + tonal) * envelope;
    buffer.left[i] += sampleLeft * gainLeft + sampleRight * (1 - gainLeft) * 0.12;
    buffer.right[i] += sampleRight * gainRight + sampleLeft * (1 - gainRight) * 0.12;
  }

  fadeEdges(buffer, 0.02, 0.16);
  normalizePeak(buffer, targetDb);
  return buffer;
};

export const createCardSweep = (variant = 0) => {
  const buffer = createWhoosh({
    direction: "down",
    duration: 1.16 + variant * 0.035,
    soft: true,
    targetDb: -12.5,
    seed: 0x2c40 + variant * 97,
  });
  if (variant > 0) {
    filterBuffer(buffer, () => new Biquad("highpass", 280 + variant * 105, 0.7));
    normalizePeak(buffer, -12.6 - (variant % 2) * 0.4);
  }
  return buffer;
};

export const createCardFan = () => {
  const buffer = createStereoBuffer(1.2);
  const random = makeRandom(0x3c81);

  for (let voice = 0; voice < 5; voice += 1) {
    const delay = voice * 0.035;
    const pan = -0.55 + voice * 0.275;
    const [gainLeft, gainRight] = panGains(pan);
    const start = Math.floor(delay * SR);
    const end = Math.floor((delay + 0.42) * SR);
    let low = 0;

    for (let i = start; i < end; i += 1) {
      const dt = (i - start) / SR;
      const noise = random() * 2 - 1;
      low += (noise - low) * 0.08;
      const envelope = Math.sin(Math.PI * clamp(dt / 0.42, 0, 1)) ** 1.5;
      const sample = (noise - low) * envelope * 0.09;
      buffer.left[i] += sample * gainLeft;
      buffer.right[i] += sample * gainRight;
    }
  }

  filterBuffer(buffer, () => new Biquad("highpass", 650, 0.8));
  filterBuffer(buffer, () => new Biquad("lowpass", 7800, 0.7));
  fadeEdges(buffer, 0.01, 0.15);
  normalizePeak(buffer, -13.5);
  return buffer;
};

export const createPanelSlide = () => {
  const buffer = createStereoBuffer(1.6);
  const random = makeRandom(0x7c2a);
  let low = 0;
  let band = 0;
  const bandFilter = new Biquad("bandpass", 720, 0.9);

  for (let i = 0; i < buffer.left.length; i += 1) {
    const t = i / SR;
    const envelope = smoothstep(t / 0.12) * smoothstep((1.5 - t) / 0.4);
    const noise = random() * 2 - 1;
    low += (noise - low) * 0.02;
    band = bandFilter.process(noise - low);
    const modulation = 0.55 + 0.45 * Math.sin(TAU * 7.5 * t);
    const sample = (band * 0.13 + low * 0.05) * envelope * modulation;
    addPannedSample(buffer, i, sample, -0.12);
    addPannedSample(buffer, i, sample * 0.95, 0.16);
  }

  // Mechanical stop at the end of the slide.
  const thudStart = Math.floor(1.16 * SR);
  for (let i = thudStart; i < buffer.left.length; i += 1) {
    const dt = (i - thudStart) / SR;
    const sample =
      Math.sin(TAU * (70 + 45 * Math.exp(-dt * 30)) * dt) *
      Math.exp(-dt * 13) *
      0.16;
    addPannedSample(buffer, i, sample, 0.02);
  }

  applyReverb(buffer, { wet: 0.18, highpass: 260, lowpass: 6500, room: 0.8, damping: 0.4 });
  fadeEdges(buffer, 0.02, 0.18);
  normalizePeak(buffer, -11.0);
  return buffer;
};

export const createMetalShimmer = () => {
  const buffer = createStereoBuffer(2.8);
  const random = makeRandom(0x5d11);
  const partials = [
    { frequency: 1046.5, level: 0.2, decay: 1.5, pan: -0.3 },
    { frequency: 1568.0, level: 0.15, decay: 1.8, pan: 0.24 },
    { frequency: 2093.0, level: 0.11, decay: 2.1, pan: -0.18 },
    { frequency: 2637.0, level: 0.08, decay: 2.3, pan: 0.34 },
    { frequency: 3136.0, level: 0.055, decay: 2.5, pan: -0.4 },
    { frequency: 4186.0, level: 0.035, decay: 2.7, pan: 0.14 },
  ];
  const phases = partials.map(() => random() * TAU);
  let airLow = 0;

  for (let i = 0; i < buffer.left.length; i += 1) {
    const t = i / SR;
    const noise = random() * 2 - 1;
    airLow += (noise - airLow) * 0.12;
    let sample = 0;

    partials.forEach((partial, index) => {
      const envelope =
        Math.exp(-t * partial.decay) *
        smoothstep(t / 0.035) *
        (1 - Math.exp(-t * 18));
      sample +=
        Math.sin(TAU * partial.frequency * t + phases[index] + t * 0.6) *
        envelope *
        partial.level;
    });

    const air = (noise - airLow) * Math.exp(-t * 2.0) * 0.018;
    const stereo = 0.004 * Math.sin(TAU * 0.37 * t);
    addPannedSample(buffer, i, sample + air + stereo, -0.05);
    addPannedSample(buffer, i, sample * 0.96 + air - stereo, 0.05);
  }

  applyReverb(buffer, {
    wet: 0.4,
    highpass: 450,
    lowpass: 9000,
    room: 0.9,
    damping: 0.3,
  });
  fadeEdges(buffer, 0.01, 0.4);
  normalizePeak(buffer, -12.0);
  return buffer;
};

export const createMetalTick = (variant = 0) => {
  const buffer = createStereoBuffer(0.5);
  const frequencies = [
    [1850, 2780, 3910],
    [1480, 2230, 3160],
    [2340, 3380, 4720],
    [1220, 1870, 2680],
  ][variant % 4];
  const pan = [-0.28, 0.22, -0.1, 0.34][variant % 4];
  const random = makeRandom(0x2e11 + variant * 31);

  for (let i = 0; i < buffer.left.length; i += 1) {
    const t = i / SR;
    const noise = random() * 2 - 1;
    const click = noise * Math.exp(-t * 150) * 0.1;
    let tone = 0;
    frequencies.forEach((frequency, index) => {
      tone +=
        Math.sin(TAU * frequency * t + index * 0.7) *
        Math.exp(-t * (38 + index * 12)) *
        (0.13 - index * 0.025);
    });
    addPannedSample(buffer, i, (tone + click) * smoothstep(t / 0.002), pan);
  }

  fadeEdges(buffer, 0.002, 0.08);
  normalizePeak(buffer, -12.5);
  return buffer;
};

export const createRulerTick = (variant = 0) => {
  const buffer = createStereoBuffer(0.6);
  const notes = [880, 1046.5, 1244.5, 1568];
  const frequency = notes[variant % notes.length];
  const pan = [-0.25, 0.12, -0.05, 0.3][variant % 4];
  const random = makeRandom(0x7a11 + variant * 13);

  for (let i = 0; i < buffer.left.length; i += 1) {
    const t = i / SR;
    const noise = random() * 2 - 1;
    const click = noise * Math.exp(-t * 120) * 0.08;
    const body =
      Math.sin(TAU * frequency * t) * Math.exp(-t * 24) * 0.16 +
      Math.sin(TAU * 220 * t + 0.4) * Math.exp(-t * 32) * 0.09 +
      Math.sin(TAU * 390 * t + 1.2) * Math.exp(-t * 40) * 0.05;
    addPannedSample(buffer, i, (body + click) * smoothstep(t / 0.002), pan);
  }

  fadeEdges(buffer, 0.002, 0.12);
  normalizePeak(buffer, -12.0);
  return buffer;
};

export const createWoodTick = (variant = 0) => {
  const buffer = createStereoBuffer(0.5);
  const pitches = [180, 220, 268, 315];
  const pitch = pitches[variant % pitches.length];
  const pan = [-0.34, 0.18, -0.12, 0.38][variant % 4];
  const random = makeRandom(0x4c11 + variant * 19);

  for (let i = 0; i < buffer.left.length; i += 1) {
    const t = i / SR;
    const noise = random() * 2 - 1;
    const click = noise * Math.exp(-t * 95) * 0.12;
    const body =
      Math.sin(TAU * pitch * t) * Math.exp(-t * 26) * 0.2 +
      Math.sin(TAU * pitch * 1.9 * t + 0.4) * Math.exp(-t * 34) * 0.08 +
      Math.sin(TAU * pitch * 3.2 * t + 1.1) * Math.exp(-t * 42) * 0.04;
    addPannedSample(buffer, i, (body + click) * smoothstep(t / 0.0015), pan);
  }

  fadeEdges(buffer, 0.002, 0.1);
  normalizePeak(buffer, -13.5);
  return buffer;
};

export const createUiClick = (variant = 0) => {
  const buffer = createStereoBuffer(0.35);
  const pan = [-0.18, 0.16][variant % 2];
  const random = makeRandom(0x3211 + variant * 7);

  for (let i = 0; i < buffer.left.length; i += 1) {
    const t = i / SR;
    const noise = random() * 2 - 1;
    const click = noise * Math.exp(-t * 170) * 0.08;
    const tone = Math.sin(TAU * (960 + variant * 160) * t) * Math.exp(-t * 70) * 0.05;
    const thump = Math.sin(TAU * 90 * t) * Math.exp(-t * 35) * 0.06;
    addPannedSample(buffer, i, click + tone + thump, pan);
  }

  fadeEdges(buffer, 0.0015, 0.08);
  normalizePeak(buffer, -15.0);
  return buffer;
};

export const createFillSweep = (variant = 0) => {
  const buffer = createStereoBuffer(1.1);
  const random = makeRandom(0x2b71 + variant * 23);
  let low = 0;
  let band = 0;
  const filter = new Biquad("bandpass", 900, 0.85);
  const pan = [-0.32, 0.18, -0.08, 0.36][variant % 4];

  for (let i = 0; i < buffer.left.length; i += 1) {
    const t = i / SR;
    const progress = clamp(t / 0.85, 0, 1);
    const envelope = Math.sin(Math.PI * progress) ** 1.3;
    const cutoff = 550 + 2300 * Math.sin(Math.PI * progress);
    if (i % 32 === 0) filter.configure("bandpass", cutoff, 0.9);
    const noise = random() * 2 - 1;
    low += (noise - low) * 0.03;
    band = filter.process(noise - low);
    const sample = (band * 0.2 + low * 0.04) * envelope;
    addPannedSample(buffer, i, sample, pan);
  }

  // A small warm body under the red fill.
  const start = Math.floor(0.05 * SR);
  for (let i = start; i < buffer.left.length; i += 1) {
    const dt = (i - start) / SR;
    const sample =
      Math.sin(TAU * (92 + 25 * Math.exp(-dt * 20)) * dt) *
      Math.exp(-dt * 11) *
      0.12;
    addPannedSample(buffer, i, sample, pan * 0.4);
  }

  fadeEdges(buffer, 0.015, 0.18);
  normalizePeak(buffer, -12.0);
  return buffer;
};

export const createRiser = ({ duration = 2.0, targetDb = -11.5 } = {}) => {
  const buffer = createStereoBuffer(duration + 0.1);
  const random = makeRandom(0x6b19);
  const leftFilter = new Biquad("highpass", 250, 0.7);
  const rightFilter = new Biquad("highpass", 290, 0.7);
  let phase = 0;

  for (let i = 0; i < buffer.left.length; i += 1) {
    const t = i / SR;
    const progress = clamp(t / duration, 0, 1);
    const envelope = smoothstep(progress) ** 1.6;
    if (i % 32 === 0) {
      const cutoff = 240 + 7600 * progress ** 1.7;
      leftFilter.configure("highpass", cutoff, 0.7);
      rightFilter.configure("highpass", cutoff * 0.94, 0.7);
    }
    const noiseLeft = random() * 2 - 1;
    const noiseRight = random() * 2 - 1;
    const highLeft = leftFilter.process(noiseLeft) * 0.16;
    const highRight = rightFilter.process(noiseRight) * 0.16;
    phase += (TAU * (62 + 120 * progress ** 1.5)) / SR;
    const tone = Math.sin(phase) * 0.08 * progress;
    buffer.left[i] = (highLeft + tone) * envelope;
    buffer.right[i] = (highRight + tone) * envelope;
  }

  fadeEdges(buffer, 0.02, 0.06);
  normalizePeak(buffer, targetDb);
  return buffer;
};

const addWorkshopEvent = (buffer, time, kind, seed, pan) => {
  const random = makeRandom(seed);
  const start = Math.floor(time * SR);
  const duration = kind === "plane" ? 0.9 : kind === "saw" ? 0.5 : 0.35;
  const end = Math.min(buffer.left.length, Math.ceil((time + duration) * SR));
  const pitch = kind === "tap" ? 180 + random() * 120 : 0;

  for (let i = start; i < end; i += 1) {
    const dt = (i - start) / SR;
    const noise = random() * 2 - 1;
    let sample = 0;

    if (kind === "plane") {
      const envelope = Math.sin(Math.PI * clamp(dt / duration, 0, 1)) ** 1.6;
      sample = noise * envelope * 0.035;
    } else if (kind === "saw") {
      const envelope = Math.sin(Math.PI * clamp(dt / duration, 0, 1)) ** 2;
      const modulation = 0.55 + 0.45 * Math.sin(TAU * 11 * dt);
      sample = noise * envelope * modulation * 0.025;
    } else {
      sample =
        (Math.sin(TAU * pitch * dt) * 0.16 +
          Math.sin(TAU * pitch * 2.2 * dt + 0.5) * 0.06 +
          noise * 0.04) *
        Math.exp(-dt * 22);
    }

    addPannedSample(buffer, i, sample, pan);
  }
};

export const createWorkshopBed = (duration = 12) => {
  const buffer = createStereoBuffer(duration);
  const random = makeRandom(0x2c71);
  let lowLeft = 0;
  let lowRight = 0;
  let airLeft = 0;
  let airRight = 0;

  for (let i = 0; i < buffer.left.length; i += 1) {
    const t = i / SR;
    const noiseLeft = random() * 2 - 1;
    const noiseRight = random() * 2 - 1;
    lowLeft += (noiseLeft - lowLeft) * 0.007;
    lowRight += (noiseRight - lowRight) * 0.0065;
    airLeft += (noiseLeft - airLeft) * 0.18;
    airRight += (noiseRight - airRight) * 0.17;
    const hum = Math.sin(TAU * 50 * t) * 0.0012 + Math.sin(TAU * 100 * t + 0.5) * 0.0005;
    buffer.left[i] = lowLeft * 0.035 + (noiseLeft - airLeft) * 0.002 + hum;
    buffer.right[i] = lowRight * 0.034 + (noiseRight - airRight) * 0.002 + hum * 0.9;
  }

  addWorkshopEvent(buffer, 1.1, "plane", 0x11, -0.35);
  addWorkshopEvent(buffer, 2.2, "tap", 0x22, 0.22);
  addWorkshopEvent(buffer, 3.7, "saw", 0x33, -0.15);
  addWorkshopEvent(buffer, 4.9, "plane", 0x44, 0.3);
  addWorkshopEvent(buffer, 6.1, "tap", 0x55, -0.25);
  addWorkshopEvent(buffer, 7.4, "saw", 0x66, 0.32);
  addWorkshopEvent(buffer, 8.8, "plane", 0x77, -0.28);
  addWorkshopEvent(buffer, 9.7, "tap", 0x88, 0.18);
  addWorkshopEvent(buffer, 10.7, "plane", 0x99, 0.25);

  filterBuffer(buffer, () => new Biquad("lowpass", 4200, 0.7));
  filterBuffer(buffer, () => new Biquad("highpass", 45, 0.7));
  fadeEdges(buffer, 1.0, 1.5);
  normalizePeak(buffer, -19.0);
  return buffer;
};

export const renderSfx = () => ({
  "impact-deep": createDeepImpact(),
  "impact-mid": createMidImpact(),
  "impact-soft": createSoftImpact(),
  "impact-card-a": createCardImpact(0),
  "impact-card-b": createCardImpact(1),
  "impact-card-c": createCardImpact(2),
  "impact-card-d": createCardImpact(3),
  "impact-card-e": createCardImpact(4),
  "impact-final": createFinalImpact(),
  "impact-resolve": createResolveImpact(),
  "whoosh-up": createWhoosh({ direction: "up", duration: 1.4, targetDb: -9.5 }),
  "whoosh-down": createWhoosh({ direction: "down", duration: 1.4, targetDb: -9.5 }),
  "whoosh-soft": createWhoosh({ direction: "up", duration: 0.85, soft: true, targetDb: -12.5 }),
  "card-sweep-a": createCardSweep(0),
  "card-sweep-b": createCardSweep(1),
  "card-sweep-c": createCardSweep(2),
  "card-sweep-d": createCardSweep(3),
  "card-fan": createCardFan(),
  "panel-slide": createPanelSlide(),
  "metal-shimmer": createMetalShimmer(),
  "metal-tick-a": createMetalTick(0),
  "metal-tick-b": createMetalTick(1),
  "metal-tick-c": createMetalTick(2),
  "metal-tick-d": createMetalTick(3),
  "ruler-tick-a": createRulerTick(0),
  "ruler-tick-b": createRulerTick(1),
  "ruler-tick-c": createRulerTick(2),
  "ruler-tick-d": createRulerTick(3),
  "wood-tick-a": createWoodTick(0),
  "wood-tick-b": createWoodTick(1),
  "wood-tick-c": createWoodTick(2),
  "wood-tick-d": createWoodTick(3),
  "fill-sweep-a": createFillSweep(0),
  "fill-sweep-b": createFillSweep(1),
  "fill-sweep-c": createFillSweep(2),
  "fill-sweep-d": createFillSweep(3),
  "ui-click-a": createUiClick(0),
  "ui-click-b": createUiClick(1),
  "riser-short": createRiser({ duration: 1.15, targetDb: -12.5 }),
  "riser-long": createRiser({ duration: 2.0, targetDb: -11.5 }),
  "workshop-bed": createWorkshopBed(12),
});
