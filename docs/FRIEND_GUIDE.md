# 🎬 গল্প জোনাকি স্টাইল ভিডিও — ফ্রেন্ডদের জন্য গাইড

এই প্রজেক্ট যেভাবে বানানো (কার্টুন ক্যারেক্টার, হাতে আঁকা ব্যাকগ্রাউন্ড, লিপ-সিঙ্ক, পিল ক্যাপশন, Follow/Outro কার্ড, ৬০fps ৯:১৬ রিল) — ঠিক সেভাবেই **নিজের অডিও + SRT দিয়ে** ভিডিও বানানোর সম্পূর্ণ গাইড।
তুমি শুধু অডিও আর SRT ফাইল একটা ফোল্ডারে রাখবে, বাকি কাজ OpenCode + DeepSeek (বা যেকোনো মডেল) করবে — তার জন্য রেডি প্রম্পট আছে: [`docs/OPENCODE_PROMPT.md`](OPENCODE_PROMPT.md)।

---

## ১. কী কী লাগবে

| দরকার | কেন |
|---|---|
| **Node.js 20+** | প্রজেক্ট চালানো/রেন্ডার |
| **Git** | স্টার্টার প্রজেক্ট ক্লোন |
| **OpenCode + DeepSeek মডেল** | কোড/শট টেবিল বানানোর এজেন্ট |
| **ffmpeg** (অপশনাল, কিন্তু রাখলে ভালো) | mp3 থেকে লিপ-সিঙ্ক এনভেলপ বের করতে + ভিডিও চেক |
| GitHub অ্যাকাউন্ট | ক্লাউডে রেন্ডার করতে চাইলে (Actions) |

> ভয়েস ফাইল **mp3 বা wav** দুটোই চলবে। mp3 হলে `ffmpeg` লাগবে (`npm run env` নিজেই ডিকোড করে নেয়)। wav হলে 16-bit PCM হতে হবে।

---

## ২. ফোল্ডার ও ফাইলের নিয়ম

```
public/
  brand/
    logo.webp            ← চ্যানেলের গোল লোগো (চাইলে নিজের লোগো দিয়ে বদলাও)
  reel01/
    reel01.mp3           ← ভয়েস অডিও (নাম ফোল্ডারের মতোই: <id>.<ext>)
    reel01.srt           ← সাবটাইটেল/ডায়ালগ
  reel02/
    reel02.mp3
    reel02.srt
  ...
```

- প্রতিটি ভিডিওর জন্য **একটা ফোল্ডার**: `public/<id>/`, ভেতরে `<id>.mp3` আর `<id>.srt`।
- `<id>` যেমন `reel01`, `reel02` … (ইংরেজি ছোট হাতের অক্ষর, স্পেস ছাড়া)। `reel01`–`reel10` পর্যন্ত সিস্টেমে আগে থেকেই সেটআপ আছে।
- **SRT ফরম্যাট** (সাধারণ সাবটাইটেল):
  ```
  1
  00:00:00,000 --> 00:00:03,480
  প্রথম লাইন
  দরকার হলে দ্বিতীয় লাইন

  2
  00:00:03,830 --> 00:00:04,960
  পরের কথা...
  ```
  শেষ কিউয়ের পরে অটোমেটিক ১.২ সেকেন্ড গ্যাপ + ৩.৪ সেকেন্ডের **Outro কার্ড** (Like • Comment • Follow • Subscribe) যোগ হয়।
- **সব রিল একসাথে `long` ভিডিও** (১৬:৯) নিজে থেকেই তৈরি হয় — আলাদা কিছু করতে হয় না।

---

## ৩. ধাপে ধাপে শুরু

### ধাপ ১ — স্টার্টার প্রজেক্ট নামাও
```powershell
git clone https://github.com/yasirabedrabbu/Pubg.git my-reels
cd my-reels
npm install
```
(অথবা দোস্তের কাছ থেকে এই ফোল্ডারটার কপি নাও।)

### ধাপ ২ — নিজের অডিও + SRT বসাও
- `public/reel01/` ফোল্ডারে **নিজের `reel01.mp3` আর `reel01.srt`** রাখো (পুরোনো ফাইল রিপ্লেস)।
- অন্য রিল দরকার হলে `public/reel02/`, `public/reel03/`… এভাবে বানাও।
- পুরোনো গল্পের যে রিলগুলো লাগবে না সেগুলোর ফোল্ডার মুছে দাও (বা `src/data.ts`-এর `IDS`-এ শুধু তোমার রিলগুলোর আইডি রাখো)।
- নতুন রিলের আইডি `reel10`-এর বেশি হলে (`reel11`…) `src/data.ts`-এর `IDS`, `.github/workflows/render.yml`-এর `options`/ম্যাট্রিক্স লিস্টে যোগ করতে হবে — মডেলকে বললে সে করে দেবে।

### ধাপ ৩ — OpenCode-তে প্রম্পট পেস্ট করো
1. এই ফোল্ডারে OpenCode খোলো, মডেল হিসেবে **DeepSeek** সিলেক্ট করো।
2. [`docs/OPENCODE_PROMPT.md`](OPENCODE_PROMPT.md)-এর পুরো প্রম্পট কপি করে পেস্ট করো (দরকার হলে নিজের চ্যানেল নাম/ব্র্যান্ড লিখে দাও)।
3. মডেল নিজেই SRT পড়ে, শট-টেবিল (`src/scenes/Story.tsx`) বানায়, দরকার হলে নতুন ক্যারেক্টার/ব্যাকগ্রাউন্ড যোগ করে, `src/env.json` বানায় আর স্টিল রেন্ডার করে চেক করে।

### ধাপ ৪ — নিজে যাচাই করো
```powershell
npm run env        # অডিও থেকে লিপ-সিঙ্ক এনভেলপ → src/env.json
npm run doctor     # অডিও+SRT+env ঠিক আছে কিনা দেখায়
npm run studio     # Remotion Studio-তে লাইভ প্রিভিউ
npm run render -- reel01   # শুধু reel01 → out/reel01.mp4
npm run render:all          # সব রিল + long
```

### ধাপ ৫ — GitHub দিয়ে রেন্ডার (ঐচ্ছিক)
1. নিজের GitHub রিপোতে push করো।
2. **Actions → Render → Run workflow** → **target** ড্রপডাউন থেকে `all` বা একটা রিল বেছে নাও।
3. শেষ হলে **Artifacts** থেকে `<id>.mp4` ডাউনলোড করো।

### ধাপ ৬ — Title, Description, Thumbnail (ঐচ্ছিক কিন্তু কাজে লাগবে)
- **Actions → Publish Pack → Run workflow** → `target` বাছো (`all` / `reel01`…`reel10` / `long`)।
- আর্টিফ্যাক্ট `<id>-pack`-এ পাবে: `meta.txt` (কপি-পেস্ট রেডি title + ৩টা অপশন + description + pinned comment + hashtags), `meta.json`, `thumb_<id>.png` (রিল ১০৮০×১৯২০, long ১২৮০×৭২০) আর `contact_<id>.jpg` (১৬ ফ্রেমের গ্রিড)।
- লোকালি: `npm run publish` (সব) বা `node scripts/make-meta.mjs reel01` / `node scripts/make-assets.mjs reel01`।
- টাইটেল/হুক/কমেন্ট-বেইট বদলাতে `content/reels.json` এডিট করো — `long`-এর chapters (00:00, 00:36, …) নিজে থেকেই হিসাব হয়।

---

## ৪. স্টাইল চিট-শিট — "গল্প জোনাকি" লুক

পুরো ডিটেইল: [`REFERENCE_BRIEF.md`](../REFERENCE_BRIEF.md)। সংক্ষেপে:

| অংশ | নিয়ম |
|---|---|
| **ক্যানভাস** | রিল ১০৮০×১৯২০ (৯:১৬), `long` ১৯২০×১০৮০ (১৬:৯), **৬০ fps**, H.264 + AAC |
| **ক্যারেক্টার** | গোল মাথা, বড় চোখ, মোটা ডার্ক আউটলাইন `#241610`, রঙিন পোশাক, ভিন্ন হেয়ারস্টাইল/গোঁফ/দাড়ি/চশমা। ১১ জন রেডি: `shirin, amena, mitu, tania, sajib, matin, rayhan, rifat, bacchu, kamal, kashem` |
| **এক্সপ্রেশন** | `neutral, happy, warm, serious, worry, sad, shock, angry, sarcastic, laugh, excited, cry, comic, mystery` |
| **লিপ-সিঙ্ক** | `src/env.json` থেকে (রেন্ডারে অডিও ডিকোড হয় না — তাই `Unable to decode audio data` এরর আসে না) |
| **ব্যাকগ্রাউন্ড** | ৮টা সেট: `kitchen, living, bazar, office, canteen, rain, owner, night` — সাথে ফ্যান, পর্দা, ভাপ, বৃষ্টি, ঘড়ি, বাল্বের মতো অ্যানিমেশন |
| **ক্যাপশন** | নিচে ডার্ক রাউন্ডেড পিল, Noto Sans Bengali বোল্ড, একটা কী-ওয়ার্ড হলুদ `#ffc42e`, স্প্রিং পপ-ইন |
| **HUD** | বাঁ ওপরে ব্র্যান্ড ব্যাজ (লোগো + চ্যানেল নাম + ট্যাগলাইন) ও Follow পিল; ডানে ওপরে FX/এক্সপ্রেশন ব্যানার — দুটো কলাম আলাদা, ওভারল্যাপ হয় না |
| **Outro** | শেষ ৩.৪ সেকেন্ডে ক্রিম কার্ড — লোগো, Like • Comment • Follow • Subscribe (Hugeicons আইকন), এপিসোড লেবেল |
| **সেফ জোন** | নিচের ১৫% আর ডানের ১২% ফাঁকা (সোশ্যাল প্ল্যাটফর্মের বাটন/ক্যাপশন ঢেকে না দেয়) |
| **SFX** | কোনো whoosh/pop/zir-zir নেই — শুধু ভয়েস |

---

## ৫. নিজের ব্র্যান্ড/নাম বদলাতে চাইলে

| কী বদলাবে | কোথায় |
|---|---|
| চ্যানেলের নাম | `src/Brand.tsx` → `BRAND_BN` (আর `Cta.tsx`/`Outro.tsx`-এ লেখা টেক্সট) |
| লোগো | `public/brand/logo.webp` ফাইলটা রিপ্লেস করো (গোল/square ছবি) |
| ট্যাগলাইন ("গল্পে গল্পে শিখি") | `src/Cta.tsx` ও `src/Outro.tsx` |
| আউট্রোর লাইন ("গল্পটা ভালো লাগলে…") | `src/Outro.tsx` |
| এপিসোড নম্বর | `src/Outro.tsx` (শেষের নেভি পিল) |

---

## ৬. নতুন কিছু যোগ করতে চাইলে

- **নতুন ক্যারেক্টার** → `src/toon/spec.ts`-এর `TOON`-এ একটা এন্ট্রি যোগ করো (id, skin, hair, hairStyle, facial, age, female, height, build, outfit, bottom, shoes, acc)। তারপর `Story.tsx`-এর শটে সেই নাম ব্যবহার করো।
- **নতুন জায়গা/ব্যাকগ্রাউন্ড** → `src/toon/Backdrop.tsx`-এ আরেকটা সেট বানিয়ে `Place` টাইপে নাম যোগ করো।
- **নতুন অডিও/ভয়েস এডিট করলে** → আবার `npm run env` চালাও।
- **কনফিগ/শট বদলালে** → `npx tsc --noEmit` চালিয়ে এরর নেই নিশ্চিত হও।

---

## ৭. সাধারণ সমস্যা ও সমাধান

| সমস্যা | কারণ / সমাধান |
|---|---|
| `Unable to decode audio data` | পুরোনো `useAudioData` পদ্ধতি; এখানে `src/env.json` ব্যবহার হয় — `npm run env` চালাও |
| ভিডিও নিঃশব্দ | রেন্ডারে `public/<id>/<id>.mp3` নেই বা নাম ভুল; `npm run doctor` দেখো |
| পিল ক্যাপশন/টেক্সট কাটছে | ক্যাপশনের টেক্সট ছোট করো বা `src/Captions.tsx`-এর ফন্ট/সাইজ ঠিক করো |
| CI-তে ফাইল ৪০৪ | ফোল্ডারের নাম অবশ্যই ছোট হাতের `public/` (Linux কেস-সেন্সিটিভ) |
| `mp3` Git-এ যায় না | `.gitignore`-এ `*.wav` আছে, mp3 ট্র্যাক হয় — mp3 কমিট করো |
| রেন্ডার খুব ধীর | শট/ফ্রেম কমাও, `--frames` দিয়ে ছোট ক্লিপে টেস্ট করো; GitHub Actions-এ রেন্ডার করো |
| আউটপুট ফ্রিজ/আটকায় | ফাইলের সাইজ/ডিকোডার সমস্যা হতে পারে — `ffprobe` দিয়ে fps/duration দেখো, ছোট CRF/বিটরেটে রেন্ডার করো |
| রিলের আইডি মিলছে না | `src/data.ts`-এর `IDS` আর `public/` ফোল্ডারের নাম এক রাখো |

---

## ৮. কোন ফাইল কী করে

| ফাইল | কাজ |
|---|---|
| `src/data.ts` | রিলের তালিকা (`IDS`), SRT পড়া, মোট ফ্রেম হিসাব (৬০fps) |
| `src/Root.tsx` | ১০টা রিল + `long` কম্পোজিশন রেজিস্টার |
| `src/Reel.tsx` | এক রিলের লেয়ার: Story → Audio → Captions → Cta → Outro |
| `src/scenes/Story.tsx` | **শট টেবিল `R`** (কোন কিউতে কে কোথায়, কী মুড, কী প্রপ/FX) + ক্যামেরা/জেসচার |
| `src/toon/spec.ts` | ক্যারেক্টারদের চেহারা/পোশাক (TOON) |
| `src/toon/ToonCharacter.tsx` | ক্যারেক্টার আঁকা (মুখ, চোখ, চুল, হাত, লিপ-সিঙ্ক) |
| `src/toon/Backdrop.tsx` | ৮টা ব্যাকগ্রাউন্ড সেট |
| `src/Captions.tsx` | নিচের পিল সাবটাইটেল + হলুদ কী-ওয়ার্ড |
| `src/Brand.tsx` | চ্যানেল লোগো + নাম |
| `src/Cta.tsx` | ব্র্যান্ড ব্যাজ, Follow পিল, লাইক পপ |
| `src/Outro.tsx` | শেষের Like/Comment/Follow/Subscribe কার্ড |
| `src/icons.tsx` | Hugeicons আইকন র‍্যাপার |
| `src/env.json` | ভয়েসের লিপ-সিঙ্ক এনভেলপ (`npm run env` বানায়) |
| `scripts/make-env.mjs` | অডিও → `env.json` |
| `scripts/doctor.mjs` | অডিও/SRT/env রেডি কিনা চেক |
| `scripts/render.mjs` | রেন্ডার হেল্পার (`reel01` / `long` / `all`) |
| `scripts/make-meta.mjs` | title/description/hashtags/chapters → `out/publish/<id>/meta.*` |
| `scripts/make-assets.mjs` | thumbnail + contact sheet → `out/publish/<id>/` |
| `scripts/make-publish.mjs` | একসাথে meta + thumbnail + sheet |
| `content/reels.json` | রিলের টাইটেল/হুক/সামারি/কমেন্ট-বেইট (এডিট করার জায়গা) |
| `docs/OPENCODE_PROMPT.md` | OpenCode-তে পেস্ট করার প্রম্পট |
| `REFERENCE_BRIEF.md` | রেফারেন্স স্টাইলের পূর্ণাঙ্গ ব্রিফ |
