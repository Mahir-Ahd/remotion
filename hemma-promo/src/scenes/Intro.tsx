import type { FC } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ArchMark } from "../components/ArchMark";
import { COLORS, EASE, FONTS } from "../theme";

export const Intro: FC = () => {
  const frame = useCurrentFrame();

  const arch = interpolate(frame, [6, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.soft,
  });
  const word = interpolate(frame, [32, 58], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const descriptor = interpolate(frame, [42, 64], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const rules = interpolate(frame, [54, 76], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.editorial,
  });
  const meta = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const drift = interpolate(frame, [0, 96], [0, -10]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.cream, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 38%, rgba(251,250,246,0.9) 0%, rgba(245,242,235,0) 58%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(160deg, rgba(215,199,172,0.18) 0%, rgba(245,242,235,0) 42%, rgba(70,85,65,0.07) 100%)",
        }}
      />

      {/* top + bottom microtype */}
      <div
        style={{
          position: "absolute",
          top: 54,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: FONTS.body,
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.26em",
          color: COLORS.muted,
          opacity: meta,
        }}
      >
        <span>HOME REPAIRS &amp; SMALL RENOVATIONS</span>
        <span>PORTLAND, OREGON</span>
      </div>

      {/* ghost arch */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "48%",
          width: 660,
          height: 800,
          transform: `translate(-50%, -50%) scale(${1.03 + frame * 0.0004})`,
          border: `1px solid ${COLORS.forest}0f`,
          borderRadius: "330px 330px 4px 4px",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "48%",
          width: 900,
          height: 1040,
          transform: `translate(-50%, -50%) scale(${1.01 + frame * 0.0003})`,
          border: `1px solid ${COLORS.forest}08`,
          borderRadius: "450px 450px 4px 4px",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transform: `translateY(${drift - 6}px)`,
        }}
      >
        <ArchMark size={92} color={COLORS.forest} progress={arch} strokeWidth={1.3} />

        <div
          style={{
            marginTop: 30,
            fontFamily: FONTS.display,
            fontSize: 132,
            fontWeight: 500,
            letterSpacing: "-0.055em",
            lineHeight: 0.9,
            color: COLORS.forest,
            opacity: word,
            transform: `translateY(${(1 - word) * 26}px)`,
          }}
        >
          hemma
        </div>

        <div
          style={{
            marginTop: 22,
            display: "flex",
            alignItems: "center",
            gap: 14,
            opacity: descriptor,
            transform: `translateY(${(1 - descriptor) * 10}px)`,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.body,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              color: COLORS.accent,
            }}
          >
            Handcraft &amp; home repair
          </span>
        </div>

        <div
          style={{
            marginTop: 34,
            display: "flex",
            alignItems: "center",
            gap: 20,
            opacity: rules,
          }}
        >
          <span
            style={{
              display: "block",
              height: 1,
              width: 110 * rules,
              backgroundColor: COLORS.line,
            }}
          />
          <span
            style={{
              fontFamily: FONTS.body,
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: COLORS.muted,
              whiteSpace: "nowrap",
            }}
          >
            Considered home repairs, done carefully
          </span>
          <span
            style={{
              display: "block",
              height: 1,
              width: 110 * rules,
              backgroundColor: COLORS.line,
            }}
          />
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 54,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: FONTS.body,
          fontSize: 9.5,
          fontWeight: 700,
          letterSpacing: "0.26em",
          color: COLORS.muted,
          opacity: meta,
        }}
      >
        <span>SMALL JOBS DONE WITH CARE</span>
        <span>EST. PORTLAND · MMXXVI</span>
      </div>
    </AbsoluteFill>
  );
};
