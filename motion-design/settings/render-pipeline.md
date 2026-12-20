# Studio Motion Design V4 — Exact Pipeline & Settings

This document records the exact step-by-step workflow, visual lighting settings, GSAP timeline guardrails, audio mastering chain, and 60 fps export settings used to produce the V4 16:9 (Discord) and 9:16 (Instagram Reels) studio reels.

---

## 1. Source Footage Prep (FFmpeg)

Strip all original capture audio (`-an`) and crop browser tabs / OS taskbars before importing clips into HyperFrames:

```powershell
# Example: crop browser chrome (top 88px) and strip audio at 60 fps
ffmpeg -y -ss 5.2 -to 7.0 -i capture.mp4 -an -vf "crop=1920:992:0:88,fps=60" -c:v libx264 -crf 16 -pix_fmt yuv420p assets/clips/site_hero.mp4

# Example: crop desktop app window only and strip audio at 60 fps
ffmpeg -y -ss 31.8 -to 35.2 -i capture.mp4 -an -vf "crop=1364:858:342:130,fps=60" -c:v libx264 -crf 16 -pix_fmt yuv420p assets/clips/app_portfolio.mp4
```

---

## 2. Studio Lighting & Dark-UI Clarity Rules

Dark-mode apps look muddy when dropped onto a pitch-black canvas. Fix it at the stage + frame level:

1. **Luminous Graphite Stage**: Radial overhead softbox `#22293a` → `#151a24` → `#0d1017`, subtle 96px architectural grid (`rgba(255,255,255,0.045)`), and a slow drifting overhead light beam.
2. **Screen Studio Grading**: Apply `filter: brightness(1.24) contrast(1.08) saturate(1.14)` on dark-mode `<video>` and `<img>` captures so charts, balances, and candlesticks stay crisp even at 50% phone brightness.
3. **Machined Glass Bezel + Glare Sweep**: `1.5px` subtle white frame with brighter `rgba(255,255,255,0.46)` top specular edge, soft cool backdrop aura behind the window, and a diagonal `.glare-sweep` sliding across on entry.
4. **Bare Floating Logo**: Render your brand mark as raw vector SVG `<polygon>` / `<path>` strokes directly on the stage — no square box or circle card behind it.
5. **Frosted-Glass Omnibar Outro**: Use a translucent Apple/Arc-style pill (`rgba(255,255,255,0.16)` → `0.07`, bright top specular edge, lock icon, URL, launch arrow) with a macOS pointer gliding in from off-screen bottom-right and physically depressing the bar in sync with `click.mp3` + `chime.mp3`.

---

## 3. GSAP + HyperFrames Determinism Checklist

Before running a 60 fps multi-worker render, always verify:

- **Local GSAP**: Bundle `assets/gsap.min.js` (`3.12.7`) inside the project so headless workers never hit CDN 404s.
- **No Frame-0 Flashes**: Set initial hidden states via immediate `gsap.set(...)` *before* creating `gsap.timeline({ paused: true })`.
- **No Stacked Semi-Opaque Layers**: Add `immediateRender: false` to every delayed `tl.fromTo(...)` (otherwise GSAP applies every `from` opacity at `t=0`, dimming early scenes).
- **Cold-Seek Multi-Worker Visibility**: Whenever a `fromTo` reveals a hidden element, put `opacity: 1` explicitly in the destination vars too.
- **Lint & Visual Snapshot Audit First**:
  ```powershell
  npx --yes hyperframes lint --json
  npx --yes hyperframes snapshot --at 0.9,2.15,2.65,3.15,4.2,5.8,11.6,14.5,17.65,18.8 --out ./snapshots
  ```
  Inspect `contact-sheet-1.jpg` & `contact-sheet-2.jpg` (especially cursor-tip landing coordinates!) before launching the full 60 fps render.

---

## 4. Audio Mastering (`-14 LUFS`, 48 kHz Stereo)

- Use a **100% instrumental** modern electronic / tech-house groove (e.g., royalty-free Mixkit tracks — zero goofy vocal loops, zero synthetic AI beeps).
- Layer **only 4–5 surgical real Foley SFX** from `skills/media-use/audio/assets/sfx/`:
  - `whoosh-short.mp3` (subtle intro entry)
  - `impact-bass-1.mp3` (locked to the main musical drop)
  - `whoosh-cinematic.mp3` (3D zoom-through transition)
  - `click.mp3` + `chime.mp3` (locked to the exact millisecond the cursor clicks the URL bar)
- Normalize with FFmpeg `loudnorm=I=-14:TP=-1.5:LRA=9` to 48 kHz 16-bit PCM WAV (`scripts/mix-audio.ps1`).

---

## 5. Final 60 fps Render & Platform Delivery

Run `scripts/render-and-encode.ps1`:

1. `npx --yes hyperframes render --quality looks --fps 60`
2. Re-encode with `libx264 -preset slow -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart`
3. Auto-tighten to `-crf 21` if output exceeds `9.75 MB` so **Discord uploads work without Nitro (`< 10 MB`)** while staying crisp at 60 fps for **Instagram Reels / TikTok / Shorts**.
