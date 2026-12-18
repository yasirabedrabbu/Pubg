// Build lip-sync envelopes (60 samples/sec) from each reel's voice file, so the
// scene never decodes audio at render time (fixes "Unable to decode audio data").
//
//   public/reel01/reel01.wav  বা  reel01.mp3  →  src/env.json
//
// mp3/অন্য ফরম্যাট হলে ffmpeg দিয়ে সাময়িক WAV বানিয়ে নেয় (ffmpeg ইনস্টল থাকতে হবে)।
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';

export const ENV_RATE = 60;

export const wavEnvelope = (file) => {
  const buf = fs.readFileSync(file);
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WAVE') {
    throw new Error(`Not a WAV file: ${file} (run it through ffmpeg to 16-bit PCM WAV first)`);
  }
  let pos = 12;
  let fmt = null;
  let data = null;
  while (pos + 8 <= buf.length) {
    const id = buf.toString('ascii', pos, pos + 4);
    const size = buf.readUInt32LE(pos + 4);
    if (id === 'fmt ') {
      fmt = {
        format: buf.readUInt16LE(pos + 8),
        channels: buf.readUInt16LE(pos + 10),
        rate: buf.readUInt32LE(pos + 12),
        bits: buf.readUInt16LE(pos + 22),
      };
    } else if (id === 'data') {
      data = {start: pos + 8, size: Math.min(size, buf.length - pos - 8)};
      break;
    }
    pos += 8 + size + (size % 2);
  }
  if (!fmt || !data) throw new Error(`Bad WAV: ${file}`);
  if (fmt.format !== 1 || fmt.bits !== 16) throw new Error(`Unsupported WAV format in ${file} — need 16-bit PCM`);
  const frames = Math.floor(data.size / (2 * fmt.channels));
  const step = fmt.rate / ENV_RATE;
  const out = [];
  let peak = 0.0001;
  for (let i = 0; ; i++) {
    const a = Math.floor(i * step);
    const b = Math.min(frames, Math.floor((i + 1) * step));
    if (a >= frames) break;
    let sum = 0;
    let n = 0;
    for (let f = a; f < b; f++) {
      for (let c = 0; c < fmt.channels; c++) {
        const v = buf.readInt16LE(data.start + (f * fmt.channels + c) * 2) / 32768;
        sum += v * v;
        n++;
      }
    }
    const rms = n ? Math.sqrt(sum / n) : 0;
    out.push(rms);
    if (rms > peak) peak = rms;
  }
  // Normalise: quiet room noise maps to 0, voiced peaks to ~1.
  const norm = out.map((v) => {
    const x = v / peak;
    return Math.round(Math.max(0, Math.min(1, (x - 0.06) / 0.94)) * 1000) / 1000;
  });
  return norm;
};

// WAV ছাড়া অন্য ফরম্যাট (mp3/m4a/webm...) → ffmpeg দিয়ে 16-bit mono 44.1k WAV
const anyAudioEnvelope = (file) => {
  if (/\.wav$/i.test(file)) return wavEnvelope(file);
  const tmp = path.join(os.tmpdir(), `golpo-env-${process.pid}-${Date.now()}.wav`);
  const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-i', file, '-ac', '1', '-ar', '44100', '-c:a', 'pcm_s16le', tmp], {encoding: 'utf8'});
  if (r.error || r.status !== 0) {
    throw new Error(`ffmpeg দিয়ে ${path.basename(file)} ডিকোড করা যায়নি। ffmpeg ইনস্টল করুন অথবা 16-bit WAV রাখুন।\n${r.error?.message ?? r.stderr ?? ''}`);
  }
  try {
    return wavEnvelope(tmp);
  } finally {
    try { fs.unlinkSync(tmp); } catch {}
  }
};

if (process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('scripts/make-env.mjs')) {
  const root = process.cwd();
  const pub = path.join(root, 'public');
  const env = {};
  const dirs = fs.existsSync(pub)
    ? fs.readdirSync(pub, {withFileTypes: true}).filter((d) => d.isDirectory()).map((d) => d.name).sort()
    : [];
  for (const id of dirs) {
    // আগে WAV, না থাকলে mp3/m4a/webm/ogg
    const pick = ['wav', 'mp3', 'm4a', 'webm', 'ogg']
      .map((ext) => path.join(pub, id, `${id}.${ext}`))
      .find((p) => fs.existsSync(p));
    if (!pick) continue;
    env[id] = anyAudioEnvelope(pick);
  }
  if (!Object.keys(env).length) {
    console.error('কোনো অডিও পাওয়া যায়নি — public/reelXX/reelXX.wav বা reelXX.mp3 রাখুন।');
    process.exit(1);
  }
  fs.writeFileSync(path.join(root, 'src', 'env.json'), JSON.stringify(env));
  console.log(Object.fromEntries(Object.entries(env).map(([k, v]) => [k, `${v.length} samples (${(v.length / ENV_RATE).toFixed(2)}s)`])));
}
