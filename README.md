# এই শহরে আমাদের সংসার - পর্ব ০১

Remotion দিয়ে বানানো 2D animation project।

| ভিডিও | Size | FPS |
|---|---|---|
| reel01 – reel09 | 1080×1920 (9:16) | 60 |
| long (সব reel একসাথে) | 1920×1080 (16:9) | 60 |

## Folder

```
public/reelXX/reelXX.wav (বা .mp3)   voice
public/reelXX/reelXX.srt             caption
src/scenes/Story.tsx                 scene, character, emotion
src/toon/spec.ts                     character-এর চেহারা ও পোশাক
src/toon/Backdrop.tsx                ব্যাকগ্রাউন্ড সেট
src/Captions.tsx                     highlight caption
src/Cta.tsx                          Follow pill, like badge
src/Outro.tsx                        শেষের Like•Comment•Follow•Subscribe কার্ড
scripts/make-env.mjs                 অডিও → src/env.json (lip-sync)
scripts/doctor.mjs                   audio + SRT + env চেক
scripts/render.mjs                   রেন্ডার হেল্পার
scripts/make-meta.mjs                title/description/hashtags/chapters
scripts/make-assets.mjs              thumbnail + contact sheet
scripts/make-publish.mjs             একসাথে publish pack
content/reels.json                   রিলের টাইটেল/হুক/সামারি/বেইট কনটেন্ট
docs/FRIEND_GUIDE.md                 নতুন কারো নিজের ভিডিও বানানোর গাইড
docs/OPENCODE_PROMPT.md              OpenCode + DeepSeek প্রম্পট
```

## নতুন ভিডিও বানাতে চাইলে

`docs/FRIEND_GUIDE.md` পড়ুন, আর OpenCode-তে পেস্ট করার জন্য `docs/OPENCODE_PROMPT.md`।

Character art (`src/art`, `src/types.ts`, `src/theme.ts`, `src/engine/util.ts`)
এসেছে `bidesh-ferot-remotion` repo থেকে।

## Laptop-এ preview

```powershell
npm install
npm run env                               # ভয়েস → src/env.json (লিপ-সিঙ্ক)
npm run doctor                            # audio + SRT + env ঠিক আছে কিনা
npm run studio                            # Remotion Studio প্রিভিউ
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

## Title, Description, Thumbnail — Publish Pack

প্রতিটি রিলের জন্য একসাথে মেটাডেটা + কভার + কন্টাক্ট শিট বানানো যায় (লোকালি বা GitHub Actions-এ):

```powershell
npm run publish                          # সব reel01..reel10 + long → out/publish/<id>/
node scripts/make-meta.mjs reel01        # শুধু title/description/hashtags/pinned comment
node scripts/make-assets.mjs reel01      # শুধু thumbnail + 4x4 contact sheet
```

**GitHub Actions:** **Actions → Publish Pack → Run workflow** → **target** ড্রপডাউন (`all` / `reel01`…`reel10` / `long`) → শেষ হলে **Artifacts** থেকে `<id>-pack` ZIP download করুন।

প্রতিটি `<id>-pack` ফোল্ডারে থাকে:

| ফাইল | কী |
|---|---|
| `meta.txt` | কপি-পেস্ট রেডি: recommended title + ৩টা title option, description, pinned comment, hashtags, thumbnail text |
| `meta.json` | একই তথ্য JSON-এ (অটো আপলোড/স্ক্রিপ্টের জন্য) |
| `thumb_<id>.png` | রিল: ১০৮০×১৯২০ কভার (Shorts/Reels), `long`: ১২৮০×৭২০ (YouTube thumbnail) |
| `contact_<id>.jpg` | পুরো ভিডিওর ১৬টা ফ্রেমের 4×4 গ্রিড (সেরা ফ্রেম বেছে নিতে) |

টাইটেল/হুক/সামারি/কমেন্ট-বেইট এডিট করতে চাইলে `content/reels.json` বদলান; `long`-এর description-এ reel-গুলোর chapters অটো বসে।

## বাকি কাজ

সব রিল (reel01–reel10) ও `long` রেডি — `public/reel10/` ও `src/env.json`-এ reel10 যোগ করা আছে।