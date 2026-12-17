# ISSUE-05 — whoosh/pop/win "zir-zir" SFX ভিডিওর অনুভূতি নষ্ট করত

**Severity:** High · **Status:** Fixed

## সমস্যা
প্রতিটি কিউ সীমানায় `sfx/whoosh.wav`, `sfx/pop.wav`, `sfx/win.wav` বাজত (volume 0.3)। এগুলো সিন্থেটিক "zir-zir/whoosh" শব্দ — ভয়েসের সাথে বেমানান, রিল দেখার অভিজ্ঞতা খারাপ করত।

## সমাধান
- `src/scenes/Story.tsx` থেকে `<Sequence><Audio sfx /></Sequence>` ব্লক সম্পূর্ণ বাদ।
- `public/sfx/` ফোল্ডার ও `scripts/make-sfx.mjs` ডিলিট।
- `.github/workflows/render.yml` থেকে `node scripts/make-sfx.mjs` স্টেপ বাদ।
- ভিডিওতে এখন শুধু ভয়েস অডিও থাকে; ইমপ্যাক্ট বোঝানো হয় ভিজ্যুয়াল FX (কনফেত্তি, কেপ, ডিমের ট্রে, এক্সপ্রেশন ব্যানার) দিয়ে।

## যাচাই
`grep -r "sfx" src` → কোনো ম্যাচ নেই।
