# এই শহরে আমাদের সংসার — পর্ব ০১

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

## Render (GitHub Actions)

1. Code push করুন।
2. **Actions → Render → Run workflow** চাপুন।
3. শেষ হলে **Artifacts** থেকে video download করুন।

## বাকি কাজ

Reel 10-এর voice ও SRT। পাওয়া গেলে `public/reel10/`-এ রেখে
`src/data.ts` আর `render.yml`-এ `reel10` যোগ করতে হবে।