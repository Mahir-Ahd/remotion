import type { FC } from "react";
import { AbsoluteFill } from "remotion";
import { COLORS } from "../theme";

/**
 * Warm, photographic edge falloff. Kept gentle on the cream scenes.
 */
export const Vignette: FC<{ tone?: "light" | "dark"; strength?: number }> = ({
  tone = "light",
  strength = 1,
}) => {
  const shadow =
    tone === "light" ? "rgba(37, 45, 35, 0.14)" : "rgba(8, 12, 7, 0.46)";
  const inner = tone === "light" ? 0.55 : 0.4;

  return (
    <>
      <AbsoluteFill
        style={{
          zIndex: 80,
          pointerEvents: "none",
          background: `radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) ${inner * 62}%, ${shadow} 100%)`,
          opacity: strength,
        }}
      />
      <AbsoluteFill
        style={{
          zIndex: 81,
          pointerEvents: "none",
          background:
            tone === "light"
              ? "linear-gradient(180deg, rgba(37,45,35,0.05) 0%, rgba(37,45,35,0) 12%, rgba(37,45,35,0) 86%, rgba(37,45,35,0.07) 100%)"
              : "linear-gradient(180deg, rgba(0,0,0,0.26) 0%, rgba(0,0,0,0) 16%, rgba(0,0,0,0) 82%, rgba(0,0,0,0.3) 100%)",
          opacity: tone === "light" ? 1 : 0.9,
        }}
      />
      <AbsoluteFill
        style={{
          zIndex: 79,
          pointerEvents: "none",
          background: `radial-gradient(ellipse at 22% 12%, ${COLORS.highlight}22 0%, transparent 42%)`,
          opacity: tone === "light" ? 0.5 : 0.14,
        }}
      />
    </>
  );
};
