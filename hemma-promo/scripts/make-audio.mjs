/**
 * Generates the Hemma Handcraft promo score as a 30s stereo WAV.
 * Warm felt piano, soft pads, upright bass and room texture, with gentle
 * swells landing on every arch wipe.
 *
 * Run with: node scripts/make-audio.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SR = 44100;
const DURATION = 30;
const N = Math.floor(SR * DURATION);
const TWO_PI = Math.PI * 2;

// Scene cuts: 3.2s, 11.2s, 17.2s, 23.2s, 27.2s.
const IMPACTS = [3.2, 11.2, 17.2, 23.2, 27.2];

const midiToFreq = (midi) => 440 * 2 ** ((midi - 69) / 12);

// Chords as MIDI notes (warm voicings, mostly open fifths and sevenths).
const CHORDS = {
  G: [43, 55, 59, 62, 66],
  Df: [42, 50, 57, 62, 66],
  Em7: [40, 52, 55, 59, 62],
  Cmaj7: [36, 48, 52, 55, 59],
  Am7: [45, 52, 55, 60, 64],
  D: [38, 50, 57, 62, 66],
  Gadd9: [43, 55, 59, 62, 69],
};

const SECTIONS = [
  { start: 0, end: 3.2, chords: ["Gadd9"] },
  { start: 3.2, end: 11.2, chords: ["G", "Df", "Em7", "Cmaj7"] },
  { start: 11.2, end: 17.2, chords: ["Em7", "Cmaj7", "G", "D"] },
  { start: 17.2, end: 23.2, chords: ["Cmaj7", "D", "Em7", "G"] },
  { start: 23.2, end: 27.2, chords: ["Am7", "Cmaj7", "D"] },
  { start: 27.2, end: 30, chords: ["Gadd9"] },
];

const makeRandom = (seed) => {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const smoothstep = (value) => {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
};

const panGains = (pan) => {
  const angle = ((pan + 1) * Math.PI) / 4;
  return [Math.cos(angle), Math.sin(angle)];
};

const padL = new Float32Array(N);
const padR = new Float32Array(N);
const pianoL = new Float32Array(N);
const pianoR = new Float32Array(N);
const bassL = new Float32Array(N);
const bassR = new Float32Array(N);
const bellL = new Float32Array(N);
const bellR = new Float32Array(N);

// --- pads -------------------------------------------------------------
for (const section of SECTIONS) {
  const segment = (section.end - section.start) / section.chords.length;

  section.chords.forEach((chordName, chordIndex) => {
    const notes = CHORDS[chordName];
    const start = section.start + chordIndex * segment;
    const end = start + segment;
    const from = Math.max(0, Math.floor((start - 0.5) * SR));
    const to = Math.min(N, Math.ceil((end + 0.65) * SR));

    notes.forEach((midi, noteIndex) => {
      const frequency = midiToFreq(midi);
      const pan = [-0.42, 0.3, -0.16, 0.38, 0.06, -0.3][noteIndex] ?? 0;
      const [gl, gr] = panGains(pan);
      const gain =
        0.024 *
        Math.min(1.2, Math.max(0.6, 180 / frequency)) *
        (noteIndex === 0 ? 1.45 : 1);
      const attack = 1.1;
      const release = 1.25;

      for (let i = from; i < to; i += 1) {
        const t = i / SR;
        const local = t - start;
        const remaining = end - t;
        if (local < -0.5 || remaining < -0.65) continue;

        const env =
          smoothstep((local + 0.5) / attack) *
          smoothstep((remaining + 0.65) / release);
        if (env <= 0) continue;

        const vibrato = 0.0016 * Math.sin(TWO_PI * 0.07 * t + frequency * 0.4);
        const level = env * gain;

        const left =
          Math.sin(TWO_PI * frequency * (1 + vibrato) * t) +
          0.52 * Math.sin(TWO_PI * frequency * 1.0028 * t + 1.6) +
          0.18 * Math.sin(TWO_PI * frequency * 2 * t + 0.4) +
          0.06 * Math.sin(TWO_PI * frequency * 3 * t + 1.2);

        const right =
          Math.sin(TWO_PI * frequency * (1 - vibrato) * t + 0.4) +
          0.52 * Math.sin(TWO_PI * frequency * 0.9972 * t + 2.1) +
          0.18 * Math.sin(TWO_PI * frequency * 2 * t + 0.9) +
          0.06 * Math.sin(TWO_PI * frequency * 3 * t + 1.7);

        padL[i] += left * level * gl;
        padR[i] += right * level * gr;
      }
    });
  });
}

// --- felt piano -------------------------------------------------------
const PIANO_PARTIALS = [
  [1, 1],
  [2.002, 0.36],
  [3.006, 0.16],
  [4.018, 0.08],
  [5.04, 0.035],
];

const addPianoNote = (midi, start, velocity, pan = 0) => {
  const frequency = midiToFreq(midi);
  const [gl, gr] = panGains(pan);
  const from = Math.max(0, Math.floor(start * SR));
  const to = Math.min(N, Math.ceil((start + 3.2) * SR));
  const decay = 1.45 + 0.35 * (1 - velocity);
  const hammer = 0.008;

  for (let i = from; i < to; i += 1) {
    const t = i / SR;
    const local = t - start;
    if (local < 0) continue;

    const attack = smoothstep(local / 0.009);
    const body = Math.exp(-local * decay);
    const release = smoothstep((3.2 - local) / 0.5);

    let value = 0;
    for (const [ratio, gain] of PIANO_PARTIALS) {
      const detune = 1 + (ratio > 1 ? 0.0004 : 0);
      value +=
        gain *
        Math.sin(TWO_PI * frequency * ratio * detune * local + ratio * 0.6) *
        Math.exp(-local * (ratio > 2 ? 2.6 : 0.55));
    }

    // soft hammer noise
    const noise = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    value += noise * Math.exp(-local / hammer) * 0.045;

    const level = value * attack * body * release * velocity * 0.055;
    pianoL[i] += level * gl;
    pianoR[i] += level * gr;
  }
};

// Sparse arpeggios: one soft note per beat-ish, skipping some.
const randomPiano = makeRandom(9137);
let pianoClock = 0.55;
let pianoStep = 0;
while (pianoClock < 29.1) {
  const inSection = SECTIONS.find(
    (section) => pianoClock >= section.start && pianoClock < section.end,
  );
  if (inSection) {
    const segment = (inSection.end - inSection.start) / inSection.chords.length;
    const chordIndex = Math.min(
      inSection.chords.length - 1,
      Math.floor((pianoClock - inSection.start) / segment),
    );
    const chord = CHORDS[inSection.chords[chordIndex]];
    // melody tones: upper chord tones, occasionally the ninth
    const options = [chord[2] + 12, chord[3] + 12, chord[4] + 12, chord[1] + 24];
    const midi = options[(pianoStep + chordIndex) % options.length];
    const velocity = 0.5 + randomPiano() * 0.35;
    const pan = -0.35 + randomPiano() * 0.7;
    if (randomPiano() > 0.24) {
      addPianoNote(midi, pianoClock + randomPiano() * 0.05, velocity, pan);
    }
  }
  pianoStep += 1;
  pianoClock += 0.72 + randomPiano() * 0.5;
}

// A small closing motif.
const outroNotes = [
  [67, 27.55, 0.62, -0.2],
  [74, 27.85, 0.5, 0.25],
  [71, 28.35, 0.55, 0.1],
  [67, 28.95, 0.42, -0.1],
];
for (const [midi, start, velocity, pan] of outroNotes) {
  addPianoNote(midi, start, velocity, pan);
}

// --- upright bass -----------------------------------------------------
for (const section of SECTIONS) {
  const segment = (section.end - section.start) / section.chords.length;
  section.chords.forEach((chordName, chordIndex) => {
    const root = CHORDS[chordName][0];
    const frequency = midiToFreq(root);
    const start = section.start + chordIndex * segment + 0.02;
    const length = segment + 0.3;
    const from = Math.max(0, Math.floor(start * SR));
    const to = Math.min(N, Math.ceil((start + length) * SR));

    for (let i = from; i < to; i += 1) {
      const t = i / SR;
      const local = t - start;
      const env =
        smoothstep(local / 0.28) * smoothstep((length - local) / 0.5);
      if (env <= 0) continue;

      const value =
        (Math.sin(TWO_PI * frequency * local) * 0.85 +
          Math.sin(TWO_PI * frequency * 2 * local + 0.7) * 0.12) *
        Math.exp(-local * 0.28) *
        env *
        0.05;

      bassL[i] += value;
      bassR[i] += value * 0.97;
    }
  });
}

// --- bell accents on the cuts ----------------------------------------
const bellNotes = [79, 83, 86, 83, 79]; // G5, B5, D6, B5, G5
IMPACTS.forEach((impact, index) => {
  const frequency = midiToFreq(bellNotes[index]);
  const start = impact + 0.03;
  const from = Math.floor(start * SR);
  const to = Math.min(N, Math.ceil((start + 2.6) * SR));
  const pan = index % 2 === 0 ? -0.45 : 0.45;
  const [gl, gr] = panGains(pan);

  for (let i = from; i < to; i += 1) {
    const local = i / SR - start;
    const env = smoothstep(local / 0.006) * Math.exp(-local * 1.5);
    const value =
      (Math.sin(TWO_PI * frequency * local) +
        0.4 * Math.sin(TWO_PI * frequency * 2.01 * local + 0.5) +
        0.16 * Math.sin(TWO_PI * frequency * 3.02 * local + 1.1)) *
      env *
      0.028;
    bellL[i] += value * gl;
    bellR[i] += value * gr;
  }
});

// --- room texture: air, vinyl crackle and swells ---------------------
const airL = new Float32Array(N);
const airR = new Float32Array(N);
const swellL = new Float32Array(N);
const swellR = new Float32Array(N);
const thumpL = new Float32Array(N);
const thumpR = new Float32Array(N);
const randomAir = makeRandom(4471);

let lowL = 0;
let lowR = 0;
let slowL = 0;
let slowR = 0;
const fastCoeff = 1 - Math.exp((-TWO_PI * 2800) / SR);
const slowCoeff = 1 - Math.exp((-TWO_PI * 190) / SR);

for (let i = 0; i < N; i += 1) {
  const t = i / SR;
  const noiseL = randomAir() * 2 - 1;
  const noiseR = randomAir() * 2 - 1;

  lowL += (noiseL - lowL) * fastCoeff;
  lowR += (noiseR - lowR) * fastCoeff;
  slowL += (noiseL - slowL) * slowCoeff;
  slowR += (noiseR - slowR) * slowCoeff;

  let swell = 0;
  for (const impact of IMPACTS) {
    const distance = (t - impact) / 1.15;
    swell += Math.exp(-distance * distance);
  }

  airL[i] = (lowL - slowL) * (0.0022 + swell * 0.004);
  airR[i] = (lowR - slowR) * (0.0022 + swell * 0.004);
}

// soft noise risers into each wipe
const randomSwell = makeRandom(2293);
IMPACTS.forEach((impact, index) => {
  const from = Math.max(0, Math.floor((impact - 1.15) * SR));
  const to = Math.min(N, Math.ceil(impact * SR));
  const pan = index % 2 === 0 ? -0.35 : 0.35;
  const [gl, gr] = panGains(pan);

  let lpL = 0;
  let lpR = 0;

  for (let i = from; i < to; i += 1) {
    const t = i / SR;
    const u = (t - (impact - 1.15)) / 1.15;
    const shape = u * u * u;
    const coeff = 1 - Math.exp((-TWO_PI * (400 + 2600 * shape)) / SR);
    const noiseL = randomSwell() * 2 - 1;
    const noiseR = randomSwell() * 2 - 1;
    lpL += (noiseL - lpL) * coeff;
    lpR += (noiseR - lpR) * coeff;

    const level = shape * 0.014;
    swellL[i] += lpL * level * gl;
    swellR[i] += lpR * level * gr;
  }
});

// felt thumps at the wipes
for (const impact of IMPACTS) {
  const from = Math.floor(impact * SR);
  const to = Math.min(N, Math.ceil((impact + 1.1) * SR));
  for (let i = from; i < to; i += 1) {
    const dt = i / SR - impact;
    const env = Math.exp(-dt * 4.4);
    const value =
      (Math.sin(TWO_PI * 47 * dt) * 0.75 +
        Math.sin(TWO_PI * 94 * dt + 0.4) * 0.18) *
      env *
      0.05;
    thumpL[i] += value * 0.94;
    thumpR[i] += value;
  }
}

// sparse vinyl crackle
const randomCrackle = makeRandom(881);
let crackleTime = 0.2;
while (crackleTime < DURATION - 0.5) {
  const at = Math.floor(crackleTime * SR);
  const amplitude = 0.002 + randomCrackle() * 0.006;
  const pan = randomCrackle() * 2 - 1;
  const [gl, gr] = panGains(pan);
  for (let i = 0; i < 4; i += 1) {
    if (at + i >= N) break;
    const value = (randomCrackle() * 2 - 1) * amplitude * Math.exp(-i / 1.4);
    padL[at + i] += value * gl;
    padR[at + i] += value * gr;
  }
  crackleTime += 0.06 + randomCrackle() * 0.34;
}

// --- simple stereo room ----------------------------------------------
const wetL = new Float32Array(N);
const wetR = new Float32Array(N);
const delayOne = Math.floor(0.157 * SR);
const delayTwo = Math.floor(0.243 * SR);
const delayThree = Math.floor(0.379 * SR);

for (let i = 0; i < N; i += 1) {
  const sendL = padL[i] * 0.16 + pianoL[i] * 0.42 + bellL[i] * 0.4;
  const sendR = padR[i] * 0.16 + pianoR[i] * 0.42 + bellR[i] * 0.4;

  const feedbackL =
    (i >= delayOne ? wetL[i - delayOne] : 0) * 0.3 +
    (i >= delayTwo ? wetR[i - delayTwo] : 0) * 0.2 +
    (i >= delayThree ? wetL[i - delayThree] : 0) * 0.12;
  const feedbackR =
    (i >= delayOne ? wetR[i - delayOne] : 0) * 0.3 +
    (i >= delayTwo ? wetL[i - delayTwo] : 0) * 0.2 +
    (i >= delayThree ? wetR[i - delayThree] : 0) * 0.12;

  wetL[i] = sendL + feedbackL;
  wetR[i] = sendR + feedbackR;
}

// --- mix --------------------------------------------------------------
const mixL = new Float32Array(N);
const mixR = new Float32Array(N);
let peak = 0;

for (let i = 0; i < N; i += 1) {
  const t = i / SR;
  const fadeIn = smoothstep(t / 0.5);
  const fadeOut = smoothstep((DURATION - t) / 2.2);

  const left =
    (padL[i] +
      pianoL[i] +
      bassL[i] +
      bellL[i] +
      airL[i] +
      swellL[i] +
      thumpL[i] +
      wetL[i] * 0.36) *
    fadeIn *
    fadeOut;

  const right =
    (padR[i] +
      pianoR[i] +
      bassR[i] +
      bellR[i] +
      airR[i] +
      swellR[i] +
      thumpR[i] +
      wetR[i] * 0.36) *
    fadeIn *
    fadeOut;

  mixL[i] = left;
  mixR[i] = right;
  peak = Math.max(peak, Math.abs(left), Math.abs(right));
}

const gain = peak > 0 ? 0.74 / peak : 1;

// Write 16-bit PCM WAV.
const bytesPerSample = 2;
const dataSize = N * 2 * bytesPerSample;
const buffer = Buffer.alloc(44 + dataSize);

buffer.write("RIFF", 0);
buffer.writeUInt32LE(36 + dataSize, 4);
buffer.write("WAVE", 8);
buffer.write("fmt ", 12);
buffer.writeUInt32LE(16, 16);
buffer.writeUInt16LE(1, 20);
buffer.writeUInt16LE(2, 22);
buffer.writeUInt32LE(SR, 24);
buffer.writeUInt32LE(SR * 2 * bytesPerSample, 28);
buffer.writeUInt16LE(2 * bytesPerSample, 32);
buffer.writeUInt16LE(16, 34);
buffer.write("data", 36);
buffer.writeUInt32LE(dataSize, 40);

let offset = 44;
for (let i = 0; i < N; i += 1) {
  const left = Math.max(-1, Math.min(1, mixL[i] * gain));
  const right = Math.max(-1, Math.min(1, mixR[i] * gain));
  buffer.writeInt16LE(Math.round(left * 32767), offset);
  buffer.writeInt16LE(Math.round(right * 32767), offset + 2);
  offset += 4;
}

const here = dirname(fileURLToPath(import.meta.url));
const output = resolve(here, "../public/audio/score.wav");
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, buffer);

console.log(`Wrote ${output}`);
console.log(`Duration: ${DURATION}s, peak before gain: ${peak.toFixed(3)}`);
