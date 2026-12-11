import type { FC } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Arrow } from "../components/Arrow";
import { ExtrudedLine } from "../components/ExtrudedLine";
import { Mark } from "../components/Mark";
import { COLORS, EASE, FONTS } from "../theme";

const NAV = ["Services", "About", "Work", "Process", "FAQ"];

export const Hero: FC = () => {
  const frame = useCurrentFrame();

  const header = interpolate(frame, [8, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const kicker = interpolate(frame, [20, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const lineStarts = [26, 33, 40];
  const lineReveals = lineStarts.map((start) =>
    interpolate(frame, [start, start + 28], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE.out,
    }),
  );

  const underline = interpolate(frame, [52, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const rule = interpolate(frame, [46, 64], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const lede = interpolate(frame, [52, 68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const primary = interpolate(frame, [58, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const secondary = interpolate(frame, [64, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const cue = interpolate(frame, [66, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const exit = interpolate(frame, [232, 258], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const rotateX = interpolate(frame, [0, 100, 258], [2.6, 0.3, -0.7], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.soft,
  });

  const rotateY = interpolate(frame, [0, 110, 258], [7, 0.5, -4.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.soft,
  });

  const translateX = interpolate(frame, [0, 120, 258], [24, 0, -26], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.soft,
  });

  const translateY = interpolate(frame, [0, 258], [8, -6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.soft,
  });

  const scale = interpolate(frame, [0, 120, 258], [1.03, 1.055, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.soft,
  });

  const photoScale = interpolate(frame, [0, 258], [1.17, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });

  const photoX = interpolate(frame, [0, 258], [-14, 18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.soft,
  });

  const headline: {
    text: string;
    color: string;
    dark: string;
    light: string;
  }[] = [
    {
      text: "Built right.",
      color: COLORS.white,
      dark: "#242428",
      light: "#77777f",
    },
    {
      text: "Finished",
      color: COLORS.white,
      dark: "#242428",
      light: "#77777f",
    },
    {
      text: "Precisely.",
      color: COLORS.red,
      dark: "#42080e",
      light: "#a31522",
    },
  ];

  return (
    <AbsoluteFill style={{ zIndex: 20, backgroundColor: COLORS.black }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          perspective: 1800,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformStyle: "preserve-3d",
            transformOrigin: "50% 48%",
            transform: `translate3d(${translateX - exit * 80}px, ${translateY - exit * 10}px, 0) scale(${scale + exit * 0.05}) rotateX(${rotateX - exit * 1.2}deg) rotateY(${rotateY - exit * 5}deg)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: -80,
              transform: "translateZ(-90px)",
              transformStyle: "preserve-3d",
              overflow: "hidden",
            }}
          >
            <Img
              src={staticFile("assets/hero.webp")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "56% 42%",
                filter: "brightness(0.84) saturate(0.78) contrast(1.06)",
                transform: `translate3d(${photoX}px, 0, 0) scale(${photoScale})`,
              }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: "translateZ(-60px)",
              background:
                "linear-gradient(90deg, rgba(8,8,10,0.96) 0%, rgba(8,8,10,0.87) 27%, rgba(8,8,10,0.55) 56%, rgba(8,8,10,0.14) 82%, rgba(8,8,10,0.36) 100%)",
            }}
          />

          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: "translateZ(-58px)",
              background:
                "linear-gradient(180deg, rgba(8,8,10,0.56) 0%, rgba(8,8,10,0.04) 27%, rgba(8,8,10,0.2) 66%, rgba(8,8,10,0.93) 100%)",
            }}
          />

          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: "translateZ(-52px)",
              mixBlendMode: "screen",
              background:
                "radial-gradient(620px 500px at 30% 54%, rgba(255,212,174,0.18), rgba(8,8,10,0) 72%)",
            }}
          />

          <div
            style={{
              position: "absolute",
              top: 214,
              left: 96,
              right: 96,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: kicker,
              transform: `translate3d(0, ${(1 - kicker) * 12}px, 50px)`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontFamily: FONTS.body,
                fontSize: 11,
                fontWeight: 580,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: COLORS.paper,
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

            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.46)",
              }}
            >
              London / Greater London
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 96,
              top: 296,
              transformStyle: "preserve-3d",
              transform: "translateZ(92px)",
            }}
          >
            {headline.map((line, index) => {
              const reveal = lineReveals[index];
              const rotate = interpolate(reveal, [0, 1], [58, 0]);
              const lift = interpolate(reveal, [0, 1], [80, 0]);

              return (
                <div
                  key={line.text}
                  style={{
                    transformStyle: "preserve-3d",
                    transformOrigin: "0% 100%",
                    transform: `rotateX(${rotate}deg) translateY(${lift}px)`,
                    opacity: Math.min(1, reveal * 1.8),
                  }}
                >
                  <ExtrudedLine
                    text={line.text}
                    fontSize={166}
                    color={line.color}
                    depthColor={line.dark}
                    depthColorLight={line.light}
                    depth={2.6}
                    layers={13}
                  />
                </div>
              );
            })}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                marginTop: 18,
                opacity: underline,
              }}
            >
              <div
                style={{
                  width: 490 * underline,
                  height: 2,
                  backgroundColor: COLORS.red,
                }}
              />
              <span
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 10,
                  fontWeight: 620,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.46)",
                  whiteSpace: "nowrap",
                }}
              >
                Est. 2014 — Built by hand
              </span>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 544,
              right: 96,
              width: 466,
              transform: "translateZ(60px)",
            }}
          >
            <div
              style={{
                width: 466 * rule,
                height: 1,
                backgroundColor: "rgba(255,255,255,0.36)",
              }}
            />

            <p
              style={{
                margin: "26px 0 0",
                fontFamily: FONTS.body,
                fontSize: 20,
                fontWeight: 420,
                lineHeight: 1.5,
                letterSpacing: "-0.005em",
                color: "rgba(255,255,255,0.76)",
                opacity: lede,
                transform: `translateY(${(1 - lede) * 18}px)`,
              }}
            >
              Repairs, renovation and interiors — handled with care, planned
              properly and finished to a standard you can live with.
            </p>

            <div
              style={{
                display: "flex",
                gap: 12,
                marginTop: 34,
              }}
            >
              <div
                style={{
                  width: 242,
                  height: 56,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0 18px 0 22px",
                  backgroundColor: COLORS.red,
                  opacity: primary,
                  transform: `translateY(${(1 - primary) * 18}px)`,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: 10,
                    fontWeight: 660,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                  }}
                >
                  Start a project
                </span>
                <Arrow size={13} color={COLORS.white} strokeWidth={1.5} />
              </div>

              <div
                style={{
                  width: 198,
                  height: 56,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0 18px 0 22px",
                  border: "1px solid rgba(255,255,255,0.55)",
                  opacity: secondary,
                  transform: `translateY(${(1 - secondary) * 18}px)`,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: 10,
                    fontWeight: 620,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                  }}
                >
                  View our work
                </span>
                <Arrow size={13} color={COLORS.white} strokeWidth={1.5} />
              </div>
            </div>
          </div>

        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 36,
          left: 72,
          right: 72,
          height: 52,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: header,
          transform: `translateY(${(1 - header) * -16}px)`,
          zIndex: 10,
        }}
      >
        <Mark size={18} />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 34,
          }}
        >
          {NAV.map((item, index) => {
            const navIn = interpolate(
              frame,
              [8 + index * 2.4, 22 + index * 2.4],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE.out,
              },
            );

            return (
              <span
                key={item}
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 11,
                  fontWeight: 580,
                  letterSpacing: "0.17em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.8)",
                  opacity: navIn,
                }}
              >
                {item}
              </span>
            );
          })}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              height: 46,
              padding: "0 20px 0 22px",
              backgroundColor: COLORS.red,
              opacity: interpolate(frame, [18, 32], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE.out,
              }),
            }}
          >
            <span
              style={{
                fontFamily: FONTS.body,
                fontSize: 10,
                fontWeight: 650,
                letterSpacing: "0.17em",
                textTransform: "uppercase",
                color: COLORS.white,
                whiteSpace: "nowrap",
              }}
            >
              Start a project
            </span>
            <Arrow size={13} color={COLORS.white} strokeWidth={1.5} />
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 96,
          bottom: 54,
          display: "flex",
          alignItems: "center",
          gap: 18,
          opacity: cue,
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: 1,
            height: 40,
            backgroundColor: COLORS.red,
          }}
        />
        <span
          style={{
            fontFamily: FONTS.body,
            fontSize: 10,
            fontWeight: 620,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.62)",
          }}
        >
          Scroll to explore
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          right: 96,
          bottom: 54,
          display: "flex",
          alignItems: "center",
          gap: 22,
          opacity: cue,
          zIndex: 10,
          fontFamily: FONTS.body,
          fontSize: 10,
          fontWeight: 620,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.55)",
        }}
      >
        <span>Home / The studio</span>
        <span style={{ color: COLORS.red }}>02 / 06</span>
      </div>
    </AbsoluteFill>
  );
};
