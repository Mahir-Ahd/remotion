import { Easing } from "remotion";

export const COLORS = {
  red: "#e32636",
  redDeep: "#a8121f",
  redDark: "#671018",
  black: "#08080a",
  ink: "#111111",
  white: "#ffffff",
  paper: "rgba(255, 255, 255, 0.74)",
  paperStrong: "rgba(255, 255, 255, 0.9)",
  paperSoft: "rgba(255, 255, 255, 0.52)",
  paperFaint: "rgba(255, 255, 255, 0.34)",
  line: "rgba(255, 255, 255, 0.16)",
  lineSoft: "rgba(255, 255, 255, 0.09)",
};

export const FONTS = {
  body: '"Inter Variable", "Helvetica Neue", Helvetica, Arial, sans-serif',
  display:
    '"Inter Tight Variable", "Helvetica Neue", Helvetica, Arial, sans-serif',
};

export const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  in: Easing.bezier(0.7, 0, 0.84, 0),
  soft: Easing.bezier(0.33, 1, 0.68, 1),
};

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const pad2 = (value: number) => String(value).padStart(2, "0");

export const mixHex = (from: string, to: string, amount: number) => {
  const parse = (hex: string) => {
    const clean = hex.replace("#", "");
    const full =
      clean.length === 3
        ? clean
            .split("")
            .map((char) => char + char)
            .join("")
        : clean;
    return [
      parseInt(full.slice(0, 2), 16),
      parseInt(full.slice(2, 4), 16),
      parseInt(full.slice(4, 6), 16),
    ];
  };

  const a = parse(from);
  const b = parse(to);
  const t = clamp(amount, 0, 1);
  const channel = (index: number) =>
    Math.round(a[index] + (b[index] - a[index]) * t)
      .toString(16)
      .padStart(2, "0");

  return `#${channel(0)}${channel(1)}${channel(2)}`;
};
