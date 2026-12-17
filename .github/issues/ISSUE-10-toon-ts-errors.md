# ISSUE-10 — ToonCharacter-এ TypeScript এরর (`id`, `uid`, ভুল তুলনা)

**Severity:** Medium · **Status:** Fixed

## সমস্যা
```
src/toon/ToonCharacter.tsx(44,26): error TS2339: Property 'id' does not exist on type 'ToonSpec'.
src/toon/ToonCharacter.tsx(190,58): error TS2304: Cannot find name 'uid'.
src/toon/ToonCharacter.tsx(266,35): error TS2367: This comparison appears to be unintentional because the types 'number' and 'string' have no overlap.
```

## কারণ
- `ToonSpec` টাইপে `id` ফিল্ড ঘোষণা করা হয়নি, যদিও স্পেক অবজেক্টে ব্যবহার হচ্ছিল (হ্যাশ/ভ্যারিয়েশন ও `spec.id === 'kamal'` চেকের জন্য)।
- `Arm` কম্পোনেন্টের প্রপ ডিস্ট্রাকচারে `uid` বাদ পড়েছিল (বাংলা ব্যান্ডেলে/watch রেন্ডারে লাগে)।
- ভুরু আঁকার পাথে `-spec.hairStyle === 'short'` লেখা ছিল — string-কে unary minus করা হচ্ছিল।

## সমাধান
- `src/toon/spec.ts`: `ToonSpec`-এ `id: string` যোগ, প্রতিটি চরিত্রের স্পেকে `id: '<name>'` বসানো।
- `Arm`-এর প্রপ ডিস্ট্রাকচারে `uid` যোগ।
- `-spec.hairStyle === 'short'` → `spec.hairStyle === 'short'`।

## যাচাই
`npx tsc --noEmit` ক্লিন।
