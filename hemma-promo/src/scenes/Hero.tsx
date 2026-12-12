import type { FC } from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Arrow } from "../components/Arrow";
import { HeroHeader } from "../components/Chrome";
import { COLORS, EASE, FONTS } from "../theme";

const HEADLINE = [
  { text: "Making your home", italic: false },
  { text: "feel right,", italic: true },
  { text: "one repair at a time.", italic: false },
];

const TRUST = [
  { value: "Free", label: "Written estimates" },
  { value: "Local", label: "Neighbourhood care" },
  { value: "Tidy", label: "From start to finish" },
];

export const Hero: FC = () => {
  const frame = useCurrentFrame();

  const header = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const overline = interpolate(frame, [12, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const para = interpolate(frame, [52, 76], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const actions = interpolate(frame, [66, 88], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const trust = interpolate(frame, [82, 106], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const chip = interpolate(frame, [96, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const scale =
    1.13 -
    0.09 *
      interpolate(frame, [0, 60], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE.out,
      }) +
    frame * 0.00028;
  const drift = interpolate(frame, [0, 240], [0, -12]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.cream, overflow: "hidden" }}>
      <AbsoluteFill>
        <Img
          src={staticFile("images/hero-window-repair.webp")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 30%",
            transform: `scale(${scale}) translateX(${frame * 0.02}px)`,
            filter: "saturate(0.94) contrast(1.01)",
          }}
        />
      </AbsoluteFill>

      {/* warm paper scrim for the editorial column */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(245,242,235,1) 0%, rgba(245,242,235,0.97) 26%, rgba(245,242,235,0.88) 42%, rgba(245,242,235,0.62) 56%, rgba(245,242,235,0.22) 72%, rgba(245,242,235,0.02) 88%, rgba(245,242,235,0) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(245,242,235,0.88) 0%, rgba(245,242,235,0.32) 9%, rgba(245,242,235,0) 20%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 18% 34%, rgba(215,199,172,0.24) 0%, rgba(215,199,172,0) 55%)",
        }}
      />

      <HeroHeader reveal={header} />

      <div
        style={{
          position: "absolute",
          left: 96,
          top: 196 + drift,
          width: 960,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            opacity: overline,
            transform: `translateY(${(1 - overline) * 10}px)`,
          }}
        >
          <span
            style={{
              width: 5,
              height: 5,
              backgroundColor: COLORS.accent,
              display: "block",
            }}
          />
          <span
            style={{
              fontFamily: FONTS.body,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: COLORS.inkSoft,
            }}
          >
            Home repairs &amp; small renovations · Portland, OR
          </span>
        </div>

        <h1
          style={{
            margin: "24px 0 0",
            fontFamily: FONTS.display,
            fontSize: 88,
            fontWeight: 500,
            lineHeight: 1.045,
            letterSpacing: "-0.028em",
            color: COLORS.forest,
          }}
        >
          {HEADLINE.map((line, index) => {
            const start = 18 + index * 9;
            const reveal = interpolate(frame, [start, start + 26], [0, 1], {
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
                  transform: `translateY(${(1 - reveal) * 44}px)`,
                  color: line.italic ? COLORS.accent : COLORS.forest,
                  fontStyle: line.italic ? "italic" : "normal",
                  whiteSpace: "nowrap",
                }}
              >
                {line.text}
              </span>
            );
          })}
        </h1>

        <p
          style={{
            margin: "30px 0 0",
            maxWidth: 520,
            fontFamily: FONTS.body,
            fontSize: 18,
            lineHeight: 1.68,
            fontWeight: 500,
            color: COLORS.inkSoft,
            opacity: para,
            transform: `translateY(${(1 - para) * 18}px)`,
          }}
        >
          For the sticking door, the shelf that&rsquo;s never quite gone up, and
          the room that needs a little love. Hemma is a small, local studio for
          repairs and refinements — done carefully, and built to last.
        </p>

        <div
          style={{
            marginTop: 34,
            display: "flex",
            alignItems: "center",
            gap: 28,
            opacity: actions,
            transform: `translateY(${(1 - actions) * 16}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 26,
              backgroundColor: COLORS.forest,
              color: COLORS.cream,
              borderRadius: 3,
              padding: "18px 26px",
              fontFamily: FONTS.body,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.06em",
            }}
          >
            Get a free quote
            <Arrow size={16} color={COLORS.cream} />
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              paddingBottom: 4,
              borderBottom: `1px solid ${COLORS.line}`,
              fontFamily: FONTS.body,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.04em",
              color: COLORS.forest,
            }}
          >
            View our work
            <Arrow size={15} color={COLORS.forest} />
          </div>
        </div>
      </div>

      {/* trust strip */}
      <div
        style={{
          position: "absolute",
          left: 96,
          bottom: 96,
          width: 940,
          display: "flex",
          gap: 0,
          opacity: trust,
          transform: `translateY(${(1 - trust) * 18}px)`,
        }}
      >
        {TRUST.map((item, index) => (
          <div
            key={item.value}
            style={{
              flex: 1,
              paddingTop: 16,
              borderTop: `1px solid ${COLORS.line}`,
              marginRight: index < TRUST.length - 1 ? 32 : 0,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 19,
                fontWeight: 500,
                color: COLORS.forest,
                letterSpacing: "-0.01em",
              }}
            >
              {item.value}
            </div>
            <div
              style={{
                marginTop: 3,
                fontFamily: FONTS.body,
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.02em",
                color: COLORS.muted,
              }}
            >
              {item.label}
            </div>
          </div>
        ))}
      </div>

      {/* on-site caption */}
      <div
        style={{
          position: "absolute",
          right: 64,
          bottom: 62,
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 14px",
          backgroundColor: "rgba(37,45,35,0.78)",
          backdropFilter: "blur(6px)",
          borderRadius: 2,
          opacity: chip,
          transform: `translateY(${(1 - chip) * 12}px)`,
        }}
      >
        <span
          style={{
            width: 4,
            height: 4,
            backgroundColor: COLORS.highlight,
            display: "block",
          }}
        />
        <span
          style={{
            fontFamily: FONTS.body,
            fontSize: 9.5,
            fontWeight: 700,
            letterSpacing: "0.2em",
            color: COLORS.cream,
          }}
        >
          ON SITE — NORTH PORTLAND
        </span>
      </div>
    </AbsoluteFill>
  );
};
