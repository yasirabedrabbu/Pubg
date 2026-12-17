import {CHARS, CharSpec} from '../art/characters';

type Top = CharSpec['top'];
const top = (style: Top['style'], c1: string, c2: string): Top => ({style, c1, c2, c3: '#ffffff', sleeve: 'long'});
const girl = (c1: string, c2: string, height: number): CharSpec => ({...CHARS.shiuli, height, hairStyle: 'short', acc: [],
  top: top('panjabi', c1, c2), bottom: {style: 'trousers', c1: '#3d3552', c2: '#2a2440'}});
const man = (c1: string, c2: string, extra: Partial<CharSpec> = {}): CharSpec =>
  ({...CHARS.rafiq, facial: 'none', acc: [], top: top('checkShirt', c1, c2), ...extra});

export const CAST: Record<string, CharSpec> = {
  shirin: {...CHARS.shiuli, height: 0.95},
  amena: {...CHARS.ma},
  mitu: girl('#8e5bb5', '#f3d9ff', 0.9),
  tania: girl('#1f8a8a', '#d5f5f0', 0.93),
  sajib: man('#3f6fb5', '#e3e9f1'),
  matin: man('#8a8f6a', '#eef0e0', {age: 1, facial: 'moustache', acc: ['glasses']}),
  rayhan: man('#e47b2d', '#f6d7a8', {hairStyle: 'slick', height: 0.95}),
  rifat: man('#c62828', '#ffd23f', {height: 0.66}),
  bacchu: man('#5a8f4e', '#dcefd6', {facial: 'stubble', build: 1.1}),
  kamal: {...CHARS.member, acc: ['glasses']},
  kashem: {...CHARS.chacha},
};