import type { FC } from "react";
import { COLORS } from "../theme";

export const Arrow: FC<{
  size?: number;
  color?: string;
  direction?: "ne" | "e";
}> = ({ size = 18, color = COLORS.forest, direction = "ne" }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      style={{
        transform: direction === "e" ? "rotate(0deg)" : "rotate(0deg)",
        flexShrink: 0,
      }}
    >
      {direction === "ne" ? (
        <>
          <path d="M4 14L14 4" stroke={color} strokeWidth="1.4" />
          <path d="M6 4H14V12" stroke={color} strokeWidth="1.4" />
        </>
      ) : (
        <>
          <path d="M2 9H15" stroke={color} strokeWidth="1.4" />
          <path d="M10 4L15 9L10 14" stroke={color} strokeWidth="1.4" />
        </>
      )}
    </svg>
  );
};
