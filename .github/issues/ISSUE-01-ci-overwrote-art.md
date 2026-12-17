# ISSUE-01 — CI পুরোনো রেপো থেকে `src/art` ওভাররাইট করে নতুন আর্ট মুছে দিত

**Severity:** Critical · **Status:** Fixed

## সমস্যা
`.github/workflows/render.yml`-এ রেন্ডারের আগে এই স্টেপ ছিল:

```yaml
- run: |
    git clone --depth 1 https://github.com/yasirabedrabbu/bidesh-ferot-remotion.git /tmp/old
    mkdir -p src/engine
    cp -r /tmp/old/src/art src/
    cp /tmp/old/src/engine/util.ts src/engine/
    cp /tmp/old/src/types.ts /tmp/old/src/theme.ts src/
```

ফলে GitHub Actions-এ রেন্ডার করলে পুরোনো `bidesh-ferot-remotion` রেপোর সেমি-রিয়েলিস্টিক આર્ટ আমাদের নতুন কার্টুন আর্টের জায়গায় চলে আসত — চুল, আউটলাইন, ব্যাকগ্রাউন্ড সব হারিয়ে যেত।

## কারণ
প্রজেক্টটা পুরোনো রেপো থেকে ফর্ক করা, তখন আর্ট ধার করা হত। এখন আর্ট লোকাল `src/toon/` ও `src/art/`-এ আছে।

## সমাধান
ওই ক্লোন/কপি স্টেপ পুরোপুরি বাদ দেওয়া হয়েছে; CI এখন সরাসরি লোকাল `src/` দিয়ে রেন্ডার করে।

```yaml
- run: npm install
- run: npx remotion render src/index.ts ${{ matrix.id }} out/${{ matrix.id }}.mp4
```
