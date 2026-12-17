import {staticFile} from 'remotion';

export const FPS = 60;
export const IDS = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'].map((n) => `reel${n}`);

export type MouthCue = {start: number; end: number; value: string};
export type Cue = {start: number; end: number; text: string};
export type ReelData = {id: string; cues: Cue[]; frames: number};

const sec = (s: string) => {
  const [h, m, rest] = s.trim().split(':');
  return +h * 3600 + +m * 60 + parseFloat(rest.replace(',', '.'));
};

export const loadReel = async (id: string): Promise<ReelData> => {
  const res = await fetch(staticFile(`${id}/${id}.srt`));
  if (!res.ok) throw new Error(`SRT paoa jay nai: ${id}`);
  const raw = (await res.text()).replace(/\r/g, '').trim();
  const cues = raw.split(/\n\n+/).map((block) => {
    const [, time, ...lines] = block.split('\n');
    const [a, b] = time.split('-->');
    return {start: sec(a), end: sec(b), text: lines.join(' ')};
  });
  // + 1.2s breathing room, + 3.4s outro card (like/comment/follow/subscribe)
  return {id, cues, frames: Math.ceil((cues[cues.length - 1].end + 1.2 + 3.4) * FPS)};
};
