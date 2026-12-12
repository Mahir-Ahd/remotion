import type { FC } from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { MiniBar } from "../components/Chrome";
import { SectionTag } from "../components/SectionTag";
import { COLORS, EASE, FONTS } from "../theme";

const PRINCIPLES = [
  ["01", "Straight talking", "Clear quotes and honest advice."],
  ["02", "Careful hands", "Details made to last."],
  ["03", "A tidy finish", "Left cleaner than we found it."],
  ["04", "Local roots", "Here for the long run."],
];

export const About: FC = () => {
  const frame = useCurrentFrame();

  const header = interpolate(frame, [0, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const eyebrow = interpolate(frame, [8, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const para = interpolate(frame, [40, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const signature = interpolate(frame, [92, 112], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const archReveal = interpolate(frame, [10, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.editorial,
  });
  const detailReveal = interpolate(frame, [30, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const tilt = interpolate(frame, [10, 60], [-5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const imageScale = 1.12 - frame * 0.00022;

  const HEADLINE = [
    { text: "Good work starts with", italic: false },
    { text: "good people.", italic: true },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.forest, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 78% 16%, rgba(193,139,112,0.16) 0%, rgba(193,139,112,0) 52%), radial-gradient(ellipse at 8% 92%, rgba(215,199,172,0.08) 0%, rgba(215,199,172,0) 42%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -180,
          top: 190,
          width: 640,
          height: 760,
          border: `1px solid ${COLORS.onDarkLineSoft}`,
          borderRadius: "320px 320px 4px 4px",
        }}
      />

      <MiniBar
        index="03"
        label="A little about us"
        tone="dark"
        reveal={header}
      />

      <div
        style={{
          position: "absolute",
          left: 96,
          top: 188,
          width: 860,
        }}
      >
        <div
          style={{
            opacity: eyebrow,
            transform: `translateY(${(1 - eyebrow) * 14}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.display,
              fontStyle: "italic",
              fontSize: 24,
              color: COLORS.terracotta,
              letterSpacing: "-0.01em",
            }}
          >
            Small jobs, done with care
          </div>
          <div style={{ marginTop: 20 }}>
            <SectionTag
              index="The Hemma studio"
              label="Considered, local, tidy"
              color={COLORS.onDarkMuted}
              accent={COLORS.terracotta}
            />
          </div>
        </div>

        <h2
          style={{
            margin: "26px 0 0",
            fontFamily: FONTS.display,
            fontSize: 76,
            fontWeight: 500,
            lineHeight: 1.06,
            letterSpacing: "-0.028em",
            color: COLORS.onDark,
          }}
        >
          {HEADLINE.map((line, index) => {
            const start = 16 + index * 10;
            const reveal = interpolate(frame, [start, start + 28], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE.out,
            });
            return (
              <span
                key={line.text}
                style={{
                  display: "block",
                  opacity: reveal,
                  transform: `translateY(${(1 - reveal) * 40}px)`,
                  fontStyle: line.italic ? "italic" : "normal",
                  color: line.italic ? COLORS.highlight : COLORS.onDark,
                  whiteSpace: "nowrap",
                }}
              >
                {line.text}
              </span>
            );
          })}
        </h2>

        <p
          style={{
            margin: "28px 0 0",
            maxWidth: 600,
            fontFamily: FONTS.body,
            fontSize: 17,
            lineHeight: 1.72,
            fontWeight: 500,
            color: COLORS.onDarkMuted,
            opacity: para,
            transform: `translateY(${(1 - para) * 16}px)`,
          }}
        >
          Hemma is a small home-repair studio built on a simple idea: your home
          deserves the same care we&rsquo;d give our own. That means listening
          first, explaining things plainly, and treating every room — and every
          budget — with respect.
        </p>

        <div
          style={{
            marginTop: 46,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            columnGap: 40,
            rowGap: 26,
          }}
        >
          {PRINCIPLES.map(([number, title, description], index) => {
            const start = 52 + index * 8;
            const reveal = interpolate(frame, [start, start + 24], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE.out,
            });
            return (
              <div
                key={number}
                style={{
                  borderTop: `1px solid ${COLORS.onDarkLineSoft}`,
                  paddingTop: 14,
                  opacity: reveal,
                  transform: `translateY(${(1 - reveal) * 16}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    color: COLORS.terracotta,
                  }}
                >
                  {number}
                </div>
                <div
                  style={{
                    marginTop: 7,
                    fontFamily: FONTS.body,
                    fontSize: 16,
                    fontWeight: 700,
                    color: COLORS.onDark,
                  }}
                >
                  {title}
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: FONTS.body,
                    fontSize: 13,
                    fontWeight: 500,
                    color: COLORS.onDarkMuted,
                  }}
                >
                  {description}
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 34,
            display: "flex",
            alignItems: "center",
            gap: 14,
            opacity: signature,
          }}
        >
          <span
            style={{
              width: 32,
              height: 1,
              backgroundColor: COLORS.onDarkLine,
              display: "block",
            }}
          />
          <span
            style={{
              fontFamily: FONTS.display,
              fontStyle: "italic",
              fontSize: 16,
              color: COLORS.onDarkMuted,
            }}
          >
            — the Hemma studio
          </span>
        </div>
      </div>

      {/* arched portrait */}
      <div
        style={{
          position: "absolute",
          right: 96,
          top: 158,
          width: 520,
          height: 750,
          perspective: 1400,
          opacity: archReveal,
          transform: `translateY(${(1 - archReveal) * 60}px)`,
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            transform: `rotateY(${tilt}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: -14,
              border: `1px solid ${COLORS.onDarkLine}`,
              borderRadius: "274px 274px 4px 4px",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "260px 260px 3px 3px",
              overflow: "hidden",
              backgroundColor: COLORS.forestSoft,
              boxShadow: "0 50px 90px rgba(0,0,0,0.38)",
            }}
          >
            <Img
              src={staticFile("images/about-craftsman.webp")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 42%",
                transform: `scale(${imageScale}) translateY(${Math.sin(frame * 0.012) * 3}px)`,
                filter: "saturate(0.9) contrast(1.02) brightness(0.96)",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(37,45,35,0.18) 0%, rgba(37,45,35,0) 35%, rgba(37,45,35,0.32) 100%)",
              }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              right: 26,
              bottom: 26,
              display: "flex",
              alignItems: "center",
              gap: 9,
              padding: "11px 15px",
              backgroundColor: "rgba(245,242,235,0.94)",
              borderRadius: 2,
            }}
          >
            <span
              style={{
                width: 4,
                height: 4,
                backgroundColor: COLORS.accent,
                display: "block",
              }}
            />
            <span
              style={{
                fontFamily: FONTS.body,
                fontSize: 9.5,
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: COLORS.forest,
              }}
            >
              THE HANDS BEHIND THE WORK
            </span>
          </div>
        </div>
      </div>

      {/* wood shavings detail */}
      <div
        style={{
          position: "absolute",
          left: 1070,
          top: 740,
          width: 262,
          height: 198,
          backgroundColor: COLORS.cream,
          padding: 7,
          boxShadow: "0 30px 60px rgba(0,0,0,0.35)",
          transform: `translateY(${(1 - detailReveal) * 30}px) rotate(${-3 + (1 - detailReveal) * 3}deg)`,
          opacity: detailReveal,
        }}
      >
        <Img
          src={staticFile("images/about-detail-woodshavings.webp")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "saturate(0.9)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
