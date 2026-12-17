import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Character} from '../art/Character';
import {EMO, blendEmo} from '../art/emotion';
import {mouthParams, shapeAt} from '../art/mouth';
import {Cue} from '../data';
import {Emotion, PropId} from '../types';
import {CAST} from './cast';

const FLOOR = 1250;

type A = {who: keyof typeof CAST; x: number; emo?: Emotion; talk?: boolean; sit?: boolean; hold?: PropId; flip?: boolean; cape?: boolean};
type Shot = {cue: number; place: 'kitchen' | 'living' | 'bazar'; actors: A[]; tray?: boolean; win?: boolean; price?: boolean};

const SHOTS: Shot[] = [
  {cue: 0, place: 'kitchen', tray: true, actors: [{who: 'shirin', x: 540, emo: 'angry', talk: true}]},
  {cue: 2, place: 'living', actors: [{who: 'rayhan', x: 460, emo: 'serious', talk: true, sit: true, hold: 'phone'}]},
  {cue: 3, place: 'living', actors: [{who: 'rayhan', x: 330, emo: 'worry', sit: true, hold: 'phone'}, {who: 'mitu', x: 800, emo: 'sarcastic', talk: true}]},
  {cue: 4, place: 'living', actors: [{who: 'rayhan', x: 330, emo: 'shock', talk: true, sit: true, hold: 'phone'}, {who: 'mitu', x: 800, emo: 'laugh'}]},
  {cue: 5, place: 'living', actors: [{who: 'matin', x: 360, emo: 'sarcastic', talk: true}, {who: 'rifat', x: 780, emo: 'excited', cape: true}]},
  {cue: 6, place: 'living', win: true, actors: [{who: 'rayhan', x: 540, emo: 'excited', talk: true, hold: 'phone'}]},
  {cue: 7, place: 'living', actors: [{who: 'shirin', x: 320, emo: 'serious', talk: true, hold: 'bag'}, {who: 'rayhan', x: 780, emo: 'sad'}]},
  {cue: 8, place: 'living', actors: [{who: 'rayhan', x: 540, emo: 'happy', talk: true, hold: 'bag'}]},
  {cue: 9, place: 'bazar', price: true, actors: [{who: 'rayhan', x: 540, emo: 'shock', hold: 'bag'}]},
];

const ink = {stroke: '#3a2a22', strokeWidth: 5};

const Room = ({place}: {place: Shot['place']}) => (
  <g>
    <rect x={-700} y={0} width={2500} height={FLOOR} fill={place === 'kitchen' ? '#f3d7a4' : place === 'bazar' ? '#a9d6e5' : '#9fc4b7'} />
    <rect x={-700} y={FLOOR - 60} width={2500} height={800} fill={place === 'bazar' ? '#9a8f80' : '#b98560'} {...ink} />
    {place === 'living' && (
      <g {...ink}>
        <rect x={750} y={520} width={240} height={260} fill="#bfe3ff" />
        <path d="M870 520 V780 M750 650 H990" />
        <rect x={80} y={830} width={620} height={270} rx={60} fill="#8c4a5a" />
        <rect x={50} y={1040} width={680} height={120} rx={40} fill="#a55a6c" />
      </g>
    )}
    {place === 'kitchen' && (
      <g {...ink}>
        <rect x={70} y={560} width={400} height={24} fill="#8b5a36" />
        {[110, 220, 330].map((x) => <rect key={x} x={x} y={470} width={80} height={90} rx={18} fill="#d9e4e8" />)}
        <rect x={720} y={950} width={420} height={250} fill="#c9b8a6" />
        <ellipse cx={850} cy={940} rx={80} ry={16} fill="#555" />
        <path d="M790 860 H910 L895 930 H805 Z" fill="#888f96" />
      </g>
    )}
    {place === 'bazar' && (
      <g {...ink}>
        <path d="M40 560 H1040 L990 660 H90 Z" fill="#d9473a" />
        <path d="M110 660 V1200 M970 660 V1200" />
        <rect x={720} y={960} width={260} height={230} fill="#8b5a36" />
        {[760, 820, 880, 940].map((x) => <circle key={x} cx={x} cy={950} r={36} fill="#c89b5d" />)}
      </g>
    )}
  </g>
);

export const Reel01 = ({cues}: {cues: Cue[]}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = frame / fps;

  const shot = [...SHOTS].reverse().find((s) => t >= (s.cue === 0 ? 0 : cues[s.cue].start)) ?? SHOTS[0];
  const start = shot.cue === 0 ? 0 : cues[shot.cue].start;
  const since = frame - Math.round(start * fps);
  const enter = spring({frame: since, fps, config: {damping: 16}});
  const zoom = 1 + interpolate(since, [0, 4 * fps], [0, 0.08], {extrapolateRight: 'clamp'});
  const speaking = cues.some((c) => t >= c.start && t < c.end);

  return (
    <AbsoluteFill>
      <svg width={width} height={height} viewBox={height > width ? '0 0 1080 1920' : '-571 380 2222 1250'}>
        <g transform={`translate(540 900) scale(${zoom}) translate(-540 -900)`}>
          <Room place={shot.place} />
          {shot.actors.map((a, i) => {
            const talk = !!a.talk && speaking;
            const env = talk ? 0.5 + 0.4 * Math.abs(Math.sin(t * 9)) : 0;
            const m = talk ? shapeAt([], t) : {cur: 'X', prev: 'X', since: 1};
            const emo = blendEmo(EMO.neutral, EMO[a.emo ?? 'neutral'], Math.min(1, since / (fps * 0.3)));
            return (
              <g key={shot.cue + a.who} transform={`translate(${a.x} ${FLOOR + (1 - enter) * 30}) scale(${a.flip ? -0.52 : 0.52} 0.52)`}>
                {a.cape && <path d={`M-70 -780 L${-260 + Math.sin(t * 6) * 40} -200 L${200 + Math.sin(t * 6 + 1) * 40} -200 L70 -780 Z`} fill="#c62828" />}
                <Character spec={CAST[a.who]} uid={`${a.who}${i}`} t={t} mouth={mouthParams(m.cur, m.prev, m.since)}
                  speaking={talk} env={env} emo={emo} lookX={shot.actors.length > 1 ? (a.x < 540 ? 0.7 : -0.7) : 0} lookY={0}
                  pose={a.sit ? 'sit' : 'stand'} walk={0} gesture={shot.cue % 4} hold={a.hold} holdHand="r"
                  squash={a.emo === 'shock' ? (1 - enter) * 0.12 : 0} shock={a.emo === 'shock'} laugh={a.emo === 'laugh'} />
              </g>
            );
          })}
          {shot.tray && (
            <g transform={`translate(720 ${950 + Math.sin(t * 8) * 8}) rotate(-8)`} {...ink}>
              <rect x={-130} y={-60} width={260} height={120} rx={14} fill="#c9a574" />
              {[-85, -28, 28, 85].map((x) => [-27, 27].map((y) => <ellipse key={`${x}${y}`} cx={x} cy={y} rx={24} ry={20} fill="#9c7b50" />))}
            </g>
          )}
          {shot.win && Array.from({length: 45}, (_, i) => (
            <rect key={i} x={(i * 137) % 1080} y={((i * 211) + since * (6 + (i % 5))) % 1200} width={14} height={26}
              fill={['#ffd23f', '#e4572e', '#3bceac', '#fff'][i % 4]} transform={`rotate(${(since * 4 + i * 30) % 25} 540 900)`} />
          ))}
          {shot.price && (
            <g transform={`translate(540 440) scale(${enter})`} fontSize={70} fontWeight={700} textAnchor="middle" fontFamily="Hind Siliguri">
              <rect x={-230} y={-75} width={460} height={140} rx={30} fill="#ffd23f" {...ink} />
              <text y={20} fill="#3a2a22">দাম বেড়েছে!</text>
            </g>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};