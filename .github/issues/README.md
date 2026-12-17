# Issue Log — এই শহরে আমাদের সংসার (Remotion reels)

রেফারেন্স-স্টাইল রিলস বানানোর সময় যে যে সমস্যা ধরা পড়েছে এবং কীভাবে ঠিক করা হয়েছে তার রেকর্ড।
প্রতিটি ইস্যুর আলাদা ফাইল: `.github/issues/ISSUE-XX-*.md`। স্ট্যাটাস সবগুলোই **Fixed** (কোডে পরিবর্তন করা আছে)।

| # | Issue | Severity | Status |
|---|-------|----------|--------|
| 01 | CI পুরোনো রেপো থেকে `src/art` ওভাররাইট করে নতুন আর্ট মুছে দিত | Critical | Fixed |
| 02 | রেন্ডার/স্টুডিওতে `Unable to decode audio data` (EncodingError) | Critical | Fixed |
| 03 | `Public/` (বড় হাতের P) Linux CI-তে পাওয়া যেত না | Critical | Fixed |
| 04 | ভয়েস `*.wav` git-ignored → CI-তে অডিও নেই | Critical | Fixed |
| 05 | whoosh/pop/win "zir-zir" SFX ভিডিওর অনুভূতি নষ্ট করত | High | Fixed |
| 06 | চরিত্রের মাথায় চুল দেখা যেত না (টাক মাথা) | High | Fixed |
| 07 | "Story with Nur" প্লেসহোল্ডার ব্র্যান্ডিং → গল্প জোনাকি লোগো | High | Fixed |
| 08 | হেডার ব্যাজ, FX ব্যানার, এপিসোড লেবেল একে অন্যকে ব্লক করত | Medium | Fixed |
| 09 | `src/art/backgrounds.tsx` missing import-এ `tsc` ফেল | Medium | Fixed |
| 10 | ToonCharacter-এ TS এরর (`id`, `uid`, ভুল তুলনা) | Medium | Fixed |
| 11 | `long` (ফুল ভিডিও) ফরম্যাটে Follow পিল + আউট্রো সেফ জোন | Medium | Fixed |
| 12 | রেফারেন্স #৩/#৪ ফ্রেম এক্সট্রাকশনে ffmpeg `-vsync` এরর | Low | Fixed |
| 13 | captions এ সেফ জোন ও কী-ওয়ার্ড হাইলাইট | Medium | Fixed |
| 14 | ইমোজি আইকন → Hugeicons; মোবাইলে আউট্রো কার্ড ছোট দেখাত | Medium | Fixed |
| 15 | একটা একটা রিল / স্পেশাল রেন্ডার অপশন (লোকাল CLI + GitHub Actions) | Low | Fixed |

## ফিক্সগুলোর সারসংক্ষেপ

| পরিবর্তন | ফাইল |
|-----------|------|
| CI থেকে পুরোনো রেপো ক্লোন ও কপি স্টেপ বাদ, `make-sfx` স্টেপ বাদ | `.github/workflows/render.yml` |
| অডিও ডিকোড না করে আগে থেকে বের করা RMS এনভেলপ (`src/env.json`) ব্যবহার | `src/scenes/Story.tsx`, `scripts/make-env.mjs`, `src/env.json` |
| `Public/` → `public/` রিনেম | `public/**` |
| ভয়েস প্লেব্যাক tracked `.mp3` দিয়ে | `src/Reel.tsx` |
| SFX প্লেব্যাক ও `public/sfx/*` বাদ | `src/scenes/Story.tsx` |
| হেয়ার SVG পাথ ফিক্স | `src/toon/ToonCharacter.tsx` |
| ব্র্যান্ড লোগো কম্পোনেন্ট (`public/brand/logo.webp`) | `src/Brand.tsx`, `src/Cta.tsx` |
| আউট্রো কার্ড (Like • Comment • Follow • Subscribe) | `src/Outro.tsx`, `src/Reel.tsx`, `src/data.ts` |
| FX ব্যানার ডান কলামে, ব্র্যান্ড ব্যাজ বাঁ কলামে | `src/scenes/Story.tsx` |
| অব্যবহৃত ভাঙা ফাইল বাদ | `src/art/backgrounds.tsx` (deleted) |
| ffmpeg scene-extract ফ্ল্যাগ | `scripts/ref-extract.mjs` |
| পিল সাবটাইটেল + হলুদ কী-ওয়ার্ড + সেফ জোন | `src/Captions.tsx` |

## যাচাই (Verification)

- `npx tsc --noEmit` → 0 এরর
- `npx remotion compositions src/index.ts` → reel01–reel09 ও long সব **60 fps**, reel গুলো 1080×1920, long 1920×1080
- `npx remotion still ... reel01` → হেয়ার, লোগো, আউট্রো, দুই-কলাম HUD ঠিকভাবে রেন্ডার হয়েছে (`out_frames/check/`)
- অডিও ডিকোড এরর আর আসে না (env.json স্ট্যাটিক import)
