// Build lip-sync envelopes from the recorded voice WAVs so the scene never
// needs to decode audio at render time (fixes "Unable to decode audio data").
import fs from 'fs';
import path from 'path';

export const ENV_RATE = 60;

export const wavEnvelope = (file) => {
  const buf = fs.readFileSync(file);
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WAVE') {
    throw new Error(`Not a WAV file: ${file}`);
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
  if (fmt.format !== 1 || fmt.bits !== 16) throw new Error(`Unsupported WAV format in ${file}`);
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

if (process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('scripts/make-env.mjs')) {
  const root = process.cwd();
  const env = {};
  for (let i = 1; i <= 10; i++) {
    const id = `reel${String(i).padStart(2, '0')}`;
    const wav = path.join(root, 'public', id, `${id}.wav`);
    // WAVs stay local (they are git-ignored); the generated env.json is committed.
    if (!fs.existsSync(wav)) continue;
    env[id] = wavEnvelope(wav);
  }
  fs.writeFileSync(path.join(root, 'src', 'env.json'), JSON.stringify(env));
  console.log(Object.fromEntries(Object.entries(env).map(([k, v]) => [k, v.length])));
}
