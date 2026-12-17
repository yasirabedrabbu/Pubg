import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {BRAND_BN, BrandLogo} from './Brand';
import {IconComment, IconFollow, IconLike, IconSubscribe} from './icons';

const BN = `'Noto Sans Bengali', 'Hind Siliguri', 'Nirmala UI', sans-serif`;
const INK = '#241610';

const OUTRO_SECONDS = 3.4;
export const OUTRO_FRAMES = (fps: number) => Math.round(OUTRO_SECONDS * fps);

const Pill: React.FC<{
  icon: (p: {size: number; color: string}) => React.ReactNode;
  label: string;
  color: string;
  text: string;
  pop: number;
  size: number;
}> = ({icon, label, color, text, pop, size}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: size * 0.2,
      background: color,
      border: `${Math.max(3, Math.round(size * 0.09))}px solid ${INK}`,
      borderRadius: 999,
      padding: `${size * 0.26}px ${size * 0.5}px ${size * 0.32}px ${size * 0.38}px`,
      boxShadow: `0 ${size * 0.16}px 0 rgba(0,0,0,0.22)`,
      transform: `scale(${0.5 + pop * 0.5}) rotate(${(1 - pop) * (label === 'Like' ? -8 : 8)}deg)`,
      opacity: Math.min(1, pop * 1.6),
      boxSizing: 'border-box',
      minWidth: 0,
    }}
  >
    {icon({size: size * 0.92, color: text})}
    <span style={{fontFamily: BN, fontWeight: 800, fontSize: size * 0.74, color: text, lineHeight: 1.1, whiteSpace: 'nowrap'}}>{label}</span>
  </div>
);

export const Outro: React.FC<{id: string; frames: number; vertical: boolean}> = ({id, frames, vertical}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const start = frames - OUTRO_FRAMES(fps);
  if (frame < start) return null;
  const local = frame - start;
  const enter = spring({frame: local, fps, config: {damping: 13, stiffness: 130}});
  const cardPop = spring({frame: local, fps, config: {damping: 12, stiffness: 160}});
  const pops = [0, 6, 12, 18].map((d) => spring({frame: local - d, fps, config: {damping: 10, stiffness: 180}}));
  const back = interpolate(local, [0, fps * 0.3], [0, 1], {extrapolateRight: 'clamp'});
  const n = Number(id.slice(4));
  const bn = (v: number) => v.toLocaleString('bn-BD');
  const W = vertical ? 1080 : 1920;
  const H = vertical ? 1920 : 1080;
  // Safe zone: nothing inside bottom 15% and right 12%.
  const safeRight = Math.round(W * 0.12);
  const safeBottom = Math.round(H * 0.15);
  const boxLeft = vertical ? 40 : Math.round(W * 0.16);
  const boxW = W - boxLeft - (safeRight + (vertical ? 20 : 60));
  // মোবাইলে (৯:১৬) কার্ডটি কনটেন্টের সাথে মিলিয়ে বড় ফন্টে ভরা থাকে
  const boxTop = vertical ? 440 : 100;
  const boxBottom = H - safeBottom - (vertical ? 40 : 30);
  const u = vertical ? 1 : 0.78;
  const gap = (vertical ? 30 : 18) * u;
  const pillSize = vertical ? 68 : 64 * u;

  return (
    <div style={{position: 'absolute', inset: 0}}>
      {/* soft dark scrim so the outro card reads clearly */}
      <div style={{position: 'absolute', inset: 0, background: `rgba(10,14,34,${0.58 * back})`}} />
      <div
        style={{
          position: 'absolute',
          left: boxLeft,
          top: boxTop,
          width: boxW,
          height: boxBottom - boxTop,
          transform: `scale(${0.82 + cardPop * 0.18})`,
          opacity: Math.min(1, cardPop * 1.8),
          background: 'linear-gradient(180deg, #fff6df 0%, #ffe7b8 100%)',
          border: `${10 * u}px solid ${INK}`,
          borderRadius: 64 * u,
          boxShadow: '0 18px 0 rgba(0,0,0,0.28)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap,
          padding: `${30 * u}px ${34 * u}px`,
          boxSizing: 'border-box',
        }}
      >
        {/* brand row */}
        <div style={{display: 'flex', alignItems: 'center', gap: 22 * u}}>
          <BrandLogo size={vertical ? 200 : 132} />
          <div style={{display: 'flex', flexDirection: 'column', lineHeight: 1.05}}>
            <span style={{fontFamily: BN, fontWeight: 800, fontSize: 96 * u, color: '#1f3a63'}}>{BRAND_BN}</span>
            <span style={{fontFamily: BN, fontWeight: 700, fontSize: 44 * u, color: '#c4333a', marginTop: 8 * u}}>গল্পে গল্পে শিখি</span>
          </div>
        </div>

        <div style={{width: '88%', height: 6 * u, background: '#e7c98a', borderRadius: 6, margin: `${2 * u}px 0`}} />

        <div style={{fontFamily: BN, fontWeight: 800, fontSize: 60 * u, color: INK, textAlign: 'center', lineHeight: 1.32}}>
          গল্পটা ভালো লাগলে <span style={{color: '#c4333a'}}>Like</span> আর <span style={{color: '#1f7a5a'}}>Follow</span> করতে ভুলো না!
        </div>

        {/* CTA pills 2x2 */}
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 * u, marginTop: 6 * u, width: '100%'}}>
          <Pill icon={IconLike} label="Like" color="#e4572e" text="#fffaf0" pop={pops[0]} size={pillSize} />
          <Pill icon={IconComment} label="Comment" color="#f2c94c" text={INK} pop={pops[1]} size={pillSize} />
          <Pill icon={IconFollow} label="Follow" color="#1f7a5a" text="#fffaf0" pop={pops[2]} size={pillSize} />
          <Pill icon={IconSubscribe} label="Subscribe" color="#c4333a" text="#fffaf0" pop={pops[3]} size={pillSize} />
        </div>

        <div
          style={{
            fontFamily: BN,
            fontWeight: 800,
            fontSize: 46 * u,
            color: '#fffaf0',
            background: '#1f3a63',
            border: `${5 * u}px solid ${INK}`,
            borderRadius: 999,
            padding: `${10 * u}px ${34 * u}px ${14 * u}px`,
            marginTop: 6 * u,
            transform: `translateY(${(1 - enter) * 40}px)`,
            whiteSpace: 'nowrap',
          }}
        >
          {n < 10 ? `${BRAND_BN} • পর্ব ০১ | Reel ${bn(n)}/১০` : 'চলবে… পর্ব ০২ খুব শীঘ্রই'}
        </div>
      </div>
    </div>
  );
};
