import { Easing } from "remotion";

export const COLORS = {
  cream: "#f5f2eb",
  paper: "#fbfaf6",
  paperDeep: "#eae6dc",
  surface: "#f0ece2",
  sage: "#465541",
  sageLight: "#64735b",
  forest: "#252d23",
  forestSoft: "#333c2f",
  forestDeep: "#1c231b",
  terracotta: "#c18b70",
  accent: "#b47b60",
  accentDeep: "#9c6449",
  highlight: "#d7c7ac",
  ink: "#34372f",
  muted: "#6d6f64",
  inkSoft: "#4f5347",
  line: "rgba(37, 45, 35, 0.16)",
  lineSoft: "rgba(37, 45, 35, 0.09)",
  onDark: "#f8f6f0",
  onDarkMuted: "rgba(248, 246, 240, 0.64)",
  onDarkLine: "rgba(248, 246, 240, 0.18)",
  onDarkLineSoft: "rgba(248, 246, 240, 0.09)",
};

export const FONTS = {
  display: '"Lora", "Iowan Old Style", "Palatino Linotype", Georgia, serif',
  body: '"Manrope", "Avenir Next", "Segoe UI", Helvetica, sans-serif',
};

export const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1),
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  in: Easing.bezier(0.7, 0, 0.84, 0),
  soft: Easing.bezier(0.33, 1, 0.68, 1),
  editorial: Easing.bezier(0.22, 1, 0.36, 1),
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
