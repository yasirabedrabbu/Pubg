import {spring, useCurrentFrame, useVideoConfig} from 'remotion';

const BN = `'Noto Sans Bengali', 'Hind Siliguri', 'Nirmala UI', sans-serif`;
const INK = '#241610';

export const Cta = ({id, frames}: {id: string; frames: number}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const n = Number(id.slice(4));
  const vertical = height > width;
  const end = frame > frames - 2.2 * fps;
  const like = frame > 8 * fps && frame < 10 * fps;
  const pop = spring({frame: frame - 8 * fps, fps, config: {damping: 11}});
  const box: React.CSSProperties = {
    position: 'absolute', fontFamily: BN, fontWeight: 800, color: '#fffaf0',
    background: '#c4333a', border: `4px solid ${INK}`, borderRadius: 999,
    padding: vertical ? '10px 28px' : '8px 24px', fontSize: vertical ? 34 : 30,
    boxShadow: '0 6px 0 rgba(0,0,0,0.25)', letterSpacing: 0.2,
  };
  const bn = (v: number) => v.toLocaleString('bn-BD');

  return (
    <>
      {/* Follow badge top-left, outside bottom 15% & right 12% safe zones */}
      {vertical && (
        <div style={{...box, left: 48, top: 120}}>
          <span style={{color: '#ffd76a'}}>Follow</span> ➜ {n < 10 ? 'পরের Reel' : 'পর্ব ০২'}
        </div>
      )}
      {like && (
        <div style={{position: 'absolute', right: vertical ? 160 : 180, top: vertical ? 300 : 120, fontSize: vertical ? 120 : 96, transform: `scale(${pop})`}}>
          👍
        </div>
      )}
      {end && (
        <div style={{...box, left: 48, top: vertical ? 200 : 90, background: '#1f3a63'}}>
          {n < 10 ? `পর্ব ০১ | Reel ${bn(n)}/১০` : 'চলবে… পর্ব ০২ খুব শীঘ্রই'}
        </div>
      )}
    </>
  );
};
