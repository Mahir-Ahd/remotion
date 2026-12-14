/**
 * Small, dependency-free DSP toolkit used by the Handwerk audio build.
 * Everything is deterministic: the same script run twice produces the
 * same WAV files, which keeps Remotion renders reproducible.
 */

export const SR = 48_000;
export const TAU = Math.PI * 2;

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export const lerp = (a, b, t) => a + (b - a) * t;

export const smoothstep = (value) => {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
};

export const dbToGain = (db) => 10 ** (db / 20);

export const gainToDb = (gain) => 20 * Math.log10(Math.max(gain, 1e-12));

export const makeRandom = (seed) => {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const panGains = (pan) => {
  const angle = ((clamp(pan, -1, 1) + 1) * Math.PI) / 4;
  return [Math.cos(angle), Math.sin(angle)];
};

/** Piecewise smooth automation curve. Points must be sorted by `t`. */
export const curve = (t, points) => {
  if (t <= points[0].t) return points[0].v;
  for (let i = 1; i < points.length; i += 1) {
    const previous = points[i - 1];
    const next = points[i];
    if (t <= next.t) {
      return lerp(previous.v, next.v, smoothstep((t - previous.t) / (next.t - previous.t)));
    }
  }
  return points[points.length - 1].v;
};

export const createStereoBuffer = (seconds) => {
  const length = Math.max(1, Math.ceil(seconds * SR));
  return {
    left: new Float32Array(length),
    right: new Float32Array(length),
    sampleRate: SR,
  };
};

export const bufferDuration = (buffer) => buffer.left.length / buffer.sampleRate;

export const addStereo = (buffer, index, sample, gainLeft = 1, gainRight = 1) => {
  if (index < 0 || index >= buffer.left.length) return;
  buffer.left[index] += sample * gainLeft;
  buffer.right[index] += sample * gainRight;
};

export const addPanned = (buffer, index, sample, pan) => {
  const [left, right] = panGains(pan);
  addStereo(buffer, index, sample, left, right);
};

export const applyGain = (buffer, gain) => {
  for (let i = 0; i < buffer.left.length; i += 1) {
    buffer.left[i] *= gain;
    buffer.right[i] *= gain;
  }
};

export const fadeEdges = (buffer, fadeInSeconds, fadeOutSeconds) => {
  const length = buffer.left.length;
  const fadeIn = Math.max(1, Math.floor(fadeInSeconds * buffer.sampleRate));
  const fadeOut = Math.max(1, Math.floor(fadeOutSeconds * buffer.sampleRate));

  for (let i = 0; i < length; i += 1) {
    const inGain = fadeInSeconds <= 0 ? 1 : smoothstep(i / fadeIn);
    const remaining = length - 1 - i;
    const outGain = fadeOutSeconds <= 0 ? 1 : smoothstep(remaining / fadeOut);
    const gain = inGain * outGain;
    buffer.left[i] *= gain;
    buffer.right[i] *= gain;
  }
};

export const peakOf = (buffer) => {
  let peak = 0;
  for (let i = 0; i < buffer.left.length; i += 1) {
    peak = Math.max(peak, Math.abs(buffer.left[i]), Math.abs(buffer.right[i]));
  }
  return peak;
};

export const rmsOf = (buffer) => {
  let sum = 0;
  for (let i = 0; i < buffer.left.length; i += 1) {
    sum += buffer.left[i] * buffer.left[i] + buffer.right[i] * buffer.right[i];
  }
  return Math.sqrt(sum / (buffer.left.length * 2));
};

/**
 * Normalise to a peak in dBFS. Returns the applied gain so callers can
 * keep a log of how hot each stem is.
 */
export const normalizePeak = (buffer, targetDb) => {
  const peak = peakOf(buffer);
  if (peak <= 0) return 0;
  const gain = dbToGain(targetDb) / peak;
  applyGain(buffer, gain);
  return gain;
};

export const mixBuffers = (target, source, gain = 1) => {
  const length = Math.min(target.left.length, source.left.length);
  for (let i = 0; i < length; i += 1) {
    target.left[i] += source.left[i] * gain;
    target.right[i] += source.right[i] * gain;
  }
};

export const copyBuffer = (source) => ({
  left: Float32Array.from(source.left),
  right: Float32Array.from(source.right),
  sampleRate: source.sampleRate,
});

export const sliceBuffer = (source, startSeconds, endSeconds) => {
  const start = Math.floor(startSeconds * source.sampleRate);
  const end = Math.min(source.left.length, Math.ceil(endSeconds * source.sampleRate));
  const length = Math.max(1, end - start);
  const result = {
    left: new Float32Array(length),
    right: new Float32Array(length),
    sampleRate: source.sampleRate,
  };
  for (let i = 0; i < length; i += 1) {
    result.left[i] = source.left[start + i] ?? 0;
    result.right[i] = source.right[start + i] ?? 0;
  }
  return result;
};

/** Simple RBJ biquad with one state per instance. */
export class Biquad {
  constructor(type = "lowpass", frequency = 1000, q = 0.707, gainDb = 0) {
    this.x1 = 0;
    this.x2 = 0;
    this.y1 = 0;
    this.y2 = 0;
    this.configure(type, frequency, q, gainDb);
  }

  configure(type, frequency, q = 0.707, gainDb = 0) {
    const w0 = (TAU * clamp(frequency, 10, SR * 0.49)) / SR;
    const cos = Math.cos(w0);
    const sin = Math.sin(w0);
    const alpha = sin / (2 * Math.max(0.0001, q));
    const a = 10 ** (gainDb / 40);
    let b0;
    let b1;
    let b2;
    let a0;
    let a1;
    let a2;

    switch (type) {
      case "highpass":
        b0 = (1 + cos) / 2;
        b1 = -(1 + cos);
        b2 = (1 + cos) / 2;
        a0 = 1 + alpha;
        a1 = -2 * cos;
        a2 = 1 - alpha;
        break;
      case "bandpass":
        b0 = alpha;
        b1 = 0;
        b2 = -alpha;
        a0 = 1 + alpha;
        a1 = -2 * cos;
        a2 = 1 - alpha;
        break;
      case "peak":
        b0 = 1 + alpha * a;
        b1 = -2 * cos;
        b2 = 1 - alpha * a;
        a0 = 1 + alpha / a;
        a1 = -2 * cos;
        a2 = 1 - alpha / a;
        break;
      case "lowshelf": {
        const twoSqrtAAlpha = 2 * Math.sqrt(a) * alpha;
        b0 = a * (a + 1 - (a - 1) * cos + twoSqrtAAlpha);
        b1 = 2 * a * (a - 1 - (a + 1) * cos);
        b2 = a * (a + 1 - (a - 1) * cos - twoSqrtAAlpha);
        a0 = a + 1 + (a - 1) * cos + twoSqrtAAlpha;
        a1 = -2 * (a - 1 + (a + 1) * cos);
        a2 = a + 1 + (a - 1) * cos - twoSqrtAAlpha;
        break;
      }
      case "highshelf": {
        const twoSqrtAAlpha = 2 * Math.sqrt(a) * alpha;
        b0 = a * (a + 1 + (a - 1) * cos + twoSqrtAAlpha);
        b1 = -2 * a * (a - 1 + (a + 1) * cos);
        b2 = a * (a + 1 + (a - 1) * cos - twoSqrtAAlpha);
        a0 = a + 1 - (a - 1) * cos + twoSqrtAAlpha;
        a1 = 2 * (a - 1 - (a + 1) * cos);
        a2 = a + 1 - (a - 1) * cos - twoSqrtAAlpha;
        break;
      }
      case "lowpass":
      default:
        b0 = (1 - cos) / 2;
        b1 = 1 - cos;
        b2 = (1 - cos) / 2;
        a0 = 1 + alpha;
        a1 = -2 * cos;
        a2 = 1 - alpha;
        break;
    }

    this.b0 = b0 / a0;
    this.b1 = b1 / a0;
    this.b2 = b2 / a0;
    this.a1 = a1 / a0;
    this.a2 = a2 / a0;
  }

  process(input) {
    const output =
      this.b0 * input +
      this.b1 * this.x1 +
      this.b2 * this.x2 -
      this.a1 * this.y1 -
      this.a2 * this.y2;
    this.x2 = this.x1;
    this.x1 = input;
    this.y2 = this.y1;
    this.y1 = output;
    return output;
  }
}

export const filterBuffer = (buffer, makeFilter) => {
  const left = makeFilter();
  const right = makeFilter();
  for (let i = 0; i < buffer.left.length; i += 1) {
    buffer.left[i] = left.process(buffer.left[i]);
    buffer.right[i] = right.process(buffer.right[i]);
  }
};

/**
 * Time-varying filter in small blocks. Recomputing biquad coefficients at
 * audio rate is wasteful, so we update every 64 samples.
 */
export const filterBufferDynamic = (buffer, makeFilter, cutoffAt, blockSize = 64) => {
  const left = makeFilter(cutoffAt(0));
  const right = makeFilter(cutoffAt(0));

  for (let start = 0; start < buffer.left.length; start += blockSize) {
    const cutoff = cutoffAt(start / buffer.sampleRate);
    left.configure("lowpass", cutoff, 0.72);
    right.configure("lowpass", cutoff, 0.72);
    const end = Math.min(start + blockSize, buffer.left.length);
    for (let i = start; i < end; i += 1) {
      buffer.left[i] = left.process(buffer.left[i]);
      buffer.right[i] = right.process(buffer.right[i]);
    }
  }
};

/** Freeverb-style stereo reverb. Feed dry buffers, get a wet stereo pair. */
class Comb {
  constructor(length, feedback, damping, spread = 0) {
    this.buffer = new Float32Array(Math.max(1, Math.round(length)) + spread);
    this.index = 0;
    this.feedback = feedback;
    this.damping = damping;
    this.store = 0;
  }

  process(input) {
    const output = this.buffer[this.index];
    this.store = output * (1 - this.damping) + this.store * this.damping;
    this.buffer[this.index] = input + this.store * this.feedback;
    this.index += 1;
    if (this.index >= this.buffer.length) this.index = 0;
    return output;
  }
}

class Allpass {
  constructor(length, feedback, spread = 0) {
    this.buffer = new Float32Array(Math.max(1, Math.round(length)) + spread);
    this.index = 0;
    this.feedback = feedback;
  }

  process(input) {
    const stored = this.buffer[this.index];
    const output = -input + stored;
    this.buffer[this.index] = input + stored * this.feedback;
    this.index += 1;
    if (this.index >= this.buffer.length) this.index = 0;
    return output;
  }
}

const COMB_LENGTHS = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617];
const ALLPASS_LENGTHS = [556, 441, 341, 225];

export const makeReverb = ({ room = 0.84, damping = 0.38, preDelay = 0.021 } = {}) => {
  const scale = SR / 44100;
  const preSamples = Math.max(1, Math.round(preDelay * SR));
  const preLeft = new Float32Array(preSamples);
  const preRight = new Float32Array(preSamples);
  let preIndex = 0;

  const combsLeft = COMB_LENGTHS.map(
    (length) => new Comb(length * scale, room, damping, 0),
  );
  const combsRight = COMB_LENGTHS.map(
    (length) => new Comb(length * scale, room, damping, 23),
  );
  const allpassLeft = ALLPASS_LENGTHS.map(
    (length) => new Allpass(length * scale, 0.5, 0),
  );
  const allpassRight = ALLPASS_LENGTHS.map(
    (length) => new Allpass(length * scale, 0.5, 23),
  );

  const processSample = (inputLeft, inputRight) => {
    const delayedLeft = preLeft[preIndex];
    const delayedRight = preRight[preIndex];
    preLeft[preIndex] = inputLeft;
    preRight[preIndex] = inputRight;
    preIndex += 1;
    if (preIndex >= preSamples) preIndex = 0;

    let left = 0;
    let right = 0;
    for (let i = 0; i < combsLeft.length; i += 1) {
      left += combsLeft[i].process(delayedLeft);
      right += combsRight[i].process(delayedRight);
    }
    left *= 0.015;
    right *= 0.015;

    for (let i = 0; i < allpassLeft.length; i += 1) {
      left = allpassLeft[i].process(left);
      right = allpassRight[i].process(right);
    }

    return [left, right];
  };

  return {
    process(input) {
      const wet = {
        left: new Float32Array(input.left.length),
        right: new Float32Array(input.right.length),
        sampleRate: SR,
      };
      for (let i = 0; i < input.left.length; i += 1) {
        const [left, right] = processSample(input.left[i], input.right[i]);
        wet.left[i] = left;
        wet.right[i] = right;
      }
      return wet;
    },
  };
};

export const applyReverb = (buffer, { wet = 0.25, highpass = 180, lowpass = 9000, ...options } = {}) => {
  const send = {
    left: new Float32Array(buffer.left.length),
    right: new Float32Array(buffer.right.length),
    sampleRate: SR,
  };
  for (let i = 0; i < buffer.left.length; i += 1) {
    send.left[i] = buffer.left[i];
    send.right[i] = buffer.right[i];
  }

  filterBuffer(send, () => new Biquad("highpass", highpass, 0.7));
  filterBuffer(send, () => new Biquad("lowpass", lowpass, 0.7));

  const wetBuffer = makeReverb(options).process(send);
  normalizePeak(wetBuffer, -12);
  mixBuffers(buffer, wetBuffer, wet);
};

/** Slow stereo chorus for pads. */
export const applyChorus = (buffer, { depth = 0.3, rate = 0.11, baseDelay = 0.0075 } = {}) => {
  const maxDelay = Math.ceil((baseDelay + 0.01) * SR);
  const delayLeft = new Float32Array(maxDelay);
  const delayRight = new Float32Array(maxDelay);
  let index = 0;

  for (let i = 0; i < buffer.left.length; i += 1) {
    const t = i / SR;
    const modulationLeft = baseDelay + Math.sin(TAU * rate * t) * 0.0025;
    const modulationRight = baseDelay + Math.sin(TAU * rate * t + 1.9) * 0.0025;
    const readLeft = (index - modulationLeft * SR + maxDelay) % maxDelay;
    const readRight = (index - modulationRight * SR + maxDelay) % maxDelay;
    const indexLeft = Math.floor(readLeft);
    const indexRight = Math.floor(readRight);
    const fractionLeft = readLeft - indexLeft;
    const fractionRight = readRight - indexRight;
    const nextLeft = (indexLeft + 1) % maxDelay;
    const nextRight = (indexRight + 1) % maxDelay;

    const delayedLeft =
      delayLeft[indexLeft] * (1 - fractionLeft) + delayLeft[nextLeft] * fractionLeft;
    const delayedRight =
      delayRight[indexRight] * (1 - fractionRight) + delayRight[nextRight] * fractionRight;

    delayLeft[index] = buffer.left[i];
    delayRight[index] = buffer.right[i];

    buffer.left[i] = buffer.left[i] * (1 - depth) + delayedRight * depth;
    buffer.right[i] = buffer.right[i] * (1 - depth) + delayedLeft * depth;

    index += 1;
    if (index >= maxDelay) index = 0;
  }
};

/**
 * Apply a sidechain-style dip after each event. Events are in seconds.
 * The dip is smooth, so it reads as musical breathing rather than pumping.
 */
export const duckAtEvents = (buffer, events, depth = 0.3, releaseSeconds = 0.32) => {
  for (const event of events) {
    const start = Math.max(0, Math.floor((event - 0.012) * SR));
    const end = Math.min(buffer.left.length, Math.ceil((event + releaseSeconds * 3) * SR));
    for (let i = start; i < end; i += 1) {
      const local = (i - start) / SR;
      const shape =
        local < 0.012
          ? smoothstep(local / 0.012)
          : Math.exp(-(local - 0.012) / releaseSeconds);
      const gain = 1 - depth * shape;
      buffer.left[i] *= gain;
      buffer.right[i] *= gain;
    }
  }
};

/** Gentle stereo-linked bus compressor. */
export const compress = (
  buffer,
  { thresholdDb = -20, ratio = 1.6, attack = 0.02, release = 0.25, makeupDb = 1.5 } = {},
) => {
  const threshold = dbToGain(thresholdDb);
  const attackCoefficient = 1 - Math.exp(-1 / (attack * SR));
  const releaseCoefficient = 1 - Math.exp(-1 / (release * SR));
  let envelope = 0;

  for (let i = 0; i < buffer.left.length; i += 1) {
    const level = Math.max(Math.abs(buffer.left[i]), Math.abs(buffer.right[i]));
    const coefficient = level > envelope ? attackCoefficient : releaseCoefficient;
    envelope += (level - envelope) * coefficient;

    let gain = 1;
    if (envelope > threshold) {
      const over = envelope / threshold;
      const compressed = over ** (1 / ratio - 1);
      gain = compressed;
    }
    const makeup = dbToGain(makeupDb);
    buffer.left[i] *= gain * makeup;
    buffer.right[i] *= gain * makeup;
  }
};

export const softClip = (buffer, ceiling = 0.96) => {
  for (let i = 0; i < buffer.left.length; i += 1) {
    buffer.left[i] = Math.tanh(buffer.left[i] / ceiling) * ceiling;
    buffer.right[i] = Math.tanh(buffer.right[i] / ceiling) * ceiling;
  }
};

export const writeWav = (path, buffer) => {
  const { left, right, sampleRate } = buffer;
  const channels = 2;
  const bytesPerSample = 2;
  const dataSize = left.length * channels * bytesPerSample;
  const output = Buffer.alloc(44 + dataSize);

  output.write("RIFF", 0);
  output.writeUInt32LE(36 + dataSize, 4);
  output.write("WAVE", 8);
  output.write("fmt ", 12);
  output.writeUInt32LE(16, 16);
  output.writeUInt16LE(1, 20);
  output.writeUInt16LE(channels, 22);
  output.writeUInt32LE(sampleRate, 24);
  output.writeUInt32LE(sampleRate * channels * bytesPerSample, 28);
  output.writeUInt16LE(channels * bytesPerSample, 32);
  output.writeUInt16LE(16, 34);
  output.write("data", 36);
  output.writeUInt32LE(dataSize, 40);

  let offset = 44;
  for (let i = 0; i < left.length; i += 1) {
    const sampleLeft = clamp(left[i], -1, 1);
    const sampleRight = clamp(right[i], -1, 1);
    output.writeInt16LE(Math.round(sampleLeft * 32767), offset);
    output.writeInt16LE(Math.round(sampleRight * 32767), offset + 2);
    offset += 4;
  }

  return { path, output, duration: left.length / sampleRate };
};
