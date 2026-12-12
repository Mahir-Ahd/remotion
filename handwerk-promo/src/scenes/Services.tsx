import type { FC } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  interpolateColors,
  useCurrentFrame,
} from "remotion";
import { Arrow } from "../components/Arrow";
import { ExtrudedLine } from "../components/ExtrudedLine";
import { SectionTag } from "../components/SectionTag";
import { COLORS, EASE, FONTS, pad2 } from "../theme";

const SERVICES = [
  {
    name: "Repairs",
    description: "Small fixes and odd jobs, done properly.",
  },
  {
    name: "Renovation",
    description: "Full rooms, rebuilt from the bones up.",
  },
  {
    name: "Installations",
    description: "Fitted clean and level, first time.",
  },
  {
    name: "Maintenance",
    description: "Kept in good order, season after season.",
  },
];

export const Services: FC = () => {
  const frame = useCurrentFrame();

  const header = interpolate(frame, [10, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const headingOne = interpolate(frame, [14, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const headingTwo = interpolate(frame, [20, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const copy = interpolate(frame, [22, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const footer = interpolate(frame, [50, 68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const exit = interpolate(frame, [161, 174], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const rotateY = interpolate(frame, [0, 150, 174], [2.2, -1.2, 3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.soft,
  });

  const rotateX = interpolate(frame, [0, 174], [1.5, -0.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.soft,
  });

  const scale = interpolate(frame, [0, 140, 174], [1.02, 1.045, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.soft,
  });

  return (
    <AbsoluteFill style={{ zIndex: 30, backgroundColor: COLORS.black }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(760px 660px at 8% 100%, rgba(227,38,54,0.19), rgba(8,8,10,0) 70%)",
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
          top: 88,
          right: 84,
          fontFamily: FONTS.display,
          fontSize: 540,
          fontWeight: 800,
          lineHeight: 0.8,
          letterSpacing: "-0.09em",
          color: "transparent",
          WebkitTextStroke: "1px rgba(255,255,255,0.055)",
          transform: `translateY(${interpolate(frame, [0, 120], [20, -10], {
            extrapolateRight: "clamp",
            easing: EASE.soft,
          })}px)`,
          userSelect: "none",
        }}
      >
        03
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          perspective: 1700,
          opacity: 1 - exit * 0.65,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformStyle: "preserve-3d",
            transformOrigin: "46% 50%",
            transform: `translateX(${-exit * 70}px) translateY(${-exit * 26}px) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY + exit * 6}deg)`,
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
            <SectionTag>03 / Services</SectionTag>
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 10,
                fontWeight: 620,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.42)",
              }}
            >
              Every job. One standard.
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 126,
              left: 96,
              transformStyle: "preserve-3d",
              transform: "translateZ(56px)",
            }}
          >
            {[
              { text: "One team.", reveal: headingOne },
              { text: "Every trade.", reveal: headingTwo },
            ].map((line) => (
              <div
                key={line.text}
                style={{
                  transformStyle: "preserve-3d",
                  transformOrigin: "0% 100%",
                  transform: `rotateX(${(1 - line.reveal) * 52}deg) translateY(${(1 - line.reveal) * 60}px)`,
                  opacity: Math.min(1, line.reveal * 1.7),
                }}
              >
                <ExtrudedLine
                  text={line.text}
                  fontSize={88}
                  color={COLORS.white}
                  depthColor="#232327"
                  depthColorLight="#6e6e76"
                  depth={1.9}
                  layers={9}
                  letterSpacing="-0.045em"
                />
              </div>
            ))}
          </div>

          <div
            style={{
              position: "absolute",
              top: 168,
              right: 96,
              width: 476,
              opacity: copy,
              transform: `translate3d(0, ${(1 - copy) * 16}px, 44px)`,
            }}
          >
            <p
              style={{
                margin: 0,
                fontFamily: FONTS.body,
                fontSize: 18,
                fontWeight: 420,
                lineHeight: 1.55,
                color: "rgba(255,255,255,0.56)",
              }}
            >
              From the first fix to the final finish — one team, one standard,
              no loose ends.
            </p>
          </div>

          <div
            style={{
              position: "absolute",
              left: 112,
              top: 424,
              width: 1696,
              perspective: 1600,
              transformStyle: "preserve-3d",
              transform: "translateZ(36px)",
            }}
          >
            {SERVICES.map((service, index) => {
              const start = 18 + index * 6;
              const enter = interpolate(frame, [start, start + 30], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE.out,
              });

              const fillStart = 44 + index * 24;
              const fill = interpolate(
                frame,
                [fillStart, fillStart + 7, fillStart + 20, fillStart + 31],
                [0, 1, 1, 0],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: EASE.inOut,
                },
              );

              const numberColor = interpolateColors(fill, [0, 1], [
                COLORS.red,
                COLORS.white,
              ]);

              return (
                <div
                  key={service.name}
                  style={{
                    position: "relative",
                    height: 124,
                    borderTop: "1px solid rgba(255,255,255,0.15)",
                    borderBottom:
                      index === SERVICES.length - 1
                        ? "1px solid rgba(255,255,255,0.15)"
                        : "none",
                    opacity: enter * (1 - exit * 0.8),
                    transformStyle: "preserve-3d",
                    transformOrigin: "0% 50%",
                    transform: `translateX(${(1 - enter) * 180 - exit * 90}px) rotateY(${(1 - enter) * -26}deg)`,
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      backgroundColor: COLORS.red,
                      opacity: fill,
                    }}
                  />

                  <div
                    style={{
                      position: "relative",
                      zIndex: 2,
                      height: "100%",
                      display: "grid",
                      gridTemplateColumns: "74px 1fr 420px 54px",
                      alignItems: "center",
                      padding: "0 8px 0 4px",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: FONTS.body,
                        fontSize: 11,
                        fontWeight: 620,
                        letterSpacing: "0.18em",
                        color: numberColor,
                        transform: `translateX(${fill * 8}px)`,
                      }}
                    >
                      {pad2(index + 1)}
                    </div>

                    <div
                      style={{
                        fontFamily: FONTS.display,
                        fontSize: 56,
                        fontWeight: 720,
                        letterSpacing: "-0.028em",
                        lineHeight: 1,
                        textTransform: "uppercase",
                        color: COLORS.white,
                        transform: `translateX(${fill * 10}px)`,
                      }}
                    >
                      {service.name}
                    </div>

                    <div
                      style={{
                        fontFamily: FONTS.body,
                        fontSize: 15,
                        fontWeight: 420,
                        lineHeight: 1.4,
                        color: `rgba(255,255,255,${0.46 + fill * 0.36})`,
                        transform: `translateX(${fill * 6}px)`,
                      }}
                    >
                      {service.description}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "flex-end",
                        color: `rgba(255,255,255,${0.45 + fill * 0.5})`,
                        transform: `translateX(${fill * -4}px)`,
                      }}
                    >
                      <Arrow size={19} strokeWidth={1.4} />
                    </div>
                  </div>
                </div>
              );
            })}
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
            }}
          >
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.36)",
              }}
            >
              Repairs / Renovation / Installations / Maintenance
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 22,
                fontFamily: FONTS.body,
                fontSize: 10,
                fontWeight: 620,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.48)",
              }}
            >
              <span>Services / The studio</span>
              <span style={{ color: COLORS.red }}>03 / 06</span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
