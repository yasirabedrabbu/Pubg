# ISSUE-09 — `src/art/backgrounds.tsx` missing import → `tsc` ফেল

**Severity:** Medium · **Status:** Fixed

## সমস্যা
`npx tsc --noEmit` এরর:

```
src/art/backgrounds.tsx(3,30): error TS2307: Cannot find module '../engine/camera' or its corresponding type declarations.
```

## কারণ
`backgrounds.tsx` পুরোনো `bidesh-ferot-remotion` রেপো থেকে আসা অব্যবহৃত ফাইল; সেটি `../engine/camera` ইমপোর্ট করে যা এই রেপোতে নেই। নতুন সিনগুলো `src/toon/Backdrop.tsx` ব্যবহার করে, তাই `src/art/backgrounds.tsx` কোথাও ইমপোর্টেড ছিল না।

## সমাধান
অব্যবহৃত `src/art/backgrounds.tsx` ডিলিট করা হয়েছে। `tsc --noEmit` এখন ০ এরর।
