import React from 'react';
import {hashN} from '../engine/util';

export type Place = 'kitchen' | 'living' | 'bazar' | 'office' | 'canteen' | 'rain' | 'owner' | 'night';
export const FLOOR = 1540;
const INK = '#241610';
const BN = 'Hind Siliguri';
const X0 = -520;
const WW = 2120;

const ink = {stroke: INK, strokeWidth: 8, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

const Gradient: React.FC<{id: string; from: string; to: string; x2?: number; y2?: number}> = ({id, from, to}) => (
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={from} />
      <stop offset="1" stopColor={to} />
    </linearGradient>
  </defs>
);

const Jar: React.FC<{x: number; y: number; w?: number; h?: number; lid: string; fill: string; label?: string}> = ({x, y, w = 86, h = 128, lid, fill, label}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={w} height={h} rx={16} fill="#f5ecd8" stroke={INK} strokeWidth={7} />
    <rect x={8} y={34} width={w - 16} height={h - 46} rx={10} fill={fill} />
    <rect x={-4} y={-16} width={w + 8} height={30} rx={9} fill={lid} stroke={INK} strokeWidth={7} />
    <rect x={w * 0.24} y={h * 0.2} width={w * 0.52} height={h * 0.26} rx={6} fill="#fffaf0" opacity={0.88} stroke={INK} strokeWidth={4} />
    {label && <text x={w / 2} y={h * 0.42} fontSize={24} fontFamily={BN} fontWeight={700} textAnchor="middle" fill="#5a4632">{label}</text>}
  </g>
);

const PhotoFrame: React.FC<{x: number; y: number; w: number; h: number; rot?: number; bg?: string}> = ({x, y, w, h, rot = 0, bg = '#fff3d6'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={0} y={0} width={w} height={h} rx={6} fill={bg} stroke={INK} strokeWidth={8} />
    <rect x={w * 0.14} y={h * 0.12} width={w * 0.72} height={h * 0.5} fill="#9fc4b7" stroke={INK} strokeWidth={4} />
    <circle cx={w * 0.5} cy={h * 0.42} r={w * 0.13} fill="#c98a58" stroke={INK} strokeWidth={4} />
    <path d={`M ${w * 0.28} ${h * 0.92} Q ${w * 0.5} ${h * 0.58} ${w * 0.72} ${h * 0.92} Z`} fill="#3f74b8" stroke={INK} strokeWidth={4} />
  </g>
);

const CeilingFan: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-10} y={-140} width={20} height={140} fill="#6d5a40" stroke={INK} strokeWidth={7} />
    <g transform={`rotate(${(t * 260) % 360})`}>
      {[0, 120, 240].map((a) => (
        <path key={a} d="M 0 -18 L 190 -34 Q 214 0 190 34 L 0 18 Z" fill="#8a6a4a" stroke={INK} strokeWidth={7} transform={`rotate(${a})`} />
      ))}
    </g>
    <circle cx={0} cy={0} r={28} fill="#a37b52" stroke={INK} strokeWidth={8} />
  </g>
);

const Plant: React.FC<{x: number; y: number; s?: number; pot?: string}> = ({x, y, s = 1, pot = '#c4693f'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-50, -20, 12, 44].map((a, i) => (
      <path key={a} d={`M 0 -70 Q ${a * 1.6} -190 ${a * 2.6} -250 Q ${a * 0.6} -180 0 -70 Z`} fill={i % 2 ? '#3f8a45' : '#58a352'} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    ))}
    <path d="M -62 -70 H 62 L 44 20 H -44 Z" fill={pot} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-70} y={-88} width={140} height={26} rx={8} fill={lightenPot(pot)} stroke={INK} strokeWidth={8} />
  </g>
);
const lightenPot = (c: string) => (c === '#c4693f' ? '#dd8a5e' : c);

const Floor: React.FC<{c1: string; c2: string; tile?: string; planks?: boolean}> = ({c1, c2, tile, planks}) => (
  <g>
    <Gradient id={`fl-${c1.replace('#', '')}`} from={c1} to={c2} />
    <rect x={X0} y={FLOOR} width={WW} height={420} fill={`url(#fl-${c1.replace('#', '')})`} />
    <path d={`M ${X0} ${FLOOR} H ${X0 + WW}`} stroke={INK} strokeWidth={10} />
    {tile && Array.from({length: 10}).map((_, i) => <path key={i} d={`M ${X0 + i * 240} ${FLOOR} L ${X0 + i * 240 - 180} 1920`} stroke={tile} strokeWidth={5} opacity={0.55} />)}
    {tile && [1620, 1720, 1840].map((y) => <path key={y} d={`M ${X0} ${y} H ${X0 + WW}`} stroke={tile} strokeWidth={5} opacity={0.5} />)}
    {planks && Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${X0 + i * 260} ${FLOOR} L ${X0 + i * 260 - 120} 1920`} stroke={c2} strokeWidth={5} opacity={0.6} />)}
    <ellipse cx={540} cy={1700} rx={640} ry={120} fill="#fff" opacity={0.08} />
  </g>
);

/* ───────────── LIVING ROOM ───────────── */
const Living: React.FC<{t: number}> = ({t}) => (
  <g>
    <Gradient id="lv-wall" from="#cfe5d6" to="#b9d7c6" />
    <rect x={X0} y={0} width={WW} height={FLOOR} fill="url(#lv-wall)" />
    <rect x={X0} y={1120} width={WW} height={FLOOR - 1120} fill="#a9cdbc" stroke={INK} strokeWidth={8} />
    {Array.from({length: 12}).map((_, i) => <path key={i} d={`M ${X0 + 60 + i * 180} 1140 V 1520`} stroke="#8fb9a6" strokeWidth={5} opacity={0.7} />)}
    <rect x={X0} y={1096} width={WW} height={34} fill="#8fb9a6" stroke={INK} strokeWidth={8} />
    {/* window */}
    <g>
      <rect x={640} y={300} width={330} height={420} rx={10} fill="#bfe4ff" stroke={INK} strokeWidth={12} />
      <circle cx={900} cy={400} r={54} fill="#ffe9a0" />
      <path d="M 660 620 Q 760 540 860 590 T 950 600 L 950 700 H 660 Z" fill="#8fc27a" />
      <path d="M 805 306 V 714 M 646 510 H 964" stroke={INK} strokeWidth={9} />
      <path d="M 620 296 V 730 Q 660 740 690 700 Q 640 660 668 560 Q 640 460 672 360 Q 646 324 620 296 Z" fill="#c24a3e" stroke={INK} strokeWidth={8} transform={`rotate(${Math.sin(t * 1.3) * 2} 650 300)`} />
      <path d="M 990 296 V 730 Q 950 740 920 700 Q 970 660 942 560 Q 970 460 938 360 Q 964 324 990 296 Z" fill="#c24a3e" stroke={INK} strokeWidth={8} transform={`rotate(${-Math.sin(t * 1.3) * 2} 980 300)`} />
      <rect x={610} y={282} width={390} height={30} rx={10} fill="#8b5a36" stroke={INK} strokeWidth={8} />
    </g>
    {/* photo frames */}
    <PhotoFrame x={80} y={430} w={150} h={190} rot={-3} />
    <PhotoFrame x={260} y={400} w={170} h={210} rot={2} bg="#ffe2c4" />
    <PhotoFrame x={460} y={450} w={130} h={160} rot={-2} bg="#e3f0ff" />
    {/* clock */}
    <g transform="translate(560 340)">
      <circle r={64} fill="#fff7e6" stroke={INK} strokeWidth={10} />
      <path d="M 0 -42 V 0 L 26 18" stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none" transform={`rotate(${t * 4})`} />
      <circle r={8} fill={INK} />
    </g>
    <CeilingFan x={540} y={230} t={t} s={0.9} />
    {/* sofa */}
    <g>
      <rect x={-90} y={1090} width={590} height={300} rx={60} fill="#a24e4e" stroke={INK} strokeWidth={10} />
      <rect x={-70} y={1230} width={550} height={170} rx={40} fill="#bb5d5c" stroke={INK} strokeWidth={9} />
      <rect x={-110} y={1210} width={110} height={200} rx={40} fill="#8f4242" stroke={INK} strokeWidth={10} />
      <rect x={420} y={1210} width={110} height={200} rx={40} fill="#8f4242" stroke={INK} strokeWidth={10} />
      <rect x={20} y={1170} width={140} height={130} rx={26} fill="#e8b23a" stroke={INK} strokeWidth={8} transform="rotate(-8 90 1235)" />
      <rect x={240} y={1190} width={140} height={120} rx={26} fill="#4f8a8a" stroke={INK} strokeWidth={8} transform="rotate(6 310 1250)" />
    </g>
    <Plant x={1010} y={1470} s={1.25} />
    <Floor c1="#c08c62" c2="#9c6a46" planks />
    <ellipse cx={430} cy={1690} rx={520} ry={100} fill="#d9a05a" stroke={INK} strokeWidth={8} opacity={0.9} />
    <ellipse cx={430} cy={1690} rx={420} ry={70} fill="none" stroke="#b9793e" strokeWidth={8} strokeDasharray="30 22" />
  </g>
);

/* ───────────── KITCHEN ───────────── */
const Kitchen: React.FC<{t: number}> = ({t}) => {
  const steam = (i: number) => {
    const k = (t * 0.5 + i * 0.33) % 1;
    return <path key={i} d={`M 0 0 q -16 -30 0 -56 q 16 -26 0 -54`} stroke="#fff" strokeWidth={10} fill="none" opacity={(1 - k) * 0.75} strokeLinecap="round" transform={`translate(${740 + i * 34 + Math.sin(t * 2 + i) * 12} ${1040 - k * 120}) scale(${0.7 + k * 0.5})`} />;
  };
  return (
    <g>
      <rect x={X0} y={0} width={WW} height={FLOOR} fill="#f4d8a4" />
      <rect x={X0} y={980} width={WW} height={560} fill="#edd09a" />
      {Array.from({length: 16}).map((_, i) => <path key={`tv${i}`} d={`M ${X0 + i * 140} 980 V 1540`} stroke="#dab77f" strokeWidth={5} />)}
      {[1120, 1260, 1400].map((y) => <path key={y} d={`M ${X0} ${y} H ${X0 + WW}`} stroke="#dab77f" strokeWidth={5} />)}
      {/* shelves */}
      <rect x={30} y={600} width={520} height={24} rx={8} fill="#8b5a36" stroke={INK} strokeWidth={8} />
      <Jar x={60} y={470} lid="#c63c34" fill="#e8c24a" label="ডাল" />
      <Jar x={176} y={450} lid="#3f8a45" fill="#c94a3a" label="মশলা" />
      <Jar x={292} y={480} lid="#2f6f9e" fill="#f2e3c2" label="চিনি" />
      <Jar x={408} y={470} lid="#d98b3a" fill="#6b8f4a" label="চা" />
      <rect x={30} y={880} width={470} height={22} rx={8} fill="#8b5a36" stroke={INK} strokeWidth={8} />
      {[60, 190, 320].map((x, i) => (
        <g key={x}>
          <ellipse cx={x + 52} cy={866} rx={62} ry={16} fill="#f7f0e4" stroke={INK} strokeWidth={7} />
          <ellipse cx={x + 52} cy={852} rx={48} ry={12} fill={['#e8b23a', '#d4463a', '#4f8a8a'][i]} stroke={INK} strokeWidth={6} />
        </g>
      ))}
      {/* window */}
      <rect x={680} y={330} width={320} height={380} rx={10} fill="#bfe8ff" stroke={INK} strokeWidth={12} />
      <circle cx={900} cy={430} r={52} fill="#ffe58c" />
      <path d="M 690 640 Q 790 560 880 610 T 992 610 L 992 706 H 690 Z" fill="#86bd72" />
      <path d="M 840 336 V 704 M 686 520 H 994" stroke={INK} strokeWidth={9} />
      <path d="M 664 330 V 720 Q 706 730 730 690 Q 684 650 712 560 Q 686 460 714 370 Q 690 344 664 330 Z" fill="#4f9a6a" stroke={INK} strokeWidth={8} transform={`rotate(${Math.sin(t * 1.2) * 2} 690 330)`} />
      {/* utensils rail */}
      <path d="M 60 760 H 540" stroke={INK} strokeWidth={10} />
      {[120, 230, 340, 450].map((x, i) => (
        <g key={x} transform={`translate(${x} 760) rotate(${Math.sin(t * 1.6 + i) * 3})`}>
          <path d="M 0 0 V 60" stroke={INK} strokeWidth={8} />
          {i % 2 === 0 ? <ellipse cx={0} cy={112} rx={36} ry={46} fill="#c9d2d8" stroke={INK} strokeWidth={7} /> : <rect x={-26} y={56} width={52} height={76} rx={14} fill="#b98a5a" stroke={INK} strokeWidth={7} />}
        </g>
      ))}
      {/* counter + stove */}
      <rect x={-120} y={1180} width={1240} height={60} rx={12} fill="#a7764e" stroke={INK} strokeWidth={10} />
      <rect x={-120} y={1230} width={560} height={330} fill="#8f5f3c" stroke={INK} strokeWidth={10} />
      <rect x={470} y={1230} width={660} height={330} fill="#7d8f6e" stroke={INK} strokeWidth={10} />
      {[530, 730, 930].map((x) => <rect key={x} x={x} y={1260} width={150} height={260} rx={10} fill="#93a583" stroke={INK} strokeWidth={8} />)}
      {/* veggies on counter */}
      <ellipse cx={120} cy={1160} rx={120} ry={26} fill="#e9d9b8" stroke={INK} strokeWidth={8} />
      {[70, 120, 170].map((x, i) => <circle key={x} cx={x} cy={1128} r={30} fill={['#d4463a', '#e8a23a', '#6f9a4a'][i]} stroke={INK} strokeWidth={7} />)}
      {[300, 350, 400].map((x) => <ellipse key={x} cx={x} cy={1136} rx={30} ry={24} fill="#c99a62" stroke={INK} strokeWidth={7} />)}
      {/* pot */}
      <g>
        <rect x={660} y={1070} width={220} height={110} rx={26} fill="#9aa5ad" stroke={INK} strokeWidth={9} />
        <ellipse cx={770} cy={1076} rx={112} ry={24} fill="#c9d2d8" stroke={INK} strokeWidth={8} />
        <path d="M 640 1100 q -34 20 -4 50 M 900 1100 q 34 20 4 50" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
        {[0, 1, 2].map(steam)}
      </g>
      <Floor c1="#d39a6a" c2="#b17a50" tile="#a86f48" />
    </g>
  );
};

/* ───────────── BAZAR ───────────── */
const Bazar: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="bz-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fbeccd" />
        <stop offset="1" stopColor="#f7d99a" />
      </linearGradient>
      <radialGradient id="bz-sun">
        <stop offset="0" stopColor="#ffe27a" stopOpacity={0.95} />
        <stop offset="1" stopColor="#ffe27a" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={X0} y={0} width={WW} height={FLOOR} fill="url(#bz-sky)" />
    <circle cx={820} cy={560} r={300} fill="url(#bz-sun)" />
    <circle cx={820} cy={560} r={140} fill="#ffd76a" stroke="#f2b94a" strokeWidth={8} />
    {/* clouds */}
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${((t * 12 + i * 520) % 1900) - 400} ${190 + i * 70})`} fill="#fff8e8" opacity={0.9}>
        <ellipse cx={0} cy={0} rx={110} ry={38} /><ellipse cx={-70} cy={-22} rx={60} ry={40} /><ellipse cx={60} cy={-26} rx={70} ry={44} />
      </g>
    ))}
    {[0, 1, 2].map((i) => <path key={i} d={`M ${760 + i * 70} ${360 + (i % 2) * 40} q 16 -18 32 0 q 16 -18 32 0`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />)}
    {/* background buildings & tree */}
    <g>
      <rect x={700} y={780} width={330} height={760} fill="#e6c08a" stroke={INK} strokeWidth={9} />
      <rect x={680} y={740} width={370} height={54} fill="#c98a52" stroke={INK} strokeWidth={9} />
      {[760, 890].map((x) => (
        <g key={x}>
          <rect x={x} y={950} width={110} height={160} fill="#6f9a8a" stroke={INK} strokeWidth={8} />
          <path d={`M ${x + 55} 950 V 1110 M ${x} 1030 H ${x + 110}`} stroke={INK} strokeWidth={7} />
        </g>
      ))}
      <path d="M 1110 1560 L 1100 1080" stroke={INK} strokeWidth={44} strokeLinecap="round" />
      <path d="M 1100 1140 L 1100 1080" stroke="#8b5a36" strokeWidth={28} strokeLinecap="round" />
      {[[1000, 960, 130], [1160, 880, 150], [1040, 800, 120], [1230, 1000, 120], [940, 1080, 100]].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? '#5f9a55' : '#74b063'} stroke={INK} strokeWidth={9} />
      ))}
    </g>
    {/* wires */}
    <path d={`M ${X0} 300 Q 400 380 1080 300 T ${X0 + WW} 320`} stroke={INK} strokeWidth={6} fill="none" opacity={0.85} />
    <path d={`M ${X0} 360 Q 600 440 1400 340`} stroke={INK} strokeWidth={5} fill="none" opacity={0.7} />
    {/* shop */}
    <g>
      <rect x={-140} y={640} width={690} height={900} fill="#a55b3a" stroke={INK} strokeWidth={10} />
      <rect x={-110} y={730} width={630} height={420} fill="#8f4a2e" stroke={INK} strokeWidth={8} />
      <rect x={-110} y={720} width={630} height={26} fill="#c98a52" stroke={INK} strokeWidth={7} />
      <rect x={-110} y={940} width={630} height={26} fill="#c98a52" stroke={INK} strokeWidth={7} />
      {/* jars & packets on shelves */}
      {[0, 1].map((row) => [0, 1, 2, 3, 4, 5].map((i) => (
        <g key={`${row}-${i}`} transform={`translate(${-84 + i * 104} ${row === 0 ? 594 : 812})`}>
          <rect x={0} y={0} width={78} height={row === 0 ? 126 : 128} rx={14} fill={['#f2e5c8', '#e8b84a', '#e6b0a0', '#9fc4b0', '#e2c98a', '#d98d7a'][i]} stroke={INK} strokeWidth={7} />
          <rect x={-4} y={-14} width={86} height={26} rx={8} fill={['#b0743a', '#8f5a2e', '#c98a52'][i % 3]} stroke={INK} strokeWidth={6} />
          <circle cx={39} cy={row === 0 ? 62 : 64} r={20} fill="#fffaf0" opacity={0.85} stroke={INK} strokeWidth={4} />
        </g>
      )))}
      {/* hanging snack packets */}
      <g transform={`translate(470 700)`}>
        <path d="M 0 0 V 360" stroke={INK} strokeWidth={7} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${24 + i * 112}) rotate(${Math.sin(t * 2 + i) * 4})`}>
            <path d="M -44 -40 L 44 -40 L 34 4 L 44 48 L -44 48 L -34 4 Z" fill={['#e8a82a', '#2f8f7a', '#d4553a'][i]} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
            <circle cx={0} cy={4} r={16} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          </g>
        ))}
      </g>
      {/* awning */}
      <g>
        {Array.from({length: 9}).map((_, i) => (
          <g key={i}>
            <rect x={-170 + i * 90} y={462} width={90} height={110} fill={i % 2 ? '#fff4e2' : '#c4333a'} stroke={INK} strokeWidth={8} />
            <path d={`M ${-170 + i * 90} 572 q 45 54 90 0 Z`} fill={i % 2 ? '#fff4e2' : '#c4333a'} stroke={INK} strokeWidth={8} />
          </g>
        ))}
        <rect x={-190} y={440} width={830} height={30} rx={8} fill="#8b4a2a" stroke={INK} strokeWidth={9} />
      </g>
      {/* signboard */}
      <g>
        <rect x={40} y={326} width={470} height={98} rx={18} fill="#1f3a63" stroke={INK} strokeWidth={10} />
        <rect x={54} y={340} width={442} height={70} rx={10} fill="none" stroke="#f2c94c" strokeWidth={5} />
        <text x={275} y={394} fontSize={52} fontWeight={700} fontFamily={BN} textAnchor="middle" fill="#fff6dc">ভাই ভাই স্টোর</text>
      </g>
      {/* counter */}
      <rect x={-160} y={1150} width={760} height={54} rx={14} fill="#d99a5a" stroke={INK} strokeWidth={10} />
      <rect x={-160} y={1196} width={760} height={360} fill="#b5563a" stroke={INK} strokeWidth={10} />
      {Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${-130 + i * 82} 1320 q 41 -60 82 0`} stroke="#f2c94c" strokeWidth={7} fill="none" strokeLinecap="round" />)}
      {Array.from({length: 8}).map((_, i) => <path key={i} d={`M ${-104 + i * 82} 1200 V 1226`} stroke="#f2c94c" strokeWidth={6} strokeLinecap="round" />)}
      <Jar x={40} y={1016} w={96} h={136} lid="#c63c34" fill="#e8c24a" />
      <Jar x={160} y={1036} w={86} h={116} lid="#c63c34" fill="#c94a3a" />
      <rect x={-30} y={1250} width={260} height={170} rx={10} fill="#8f3f2a" opacity={0.55} />
    </g>
    {/* crates of vegetables */}
    <g transform="translate(700 1420)">
      {[0, 1].map((row) => (
        <g key={row} transform={`translate(${row * 40} ${row * -40})`}>
          <rect x={0} y={0} width={230} height={150} rx={10} fill="#c9924f" stroke={INK} strokeWidth={9} />
          {[40, 110, 180].map((x) => <circle key={x} cx={x} cy={-6} r={30} fill={row ? '#d4463a' : '#e8c24a'} stroke={INK} strokeWidth={7} />)}
          <path d="M 10 60 H 220 M 10 100 H 220" stroke={INK} strokeWidth={6} opacity={0.6} />
        </g>
      ))}
    </g>
    <Floor c1="#e8c793" c2="#d4ad74" tile="#c39c62" />
    <path d="M 40 1610 q 90 -20 180 0 M 640 1660 q 100 -24 200 0 M 240 1800 q 120 -22 240 0" stroke="#c9a26a" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

/* ───────────── OFFICE ───────────── */
const Office: React.FC<{t: number}> = ({t}) => (
  <g>
    <Gradient id="of-wall" from="#d7e1ee" to="#bccbdd" />
    <rect x={X0} y={0} width={WW} height={FLOOR} fill="url(#of-wall)" />
    {/* window */}
    <g>
      <rect x={650} y={300} width={360} height={420} rx={8} fill="#8fc7f0" stroke={INK} strokeWidth={12} />
      {[0, 1, 2].map((i) => <rect key={i} x={680 + i * 110} y={470 - i * 40} width={70} height={250 + i * 40} fill="#6f93b8" stroke={INK} strokeWidth={6} />)}
      <rect x={660} y={300} width={340} height={50} fill="#e9eef4" stroke={INK} strokeWidth={8} />
      {Array.from({length: 10}).map((_, i) => <path key={i} d={`M ${666 + i * 36} 300 V 350`} stroke="#b7c3d2" strokeWidth={5} />)}
      <path d="M 830 306 V 714 M 656 510 H 1004" stroke={INK} strokeWidth={9} />
    </g>
    {/* whiteboard */}
    <g transform="rotate(-1.5 300 520)">
      <rect x={40} y={360} width={530} height={360} rx={10} fill="#fbfbf6" stroke={INK} strokeWidth={12} />
      <rect x={78} y={420} width={60} height={140} fill="#4f86c6" stroke={INK} strokeWidth={5} />
      <rect x={158} y={470} width={60} height={90} fill="#4f86c6" stroke={INK} strokeWidth={5} />
      <rect x={238} y={400} width={60} height={160} fill="#4f86c6" stroke={INK} strokeWidth={5} />
      <rect x={318} y={450} width={60} height={110} fill="#4f86c6" stroke={INK} strokeWidth={5} />
      <path d="M 70 570 H 440" stroke={INK} strokeWidth={7} />
      <path d="M 470 410 H 540 V 470 H 470 Z M 480 550 H 540 V 610 H 480 Z" fill="#ffe08a" stroke={INK} strokeWidth={5} />
      <rect x={88} y={306} width={110} height={24} rx={6} fill="#e4572e" stroke={INK} strokeWidth={6} />
      <rect x={214} y={306} width={110} height={24} rx={6} fill="#3f8a6a" stroke={INK} strokeWidth={6} />
    </g>
    {/* clock */}
    <g transform="translate(560 340)">
      <circle r={52} fill="#fff7e6" stroke={INK} strokeWidth={9} />
      <path d="M 0 -34 V 0 L 20 14" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
      <circle r={7} fill={INK} />
    </g>
    {/* filing cabinet */}
    <g>
      <rect x={-110} y={960} width={310} height={580} rx={10} fill="#8fa1b4" stroke={INK} strokeWidth={10} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={-86} y={990 + i * 176} width={262} height={150} rx={8} fill="#a3b5c7" stroke={INK} strokeWidth={8} />
          <rect x={8} y={1042 + i * 176} width={74} height={18} rx={8} fill="#5d6e80" stroke={INK} strokeWidth={5} />
        </g>
      ))}
      <rect x={-50} y={900} width={170} height={70} rx={8} fill="#e9e0c8" stroke={INK} strokeWidth={8} transform="rotate(-4 -10 930)" />
    </g>
    {/* desk */}
    <g>
      <rect x={480} y={1130} width={640} height={50} rx={12} fill="#a5764c" stroke={INK} strokeWidth={10} />
      <rect x={520} y={1180} width={560} height={360} fill="#8b6240" stroke={INK} strokeWidth={10} />
      <rect x={820} y={1220} width={230} height={280} rx={8} fill="#7a5536" stroke={INK} strokeWidth={8} />
      <circle cx={934} cy={1360} r={12} fill="#e8b23a" stroke={INK} strokeWidth={5} />
      {/* monitor */}
      <g>
        <rect x={800} y={860} width={270} height={200} rx={14} fill="#2c3444" stroke={INK} strokeWidth={10} />
        <rect x={816} y={876} width={238} height={168} rx={8} fill="#8fd3ff" />
        <path d="M 846 996 L 896 940 L 940 972 L 986 910 L 1024 950" stroke="#2f6fbb" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x={910} y={1056} width={50} height={46} fill="#3a4354" stroke={INK} strokeWidth={7} />
        <rect x={866} y={1098} width={140} height={26} rx={10} fill="#3a4354" stroke={INK} strokeWidth={7} />
      </g>
      <rect x={560} y={1080} width={150} height={50} rx={8} fill="#d9e0e8" stroke={INK} strokeWidth={8} transform="rotate(-3 635 1105)" />
      <path d="M 700 1120 h 80 v 10 h -80 z" fill="#e9edf2" stroke={INK} strokeWidth={6} />
      <rect x={520} y={1086} width={120} height={36} rx={8} fill="#c63c34" stroke={INK} strokeWidth={7} />
      <rect x={546} y={1046} width={92} height={40} rx={6} fill="#f5ecd8" stroke={INK} strokeWidth={6} />
    </g>
    {/* chair */}
    <g>
      <rect x={220} y={1140} width={220} height={60} rx={24} fill="#3e4a5e" stroke={INK} strokeWidth={10} />
      <rect x={236} y={920} width={54} height={250} rx={20} fill="#3e4a5e" stroke={INK} strokeWidth={10} transform="rotate(-6 263 1045)" />
      <rect x={310} y={1200} width={22} height={150} fill="#2c3444" stroke={INK} strokeWidth={7} />
      <path d="M 260 1400 H 390" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    </g>
    <Plant x={1030} y={1470} s={1.15} pot="#5d7a8f" />
    <Floor c1="#a9b8c8" c2="#8b9cae" tile="#7d8ea1" />
  </g>
);

/* ───────────── CANTEEN ───────────── */
const Canteen: React.FC<{t: number}> = ({t}) => {
  const steam = (i: number) => {
    const k = (t * 0.45 + i * 0.4) % 1;
    return <path key={i} d="M 0 0 q -14 -26 0 -48 q 14 -22 0 -46" stroke="#fff" strokeWidth={9} fill="none" opacity={(1 - k) * 0.7} strokeLinecap="round" transform={`translate(${760 + i * 40 + Math.sin(t * 2 + i) * 10} ${1040 - k * 110}) scale(${0.7 + k * 0.5})`} />;
  };
  return (
    <g>
      <rect x={X0} y={0} width={WW} height={FLOOR} fill="#f2c99c" />
      <rect x={X0} y={1180} width={WW} height={360} fill="#e2b184" />
      {Array.from({length: 12}).map((_, i) => <path key={i} d={`M ${X0 + i * 180} 1180 V 1540`} stroke="#cf9c6e" strokeWidth={5} />)}
      {/* menu board */}
      <g>
        <rect x={40} y={360} width={470} height={280} rx={18} fill="#274a3c" stroke={INK} strokeWidth={12} />
        <rect x={58} y={378} width={434} height={244} rx={10} fill="none" stroke="#f2c94c" strokeWidth={5} />
        <text x={275} y={462} fontSize={56} fontWeight={700} fontFamily={BN} textAnchor="middle" fill="#fff6dc">চা-নাস্তা</text>
        <text x={120} y={540} fontSize={40} fontWeight={700} fontFamily={BN} fill="#ffd76a">চা</text>
        <text x={430} y={540} fontSize={40} fontWeight={700} fontFamily={BN} textAnchor="end" fill="#fff6dc">৳১০</text>
        <text x={120} y={594} fontSize={36} fontWeight={700} fontFamily={BN} fill="#ffd76a">সিঙ্গারা</text>
        <text x={430} y={594} fontSize={36} fontWeight={700} fontFamily={BN} textAnchor="end" fill="#fff6dc">৳১৫</text>
      </g>
      {/* shelf */}
      <rect x={30} y={790} width={460} height={24} rx={8} fill="#8b5a36" stroke={INK} strokeWidth={8} />
      <Jar x={60} y={660} lid="#c63c34" fill="#e8b84a" />
      <Jar x={176} y={676} lid="#3f8a45" fill="#d9a05a" />
      <Jar x={292} y={660} lid="#2f6f9e" fill="#c94a3a" />
      <g transform="translate(420 730)">
        <ellipse cx={0} cy={50} rx={54} ry={16} fill="#8f9aa5" stroke={INK} strokeWidth={7} />
        <path d="M -44 40 Q -54 -14 0 -30 Q 54 -14 44 40 Z" fill="#c9d2d8" stroke={INK} strokeWidth={8} />
        <path d="M 44 8 q 44 -8 34 -36" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
        <circle cx={0} cy={-36} r={10} fill="#3a2a22" stroke={INK} strokeWidth={5} />
      </g>
      {/* hanging bulbs */}
      {[620, 820, 1000].map((x, i) => (
        <g key={x}>
          <path d={`M ${x} 0 V ${210 + i * 24}`} stroke={INK} strokeWidth={6} />
          <circle cx={x} cy={228 + i * 24} r={28} fill="#ffe08a" stroke={INK} strokeWidth={8} />
          <circle cx={x} cy={228 + i * 24} r={70} fill="#ffe08a" opacity={0.22} />
        </g>
      ))}
      {/* counter right */}
      <g>
        <rect x={590} y={1150} width={560} height={54} rx={14} fill="#b07a4c" stroke={INK} strokeWidth={10} />
        <rect x={590} y={1196} width={560} height={350} fill="#8d5c3a" stroke={INK} strokeWidth={10} />
        <rect x={640} y={1230} width={200} height={280} rx={10} fill="#a06c46" stroke={INK} strokeWidth={8} />
        <rect x={880} y={1230} width={220} height={280} rx={10} fill="#a06c46" stroke={INK} strokeWidth={8} />
        <rect x={740} y={1070} width={150} height={86} rx={16} fill="#c9d2d8" stroke={INK} strokeWidth={9} />
        <ellipse cx={815} cy={1074} rx={74} ry={18} fill="#e3e9ed" stroke={INK} strokeWidth={7} />
        {[0, 1, 2].map(steam)}
        <g transform="translate(670 1064)">
          <path d="M -20 -20 h 40 l -6 46 h -28 z" fill="#f4e3c0" stroke={INK} strokeWidth={6} />
          <path d="M -16 -6 h 32 l -4 26 h -24 z" fill="#c47a3a" />
        </g>
        <g transform="translate(930 1070)">
          <path d="M -20 -28 h 40 l -6 50 h -28 z" fill="#f4e3c0" stroke={INK} strokeWidth={6} />
          <path d="M -16 -10 h 32 l -4 28 h -24 z" fill="#8b5a36" />
        </g>
      </g>
      {/* table & bench left */}
      <g>
        <rect x={-40} y={1290} width={560} height={40} rx={10} fill="#a57248" stroke={INK} strokeWidth={9} />
        <path d="M 30 1330 V 1560 M 450 1330 V 1560" stroke={INK} strokeWidth={22} strokeLinecap="round" />
      </g>
      <Floor c1="#e6c8a0" c2="#cfae84" tile="#b08e64" />
    </g>
  );
};

/* ───────────── RAIN ───────────── */
const Rain: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="rn-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4f6382" />
        <stop offset="0.6" stopColor="#7c92b0" />
        <stop offset="1" stopColor="#aab8cb" />
      </linearGradient>
      <radialGradient id="rn-lamp">
        <stop offset="0" stopColor="#ffd98a" stopOpacity={0.9} />
        <stop offset="1" stopColor="#ffd98a" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={X0} y={0} width={WW} height={FLOOR} fill="url(#rn-sky)" />
    {[[160, 240, 210], [540, 180, 250], [920, 250, 220], [1250, 190, 200]].map(([cx, cy, r], i) => (
      <g key={i} fill={i % 2 ? '#3d4f6b' : '#46597a'} opacity={0.9}>
        <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.42} />
        <ellipse cx={cx - r * 0.4} cy={cy - r * 0.2} rx={r * 0.5} ry={r * 0.36} />
        <ellipse cx={cx + r * 0.35} cy={cy - r * 0.16} rx={r * 0.46} ry={r * 0.34} />
      </g>
    ))}
    {/* distant buildings */}
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={-460 + i * 470} y={860 + (i % 2) * 60} width={340} height={760} fill={i % 2 ? '#6b7d96' : '#5f7189'} stroke={INK} strokeWidth={9} />
        {[0, 1, 2].map((k) => <rect key={k} x={-420 + i * 470 + k * 90} y={930 + (i % 2) * 60} width={56} height={80} fill="#3d4c64" stroke={INK} strokeWidth={6} />)}
      </g>
    ))}
    {/* tea stall left with tin awning */}
    <g>
      <rect x={-220} y={780} width={560} height={420} fill="#6f5a48" stroke={INK} strokeWidth={10} />
      <path d="M -280 780 L 40 600 L 420 780 Z" fill="#8a96a3" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${-240 + i * 90} 774 L ${40 + (i - 3) * 14} 612`} stroke="#6f7b88" strokeWidth={5} />)}
      <rect x={-20} y={960} width={170} height={240} fill="#3a2e25" stroke={INK} strokeWidth={8} />
      <path d="M -140 920 H 280 V 944 H -140 Z" fill="#7a4f2e" stroke={INK} strokeWidth={8} />
      <text x={60} y={890} fontSize={46} fontWeight={700} fontFamily={BN} textAnchor="middle" fill="#ffe6a8">চায়ের দোকান</text>
    </g>
    {/* lamp post */}
    <g>
      <rect x={1030} y={700} width={22} height={860} fill="#2b3342" stroke={INK} strokeWidth={8} />
      <path d="M 1041 704 q 60 -18 104 24" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />
      <circle cx={1148} cy={742} r={40} fill="#ffe49a" stroke={INK} strokeWidth={9} />
      <circle cx={1148} cy={760} r={260} fill="url(#rn-lamp)" />
    </g>
    {/* rain */}
    {Array.from({length: 130}).map((_, i) => {
      const x = X0 + ((hashN(i) * WW + t * (260 + (i % 5) * 40)) % (WW + 200)) - 100;
      const y = ((hashN(i + 3) * 1700 + t * (900 + (i % 7) * 90)) % 1700) - 100;
      return <path key={i} d={`M ${x} ${y} l -26 84`} stroke="#d6e6ff" strokeWidth={5 + (i % 3) * 2} opacity={0.35 + (i % 4) * 0.12} strokeLinecap="round" />;
    })}
    <Floor c1="#5d718c" c2="#3d4c63" />
    {[[180, 1660, 150, 28], [700, 1740, 200, 34], [420, 1860, 130, 22], [930, 1600, 100, 18]].map(([cx, cy, rx, ry], i) => (
      <g key={i}>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#7f97b3" opacity={0.65} />
        <ellipse cx={cx + Math.sin(t * 2 + i) * 8} cy={cy} rx={rx * 0.5} ry={ry * 0.5} fill="none" stroke="#cfe0f5" strokeWidth={5} opacity={0.6} />
      </g>
    ))}
  </g>
);

/* ───────────── OWNER (KASHEM SAHEB) ───────────── */
const Owner: React.FC<{t: number}> = ({t}) => (
  <g>
    <Gradient id="ow-wall" from="#ecd9b3" to="#d9c198" />
    <rect x={X0} y={0} width={WW} height={FLOOR} fill="url(#ow-wall)" />
    <rect x={X0} y={1220} width={WW} height={FLOOR - 1220} fill="#c7ad82" stroke={INK} strokeWidth={8} />
    {/* window with neem tree */}
    <g>
      <rect x={50} y={360} width={330} height={360} rx={8} fill="#a8d8e8" stroke={INK} strokeWidth={12} />
      {[[140, 520, 100], [300, 470, 110], [220, 420, 90]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? '#5f9a55' : '#79b066'} stroke={INK} strokeWidth={8} />)}
      <path d="M 214 720 V 540" stroke={INK} strokeWidth={24} strokeLinecap="round" />
      <path d="M 215 372 V 708 M 56 540 H 374" stroke={INK} strokeWidth={9} />
      <rect x={40} y={342} width={350} height={28} rx={8} fill="#8b5a36" stroke={INK} strokeWidth={8} />
    </g>
    {/* calendar */}
    <g transform="rotate(2 560 470)">
      <rect x={480} y={360} width={190} height={230} rx={8} fill="#fffaf0" stroke={INK} strokeWidth={9} />
      <rect x={480} y={360} width={190} height={58} rx={8} fill="#c63c34" stroke={INK} strokeWidth={8} />
      <text x={575} y={402} fontSize={30} fontWeight={700} fontFamily={BN} textAnchor="middle" fill="#fff6dc">জানুয়ারি</text>
      {Array.from({length: 12}).map((_, i) => <circle key={i} cx={506 + (i % 4) * 42} cy={446 + Math.floor(i / 4) * 42} r={6} fill="#8a7a66" />)}
    </g>
    {/* wall clock */}
    <g transform="translate(850 440)">
      <circle r={62} fill="#fff7e6" stroke={INK} strokeWidth={10} />
      <path d="M 0 -40 V 0 L 24 16" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" transform={`rotate(${t * 3})`} />
      <circle r={8} fill={INK} />
    </g>
    {/* wooden trunk */}
    <g>
      <rect x={-120} y={1160} width={340} height={330} rx={10} fill="#7a5233" stroke={INK} strokeWidth={10} />
      <rect x={-104} y={1186} width={308} height={80} rx={8} fill="#9a6c45" stroke={INK} strokeWidth={8} />
      <rect x={-20} y={1170} width={60} height={40} rx={6} fill="#e8b23a" stroke={INK} strokeWidth={7} />
      <path d="M -124 1330 H 224 M -124 1420 H 224" stroke={INK} strokeWidth={8} />
    </g>
    {/* desk with envelope */}
    <g>
      <rect x={520} y={1130} width={640} height={50} rx={12} fill="#9a6c45" stroke={INK} strokeWidth={10} />
      <rect x={550} y={1180} width={590} height={360} fill="#7d5636" stroke={INK} strokeWidth={10} />
      <rect x={830} y={1220} width={260} height={280} rx={8} fill="#6b4529" stroke={INK} strokeWidth={8} />
      <circle cx={960} cy={1360} r={12} fill="#e8b23a" stroke={INK} strokeWidth={5} />
      {/* radio */}
      <g transform="translate(590 1010)">
        <rect x={0} y={0} width={190} height={120} rx={16} fill="#8b5e3c" stroke={INK} strokeWidth={9} />
        <circle cx={58} cy={60} r={34} fill="#c9a26a" stroke={INK} strokeWidth={7} />
        <circle cx={58} cy={60} r={10} fill="#3a2a22" />
        <rect x={108} y={30} width={62} height={26} rx={6} fill="#f2e3c2" stroke={INK} strokeWidth={5} />
        <circle cx={124} cy={82} r={10} fill="#3a2a22" /><circle cx={156} cy={82} r={10} fill="#3a2a22" />
      </g>
      {/* envelope */}
      <g transform="rotate(-7 800 1090)">
        <rect x={700} y={1040} width={230} height={150} rx={8} fill="#f4e8cd" stroke={INK} strokeWidth={9} />
        <path d="M 704 1046 L 815 1128 L 926 1046" stroke={INK} strokeWidth={8} fill="none" strokeLinejoin="round" />
        <circle cx={815} cy={1128} r={14} fill="#c63c34" stroke={INK} strokeWidth={6} />
      </g>
      <rect x={690} y={1082} width={320} height={70} rx={10} fill="#f7eed8" stroke={INK} strokeWidth={8} transform="rotate(5 850 1117)" />
    </g>
    <Floor c1="#b58f62" c2="#96744c" tile="#87663f" />
  </g>
);

/* ───────────── NIGHT ───────────── */
const Night: React.FC<{t: number}> = ({t}) => (
  <g>
    <defs>
      <linearGradient id="nt-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#232b55" />
        <stop offset="1" stopColor="#3a4478" />
      </linearGradient>
      <radialGradient id="nt-lamp">
        <stop offset="0" stopColor="#ffcb7a" stopOpacity={0.85} />
        <stop offset="1" stopColor="#ffcb7a" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={X0} y={0} width={WW} height={FLOOR} fill="url(#nt-wall)" />
    <rect x={X0} y={1240} width={WW} height={FLOOR - 1240} fill="#2a2f52" stroke={INK} strokeWidth={8} />
    {/* window with moon */}
    <g>
      <rect x={640} y={300} width={330} height={420} rx={8} fill="#0e1738" stroke={INK} strokeWidth={12} />
      <circle cx={840} cy={420} r={64} fill="#f4f1d8" stroke={INK} strokeWidth={8} />
      <circle cx={866} cy={400} r={52} fill="#0e1738" />
      {Array.from({length: 18}).map((_, i) => <circle key={i} cx={660 + (hashN(i) * 290)} cy={320 + hashN(i + 5) * 380} r={3 + (i % 3)} fill="#fff" opacity={0.5 + (i % 4) * 0.12} />)}
      <path d="M 805 306 V 714 M 646 510 H 964" stroke={INK} strokeWidth={9} />
      <path d="M 620 296 V 730 Q 660 740 690 700 Q 640 660 668 560 Q 640 460 672 360 Q 646 324 620 296 Z" fill="#5a3f6e" stroke={INK} strokeWidth={8} transform={`rotate(${Math.sin(t * 1.1) * 2} 650 300)`} />
      <path d="M 990 296 V 730 Q 950 740 920 700 Q 970 660 942 560 Q 970 460 938 360 Q 964 324 990 296 Z" fill="#5a3f6e" stroke={INK} strokeWidth={8} transform={`rotate(${-Math.sin(t * 1.1) * 2} 980 300)`} />
    </g>
    {/* photo frame */}
    <PhotoFrame x={86} y={430} w={170} h={210} rot={-3} bg="#4a5580" />
    {/* lamp on table */}
    <g>
      <rect x={250} y={1240} width={260} height={36} rx={10} fill="#5c3f2c" stroke={INK} strokeWidth={9} />
      <rect x={350} y={1276} width={30} height={260} fill="#4a3224" stroke={INK} strokeWidth={8} />
      <circle cx={530} cy={1210} r={300} fill="url(#nt-lamp)" />
      <path d="M 490 1180 L 560 1050 L 630 1180 Z" fill="#ffd88a" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <rect x={554} y={1180} width={16} height={58} fill="#7a5a3a" stroke={INK} strokeWidth={7} />
      <path d="M 510 1240 H 610" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <ellipse cx={560} cy={1240} rx={54} ry={12} fill="#8b6a4a" stroke={INK} strokeWidth={7} />
    </g>
    {/* bed low left */}
    <g>
      <rect x={-160} y={1300} width={430} height={240} rx={30} fill="#6a4a5e" stroke={INK} strokeWidth={10} />
      <rect x={-180} y={1260} width={100} height={280} rx={30} fill="#593c4e" stroke={INK} strokeWidth={10} />
      <rect x={-110} y={1190} width={190} height={90} rx={30} fill="#e6dfd2" stroke={INK} strokeWidth={9} />
      <path d="M 60 1320 q 60 -60 140 -14" stroke="#8a6a80" strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>
    <Floor c1="#262a48" c2="#191c34" planks />
    <ellipse cx={520} cy={1710} rx={460} ry={90} fill="#3f3a66" stroke={INK} strokeWidth={8} opacity={0.9} />
    <ellipse cx={520} cy={1710} rx={360} ry={60} fill="none" stroke="#5f5a8e" strokeWidth={8} strokeDasharray="28 20" />
  </g>
);

export const Backdrop: React.FC<{place: Place; t: number}> = ({place, t}) => {
  switch (place) {
    case 'living': return <Living t={t} />;
    case 'kitchen': return <Kitchen t={t} />;
    case 'bazar': return <Bazar t={t} />;
    case 'office': return <Office t={t} />;
    case 'canteen': return <Canteen t={t} />;
    case 'rain': return <Rain t={t} />;
    case 'owner': return <Owner t={t} />;
    case 'night': return <Night t={t} />;
    default: return <Living t={t} />;
  }
};
