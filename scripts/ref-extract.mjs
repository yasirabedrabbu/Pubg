import fs from 'fs';
import path from 'path';
import {execFileSync} from 'child_process';

const dir = 'C:/Users/yasir/Downloads/Video';
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.mp4'));
const root = 'ref_frames';
fs.mkdirSync(root, {recursive: true});

// pick the 14s "চাচা হজ্জ করে আসছে" clip as primary style ref, then the 4:37 one, then 14:39, then 4:39
const info = files.map((f) => {
  const p = path.join(dir, f);
  const j = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate,bit_rate', '-show_entries', 'format=duration,size,bit_rate', '-of', 'json', p]).toString());
  return {f, p, w: +j.streams[0].width, h: +j.streams[0].height, fps: j.streams[0].r_frame_rate, dur: +j.format.duration, size: +j.format.size, br: +j.format.bit_rate};
});
info.sort((a, b) => a.dur - b.dur);
fs.writeFileSync('analysis/metadata.json', JSON.stringify(info.map((x) => ({file: x.f, duration: x.dur, width: x.w, height: x.h, fps: x.fps, bitrate: x.br, size: x.size})), null, 2));

const extract = (src, outDir, times) => {
  fs.mkdirSync(outDir, {recursive: true});
  for (const t of times) {
    const name = `t${t.toFixed(2).padStart(6, '0')}.jpg`;
    const out = path.join(outDir, name);
    if (fs.existsSync(out)) continue;
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(t), '-i', src, '-frames:v', '1', '-vf', 'scale=1280:-2', '-q:v', '3', out]);
  }
};

// primary short reference (14s): 0.25s for first 5s, then 0.5s
const short = info[0];
const shortTimes = [];
for (let t = 0; t < Math.min(5, short.dur); t += 0.25) shortTimes.push(t);
for (let t = 5; t < short.dur; t += 0.5) shortTimes.push(t);
extract(short.p, 'ref_frames/ref_short', shortTimes);

// 4:37 reference: every 0.5s up to first 60s, then every 2s (keeps the set usable)
const mid = info[1];
const midTimes = [];
for (let t = 0; t < Math.min(60, mid.dur); t += 0.5) midTimes.push(t);
for (let t = 60; t < mid.dur; t += 2) midTimes.push(t);
extract(mid.p, 'ref_frames/ref_long', midTimes);

// 9:16-ish / 16:9 long ones: scene-change frames only
for (const [idx, name] of [[2, 'ref_879s'], [3, 'ref_625s']]) {
  const outDir = `ref_frames/${name}`;
  fs.mkdirSync(outDir, {recursive: true});
  try {
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', info[idx].p, '-vf', "select='gt(scene,0.35)',scale=1280:-2", '-fps_mode', 'vfr', '-q:v', '4', path.join(outDir, 'scene_%03d.jpg')], {maxBuffer: 1024 * 1024 * 64});
  } catch (e) {
    console.log('scene extract fail', name, String(e).slice(0, 200));
  }
}
console.log('frames', fs.readdirSync('ref_frames/ref_short').length, fs.readdirSync('ref_frames/ref_long').length);
