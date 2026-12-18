#!/usr/bin/env node
// Doctor — প্রজেক্ট রেডি কিনা চেক করে:
//   node scripts/doctor.mjs
// প্রতিটি public/<id>/ এর audio + srt, cue সংখ্যা, শেষ কিউয়ের সময়, মোট ভিডিও দৈর্ঘ্য,
// src/env.json-এ এন্ট্রি আছে কিনা, আর fps/রেজোলিউশন।
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');
const env = fs.existsSync(path.join(root, 'src/env.json')) ? JSON.parse(fs.readFileSync(path.join(root, 'src/env.json'), 'utf8')) : {};
const FPS = 60;

const sec = (s) => {
  const [h, m, r] = s.trim().split(':');
  return +h * 3600 + +m * 60 + parseFloat(r.replace(',', '.'));
};

const dirs = fs.existsSync(pub)
  ? fs.readdirSync(pub, {withFileTypes: true}).filter((d) => d.isDirectory() && /^reel\d+$/.test(d.name)).map((d) => d.name).sort()
  : [];

if (!dirs.length) {
  console.log('❌ public/reelXX/ ফোল্ডার নেই। প্রতিটি রিলের জন্য public/reel01/reel01.mp3 + reel01.srt রাখুন।');
  process.exit(1);
}

let ok = true;
let total = 0;
console.log('id       audio        cues   শেষ কিউ    ভিডিও       env');
for (const id of dirs) {
  const dir = path.join(pub, id);
  const audio = ['wav', 'mp3', 'm4a', 'webm', 'ogg'].find((e) => fs.existsSync(path.join(dir, `${id}.${e}`)));
  const srtPath = path.join(dir, `${id}.srt`);
  const hasSrt = fs.existsSync(srtPath);
  let cues = [];
  if (hasSrt) {
    const raw = fs.readFileSync(srtPath, 'utf8').replace(/\r/g, '').trim();
    cues = raw
      .split(/\n\n+/)
      .map((b) => {
        const lines = b.split('\n');
        const ti = lines.findIndex((l) => l.includes('-->'));
        if (ti < 0) return null;
        const [a, b2] = lines[ti].split('-->');
        return {start: sec(a), end: sec(b2), text: lines.slice(ti + 1).join(' ')};
      })
      .filter(Boolean);
  }
  const lastEnd = cues.length ? cues[cues.length - 1].end : 0;
  const frames = Math.ceil((lastEnd + 1.2 + 3.4) * FPS);
  const envOk = Array.isArray(env[id]) && Math.abs(env[id].length / 60 - lastEnd) < 2.5;
  const good = !!audio && hasSrt && cues.length > 0 && envOk;
  if (!good) ok = false;
  total += frames;
  console.log(
    `${id.padEnd(8)} ${(audio ?? '❌ NONE').padEnd(12)} ${String(cues.length).padStart(4)}   ${lastEnd.toFixed(2).padStart(6)}s   ${(frames / FPS).toFixed(2).padStart(6)}s   ${envOk ? '✓' : '❌ (npm run env চালান)'}${audio ? '' : ' ← অডিও নেই'}${hasSrt ? '' : ' ← SRT নেই'}`
  );
}
console.log(`\nlong: ${(total / FPS).toFixed(2)}s (${total} frames @ ${FPS}fps, 1920x1080)\n`);
console.log(ok ? '✅ সব রেডি — npm run render -- reel01 / npm run render:all' : '⚠️  উপরের ❌ গুলো ঠিক করুন (অডিও + SRT + npm run env), তারপর আবার চেক করুন।');
process.exit(ok ? 0 : 1);
