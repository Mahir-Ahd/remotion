import type { FC } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Arrow } from "../components/Arrow";
import { MiniBar } from "../components/Chrome";
import { SectionTag } from "../components/SectionTag";
import { COLORS, EASE, FONTS } from "../theme";

const SERVICES = [
  ["01", "General Home Repairs", "Sticking doors, loose handles, wobbly shelves — the small jobs that make a room feel settled."],
  ["02", "Furniture Assembly", "Flat-pack pieces and new finds, assembled squarely, secured properly and cleared away."],
  ["03", "Painting & Decorating", "Careful prep, crisp edges and a clean finish for a single wall or a full refresh."],
  ["04", "Carpentry & Woodwork", "Made-to-fit shelves, trim, small built-ins and timber repairs, finished with an eye for grain."],
  ["05", "Door & Window Repairs", "Sticking latches, draughts, tired frames and hardware that no longer sits right."],
  ["06", "Kitchen Improvements", "Shelving, cabinetry adjustments, tap swaps and smaller changes for a hard-working kitchen."],
  ["07", "Home Maintenance", "A seasonal check-in for the jobs that keep a home safe, dry and well looked after."],
  ["08", "Plumbing Repairs", "Dripping taps, simple leaks and everyday fixes. Licensed work is happily referred."],
];

export const Services: FC = () => {
  const frame = useCurrentFrame();

  const header = interpolate(frame, [0, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const eyebrow = interpolate(frame, [8, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const para = interpolate(frame, [46, 68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const stat = interpolate(frame, [86, 108], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const note = interpolate(frame, [110, 128], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  const HEADLINE = [
    { text: "Little fixes.", italic: false },
    { text: "Bigger", italic: true },
    { text: "improvements.", italic: true },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.cream, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 12% 20%, rgba(251,250,246,0.9) 0%, rgba(245,242,235,0) 50%), radial-gradient(ellipse at 92% 90%, rgba(193,139,112,0.1) 0%, rgba(193,139,112,0) 40%)",
        }}
      />
      {[736, 1296].map((x) => (
        <div
          key={x}
          style={{
            position: "absolute",
            top: 150,
            bottom: 80,
            left: x,
            width: 1,
            backgroundColor: COLORS.lineSoft,
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          right: -140,
          bottom: -260,
          width: 620,
          height: 780,
          border: `1px solid ${COLORS.forest}0a`,
          borderRadius: "310px 310px 4px 4px",
        }}
      />

      <MiniBar index="04" label="What we do" reveal={header} />

      <div
        style={{
          position: "absolute",
          left: 96,
          top: 188,
          width: 600,
        }}
      >
        <div
          style={{
            opacity: eyebrow,
            transform: `translateY(${(1 - eyebrow) * 12}px)`,
          }}
        >
          <SectionTag index="08 services" label="Everyday jobs, done properly" />
        </div>

        <h2
          style={{
            margin: "26px 0 0",
            fontFamily: FONTS.display,
            fontSize: 78,
            fontWeight: 500,
            lineHeight: 1.02,
            letterSpacing: "-0.035em",
            color: COLORS.forest,
          }}
        >
          {HEADLINE.map((line, index) => {
            const start = 14 + index * 9;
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
                  color: line.italic ? COLORS.accent : COLORS.forest,
                }}
              >
                {line.text}
              </span>
            );
          })}
        </h2>

        <p
          style={{
            margin: "30px 0 0",
            maxWidth: 520,
            fontFamily: FONTS.body,
            fontSize: 16.5,
            lineHeight: 1.72,
            fontWeight: 500,
            color: COLORS.muted,
            opacity: para,
            transform: `translateY(${(1 - para) * 14}px)`,
          }}
        >
          From the one job that&rsquo;s been on your list for months to a room
          that needs a fresh start. If you don&rsquo;t see what you need, ask —
          we&rsquo;re always happy to point you in the right direction.
        </p>

        <div
          style={{
            marginTop: 54,
            paddingTop: 22,
            borderTop: `1px solid ${COLORS.line}`,
            display: "flex",
            alignItems: "flex-end",
            gap: 22,
            opacity: stat,
            transform: `translateY(${(1 - stat) * 16}px)`,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.display,
              fontSize: 112,
              fontWeight: 500,
              lineHeight: 0.78,
              letterSpacing: "-0.05em",
              color: COLORS.accent,
            }}
          >
            08
          </span>
          <span
            style={{
              fontFamily: FONTS.body,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: COLORS.inkSoft,
              paddingBottom: 6,
              lineHeight: 1.6,
            }}
          >
            Thoughtful
            <br />
            ways to begin
          </span>
        </div>

        <div
          style={{
            marginTop: 42,
            maxWidth: 480,
            fontFamily: FONTS.body,
            fontSize: 11.5,
            lineHeight: 1.65,
            fontWeight: 500,
            color: `${COLORS.muted}cc`,
            opacity: note,
          }}
        >
          Regulated electrical and gas work is outside our scope. Where local
          rules call for a licensed trade, we&rsquo;ll say so and help you find
          the right person.
        </div>
      </div>

      {/* service grid */}
      <div
        style={{
          position: "absolute",
          left: 766,
          top: 196,
          width: 1060,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          columnGap: 44,
          perspective: 1600,
        }}
      >
        {SERVICES.map(([number, title, description], index) => {
          const column = index % 2;
          const row = Math.floor(index / 2);
          const start = 16 + row * 7 + column * 4;
          const reveal = interpolate(frame, [start, start + 26], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE.out,
          });
          return (
            <div
              key={number}
              style={{
                height: 168,
                borderTop: `1px solid ${COLORS.line}`,
                paddingTop: 16,
                paddingRight: 8,
                opacity: reveal,
                transform: `translateY(${(1 - reveal) * 24}px) rotateY(${(1 - reveal) * -4}deg)`,
                transformOrigin: column === 0 ? "left center" : "right center",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 13,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.body,
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      color: COLORS.accent,
                    }}
                  >
                    {number}
                  </span>
                  <span
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 29,
                      fontWeight: 500,
                      letterSpacing: "-0.02em",
                      lineHeight: 1.1,
                      color: COLORS.forest,
                    }}
                  >
                    {title}
                  </span>
                </div>
                <Arrow size={14} color={COLORS.sageLight} />
              </div>
              <div
                style={{
                  marginTop: 7,
                  paddingLeft: 23,
                  maxWidth: 420,
                  fontFamily: FONTS.body,
                  fontSize: 12.5,
                  lineHeight: 1.55,
                  fontWeight: 500,
                  color: COLORS.muted,
                }}
              >
                {description}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
