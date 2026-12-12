import { Audio } from "@remotion/media";
import type { FC } from "react";
import {
  AbsoluteFill,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { ArchSweep } from "./components/ArchSweep";
import { Grain } from "./components/Grain";
import { Vignette } from "./components/Vignette";
import { About } from "./scenes/About";
import { Hero } from "./scenes/Hero";
import { Intro } from "./scenes/Intro";
import { Outro } from "./scenes/Outro";
import { Services } from "./scenes/Services";
import { Work } from "./scenes/Work";
import { COLORS, FONTS } from "./theme";

export const HemmaPromo: FC = () => {
  const frame = useCurrentFrame();
  const darkScene =
    (frame >= 336 && frame < 516) || (frame >= 696 && frame < 816);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.cream,
        color: COLORS.ink,
        fontFamily: FONTS.body,
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile("audio/score.wav")} volume={0.82} />

      <Sequence from={0} durationInFrames={96}>
        <Intro />
      </Sequence>

      <Sequence from={96} durationInFrames={240}>
        <Hero />
      </Sequence>

      <Sequence from={336} durationInFrames={180}>
        <About />
      </Sequence>

      <Sequence from={516} durationInFrames={180}>
        <Services />
      </Sequence>

      <Sequence from={696} durationInFrames={120}>
        <Work />
      </Sequence>

      <Sequence from={816} durationInFrames={84}>
        <Outro />
      </Sequence>

      <ArchSweep at={96} index="02" />
      <ArchSweep at={336} index="03" />
      <ArchSweep at={516} index="04" />
      <ArchSweep at={696} index="05" />
      <ArchSweep at={816} index="06" />

      <Vignette tone={darkScene ? "dark" : "light"} strength={darkScene ? 0.85 : 0.5} />
      <Grain opacity={0.055} />
    </AbsoluteFill>
  );
};
