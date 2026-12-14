/**
 * Builds the complete original audio package for the Handwerk promo.
 *
 *   node scripts/make-audio.mjs
 *
 * Outputs:
 *   public/audio/music.wav
 *   public/audio/sfx/*.wav
 *
 * No external samples, libraries or network access are used.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gainToDb, peakOf, rmsOf, writeWav } from "./audio/dsp.mjs";
import { renderMusic } from "./audio/music.mjs";
import { renderSfx } from "./audio/sfx.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const publicAudio = resolve(here, "../public/audio");
const sfxDirectory = resolve(publicAudio, "sfx");

mkdirSync(sfxDirectory, { recursive: true });

const report = [];

const save = (path, buffer, label) => {
  const { output, duration } = writeWav(path, buffer);
  writeFileSync(path, output);
  report.push({
    label,
    duration,
    peakDb: gainToDb(peakOf(buffer)),
    rmsDb: gainToDb(rmsOf(buffer)),
  });
};

console.log("Rendering original Handwerk score...");
const music = renderMusic();
save(resolve(publicAudio, "music.wav"), music, "music.wav");

console.log("Rendering sound-design library...");
const sfx = renderSfx();
for (const [name, buffer] of Object.entries(sfx)) {
  save(resolve(sfxDirectory, `${name}.wav`), buffer, `sfx/${name}.wav`);
}

console.log("");
console.log("Audio build complete");
console.log("-------------------");
for (const item of report) {
  console.log(
    `${item.label.padEnd(28)} ${item.duration.toFixed(2)}s  peak ${item.peakDb
      .toFixed(1)
      .padStart(6)} dBFS  rms ${item.rmsDb.toFixed(1).padStart(6)} dBFS`,
  );
}
console.log(`\nWrote ${report.length} files to ${publicAudio}`);
