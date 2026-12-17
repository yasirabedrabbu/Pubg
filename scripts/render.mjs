#!/usr/bin/env node
// ---------------------------------------------------------------
// রেন্ডার হেল্পার — একটা একটা রিল, ফুল ভিডিও, প্রিভিউ বা স্পেশাল অপশন
//
//   node scripts/render.mjs reel01                # শুধু reel01 (60fps, 1080x1920)
//   node scripts/render.mjs all                   # reel01..reel10 + long (সব)
//   node scripts/render.mjs long                  # ফুল ভিডিও (1920x1080)
//   node scripts/render.mjs reel01 --preview      # ফাস্ট প্রিভিউ (0.5x সাইজ, CRF 28)
//   node scripts/render.mjs reel01 --frames=0-299 # শুধু ৫ সেকেন্ড (ফ্রেম ০–২৯৯)
//   node scripts/render.mjs reel01 --still=560    # একটা ফ্রেম PNG
//   node scripts/render.mjs reel01 --still=560 --out=out/thumb.png
//   node scripts/render.mjs reel01 --scale=0.5 --crf=20 --concurrency=4
//   node scripts/render.mjs reel01 --codec=h265 --audio-bitrate=192k
//   node scripts/render.mjs --list                # কোন কোন আইডি আছে
// ---------------------------------------------------------------
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ENTRY = 'src/index.ts';

const args = process.argv.slice(2);
const flags = {};
const positional = [];
for (const a of args) {
  if (a.startsWith('--')) {
    const [k, ...rest] = a.slice(2).split('=');
    flags[k] = rest.length ? rest.join('=') : true;
  } else positional.push(a);
}

// public/reelXX ফোল্ডার থেকে আইডি, সাথে long (যদি src/data.ts-এ থাকে)
const reels = fs
  .readdirSync(path.join(root, 'public'), {withFileTypes: true})
  .filter((d) => d.isDirectory() && /^reel\d+$/.test(d.name))
  .map((d) => d.name)
  .sort();
const ids = [...reels, 'long'];

if (flags.list) {
  console.log(ids.join('\n'));
  process.exit(0);
}
if (flags.help || flags.h || positional.length === 0) {
  console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 17).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  process.exit(0);
}

const target = positional[0];
const targets = target === 'all' ? ids : [target];
for (const t of targets) {
  if (!ids.includes(t)) {
    console.error(`Unknown id "${t}". Available: ${ids.join(', ')} (or "all")`);
    process.exit(1);
  }
}

// সরাসরি node দিয়ে Remotion CLI চালাই — Windows-এ ফাঁকা স্পেসওয়ালা পাথ (যেমন "Video for reels")
// shell quoting-এ ভেঙে না যায়।
const cli = path.join(root, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
const run = (cliArgs) => {
  console.log(`\n> remotion ${cliArgs.join(' ')}\n`);
  const r = spawnSync(process.execPath, [cli, ...cliArgs], {cwd: root, stdio: 'inherit'});
  if (r.status !== 0) process.exit(r.status ?? 1);
};

const outDir = path.join(root, typeof flags.outdir === 'string' ? flags.outdir : 'out');
const stillFrame = flags.still !== undefined && flags.still !== true ? String(flags.still) : null;
const preview = Boolean(flags.preview);

if (stillFrame !== null) {
  if (targets.length > 1) {
    console.error('--still শুধু একটা আইডির সাথে ব্যবহার করুন (যেমন: reel01 --still=560)');
    process.exit(1);
  }
  const out = typeof flags.out === 'string' ? path.resolve(root, flags.out) : path.join(outDir, 'stills', `${targets[0]}_${stillFrame}.png`);
  fs.mkdirSync(path.dirname(out), {recursive: true});
  const a = ['still', ENTRY, targets[0], out, `--frame=${stillFrame}`];
  if (flags.gl) a.push(`--gl=${flags.gl}`);
  if (flags.scale) a.push(`--scale=${flags.scale}`);
  if (flags.log) a.push(`--log=${flags.log}`);
  run(a);
  process.exit(0);
}

if (typeof flags.out === 'string' && targets.length > 1) {
  console.error('--out শুধু একটা আইডির সাথে ব্যবহার করুন, সবগুলোর জন্য --outdir দিন');
  process.exit(1);
}
fs.mkdirSync(outDir, {recursive: true});

for (const t of targets) {
  const out = typeof flags.out === 'string' ? path.resolve(root, flags.out) : path.join(outDir, `${t}.mp4`);
  const a = ['render', ENTRY, t, out];
  if (preview) a.push('--scale=0.5', '--crf=28', '--concurrency=4');
  if (flags.frames) a.push(`--frames=${flags.frames}`);
  if (flags.scale) a.push(`--scale=${flags.scale}`);
  if (flags.crf) a.push(`--crf=${flags.crf}`);
  if (flags.concurrency) a.push(`--concurrency=${flags.concurrency}`);
  if (flags.codec) a.push(`--codec=${flags.codec}`);
  if (flags['audio-bitrate']) a.push(`--audio-bitrate=${flags['audio-bitrate']}`);
  if (flags.fps) a.push(`--fps=${flags.fps}`);
  if (flags.gl) a.push(`--gl=${flags.gl}`);
  if (flags.log) a.push(`--log=${flags.log}`);
  run(a);
}
console.log(`\nDone → ${outDir}`);
