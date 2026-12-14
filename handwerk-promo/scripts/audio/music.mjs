/**
 * Original Handwerk score.
 *
 * A slow 84 BPM cinematic electronic bed in A minor. The harmony follows
 * the existing cut sheet (Am / F / C / G / Am / Dm / E / Am), but the
 * arrangement, pulse, texture and resolution are written for this edit.
 *
 * The cut sheet:
 *   0.0   Intro        Am
 *   2.8   Hero         Am -> F -> C
 *   11.4  Services     C -> G
 *   17.2  Work         F -> Am
 *   23.4  Process      Dm -> E7
 *   27.2  Final CTA    E7 tension -> Am resolve at 28.571
 *   30.0  End
 */

import {
  Biquad,
  SR,
  TAU,
  applyChorus,
  compress,
  createStereoBuffer,
  curve,
  duckAtEvents,
  fadeEdges,
  filterBuffer,
  filterBufferDynamic,
  makeRandom,
  makeReverb,
  mixBuffers,
  normalizePeak,
  panGains,
  smoothstep,
  softClip,
} from "./dsp.mjs";

export const BPM = 84;
export const BEAT = 60 / BPM;
export const BAR = BEAT * 4;
export const DURATION = 30;

export const CHORDS = [
  { start: 0, end: 2.857142857, root: 55, notes: [220, 261.63, 329.63, 392, 493.88], label: "Am9" },
  { start: 2.857142857, end: 5.714285714, root: 55, notes: [220, 261.63, 329.63, 392, 493.88], label: "Am9" },
  { start: 5.714285714, end: 8.571428571, root: 43.6535, notes: [174.61, 220, 261.63, 329.63, 392], label: "Fmaj7" },
  { start: 8.571428571, end: 11.428571429, root: 65.4064, notes: [130.81, 164.81, 196, 293.66, 329.63], label: "Cadd9" },
  { start: 11.428571429, end: 14.285714286, root: 65.4064, notes: [130.81, 164.81, 196, 293.66, 329.63], label: "Cadd9" },
  { start: 14.285714286, end: 17.142857143, root: 49, notes: [98, 123.47, 146.83, 164.81, 246.94], label: "G6" },
  { start: 17.142857143, end: 20, root: 43.6535, notes: [174.61, 220, 261.63, 329.63, 392], label: "Fmaj7" },
  { start: 20, end: 22.857142857, root: 55, notes: [220, 261.63, 329.63, 392, 493.88], label: "Am9" },
  { start: 22.857142857, end: 25.714285714, root: 73.4162, notes: [146.83, 174.61, 220, 261.63, 329.63], label: "Dm7" },
  { start: 25.714285714, end: 28.571428571, root: 82.4069, notes: [82.41, 103.83, 123.47, 146.83, 207.65], label: "E7" },
  { start: 28.571428571, end: 30, root: 55, notes: [110, 164.81, 220, 261.63, 329.63, 493.88], label: "Am" },
];

const chordAt = (time) => {
  for (let i = CHORDS.length - 1; i >= 0; i -= 1) {
    if (time >= CHORDS[i].start) return CHORDS[i];
  }
  return CHORDS[0];
};

const stepAt = (bar, step) => bar * BAR + step * (BEAT / 2);

const PULSE_PATTERN = {
  1: [0, 4],
  2: [0, 4],
  3: [0, 2, 4, 6],
  4: [0, 2, 3, 4, 6, 7],
  5: [0, 2, 3, 4, 6, 7],
  6: [0, 2, 3, 4, 6, 7],
  7: [0, 2, 3, 4, 6, 7],
  8: [0, 4],
  9: [0, 2, 3, 4, 6, 7],
  10: [0],
};

const PULSE_ACCENT = [1, 0.62, 0.82, 0.58, 0.94, 0.62, 0.8, 0.58];

const KICK_PATTERN = {
  1: [0],
  2: [0],
  3: [0, 4],
  4: [0, 3, 4],
  5: [0, 3, 4],
  6: [0, 3, 4],
  7: [0, 3, 4, 6],
  8: [0],
  9: [0, 3, 4, 6],
  10: [0],
};

const KICK_LEVEL = {
  1: 0.3,
  2: 0.32,
  3: 0.42,
  4: 0.48,
  5: 0.5,
  6: 0.56,
  7: 0.62,
  8: 0.36,
  9: 0.72,
  10: 0.55,
};

const pulseLevel = (time) =>
  curve(time, [
  { t: 0, v: 0 },
  { t: 2.857, v: 0 },
  { t: 3.3, v: 0.26 },
  { t: 5.714, v: 0.32 },
  { t: 8.571, v: 0.42 },
  { t: 11.428, v: 0.52 },
  { t: 14.286, v: 0.6 },
  { t: 17.143, v: 0.68 },
  { t: 20, v: 0.76 },
  { t: 22.857, v: 0.55 },
  { t: 23.4, v: 0.38 },
  { t: 25.714, v: 0.5 },
  { t: 27.2, v: 0.82 },
  { t: 28.571, v: 0.7 },
  { t: 28.8, v: 0 },
  { t: 30, v: 0 },
]);

const padBrightness = (time) =>
  curve(time, [
  { t: 0, v: 1150 },
  { t: 2.857, v: 1700 },
  { t: 5.714, v: 2100 },
  { t: 8.571, v: 2800 },
  { t: 11.428, v: 2350 },
  { t: 14.286, v: 3100 },
  { t: 17.143, v: 2550 },
  { t: 20, v: 3300 },
  { t: 22.857, v: 1600 },
  { t: 25.714, v: 2450 },
  { t: 27.2, v: 4400 },
  { t: 28.571, v: 2900 },
  { t: 30, v: 1500 },
]);

const padLevel = (time) =>
  curve(time, [
  { t: 0, v: 0.55 },
  { t: 2.857, v: 0.7 },
  { t: 5.714, v: 0.78 },
  { t: 8.571, v: 0.86 },
  { t: 11.428, v: 0.82 },
  { t: 14.286, v: 0.9 },
  { t: 17.143, v: 0.86 },
  { t: 20, v: 0.94 },
  { t: 22.857, v: 0.66 },
  { t: 23.4, v: 0.58 },
  { t: 25.714, v: 0.72 },
  { t: 27.2, v: 1 },
  { t: 28.571, v: 0.86 },
  { t: 30, v: 0.5 },
]);

const addPad = (mix) => {
  const random = makeRandom(0x51a7);
  const pad = createStereoBuffer(DURATION);

  CHORDS.forEach((chord, chordIndex) => {
    const localStart = Math.max(0, chord.start - 0.18);
    const localEnd = Math.min(DURATION, chord.end + 0.18);
    const from = Math.floor(localStart * SR);
    const to = Math.ceil(localEnd * SR);

    chord.notes.forEach((frequency, noteIndex) => {
      const pan = [-0.36, 0.3, -0.16, 0.42, 0.02, -0.08][noteIndex] ?? 0;
      const [gainLeft, gainRight] = panGains(pan);
      const brightness = 0.78 + 0.22 * Math.sin(TAU * 0.043 * chord.start + noteIndex);
      const voiceLevel =
        0.047 *
        Math.min(1.35, Math.max(0.72, 240 / frequency)) *
        brightness *
        (noteIndex === 0 ? 1.15 : 1);

      const detuneLeft = 2 ** (-4.5 / 1200);
      const detuneRight = 2 ** (4.2 / 1200);
      const phaseLeft = random() * TAU;
      const phaseRight = random() * TAU;
      const vibratoPhase = random() * TAU;

      for (let i = from; i < to; i += 1) {
        const time = i / SR;
        const local = time - chord.start;
        const remaining = chord.end - time;
        const attack = smoothstep((local + 0.18) / 0.72);
        const release = smoothstep((remaining + 0.18) / 0.7);
        const envelope = attack * release;
        if (envelope <= 0.0001) continue;

        const vibrato = 1 + 0.0016 * Math.sin(TAU * 0.073 * time + vibratoPhase);
        const leftFrequency = frequency * detuneLeft * vibrato;
        const rightFrequency = frequency * detuneRight * (2 - vibrato);

        const toneLeft =
          Math.sin(TAU * leftFrequency * time + phaseLeft) +
          0.23 * Math.sin(TAU * 2 * leftFrequency * time + 1.1) +
          0.07 * Math.sin(TAU * 3 * leftFrequency * time + 2.2);
        const toneRight =
          Math.sin(TAU * rightFrequency * time + phaseRight + 0.4) +
          0.23 * Math.sin(TAU * 2 * rightFrequency * time + 1.8) +
          0.07 * Math.sin(TAU * 3 * rightFrequency * time + 2.8);

        const breath = 0.88 + 0.12 * Math.sin(TAU * 0.061 * time + chordIndex);
        const level = voiceLevel * envelope * breath;
        pad.left[i] += toneLeft * level * gainLeft;
        pad.right[i] += toneRight * level * gainRight;
      }
    });
  });

  filterBufferDynamic(
    pad,
    () => new Biquad("lowpass", 1500, 0.72),
    (time) => padBrightness(time),
    64,
  );
  filterBuffer(pad, () => new Biquad("highpass", 70, 0.7));
  applyChorus(pad, { depth: 0.26, rate: 0.083, baseDelay: 0.009 });

  for (let i = 0; i < pad.left.length; i += 1) {
    const level = padLevel(i / SR);
    pad.left[i] *= level;
    pad.right[i] *= level;
  }
  mixBuffers(mix, pad);
};

const addSub = (mix) => {
  const sub = createStereoBuffer(DURATION);

  CHORDS.forEach((chord, index) => {
    const from = Math.max(0, Math.floor((chord.start - 0.1) * SR));
    const to = Math.min(sub.left.length, Math.ceil((chord.end + 0.3) * SR));
    const level =
      (index === 0 ? 0.17 : 0.2) *
      (index === CHORDS.length - 1 ? 1.15 : 1) *
      (chord.label === "E7" ? 0.92 : 1);
    let phase = 0;
    let phaseSecond = 0;

    for (let i = from; i < to; i += 1) {
      const time = i / SR;
      const local = time - chord.start;
      const remaining = chord.end - time;
      const envelope = smoothstep((local + 0.1) / 0.34) * smoothstep((remaining + 0.1) / 0.5);
      if (envelope <= 0.0001) continue;

      phase += (TAU * chord.root) / SR;
      phaseSecond += (TAU * chord.root * 2) / SR;
      const fundamental = Math.sin(phase);
      const second = 0.12 * Math.sin(phaseSecond + 0.3);
      const sample = (fundamental + second) * level * envelope;
      sub.left[i] += sample;
      sub.right[i] += sample * 0.985;
    }
  });

  mixBuffers(mix, sub);
};

const addPulse = (mix) => {
  const pulse = createStereoBuffer(DURATION);
  const random = makeRandom(0x7b21);

  for (let bar = 1; bar <= 10; bar += 1) {
    const steps = PULSE_PATTERN[bar] ?? [];
    steps.forEach((step) => {
      const startTime = stepAt(bar, step);
      const chord = chordAt(startTime);
      const accent = PULSE_ACCENT[step] ?? 0.6;
      const level = pulseLevel(startTime) * accent;
      if (level <= 0.001) return;

      const frequency = chord.root * 2;
      const duration = 0.55;
      const start = Math.floor(startTime * SR);
      const end = Math.min(pulse.left.length, Math.ceil((startTime + duration) * SR));
      let phase = 0;
      let clickLow = 0;

      for (let i = start; i < end; i += 1) {
        const dt = (i - start) / SR;
        const envelope = Math.exp(-dt * 7.5) * smoothstep(dt / 0.006);
        if (envelope <= 0.00001) continue;

        const pitch = frequency * (1 + 0.06 * Math.exp(-dt * 25));
        phase += (TAU * pitch) / SR;
        const body =
          Math.sin(phase) +
          0.28 * Math.sin(phase * 2 + 0.7) +
          0.09 * Math.sin(phase * 3 + 1.4);
        const noise = random() * 2 - 1;
        clickLow += (noise - clickLow) * 0.24;
        const click = (noise - clickLow) * Math.exp(-dt * 90) * 0.06;
        const sample = (body * envelope + click) * level * 0.52;
        pulse.left[i] += sample;
        pulse.right[i] += sample * 0.98;
      }
    });
  }

  filterBuffer(pulse, () => new Biquad("lowpass", 620, 0.8));
  filterBuffer(pulse, () => new Biquad("highpass", 48, 0.7));
  mixBuffers(mix, pulse);
};

const addKick = (mix, events) => {
  const kick = createStereoBuffer(DURATION);
  const random = makeRandom(0x3f0d);

  for (let bar = 1; bar <= 10; bar += 1) {
    const steps = KICK_PATTERN[bar] ?? [];
    const baseLevel = KICK_LEVEL[bar] ?? 0.4;
    steps.forEach((step) => {
      const startTime = stepAt(bar, step);
      events.push(startTime);
      const start = Math.floor(startTime * SR);
      const end = Math.min(kick.left.length, Math.ceil((startTime + 0.65) * SR));
      const accent = step === 0 ? 1 : step === 4 ? 0.86 : 0.72;
      const level = baseLevel * accent;
      let phase = 0;
      let clickLow = 0;

      for (let i = start; i < end; i += 1) {
        const dt = (i - start) / SR;
        const envelope = Math.exp(-dt * 6.3) * smoothstep(dt / 0.004);
        const pitch = 46 + 58 * Math.exp(-dt * 18);
        phase += (TAU * pitch) / SR;
        const body =
          Math.sin(phase) * 0.9 +
          Math.sin(phase * 0.5 + 0.2) * 0.22 +
          0.08 * Math.sin(phase * 2.1 + 1.2);
        const noise = random() * 2 - 1;
        clickLow += (noise - clickLow) * 0.3;
        const click = (noise - clickLow) * Math.exp(-dt * 120) * 0.16;
        const sample = (body * envelope + click) * level * 0.5;
        kick.left[i] += sample;
        kick.right[i] += sample * 0.97;
      }
    });
  }

  filterBuffer(kick, () => new Biquad("lowpass", 180, 0.7));
  filterBuffer(kick, () => new Biquad("highpass", 34, 0.7));
  mixBuffers(mix, kick);
};

const addPercussion = (mix) => {
  const hats = createStereoBuffer(DURATION);
  const ticks = createStereoBuffer(DURATION);
  const randomHats = makeRandom(0x88c1);
  const randomTicks = makeRandom(0x2167);

  for (let bar = 3; bar <= 10; bar += 1) {
    if (bar === 8) continue;
    const level = bar >= 6 && bar <= 7 ? 0.052 : bar >= 9 ? 0.046 : 0.034;
    const sixteenth = BEAT / 4;
    const steps = [2, 6, 10, 14];
    if (bar >= 6 && bar <= 7) steps.push(7, 15);

    steps.forEach((step, index) => {
      const startTime = bar * BAR + step * sixteenth;
      if (startTime >= DURATION) return;
      const start = Math.floor(startTime * SR);
      const end = Math.min(hats.left.length, Math.ceil((startTime + 0.11) * SR));
      const pan = index % 2 === 0 ? -0.26 : 0.26;
      const [gainLeft, gainRight] = panGains(pan);
      let low = 0;
      let high = 0;

      for (let i = start; i < end; i += 1) {
        const dt = (i - start) / SR;
        const noise = randomHats() * 2 - 1;
        low += (noise - low) * 0.18;
        high += (noise - high) * 0.55;
        const sample =
          ((noise - low) * 0.72 + high * 0.18) *
          Math.exp(-dt * 95) *
          level *
          (step === 7 || step === 15 ? 0.55 : 1);
        hats.left[i] += sample * gainLeft;
        hats.right[i] += sample * gainRight;
      }
    });
  }

  for (let bar = 4; bar <= 9; bar += 1) {
    if (bar === 8) continue;
    const steps = bar >= 6 ? [3, 11] : [5, 13];
    steps.forEach((step, index) => {
      const startTime = bar * BAR + step * (BEAT / 4);
      const start = Math.floor(startTime * SR);
      const end = Math.min(ticks.left.length, Math.ceil((startTime + 0.24) * SR));
      const pan = index === 0 ? 0.22 : -0.18;
      const [gainLeft, gainRight] = panGains(pan);
      const frequency = 1450 + (bar % 3) * 210 + index * 130;

      for (let i = start; i < end; i += 1) {
        const dt = (i - start) / SR;
        const envelope = Math.exp(-dt * 38) * smoothstep(dt / 0.002);
        const noise = randomTicks() * 2 - 1;
        const sample =
          (Math.sin(TAU * frequency * dt) * 0.6 + noise * 0.25) *
          envelope *
          0.028 *
          (bar >= 6 ? 1.15 : 1);
        ticks.left[i] += sample * gainLeft;
        ticks.right[i] += sample * gainRight;
      }
    });
  }

  filterBuffer(hats, () => new Biquad("highpass", 6200, 0.8));
  filterBuffer(ticks, () => new Biquad("bandpass", 2600, 1.2));
  mixBuffers(mix, hats);
  mixBuffers(mix, ticks, 0.8);
};

const addPluck = (mix) => {
  const pluck = createStereoBuffer(DURATION);
  const pattern = [0, 2, 4, 1, 3, 4, 2, 1];

  for (let bar = 3; bar <= 9; bar += 1) {
    if (bar === 8) continue;
    const level = bar >= 6 ? 0.038 : 0.028;
    const steps = bar >= 9 ? [0, 2, 4, 6] : [1, 3, 5, 7];
    steps.forEach((step, index) => {
      const startTime = stepAt(bar, step);
      const chord = chordAt(startTime);
      const note = chord.notes[pattern[(index + bar) % pattern.length] % chord.notes.length];
      const frequency = note * 2;
      const start = Math.floor(startTime * SR);
      const end = Math.min(pluck.left.length, Math.ceil((startTime + 0.5) * SR));
      const pan = [-0.32, 0.16, 0.36, -0.12][index % 4];
      const [gainLeft, gainRight] = panGains(pan);
      let phase = 0;

      for (let i = start; i < end; i += 1) {
        const dt = (i - start) / SR;
        const envelope = Math.exp(-dt * 11) * smoothstep(dt / 0.003);
        phase += (TAU * frequency) / SR;
        const sample =
          (Math.sin(phase) * 0.65 + Math.sin(phase * 2 + 0.6) * 0.18) *
          envelope *
          level;
        pluck.left[i] += sample * gainLeft;
        pluck.right[i] += sample * gainRight;
      }
    });
  }

  filterBuffer(pluck, () => new Biquad("lowpass", 5200, 0.7));
  const reverb = makeReverb({ room: 0.78, damping: 0.5, preDelay: 0.018 });
  const wet = reverb.process(pluck);
  normalizePeak(wet, -14);
  mixBuffers(pluck, wet, 0.22);
  mixBuffers(mix, pluck);
};

const addAir = (mix) => {
  const air = createStereoBuffer(DURATION);
  const random = makeRandom(0x19c7);
  const highLeft = new Biquad("bandpass", 3200, 0.55);
  const highRight = new Biquad("bandpass", 3600, 0.55);
  const lowLeft = new Biquad("highpass", 1200, 0.6);
  const lowRight = new Biquad("highpass", 1400, 0.6);
  let lowLeftState = 0;
  let lowRightState = 0;

  for (let i = 0; i < air.left.length; i += 1) {
    const time = i / SR;
    const noiseLeft = random() * 2 - 1;
    const noiseRight = random() * 2 - 1;
    lowLeftState += (noiseLeft - lowLeftState) * 0.03;
    lowRightState += (noiseRight - lowRightState) * 0.03;

    const breathe =
      0.45 +
      0.3 * Math.sin(TAU * 0.057 * time + 0.4) +
      0.18 * Math.sin(TAU * 0.021 * time + 1.2);
    const section =
      0.4 +
      0.6 * smoothstep(time / 3) +
      0.25 * smoothstep((time - 17) / 4) -
      0.15 * smoothstep((time - 29) / 1);
    const level = 0.0055 * Math.max(0.15, breathe) * section;
    const toneLeft = highLeft.process(noiseLeft) * 0.8 + lowLeft.process(lowLeftState) * 0.4;
    const toneRight = highRight.process(noiseRight) * 0.8 + lowRight.process(lowRightState) * 0.4;

    air.left[i] = toneLeft * level;
    air.right[i] = toneRight * level;
  }

  mixBuffers(mix, air);
};

const addSectionHits = (mix, events) => {
  const hits = createStereoBuffer(DURATION);
  const sectionTimes = [2.857, 5.714, 8.571, 11.428, 14.286, 17.143, 20, 22.857, 25.714, 27.2, 28.571];

  sectionTimes.forEach((startTime) => {
    const start = Math.floor(startTime * SR);
    const duration = startTime === 28.571 ? 3.4 : 1.5;
    const end = Math.min(hits.left.length, Math.ceil((startTime + duration) * SR));
    const level = startTime === 27.2 ? 0.3 : startTime === 28.571 ? 0.34 : 0.13;
    events.push(startTime);
    let phase = 0;

    for (let i = start; i < end; i += 1) {
      const dt = (i - start) / SR;
      const envelope = Math.exp(-dt * 2.2) * smoothstep(dt / 0.003);
      const frequency = 42 + 28 * Math.exp(-dt * 7);
      phase += (TAU * frequency) / SR;
      const body = Math.sin(phase) * 0.65 + Math.sin(phase * 0.5) * 0.18;
      const sample = body * envelope * level;
      hits.left[i] += sample;
      hits.right[i] += sample * 0.97;
    }
  });

  filterBuffer(hits, () => new Biquad("lowpass", 150, 0.7));
  filterBuffer(hits, () => new Biquad("highpass", 32, 0.7));
  mixBuffers(mix, hits);
};

export const renderMusic = () => {
  const tonal = createStereoBuffer(DURATION);
  const rhythmic = createStereoBuffer(DURATION);
  const kickEvents = [];

  addPad(tonal);
  addSub(tonal);
  addPulse(tonal);
  addPluck(tonal);
  addAir(tonal);

  addKick(rhythmic, kickEvents);
  addPercussion(rhythmic);
  addSectionHits(rhythmic, kickEvents);

  // The pad and air are the main reverb send; the sub and kick stay dry.
  const send = {
    left: Float32Array.from(tonal.left),
    right: Float32Array.from(tonal.right),
    sampleRate: SR,
  };
  filterBuffer(send, () => new Biquad("highpass", 220, 0.7));
  filterBuffer(send, () => new Biquad("lowpass", 7600, 0.7));
  const reverb = makeReverb({ room: 0.87, damping: 0.34, preDelay: 0.024 });
  const wet = reverb.process(send);
  normalizePeak(wet, -11);
  mixBuffers(tonal, wet, 0.24);

  // Duck only the pad/sub bed. The kick and section hits keep their full
  // transient while the harmonic layer breathes underneath them.
  const duckTimes = kickEvents.filter((time) => time > 0.2);
  duckAtEvents(tonal, duckTimes, 0.32, 0.27);

  const mix = createStereoBuffer(DURATION);
  mixBuffers(mix, tonal);
  mixBuffers(mix, rhythmic);

  // Gentle tonal shaping: remove sub-rumble, trim a little boxiness, tame the top.
  filterBuffer(mix, () => new Biquad("highpass", 31, 0.7));
  filterBuffer(mix, () => new Biquad("peak", 78, 0.9, -1.4));
  filterBuffer(mix, () => new Biquad("highshelf", 9800, 0.7, -1.1));

  compress(mix, {
    thresholdDb: -21,
    ratio: 1.55,
    attack: 0.018,
    release: 0.26,
    makeupDb: 1.2,
  });
  softClip(mix, 0.94);

  // The score resolves with a long, clean tail but still ends inside 30.0s.
  fadeEdges(mix, 0.03, 0.9);

  // Keep headroom for the sound-design layer. The final mastering pass for
  // the video happens in the mix, not by clipping this stem.
  normalizePeak(mix, -4.8);

  return mix;
};
