# Style Guide - "Story with Nur" look, applied to এই শহরে আমাদের সংসার

Reference: `C:/Users/yasir/Downloads/Video/চাচা হজ্জ করে আসছে.mp4` (14s, 1920×1080) + the 4:37 reel.
Target output: 9:16 (1080×1920) reels @ 60fps + 16:9 `long`, original story from `script.md`.

## 1. Line & Fill
- Ink outline: `#241610`, 8–12px (world units, 1080 wide), rounded caps/joins.
- Every character, prop and background object is outlined. No outline-less flat shapes.
- Fill = flat color + one lighter highlight blob (face/shoulder) and one darker side shade. No realistic gradients except sky/glow.
- Warm palette: cream/sand walls `#fbeccd #f7d99a #ecd9b3`, terracotta walls/wood `#a55b3a #8b5a36 #c9924f`, accents red `#c4333a`, yellow `#e8b23a`, green `#2b8a68`, navy `#1f3a63`, blue `#3f74b8`.
- Night: indigo walls `#232b55→#3a4478`, warm lamp glow `#ffcb7a`.
- Rain: slate blue sky `#4f6382→#aab8cb`, warm lamp `#ffd98a`, wet ground `#5d718c→#3d4c63`.

## 2. Character proportions (see `analysis/character_bible.json`)
- Big round head (~276 world px wide), big white eyes with brown iris + 2 highlights, thick brows, small rounded nose, outlined ears.
- Torso is short; arms are outlined capsules (ink stroke 92 → cloth stroke 72), rounded mitten hands with thumb.
- Female: bun/long hair, bindi, bangles, saree or kurta with dupatta.
- Elder: white topi + white beard + round glasses + red checked gamcha + prayer beads (kashem); white saree + glasses (amena).
- Cardboard characters (sajib: blue check shirt; rayhan: orange tee + chain; rifat: red tee + cape flag; kamal: white shirt + navy tie; bacchu: green shirt + stubble).

## 3. Backgrounds (all SVG, drawn in `src/toon/Backdrop.tsx`)
- `bazar`: sunny village market - cream sky, sun halo, clouds, birds, wires, red/white striped awning, navy sign "ভাই ভাই স্টোর", shelves of jars, hanging snack packets, wooden counter with scallop trim, veg crates, tree, mud-sand ground.
- `living`: mint wall + wainscot, window with curtains + sun, 3 photo frames, wall clock, ceiling fan, maroon sofa, rug, plant.
- `kitchen`: cream wall + tiles, shelf jars (ডাল/মশলা/চিনি/চা), plates, window, utensil rail, wooden counter, veggies, gas pot with animated steam.
- `office`: cool blue-grey wall, window with buildings, whiteboard chart + sticky notes, clock, filing cabinet, desk with monitor, red file, pen, chair, plant.
- `canteen`: warm wall, green menu board "চা-নাস্তা / চা ৳১০ / সিঙ্গারা ৳১৫", jars, kettle, hanging bulbs, counter with kettle & steam, table.
- `rain`: dark clouds, distant buildings, tin-roof tea stall, lamp post with glow, 130 animated rain streaks, puddles with ripples.
- `owner`: aged cream wall, window with neem tree, calendar "জানুয়ারি", clock, wooden trunk, desk with radio, envelope with red seal, letter.
- `night`: indigo wall, window with moon + stars, purple curtains, photo frame, table lamp with warm glow, low bed, rug.
- Everything has `stroke #241610`, subtle idle animation (fan, curtain, steam, rain, bulbs, puddles).

## 4. Camera & Activity
- Shot changes follow the SRT cue start times (`R` table in `src/scenes/Story.tsx`).
- Each shot: spring entrance + slow push-in (zoom +7% over 4s) + slight pan toward the current speaker.
- Place change: characters walk/slide in from off-screen with a dab of bounce, camera gives a micro-shake on surprise/laugh.
- Solo shots use a bigger scale (0.68–0.70), two-shots 0.62–0.64; 3-person shots scale down at edges.
- Lip-sync from real audio RMS (mouth shapes X/B/C/D), 6 talking gestures cycling per cue (open palm, both hands, point, hand on chest, arms wide, fist), blink, breathing bob, head tilt, tears/sweat/blush.
- Expression FX banners (e.g. "দাম বেড়েছে!", "৳৮০", "Missed call: আব্বু") are cream pills with ink outline + gold inner line at top-center, popping in with spring.
- SFX (`public/sfx/pop|whoosh|win.wav`) at each cue boundary; confetti on `win`, cape on `cape`, egg tray prop on `tray`.

## 5. Subtitles & Safe zones
- Font: **Noto Sans Bengali** 800 (fallback Hind Siliguri / Nirmala UI).
- Style: single dark rounded pill (`rgba(20,18,18,0.86)`), white text, **one key word in yellow `#ffc42e`** - matches reference.
- Position (9:16): bottom ≥ 310px (bottom 15% = 288px must stay empty), right margin 140px (right 12% = 130px empty), left 60px.
- Position (16:9): bottom 170px (bottom 15% = 162px empty), left/right 60px.
- CTA: red "Follow ➜ পরের Reel" pill top-left (y=120), 👍 pop at 8–10s at right 160px (outside right-12% zone), end label top-left below it. Nothing placed in the bottom 15% or right 12%.

## 6. Do / Don't
- DO keep every object outlined and warm; keep characters large (they fill ~55% of frame height in solo shots).
- DO reuse `TOON` specs + `Backdrop` for every scene; never draw a character ad-hoc per scene.
- DON'T add realistic textures, photo backgrounds, thin gray lines, or un-outlined text boxes.
- DON'T put logo/intro in first 2s - start on hook dialogue + expression.
- DON'T clone the reference channel's characters/story 1:1 - same visual language, original cast from `script.md`.
