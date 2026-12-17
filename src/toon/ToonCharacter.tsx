import React from 'react';
import {Emo, blinkAmount} from '../art/emotion';
import {MouthP} from '../art/mouth';
import {hash, lighten, darken} from '../engine/util';
import {ToonSpec, PropKey} from './spec';

export type ToonCharProps = {
  spec: ToonSpec;
  uid: string;
  t: number;
  mouth: MouthP;
  speaking: boolean;
  env: number;
  emo: Emo;
  lookX: number;
  lookY: number;
  pose: 'stand' | 'sit' | 'walk';
  walk: number;
  gesture: number;
  hold?: PropKey;
  holdHand?: 'r' | 'l';
  squash?: number;
  shock?: boolean;
  laugh?: boolean;
  cry?: boolean;
  worry?: boolean;
};

const INK = '#241610';
const P = (x: number, y: number) => ({x, y});
const lerp = (a: {x: number; y: number}, b: {x: number; y: number}, k: number) => P(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k);
const path = (a: {x: number; y: number}, b: {x: number; y: number}, c: {x: number; y: number}) =>
  `M ${a.x} ${a.y} Q ${b.x} ${b.y} ${c.x} ${c.y}`;
const poly = (a: {x: number; y: number}, b: {x: number; y: number}, c: {x: number; y: number}) =>
  `M ${a.x} ${a.y} L ${b.x} ${b.y} L ${c.x} ${c.y}`;

type Hand = {x: number; y: number};
type ArmPose = {r: [Hand, Hand, Hand]; l: [Hand, Hand, Hand]}; // shoulder, elbow, hand

const mirror = (p: [Hand, Hand, Hand]): [Hand, Hand, Hand] => [P(-p[0].x, p[0].y), P(-p[1].x, p[1].y), P(-p[2].x, p[2].y)];

const armPoses = (p: ToonCharProps, sw: number): ArmPose => {
  const {t, speaking, gesture} = p;
  const ph = hash(p.spec.id) * 6.28;
  const br = Math.sin(t * 1.7 + ph) * 4;
  const S = (side: 1 | -1): Hand => P(side * sw, -950);
  const relaxR: [Hand, Hand, Hand] = [S(1), P(sw + 44, -770), P(sw + 14, -580 + br)];
  const relaxL: [Hand, Hand, Hand] = mirror([S(1), P(sw + 44, -770), P(sw + 14, -580 - br)]);
  let r = relaxR;
  let l = relaxL;
  const sway = Math.sin(t * 5.4 + ph) * 12 * (0.5 + p.env);
  const g = gesture % 6;
  if (speaking) {
    const R = (el: Hand, ha: Hand): [Hand, Hand, Hand] => [S(1), el, ha];
    if (g === 0) r = R(P(sw + 78, -850), P(sw + 150 + sway, -950 + sway * 0.4));
    else if (g === 1) {
      r = R(P(sw + 78, -845), P(sw + 160 + sway, -915));
      l = [S(-1), P(-sw - 78, -845), P(-sw - 160 - sway, -915)];
    } else if (g === 2) r = R(P(sw + 80, -890), P(sw + 180 + sway * 0.4, -1000));
    else if (g === 3) r = R(P(sw + 34, -810), P(24, -905 + br));
    else if (g === 4) {
      r = R(P(sw + 92, -855), P(sw + 200 + sway, -900));
      l = [S(-1), P(-sw - 92, -855), P(-sw - 200 - sway, -900)];
    } else r = R(P(sw + 82, -860), P(sw + 108 + sway * 0.5, -1035));
  }
  if (p.laugh) {
    r = [S(1), P(sw + 58, -790), P(70, -700 + Math.sin(t * 12) * 5)];
  }
  if (p.cry) {
    r = [S(1), P(sw + 70, -850), P(92, -1110)];
    l = [S(-1), P(-sw - 70, -850), P(-92, -1110)];
  }
  if (p.shock) {
    r = [S(1), P(sw + 84, -835), P(sw + 130, -1050)];
    l = [S(-1), P(-sw - 84, -835), P(-sw - 130, -1050)];
  }
  if (p.worry && !speaking) {
    r = [S(1), P(sw + 66, -820), P(76, -1020 + br)];
  }
  if (p.hold) {
    const holdR: [Hand, Hand, Hand] = [S(1), P(sw + 52, -800), P(sw + 92, -755)];
    const holdL = mirror(holdR);
    if ((p.holdHand ?? 'r') === 'r') r = holdR; else l = holdL;
  }
  return {r, l};
};

const HandShape: React.FC<{h: Hand; skin: [string, string, string]; open: boolean; uid: string}> = ({h, skin, open}) => (
  <g transform={`translate(${h.x} ${h.y})`}>
    <circle r={43} fill={skin[0]} stroke={INK} strokeWidth={9} />
    <circle cx={-14} cy={8} r={16} fill={skin[2]} opacity={0.35} />
    {open && <path d="M -18 16 q 18 14 34 0" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />}
    <path d="M 24 -14 q 16 8 14 26" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);

const Prop: React.FC<{id: PropKey; h: Hand}> = ({id, h}) => {
  const g = `translate(${h.x} ${h.y})`;
  if (id === 'phone')
    return (
      <g transform={`${g} rotate(-8)`}>
        <rect x={-24} y={-58} width={48} height={84} rx={10} fill="#2b3345" stroke={INK} strokeWidth={7} />
        <rect x={-15} y={-48} width={30} height={62} rx={5} fill="#8fd3ff" />
        <circle cx={0} cy={20} r={4} fill="#5b6478" />
      </g>
    );
  if (id === 'bag')
    return (
      <g transform={`${g} translate(26 44)`}>
        <path d="M -42 -66 q 42 -48 84 0" stroke={INK} strokeWidth={7} fill="none" />
        <path d="M -58 -66 h 116 l 14 118 q -72 22 -144 0 z" fill="#d98b3a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <path d="M -28 -2 q 28 16 56 0" stroke="#b26a24" strokeWidth={6} fill="none" />
      </g>
    );
  if (id === 'chai')
    return (
      <g transform={`${g} translate(16 -38)`}>
        <path d="M 4 34 q 28 -6 22 -26" stroke={INK} strokeWidth={7} fill="none" />
        <path d="M -26 -16 h 44 l -8 52 h -28 z" fill="#f4e3c0" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M -22 4 h 36 l -5 28 h -26 z" fill="#c47a3a" />
        <path d="M -10 -32 q 8 -14 0 -26 M 8 -32 q 8 -14 0 -26" stroke="#fff" strokeWidth={5} fill="none" opacity={0.75} strokeLinecap="round" />
      </g>
    );
  if (id === 'notebook')
    return (
      <g transform={`${g} rotate(-10)`}>
        <rect x={-56} y={-42} width={108} height={76} rx={8} fill="#c63c34" stroke={INK} strokeWidth={8} />
        <rect x={-42} y={-28} width={84} height={48} rx={4} fill="#f6ecd6" />
        <path d="M -28 -12 h 54 M -28 2 h 40 M -28 14 h 46" stroke="#9c8a6a" strokeWidth={4} strokeLinecap="round" />
      </g>
    );
  if (id === 'money')
    return (
      <g transform={`${g} rotate(-6)`}>
        <rect x={-58} y={-36} width={116} height={70} rx={8} fill="#6f9f6a" stroke={INK} strokeWidth={8} />
        <rect x={-46} y={-24} width={92} height={46} rx={4} fill="none" stroke="#d9e8cf" strokeWidth={4} />
        <text x={0} y={12} fontSize={30} fontWeight={800} textAnchor="middle" fill="#f6f1dc" fontFamily="Hind Siliguri">৳</text>
      </g>
    );
  if (id === 'tray')
    return (
      <g transform={`${g} translate(10 -30) rotate(-6)`}>
        <rect x={-120} y={-34} width={240} height={68} rx={16} fill="#c99a62" stroke={INK} strokeWidth={8} />
        {[-72, -24, 24, 72].map((x) => <ellipse key={x} cx={x} cy={0} rx={20} ry={15} fill="#e9c58f" stroke={INK} strokeWidth={5} />)}
      </g>
    );
  return null;
};

const Arm: React.FC<{
  pose: [Hand, Hand, Hand];
  spec: ToonSpec;
  side: 1 | -1;
  hold?: PropKey;
  uid: string;
  openHand: boolean;
}> = ({pose, spec, side, hold, uid, openHand}) => {
  const [sh, el, ha] = pose;
  const sl = spec.outfit.sleeve;
  const sleeveCol = spec.outfit.type === 'saree' ? spec.outfit.c3 : spec.outfit.c1;
  const upperEnd = sl === 'long' ? ha : sl === 'rolled' ? el : lerp(sh, el, 0.56);
  const skin = spec.skin;
  const sleeveD = sl === 'long' ? poly(sh, el, ha) : poly(sh, el, upperEnd);
  const skinD = sl === 'long' ? null : sl === 'rolled' ? poly(el, lerp(el, ha, 0.5), ha) : poly(upperEnd, lerp(upperEnd, el, 0.5), lerp(el, ha, 0.55));
  const handSkinD = sl === 'long' ? null : poly(lerp(el, ha, 0.55), lerp(lerp(el, ha, 0.55), ha, 0.5), ha);
  return (
    <g>
      {skinD && <path d={skinD} stroke={INK} strokeWidth={86} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {skinD && <path d={skinD} stroke={skin[0]} strokeWidth={66} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {sl !== 'long' && handSkinD && (
        <>
          <path d={handSkinD} stroke={INK} strokeWidth={88} fill="none" strokeLinecap="round" />
          <path d={handSkinD} stroke={skin[0]} strokeWidth={68} fill="none" strokeLinecap="round" />
        </>
      )}
      <path d={sleeveD} stroke={INK} strokeWidth={92} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={sleeveD} stroke={sleeveCol} strokeWidth={72} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {spec.outfit.type === 'checkShirt' && <path d={sleeveD} stroke={spec.outfit.c2} strokeWidth={72} fill="none" strokeDasharray="12 34" opacity={0.6} />}
      {spec.outfit.type === 'tshirt' && spec.id !== 'x' && <path d={sleeveD} stroke={spec.outfit.c2} strokeWidth={72} fill="none" strokeDasharray="10 58" opacity={0.85} />}
      {sl === 'rolled' && <circle cx={el.x} cy={el.y} r={46} fill={sleeveCol} stroke={INK} strokeWidth={8} />}
      {spec.acc.includes('bangles') && side === -1 && sl !== 'long' && (
        <g transform={`translate(${lerp(el, ha, 0.78).x} ${lerp(el, ha, 0.78).y}) rotate(${Math.atan2(ha.y - el.y, ha.x - el.x) * (180 / Math.PI) + 90})`}>
          <rect x={-34} y={-8} width={68} height={8} rx={4} fill="#e8b23a" stroke={INK} strokeWidth={3} />
          <rect x={-34} y={3} width={68} height={8} rx={4} fill="#d4463a" stroke={INK} strokeWidth={3} />
        </g>
      )}
      {spec.acc.includes('watch') && side === 1 && sl !== 'long' && (
        <circle cx={lerp(el, ha, 0.8).x} cy={lerp(el, ha, 0.8).y} r={30} fill="none" stroke={INK} strokeWidth={12} />
      )}
      <HandShape h={ha} skin={skin} open={openHand} uid={uid} />
      {hold && <Prop id={hold} h={ha} />}
    </g>
  );
};

const Head: React.FC<{p: ToonCharProps; blink: number}> = ({p, blink}) => {
  const {spec, emo, uid, t} = p;
  const skin = spec.skin;
  const rx = 138;
  const ry = 148;
  const hl = emo.lift * 2.1;
  const rot = emo.tilt * 0.58;
  const talk = p.speaking;
  const closed = emo.open < 0.46;
  const smile = emo.smile * 9;
  const mouthW = (52 * p.mouth.w + 6) * (spec.female ? 0.93 : 1) * (1 + Math.max(0, emo.smile) * 0.1);
  const mouthO = Math.max(p.mouth.o * 2.15, emo.mouthOpen * 2.1) * (talk ? 1 : 0.9);
  const open = mouthO > 3.5;
  const faceClip = `tf-${uid}`;
  const mouthClip = `tm-${uid}`;
  const hair = spec.hair;
  const hairHi = lighten(hair, 0.25);
  const cav = `M ${-mouthW} ${-smile * 0.55} Q 0 ${-mouthO * 0.22} ${mouthW} ${-smile * 0.55} Q ${mouthW * 0.78} ${mouthO} 0 ${mouthO} Q ${-mouthW * 0.78} ${mouthO} ${-mouthW} ${-smile * 0.55} Z`;
  const smileD = `M ${-mouthW} ${-smile * 0.75} Q 0 ${smile * 1.8 + 4} ${mouthW} ${-smile * 0.75}`;

  return (
    <g>
      <defs>
        <clipPath id={faceClip}><ellipse cx={0} cy={0} rx={rx} ry={ry} /></clipPath>
        <clipPath id={mouthClip}><path d={cav} /></clipPath>
      </defs>

      {/* back hair */}
      {spec.hairStyle === 'long' && (
        <path d={`M -150 -20 C -186 80 -172 190 -150 250 Q 0 286 150 250 C 172 190 186 80 150 -20 Z`} fill={hair} stroke={INK} strokeWidth={9} />
      )}
      {spec.hairStyle === 'saree' && (
        <path d={`M -154 10 C -180 110 -150 200 -120 240 L 120 240 C 150 200 180 110 154 10 Z`} fill={spec.outfit.c1} stroke={INK} strokeWidth={9} />
      )}
      {spec.hairStyle === 'bun' && (
        <g>
          <circle cx={0} cy={-168} r={52} fill={hair} stroke={INK} strokeWidth={9} />
          <path d="M -26 -182 q 26 -14 52 0" stroke={hairHi} strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
      )}

      {/* ears */}
      <g>
        <ellipse cx={-rx + 4} cy={12} rx={24} ry={32} fill={skin[0]} stroke={INK} strokeWidth={9} />
        <ellipse cx={rx - 4} cy={12} rx={24} ry={32} fill={skin[0]} stroke={INK} strokeWidth={9} />
        <path d={`M ${-rx + 2} 4 q 10 6 6 18 M ${rx - 2} 4 q -10 6 -6 18`} stroke={skin[1]} strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>

      {/* face */}
      <ellipse cx={0} cy={0} rx={rx} ry={ry} fill={skin[0]} stroke={INK} strokeWidth={10} />
      <g clipPath={`url(#${faceClip})`}>
        <ellipse cx={-rx * 0.45} cy={-ry * 0.45} rx={rx * 0.6} ry={ry * 0.36} fill={skin[2]} opacity={0.45} />
        <ellipse cx={rx * 0.72} cy={30} rx={rx * 0.34} ry={ry * 0.62} fill={skin[1]} opacity={0.45} />
        <ellipse cx={-84} cy={56} rx={28} ry={17} fill="#e27262" opacity={0.2 + emo.cheek * 1.6} />
        <ellipse cx={84} cy={56} rx={28} ry={17} fill="#e27262" opacity={0.2 + emo.cheek * 1.6} />
        {spec.facial === 'stubble' && (
          <path d={`M -140 16 Q -70 66 0 60 Q 70 66 140 16 L 140 160 L -140 160 Z`} fill={skin[1]} opacity={0.55} />
        )}
        {spec.age === 2 && (
          <g stroke={skin[1]} strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round">
            <path d="M -66 -74 q 22 -8 44 0 M 22 -74 q 22 -8 44 0" />
            <path d="M -112 18 q -12 10 -8 26 M 112 18 q 12 10 8 26" />
            <path d="M -34 38 q -6 14 -2 26 M 34 38 q 6 14 2 26" />
          </g>
        )}
      </g>

      {/* brows */}
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(${side * 56} ${-72 - hl - (side === -1 ? emo.asym * 2.2 : 0)}) rotate(${side * rot})`}>
          <path d={`M -34 4 Q 0 ${spec.hairStyle === 'short' ? -2 : -10} 34 2`} stroke={spec.hairStyle === 'topi' || spec.hairStyle === 'saree' || spec.hairStyle === 'bald' ? '#cfc9bd' : hair} strokeWidth={spec.female ? 11 : 15} fill="none" strokeLinecap="round" />
        </g>
      ))}

      {/* eyes */}
      {[-1, 1].map((side) => {
        const cx = side * 56;
        const cy = -16;
        if (closed) {
          return <path key={side} d={`M ${cx - 34} ${cy + 6} Q ${cx} ${cy - 30} ${cx + 34} ${cy + 6}`} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />;
        }
        const erx = 35;
        const ery = 40 * Math.min(1.15, emo.open);
        const clip = `te-${uid}-${side}`;
        return (
          <g key={side}>
            <defs><clipPath id={clip}><ellipse cx={cx} cy={cy} rx={erx} ry={ery} /></clipPath></defs>
            <ellipse cx={cx} cy={cy} rx={erx} ry={ery} fill="#fffdf8" stroke={INK} strokeWidth={9} />
            <g clipPath={`url(#${clip})`}>
              <g transform={`translate(${p.lookX * 9} ${p.lookY * 6})`}>
                <circle cx={cx} cy={cy + 2} r={21} fill="#5a3a22" stroke={INK} strokeWidth={5} />
                <circle cx={cx} cy={cy + 3} r={11} fill="#120a06" />
                <circle cx={cx - 7} cy={cy - 5} r={7} fill="#fff" />
                <circle cx={cx + 7} cy={cy + 10} r={3.5} fill="#fff" opacity={0.7} />
              </g>
              {/* upper lid shade for blink */}
              <rect x={cx - erx - 2} y={cy - ery - 2} width={erx * 2 + 4} height={ery * 2 * Math.max(0, blink) * 0.92} fill={skin[0]} />
            </g>
            <path d={`M ${cx - erx} ${cy - 4} Q ${cx} ${cy - ery - 6} ${cx + erx} ${cy - 4}`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
          </g>
        );
      })}

      {/* nose */}
      <path d="M -4 18 Q -22 40 0 46 Q 18 44 20 36" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* mouth */}
      <g transform="translate(0 86)">
        {open ? (
          <g>
            <path d={cav} fill="#5a1420" />
            <g clipPath={`url(#${mouthClip})`}>
              {p.mouth.teeth > 0.08 && <rect x={-mouthW} y={-8} width={mouthW * 2} height={Math.min(16, mouthO * 0.5) + 4} fill="#fffaf0" />}
              {p.mouth.tongue > 0.08 && <ellipse cx={0} cy={mouthO * 0.92} rx={mouthW * 0.55} ry={Math.max(4, mouthO * 0.34)} fill="#d95f70" />}
              {emo.smile > 0.9 && mouthO > 10 && <path d={`M ${-mouthW} 12 Q 0 26 ${mouthW} 12`} stroke="#fffaf0" strokeWidth={10} fill="none" />}
            </g>
            <path d={cav} fill="none" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          </g>
        ) : (
          <path d={smileD} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
        )}

        {/* facial hair */}
        {spec.facial === 'moustache' && (
          <path d="M -50 4 Q -24 -16 0 -4 Q 24 -16 50 4 Q 24 14 0 6 Q -24 14 -50 4 Z" fill={hair} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        )}
        {spec.facial === 'stubble' && (
          <path d="M -46 12 Q -20 -8 0 2 Q 20 -8 46 12 Q 22 22 0 14 Q -22 22 -46 12 Z" fill={hair} opacity={0.75} />
        )}
        {(spec.facial === 'greyBeard' || spec.facial === 'whiteBeard') && (
          <g>
            <path d="M -106 6 C -108 70 -66 136 0 150 C 66 136 108 70 106 6 C 78 44 46 44 0 26 C -46 44 -78 44 -106 6 Z" fill={spec.facial === 'whiteBeard' ? '#f4f1e8' : '#8d8a84'} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
            <path d="M -54 2 Q -26 -18 0 -6 Q 26 -18 54 2 Q 24 14 0 6 Q -24 14 -54 2 Z" fill={spec.facial === 'whiteBeard' ? '#fffdf6' : '#a09c95'} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
            <path d="M -40 80 q 10 24 4 44 M 0 90 q 4 26 0 48 M 40 80 q -10 24 -4 44" stroke="#cfc9ba" strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        )}
      </g>

      {/* front hair / headwear */}
      {spec.hairStyle === 'short' && (
        <path d={`M -142 -14 C -152 -104 -84 -ry -8 -ry -10 C 76 -ry -10 148 -104 142 -16 C 122 -70 66 -86 16 -92 C -46 -88 -108 -68 -142 -14 Z`} fill={hair} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      )}
      {spec.hairStyle === 'side' && (
        <g>
          <path d={`M -142 -12 C -152 -108 -82 -ry -8 -ry -12 C 80 -ry -12 150 -106 142 -18 C 126 -72 88 -70 30 -66 C 20 -98 -50 -96 -142 -12 Z`} fill={hair} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <path d="M -66 -120 Q 0 -136 62 -112" stroke={hairHi} strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
      )}
      {spec.hairStyle === 'curly' && (
        <path d={`M -144 -6 C -170 -80 -120 -140 -78 -132 C -70 -172 -8 -182 8 -144 C 46 -176 108 -150 100 -108 C 152 -98 164 -40 140 -6 C 122 -58 84 -80 26 -84 C -30 -92 -104 -72 -144 -6 Z`} fill={hair} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      )}
      {spec.hairStyle === 'bun' && (
        <path d={`M -144 -8 C -156 -104 -88 -ry -4 -ry -8 C 84 -ry -8 150 -104 143 -14 C 112 -78 58 -90 8 -96 C -52 -90 -112 -66 -144 -8 Z`} fill={hair} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      )}
      {spec.hairStyle === 'long' && (
        <g>
          <path d={`M -144 -8 C -156 -104 -88 -ry -4 -ry -8 C 84 -ry -8 150 -104 143 -14 C 104 -72 38 -92 -20 -90 C -72 -84 -118 -62 -144 -8 Z`} fill={hair} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <path d="M -64 -118 Q 0 -134 64 -112" stroke={hairHi} strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
      )}
      {spec.hairStyle === 'bald' && (
        <path d={`M -138 6 C -152 -22 -150 -52 -134 -72 C -128 -34 -124 -12 -118 6 Z M 138 6 C 152 -22 150 -52 134 -72 C 128 -34 124 -12 118 6 Z`} fill={hair} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      )}
      {spec.hairStyle === 'topi' && (
        <g>
          <path d={`M -138 -34 C -146 -160 -74 -196 -4 -198 C 72 -198 146 -158 138 -34 Q 0 -66 -138 -34 Z`} fill="#fbfaf4" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <path d={`M -136 -46 Q 0 -78 136 -46`} stroke="#d8cfb4" strokeWidth={7} fill="none" />
          {[-90, -52, -14, 24, 62, 100].map((x) => <path key={x} d={`M ${x - 8} -58 l 8 -10 l 8 10`} stroke="#c9b071" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
          <path d={`M -100 -150 Q 0 -176 100 -150`} stroke="#e3ded0" strokeWidth={6} fill="none" />
        </g>
      )}
      {spec.hairStyle === 'saree' && (
        <g>
          <path d={`M -150 30 C -176 -80 -98 -180 0 -184 C 98 -180 176 -80 150 30 C 142 -60 82 -106 0 -108 C -82 -106 -142 -60 -150 30 Z`} fill={spec.outfit.c1} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <path d={`M -146 18 C -168 -76 -96 -168 0 -172`} stroke={spec.outfit.c2} strokeWidth={12} fill="none" />
          <path d={`M -136 -24 C -142 -92 -84 -150 0 -156 C 84 -150 142 -92 136 -24 C 118 -72 70 -100 0 -102 C -70 -100 -118 -72 -136 -24 Z`} fill={hair} stroke={INK} strokeWidth={9} />
        </g>
      )}

      {/* accessories */}
      {spec.acc.includes('glasses') && (
        <g fill="#d9efff" fillOpacity={0.22} stroke={INK} strokeWidth={8}>
          <circle cx={-56} cy={-16} r={46} />
          <circle cx={56} cy={-16} r={46} />
          <path d="M -10 -20 Q 0 -28 10 -20" fill="none" />
          <path d={`M -102 -20 L ${-136} -12 M 102 -20 L 136 -12`} fill="none" />
        </g>
      )}
      {spec.acc.includes('bindi') && <circle cx={0} cy={-88} r={9} fill="#c62828" stroke={INK} strokeWidth={3} />}
      {emo.sweat > 0.25 && [0, 1].map((i) => {
        const k = (t * 1.3 + i * 0.5) % 1;
        return <path key={i} d="M 0 0 q 10 16 0 26 q -10 -10 0 -26 Z" fill="#bfe4ff" stroke={INK} strokeWidth={3} opacity={(1 - k) * 0.95} transform={`translate(${rx - 10 + i * 18} ${-80 + k * 40}) `} />;
      })}
      {emo.tears > 0.4 && [-1, 1].map((s) => {
        const k = (t * 0.9 + (s === 1 ? 0.4 : 0)) % 1;
        return (
          <g key={s}>
            <path d={`M ${s * 56} 24 Q ${s * 62} 70 ${s * 56} 118`} stroke="#bfe4ff" strokeWidth={8} fill="none" opacity={0.45} strokeLinecap="round" />
            <path d="M 0 0 q 11 19 0 30 q -11 -11 0 -30 Z" fill="#cdeaff" stroke={INK} strokeWidth={3} opacity={0.95} transform={`translate(${s * 56} ${26 + k * 90})`} />
          </g>
        );
      })}
    </g>
  );
};

const Legs: React.FC<{p: ToonCharProps; hw: number; sw: number}> = ({p, hw, sw}) => {
  const {spec, pose, walk} = p;
  const b = spec.bottom;
  const walking = pose === 'walk';
  const ang = walking ? Math.sin(walk) * 13 : 0;
  const legW = 58 * spec.build;
  const sh = spec.shoes;
  return (
    <g>
      {[-1, 1].map((side) => {
        const x = side * (legW + 14);
        const a = side === 1 ? ang : -ang;
        return (
          <g key={side} transform={`translate(${x} -560) rotate(${a})`}>
            <rect x={-legW / 2} y={0} width={legW} height={520} rx={26} fill={b.c1} stroke={INK} strokeWidth={10} />
            {b.type === 'jeans' && <path d={`M ${-legW / 2 + 12} 40 V 460`} stroke={b.c2} strokeWidth={7} opacity={0.7} strokeLinecap="round" />}
            <path d="M -legW / 2 - 4 560 Q -legW / 2 - 6 590 legW / 2 + 18 596 Q legW / 2 + 18 566 legW / 2 556 Z" fill={sh} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            <path d={`M -18 580 h 44`} stroke={lighten(sh, 0.35)} strokeWidth={7} strokeLinecap="round" opacity={0.7} />
          </g>
        );
      })}
      {walking && <path d="M -90 -4 h 180" stroke={INK} strokeWidth={6} opacity={0.15} />}
      {/* build unused but keeps signature stable */}
      {false && <path d={`M ${sw} ${hw}`} />}
    </g>
  );
};

const Torso: React.FC<{p: ToonCharProps; sw: number; hw: number}> = ({p, sw, hw}) => {
  const {spec, uid} = p;
  const o = spec.outfit;
  const clip = `tt-${uid}`;
  const body = `M ${-sw} -966 Q ${-sw - 10} -880 ${-hw - 8} -820 L ${-hw} -536 Q 0 -516 ${hw} -536 L ${hw + 8} -820 Q ${sw + 10} -880 ${sw} -966 Q 0 -1020 ${-sw} -966 Z`;
  const longBody = `M ${-sw} -966 Q ${-sw - 10} -880 ${-hw - 10} -820 L ${-hw - 24} -430 Q 0 -406 ${hw + 24} -430 L ${hw + 10} -820 Q ${sw + 10} -880 ${sw} -966 Q 0 -1020 ${-sw} -966 Z`;
  const shape = o.type === 'panjabi' || o.type === 'kurta' ? longBody : body;
  const base = o.type === 'saree' ? o.c3 : o.c1;
  return (
    <g>
      <defs><clipPath id={clip}><path d={shape} /></clipPath></defs>
      {/* neck */}
      <rect x={-40} y={-1070} width={80} height={90} rx={26} fill={spec.skin[1]} stroke={INK} strokeWidth={9} />
      <rect x={-40} y={-1070} width={80} height={36} rx={22} fill={spec.skin[0]} />
      <path d={shape} fill={o.type === 'saree' ? o.c3 : o.c1} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <g clipPath={`url(#${clip})`}>
        {/* shading */}
        <path d={`M ${hw - 20} -830 L ${hw + 20} -820 L ${hw + 20} -520 L ${hw - 30} -520 Z`} fill={darken(base, 0.18)} opacity={0.4} />
        {o.type === 'checkShirt' && (
          <g stroke={o.c2} strokeWidth={11} opacity={0.9}>
            {Array.from({length: 9}).map((_, i) => <path key={`v${i}`} d={`M ${-sw - 20 + i * 40} -1040 V -500`} />)}
            {Array.from({length: 14}).map((_, i) => <path key={`h${i}`} d={`M ${-sw - 40} ${-1000 + i * 40} H ${sw + 40}`} />)}
          </g>
        )}
        {o.type === 'tshirt' && (
          <g>
            <rect x={-sw} y={-770} width={sw * 2} height={34} fill={o.c2} />
            <rect x={-sw} y={-700} width={sw * 2} height={20} fill={o.c2} opacity={0.9} />
          </g>
        )}
        {o.type === 'shirt' && <path d={`M 0 -1010 V -520`} stroke={darken(o.c1, 0.25)} strokeWidth={6} />}
        {o.type === 'panjabi' && (
          <g>
            <path d="M 0 -1000 V -450" stroke={darken(o.c1, 0.22)} strokeWidth={6} />
            {[-940, -880, -820, -760, -700].map((y) => <circle key={y} cx={0} cy={y} r={8} fill={o.c2} stroke={INK} strokeWidth={3} />)}
          </g>
        )}
        {o.type === 'kurta' && (
          <g>
            <path d={`M 0 -990 V -450`} stroke={darken(o.c1, 0.25)} strokeWidth={5} opacity={0.7} />
            <path d={`M ${-sw + 6} -985 L 10 -760 L 46 -985`} fill="none" stroke={o.c3} strokeWidth={22} opacity={0.95} strokeLinejoin="round" />
          </g>
        )}
        {o.type === 'saree' && (
          <g>
            <path d={`M ${-sw} -990 Q -10 -860 ${sw + 6} -700 L ${sw + 6} -520 L ${hw - 26} -520 L ${-10} -760 L ${-sw - 14} -880 Z`} fill={o.c1} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
            <path d={`M ${-sw + 8} -978 Q 0 -862 ${sw - 2} -708`} stroke={o.c2} strokeWidth={16} fill="none" />
          </g>
        )}
      </g>
      {/* collars & details */}
      {o.type === 'checkShirt' && (
        <g>
          <path d={`M -46 -1012 L 0 -948 L -14 -1000 Z M 46 -1012 L 0 -948 L 14 -1000 Z`} fill={o.c1} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <rect x={-92} y={-830} width={54} height={54} rx={8} fill="none" stroke={INK} strokeWidth={7} />
          {[-900, -840, -780, -720, -660].map((y) => <circle key={y} cx={0} cy={y} r={7} fill="#f5efe2" stroke={INK} strokeWidth={3} />)}
        </g>
      )}
      {o.type === 'shirt' && (
        <g>
          <path d={`M -48 -1012 L 0 -940 L -16 -1000 Z`} fill={o.c1} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <path d={`M 48 -1012 L 0 -940 L 16 -1000 Z`} fill={o.c1} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          {spec.id === 'kamal' && <path d={`M -14 -952 L 14 -952 L 30 -610 L 0 -560 L -30 -610 Z`} fill={o.c2} stroke={INK} strokeWidth={7} strokeLinejoin="round" />}
          {[-900, -820, -740, -660].map((y) => <circle key={y} cx={0} cy={y} r={7} fill={o.c3} stroke={INK} strokeWidth={3} />)}
          <rect x={-100} y={-828} width={52} height={52} rx={8} fill="none" stroke={INK} strokeWidth={7} />
        </g>
      )}
      {o.type === 'tshirt' && (
        <path d="M -56 -1008 Q 0 -930 56 -1008" stroke={o.c3} strokeWidth={20} fill="none" strokeLinecap="round" />
      )}
      {o.type === 'panjabi' && (
        <g>
          <path d="M -44 -1014 Q 0 -974 44 -1014" stroke={o.c1} strokeWidth={22} fill="none" />
          <path d="M -44 -1014 Q 0 -974 44 -1014" stroke={INK} strokeWidth={8} fill="none" />
        </g>
      )}
      {spec.acc.includes('gamcha') && (
        <g>
          {[-62, 62].map((x) => (
            <g key={x} transform={`translate(${x} -1010)`}>
              <rect x={-24} y={0} width={48} height={330} rx={10} fill="#c63c34" stroke={INK} strokeWidth={8} />
              <g clipPath="none" stroke="#fff" strokeWidth={8} opacity={0.9}>
                {Array.from({length: 6}).map((_, i) => <path key={i} d={`M -24 ${20 + i * 54} H 24`} />)}
              </g>
              <path d="M 0 6 V 320" stroke="#fff" strokeWidth={8} opacity={0.8} strokeDasharray="22 22" />
            </g>
          ))}
        </g>
      )}
      {spec.acc.includes('chain') && <path d="M -34 -1004 Q 0 -950 34 -1004" stroke="#e8b23a" strokeWidth={10} fill="none" strokeLinecap="round" />}
    </g>
  );
};

const SareeSkirt: React.FC<{p: ToonCharProps; hw: number}> = ({p, hw}) => {
  const {spec, pose, walk, t} = p;
  const o = spec.outfit;
  const sway = (pose === 'walk' ? Math.sin(walk) * 22 : 0) + Math.sin(t * 1.2) * 4;
  const top = -640;
  return (
    <g>
      <path d={`M ${-hw - 14} ${top} L ${hw + 14} ${top} L ${hw + 76 + sway} -14 Q 0 22 ${-hw - 76 + sway} -14 Z`} fill={o.c1} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d={`M ${-hw - 74 + sway} -70 Q 0 -36 ${hw + 74 + sway} -70 L ${hw + 76 + sway} -14 Q 0 22 ${-hw - 76 + sway} -14 Z`} fill={o.c2} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {[-0.55, -0.18, 0.2, 0.56].map((k) => (
        <path key={k} d={`M ${(hw + 10) * k} ${top + 14} Q ${(hw + 50) * k + sway * 0.4} -320 ${(hw + 70) * k + sway} -96`} stroke={darken(o.c1, 0.25)} strokeWidth={7} fill="none" opacity={0.55} strokeLinecap="round" />
      ))}
      <ellipse cx={-56 + sway * 0.5} cy={-4} rx={44} ry={16} fill={spec.shoes} stroke={INK} strokeWidth={7} />
      <ellipse cx={56 + sway * 0.5} cy={-4} rx={44} ry={16} fill={spec.shoes} stroke={INK} strokeWidth={7} />
    </g>
  );
};

export const ToonCharacter: React.FC<ToonCharProps> = (p) => {
  const {spec, t, emo, uid} = p;
  const ph = hash(spec.id) * 6.28;
  const breath = Math.sin(t * 1.7 + ph);
  const sit = p.pose === 'sit';
  const walking = p.pose === 'walk';
  const bob = walking ? Math.abs(Math.sin(p.walk)) * -16 : 0;
  const sw = (spec.female ? 112 : 122) * spec.build;
  const hw = (spec.female ? 92 : 102) * spec.build;
  const arms = armPoses(p, sw);
  const blink = blinkAmount(t, spec.id + uid, emo.open);
  const talkBob = p.speaking ? Math.sin(t * 8 + ph) * 5 * (0.4 + p.env) : 0;
  const shake = emo.shake ? Math.sin(t * 26) * 7 * emo.shake : 0;
  const roll = Math.sin(t * 0.8 + ph) * 1.4 + (p.speaking ? Math.sin(t * 4.6 + ph) * 2.4 * (0.4 + p.env) : 0) + emo.headTilt + (p.laugh ? Math.sin(t * 12) * 3 : 0);
  const headY = -breath * 2 + talkBob + emo.headDown * 1.3 + (arms.r[2].y < -950 ? -6 : 0);
  const sitDrop = sit ? 330 : 0;
  const skirt = spec.bottom.type === 'saree';
  const walkPhase = walking ? p.walk : 0;
  return (
    <g transform={`translate(0 ${bob}) scale(${spec.height}) translate(0 ${-4 * (1 - spec.height)})`}>
      {/* shadow */}
      <ellipse cx={0} cy={8} rx={170 * spec.build} ry={26} fill="#000" opacity={0.2} />
      <g transform={`translate(${shake * 0.6} ${sitDrop + (p.squash ?? 0) * 220}) scale(${1 - (p.squash ?? 0) * 0.25} ${1 + (p.squash ?? 0) * 0.35})`}>
        {skirt ? <SareeSkirt p={{...p, walk: walkPhase}} hw={hw} /> : <Legs p={{...p, walk: walkPhase}} hw={hw} sw={sw} />}
        <g transform={`translate(0 ${breath * -2})`}>
          <Arm pose={arms.l} spec={spec} side={-1} hold={p.hold && p.holdHand === 'l' ? p.hold : undefined} uid={`${uid}l`} openHand={p.speaking || !!p.shock || !!p.laugh} />
          <Torso p={p} sw={sw} hw={hw} />
          <Arm pose={arms.r} spec={spec} side={1} hold={p.hold && (p.holdHand ?? 'r') === 'r' ? p.hold : undefined} uid={`${uid}r`} openHand={p.speaking || !!p.shock || !!p.laugh} />
          <g transform={`translate(${shake * 0.4} ${-1218 + headY}) rotate(${roll + shake * 0.5}) scale(1.1)`}>
            <Head p={p} blink={blink} />
          </g>
          {p.hold === 'tray' && (
            <g transform={`translate(${arms.r[2].x + 10} ${arms.r[2].y - 34})`}>
              <Prop id="tray" h={P(0, 0)} />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};
