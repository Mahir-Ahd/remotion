import type { FC } from "react";
import { Composition } from "remotion";
import { HemmaPromo } from "./Composition";
import "./fonts";

export const RemotionRoot: FC = () => {
  return (
    <Composition
      id="HemmaPromo"
      component={HemmaPromo}
      durationInFrames={900}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
