import type { FC } from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame } from "remotion";
import { Soundscape } from "./audio/Soundscape";
import { Grain } from "./components/Grain";
import { RedSweep } from "./components/RedSweep";
import { Vignette } from "./components/Vignette";
import { Hero } from "./scenes/Hero";
import { Intro } from "./scenes/Intro";
import { Outro } from "./scenes/Outro";
import { Process } from "./scenes/Process";
import { Services } from "./scenes/Services";
import { Work } from "./scenes/Work";
import { COLORS, FONTS } from "./theme";

/**
 * A quiet fade to black over the last 0.6 seconds gives the final CTA and
 * the audio tail a clean, cinematic landing without touching the layout.
 */
const FinalFade: FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [882, 900], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  return (
    <AbsoluteFill
      style={{
        zIndex: 80,
        pointerEvents: "none",
        backgroundColor: COLORS.black,
        opacity,
      }}
    />
  );
};

export const HandwerkPromo: FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.black,
        color: COLORS.white,
        fontFamily: FONTS.body,
        overflow: "hidden",
      }}
    >
      <Soundscape />

      <Sequence durationInFrames={84}>
        <Intro />
      </Sequence>

      <Sequence from={84} durationInFrames={258}>
        <Hero />
      </Sequence>

      <Sequence from={342} durationInFrames={174}>
        <Services />
      </Sequence>

      <Sequence from={516} durationInFrames={186}>
        <Work />
      </Sequence>

      <Sequence from={702} durationInFrames={114}>
        <Process />
      </Sequence>

      <Sequence from={816} durationInFrames={84}>
        <Outro />
      </Sequence>

      <RedSweep at={84} direction="up" />
      <RedSweep at={342} direction="down" />
      <RedSweep at={516} direction="up" />
      <RedSweep at={702} direction="down" />
      <RedSweep at={816} direction="up" />

      <Vignette />
      <Grain />
      <FinalFade />
    </AbsoluteFill>
  );
};
