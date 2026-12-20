# V8.1 True 4K UHD 60 fps Render & Capture Pipeline

This manual documents the exact end-to-end production workflow behind the **Kova Wallet 4K UHD `60 fps` Showcase** — built from start to finish with **Google Antigravity** and ready to run identically on **Claude Code**, **Codex**, or **OpenCode**.

---

## Stage 1 — Zero-Cursor Live Desktop Capture (Windows)

Instead of recording screens with a visible mouse pointer and fighting temporal subtraction artifacts, capture live native apps with FFmpeg `gdigrab -draw_mouse 0` while driving UI hovers programmatically via Win32 `user32.dll` (`SetCursorPos`):

1. Bring the target application window into focus and read its exact `RECT` (`GetWindowRect`).
2. Start `ffmpeg -f gdigrab -draw_mouse 0 -framerate 60 -offset_x X -offset_y Y -video_size WxH -i desktop`.
3. Sweep the real OS cursor across charts, scrollbars, and sparklines via PowerShell + `SetCursorPos`. The app responds live (interactive balance curves, candlestick crosshairs, tooltips), while Windows renders **zero cursor pixels** into the captured video.
4. Upscale native desktop clips 2× to crisp 4K (`flags=lanczos` + light `unsharp=3:3:0.35:3:3:0.0`, `libx264 -crf 12 -pix_fmt yuv420p`).
5. Use [`scripts/capture-live-nocursor.ps1`](../scripts/capture-live-nocursor.ps1) directly for repeatable captures.

### Website Clips Cleanup
- Strip source audio (`-an`) and crop browser chrome (`crop=1920:992:0:88`).
- Inspect frame-by-frame with a `4 fps` contact sheet (`tile=4x3`) and verify any stationary pointer pixel via zoomed grid crops.
- Remove any parked pointer over dark margins using targeted `delogo`, then upscale 2× (`3840×1984`, `60 fps`, `CRF 12`).

---

## Stage 2 — True 4K UHD HyperFrames Composition

To render razor-sharp vector text, SVG strokes, frosted-glass borders, and 4K video clips natively at `3840×2160` (`16:9`) or `2160×3840` (`9:16`) without rewriting coordinate math:

```html
<div id="root" data-duration="28.6" data-fps="60" data-width="3840" data-height="2160">
  <audio src="assets/audio/master_v8_mix.wav" data-start="0" data-duration="28.6" data-track-index="20"></audio>
  <div id="stage-4k"><!-- 1920x1080 layout scaled cleanly with transform: scale(2); transform-origin: 0 0; --></div>
</div>
```

### Mandatory Visual & GSAP Determinism Rules
1. **Clean Neutral Studio Grey Stage** — Matte radial softbox (`#24272d → #17191d → #0e0f12`) with slow ambient breathing. No 3D floor grids, no bokeh circles, no cluttered overlays.
2. **Bare Floating Vector Brand Mark** — Raw SVG polygons with `pathLength="100"` for smooth `stroke-dashoffset` draw-on, zero box behind the logo, zero DOM-cloning motion-blur wrappers.
3. **Zero Dashes in Copy** — Avoid `-` and `—` in headlines and subtitles for crisp editorial legibility.
4. **Local GSAP 3.12.7** — Bundle `assets/gsap.min.js` locally so multi-worker headless Chromium never waits on external CDNs.
5. **Deterministic Cold-Seek** — Put hidden baselines in immediate `gsap.set(...)`, pass `immediateRender: false` on delayed `tl.fromTo(...)`, and repeat `opacity: 1` explicitly in reveal destination vars.
6. **Slow SVG Draw-On Outro + Single Clean Click** — Draw logo outline → fill → draw frosted-glass omnibar border → reveal URL left-to-right → glide sleek black pointer (`#0b0c0f` with white `#ffffff` stroke) onto the URL → click **once** at `26.85s` → glide cursor off-screen (`27.62s → 28.54s`) → **cut cleanly at `28.60s`**.

---

## Stage 3 — Studio Audio Mastering (Silky URL Fade + Isolated Click)

Run [`scripts/mix-audio.ps1`](../scripts/mix-audio.ps1) to build the `28.60s` `48 kHz` stereo PCM WAV master:

1. **Normalize the instrumental music bed first** (`loudnorm=I=-15:TP=-2.0:LRA=8`) so the later fade-out is never pumped back up by loudness normalization.
2. **Smooth URL fade-out (`23.10s → 26.20s`, `curve=hsin`)** — As the outro logo and URL bar draw on, the music drops smoothly from `-13 dB` down to **`-91.0 dB` dead silence** `0.65s` before the click.
3. **Isolated real mouse click (`26.85s`)** — Real Foley `click.mp3` (`volume=0.95`, peak `-4.7 dB`) snaps crystal-clear in pure silence, paired with a delicate `chime.mp3` (`volume=0.20`) that fades out cleanly by `28.50s`.
4. **Razor cut at `28.60s`** — Audio hits `-91.0 dB` silence right as the mouse finishes tucking away (`28.54s`).

---

## Stage 4 — 4K Render, Supersampled Discord Export & Final Audit

Run [`scripts/render-and-encode.ps1`](../scripts/render-and-encode.ps1):

1. `npx hyperframes lint` — must report **0 errors**.
2. `npx hyperframes render --fps 60 --quality high` — produces true 4K UHD `60 fps` masters (`3840×2160` and `2160×3840`).
3. Supersample `16:9` 4K down to `1920×1080 @ 60 fps` via Lanczos at `2400k` target bitrate (`< 9.0 MB`, zero Nitro required on Discord).
4. Audit every final MP4 with:
   - `ffprobe` (confirm exact resolution, `60/1` fps, `28.60s`, AAC `48 kHz` stereo).
   - Contact sheets (`fps=1` full timeline + zoomed checks on key transitions) to guarantee **zero stray cursors, zero overlap, zero cold-seek glitches**.
   - `ffmpeg -af volumedetect` across `21.5s`, `24.0s`, `26.3s`, `26.82s`, and `28.48s` to prove the exact fade → `-91 dB` silence → crisp click → clean end.
