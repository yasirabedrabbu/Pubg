import {loadFont} from '@remotion/google-fonts/NotoSansBengali';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Cue} from './data';

const {fontFamily} = loadFont('normal', {weights: ['700', '800'], subsets: ['bengali', 'latin']});
const FONT = `${fontFamily}, 'Noto Sans Bengali', 'Hind Siliguri', 'Nirmala UI', sans-serif`;

// key words that get the yellow highlight (like the reference reels)
const KEY = /^(Chicken|Dinner|Winner|Follow|Subscribe|Like|Comment|মাইক|কমেন্ট|বাজার|গেম|ভুল|স্বপ্ন|ভাড়া|টাকা|পিকনিক|কোচিং|ব্যথা|আব্বু|তানিয়া|বাচ্চু|সজীব|রায়হান|শিরিন|মতিন|রিফাত|মিতু|কাশেম|কামাল|আমেনা)/;

const pickHighlight = (words: string[]) => {
  const hit = words.findIndex((w) => KEY.test(w.replace(/[?!,."-“”]/g, '')));
  if (hit >= 0) return hit;
  let best = 0;
  words.forEach((w, i) => { if (w.replace(/[?!,."-“”]/g, '').length > words[best].replace(/[?!,."-“”]/g, '').length) best = i; });
  return best;
};

export const Captions = ({cues}: {cues: Cue[]}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = frame / fps;
  const cue = cues.find((c) => t >= c.start && t < c.end);
  if (!cue) return null;

  const vertical = height > width;
  const words = cue.text.split(/\s+/).filter(Boolean);
  const hi = pickHighlight(words);
  const pop = spring({frame: frame - Math.round(cue.start * fps), fps, config: {damping: 16, stiffness: 180}});
  const fadeOut = Math.min(1, Math.max(0, (cue.end - t) / 0.12));

  return (
    <div style={{
      position: 'absolute', left: 60, right: vertical ? 140 : 60,
      bottom: vertical ? 310 : 170, display: 'flex', justifyContent: 'center',
      opacity: fadeOut,
    }}>
      <div style={{
        fontFamily: FONT, fontWeight: 800, fontSize: vertical ? 58 : 46, lineHeight: 1.42,
        textAlign: 'center', color: '#fffaf0',
        background: 'rgba(20,18,18,0.86)',
        border: '3px solid rgba(255,220,140,0.18)',
        borderRadius: 40, padding: vertical ? '14px 36px 18px' : '10px 30px 12px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
        maxWidth: vertical ? 860 : 1100,
        transform: `scale(${0.86 + pop * 0.14})`,
        textShadow: '0 2px 0 rgba(0,0,0,0.35)',
      }}>
        {words.map((w, i) => (
          <span key={i} style={{color: i === hi ? '#ffc42e' : '#fffaf0'}}>{w}{i < words.length - 1 ? ' ' : ''}</span>
        ))}
      </div>
    </div>
  );
};
