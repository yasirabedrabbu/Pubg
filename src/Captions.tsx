import {loadFont} from '@remotion/google-fonts/HindSiliguri';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Cue} from './data';

const {fontFamily} = loadFont('normal', {weights: ['700'], subsets: ['bengali', 'latin']});

export const Captions = ({cues}: {cues: Cue[]}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = frame / fps;
  const cue = cues.find((c) => t >= c.start && t < c.end);
  if (!cue) return null;

  const vertical = height > width;
  const words = cue.text.split(' ');
  const progress = ((t - cue.start) / (cue.end - cue.start)) * words.join('').length;
  const pop = spring({frame: frame - Math.round(cue.start * fps), fps, config: {damping: 14}});
  let used = 0;

  return (
    <div style={{position: 'absolute', left: vertical ? 60 : 260, right: vertical ? 150 : 260,
      bottom: vertical ? 390 : 70, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily, fontWeight: 700, fontSize: vertical ? 56 : 48, lineHeight: 1.5,
        textAlign: 'center', background: 'rgba(12,14,24,.78)', borderRadius: 28,
        padding: '14px 30px', transform: `scale(${0.9 + pop * 0.1})`}}>
        {words.map((w, i) => {
          const from = used;
          used += w.length;
          return <span key={i} style={{color: progress >= from && progress < used ? '#ffd23f' : '#fff'}}>{w} </span>;
        })}
      </div>
    </div>
  );
};