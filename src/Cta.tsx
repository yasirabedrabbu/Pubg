import {spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const Cta = ({id, frames}: {id: string; frames: number}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const n = Number(id.slice(4));
  const vertical = height > width;
  const end = frame > frames - 2 * fps;
  const like = frame > 8 * fps && frame < 10 * fps;
  const pop = spring({frame: frame - 8 * fps, fps});
  const box = {position: 'absolute' as const, fontFamily: 'Hind Siliguri', fontWeight: 700,
    color: '#fff', background: '#e4572e', borderRadius: 40, padding: '10px 28px', fontSize: 36};
  const bn = (v: number) => v.toLocaleString('bn-BD');

  return (
    <>
      {vertical && <div style={{...box, left: 60, bottom: 310}}>Follow ➜ {n < 10 ? 'পরের Reel' : 'পর্ব ০২'}</div>}
      {like && <div style={{position: 'absolute', right: 180, top: 260, fontSize: 130, transform: `scale(${pop})`}}>👍</div>}
      {end && <div style={{...box, left: 60, top: 180, background: '#222b45'}}>
        {n < 10 ? `পর্ব ০১ | Reel ${bn(n)}/১০` : 'চলবে… পর্ব ০২ খুব শীঘ্রই'}
      </div>}
    </>
  );
};