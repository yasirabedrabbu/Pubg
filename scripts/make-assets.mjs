#!/usr/bin/env node
// ---------------------------------------------------------------
// Thumbnail + contact sheet generator (Remotion renderer + ffmpeg)
//
//   node scripts/make-assets.mjs all      # reel01..reel10 + long
//   node scripts/make-assets.mjs reel01   # শুধু reel01
//   node scripts/make-assets.mjs long     # long-এর 1280x720 thumbnail + sheet
//
// Output:
//   out/publish/<id>/thumb_<id>.png      (reel: 1080x1920, long: 1280x720)
//   out/publish/<id>/contact_<id>.jpg    (16 ফ্রেমের 4x4 গ্রিড)
// ---------------------------------------------------------------
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import {FPS, bnDigits, ensureDir, loadContent, publishDir, reelIds, reelStat, resolveTargets, root} from './lib.mjs';

const content = loadContent();
const {brand} = content;
const ids = reelIds();
const targets = resolveTargets(process.argv.slice(2));

const thumbFrameFor = (stat) => {
  const first = stat.cues[0];
  const t = first ? Math.min(2.0, first.end * 0.55) : 1.0;
  return Math.max(0, Math.min(stat.frames - 1, Math.round(t * FPS)));
};

const longTotalFrames = () => ids.reduce((n, id) => n + reelStat(id).frames, 0);

const sheetFramesFor = (target) => {
  if (target === 'long') {
    const total = longTotalFrames();
    const a = 0.4 * FPS;
    const b = total - 1.2 * FPS;
    return Array.from({length: 16}, (_, i) => Math.round(a + ((b - a) * i) / 15));
  }
  const stat = reelStat(target);
  const a = 0.15 * FPS;
  const b = Math.max(a + 1, (stat.lastEnd - 0.15) * FPS);
  return Array.from({length: 16}, (_, i) =>
    Math.min(stat.frames - 1, Math.round(a + ((b - a) * i) / 15)),
  );
};

const run = async () => {
  const entryPoint = path.join(root, 'src', 'index.ts');
  console.log(`Bundling ${entryPoint} ...`);
  const serveUrl = await bundle({entryPoint, publicDir: path.join(root, 'public')});
  const browser = await openBrowser('chrome');
  try {
    for (const target of targets) {
      const dir = publishDir(target);
      ensureDir(dir);

      // ---- thumbnail ----
      const c = target === 'long' ? content.long : content.reels?.[target];
      if (!c) throw new Error(`content/reels.json-এ "${target}" এর এন্ট্রি নেই`);

      if (target === 'long') {
        const src = content.long.sourceReel ?? 'reel01';
        const stat = reelStat(src);
        const frame = Math.min(stat.frames - 1, Math.round((content.long.sourceSec ?? 1.5) * FPS));
        const props = {
          reelId: src,
          frame,
          cover: c.cover,
          coverSub: c.coverSub,
          episode: `${brand.part} • সম্পূর্ণ গল্প`,
        };
        const composition = await selectComposition({
          serveUrl,
          id: 'ThumbLong',
          inputProps: props,
          puppeteerInstance: browser,
        });
        await renderStill({
          composition,
          serveUrl,
          output: path.join(dir, 'thumb_long.png'),
          frame: 0,
          inputProps: props,
          imageFormat: 'png',
          puppeteerInstance: browser,
        });
        console.log(`✓ thumb long → out/publish/long/thumb_long.png (${composition.width}x${composition.height})`);
      } else {
        const stat = reelStat(target);
        const idx = ids.indexOf(target);
        const props = {
          id: target,
          frame: thumbFrameFor(stat),
          cover: c.cover,
          coverSub: c.coverSub,
          episode: `${brand.part} • Reel ${bnDigits(idx + 1)}/${bnDigits(ids.length)}`,
        };
        const composition = await selectComposition({
          serveUrl,
          id: 'ThumbReel',
          inputProps: props,
          puppeteerInstance: browser,
        });
        await renderStill({
          composition,
          serveUrl,
          output: path.join(dir, `thumb_${target}.png`),
          frame: 0,
          inputProps: props,
          imageFormat: 'png',
          puppeteerInstance: browser,
        });
        console.log(`✓ thumb ${target} → out/publish/${target}/thumb_${target}.png (${composition.width}x${composition.height})`);
      }

      // ---- contact sheet (16 stills → 4x4 grid) ----
      const sheetDir = path.join(root, 'out', '.sheet', target);
      fs.rmSync(sheetDir, {recursive: true, force: true});
      ensureDir(sheetDir);
      const frames = sheetFramesFor(target);
      const composition = await selectComposition({
        serveUrl,
        id: target,
        inputProps: {},
        puppeteerInstance: browser,
      });
      for (let i = 0; i < frames.length; i++) {
        const frame = Math.max(0, Math.min(composition.durationInFrames - 1, frames[i]));
        await renderStill({
          composition,
          serveUrl,
          output: path.join(sheetDir, `f_${String(i).padStart(2, '0')}.png`),
          frame,
          inputProps: {},
          imageFormat: 'png',
          scale: 0.5,
          puppeteerInstance: browser,
        });
        process.stdout.write(`\r  sheet ${target}: ${i + 1}/${frames.length} (frame ${frame})   `);
      }
      process.stdout.write('\n');

      const cell = target === 'long' ? '320:180' : '270:480';
      const sheetOut = path.join(dir, `contact_${target}.jpg`);
      const r = spawnSync(
        'ffmpeg',
        [
          '-y',
          '-v',
          'error',
          '-framerate',
          '1',
          '-start_number',
          '0',
          '-i',
          path.join(sheetDir, 'f_%02d.png'),
          '-vf',
          `scale=${cell},tile=4x4`,
          '-frames:v',
          '1',
          '-q:v',
          '2',
          sheetOut,
        ],
        {encoding: 'utf8'},
      );
      if (r.error || r.status !== 0) {
        throw new Error(`ffmpeg contact sheet ব্যর্থ (${target}): ${r.error?.message ?? r.stderr}`);
      }
      fs.rmSync(sheetDir, {recursive: true, force: true});
      console.log(`✓ sheet ${target} → out/publish/${target}/contact_${target}.jpg (frames: ${frames.join(', ')})`);
    }
  } finally {
    await browser.close({silent: true}).catch(() => {});
  }
};

run()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err?.message ?? err);
    process.exit(1);
  });
