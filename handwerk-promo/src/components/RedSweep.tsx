import type { FC } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Mark } from "./Mark";
import { COLORS, FONTS } from "../theme";

type Props = {
  at: number;
  direction?: "up" | "down";
};

const HALF = 13;

/**
 * Swiss-red slab that carries the cut between scenes.
 * It is fully opaque on the cut frame, so every scene change
 * happens underneath it and never flashes.
 */
export const RedSweep: FC<Props> = ({ at, direction = "up" }) => {
  const frame = useCurrentFrame();

  if (frame < at - HALF || frame > at + HALF) {
    return null;
  }

  const progress = (frame - (at - HALF)) / (HALF * 2);
  const sign = direction === "up" ? 1 : -1;

  const enter = interpolate(progress, [0, 0.5], [105 * sign, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const leave = interpolate(progress, [0.5, 1], [0, -105 * sign], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const y = progress < 0.5 ? enter : leave;

  return (
    <AbsoluteFill
      style={{
        zIndex: 60,
        transform: `translateY(${y}%)`,
        backgroundColor: COLORS.red,
        borderTop: `2px solid ${COLORS.white}`,
        borderBottom: `2px solid ${COLORS.white}`,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(255,255,255,0.03) 48%, rgba(0,0,0,0.18) 100%)",
        }}
      />

      {[25, 50, 75].map((left) => (
        <div
          key={left}
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${left}%`,
            width: 1,
            backgroundColor: "rgba(255,255,255,0.14)",
          }}
        />
      ))}

      <div
        style={{
          position: "absolute",
          top: 64,
          left: 72,
          right: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Mark size={19} accent={COLORS.white} />
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.7)",
          }}
        >
          London / Greater London
        </div>
      </div>

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 43,
            lineHeight: 1.12,
            fontWeight: 800,
            letterSpacing: "-0.025em",
            textAlign: "center",
            textTransform: "uppercase",
            color: COLORS.white,
          }}
        >
          Built right.
          <br />
          Finished precisely.
        </div>
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          bottom: 64,
          left: 72,
          right: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: FONTS.body,
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.7)",
        }}
      >
        <span>Repairs / Renovation / Interiors</span>
        <span>Handwerk Studio — 2026</span>
      </div>
    </AbsoluteFill>
  );
};
