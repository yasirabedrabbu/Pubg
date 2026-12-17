# ISSUE-04 — ভয়েস WAV `*.wav` git-ignored → CI-তে অডিও থাকে না

**Severity:** Critical · **Status:** Fixed

## সমস্যা
`.gitignore`-এ `*.wav` আছে, ফলে `public/reelXX/reelXX.wav` ফাইলগুলো git-এ ট্র্যাক হয় না। CI চেকআউটে WAV না থাকায় `<Audio src=...wav>` ৪০৪ হয় এবং ভিডিও নিঃশব্দ হয়।

## সমাধান
- `src/Reel.tsx` এখন ট্র্যাক করা `reelXX.mp3` প্লে করে: `<Audio src={staticFile(`${data.id}/${data.id}.mp3`)} />`।
- লিপ-সিঙ্কের জন্য WAV-এর দরকার নেই — `src/env.json` (কমিটেড) থেকে চলে।
- WAV শুধু লোকালি `node scripts/make-env.mjs` চালানোর জন্য দরকার।

## যাচাই
`git ls-files public | grep mp3` → প্রতিটি রিলের mp3 ট্র্যাকড।
