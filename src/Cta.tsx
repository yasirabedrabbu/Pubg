import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND_BN, BrandLogo} from './Brand';
import {IconArrowRight, IconFollow, IconLike} from './icons';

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
    position: 'absolute', display: 'inline-flex', alignItems: 'center', gap: 10,
    fontFamily: BN, fontWeight: 800, color: '#fffaf0', lineHeight: 1.1,
    background: '#c4333a', border: `4px solid ${INK}`, borderRadius: 999,
    padding: vertical ? '10px 28px 12px 22px' : '8px 24px 10px 20px', fontSize: vertical ? 34 : 30,
    boxShadow: '0 6px 0 rgba(0,0,0,0.25)', letterSpacing: 0.2,
  };
  const likeBadge = vertical ? 150 : 120;

  return (
    <>
      {/* Brand badge (logo + গল্প জোনাকি) + Follow pill, top-left, outside bottom 15% & right 12% */}
      {vertical ? (
        <>
          <div style={{
            position: 'absolute', left: 40, top: 84, display: 'flex', alignItems: 'center', gap: 16,
            background: 'rgba(12,18,40,0.88)', border: '4px solid #f3c64a', borderRadius: 999,
            padding: '8px 34px 8px 10px', boxShadow: '0 6px 0 rgba(0,0,0,0.28)',
          }}>
            <BrandLogo size={92} uid="hdr" />
            <div style={{display: 'flex', flexDirection: 'column', lineHeight: 1.05}}>
              <span style={{fontFamily: BN, fontWeight: 800, fontSize: 46, color: '#ffe27a', whiteSpace: 'nowrap'}}>{BRAND_BN}</span>
              <span style={{fontFamily: BN, fontWeight: 600, fontSize: 24, color: '#dfe8ff', letterSpacing: 0.6}}>গল্পে গল্পে শিখি</span>
            </div>
          </div>
          {!end && (
            <div style={{...box, left: 48, top: 224, background: '#c4333a'}}>
              <IconFollow size={34} color="#ffd76a" strokeWidth={2.2} />
              <span style={{color: '#ffd76a'}}>Follow</span>
              <IconArrowRight size={30} color="#fffaf0" strokeWidth={2.4} />
              <span>{n < 10 ? 'পরের Reel' : 'পর্ব ০২'}</span>
            </div>
          )}
        </>
      ) : (
        <div style={{
          position: 'absolute', left: 40, top: 36, display: 'flex', alignItems: 'center', gap: 14,
          background: 'rgba(12,18,40,0.88)', border: '4px solid #f3c64a', borderRadius: 999,
          padding: '6px 30px 6px 8px', boxShadow: '0 6px 0 rgba(0,0,0,0.28)',
        }}>
          <BrandLogo size={72} uid="hdr" />
          <span style={{fontFamily: BN, fontWeight: 800, fontSize: 38, color: '#ffe27a', whiteSpace: 'nowrap'}}>{BRAND_BN}</span>
        </div>
      )}
      {like && (
        <div
          style={{
            position: 'absolute', right: vertical ? 160 : 180, top: vertical ? 330 : 120,
            width: likeBadge, height: likeBadge, borderRadius: '50%',
            background: '#e4572e', border: `7px solid ${INK}`,
            boxShadow: '0 8px 0 rgba(0,0,0,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transform: `scale(${pop}) rotate(-8deg)`,
          }}
        >
          <IconLike size={likeBadge * 0.6} color="#fffaf0" strokeWidth={2.2} />
        </div>
      )}
    </>
  );
};
