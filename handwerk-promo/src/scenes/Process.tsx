import type { FC } from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { ExtrudedLine } from "../components/ExtrudedLine";
import { SectionTag } from "../components/SectionTag";
import { COLORS, EASE, FONTS } from "../theme";

const PILLARS = [
  {
    title: "Careful preparation",
    body: "Surfaces protected and plans agreed before any work starts.",
  },
  {
    title: "Clear communication",
    body: "One point of contact, from the first visit to the handover.",
  },
  {
    title: "A clean handover",
    body: "Checked through, dusted down and ready to live in.",
  },
];

const LINES = [
  {
    text: "Measured",
    color: COLORS.white,
    dark: "#242428",
    light: "#77777f",
  },
  {
    text: "Twice.",
    color: COLORS.red,
    dark: "#42080e",
    light: "#a31522",
  },
  {
    text: "Finished",
    color: COLORS.white,
    dark: "#242428",
    light: "#77777f",
  },
  {
    text: "Once.",
    color: COLORS.red,
    dark: "#42080e",
    light: "#a31522",
  },
];

export const Process: FC = () => {
  const frame = useCurrentFrame();

  const header = interpolate(frame, [10, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const kicker = interpolate(frame, [14, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const panelEntry = interpolate(frame, [18, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const note = interpolate(frame, [50, 68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const footer = interpolate(frame, [54, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const exit = interpolate(frame, [96, 114], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const photoScale = interpolate(frame, [0, 114], [1.14, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.soft,
  });

  const rotateY = interpolate(frame, [0, 96, 114], [2.6, -1.4, 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.soft,
  });

  const rotateX = interpolate(frame, [0, 114], [1.3, 0.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.soft,
  });

  const scale = interpolate(frame, [0, 96, 114], [1.02, 1.055, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.soft,
  });

  return (
    <AbsoluteFill style={{ zIndex: 45, backgroundColor: COLORS.black }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(820px 700px at 84% 34%, rgba(227,38,54,0.18), rgba(8,8,10,0) 70%)",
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
          perspective: 1700,
          opacity: 1 - exit * 0.6,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformStyle: "preserve-3d",
            transformOrigin: "44% 52%",
            transform: `translateY(${-exit * 30}px) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY + exit * 2}deg)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 62,
              left: 96,
              right: 96,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: header,
              transform: `translate3d(0, ${(1 - header) * 12}px, 48px)`,
            }}
          >
            <SectionTag>05 / The standard</SectionTag>
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 10,
                fontWeight: 620,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.46)",
              }}
            >
              Care / Craft / Handover
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 96,
              top: 188,
              opacity: kicker,
              transform: `translate3d(0, ${(1 - kicker) * 12}px, 52px)`,
              fontFamily: FONTS.body,
              fontSize: 10,
              fontWeight: 620,
              letterSpacing: "0.26em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.5)",
            }}
          >
            The Handwerk standard
          </div>

          <div
            style={{
              position: "absolute",
              left: 96,
              top: 228,
              transformStyle: "preserve-3d",
              transform: "translateZ(88px)",
            }}
          >
            {LINES.map((line, index) => {
              const start = 16 + index * 6;
              const reveal = interpolate(frame, [start, start + 28], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE.out,
              });

              return (
                <div
                  key={line.text}
                  style={{
                    transformStyle: "preserve-3d",
                    transformOrigin: "0% 100%",
                    transform: `rotateX(${(1 - reveal) * 56}deg) translateY(${(1 - reveal) * 72}px)`,
                    opacity: Math.min(1, reveal * 1.8),
                  }}
                >
                  <ExtrudedLine
                    text={line.text}
                    fontSize={116}
                    color={line.color}
                    depthColor={line.dark}
                    depthColorLight={line.light}
                    depth={2.2}
                    layers={11}
                  />
                </div>
              );
            })}
          </div>

          <div
            style={{
              position: "absolute",
              left: 96,
              top: 664,
              display: "flex",
              alignItems: "center",
              gap: 20,
              opacity: note,
              transform: "translate3d(0, 0, 56px)",
            }}
          >
            <div
              style={{
                width: 440 * note,
                height: 1,
                backgroundColor: "rgba(255,255,255,0.28)",
              }}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontFamily: FONTS.body,
                fontSize: 9,
                fontWeight: 620,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.44)",
                whiteSpace: "nowrap",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  backgroundColor: COLORS.red,
                }}
              />
              The hands behind the work
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 168,
              right: 96,
              width: 554,
              height: 600,
              transformStyle: "preserve-3d",
              transform: "translateZ(46px)",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: -18,
                top: 0,
                width: 2,
                height: 140 * panelEntry,
                backgroundColor: COLORS.red,
              }}
            />

            <div
              style={{
                position: "absolute",
                inset: 0,
                border: "1px solid rgba(255,255,255,0.2)",
                backgroundColor: "#101014",
                overflow: "hidden",
                clipPath: `inset(0 0 ${(1 - panelEntry) * 100}% 0)`,
              }}
            >
              <Img
                src={staticFile("assets/about.webp")}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "38% 32%",
                  filter: "brightness(0.9) saturate(0.74) contrast(1.05)",
                  transform: `scale(${photoScale})`,
                }}
              />

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(8,8,10,0.12) 0%, rgba(8,8,10,0) 40%, rgba(8,8,10,0.8) 100%)",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 3,
                  backgroundColor: COLORS.red,
                  opacity: panelEntry,
                }}
              />

              <div
                style={{
                  position: "absolute",
                  left: 22,
                  top: 20,
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  fontFamily: FONTS.body,
                  fontSize: 9,
                  fontWeight: 650,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.82)",
                  opacity: panelEntry,
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    backgroundColor: COLORS.red,
                  }}
                />
                On site — London
              </div>

              <div
                style={{
                  position: "absolute",
                  left: 22,
                  right: 22,
                  bottom: 20,
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "space-between",
                  gap: 16,
                  opacity: panelEntry,
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 26,
                    fontWeight: 720,
                    letterSpacing: "-0.015em",
                    textTransform: "uppercase",
                    color: COLORS.white,
                  }}
                >
                  The same hands,
                  <br />
                  start to finish.
                </div>
                <div
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: 9,
                    fontWeight: 620,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.5)",
                    whiteSpace: "nowrap",
                  }}
                >
                  Handwerk — 2026
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 96,
              right: 96,
              top: 806,
              display: "flex",
              justifyContent: "space-between",
              gap: 72,
              transformStyle: "preserve-3d",
              transform: "translateZ(40px)",
            }}
          >
            {PILLARS.map((pillar, index) => {
              const start = 44 + index * 8;
              const reveal = interpolate(frame, [start, start + 26], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE.out,
              });

              return (
                <div
                  key={pillar.title}
                  style={{
                    width: 520,
                    opacity: reveal,
                    transform: `translateY(${(1 - reveal) * 18}px)`,
                  }}
                >
                  <div
                    style={{
                      width: `${reveal * 100}%`,
                      height: 1,
                      backgroundColor: "rgba(255,255,255,0.24)",
                    }}
                  />

                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: 14,
                      marginTop: 16,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.body,
                        fontSize: 10,
                        fontWeight: 650,
                        letterSpacing: "0.16em",
                        color: COLORS.red,
                      }}
                    >
                      0{index + 1}
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.body,
                        fontSize: 11,
                        fontWeight: 640,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: "rgba(255,255,255,0.9)",
                      }}
                    >
                      {pillar.title}
                    </span>
                  </div>

                  <p
                    style={{
                      margin: "8px 0 0 24px",
                      fontFamily: FONTS.body,
                      fontSize: 14,
                      fontWeight: 420,
                      lineHeight: 1.5,
                      color: "rgba(255,255,255,0.52)",
                    }}
                  >
                    {pillar.body}
                  </p>
                </div>
              );
            })}
          </div>

          <div
            style={{
              position: "absolute",
              left: 96,
              right: 96,
              bottom: 34,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: footer,
              transform: "translate3d(0, 0, 34px)",
              fontFamily: FONTS.body,
              fontSize: 9.5,
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.36)",
            }}
          >
            <span>Handwerk / The standard</span>
            <span style={{ color: COLORS.red }}>05 / 06</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
