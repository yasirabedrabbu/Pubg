# ISSUE-03 — `Public/` ফোল্ডারের নাম বড় হাতের P → Linux CI-তে ফাইল ৪০৪

**Severity:** Critical · **Status:** Fixed

## সমস্যা
স্ট্যাটিক ফাইলগুলো `Public/` ফোল্ডারে ছিল, কিন্তু Remotion ডিফল্টে `public/` (ছোট হাতের) সার্ভ করে। Windows-এ কেস-ইনসেন্সিটিভ বলে লোকালি ঠিক চলত, কিন্তু GitHub Actions (উবুন্টু) কেস-সেন্সিটিভ — SRT, MP3, লোগো সব ৪০৪ হত।

## সমাধান
`git mv Public Public_tmp && git mv Public_tmp public` দিয়ে ফোল্ডার রিনেম করা হয়েছে এবং কোড/স্ক্রিপ্টের রেফারেন্স আপডেট করা হয়েছে।

## যাচাই
`public/reel01/reel01.srt`, `public/reel01/reel01.mp3`, `public/brand/logo.webp` ইত্যাদি `public/`-এর ভেতরে আছে; নতুন পাথে রেন্ডার সফল।
