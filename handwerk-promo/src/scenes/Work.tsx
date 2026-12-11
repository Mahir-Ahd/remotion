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
import { SectionTag } from "../components/SectionTag";
import { COLORS, EASE, FONTS, clamp, pad2 } from "../theme";

const PROJECTS = [
  {
    title: "The garden room",
    place: "Hammersmith",
    image: "assets/work-living.webp",
    focus: "50% 55%",
  },
  {
    title: "The dark kitchen",
    place: "Clapham",
    image: "assets/work-kitchen.webp",
    focus: "50% 56%",
  },
  {
    title: "The stone bath",
    place: "Islington",
    image: "assets/work-bathroom.webp",
    focus: "50% 46%",
  },
  {
    title: "The glass extension",
    place: "Richmond",
    image: "assets/work-extension.webp",
    focus: "50% 52%",
  },
  {
    title: "The workshop",
    place: "Hackney",
    image: "assets/work-workshop.webp",
    focus: "50% 50%",
  },
  {
    title: "The corner house",
    place: "Highgate",
    image: "assets/work-exterior.webp",
    focus: "50% 48%",
  },
];

const CARD_W = 560;
const CARD_H = 360;
const STEP = 640;

export const Work: FC = () => {
  const frame = useCurrentFrame();

  const header = interpolate(frame, [10, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const heading = interpolate(frame, [12, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const copy = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const footer = interpolate(frame, [28, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const progress = interpolate(frame, [14, 164], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.45, 0, 0.22, 1),
  });

  const exit = interpolate(frame, [164, 186], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  const trackX = interpolate(progress, [0, 1], [680, -2520]) - exit * 420;

  const activeIndex = clamp(Math.round(progress * 5), 0, 5);

  const rotateX = interpolate(frame, [0, 160, 186], [5, 1.4, 3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.soft,
  });

  const rotateY = interpolate(frame, [0, 160, 186], [-2.8, 2.4, 4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.soft,
  });

  const scale = interpolate(frame, [0, 164, 186], [1.03, 1.06, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.soft,
  });

  return (
    <AbsoluteFill style={{ zIndex: 40, backgroundColor: COLORS.black }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(800px 660px at 92% 100%, rgba(227,38,54,0.16), rgba(8,8,10,0) 70%)",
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
            backgroundColor: "rgba(255,255,255,0.028)",
          }}
        />
      ))}

      <div
        style={{
          position: "absolute",
          right: -20,
          top: 322,
          fontFamily: FONTS.display,
          fontSize: 420,
          fontWeight: 800,
          lineHeight: 0.8,
          letterSpacing: "-0.08em",
          color: "transparent",
          WebkitTextStroke: "1px rgba(255,255,255,0.05)",
          transform: `translateX(${interpolate(frame, [0, 160], [30, -40], {
            extrapolateRight: "clamp",
            easing: EASE.soft,
          })}px)`,
          userSelect: "none",
        }}
      >
        Work
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          perspective: 1800,
          opacity: 1 - exit * 0.5,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transformStyle: "preserve-3d",
            transformOrigin: "50% 54%",
            transform: `translateY(${-exit * 24}px) scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY + exit * 2}deg)`,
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
              transform: `translate3d(0, ${(1 - header) * 12}px, 46px)`,
            }}
          >
            <SectionTag>04 / Selected work</SectionTag>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                fontFamily: FONTS.body,
                fontSize: 10,
                fontWeight: 620,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.42)",
              }}
            >
              <span>London</span>
              <span
                style={{
                  width: 42,
                  height: 1,
                  backgroundColor: "rgba(255,255,255,0.24)",
                }}
              />
              <span>2019 — 2026</span>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 110,
              left: 96,
              transformStyle: "preserve-3d",
              transform: "translateZ(60px)",
            }}
          >
            <div
              style={{
                transformStyle: "preserve-3d",
                transformOrigin: "0% 100%",
                transform: `rotateX(${(1 - heading) * 52}deg) translateY(${(1 - heading) * 60}px)`,
                opacity: Math.min(1, heading * 1.7),
              }}
            >
              <ExtrudedLine
                text="Selected work"
                fontSize={92}
                color={COLORS.white}
                depthColor="#232327"
                depthColorLight="#6e6e76"
                depth={1.9}
                layers={9}
                letterSpacing="-0.045em"
              />
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 136,
              right: 96,
              width: 438,
              opacity: copy,
              transform: `translate3d(0, ${(1 - copy) * 16}px, 42px)`,
            }}
          >
            <p
              style={{
                margin: 0,
                fontFamily: FONTS.body,
                fontSize: 17,
                fontWeight: 420,
                lineHeight: 1.55,
                color: "rgba(255,255,255,0.54)",
              }}
            >
              A few recent rooms and rebuilds across London — every detail
              considered, every finish checked.
            </p>
          </div>

          <div
            style={{
              position: "absolute",
              left: 0,
              top: 368,
              width: "100%",
              height: CARD_H,
              perspective: 1600,
              transformStyle: "preserve-3d",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                transformStyle: "preserve-3d",
                transform: `translateX(${trackX}px)`,
              }}
            >
              {PROJECTS.map((project, index) => {
                const entryStart = 12 + index * 3;
                const entry = interpolate(
                  frame,
                  [entryStart, entryStart + 26],
                  [0, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: EASE.out,
                  },
                );

                const center = trackX + index * STEP + CARD_W / 2;
                const delta = center - 960;
                const angle = clamp(delta * 0.05, -34, 34);
                const depth = -Math.abs(delta) * 0.14;
                const cardScale = 1.02 - Math.min(Math.abs(delta) / 3600, 0.2);
                const cardOpacity =
                  (1 - Math.min(Math.abs(delta) / 2600, 0.4)) * entry;
                const isActive = index === activeIndex;

                return (
                  <div
                    key={project.title}
                    style={{
                      position: "absolute",
                      left: index * STEP,
                      top: 0,
                      width: CARD_W,
                      height: CARD_H,
                      transformStyle: "preserve-3d",
                      transformOrigin: "50% 50%",
                      transform: `translate3d(0, ${(1 - entry) * 46}px, ${depth - (1 - entry) * 760}px) rotateY(${angle}deg) scale(${cardScale})`,
                      opacity: cardOpacity,
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        backgroundColor: "#101014",
                        border: "1px solid rgba(255,255,255,0.2)",
                        boxShadow: "0 42px 90px rgba(0,0,0,0.52)",
                        overflow: "hidden",
                      }}
                    >
                      <Img
                        src={staticFile(project.image)}
                        style={{
                          position: "absolute",
                          inset: 0,
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: project.focus,
                          filter: `brightness(${isActive ? 0.9 : 0.76}) saturate(0.8) contrast(1.05)`,
                          transform: "scale(1.035)",
                        }}
                      />

                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(180deg, rgba(8,8,10,0.04) 32%, rgba(8,8,10,0.28) 62%, rgba(8,8,10,0.92) 100%)",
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
                          opacity: isActive ? 1 : 0,
                        }}
                      />

                      <div
                        style={{
                          position: "absolute",
                          top: 20,
                          left: 22,
                          right: 22,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 9,
                            fontFamily: FONTS.body,
                            fontSize: 10,
                            fontWeight: 650,
                            letterSpacing: "0.18em",
                            color: COLORS.white,
                          }}
                        >
                          <span
                            style={{
                              width: 6,
                              height: 6,
                              backgroundColor: COLORS.red,
                            }}
                          />
                          {pad2(index + 1)}
                        </div>

                        <div
                          style={{
                            fontFamily: FONTS.body,
                            fontSize: 9,
                            fontWeight: 620,
                            letterSpacing: "0.2em",
                            textTransform: "uppercase",
                            color: "rgba(255,255,255,0.62)",
                          }}
                        >
                          {project.place}
                        </div>
                      </div>

                      <div
                        style={{
                          position: "absolute",
                          left: 24,
                          right: 24,
                          bottom: 22,
                          display: "flex",
                          alignItems: "flex-end",
                          justifyContent: "space-between",
                          gap: 20,
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontFamily: FONTS.display,
                              fontSize: 31,
                              fontWeight: 720,
                              letterSpacing: "-0.02em",
                              lineHeight: 1.05,
                              textTransform: "uppercase",
                              color: COLORS.white,
                            }}
                          >
                            {project.title}
                          </div>
                          <div
                            style={{
                              marginTop: 8,
                              fontFamily: FONTS.body,
                              fontSize: 9,
                              fontWeight: 600,
                              letterSpacing: "0.21em",
                              textTransform: "uppercase",
                              color: "rgba(255,255,255,0.52)",
                            }}
                          >
                            Private residence / London
                          </div>
                        </div>

                        <div
                          style={{
                            width: 40,
                            height: 40,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            border: "1px solid rgba(255,255,255,0.5)",
                            color: COLORS.white,
                            flex: "none",
                          }}
                        >
                          <Arrow size={15} strokeWidth={1.4} />
                        </div>
                      </div>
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
              bottom: 50,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: footer,
              transform: `translate3d(0, ${(1 - footer) * 12}px, 44px)`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 11,
                  fontWeight: 650,
                  letterSpacing: "0.16em",
                  color: COLORS.red,
                }}
              >
                {pad2(activeIndex + 1)} / 06
              </span>
              <div
                style={{
                  width: 320,
                  height: 2,
                  backgroundColor: "rgba(255,255,255,0.14)",
                }}
              >
                <div
                  style={{
                    width: `${progress * 100}%`,
                    height: "100%",
                    backgroundColor: COLORS.red,
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 9,
                  fontWeight: 600,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                {PROJECTS[activeIndex].place}
              </span>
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
              <span>Work / The archive</span>
              <span style={{ color: COLORS.red }}>04 / 06</span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
