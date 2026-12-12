import type { FC } from "react";
import { ArchMark } from "./ArchMark";
import { COLORS, FONTS } from "../theme";

export const Brand: FC<{
  color?: string;
  descriptorColor?: string;
  markColor?: string;
  size?: number;
}> = ({
  color = COLORS.forest,
  descriptorColor = COLORS.muted,
  markColor,
  size = 1,
}) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 * size }}>
      <ArchMark size={27 * size} color={markColor ?? color} strokeWidth={1.6} />
      <div style={{ display: "flex", flexDirection: "column", gap: 2 * size }}>
        <span
          style={{
            fontFamily: FONTS.display,
            fontSize: 25 * size,
            fontWeight: 500,
            letterSpacing: "-0.045em",
            lineHeight: 1,
            color,
          }}
        >
          hemma
        </span>
        <span
          style={{
            fontFamily: FONTS.body,
            fontSize: 7.5 * size,
            fontWeight: 700,
            letterSpacing: "0.19em",
            textTransform: "uppercase",
            lineHeight: 1.4,
            color: descriptorColor,
          }}
        >
          Handcraft &amp; home repair
        </span>
      </div>
    </div>
  );
};
