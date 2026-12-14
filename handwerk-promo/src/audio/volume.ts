export const smoothstep = (value: number) => {
  const clamped = Math.min(1, Math.max(0, value));
  return clamped * clamped * (3 - 2 * clamped);
};

/**
 * The score is the foundation of the mix. It fades up under the opening
 * frames and closes into a clean tail before the 30 second mark.
 */
export const musicVolume = (frame: number, endFrame = 900) => {
  const fadeIn = smoothstep(frame / 8);
  const fadeOut = smoothstep((endFrame - frame) / 18);
  return Math.min(1, fadeIn) * Math.min(1, fadeOut);
};
