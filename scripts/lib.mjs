// Common helpers for the metadata / asset scripts.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const FPS = 60;
export const OUTRO_SEC = 3.4;
export const GAP_SEC = 1.2;

export const bnDigits = (v) => String(v).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

export const toSec = (s) => {
  const [h, m, rest] = s.trim().split(':');
  return +h * 3600 + +m * 60 + parseFloat(rest.replace(',', '.'));
};

export const fmtTime = (seconds) => {
  const total = Math.max(0, Math.floor(seconds));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

export const loadContent = () => JSON.parse(fs.readFileSync(path.join(root, 'content/reels.json'), 'utf8'));

export const reelIds = () =>
  fs
    .readdirSync(path.join(root, 'public'), {withFileTypes: true})
    .filter((d) => d.isDirectory() && /^reel\d+$/.test(d.name))
    .map((d) => d.name)
    .sort();

export const parseSrt = (id) => {
  const file = path.join(root, 'public', id, `${id}.srt`);
  const raw = fs.readFileSync(file, 'utf8').replace(/\r/g, '').trim();
  return raw
    .split(/\n\n+/)
    .map((block) => {
      const lines = block.split('\n');
      const ti = lines.findIndex((l) => l.includes('-->'));
      if (ti < 0) return null;
      const [a, b] = lines[ti].split('-->');
      return {start: toSec(a), end: toSec(b), text: lines.slice(ti + 1).join(' ').trim()};
    })
    .filter(Boolean);
};

export const reelStat = (id) => {
  const cues = parseSrt(id);
  const lastEnd = cues.length ? cues[cues.length - 1].end : 0;
  const frames = Math.ceil((lastEnd + GAP_SEC + OUTRO_SEC) * FPS);
  return {id, cues, lastEnd, frames, durationSec: frames / FPS};
};

// "all" / omitted → every reel + long; otherwise the given ids (validated).
export const resolveTargets = (argv) => {
  const ids = reelIds();
  const valid = [...ids, 'long'];
  const args = argv.filter((a) => !a.startsWith('--'));
  if (!args.length || args.includes('all')) return valid;
  for (const a of args) {
    if (!valid.includes(a)) {
      throw new Error(`Unknown id "${a}". Available: ${ids.join(', ')}, long (or "all")`);
    }
  }
  return [...new Set(args)];
};

export const ensureDir = (dir) => fs.mkdirSync(dir, {recursive: true});

export const publishDir = (id) => path.join(root, 'out', 'publish', id);
