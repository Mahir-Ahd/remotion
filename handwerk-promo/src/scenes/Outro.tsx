import type { FC } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Arrow } from "../components/Arrow";
import { ExtrudedLine } from "../components/ExtrudedLine";
import { Mark } from "../components/Mark";
import { SectionTag } from "../components/SectionTag";
import { COLORS, EASE, FONTS } from "../theme";

const CONTACT = [
  { label: "Email", value: "hello@handwerk.studio" },
  { label: "Phone", value: "+44 20 7946 0958" },
  { label: "Studio", value: "London / Greater London" },
];

export const Outro: FC = () => {
  const frame = useCurrentFrame();

  const header = interpolate(frame, [8, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const kicker = interpolate(frame, [12, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const lineOne = interpolate(frame, [10, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const lineTwo = interpolate(frame, [16, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const subline = interpolate(frame, [24, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const cta = interpolate(frame, [30, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const footer = interpolate(frame, [46, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const scale = interpolate(frame, [0, 84], [1.045, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const rotateY = interpolate(frame, [0, 84], [3.2, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  return (
    <AbsoluteFill style={{ zIndex: 50, backgroundColor: COLORS.black }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(820px 700px at 14% 100%, rgba(227,38,54,0.2), rgba(8,8,10,0) 70%)",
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
            backgroundColor: "rgba(255,255,255,0.03)",
          }}
        />
      ))}

      <div
        style={{
          position: "absolute",
          right: 60,
          top: 300,
          fontFamily: FONTS.display,
          fontSize: 460,
          fontWeight: 800,
          lineHeight: 0.8,
          letterSpacing: "-0.08em",
          color: "transparent",
          WebkitTextStroke: "1px rgba(255,255,255,0.055)",
          transform: `translateY(${interpolate(frame, [0, 84], [24, -10], {
            extrapolateRight: "clamp",
            easing: EASE.out,
          })}px)`,
          userSelect: "none",
        }}
      >
        06
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          perspective: 1700,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformStyle: "preserve-3d",
            transformOrigin: "46% 50%",
            transform: `scale(${scale}) rotateY(${rotateY}deg)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 52,
              left: 96,
              right: 96,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: header,
              transform: `translate3d(0, ${(1 - header) * -10}px, 42px)`,
            }}
          >
            <Mark size={18} />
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
              London / Greater London
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 96,
              top: 206,
              opacity: kicker,
              transform: `translate3d(0, ${(1 - kicker) * 12}px, 46px)`,
            }}
          >
            <SectionTag>06 / Start a project</SectionTag>
          </div>

          <div
            style={{
              position: "absolute",
              left: 96,
              top: 254,
              transformStyle: "preserve-3d",
              transform: "translateZ(72px)",
            }}
          >
            {[
              {
                text: "Let's build",
                color: COLORS.white,
                dark: "#242428",
                light: "#77777f",
                reveal: lineOne,
              },
              {
                text: "Something.",
                color: COLORS.red,
                dark: "#42080e",
                light: "#a31522",
                reveal: lineTwo,
              },
            ].map((line) => (
              <div
                key={line.text}
                style={{
                  transformStyle: "preserve-3d",
                  transformOrigin: "0% 100%",
                  transform: `rotateX(${(1 - line.reveal) * 56}deg) translateY(${(1 - line.reveal) * 72}px)`,
                  opacity: Math.min(1, line.reveal * 1.8),
                }}
              >
                <ExtrudedLine
                  text={line.text}
                  fontSize={142}
                  color={line.color}
                  depthColor={line.dark}
                  depthColorLight={line.light}
                  depth={2.4}
                  layers={12}
                />
              </div>
            ))}
          </div>

          <div
            style={{
              position: "absolute",
              left: 96,
              top: 554,
              opacity: subline,
              transform: `translate3d(0, ${(1 - subline) * 16}px, 52px)`,
            }}
          >
            <p
              style={{
                margin: 0,
                width: 760,
                fontFamily: FONTS.body,
                fontSize: 20,
                fontWeight: 420,
                lineHeight: 1.5,
                color: "rgba(255,255,255,0.6)",
              }}
            >
              Tell us what you have in mind — we'll take it from there.
            </p>
          </div>

          <div
            style={{
              position: "absolute",
              left: 96,
              top: 630,
              display: "flex",
              alignItems: "center",
              gap: 30,
              opacity: cta,
              transform: `translate3d(0, ${(1 - cta) * 18}px, 48px)`,
            }}
          >
            <div
              style={{
                width: 272,
                height: 60,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 20px 0 24px",
                backgroundColor: COLORS.red,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 10,
                  fontWeight: 660,
                  letterSpacing: "0.17em",
                  textTransform: "uppercase",
                }}
              >
                Start a project
              </span>
              <Arrow size={14} color={COLORS.white} strokeWidth={1.5} />
            </div>

            <div>
              <div
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 9,
                  fontWeight: 620,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.38)",
                }}
              >
                Or email
              </div>
              <div
                style={{
                  marginTop: 7,
                  fontFamily: FONTS.body,
                  fontSize: 18,
                  fontWeight: 480,
                  letterSpacing: "-0.01em",
                  color: COLORS.white,
                  borderBottom: "1px solid rgba(255,255,255,0.4)",
                  paddingBottom: 3,
                }}
              >
                hello@handwerk.studio
              </div>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 250,
              right: 96,
              width: 466,
              transform: `translate3d(0, 0, 46px)`,
            }}
          >
            <div
              style={{
                width: 52,
                height: 3,
                backgroundColor: COLORS.red,
                opacity: lineTwo,
              }}
            />

            <div
              style={{
                marginTop: 20,
                fontFamily: FONTS.body,
                fontSize: 10,
                fontWeight: 620,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.42)",
                opacity: lineTwo,
              }}
            >
              Have a space in mind?
            </div>

            <div style={{ marginTop: 24 }}>
              {CONTACT.map((item, index) => {
                const start = 32 + index * 6;
                const reveal = interpolate(
                  frame,
                  [start, start + 24],
                  [0, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: EASE.out,
                  },
                );

                return (
                  <div
                    key={item.label}
                    style={{
                      paddingTop: 14,
                      paddingBottom: 18,
                      borderTop: "1px solid rgba(255,255,255,0.16)",
                      opacity: reveal,
                      transform: `translateY(${(1 - reveal) * 14}px)`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: FONTS.body,
                        fontSize: 9,
                        fontWeight: 620,
                        letterSpacing: "0.22em",
                        textTransform: "uppercase",
                        color: "rgba(255,255,255,0.36)",
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        fontFamily: FONTS.body,
                        fontSize: 18,
                        fontWeight: 460,
                        letterSpacing: "-0.01em",
                        color: "rgba(255,255,255,0.9)",
                      }}
                    >
                      {item.value}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 96,
              right: 96,
              bottom: 52,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: footer,
              transform: `translate3d(0, ${(1 - footer) * 12}px, 40px)`,
              fontFamily: FONTS.body,
              fontSize: 9.5,
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            <span>Repairs / Renovation / Interiors</span>
            <span style={{ color: "rgba(255,255,255,0.55)" }}>
              Built right. Finished precisely.
            </span>
            <span>© Handwerk 2026</span>
          </div>

          <div
            style={{
              position: "absolute",
              left: 0,
              bottom: 0,
              height: 2,
              width: `${interpolate(frame, [0, 84], [0, 100], {
                extrapolateRight: "clamp",
              })}%`,
              backgroundColor: COLORS.red,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
