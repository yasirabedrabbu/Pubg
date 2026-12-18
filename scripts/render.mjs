#!/usr/bin/env node
// ---------------------------------------------------------------
// রেন্ডার হেল্পার — একটা একটা রিল অথবা সব
//
//   node scripts/render.mjs reel01     # শুধু reel01 → out/reel01.mp4
//   node scripts/render.mjs long       # ফুল ভিডিও (1920x1080) → out/long.mp4
//   node scripts/render.mjs all        # reel01..reel10 + long (সব)
//   node scripts/render.mjs --list     # কোন কোন আইডি আছে
// ---------------------------------------------------------------
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ENTRY = 'src/index.ts';

const args = process.argv.slice(2);
const flags = args.filter((a) => a.startsWith('--'));
const positional = args.filter((a) => !a.startsWith('--'));

const ids = fs
  .readdirSync(path.join(root, 'public'), {withFileTypes: true})
  .filter((d) => d.isDirectory() && /^reel\d+$/.test(d.name))
  .map((d) => d.name)
  .sort();

if (flags.includes('--list')) {
  console.log([...ids, 'long'].join('\n'));
  process.exit(0);
}
if (!positional.length || flags.includes('--help')) {
  console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 9).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  process.exit(0);
}

const target = positional[0];
const targets = target === 'all' ? [...ids, 'long'] : [target];
for (const t of targets) {
  if (!ids.includes(t) && t !== 'long') {
    console.error(`Unknown id "${t}". Available: ${ids.join(', ')}, long (or "all")`);
    process.exit(1);
  }
}

const outDir = path.join(root, 'out');
fs.mkdirSync(outDir, {recursive: true});

// সরাসরি node দিয়ে Remotion CLI — Windows-এ ফাঁকা স্পেসওয়ালা পাথেও নিরাপদ।
const cli = path.join(root, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
for (const t of targets) {
  const out = path.join(outDir, `${t}.mp4`);
  console.log(`\n> render ${t} → out/${t}.mp4\n`);
  const r = spawnSync(process.execPath, [cli, 'render', ENTRY, t, out], {cwd: root, stdio: 'inherit'});
  if (r.status !== 0) process.exit(r.status ?? 1);
}
console.log('\nDone → out/');
