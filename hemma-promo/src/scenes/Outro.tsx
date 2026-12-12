import type { FC } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Arrow } from "../components/Arrow";
import { Brand } from "../components/Brand";
import { COLORS, EASE, FONTS } from "../theme";

const CONTACT = [
  ["Email", "hello@hemmahandcraft.com"],
  ["Call", "(503) 555-0148"],
  ["Service area", "Portland & surrounding neighbourhoods"],
  ["Hours", "Monday–Friday, 8am–5pm"],
];

export const Outro: FC = () => {
  const frame = useCurrentFrame();

  const brand = interpolate(frame, [6, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const heading = interpolate(frame, [10, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const para = interpolate(frame, [20, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const actions = interpolate(frame, [24, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const note = interpolate(frame, [32, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const contact = interpolate(frame, [28, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const footer = interpolate(frame, [36, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const settle = interpolate(frame, [0, 84], [0, -6]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.cream, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(251,250,246,0.95) 0%, rgba(245,242,235,0) 62%), linear-gradient(155deg, rgba(215,199,172,0.16) 0%, rgba(245,242,235,0) 46%, rgba(70,85,65,0.06) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "46%",
          width: 760,
          height: 900,
          transform: "translate(-50%, -50%)",
          border: `1px solid ${COLORS.forest}0d`,
          borderRadius: "380px 380px 4px 4px",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "46%",
          width: 1040,
          height: 1200,
          transform: "translate(-50%, -50%)",
          border: `1px solid ${COLORS.forest}07`,
          borderRadius: "520px 520px 4px 4px",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 46,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: FONTS.body,
          fontSize: 9.5,
          fontWeight: 700,
          letterSpacing: "0.26em",
          color: COLORS.muted,
          opacity: brand,
        }}
      >
        <span>06 — START A PROJECT</span>
        <span>PORTLAND, OREGON</span>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 118 + settle,
          display: "flex",
          justifyContent: "center",
          opacity: brand,
          transform: `translateY(${(1 - brand) * 12}px)`,
        }}
      >
        <Brand size={0.94} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 250 + settle,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontFamily: FONTS.display,
            fontSize: 84,
            fontWeight: 500,
            lineHeight: 1.06,
            letterSpacing: "-0.032em",
            color: COLORS.forest,
            opacity: heading,
            transform: `translateY(${(1 - heading) * 30}px)`,
          }}
        >
          Let&rsquo;s get that to-do list
          <br />
          <span style={{ fontStyle: "italic", color: COLORS.accent }}>
            moving.
          </span>
        </h2>

        <p
          style={{
            margin: "24px 0 0",
            maxWidth: 620,
            fontFamily: FONTS.body,
            fontSize: 16.5,
            lineHeight: 1.7,
            fontWeight: 500,
            color: COLORS.muted,
            opacity: para,
            transform: `translateY(${(1 - para) * 16}px)`,
          }}
        >
          Tell us what needs doing — a photo, a list or just a rough idea is
          plenty. We&rsquo;ll come back with honest advice and a clear next step.
        </p>

        <div
          style={{
            marginTop: 30,
            display: "flex",
            alignItems: "center",
            gap: 26,
            opacity: actions,
            transform: `translateY(${(1 - actions) * 14}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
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
              flexDirection: "column",
              gap: 3,
              textAlign: "left",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.body,
                fontSize: 8.5,
                fontWeight: 700,
                letterSpacing: "0.2em",
                color: COLORS.accent,
              }}
            >
              OR EMAIL
            </span>
            <span
              style={{
                fontFamily: FONTS.body,
                fontSize: 14,
                fontWeight: 700,
                color: COLORS.forest,
              }}
            >
              hello@hemmahandcraft.com
            </span>
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 706 + settle,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 15,
          opacity: note,
          transform: `translateY(${(1 - note) * 10}px)`,
        }}
      >
        <span
          style={{
            width: 36,
            height: 1,
            backgroundColor: COLORS.accent,
            display: "block",
          }}
        />
        <span
          style={{
            fontFamily: FONTS.display,
            fontStyle: "italic",
            fontSize: 21,
            letterSpacing: "-0.01em",
            color: COLORS.muted,
          }}
        >
          Small jobs welcome. Careful work, clear quotes.
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 142,
          width: 1240,
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr 1.5fr 1.2fr",
          columnGap: 36,
          transform: `translateX(-50%) translateY(${(1 - contact) * 16}px)`,
          opacity: contact,
        }}
      >
        {CONTACT.map(([label, value]) => (
          <div
            key={label}
            style={{
              borderTop: `1px solid ${COLORS.line}`,
              paddingTop: 13,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 8.5,
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: COLORS.accent,
              }}
            >
              {label}
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: FONTS.body,
                fontSize: 13.5,
                fontWeight: 600,
                lineHeight: 1.4,
                color: COLORS.inkSoft,
              }}
            >
              {value}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          bottom: 42,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: footer,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.display,
            fontStyle: "italic",
            fontSize: 14,
            color: COLORS.muted,
          }}
        >
          Making your home feel right, one repair at a time.
        </span>
        <span
          style={{
            fontFamily: FONTS.body,
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: "0.22em",
            color: COLORS.muted,
          }}
        >
          © HEMMA HANDCRAFT 2026
        </span>
      </div>
    </AbsoluteFill>
  );
};
