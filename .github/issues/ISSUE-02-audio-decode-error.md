# ISSUE-02 — `EncodingError: Unable to decode audio data`

**Severity:** Critical · **Status:** Fixed

## সমস্যা
Remotion Studio / রেন্ডারে লিপ-সিঙ্কের জন্য `useAudioData(staticFile(...wav))` ব্যবহার করা হচ্ছিল। ডিকোড ব্যর্থ হয়ে `@remotion/media-utils`-এর `fetchMetadata` থেকে `EncodingError: Unable to decode audio data` ছুটে আসত এবং রেন্ডার/প্রিভিউ বন্ধ হয়ে যেত।

```
EncodingError: Unable to decode audio data
  at fetchMetadata (./node_modules/@remotion/media-utils/dist/esm/index.mjs:585)
```

## কারণ
প্রতিবার ফ্রেমে ব্রাউজারের `decodeAudioData` দিয়ে ৩২ সেকেন্ডের WAV ডিকোড করা হত — বড় ফাইল + রেন্ডার ওয়ার্কার পরিবেশে এটি ভঙ্গুর।

## সমাধান
অডিও ডিকোডের উপর নির্ভরতা সরিয়ে ফেলা হয়েছে:
1. `scripts/make-env.mjs` প্রতিটি `public/reelXX/reelXX.wav` থেকে ৬০ স্যাম্পল/সেকেন্ড RMS এনভেলপ বের করে `src/env.json`-এ সেভ করে (কমিট করা আছে)।
2. `src/scenes/Story.tsx` এখন `import ENV from '../env.json'` করে `level(t)` সরাসরি অ্যারে থেকে বের করে।
3. ভয়েস বদলালে শুধু `node scripts/make-env.mjs` চালাতে হবে।

## যাচাই
`npx remotion still src/index.ts reel01 ...` সফলভাবে রেন্ডার হয়, কোনো ডিকোড এরর নেই।
