#!/usr/bin/env node
// ---------------------------------------------------------------
// Title, description, hashtags, pinned comment generator
//
//   node scripts/make-meta.mjs all        # reel01..reel10 + long
//   node scripts/make-meta.mjs reel01     # শুধু reel01
//   node scripts/make-meta.mjs long       # long ভিডিওর description + chapters
//
// Output: out/publish/<id>/meta.json + meta.txt
// কনটেন্ট (titles, hook, summary, comment bait) আসে content/reels.json থেকে,
// টাইমিং/দৈর্ঘ্য আসে public/<id>/<id>.srt থেকে।
// ---------------------------------------------------------------
import fs from 'node:fs';
import path from 'node:path';
import {
  bnDigits,
  ensureDir,
  fmtTime,
  loadContent,
  publishDir,
  reelIds,
  reelStat,
  resolveTargets,
} from './lib.mjs';

const content = loadContent();
const {brand} = content;
const ids = reelIds();
const total = ids.length;

const hashtagLine = (list) => list.map((t) => `#${t.replace(/^#/, '').replace(/\s+/g, '')}`).join(' ');

const allMeta = {};

const findStat = (id) => {
  if (!allMeta[id]) allMeta[id] = reelStat(id);
  return allMeta[id];
};

const buildReelMeta = (id, index) => {
  const c = content.reels?.[id];
  if (!c) throw new Error(`content/reels.json-এ "${id}" এর এন্ট্রি নেই`);
  const stat = findStat(id);
  const titles = c.titles;
  const episode = `${brand.part} • Reel ${bnDigits(index + 1)}/${bnDigits(total)}`;
  const hashtags = hashtagLine(brand.hashtags);
  const pinnedComment = c.pinnedComment || `${c.commentBait} 👇`;
  const lines = [
    c.hook,
    '',
    c.summary,
    '',
    `💬 ${c.commentBait}`,
    '👍 Like করুন, 💬 কমেন্টে মত দিন, 🔔 Follow — পরের পর্ব মিস করবেন না!',
  ];
  if (index === total - 1) lines.push('⏳ পর্ব ০২ আসছে খুব শীঘ্রই — Follow করে রাখুন!');
  lines.push(
    '',
    `📺 ${brand.bn} | ${brand.tagline}`,
    `🎬 ${brand.series} — ${brand.part} | Reel ${bnDigits(index + 1)}/${bnDigits(total)}`,
    '',
    hashtags,
  );
  const description = lines.join('\n');
  return {
    id,
    type: 'reel',
    title: titles[0],
    titleOptions: titles,
    description,
    pinnedComment,
    hashtags,
    hashtagsList: brand.hashtags,
    tags: [...brand.tags, ...(c.extraTags ?? [])],
    cover: c.cover,
    coverSub: c.coverSub,
    episode,
    chapterTitle: c.chapter,
    durationSec: +stat.durationSec.toFixed(2),
    storyEndSec: +stat.lastEnd.toFixed(2),
    frames: stat.frames,
    cues: stat.cues.length,
  };
};

const buildLongMeta = () => {
  const c = content.long;
  const stats = ids.map((id) => findStat(id));
  let accFrames = 0;
  const chapters = ids.map((id, i) => {
    const startSec = accFrames / 60;
    accFrames += stats[i].frames;
    const chapterTitle = content.reels?.[id]?.chapter ?? `Reel ${bnDigits(i + 1)}`;
    return {
      time: fmtTime(startSec),
      seconds: +startSec.toFixed(2),
      title: `Reel ${bnDigits(i + 1)} — ${chapterTitle}`,
    };
  });
  const totalFrames = accFrames;
  const titles = c.titles;
  const hashtags = hashtagLine(c.hashtags ?? brand.hashtags);
  const pinnedComment = c.pinnedComment || `${c.commentBait} 👇`;
  const chapterLines = chapters.map((ch) => `${ch.time} ${ch.title}`);
  const description = [
    c.intro,
    '',
    '⏱️ অধ্যায় (Chapters):',
    ...chapterLines,
    '',
    `💬 ${c.commentBait}`,
    '👍 Like • 💬 Comment • 🔔 Follow • Subscribe — পর্ব ০২ মিস করবেন না!',
    '',
    `📺 ${brand.bn} | ${brand.tagline}`,
    `🎬 ${brand.series} — ${brand.part} (সম্পূর্ণ গল্প)`,
    '',
    hashtags,
  ].join('\n');
  return {
    id: 'long',
    type: 'long',
    title: titles[0],
    titleOptions: titles,
    description,
    pinnedComment,
    hashtags,
    hashtagsList: c.hashtags ?? brand.hashtags,
    tags: [...brand.tags, ...(c.extraTags ?? [])],
    cover: c.cover,
    coverSub: c.coverSub,
    episode: `${brand.part} • সম্পূর্ণ গল্প`,
    chapters,
    durationSec: +(totalFrames / 60).toFixed(2),
    frames: totalFrames,
    cues: stats.reduce((n, s) => n + s.cues.length, 0),
  };
};

const toTxt = (m) => {
  const lines = [
    `🎬 ${m.id.toUpperCase()} — PUBLISH PACK`,
    '====================================',
    '',
    '📌 TITLE (recommended)',
    m.title,
    '',
    '📌 TITLE OPTIONS',
    ...m.titleOptions.map((t, i) => `${i + 1}. ${t}`),
    '',
    '📝 DESCRIPTION',
    m.description,
    '',
    '💬 PINNED COMMENT',
    m.pinnedComment,
    '',
    '#️⃣ HASHTAGS',
    m.hashtags,
    '',
    '🖼️ THUMBNAIL TEXT',
    `Cover: ${m.cover}`,
    `Sub:   ${m.coverSub}`,
    '',
    'ℹ️ INFO',
    `Duration: ${m.durationSec}s | Frames: ${m.frames} | Cues: ${m.cues}`,
  ];
  if (m.chapters) {
    lines.push('', '⏱️ CHAPTERS');
    for (const ch of m.chapters) lines.push(`${ch.time} ${ch.title}`);
  }
  return lines.join('\n') + '\n';
};

const targets = resolveTargets(process.argv.slice(2));
for (const id of targets) {
  const meta = id === 'long' ? buildLongMeta() : buildReelMeta(id, ids.indexOf(id));
  const dir = publishDir(id);
  ensureDir(dir);
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(meta, null, 2), 'utf8');
  fs.writeFileSync(path.join(dir, 'meta.txt'), toTxt(meta), 'utf8');
  console.log(`✓ meta ${id} → out/publish/${id}/meta.txt  (${meta.durationSec}s, ${meta.cues} cues)`);
}
