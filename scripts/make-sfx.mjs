import {mkdirSync, writeFileSync} from 'node:fs';
const SR = 44100;

const save = (name, sec, fn) => {
  const n = Math.floor(SR * sec);
  const b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32);
  b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const v = Math.max(-1, Math.min(1, fn(i / SR, i / n)));
    b.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  writeFileSync(`public/sfx/${name}.wav`, b);
};

mkdirSync('public/sfx', {recursive: true});
save('whoosh', 0.35, (t, k) => (Math.random() * 2 - 1) * Math.sin(Math.PI * k) * 0.25);
save('pop', 0.15, (t, k) => Math.sin(2 * Math.PI * (500 + 700 * k) * t) * (1 - k) * 0.5);
save('win', 0.8, (t, k) => Math.sin(2 * Math.PI * [523, 659, 784, 1047][Math.min(3, Math.floor(k * 4))] * t) * (1 - k) * 0.4);