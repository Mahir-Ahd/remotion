import { Audio } from "@remotion/media";
import type { FC } from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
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
      <Audio src={staticFile("audio/score.wav")} volume={0.9} />

      <Sequence from={0} durationInFrames={84}>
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
    </AbsoluteFill>
  );
};
