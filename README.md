# এই শহরে আমাদের সংসার - পর্ব ০১

Remotion দিয়ে বানানো 2D animation project।

| ভিডিও | Size | FPS |
|---|---|---|
| reel01 – reel09 | 1080×1920 (9:16) | 60 |
| long (সব reel একসাথে) | 1920×1080 (16:9) | 60 |

## Folder

```
public/reelXX/reelXX.wav   voice
public/reelXX/reelXX.srt   caption
src/scenes/Story.tsx       scene, character, emotion
src/scenes/cast.ts         character-এর চেহারা ও পোশাক
src/Captions.tsx           highlight caption
src/Cta.tsx                Follow, 👍, serial label
scripts/make-sfx.mjs       sound effect
```

Character art (`src/art`, `src/types.ts`, `src/theme.ts`, `src/engine/util.ts`)
এসেছে `bidesh-ferot-remotion` repo থেকে।

## Laptop-এ preview

```powershell
npm install
node scripts/make-sfx.mjs
npx remotion studio src/index.ts
```

## Render — লোকালি (`scripts/render.mjs`)

```powershell
npm run render -- reel01                 # শুধু reel01 (60fps, 1080x1920) → out/reel01.mp4
npm run render -- long                   # ফুল ভিডিও (1920x1080) → out/long.mp4
npm run render:all                       # reel01..reel10 + long (সব)
npm run list                             # কোন কোন আইডি আছে
```

## Render — GitHub Actions

1. Code push করুন।
2. **Actions → Render → Run workflow** চাপুন।
3. **target** ড্রপডাউন — `all` (সব reel + long) বা শুধু একটা (`reel01` … `reel10`, `long`) বেছে নিন।
4. শেষ হলে **Artifacts** থেকে `<id>.mp4` download করুন।

## বাকি কাজ

সব রিল (reel01–reel10) ও `long` রেডি — `public/reel10/` ও `src/env.json`-এ reel10 যোগ করা আছে।