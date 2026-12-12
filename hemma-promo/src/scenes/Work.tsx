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

const PROJECTS = [
  {
    image: "images/project-living-room.webp",
    title: "A softer corner to land",
    meta: "ALBERTA ARTS — INTERIOR REFRESH",
    top: 408,
    height: 470,
    position: "50% 50%",
  },
  {
    image: "images/project-oak-kitchen.webp",
    title: "Oak, made to measure",
    meta: "SELLWOOD — CARPENTRY & BUILT-INS",
    top: 376,
    height: 504,
    position: "50% 50%",
  },
  {
    image: "images/project-limewash-room.webp",
    title: "A pale, peaceful room",
    meta: "LAURELHURST — PAINTING & DECORATING",
    top: 426,
    height: 452,
    position: "50% 50%",
  },
  {
    image: "images/project-window-repair.webp",
    title: "The window that wouldn't close",
    meta: "NORTH PORTLAND — DOORS & WINDOWS",
    top: 392,
    height: 486,
    position: "50% 50%",
  },
];

export const Work: FC = () => {
  const frame = useCurrentFrame();

  const header = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const heading = interpolate(frame, [6, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const aside = interpolate(frame, [24, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.forest, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 20% 10%, rgba(215,199,172,0.1) 0%, rgba(215,199,172,0) 46%), radial-gradient(ellipse at 88% 100%, rgba(193,139,112,0.12) 0%, rgba(193,139,112,0) 44%)",
        }}
      />
      <MiniBar
        index="05"
        label="Recent projects"
        tone="dark"
        reveal={header}
      />

      <div
        style={{
          position: "absolute",
          left: 96,
          top: 150,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          width: 1728,
        }}
      >
        <div style={{ opacity: heading, transform: `translateY(${(1 - heading) * 20}px)` }}>
          <SectionTag
            index="Selected work"
            label="Portland & surrounding neighbourhoods"
            color={COLORS.onDarkMuted}
            accent={COLORS.terracotta}
          />
          <h2
            style={{
              margin: "20px 0 0",
              fontFamily: FONTS.display,
              fontSize: 66,
              fontWeight: 500,
              lineHeight: 1.08,
              letterSpacing: "-0.028em",
              color: COLORS.onDark,
            }}
          >
            A little look at what we&rsquo;ve been{" "}
            <span style={{ fontStyle: "italic", color: COLORS.highlight }}>
              working on.
            </span>
          </h2>
        </div>
        <div
          style={{
            maxWidth: 330,
            paddingBottom: 8,
            fontFamily: FONTS.body,
            fontSize: 13,
            lineHeight: 1.65,
            fontWeight: 500,
            color: COLORS.onDarkMuted,
            opacity: aside,
          }}
        >
          The small transformations, quiet repairs and made-to-fit details that
          make a home feel more like itself.
        </div>
      </div>

      {PROJECTS.map((project, index) => {
        const start = 12 + index * 8;
        const reveal = interpolate(frame, [start, start + 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE.out,
        });
        const float = Math.sin((frame + index * 26) * 0.035) * 5;
        const zoom = interpolate(frame, [start, 120], [1.08, 1.015], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE.out,
        });

        return (
          <div
            key={project.title}
            style={{
              position: "absolute",
              left: 96 + index * 439,
              top: project.top,
              width: 411,
              height: project.height,
              opacity: reveal,
              transform: `translateY(${(1 - reveal) * 70 + float}px) scale(${0.97 + reveal * 0.03})`,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "206px 206px 3px 3px",
                overflow: "hidden",
                backgroundColor: COLORS.forestSoft,
                boxShadow: "0 34px 70px rgba(0,0,0,0.32)",
              }}
            >
              <Img
                src={staticFile(project.image)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: project.position,
                  transform: `scale(${zoom}) translateY(${Math.sin((frame + index * 14) * 0.03) * 6}px)`,
                  filter: "saturate(0.92) brightness(0.95)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(28,35,27,0.05) 0%, rgba(28,35,27,0) 46%, rgba(28,35,27,0.82) 100%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 22,
                  right: 22,
                  bottom: 20,
                  opacity: interpolate(
                    frame,
                    [start + 18, start + 34],
                    [0, 1],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    },
                  ),
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: 8.5,
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    color: COLORS.highlight,
                  }}
                >
                  {project.meta}
                </div>
                <div
                  style={{
                    marginTop: 7,
                    fontFamily: FONTS.display,
                    fontSize: 20,
                    fontWeight: 500,
                    letterSpacing: "-0.01em",
                    lineHeight: 1.2,
                    color: COLORS.onDark,
                  }}
                >
                  {project.title}
                </div>
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                inset: -10,
                border: `1px solid ${COLORS.onDarkLineSoft}`,
                borderRadius: "216px 216px 3px 3px",
                pointerEvents: "none",
              }}
            />
          </div>
        );
      })}

      <div
        style={{
          position: "absolute",
          left: 96,
          bottom: 44,
          fontFamily: FONTS.body,
          fontSize: 9.5,
          fontWeight: 700,
          letterSpacing: "0.22em",
          color: COLORS.onDarkMuted,
          opacity: aside,
        }}
      >
        SAMPLE PROJECT STORIES — SELECTED FOR THE HEMMA STUDIO
      </div>
      <div
        style={{
          position: "absolute",
          right: 96,
          bottom: 44,
          fontFamily: FONTS.body,
          fontSize: 9.5,
          fontWeight: 700,
          letterSpacing: "0.22em",
          color: COLORS.onDarkMuted,
          opacity: aside,
        }}
      >
        05 / 06 — RECENT PROJECTS
      </div>
    </AbsoluteFill>
  );
};
