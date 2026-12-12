import type { CSSProperties, FC } from "react";
import { COLORS, FONTS } from "../theme";

type Props = {
  size?: number;
  color?: string;
  accent?: string;
  style?: CSSProperties;
};

export const Mark: FC<Props> = ({
  size = 18,
  color = COLORS.white,
  accent = COLORS.red,
  style,
}) => {
  const square = Math.round(size * 0.58);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: size * 0.62,
        color,
        fontFamily: FONTS.display,
        fontSize: size,
        fontWeight: 800,
        letterSpacing: "0.025em",
        lineHeight: 1,
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      <span
        style={{
          width: square,
          height: square,
          backgroundColor: accent,
          flex: "none",
        }}
      />
      <span>Handwerk</span>
    </div>
  );
};
