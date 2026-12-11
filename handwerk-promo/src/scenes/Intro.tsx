import type { FC } from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Mark } from "../components/Mark";
import { COLORS, EASE, FONTS } from "../theme";

const WORD = "HANDWERK";

export const Intro: FC = () => {
  const frame = useCurrentFrame();

  const header = interpolate(frame, [4, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const kicker = interpolate(frame, [14, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const subline = interpolate(frame, [30, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const rule = interpolate(frame, [38, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const footer = interpolate(frame, [44, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const ghost = interpolate(frame, [0, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const exit = interpolate(frame, [56, 76], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const cameraRotate = interpolate(frame, [0, 68], [7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const cameraLift = interpolate(frame, [0, 68], [2.4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const cameraScale = interpolate(frame, [0, 68], [1.045, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const cameraX = interpolate(frame, [0, 68], [22, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  return (
    <AbsoluteFill style={{ zIndex: 10, backgroundColor: COLORS.black }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(700px 620px at 26% 62%, rgba(227,38,54,0.17), rgba(8,8,10,0) 70%)",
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
            backgroundColor: "rgba(255,255,255,0.035)",
          }}
        />
      ))}

      <div
        style={{
          position: "absolute",
          inset: 0,
          perspective: 1600,
          opacity: 1,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformStyle: "preserve-3d",
            transform: `translate3d(${cameraX - exit * 20}px, ${-exit * 26}px, 0) scale(${cameraScale + exit * 0.06}) rotateX(${cameraLift}deg) rotateY(${cameraRotate}deg)`,
            transformOrigin: "50% 48%",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 128,
              right: 132,
              fontFamily: FONTS.display,
              fontSize: 560,
              fontWeight: 800,
              letterSpacing: "-0.08em",
              lineHeight: 0.8,
              color: "transparent",
              WebkitTextStroke: "1px rgba(255,255,255,0.075)",
              transform: `translateY(${24 - ghost * 28}px)`,
              opacity: ghost,
              userSelect: "none",
            }}
          >
            01
          </div>

          <div
            style={{
              position: "absolute",
              top: 56,
              left: 72,
              right: 72,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: header,
              transform: `translateY(${(1 - header) * -12}px)`,
            }}
          >
            <Mark size={17} />
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: COLORS.paperSoft,
              }}
            >
              Showreel — 2026
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 96,
              top: 348,
              opacity: kicker,
              transform: `translateY(${(1 - kicker) * 14}px)`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontFamily: FONTS.body,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.26em",
                textTransform: "uppercase",
                color: COLORS.paperSoft,
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  backgroundColor: COLORS.red,
                }}
              />
              A hands-on studio for home improvement
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 96,
              top: 398,
              display: "flex",
              alignItems: "flex-end",
              gap: 28,
            }}
          >
            <span
              style={{
                width: 22,
                height: 22,
                marginBottom: 26,
                backgroundColor: COLORS.red,
                transform: `scale(${interpolate(frame, [5, 17], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: EASE.out,
                })})`,
              }}
            />
            <div
              style={{
                display: "flex",
                fontFamily: FONTS.display,
                fontSize: 168,
                fontWeight: 800,
                letterSpacing: "-0.045em",
                lineHeight: 0.9,
                textTransform: "uppercase",
                color: COLORS.white,
              }}
            >
              {WORD.split("").map((letter, index) => {
                const start = 8 + index * 2.1;
                const reveal = interpolate(
                  frame,
                  [start, start + 26],
                  [0, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: EASE.out,
                  },
                );

                return (
                  <span
                    key={`${letter}-${index}`}
                    style={{
                      display: "inline-block",
                      overflow: "hidden",
                      height: 154,
                    }}
                  >
                    <span
                      style={{
                        display: "inline-block",
                        transform: `translateY(${(1 - reveal) * 112}%)`,
                        opacity: reveal,
                      }}
                    >
                      {letter}
                    </span>
                  </span>
                );
              })}
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 96,
              top: 604,
              display: "flex",
              alignItems: "center",
              gap: 22,
              opacity: subline,
              transform: `translateY(${(1 - subline) * 14}px)`,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.body,
                fontSize: 13,
                fontWeight: 520,
                letterSpacing: "0.34em",
                textTransform: "uppercase",
                color: COLORS.paperSoft,
              }}
            >
              Repairs / Renovation / Interiors
            </span>
          </div>

          <div
            style={{
              position: "absolute",
              left: 96,
              top: 662,
              display: "flex",
              alignItems: "center",
              gap: 24,
              opacity: rule,
            }}
          >
            <div
              style={{
                width: 560 * rule,
                height: 2,
                backgroundColor: COLORS.red,
              }}
            />
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 10,
                fontWeight: 620,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.4)",
                whiteSpace: "nowrap",
              }}
            >
              London / Greater London
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 96,
              right: 96,
              bottom: 64,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              opacity: footer,
              transform: `translateY(${(1 - footer) * 12}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: COLORS.paperFaint,
              }}
            >
              Built right. Finished precisely.
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 28,
                fontFamily: FONTS.body,
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: COLORS.paperFaint,
              }}
            >
              <span>Handwerk — Showreel</span>
              <span style={{ color: COLORS.red }}>01 / 06</span>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 96,
              right: 96,
              bottom: 34,
              height: 1,
              backgroundColor: "rgba(255,255,255,0.1)",
              opacity: footer,
            }}
          >
            <div
              style={{
                width: `${interpolate(frame, [0, 78], [0, 87], {
                  extrapolateRight: "clamp",
                })}%`,
                height: "100%",
                backgroundColor: COLORS.red,
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
