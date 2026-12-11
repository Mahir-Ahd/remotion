import type { CSSProperties, FC } from "react";
import { COLORS, FONTS, mixHex } from "../theme";

type Props = {
  text: string;
  fontSize: number;
  color?: string;
  depthColor?: string;
  depthColorLight?: string;
  depth?: number;
  layers?: number;
  letterSpacing?: string;
  lineHeight?: number;
  weight?: number;
  style?: CSSProperties;
};

/**
 * A headline line built from stacked text layers in CSS 3D space.
 * The layers form real side walls, so the type keeps its depth
 * while the camera rotates.
 */
export const ExtrudedLine: FC<Props> = ({
  text,
  fontSize,
  color = COLORS.white,
  depthColor = "#2a2a2e",
  depthColorLight = "#5b5b62",
  depth = 2.4,
  layers = 12,
  letterSpacing = "-0.055em",
  lineHeight = 0.86,
  weight = 800,
  style,
}) => {
  const typeStyle: CSSProperties = {
    position: "absolute",
    top: 0,
    left: 0,
    fontFamily: FONTS.display,
    fontSize,
    fontWeight: weight,
    letterSpacing,
    lineHeight,
    whiteSpace: "nowrap",
    textTransform: "uppercase",
    transformStyle: "preserve-3d",
  };

  return (
    <div
      style={{
        position: "relative",
        width: "fit-content",
        height: fontSize * lineHeight,
        transformStyle: "preserve-3d",
        ...style,
      }}
    >
      {Array.from({ length: layers }).map((_, index) => {
        const shade = mixHex(
          depthColor,
          depthColorLight,
          index / Math.max(layers - 1, 1),
        );

        return (
          <div
            key={index}
            aria-hidden
            style={{
              ...typeStyle,
              color: shade,
              transform: `translateZ(${-(layers - index) * depth}px)`,
            }}
          >
            {text}
          </div>
        );
      })}
      <div
        style={{
          ...typeStyle,
          color,
          transform: "translateZ(0.01px)",
        }}
      >
        {text}
      </div>
    </div>
  );
};
