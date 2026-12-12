import type { FC } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";

type Props = {
  size?: number;
  color?: string;
  progress?: number;
  strokeWidth?: number;
  className?: string;
};

/**
 * The Hemma arch monogram, drawn from the site's own mark.
 */
export const ArchMark: FC<Props> = ({
  size = 64,
  color = COLORS.forest,
  progress = 1,
  strokeWidth = 1.7,
  className,
}) => {
  const outer = interpolate(progress, [0, 0.72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const inner = interpolate(progress, [0.3, 0.9], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dot = interpolate(progress, [0.72, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg
      className={className}
      width={size}
      height={(size * 38) / 32}
      viewBox="0 0 32 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3 35V17.5C3 10.04 8.82 4 16 4s13 6.04 13 13.5V35"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={1 - outer}
      />
      <path
        d="M10.5 35V22.5C10.5 19.19 12.96 16.5 16 16.5s5.5 2.69 5.5 6V35"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={1 - inner}
        opacity={progress > 0.3 ? 1 : 0}
      />
      <circle cx="16" cy="26.5" r="1.6" fill={color} opacity={dot} />
    </svg>
  );
};

/**
 * A soft warm halo used behind heroes and lockups.
 */
export const Glow: FC<{
  x?: string;
  y?: string;
  size?: number;
  color?: string;
  opacity?: number;
}> = ({ x = "50%", y = "50%", size = 900, color = COLORS.highlight, opacity = 0.5 }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        transform: "translate(-50%, -50%)",
        borderRadius: "50%",
        background: `radial-gradient(circle, ${color} 0%, transparent 68%)`,
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

/**
 * A very slow drift helper for ambient background movement.
 */
export const useDrift = (speed = 0.004, amplitude = 10) => {
  const frame = useCurrentFrame();
  return Math.sin(frame * speed) * amplitude;
};
