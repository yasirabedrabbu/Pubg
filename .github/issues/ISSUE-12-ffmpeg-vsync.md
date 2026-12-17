# ISSUE-12 — রেফারেন্স #৩/#৪ ফ্রেম এক্সট্রাকশনে ffmpeg `-vsync` এরর

**Severity:** Low · **Status:** Fixed

## সমস্যা
`scripts/ref-extract.mjs`-এ scene-change ফ্রেম বের করতে `-vsync vfr` ব্যবহার করা হচ্ছিল; নতুন ffmpeg (9.1) এতে ফেল করে:

```
Unrecognized option 'vsync'.
Error splitting the argument list: Option not found
```

## সমাধান
`-vsync vfr` → `-fps_mode vfr` (নতুন ffmpeg-এর সঠিক ফ্ল্যাগ)।

## নোট
প্রধান স্টাইল রেফারেন্স `ref_frames/ref_short/` (৩৯ ফ্রেম, 14.1s ক্লিপ) এবং `ref_frames/ref_long/` (২২৯ ফ্রেম) সফলভাবে বের হয়েছে এবং `REFERENCE_BRIEF.md` সেগুলোর উপর ভিত্তি করে লেখা।
