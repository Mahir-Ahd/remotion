import type { FC } from "react";
import { COLORS, FONTS } from "../theme";
import { Brand } from "./Brand";
import { SectionTag } from "./SectionTag";

const NAV = [
  ["01", "Services", "services"],
  ["02", "About", "about"],
  ["03", "Our work", "work"],
  ["04", "Contact", "contact"],
];

export const HeroHeader: FC<{ reveal?: number }> = ({ reveal = 1 }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        height: 104,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 64px",
        zIndex: 20,
        opacity: reveal,
        transform: `translateY(${(1 - reveal) * -14}px)`,
      }}
    >
      <Brand />
      <div style={{ display: "flex", alignItems: "center", gap: 42 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {NAV.map(([index, label]) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 5,
                fontFamily: FONTS.body,
                fontSize: 13,
                fontWeight: 600,
                color: COLORS.ink,
              }}
            >
              <span
                style={{
                  fontSize: 8,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: COLORS.accent,
                }}
              >
                {index}
              </span>
              {label}
            </div>
          ))}
        </div>
        <div
          style={{
            fontFamily: FONTS.body,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: COLORS.cream,
            backgroundColor: COLORS.forest,
            borderRadius: 3,
            padding: "13px 20px",
          }}
        >
          Get a free quote
        </div>
      </div>
    </div>
  );
};

export const MiniBar: FC<{
  index: string;
  label: string;
  tone?: "light" | "dark";
  reveal?: number;
}> = ({ index, label, tone = "light", reveal = 1 }) => {
  const dark = tone === "dark";
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        height: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 64px",
        zIndex: 20,
        opacity: reveal,
        transform: `translateY(${(1 - reveal) * -10}px)`,
      }}
    >
      <Brand
        color={dark ? COLORS.onDark : COLORS.forest}
        descriptorColor={dark ? COLORS.onDarkMuted : COLORS.muted}
        markColor={dark ? COLORS.highlight : COLORS.forest}
        size={0.86}
      />
      <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
        <span
          style={{
            fontFamily: FONTS.body,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.18em",
            color: dark ? COLORS.onDarkMuted : COLORS.muted,
          }}
        >
          PORTLAND, OR
        </span>
        <span
          style={{
            width: 28,
            height: 1,
            backgroundColor: dark ? COLORS.onDarkLine : COLORS.line,
          }}
        />
        <SectionTag index={index} label={label} color={dark ? COLORS.onDark : COLORS.ink} />
      </div>
    </div>
  );
};
