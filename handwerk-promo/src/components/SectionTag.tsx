import type { CSSProperties, FC } from "react";
import { COLORS, FONTS } from "../theme";

type Props = {
  children: React.ReactNode;
  color?: string;
  style?: CSSProperties;
};

export const SectionTag: FC<Props> = ({
  children,
  color = COLORS.red,
  style,
}) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        color,
        fontFamily: FONTS.body,
        fontSize: 11,
        fontWeight: 640,
        letterSpacing: "0.22em",
        lineHeight: 1,
        textTransform: "uppercase",
        ...style,
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          backgroundColor: color,
          flex: "none",
        }}
      />
      <span>{children}</span>
    </div>
  );
};
