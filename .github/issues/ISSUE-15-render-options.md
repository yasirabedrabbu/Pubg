# ISSUE-15 — একটা একটা রিল / স্পেশাল রেন্ডার অপশন (লোকাল + GitHub Actions)

**Severity:** Low (feature) · **Status:** Fixed

## সমস্যা
আগে শুধু `npx remotion render src/index.ts <id> out/<id>.mp4` — একটা রিল আলাদা করে, আংশিক ফ্রেম, প্রিভিউ কোয়ালিটি বা স্টিল বের করার সহজ অপশন ছিল না; GitHub Actions-এও শুধু পুরো ম্যাট্রিক্স (সব রিল) রেন্ডার হত।

## সমাধান
- নতুন `scripts/render.mjs` (npm scripts: `render`, `render:all`, `render:long`, `render:preview`, `list`, `env`):
  - `node scripts/render.mjs reel01` → শুধু reel01, `out/reel01.mp4`
  - `node scripts/render.mjs all` → reel01–reel10 + long
  - `node scripts/render.mjs long` → ফুল ভিডিও (1920×1080)
  - `--preview` → 0.5x সাইজ, CRF 28, concurrency 4 (ফাস্ট প্রিভিউ)
  - `--frames=0-299` → আংশিক ক্লিপ (প্রথম ৫ সেকেন্ড)
  - `--still=560` → একটা ফ্রেম PNG, `out/stills/<id>_<frame>.png` (`--out=path.png` দিয়েও)
  - `--scale`, `--crf`, `--concurrency`, `--codec`, `--audio-bitrate`, `--fps`, `--gl`, `--outdir`, `--out`, `--log`
  - `--list` / `--help`
- Windows-এ পাথের ফাঁকা স্পেস (`Video for reels`) shell quoting-এ ভেঙে যাচ্ছিল — তাই `npx` + `shell: true`-এর বদলে সরাসরি `node node_modules/@remotion/cli/remotion-cli.js` চালানো হয়।
- `.github/workflows/render.yml` এখন `workflow_dispatch` ইনপুট নেয়:
  - **target** — `all` অথবা যেকোনো একটা (`reel01`…`reel10`, `long`) — `setup` জব outputs দিয়ে ম্যাট্রিক্স তৈরি হয়
  - **preview** (bool), **frames**, **still**, **crf**, **scale**, **outdir**
  - ভিডিও/স্টিল অনুযায়ী আলাদা artifact আপলোড (`<id>.mp4` বা `<id>-still-<frame>.png`)
- `README.md`-এ লোকাল ও GitHub রেন্ডার অপশন যোগ করা হয়েছে।

## যাচাই
`node scripts/render.mjs --list` → reel01–reel10, long; `--still` দিয়ে PNG সঠিক পাথে তৈরি হয় (`out_frames/check/cli_test.png`)।
