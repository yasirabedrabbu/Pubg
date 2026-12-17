import fs from 'fs';
let p = 'src/toon/spec.ts';
let s = fs.readFileSync(p, 'utf8');
s = s.replace('export type ToonSpec = {', 'export type ToonSpec = {\n  id: string;');
s = s.replace(/(\n  )(\w+): \{\n    skin:/g, (m, a, k) => `${a}${k}: {${a}    id: '${k}', skin:`);
fs.writeFileSync(p, s);

p = 'src/toon/ToonCharacter.tsx';
s = fs.readFileSync(p, 'utf8');
s = s.replace('}> = ({pose, spec, side, hold, openHand}) => {', '}> = ({pose, spec, side, hold, uid, openHand}) => {');
s = s.replace("${-spec.hairStyle === 'short' ? -2 : -10}", "${spec.hairStyle === 'short' ? -2 : -10}");
fs.writeFileSync(p, s);

if (fs.existsSync('src/art/backgrounds.tsx')) fs.unlinkSync('src/art/backgrounds.tsx');
console.log('done');
