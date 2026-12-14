import { Audio } from "@remotion/media";
import type { FC } from "react";
import { Sequence, staticFile, useCurrentFrame } from "remotion";
import { gainForCue, SFX_CUES, type SfxCue } from "./cues";
import { musicVolume } from "./volume";

/**
 * Every cue is a Sequence starting on an exact composition frame. The
 * CueAudio child therefore receives a local frame from useCurrentFrame()
 * and applies its own smooth in/out envelope before passing a numeric
 * volume to Remotion's Audio component.
 */
const CueAudio: FC<{ cue: SfxCue }> = ({ cue }) => {
  const frame = useCurrentFrame();
  const volume = gainForCue(frame, cue);

  return (
    <Audio
      src={staticFile(`audio/sfx/${cue.asset}.wav`)}
      volume={volume}
    />
  );
};

export const Soundscape: FC = () => {
  const frame = useCurrentFrame();

  return (
    <>
      <Audio
        src={staticFile("audio/music.wav")}
        volume={musicVolume(frame)}
      />

      {SFX_CUES.map((cue, index) => (
        <Sequence
          key={`${cue.frame}-${cue.asset}-${index}`}
          from={cue.frame}
          durationInFrames={cue.durationInFrames}
          layout="none"
        >
          <CueAudio cue={cue} />
        </Sequence>
      ))}
    </>
  );
};
