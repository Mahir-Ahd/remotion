import type { FC } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

export const Grain: FC<{ opacity?: number }> = ({ opacity = 0.06 }) => {
  const frame = useCurrentFrame();
  const x = (frame * 43) % 280;
  const y = (frame * 67) % 280;

  return (
    <AbsoluteFill
      style={{
        zIndex: 82,
        pointerEvents: "none",
        opacity,
        mixBlendMode: "overlay",
        backgroundImage:
          'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27280%27 height=%27280%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.8%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3CfeColorMatrix type=%27saturate%27 values=%270%27/%3E%3C/filter%3E%3Crect width=%27280%27 height=%27280%27 filter=%27url(%23n)%27 opacity=%270.62%27/%3E%3C/svg%3E")',
        backgroundSize: "280px 280px",
        backgroundPosition: `${x}px ${y}px`,
      }}
    />
  );
};
