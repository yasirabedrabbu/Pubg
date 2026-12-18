import React from 'react';
import {AbsoluteFill, Freeze} from 'remotion';
import {BRAND_BN, BrandLogo} from './Brand';
import {ReelData} from './data';
import {Story} from './scenes/Story';
import {theme} from './theme';

const INK = '#241610';
const FONT = theme.font;

const coverFont = (text: string, base: number) => {
  const len = [...text].length;
  if (len <= 16) return base;
  if (len <= 24) return Math.round(base * 0.81);
  if (len <= 32) return Math.round(base * 0.65);
  return Math.round(base * 0.54);
};

const subFont = (text: string, base: number) => {
  const len = [...text].length;
  if (len <= 22) return base;
  if (len <= 32) return Math.round(base * 0.82);
  return Math.round(base * 0.7);
};

const BrandBadge: React.FC<{size: number; name: number; tag: number; pad: string}> = ({size, name, tag, pad}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: size * 0.16,
      background: 'rgba(12,18,40,0.92)',
      border: '4px solid #f3c64a',
      borderRadius: 999,
      padding: pad,
      boxShadow: '0 6px 0 rgba(0,0,0,0.3)',
      width: 'fit-content',
    }}
  >
    <BrandLogo size={size} uid="thumb" />
    <div style={{display: 'flex', flexDirection: 'column', lineHeight: 1.05}}>
      <span style={{fontFamily: FONT, fontWeight: 800, fontSize: name, color: '#ffe27a', whiteSpace: 'nowrap'}}>
        {BRAND_BN}
      </span>
      <span style={{fontFamily: FONT, fontWeight: 600, fontSize: tag, color: '#dfe8ff', whiteSpace: 'nowrap'}}>
        গল্পে গল্পে শিখি
      </span>
    </div>
  </div>
);

export type ThumbReelProps = {
  id: string;
  frame: number;
  cover: string;
  coverSub: string;
  episode: string;
  data?: ReelData;
};

// 1080x1920 Shorts/Reels cover: frozen story frame (no captions/HUD) + big title card.
export const ThumbReel: React.FC<ThumbReelProps> = ({frame, cover, coverSub, episode, data}) => {
  if (!data) return null;
  const f = Math.max(0, Math.min(data.frames - 1, Math.round(frame)));
  return (
    <AbsoluteFill style={{background: '#f3d9b0', overflow: 'hidden'}}>
      <Freeze frame={f}>
        <Story id={data.id} cues={data.cues} />
      </Freeze>
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(10,14,34,0.5) 0%, rgba(10,14,34,0) 20%, rgba(10,14,34,0) 40%, rgba(10,14,34,0.55) 64%, rgba(10,14,34,0.88) 100%)',
        }}
      />
      <div style={{position: 'absolute', left: 40, top: 66}}>
        <BrandBadge size={106} name={50} tag={26} pad="8px 38px 8px 10px" />
      </div>
      <div
        style={{
          position: 'absolute',
          right: 40,
          top: 82,
          background: '#1f3a63',
          border: '5px solid #f3c64a',
          borderRadius: 999,
          padding: '10px 28px 15px',
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 34,
          color: '#ffe27a',
          boxShadow: '0 6px 0 rgba(0,0,0,0.3)',
          whiteSpace: 'nowrap',
        }}
      >
        {episode}
      </div>

      <div
        style={{
          position: 'absolute',
          left: 44,
          right: 44,
          bottom: 92,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <div
          style={{
            transform: 'rotate(-1.4deg)',
            background: '#fff6df',
            border: `10px solid ${INK}`,
            borderRadius: 58,
            boxShadow: '0 16px 0 rgba(0,0,0,0.34)',
            padding: '26px 44px 32px',
            textAlign: 'center',
            maxWidth: 980,
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: coverFont(cover, 104),
              lineHeight: 1.28,
              color: INK,
            }}
          >
            {cover}
          </div>
        </div>
        {coverSub ? (
          <div
            style={{
              background: '#ffc42e',
              border: `7px solid ${INK}`,
              borderRadius: 999,
              padding: '12px 38px 18px',
              boxShadow: '0 10px 0 rgba(0,0,0,0.3)',
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: subFont(coverSub, 58),
              color: INK,
              textAlign: 'center',
              maxWidth: 980,
            }}
          >
            {coverSub}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

export type ThumbLongProps = {
  reelId: string;
  frame: number;
  cover: string;
  coverSub: string;
  episode: string;
  data?: ReelData;
};

// 1280x720 YouTube thumbnail: frozen horizontal story frame + left title block.
export const ThumbLong: React.FC<ThumbLongProps> = ({frame, cover, coverSub, episode, data}) => {
  if (!data) return null;
  const f = Math.max(0, Math.min(data.frames - 1, Math.round(frame)));
  return (
    <AbsoluteFill style={{background: '#f3d9b0', overflow: 'hidden'}}>
      <Freeze frame={f}>
        <Story id={data.id} cues={data.cues} />
      </Freeze>
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(90deg, rgba(10,14,34,0.92) 0%, rgba(10,14,34,0.74) 36%, rgba(10,14,34,0.18) 62%, rgba(10,14,34,0) 80%)',
        }}
      />
      <div style={{position: 'absolute', left: 48, top: 40}}>
        <BrandBadge size={82} name={40} tag={22} pad="6px 30px 6px 8px" />
      </div>
      <div style={{position: 'absolute', left: 52, bottom: 46, width: 800, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start'}}>
        <div
          style={{
            transform: 'rotate(-1deg)',
            background: '#fff6df',
            border: `8px solid ${INK}`,
            borderRadius: 44,
            boxShadow: '0 12px 0 rgba(0,0,0,0.34)',
            padding: '18px 34px 24px',
            maxWidth: 800,
            boxSizing: 'border-box',
          }}
        >
          <div style={{fontFamily: FONT, fontWeight: 800, fontSize: coverFont(cover, 74), lineHeight: 1.25, color: INK}}>
            {cover}
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          {coverSub ? (
            <div
              style={{
                background: '#ffc42e',
                border: `6px solid ${INK}`,
                borderRadius: 999,
                padding: '8px 30px 13px',
                boxShadow: '0 8px 0 rgba(0,0,0,0.3)',
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: subFont(coverSub, 40),
                color: INK,
                whiteSpace: 'nowrap',
              }}
            >
              {coverSub}
            </div>
          ) : null}
          <div
            style={{
              background: '#c4333a',
              border: `6px solid ${INK}`,
              borderRadius: 999,
              padding: '8px 26px 12px',
              boxShadow: '0 8px 0 rgba(0,0,0,0.3)',
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 32,
              color: '#fffaf0',
              whiteSpace: 'nowrap',
            }}
          >
            {episode}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
