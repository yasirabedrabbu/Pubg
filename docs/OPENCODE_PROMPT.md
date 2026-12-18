# 🧠 OpenCode + DeepSeek প্রম্পট — স্ক্র্যাচ থেকে "গল্প জোনাকি" স্টাইল ভিডিও

> **কোনো রিপো ক্লোন করার দরকার নেই!**
> তোমার ফোল্ডারে শুধু নিজের **ভয়েস অডিও + SRT** ফাইল (আর চাইলে লোগো) থাকবে। নিচের পুরো প্রম্পটটা কপি করে **OpenCode**-তে পেস্ট করো (মডেল: **DeepSeek**)।
> পেস্ট করার আগে `[ ]`-এর জায়গাগুলো নিজের তথ্য দিয়ে বদলে নাও (না বদলালেও চলবে — ডিফল্ট ব্র্যান্ডিং থাকবে)।

---

## 📋 কপি করার প্রম্পট

````
তুমি "গল্প জোনাকি" স্টাইলের 2D কার্টুন রিলস ভিডিও বানানোর সিনিয়র Remotion ডেভেলপার।
আমার ফোল্ডারে শুধু আমার ভয়েস অডিও আর SRT ফাইল আছে (আর চাইলে একটা লোগো)।
তুমি **স্ক্র্যাচ থেকে** পুরো Remotion প্রজেক্ট বানিয়ে দাও — ঠিক নিচের স্টাইল, স্ট্রাকচার আর নিয়ম অনুযায়ী।
OpenCode-তে Remotion-এর কোনো skill/plugin/MCP/ডকুমেন্ট থাকলে প্রথমে সেগুলো লোড করে সেরা প্র্যাকটিস অনুসরণ করো
(Remotion 4 API: registerRoot, Composition + calculateMetadata, staticFile, <Audio>, <Img>, <Freeze>, spring/interpolate);
কোনো কিছু না থাকলে নিচের স্পেসিফিকেশন অনুযায়ী নিজে বানাও। কোনো বাইরের রিপো ক্লোন বা ডাউনলোড করবে না।

### আমার তথ্য
- চ্যানেলের নাম: [তোমার চ্যানেলের নাম]        (খালি রাখলে ডিফল্ট: "গল্প জোনাকি")
- ট্যাগলাইন: [তোমার ট্যাগলাইন]                (খালি রাখলে ডিফল্ট: "গল্পে গল্পে শিখি")
- সিরিজের নাম: [তোমার সিরিজের নাম]            (খালি রাখলে SRT-র গল্প দেখে একটা নাম দাও)
- পর্ব: [পর্ব ০১]
- লোগো ফাইল: [logo.webp / logo.png থাকলে নাম]  (না থাকলে নিচের নিয়মে কোডে আঁকা লোগো বানাও)

### ধাপ ০ — ফোল্ডার স্ক্যান করে ইনপুট সাজাও
1. বর্তমান ফোল্ডারে (node_modules, .git, out, out_frames বাদ দিয়ে) `*.srt` খুঁজে বের করো।
   প্রতিটি SRT-এর সাথে একই নামের অডিও (`<name>.mp3`, `<name>.wav`, `<name>.m4a`, `<name>.ogg` যেকোনো একটা) আছে কিনা দেখো।
   ফাইলের নাম (এক্সটেনশন ছাড়া) = রিলের `<id>` (যেমন reel01, reel02, part01)।
2. প্রতিটি জোড়া `public/<id>/<id>.<ext>` আর `public/<id>/<id>.srt` জায়গায় নিয়ে যাও
   (ফাইল যদি আগে থেকেই `public/<id>/`-তে থাকে তবে কিছু করার নেই; না থাকলে কপি করো — অরিজিনাল মুছবে না)।
3. লোগো ফাইল পেলে `public/brand/logo.<ext>`-এ কপি করো।
4. কোনো SRT+অডিও জোড়া না পেলে কিছু বানানোর আগে আমাকে জিজ্ঞেস করো।
5. রিলের `<id>` গুলো natural sort করে `src/data.ts`-এর `IDS`-এ রাখো (যেমন reel01, reel02… reel10, reel11)।

### ধাপ ১ — প্রজেক্ট সেটআপ
- Node 20+, TypeScript, React 18। `package.json`-এ dependencies:
  `remotion`, `@remotion/cli`, `@remotion/google-fonts`, `@remotion/bundler`, `@remotion/renderer`, `@remotion/media-utils` (সব `4.0.549`),
  `@hugeicons/react`, `@hugeicons/core-free-icons`, `react`, `react-dom` (18.3.1); devDeps: `typescript`, `@types/react`।
- `tsconfig.json`: strict, `jsx: react-jsx`, moduleResolution bundler/node, resolveJsonModule true।
- `package.json` scripts:
  `"studio": "remotion studio src/index.ts"`,
  `"env": "node scripts/make-env.mjs"`,
  `"doctor": "node scripts/doctor.mjs"`,
  `"render": "node scripts/render.mjs"`,
  `"render:all": "node scripts/render.mjs all"`,
  `"render:long": "node scripts/render.mjs long"`,
  `"list": "node scripts/render.mjs --list"`,
  `"meta": "node scripts/make-meta.mjs all"`,
  `"assets": "node scripts/make-assets.mjs all"`,
  `"publish": "node scripts/make-publish.mjs all"`।
- `.gitignore`: `node_modules/`, `out/`, `out_frames/`, `*.mp4`, `*.mov`, `*.wav`, `.cache/` (mp3 কিন্তু Git-এ থাকবে)।
- কোনো বাইরের ছবি/অডিও অ্যাসেট লাগবে না — সব ক্যারেক্টার, ব্যাকগ্রাউন্ড, আইকন কোডে (SVG/React + Hugeicons) আঁকবে।

### ধাপ ২ — কোর টাইমিং, কম্পোজিশন ও অডিও
- সব কম্পোজিশন **60 fps**। প্রতিটি রিল **1080×1920** (৯:১৬), `long` **1920×1080** (১৬:৯)।
- `src/data.ts`: `FPS = 60`, `IDS`, `loadReel(id)` — `fetch(staticFile(`${id}/${id}.srt`))` করে SRT পার্স করবে
  (ব্লক আলাদা `\n\n+`, `start --> end` টাইম `hh:mm:ss,mmm` সেকেন্ডে, বাকি লাইনগুলো জোড়া করে `text`)।
  মোট ফ্রেম = `Math.ceil((শেষ কিউয়ের end + 1.2 + 3.4) * 60)` — শেষের ১.২ সেকেন্ড গ্যাপ + ৩.৪ সেকেন্ড Outro কার্ড।
- `src/Root.tsx`: প্রতিটি `<id>`-এর জন্য `<Composition id={id} ... width={1080} height={1920} fps={60}
  calculateMetadata={...loadReel(id) → {durationInFrames: data.frames, props:{data}}} />`;
  আর `<Composition id="long" component={Long} width={1920} height={1080} ...>` যেখানে `<Series>`-এ প্রতিটি রিলের
  `Series.Sequence durationInFrames={d.frames}` বসে (মোট দৈর্ঘ্য = সব রিলের frames-এর যোগফল)।
- `src/Reel.tsx`: লেয়ার ক্রম — `<Story>` (নিচে), `<Audio src={staticFile(...)}>` (ভয়েস ফাইল; `.mp3` না থাকলে `.wav`),
  `<Captions>`, `<Cta>`, `<Outro>`। রেন্ডার-টাইমে কখনো `useAudioData` বা `AudioContext.decodeAudioData` ব্যবহার করবে না।
- **SFX নেই** — কোনো whoosh/pop/zir-zir/transition sound যোগ করবে না; শুধু ভয়েস।

### ধাপ ৩ — লিপ-সিঙ্ক এনভেলপ (`src/env.json`)
- `scripts/make-env.mjs`: প্রতিটি রিলের অডিও থেকে **৬০ samples/sec RMS এনভেলপ** বের করে `src/env.json`-এ
  `{ "<id>": number[] }` লেখে (মান 0..1)।
  - WAV (16-bit PCM) হলে সরাসরি RIFF chunk পড়ে (fmt/data), প্রতিটি 1/60s উইন্ডোর সব চ্যানেলের RMS;
  - mp3/m4a/webm/ogg হলে `ffmpeg` দিয়ে temp 16-bit mono 44.1k WAV বানিয়ে (spawnSync) একই হিসাব — ffmpeg না থাকলে পরিষ্কার এরর দাও;
  - normalization: `x = rms / peak`, `clamp((x - 0.06) / 0.94, 0, 1)`, ৩ দশমিক পর্যন্ত round।
  - `export const ENV_RATE = 60`।
- `scripts/doctor.mjs`: প্রতিটি `public/reelXX`-এ অডিও + SRT আছে কিনা, কিউ সংখ্যা, শেষ কিউয়ের সময়, মোট ফ্রেম/দৈর্ঘ্য,
  `env.json`-এ এন্ট্রি আছে কিনা ও দৈর্ঘ্য শেষ কিউয়ের সাথে মেলে কিনা (`±2.5s`) — টেবিল আকারে দেখাও, সমস্যা থাকলে exit 1।
- `Story`-এ লিপ-সিঙ্ক: `env[Math.floor(t * 60)]` থেকে লেভেল নিয়ে (যেমন `v = env[i] * 0.28`)
  শেপ ঠিক করো: `v < 0.02 → 'X'` (বন্ধ), `< 0.07 → 'B'`, `< 0.15 → 'C'`, নাহলে `'D'` (বেশি খোলা)।
  শুধু যে ক্যারেক্টারের flag-এ `t` (talking) আছে এবং তখন কোনো cue চলছে (`t >= cue.start && t < cue.end`), সে-ই কথা বলে।

### ধাপ ৪ — ভিজ্যুয়াল স্টাইল (হুবহু এই লুক)
**ফন্ট:** `@remotion/google-fonts/NotoSansBengali` (weights 600, 700, 800; subsets bengali + latin)। `REMOTION_OFFLINE=1` হলে loadFont স্কিপ।
ফন্ট স্ট্যাক: `${fontFamily}, 'Noto Sans Bengali', 'Hind Siliguri', 'Nirmala UI', sans-serif`।

**আউটলাইন/কালার:** সব ক্যারেক্টার ও প্রধান অবজেক্টে মোটা ডার্ক আউটলাইন `#241610` (stroke 6–12px, `stroke-linejoin/linecap: round`)।
উষ্ণ হাতে-আঁকা ফ্ল্যাট প্যালেট:
- দেয়াল: `#fbeccd #f7d99a #f4d8a4 #ecd9b3`
- কাঠ/ফার্নিচার: `#a55b3a #8b5a36 #c9924f #d99a5a`; হালকা কাঠ `#b47a4c/#a96e42/#975f36`, হাইলাইট `#e8b88c`
- পোশাকের রং: লাল `#c4333a/#d4463a`, হলুদ `#e8b23a/#f2c94c`, সবুজ `#2b8a68/#4e8a55`, নেভি `#1f3a63`, নীল `#3f74b8`, বেগুনি `#8b57b8`
- রাতের আকাশ `#232b55 → #3a4478` + উষ্ণ আলো `#ffcb7a`; বৃষ্টি `#4f6382 → #7c92b0 → #aab8cb` + `#ffd98a`
- মেঝে: `#d49a68 / #c98a58 / #b9794a / #c08a5c`

**ক্যারেক্টার ডিজাইন (`src/toon/spec.ts` + `src/toon/ToonCharacter.tsx`) — SVG-তে আঁকা:**
- গোল/ডিম্বাকৃতি মাথা (ত্বকের ৩ শেড: base, shade, light), বড় গোল চকচকে চোখ (সাদা অংশ + কালো পুতুলি + সাদা হাইলাইট), ভুরু,
  ছোট নাক, কান, গলা; মুখে ৫–৬টা লিপ-সিঙ্ক শেপ (X বন্ধ, B/C/D খোলা, সাথে দাঁত/জিহ্বার আভাস)।
- হেয়ারস্টাইল: short, side, curly, bun (খোঁপা + টিপ), long (লম্বা চুল), bald, topi (টুপি), saree-স্টাইল; গোঁফ/দাড়ি: none, moustache, stubble, greyBeard, whiteBeard;
  চশমা/watch/bangles ইত্যাদি accessory।
- পোশাকের ধরন: shirt, checkShirt (চেক প্যাটার্ন), panjabi, saree (শাড়ি + ব্লাউজ + আঁচল), tshirt, kurta, skirt/سsalwar;
  নিচে pants / lungi / skirt; জুতো। শিশু/কিশোর/বৃদ্ধের অনুপাত (age, height, build) অনুযায়ী হাইট/সরীর।
- এক্সপ্রেশন (১৪টা): `neutral, happy, warm, serious, worry, sad, shock, angry, sarcastic, laugh, excited, cry, comic, mystery` —
  ভুরু/চোখ/মুখ বদলে যায় (shock-এ চোখ বড় ও মুখ গোল, laugh-এ চোখ বন্ধ হাসি, cry-এ চোখে জল, worry-এ ভুরু কুঁচকানো, angry-এ ভুরু নিচে ইত্যাদি)।
  এক্সপ্রেশন ব্লেন্ড করো (`blendEmo(neutral, emo, k)`), শক/হাসিতে সামান্য কম্পন।
- পোজ: stand / sit / walk (walk-এ পা দোলানো, পাশ থেকে ঢুকে আসা); হাত দিয়ে gesture; হাতে ধরা প্রপ: ফোন (p), ব্যাগ (b), চা (c), খাতা (n), টাকা (m)।
- **কাস্ট:** SRT-র সংলাপে যেসব নাম/সম্পর্ক আছে সেগুলো থেকেই চরিত্র বের করো। গল্প যদি "এই শহরে আমাদের সংসার" হয়, তাহলে এই ডিজাইনগুলো ব্যবহার করো:
  - শিরিন (৪৩, বউ/মা): সবুজ-হলুদ শাড়ি, খোঁপা, লাল টিপ, উষ্ণ ত্বক
  - মতিন (৪৮, বাবা): চেক শার্ট, চোখে চশমা, গোঁফ, ছোট কালো চুল
  - সজীব (২২, ছেলে, অফিসে চাকরি): নীল চেক শার্ট/পাঞ্জাবি, কালো ছোট চুল, কম বয়সী চেহারা
  - মিতু (১৬, মেয়ে): বেগুনি কুর্তা, দুই পাশে বেণী/বব, কম বয়সী
  - রিফাত (১০, ছোট ছেলে): অরেঞ্জ/লাল টি-শার্ট, ছোট চুল, খাটো
  - রায়হান (১৭, কিশোর): অরেঞ্জ টি-শার্ট, ছোট কালো চুল
  - তানিয়া (২১, তরুণী): সবুজ কুর্তি, লম্বা চুল
  - কামাল সাহেব (৫০+, বস): সাদা শার্ট/কোট, ধূসর গোঁফ-দাড়ি
  - বাচ্চু (৩০+, অফিস সহকর্মী): নেভি/কালো শার্ট, গোঁফ
  - আমেনা বেগম (৬৭, দাদি): সাদা শাড়ি, চোখে চশমা, ধূসর চুলের খোঁপা
  - কাশেম সাহেব (৬০+, বাড়িওয়ালা): পাঞ্জাবি + টুপি, সাদা দাড়ি
  ভিন্ন গল্প হলে একই নিয়মে নিজের কাস্ট বানাও (নাম/বয়স/পোশাক SRT অনুযায়ী)।

**ব্যাকগ্রাউন্ড (`src/toon/Backdrop.tsx`) — ৮টা রেডি সেট + গল্পে দরকার হলে নতুন:**
`kitchen` (রান্নাঘর: উষ্ণ দেয়াল, মসলার কৌটা/জার, ঝুলন্ত বাসন, গ্যাস-চুলা, হাঁড়ি থেকে ভাপ, জানালায় রোদ/পাতা),
`living` (বসার ঘর: সোফা, দেয়ালে ফ্যামিলি ফটো, ঘড়ি, ছাদে ফ্যান ঘুরছে, জানালা/পর্দা, চারাগাছ),
`bazar` (বাজার: রঙিন দোকানের ছাউনি, সবজির ঝুড়ি, ডিমের ট্রে, কলার কাঁদি, মেঝের টাইল),
`office` (অফিস: ডেস্ক, কম্পিউটার/মনিটর, ফাইল-কেবিনেট, বোর্ড, চেয়ার),
`canteen` (ক্যান্টিন: চায়ের কাপ, টেবিল, বেঞ্চ, হালকা সবুজ-হলুদ দেয়াল, বোর্ড),
`rain` (বর্ষা: নীলচে আকাশ, টিনের চালা/ছাতা, মেঝেতে বৃষ্টির ছাপ, ভেজা পরিবেশ),
`owner` (বাড়িওয়ালার ঘর: পুরোনো কাঠের আলমারি, টেবিলে খাম/কাগজ, দেয়ালে ফ্রেম, পাখা/ঘড়ি),
`night` (রাত: গাঢ় নীল আকাশ `#232b55→#3a4478`, জানালায় চাঁদ/তারা, ঘরের ভেতরে হলুদ বাল্বের আলো `#ffcb7a`, ফ্যান/রেডিও)।
প্রতিটি সেটে গভীরতা (দেয়াল → ফার্নিচার → মেঝে), মোটা আউটলাইন আর ফ্রেম-ভিত্তিক সূক্ষ্ম অ্যানিমেশন (ফ্যান, পর্দা, ভাপ, বৃষ্টি, ঘড়ির কাঁটা, বাল্বের কাঁপুনি — `useCurrentFrame()`/`t` থেকে, `Math.random()`/`Date.now()` কখনো নয়)।

### ধাপ ৫ — শট ডিরেকশন (`src/scenes/Story.tsx`)
- `R: Record<string, Shot[]>` — প্রতিটি রিলের জন্য শট-টেবিল:
  `[cueIndex, place, actors[], fx?]`, যেখানে `actor = "name x emotion flags"`।
  - `x` = 320 (বাঁ দিকে), 540 (মাঝখানে), 780 (ডানে); ২–৩ জন করলে 320+780 বা 320+540+850;
  - flags: `t` = talking, `s` = sitting, `p` = phone, `b` = bag, `c` = chai, `n` = khata (নোটবুক), `m` = taka;
  - `fx` (অপশনাল): বাংলা টেক্সট ব্যানার (যেমন `'দাম বেড়েছে!'`, `'৳৫০০'`, `'Missed call: আব্বু'`) — ডানে ওপরে সাদা-ক্রিম রাউন্ডেড বক্স, হলুদ বর্ডার;
  - কিছু শটে বিশেষ প্রপ/ইফেক্ট: ট্রে হাতে (`tray`), সুপারম্যান কেপ (`cape`), কনফেত্তি (`win`) ইত্যাদি।
- নিয়ম: প্রতিটি রিলের **প্রতিটি কিউ কভার করতে হবে** (পরপর একই দৃশ্যের একাধিক কিউয়ে আলাদা এন্ট্রি না দিলেও চলে, তবে দৃশ্য/মুড বদলালে নতুন এন্ট্রি); প্রতি ২–৪ সেকেন্ডে নতুন দৃশ্য/এক্সপ্রেশন/পজিশন রাখো যাতে ভিডিও স্ট্যাটিক না লাগে।
- শট পরিবর্তনে ক্যামেরা: নতুন প্লেস হলে ক্যারেক্টার পাশ থেকে হেঁটে ঢুকবে (walk-in, ~0.75s spring), talker-এর দিকে হালকা pan,
  ৪ সেকেন্ডে ধীরে zoom-in (push), shock/happy-তে সামান্য কম্পন/বাউন্স; পটভূমিতে `Backdrop`।
- সংলাপ/SRT-র কথা বা টেক্সটInvent/বদলাবে না; SRT-র অর্থ পড়ে দৃশ্য, ক্যারেক্টার, মুড, ব্যাকগ্রাউন্ড, প্রপ/FX ঠিক করবে।

### ধাপ ৬ — ক্যাপশন, HUD, Follow, Outro
**ক্যাপশন (`src/Captions.tsx`):**
- নিচে মাঝখানে ডার্ক রাউন্ডেড পিল: `background: rgba(20,18,18,0.86)`, বর্ডার `3px solid rgba(255,220,140,0.18)`, radius 40, shadow;
  উল্লম্ব (৯:১৬): নিচ থেকে 310px, বাঁ 60 / ডান 140, font 58px, line-height 1.42, وزن 800, padding `14px 36px 18px`, maxWidth 860;
  আনুভূমিক (১৬:৯): নিচ থেকে 170px, বাঁ/ডান 60, font 46px, maxWidth 1100।
- লেখা `#fffaf0`; **একটা কী-ওয়ার্ড হলুদ `#ffc42e`**: প্রথম শব্দ যেটা key regex-এ মেলে (Chicken, Dinner, Winner, Follow, Subscribe, Like, Comment,
  মাইক, কমেন্ট, বাজার, গেম, ভুল, স্বপ্ন, ভাড়া, টাকা, পিকনিক, কোচিং, ব্যথা, আব্বু, তানিয়া, বাচ্চু, সজীব, রায়হান, শিরিন, মতিন, রিফাত, মিতু, কাশেম, কামাল, আমেনা),
  না মিললে সবচেয়ে লম্বা শব্দ।
- শুধু cue চলাকালীন দেখাবে (`t >= start && t < end`); cue শুরুতে spring pop-in (`scale 0.86 → 1`), শেষের ০.১২s-এ fade-out। শব্দ ভাঙবে না, লাইন স্বাভাবিকভাবে wrap হবে।

**HUD / CTA (`src/Cta.tsx` + `src/Brand.tsx` + `src/icons.tsx`):**
- ব্র্যান্ড ব্যাজ: গোল `BrandLogo` (লোগো ছবি `staticFile('brand/logo.webp')` circular crop, সোনালি বর্ডার; লোগো না থাকলে চাঁদ-নীল গোল ডিস্কে একটা জোনাকি/বই SVG আঁকা)
  + চ্যানেলের নাম (হলুদ `#ffe27a`, 800) + ট্যাগলাইন (হালকা নীল-সাদা) — গাঢ় নেভি পিল `rgba(12,18,40,0.9)`, সোনালি বর্ডার, shadow।
  উল্লম্ব: বাঁ 40, top 84, লোগো 92, নাম 46px, ট্যাগলাইন 24px। আনুভূমিক: top 36, লোগো 72, নাম 38px (ট্যাগলাইন ছাড়া)।
- **Follow পিল (শুধু রিলে, `long`-এ নয়):** ব্র্যান্ড ব্যাজের নিচে (বাঁ 48, top 224) লাল `#c4333a` পিল, বর্ডার 4px `#241610`, radius 999,
  Hugeicons `UserAdd` + "Follow" (হলুদ) + `ArrowRight` + "পরের Reel" (বা শেষ রিলে "পর্ব ০২")। Outro শুরুর ২.২ সেকেন্ড আগে থেকে লুকিয়ে যাবে।
- **Like পপ:** ৮–১০ সেকেন্ডের মধ্যে ডানে (right 160, top 330 উল্লম্ব; right 180, top 120 আনুভূমিক) কমলা `#e4572e` গোল ব্যাজ (150px/120px),
  ৭px `#241610` বর্ডার, ভেতরে Hugeicons `ThumbsUp` সাদা; spring scale-pop + সামান্য rotate।
- আইকন সবই **Hugeicons** (`@hugeicons/react` + `@hugeicons/core-free-icons`) — ThumbsUp, Comment, UserAdd/Follow, Subscribe/Bell/Play, ArrowRight — ইমোজি নয়।

**Outro (`src/Outro.tsx`) — প্রতিটি রিলের শেষ ৩.৪ সেকেন্ড:**
- `frame >= frames - Math.round(3.4 * 60)` হলে দেখাবে; পুরো স্ক্রিনে নেভি scrim `rgba(10,14,34,0.58)`।
- ক্রিম কার্ড `linear-gradient(180deg,#fff6df,#ffe7b8)`, বর্ডার 10px `#241610`, radius 64, shadow `0 18px 0 rgba(0,0,0,0.28)`, spring pop-in।
  উল্লম্ব (মোবাইলে বড় ও ভরাট): `left:40`, `top:440`, নিচের সেফ জোন (H-এর ১৫%) + 40 বাদ, বাঁ/ডান মارجিন 40/140; scale factor `u=1`;
  আনুভূমিক: `left:16%`, `top:100`, নিচে ১৫%+30 বাদ, `u=0.78`।
- ভেতরে (উপর থেকে নিচে): লোগো 200px (আনুভূমিক 132) + চ্যানেল নাম 96px নেভি `#1f3a63` + ট্যাগলাইন 44px লাল `#c4333a`;
  ডিভাইডার; বডি টেক্সট 60px "গল্পটা ভালো লাগলে Like আর Follow করতে ভুলো না!" (Like লাল, Follow সবুজ);
  **২×২ গ্রিডে ৪টা পিল** — Like (`#e4572e`/সাদা), Comment (`#f2c94c`/গাঢ়), Follow (`#1f7a5a`/সাদা), Subscribe (`#c4333a`/সাদা) —
  প্রত্যেটায় Hugeicons আইকন + বোল্ড লেবেল 68px পিল সাইজ, বর্ডার 6–7px `#241610`, radius 999, নিচে shadow; ০/৬/১২/১৮ ফ্রেম দেরিতে spring pop;
  শেষে নেভি পিল `#1f3a63`-এ এপিসোড লেবেল 46px: `<ব্র্যান্ড> • পর্ব ০১ | Reel ০X/১০` (শেষ রিলে: "চলবে… পর্ব ০২ খুব শীঘ্রই")।
- Outro-তে ক্যাপশন/CtaFollow যেন কার্ডের সাথে না লাগে (Outro শুরু হলে Follow পিল লুকানো)।

### ধাপ ৭ — রেন্ডার স্ক্রিপ্ট ও GitHub Actions
- `scripts/render.mjs`: `node scripts/render.mjs reel01` → `out/reel01.mp4`; `long` → `out/long.mp4`; `all` → সব রিল + long; `--list` → আইডি তালিকা; `--help`।
  রেন্ডার করতে `spawnSync(process.execPath, [path.join(root,'node_modules/@remotion/cli/remotion-cli.js'), 'render', 'src/index.ts', id, out])` —
  `npx` বা shell ব্যবহার করবে না (Windows-এ ফোল্ডার নামে স্পেস থাকলেও নিরাপদ)। rstatus != 0 হলে exit।
- `.github/workflows/render.yml` (name: `Render`): `workflow_dispatch`-এ শুধু একটা **target** ড্রপডাউন (type: choice, default: all;
  options: `[all, reel01, reel02, …, long]` — সব রিলের আইডি + long)। `runs-on: ubuntu-latest`, `strategy.fail-fast: false`,
  matrix `id`: target `all` হলে সব রিল+long-এর JSON অ্যারে, নাহলে `[target]` (এক্সপ্রেশন: `fromJSON((inputs.target || 'all') == 'all' && '["reel01",…,"long"]' || format('["{0}"]', inputs.target))`)।
  ধাপ: `actions/checkout@v4` → `actions/setup-node@v4` (node 20) → `npm install` → `npx remotion render src/index.ts ${{ matrix.id }} out/${{ matrix.id }}.mp4` →
  `actions/upload-artifact@v4` (name: `${{ matrix.id }}`, path: `out/${{ matrix.id }}.mp4`)।
- অডিওর নাম যাই হোক, `public/<id>/`-এ `<id>.mp3` বা `<id>.wav` — `ReelData` বা কনফিগ থেকে ঠিক ফাইলটা বাছবে (mp3 আগে, না থাকলে wav)।

### ধাপ ৮ — Publish Pack: Title, Description, Thumbnail, Contact Sheet
1. **`content/reels.json`** — SRT-র গল্প পড়ে প্রতিটি রিলের কনটেন্ট লেখো (ডেমো/placeholder নয়):
   - `brand`: `bn`, `en`, `tagline`, `series`, `part`, `hashtags[]`, `tags[]`
   - `reels.<id>`: `chapter` (ছোট অধ্যায় নাম), `titles` (৩টা অপশন — প্রথমটা recommended, YouTube Shorts/FB Reels স্টাইল, হুক/প্রশ্ন + ইমোজি + `#0X`), `cover` (থাম্বনেইলের ছোট বড় লেখা, ২–৫ শব্দ), `coverSub` (ছোট সাবলাইন), `hook` (প্রথম সংলাপ/হুক), `summary` (২–৩ বাক্যে গল্পের সার + টুইস্ট), `commentBait` (দর্শককে প্রশ্ন), `pinnedComment` (শেষে 👇), `extraTags[]`
   - `long`: `titles[]`, `cover`, `coverSub`, `intro`, `commentBait`, `pinnedComment`, `hashtags[]`, `extraTags[]`, `sourceReel` (থাম্বনেইলের দৃশ্যের রিল), `sourceSec` (সেকেন্ড)
2. **`scripts/make-meta.mjs`** (shared helper `scripts/lib.mjs`): target `all` বা আইডি(গুলো); SRT থেকে দৈর্ঘ্য/ফ্রেম হিসাব করে
   `out/publish/<id>/meta.json` + `meta.txt` লেখে — recommended title, ৩টা title option, description (hook → summary → 💬 commentBait → Like/Comment/Follow CTA → ব্র্যান্ড ও পর্ব/Reel লেবেল → hashtags),
   pinned comment, hashtags, thumbnail টেক্সট, duration/frames/cues। `long`-এর description-এ **chapters** যোগ করবে — প্রতিটি রিলের শুরুর সময়
   (`00:00`, `00:36`, `01:02` … ক্রমপুঞ্জিত frames/60 → `mm:ss` ফ্লোর) সহ `Reel ০১ — <chapter>`। শেষ রিলের description-এ "পর্ব ০২ আসছে খুব শীঘ্রই"।
3. **Thumbnail কম্পোজিশন** (`src/Thumb.tsx` + `src/Root.tsx`-এ রেজিস্টার):
   - `ThumbReel` (1080×1920, 1 frame): `<Freeze frame={frame}><Story id={id} cues={cues}/></Freeze>` (শুধু Story — ক্যাপশন/HUD ছাড়া পরিচ্ছন্ন দৃশ্য),
     নিচে গাঢ় গ্র্যাডিয়েন্ট, ওপরে বাঁদিকে ব্র্যান্ড ব্যাজ (লোগো ১০৬ + নাম ৫০ + ট্যাগলাইন ২৬), ওপরে ডানে নেভি-সোনালি এপিসোড পিল (`পর্ব ০১ • Reel ০১/১০`),
     নিচে বাঁকানো (-1.4°) ক্রিম টাইটেল কার্ড (বর্ডার 10px `#241610`, radius 58, shadow) — `cover` বড় বোল্ড (~104px, লম্বা হলে ছোট), তার নিচে হলুদ পিলে `coverSub` (~58px)।
   - `ThumbLong` (1280×720): `<Freeze>`-এ horizontal `Story` (reel-এর `sourceReel`/`sourceSec`), বাঁদিক থেকে গাঢ় গ্র্যাডিয়েন্ট, ওপরে বাঁদিকে ছোট ব্র্যান্ড ব্যাজ,
     নিচে বাঁদিকে ক্রিম কার্ডে `cover` (~74px) + নিচে হলুদ পিল `coverSub`।
   - `Root.tsx`-এ দুটোরই `calculateMetadata` props-এর `id`/`reelId` দিয়ে `loadReel` করে `data` দেবে। `ThumbReel` props: `{id, frame, cover, coverSub, episode}`; `ThumbLong` props: `{reelId, frame, cover, coverSub}`।
   - থাম্বনেইলের ফ্রেম: প্রথম কিউয়ের `min(2.0, end * 0.55)` সেকেন্ড * 60 (মুদ্রার লাইক-পপআপ/freeze সমস্যা নেই)।
4. **`scripts/make-assets.mjs`**: `@remotion/bundler`-এর `bundle({entryPoint: 'src/index.ts', publicDir: 'public'})` একবার, `@remotion/renderer`-এর `openBrowser('chrome')` একবার;
   `selectComposition` + `renderStill` দিয়ে:
   - `out/publish/<id>/thumb_<id>.png` (ThumbReel/ThumbLong props দিয়ে);
   - Contact sheet — `reel`: পুরো story অংশজুড়ে (`0.15s` থেকে `lastCueEnd − 0.15s`, দুটোই frame-এ গুণ করে) ১৬টা ফ্রেম `scale: 0.5`-এ PNG রেন্ডার;
     `long`: `long` কম্পোজিশনের মোট দৈর্ঘ্যজুড়ে (০.৪s থেকে শেষ − ১.২s) ১৬টা ফ্রেম; এরপর `ffmpeg` দিয়ে
     `scale=270:480,tile=4x4` (রিল) / `scale=320:180,tile=4x4` (long) → `out/publish/<id>/contact_<id>.jpg` (q≈2)। temp স্টিল ফোল্ডার (out/.sheet) পরে মুছে দাও।
   - শেষে `await browser.close({silent: true})`, তারপর প্রসেস exit 0 (হ্যাং করবে না)।
5. **`scripts/make-publish.mjs`**: এক কমান্ডে `make-meta` → `make-assets` (একই target পাস করে)।
6. **`.github/workflows/publish.yml`** (name: `Publish Pack`): `workflow_dispatch` + `target` ড্রপডাউন (যেমন Render-এ), একই matrix;
   ধাপ: checkout → setup-node 20 → `npm install` → `ffmpeg -version || (sudo apt-get update && sudo apt-get install -y ffmpeg)` →
   `node scripts/make-meta.mjs ${{ matrix.id }}` → `node scripts/make-assets.mjs ${{ matrix.id }}` →
   `actions/upload-artifact@v4` (name: `${{ matrix.id }}-pack`, path: `out/publish/${{ matrix.id }}`, `if-no-files-found: error`)।

### ধাপ ৯ — যাচাই (শেষ করার আগে বাধ্যতামূলক)
1. `npm run env` চালাও; তারপর `npm run doctor` — সব রিলে ✓ আসতে হবে (অডিও + SRT + env দৈর্ঘ্য)।
2. `npx tsc --noEmit` — কোনো এরর থাকবে না।
3. **প্রতিটি রিলের প্রতিটি দৃশ্যের স্টিল রেন্ডার করে চোখে দেখো** (Read টুল দিয়ে PNG খুলে):
   `node node_modules/@remotion/cli/remotion-cli.js still src/index.ts <id> out/stills/<id>_<cue>.png --frame=<frame>`
   (cue-এর মাঝামাঝি ফ্রেম; প্রথম ও শেষ রিলের outro-র একটা ফ্রেমও দেখো)। ক্যারেক্টার/প্লেসমেন্ট/ক্যাপশন/হাইলাইট/ব্যানার/Outro ঠিক না থাকলে ঠিক করে আবার দেখো।
4. `node scripts/make-meta.mjs reel01` আর `node scripts/make-assets.mjs reel01` চালিয়ে `out/publish/reel01/`-এর thumbnail ও contact sheet দেখে নিশ্চিত হও।
   (সময় কমাতে আগে একটা রিলে টেস্ট করো।)
5. একটা ছোট ক্লিপ টেস্ট রেন্ডার করো (`node node_modules/@remotion/cli/remotion-cli.js render src/index.ts reel01 out/test.mp4 --frames=0-59 --scale=0.5` বা প্রথম রিলের ১ সেকেন্ড) — সফল হলে না হয় মুছে দাও।
6. `node --check scripts/*.mjs` চালাও।
7. সব ঠিক থাকলে সংক্ষেপে বাংলায় বলো: কী বানালে, কোন ফাইল কোথায়, কী টেস্ট করলে, আর আমি কীভাবে রেন্ডার করব
   (`npm run render -- reel01`, `npm run render -- long`, GitHub Actions → Render/Publish Pack)।

### কাজের নিয়ম
- পুরো প্রজেক্ট এই ফোল্ডারেই স্ক্র্যাচ থেকে বানাবে; কোনো এক্সটার্নাল রিপো/টেমপ্লেট ক্লোন করবে না, কোনো পেইড/বাহ্যিক অ্যাসেট লাগবে না।
- রেন্ডার deterministic রাখবে: `Math.random()`, `Date.now()`, টাইমার নয় — সব অ্যানিমেশন `useCurrentFrame()`/`fps`/`t`-নির্ভর `spring`/`interpolate`/`Math.sin`।
- SRT-র টেক্সট/টাইমিং নিজে থেকে বদলাবে না (ভুল/ওভারল্যাপ থাকলে আমাকে জানাও)।
- প্রতিটি রিলের শট-টেবিলে সব কিউ কভার করবে — কোনো কিউ ফাঁকা/ডিফল্ট থাকবে না।
- 1080×1920 আর 1920×1080 দুটোতেই লেআউট ঠিক রাখবে (`vertical = height > width` অনুযায়ী sizing)।
- প্রতিটি ধাপ শেষে ২–৩ লাইনে বাংলায় জানাবে কী করলে ও কী বাকি; শেষে উপরের চেকলিস্টের ফলাফল দেবে।

### কাজের ক্রম (চেকলিস্ট)
- [ ] ফোল্ডার স্ক্যান → `public/<id>/` সাজানো, `IDS`
- [ ] প্রজেক্ট সেটআপ (package.json, tsconfig, .gitignore, index.ts, Root.tsx, data.ts, Reel.tsx)
- [ ] `scripts/make-env.mjs` + `npm run env` → `src/env.json`; `scripts/doctor.mjs`
- [ ] `src/toon/spec.ts` (কাস্ট), `ToonCharacter.tsx`, `Backdrop.tsx`
- [ ] `src/scenes/Story.tsx` শট-টেবিল (সব রিল, সব কিউ)
- [ ] `Captions.tsx`, `Brand.tsx`, `icons.tsx`, `Cta.tsx`, `Outro.tsx`
- [ ] স্টিল রেন্ডার + চোখে যাচাই + `tsc --noEmit` ক্লিন
- [ ] `content/reels.json` + `scripts/lib.mjs`, `make-meta.mjs`, `make-assets.mjs`, `make-publish.mjs`, `Thumb.tsx`
- [ ] `scripts/render.mjs` + `render.yml` + `publish.yml`
- [ ] publish pack টেস্ট + ছোট রেন্ডার টেস্ট + ফাইনাল রিপোর্ট

শুরু করো।
````

---

## 💡 ছোট টিপস

- **পেস্ট করার আগে** নিজের `<id>.mp3` (বা `.wav`) আর `<id>.srt` ফাইলগুলো একটা খালি ফোল্ডারে রাখো — ব্যস, আর কিছু লাগবে না।
- OpenCode-তে Remotion-এর skill/plugin থাকলে অবশ্যই চালু রাখো — প্রম্পটের শুরুতে মডেলকে বলা আছে সেগুলো ব্যবহার করতে।
- অডিও `wav` হলে 16-bit PCM রাখো; `mp3` হলে ffmpeg ইনস্টল থাকলে সবচেয়ে সহজ (না থাকলে মডেল mp3-কে WAV-এ কনভার্ট করতে বলবে)।
- প্রথমে **একটা রিল** দিয়ে টেস্ট করো; স্টাইল/ক্যারেক্টার পছন্দ হলে বাকি রিলগুলো সম্পর্কে বলো। মডেল নিজেই স্টিল রেন্ডার করে দেখে নেয়, তুমি শুধু PNG খুলে ফিডব্যাক দাও।
- কিছু পছন্দ না হলে সহজ ভাষায় বলো: "reel01-এর ৩ নম্বর লাইনে শিরিনকে রান্নাঘরে রাগী করে দাও", "ক্যাপশন আরেকটু বড় করো", "এই দৃশ্যটা রাতের বাজার হোক"।
- রেন্ডার শেষে `out/<id>.mp4` পাবে; GitHub-এ push করলে **Actions → Render** আর **Actions → Publish Pack** থেকে ড্রপডাউনে target বেছে রেন্ডার/মেটাডেটা-থাম্বনেইল বের করা যাবে।
