import {useAudioData} from '@remotion/media-utils';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {EMO, blendEmo} from '../art/emotion';
import {mouthParams} from '../art/mouth';
import {Cue} from '../data';
import {Emotion} from '../types';
import {Backdrop, FLOOR, Place} from '../toon/Backdrop';
import {ToonCharacter} from '../toon/ToonCharacter';
import {FLAG_PROP, TOON} from '../toon/spec';

// [cue, place, actors, fx]  actor = "name x emotion flags"
// flags: t=talking, s=sit, p=phone, b=bag, c=chai, n=khata, m=taka
type S = [number, Place, string[], string?];

const R: Record<string, S[]> = {
  reel01: [
    [0, 'kitchen', ['shirin 540 angry t'], 'tray'],
    [2, 'living', ['rayhan 460 serious tsp']],
    [3, 'living', ['rayhan 320 worry sp', 'mitu 780 sarcastic t']],
    [4, 'living', ['rayhan 320 shock tsp', 'mitu 780 laugh']],
    [5, 'living', ['matin 320 sarcastic t', 'rifat 780 excited'], 'cape'],
    [6, 'living', ['rayhan 540 excited tp'], 'win'],
    [7, 'living', ['shirin 320 serious tb', 'rayhan 780 sad']],
    [8, 'living', ['rayhan 540 happy tb']],
    [9, 'bazar', ['rayhan 540 shock b'], 'দাম বেড়েছে!'],
  ],
  reel02: [
    [0, 'office', ['kamal 320 angry t', 'sajib 780 worry']],
    [1, 'office', ['kamal 320 serious', 'sajib 780 warm t']],
    [3, 'office', ['kamal 320 serious t', 'sajib 780 neutral']],
    [4, 'office', ['bacchu 320 happy t', 'sajib 780 neutral']],
    [5, 'office', ['bacchu 320 neutral', 'sajib 780 serious t']],
    [6, 'office', ['bacchu 320 warm t', 'sajib 780 neutral']],
    [7, 'canteen', ['tania 540 mystery c']],
  ],
  reel03: [
    [0, 'canteen', ['tania 320 sarcastic tc', 'sajib 780 shock']],
    [1, 'canteen', ['tania 320 neutral c', 'sajib 780 serious t']],
    [2, 'canteen', ['tania 320 warm tc', 'sajib 780 neutral']],
    [3, 'canteen', ['tania 320 happy c', 'sajib 780 happy t']],
    [4, 'canteen', ['tania 320 warm tc', 'sajib 780 warm']],
    [5, 'canteen', ['sajib 540 comic t']],
    [6, 'canteen', ['sajib 540 worry p'], 'Missed call: আব্বু'],
  ],
  reel04: [
    [0, 'living', ['kashem 320 serious t', 'matin 780 shock']],
    [1, 'living', ['matin 320 worry t', 'shirin 780 worry n']],
    [2, 'living', ['mitu 320 sad t', 'shirin 780 worry n']],
    [3, 'living', ['rifat 320 sad t', 'shirin 780 sad']],
    [4, 'living', ['rifat 320 sad', 'shirin 780 sad t']],
    [5, 'living', ['rifat 320 warm m', 'shirin 780 cry'], '৳৮০'],
    [6, 'living', ['shirin 540 warm t']],
  ],
  reel05: [
    [0, 'living', ['mitu 320 angry t', 'rayhan 780 shock sp']],
    [1, 'living', ['matin 540 shock t'], 'ধুম! ধুম!'],
    [2, 'kitchen', ['amena 320 happy t', 'rayhan 780 worry']],
    [3, 'living', ['mitu 540 shock sp'], 'স্যার: Chicken Dinner?'],
    [4, 'living', ['rayhan 320 sad t', 'shirin 780 serious']],
    [5, 'living', ['mitu 540 sarcastic t']],
    [6, 'rain', ['sajib 540 worry b']],
  ],
  reel06: [
    [0, 'rain', ['tania 320 happy tc', 'sajib 780 shock']],
    [1, 'rain', ['tania 320 warm n', 'sajib 780 shock t']],
    [2, 'rain', ['tania 320 warm tn', 'sajib 780 neutral']],
    [3, 'rain', ['tania 320 sad', 'sajib 780 sad tn']],
    [4, 'rain', ['tania 320 warm t', 'sajib 780 warm n']],
    [5, 'rain', ['sajib 540 warm n'], 'আমার ছোট ব্যবসা'],
    [6, 'office', ['kamal 540 angry'], 'লাল ফাইল'],
  ],
  reel07: [
    [0, 'office', ['kamal 320 angry t', 'sajib 780 worry']],
    [1, 'office', ['kamal 320 serious', 'sajib 780 serious t']],
    [3, 'office', ['bacchu 320 worry t', 'sajib 780 neutral']],
    [4, 'office', ['bacchu 320 worry', 'sajib 780 serious t']],
    [5, 'office', ['kamal 320 neutral t', 'bacchu 780 worry']],
    [6, 'office', ['bacchu 320 sad t', 'sajib 780 neutral']],
    [7, 'office', ['bacchu 320 sad', 'sajib 780 warm t']],
    [8, 'canteen', ['tania 540 worry'], 'কী শুনেছিল?'],
  ],
  reel08: [
    [0, 'owner', ['sajib 320 warm t', 'kashem 780 neutral']],
    [1, 'owner', ['sajib 320 neutral', 'kashem 780 sad t']],
    [2, 'owner', ['sajib 320 serious t', 'kashem 780 neutral']],
    [3, 'owner', ['sajib 320 worry', 'kashem 780 worry t']],
    [4, 'owner', ['kashem 540 worry'], 'ক্রয় প্রস্তাব'],
  ],
  reel09: [
    [0, 'living', ['shirin 540 sad tm'], '৳৫০০'],
    [1, 'living', ['rifat 320 sad t', 'amena 780 neutral']],
    [2, 'living', ['rifat 320 shock', 'amena 780 sarcastic t']],
    [3, 'night', ['sajib 320 sad t', 'matin 780 warm']],
    [4, 'night', ['sajib 320 sad', 'matin 780 warm t']],
    [5, 'living', ['amena 320 warm tm', 'shirin 780 shock']],
    [6, 'living', ['matin 220 warm', 'amena 540 happy m', 'shirin 850 warm']],
  ],
  reel10: [
    [0, 'night', ['sajib 540 shock p'], 'তুমি নাকি নাম বলে দিয়েছ?'],
    [1, 'night', ['sajib 540 sad tp']],
    [2, 'owner', ['kashem 320 sad tp', 'sajib 780 shock']],
    [3, 'night', ['sajib 540 worry']],
    [4, 'living', ['sajib 540 serious t']],
  ],
};

const INK = '#241610';
const ink = {stroke: INK, strokeWidth: 8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

export const Story = ({id, cues}: {id: string; cues: Cue[]}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const audio = useAudioData(staticFile(`${id}/${id}.wav`));
  const t = frame / fps;
  const vertical = height > width;
  const shots = R[id] ?? R.reel01;
  const startOf = (s: S) => (s[0] === 0 ? 0 : cues[s[0]]?.start ?? Infinity);
  const shot = [...shots].reverse().find((s) => t >= startOf(s)) ?? shots[0];
  const [cue, place, actors, fx] = shot;
  const since = frame - Math.round(startOf(shot) * fps);
  const enter = spring({frame: since, fps, config: {damping: 15, stiffness: 120}});
  const speaking = cues.some((c) => t >= c.start && t < c.end);
  const prev = shots[shots.indexOf(shot) - 1];
  const placeChanged = !!prev && prev[1] !== place;
  const walkK = placeChanged ? Math.min(1, since / (fps * 0.75)) : 1;

  const speaker = actors.find((a) => a.split(' ')[3]?.includes('t'));
  const speakerX = speaker ? +speaker.split(' ')[1] : 540;
  const solo = actors.length === 1;
  const baseZoom = vertical ? (solo ? 1.08 : 1.02) : solo ? 1.04 : 1.0;
  const push = interpolate(since, [0, Math.max(1, 4 * fps)], [0, 0.07], {extrapolateRight: 'clamp'});
  const panX = actors.length > 1 ? (speakerX - 540) * 0.07 * enter : 0;
  const zoom = baseZoom + push;
  const shakeK = actors.some((a) => a.includes(' shock') || a.includes(' laugh')) ? Math.sin(t * 42) * (actors.some((a) => a.includes(' shock')) ? 5 : 3) * enter : 0;

  const level = (at: number) => {
    if (!audio) return 0;
    const i = Math.max(0, Math.floor(at * audio.sampleRate));
    const part = audio.channelWaveforms[0].slice(i, i + Math.floor(audio.sampleRate / 30));
    if (!part.length) return 0;
    return Math.sqrt(part.reduce((s, v) => s + v * v, 0) / part.length);
  };
  const shapeFor = (v: number) => (v < 0.02 ? 'X' : v < 0.07 ? 'B' : v < 0.15 ? 'C' : 'D');

  const viewBox = vertical ? '0 0 1080 1920' : '-420 460 1920 1080';
  const cx = vertical ? 540 : 540;
  const cy = vertical ? 980 : 990;
  const bannerY = vertical ? 300 : 640;
  const charScale = vertical ? (solo ? 0.7 : 0.64) : solo ? 0.68 : 0.62;

  return (
    <AbsoluteFill style={{background: '#f3d9b0'}}>
      <svg width={width} height={height} viewBox={viewBox}>
        <g transform={`translate(${cx + shakeK} ${cy}) scale(${zoom}) translate(${-cx - panX} ${-cy})`}>
          <Backdrop place={place} t={t} />

          {actors.map((line, i) => {
            const [who, x, mood, flags = ''] = line.split(' ');
            const spec = TOON[who] ?? TOON.rayhan;
            const emotion = (mood as Emotion) in EMO ? (mood as Emotion) : 'neutral';
            const talk = flags.includes('t') && speaking;
            const m = talk
              ? {cur: shapeFor(level(t)), prev: shapeFor(level(t - 0.05)), since: 0.03}
              : {cur: 'X', prev: 'X', since: 1};
            const itemChar = [...flags].find((f) => FLAG_PROP[f]);
            const hold = itemChar ? FLAG_PROP[itemChar] : undefined;
            const emo = blendEmo(EMO.neutral, EMO[emotion], Math.min(1, since / (fps * 0.25)));
            const isShock = emotion === 'shock' || emotion === 'comic';
            const isLaugh = emotion === 'laugh';
            const isCry = emotion === 'cry';
            const isWorry = emotion === 'worry' || emotion === 'sad';
            const sitting = flags.includes('s');
            const walking = walkK < 1 && !sitting;
            const from = +x < 540 ? -320 : 1400;
            const px = walking ? from + (+x - from) * walkK : +x;
            const bounce = spring({frame: since, fps, config: {damping: 12}});
            const dropY = placeChanged ? (1 - bounce) * 40 : 0;
            const scale = charScale * (+x < 260 || +x > 840 ? 0.94 : 1);
            return (
              <g key={`${cue}-${who}-${i}`} transform={`translate(${px} ${FLOOR + dropY}) scale(${scale})`}>
                {fx === 'cape' && who === 'rifat' && (
                  <path d={`M -84 -1000 L ${-250 + Math.sin(t * 6) * 40} -330 L ${210 + Math.sin(t * 6 + 1) * 40} -330 L 84 -1000 Z`} fill="#d23b32" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
                )}
                <ToonCharacter
                  spec={spec}
                  uid={`${who}${i}`}
                  t={t}
                  mouth={mouthParams(m.cur, m.prev, m.since)}
                  speaking={talk}
                  env={talk ? Math.min(1, level(t) * 5) : 0}
                  emo={emo}
                  lookX={actors.length > 1 ? (+x < 540 ? 0.75 : -0.75) : 0}
                  lookY={0}
                  pose={sitting ? 'sit' : walking ? 'walk' : 'stand'}
                  walk={walking ? t * 10 : 0}
                  gesture={cue % 6}
                  hold={hold}
                  holdHand="r"
                  squash={isShock ? (1 - enter) * 0.1 : 0}
                  shock={isShock}
                  laugh={isLaugh}
                  cry={isCry}
                  worry={isWorry}
                />
              </g>
            );
          })}

          {/* standalone scene props */}
          {fx === 'tray' && (
            <g transform={`translate(760 ${1160 + Math.sin(t * 5) * 10}) rotate(-8)`}>
              <rect x={-150} y={-40} width={300} height={80} rx={18} fill="#c9924f" stroke={INK} strokeWidth={9} />
              {[-105, -35, 35, 105].map((x) => <ellipse key={x} cx={x} cy={-6} rx={30} ry={22} fill="#8f6a3e" stroke={INK} strokeWidth={6} />)}
            </g>
          )}
          {fx === 'win' && Array.from({length: 46}, (_, i) => {
            const x = -100 + ((i * 137) % 1280);
            const y = ((i * 211 + since * (7 + (i % 4))) % 1400) + 60;
            const col = ['#ffd23f', '#e4572e', '#3bceac', '#fff', '#4f86c6'][i % 5];
            return <rect key={i} x={x} y={y} width={18} height={32} rx={3} fill={col} stroke={INK} strokeWidth={4} transform={`rotate(${(since * 5 + i * 37) % 360} ${x} ${y})`} />;
          })}
          {fx && fx !== 'tray' && fx !== 'win' && fx !== 'cape' && (
            <g transform={`translate(540 ${bannerY}) scale(${Math.max(0.01, enter)})`}>
              <rect x={-Math.max(240, fx.length * 36)} y={-76} width={Math.max(480, fx.length * 72)} height={142} rx={40} fill="#fff6dd" stroke={INK} strokeWidth={10} />
              <rect x={-Math.max(224, fx.length * 34)} y={-62} width={Math.max(448, fx.length * 68)} height={114} rx={30} fill="none" stroke="#e8a82a" strokeWidth={5} />
              <text y={16} fontSize={58} fontWeight={700} textAnchor="middle" fontFamily="Hind Siliguri" fill={INK}>{fx}</text>
            </g>
          )}
        </g>
      </svg>

      {shots.slice(1).map((s) => {
        const at = startOf(s);
        if (!Number.isFinite(at)) return null;
        const name = s[3] === 'win' ? 'win' : s[3] && s[3] !== 'cape' ? 'pop' : 'whoosh';
        return (
          <Sequence key={s[0]} from={Math.round(at * fps)} durationInFrames={fps}>
            <Audio src={staticFile(`sfx/${name}.wav`)} volume={0.3} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
