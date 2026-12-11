/**
 * Generates the Handwerk promo score as a 30s stereo WAV.
 * Ambient pads + sub drone + air, with whooshes and impacts
 * landing on every scene cut.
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

const IMPACTS = [2.8, 11.4, 17.2, 23.4, 27.2];

const SECTIONS = [
  { start: 0, end: 2.8, notes: [110, 164.81, 196, 261.63] },
  { start: 2.8, end: 7.2, notes: [110, 164.81, 196, 261.63] },
  { start: 7.2, end: 11.4, notes: [87.31, 130.81, 164.81, 220] },
  { start: 11.4, end: 14.4, notes: [130.81, 196, 246.94, 329.63] },
  { start: 14.4, end: 17.2, notes: [98, 146.83, 246.94, 293.66] },
  { start: 17.2, end: 20.2, notes: [87.31, 130.81, 164.81, 220] },
  { start: 20.2, end: 23.4, notes: [110, 164.81, 196, 261.63] },
  { start: 23.4, end: 25.4, notes: [146.83, 220, 261.63, 349.23] },
  { start: 25.4, end: 27.2, notes: [82.41, 123.47, 207.65, 293.66] },
  {
    start: 27.2,
    end: 30,
    notes: [110, 164.81, 246.94, 261.63, 329.63],
  },
];

// Deterministic noise so the score can be regenerated exactly.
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

for (const section of SECTIONS) {
  const { start, end, notes } = section;
  const from = Math.max(0, Math.floor((start - 0.5) * SR));
  const to = Math.min(N, Math.ceil((end + 0.5) * SR));
  const attack = 1.1;
  const release = 1.1;

  notes.forEach((frequency, index) => {
    const pan = [-0.38, 0.24, -0.12, 0.4, 0.04][index] ?? 0;
    const [gl, gr] = panGains(pan);
    const gain =
      0.034 *
      Math.min(1.15, Math.max(0.62, 220 / frequency)) *
      (index === 0 ? 1.3 : 1);

    for (let i = from; i < to; i += 1) {
      const t = i / SR;
      const local = t - start;
      const remaining = end - t;

      if (local < -0.5 || remaining < -0.5) continue;

      const env =
        smoothstep((local + 0.5) / attack) *
        smoothstep((remaining + 0.5) / release);

      if (env <= 0) continue;

      const vibratoL = 0.0018 * Math.sin(TWO_PI * 0.09 * t + frequency * 0.7);
      const vibratoR = 0.0018 * Math.sin(TWO_PI * 0.09 * t + frequency * 0.7 + 0.9);
      const level = env * gain;

      const left =
        Math.sin(TWO_PI * frequency * (1 + vibratoL) * t) +
        0.65 * Math.sin(TWO_PI * frequency * 0.9973 * t + 1.7) +
        0.22 * Math.sin(TWO_PI * frequency * 2 * t + 0.4) +
        0.08 * Math.sin(TWO_PI * frequency * 3 * t + 1.1);

      const right =
        Math.sin(TWO_PI * frequency * (1 + vibratoR) * t + 0.35) +
        0.65 * Math.sin(TWO_PI * frequency * 1.0027 * t + 2.2) +
        0.22 * Math.sin(TWO_PI * frequency * 2 * t + 0.9) +
        0.08 * Math.sin(TWO_PI * frequency * 3 * t + 1.8);

      padL[i] += left * level * gl;
      padR[i] += right * level * gr;
    }
  });
}

// Slow, breathing sub drone.
const subL = new Float32Array(N);
const subR = new Float32Array(N);

for (let i = 0; i < N; i += 1) {
  const t = i / SR;
  const breathe = 0.72 + 0.28 * Math.sin(TWO_PI * 0.055 * t - 0.8);
  const drift = 0.0016 * Math.sin(TWO_PI * 0.037 * t);

  let duck = 1;
  for (const impact of IMPACTS) {
    if (t >= impact) {
      duck = Math.min(duck, 1 - 0.52 * Math.exp(-(t - impact) / 0.32));
    }
  }

  const value =
    (0.052 * Math.sin(TWO_PI * 55 * (1 + drift) * t) +
      0.014 * Math.sin(TWO_PI * 82.41 * t + 0.6)) *
    breathe *
    duck;

  subL[i] += value;
  subR[i] += value * 0.96;
}

// Airy texture: band-limited noise that swells around each cut.
const airL = new Float32Array(N);
const airR = new Float32Array(N);
const randomAir = makeRandom(1201);

let airLowL = 0;
let airLowR = 0;
let airSlowL = 0;
let airSlowR = 0;

const fastCoeff = 1 - Math.exp(-TWO_PI * 2400 / SR);
const slowCoeff = 1 - Math.exp(-TWO_PI * 160 / SR);

for (let i = 0; i < N; i += 1) {
  const t = i / SR;
  const noiseL = randomAir() * 2 - 1;
  const noiseR = randomAir() * 2 - 1;

  airLowL += (noiseL - airLowL) * fastCoeff;
  airLowR += (noiseR - airLowR) * fastCoeff;
  airSlowL += (noiseL - airSlowL) * slowCoeff;
  airSlowR += (noiseR - airSlowR) * slowCoeff;

  let swell = 0;
  for (const impact of IMPACTS) {
    const distance = (t - impact) / 0.95;
    swell += Math.exp(-distance * distance);
  }

  const level = 0.0035 + swell * 0.011;
  airL[i] = (airLowL - airSlowL) * level;
  airR[i] = (airLowR - airSlowR) * level;
}

// Band-passed noise sweeps into each cut.
const whooshL = new Float32Array(N);
const whooshR = new Float32Array(N);
const randomWhoosh = makeRandom(7717);

IMPACTS.forEach((impact, index) => {
  const from = Math.max(0, Math.floor((impact - 0.7) * SR));
  const to = Math.min(N, Math.ceil((impact + 0.7) * SR));
  const pan = index % 2 === 0 ? -0.55 : 0.55;
  const [gl, gr] = panGains(pan);

  let lowL = 0;
  let bandL = 0;
  let lowR = 0;
  let bandR = 0;

  for (let i = from; i < to; i += 1) {
    const t = i / SR;
    const u = (t - (impact - 0.7)) / 1.4;
    const shape = Math.sin(Math.PI * Math.min(1, Math.max(0, u)));
    const cutoff = 280 + 5200 * shape * shape;
    const f = 2 * Math.sin((Math.PI * Math.min(cutoff, SR / 4.2)) / SR);
    const q = 0.85;
    const amplitude = Math.pow(shape, 1.7) * 0.085;

    const inputL = randomWhoosh() * 2 - 1;
    const inputR = randomWhoosh() * 2 - 1;

    lowL += f * bandL;
    const highL = inputL - lowL - q * bandL;
    bandL += f * highL;

    lowR += f * bandR;
    const highR = inputR - lowR - q * bandR;
    bandR += f * highR;

    whooshL[i] += (bandL * 0.8 + highL * 0.18) * amplitude * gl;
    whooshR[i] += (bandR * 0.8 + highR * 0.18) * amplitude * gr;
  }
});

// Low impacts on every cut.
const boomL = new Float32Array(N);
const boomR = new Float32Array(N);

for (const impact of IMPACTS) {
  const from = Math.max(0, Math.floor(impact * SR));
  const to = Math.min(N, Math.ceil((impact + 2.4) * SR));

  for (let i = from; i < to; i += 1) {
    const t = i / SR;
    const dt = t - impact;

    const phase =
      TWO_PI *
      (30 * dt + (30 * (1 - Math.exp(-5 * dt))) / 5);

    const env = Math.exp(-dt * 2.2);
    const boom =
      Math.sin(phase) * env * 0.36 +
      Math.sin(TWO_PI * 88 * dt + 0.4) * Math.exp(-dt * 9) * 0.07 +
      (Math.sin(i * 12.9898) * 43758.5453 % 1) * Math.exp(-dt * 55) * 0.02;

    boomL[i] += boom * 0.94;
    boomR[i] += boom;
  }
}

// A small feedback space for the impacts and upper pads.
const wetL = new Float32Array(N);
const wetR = new Float32Array(N);
const delayOne = Math.floor(0.137 * SR);
const delayTwo = Math.floor(0.211 * SR);

for (let i = 0; i < N; i += 1) {
  const sendL = boomL[i] * 0.5 + padL[i] * 0.18;
  const sendR = boomR[i] * 0.5 + padR[i] * 0.18;

  const feedbackL =
    (i >= delayOne ? wetL[i - delayOne] : 0) * 0.3 +
    (i >= delayTwo ? wetR[i - delayTwo] : 0) * 0.16;
  const feedbackR =
    (i >= delayOne ? wetR[i - delayOne] : 0) * 0.3 +
    (i >= delayTwo ? wetL[i - delayTwo] : 0) * 0.16;

  wetL[i] = sendL + feedbackL;
  wetR[i] = sendR + feedbackR;
}

const mixL = new Float32Array(N);
const mixR = new Float32Array(N);
let peak = 0;

for (let i = 0; i < N; i += 1) {
  const t = i / SR;
  const fadeIn = smoothstep(t / 0.4);
  const fadeOut = smoothstep((DURATION - t) / 1.5);

  const left =
    (padL[i] +
      subL[i] +
      airL[i] +
      whooshL[i] +
      boomL[i] +
      wetL[i] * 0.42) *
    fadeIn *
    fadeOut;

  const right =
    (padR[i] +
      subR[i] +
      airR[i] +
      whooshR[i] +
      boomR[i] +
      wetR[i] * 0.42) *
    fadeIn *
    fadeOut;

  mixL[i] = left;
  mixR[i] = right;
  peak = Math.max(peak, Math.abs(left), Math.abs(right));
}

const gain = peak > 0 ? 0.9 / peak : 1;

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
