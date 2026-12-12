import type { FC } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ArchMark } from "./ArchMark";
import { COLORS, EASE, FONTS } from "../theme";

type Props = {
  at: number;
  index?: string;
  color?: string;
  accentColor?: string;
};

/**
 * A branded arch curtain. It rises over the outgoing scene, holds for the cut,
 * then lifts away to reveal the next one. A darker under-layer gives the wipe
 * a printed, two-sheet feel.
 */
export const ArchSweep: FC<Props> = ({
  at,
  index = "01",
  color = COLORS.terracotta,
  accentColor = COLORS.highlight,
}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [at - 16, at], [106, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.editorial,
  });
  const exit = interpolate(frame, [at, at + 17], [0, -106], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.in,
  });
  const y = frame < at ? enter : exit;

  const contentOpacity =
    frame < at
      ? interpolate(frame, [at - 11, at - 4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(frame, [at, at + 5], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const draw = interpolate(frame, [at - 12, at - 2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (frame < at - 20 || frame > at + 20) {
    return null;
  }

  return (
    <AbsoluteFill style={{ zIndex: 60, pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${y}%)`,
        }}
      >
        {/* dark backing sheet, overhanging both edges to leave a printed lip */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: -24,
            bottom: -24,
            backgroundColor: COLORS.forest,
          }}
        />
        {/* terracotta sheet */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: color,
            overflow: "hidden",
          }}
        >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.14) 0%, transparent 55%), linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.08) 100%)",
          }}
        />
        {/* oversized ghost arch */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "54%",
            width: 780,
            height: 900,
            transform: "translate(-50%, -50%)",
            border: `1px solid ${accentColor}2e`,
            borderRadius: "390px 390px 4px 4px",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "54%",
            width: 1060,
            height: 1180,
            transform: "translate(-50%, -50%)",
            border: `1px solid ${accentColor}18`,
            borderRadius: "530px 530px 4px 4px",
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
            opacity: contentOpacity,
            transform: "translateY(-2%)",
          }}
        >
          <ArchMark size={74} color={COLORS.cream} progress={draw} strokeWidth={1.4} />
          <div
            style={{
              marginTop: 26,
              fontFamily: FONTS.display,
              fontSize: 58,
              fontWeight: 500,
              letterSpacing: "-0.045em",
              lineHeight: 1,
              color: COLORS.cream,
            }}
          >
            hemma
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: FONTS.body,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.34em",
              textTransform: "uppercase",
              color: `${COLORS.cream}b3`,
            }}
          >
            Handcraft &amp; home repair
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 64,
            bottom: 54,
            fontFamily: FONTS.body,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.24em",
            color: `${COLORS.cream}99`,
            opacity: contentOpacity,
          }}
        >
          {index} / 06
        </div>
        <div
          style={{
            position: "absolute",
            right: 64,
            bottom: 54,
            fontFamily: FONTS.body,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.24em",
            color: `${COLORS.cream}99`,
            opacity: contentOpacity,
          }}
        >
          PORTLAND, OR
        </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
