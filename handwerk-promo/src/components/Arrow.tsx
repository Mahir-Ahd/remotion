import type { CSSProperties, FC } from "react";

type Props = {
  size?: number;
  color?: string;
  strokeWidth?: number;
  style?: CSSProperties;
};

export const Arrow: FC<Props> = ({
  size = 16,
  color = "currentColor",
  strokeWidth = 1.6,
  style,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={{ display: "block", flex: "none", ...style }}
      aria-hidden
    >
      <path
        d="M5 19 19 5M9 5h10v10"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
};
