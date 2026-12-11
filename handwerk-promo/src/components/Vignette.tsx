import type { FC } from "react";
import { AbsoluteFill } from "remotion";

export const Vignette: FC = () => {
  return (
    <>
      <AbsoluteFill
        style={{
          zIndex: 70,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 50% 47%, rgba(0,0,0,0) 42%, rgba(0,0,0,0.22) 72%, rgba(0,0,0,0.55) 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          zIndex: 71,
          pointerEvents: "none",
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.24) 0%, rgba(0,0,0,0) 12%, rgba(0,0,0,0) 82%, rgba(0,0,0,0.32) 100%)",
        }}
      />
    </>
  );
};
