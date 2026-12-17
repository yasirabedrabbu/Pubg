import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {Captions} from './Captions';
import {Cta} from './Cta';
import {ReelData} from './data';
import {Story} from './scenes/Story';

export const Reel = ({data}: {data: ReelData}) => (
  <AbsoluteFill>
    <Story id={data.id} cues={data.cues} />
    <Audio src={staticFile(`${data.id}/${data.id}.wav`)} />
    <Captions cues={data.cues} />
    <Cta id={data.id} frames={data.frames} />
  </AbsoluteFill>
);