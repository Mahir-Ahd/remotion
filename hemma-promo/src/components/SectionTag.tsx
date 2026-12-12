import type { FC } from "react";
import { COLORS, FONTS } from "../theme";

export const SectionTag: FC<{
  index: string;
  label: string;
  color?: string;
  accent?: string;
  align?: "left" | "right";
}> = ({
  index,
  label,
  color = COLORS.ink,
  accent = COLORS.accent,
  align = "left",
}) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        flexDirection: align === "right" ? "row-reverse" : "row",
      }}
    >
      <span
        style={{
          width: 5,
          height: 5,
          backgroundColor: accent,
          display: "block",
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontFamily: FONTS.body,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color,
          whiteSpace: "nowrap",
        }}
      >
        {index} — {label}
      </span>
    </div>
  );
};
