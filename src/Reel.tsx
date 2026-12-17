import {AbsoluteFill, Audio, staticFile, useVideoConfig} from 'remotion';
import {Captions} from './Captions';
import {Cta} from './Cta';
import {ReelData} from './data';
import {Outro} from './Outro';
import {Story} from './scenes/Story';

export const Reel = ({data}: {data: ReelData}) => {
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill>
      <Story id={data.id} cues={data.cues} />
      <Audio src={staticFile(`${data.id}/${data.id}.mp3`)} />
      <Captions cues={data.cues} />
      <Cta id={data.id} frames={data.frames} />
      <Outro id={data.id} frames={data.frames} vertical={height > width} />
    </AbsoluteFill>
  );
};
