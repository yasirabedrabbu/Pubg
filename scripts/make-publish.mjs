#!/usr/bin/env node
// ---------------------------------------------------------------
// এক কমান্ডে publish pack: meta (title/description) + thumbnail + contact sheet
//
//   node scripts/make-publish.mjs all      # reel01..reel10 + long
//   node scripts/make-publish.mjs reel01   # শুধু reel01
//   node scripts/make-publish.mjs long     # long
//
// Output: out/publish/<id>/ (meta.json, meta.txt, thumb_<id>.png, contact_<id>.jpg)
// ---------------------------------------------------------------
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const target = args.length ? args : ['all'];

for (const script of ['make-meta.mjs', 'make-assets.mjs']) {
  const r = spawnSync(process.execPath, [path.join(dir, script), ...target], {stdio: 'inherit'});
  if (r.status !== 0) process.exit(r.status ?? 1);
}
