<div align="center">

# Motion Design Studio Pack (V8.1 · True 4K UHD 60 fps)

![Motion Design Studio Pack V8.1](assets/banner-motion.svg)

**Complete 4K UHD `60 fps` studio motion design stack for Antigravity, Claude Code, Codex &amp; OpenCode**

[![Motion Skills](https://img.shields.io/badge/Motion_Skills-25-60A5FA?style=for-the-badge)](skills/)
[![MCP](https://img.shields.io/badge/MCP-EasingWizard-8B5CF6?style=for-the-badge)](mcp/easingwizard.mcp.json)
[![Engine](https://img.shields.io/badge/Engine-HyperFrames_4K_%2B_GSAP_3.12-14B8A6?style=for-the-badge)](settings/motion-settings.json)
[![Showcase](https://img.shields.io/badge/Showcase-4K_UHD_60fps-F97316?style=for-the-badge)](#live-showcase--made-with-antigravity)

</div>

---

## Live Showcase — Made With Antigravity

> [!TIP]
> **Built 100% end-to-end with Google Antigravity.**  
> **Now imagine running this exact Motion Design Studio Pack on Claude Code or Codex.**

<div align="center">
  <a href="https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity/releases/download/v8.1-motion-showcase/Kova_Motion_16x9_Showcase.mp4">
    <img src="showcase/showcase-preview.gif" alt="Kova Wallet 4K 60fps Studio Motion Design Showcase — Made with Antigravity" width="100%">
  </a>
  <br><br>
  <strong>Watch / Download Full 60 fps Video With Audio (Silky URL Fade-Out + Isolated Mouse Click):</strong>
  <br><br>
  <a href="https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity/releases/download/v8.1-motion-showcase/Kova_Motion_16x9_Showcase.mp4">
    <img src="https://img.shields.io/badge/▶_Watch_16:9_Full_60fps_(8.0_MB)-2563EB?style=for-the-badge" alt="Watch 16:9 60fps">
  </a>
  &nbsp;
  <a href="https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity/releases/download/v8.1-motion-showcase/Kova_Motion_9x16_Showcase.mp4">
    <img src="https://img.shields.io/badge/▶_Watch_9:16_Reels_60fps_(7.8_MB)-7C3AED?style=for-the-badge" alt="Watch 9:16 Reels 60fps">
  </a>
  &nbsp;
  <a href="showcase/Kova_Motion_16x9_Showcase.mp4">
    <img src="https://img.shields.io/badge/Direct_Repo_MP4-0F172A?style=for-the-badge" alt="Direct Repo MP4">
  </a>
</div>

<br>

<div align="center">
  <img src="showcase/showcase-poster.jpg" alt="4-panel 4K frame breakdown of the Kova Wallet Motion Design Showcase" width="100%">
</div>

### What This Showcase Proves (Zero Manual Video Editing)
- **True native 4K UHD `60 fps` renders** (`3840×2160` 16:9 master + `2160×3840` 9:16 Reels master + `1920×1080` `< 8.1 MB` supersampled Discord no-Nitro export).
- **100% cursor-free live desktop captures** recorded directly from a live Windows application (`ffmpeg -f gdigrab -draw_mouse 0`) while Win32 `SetCursorPos` sweeps animate real balance curves, candlestick crosshairs, and sparklines live.
- **Matte neutral studio grey lighting**, bare floating white vector `K` logo (3D polygon assembly, `360°` spin, shutter-door split, slow SVG `pathLength` draw-on), zero dashes in copy.
- **Precision studio audio choreography**: instrumental tech-house groove (`Mixkit #634`) + 6 real Foley SFX (`media-use`), smooth `hsin` fade-out (`23.10s → 26.20s` down to `-91 dB` dead silence), crystal-clear isolated mouse click on `kovawallet.pages.dev` at `26.85s`, and razor cut at `28.60s` right as the sleek black cursor tucks away.

---

## Install With Your AI (Paste-Ready Prompt)

Give this link to **Claude Code**, **Codex**, **OpenCode**, or **Antigravity**:

```text
Install the Motion Design Studio Pack (V8.1 4K) from https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity/tree/main/motion-design

1. Copy all 25 skill folders from motion-design/skills/* into my tool's skills folder:
   - Antigravity: ~/.gemini/config/skills/
   - Claude Code: ~/.claude/skills/
   - OpenCode:    ~/.config/opencode/skills/
   - Codex:       ~/.codex/skills/
2. Merge motion-design/mcp/easingwizard.mcp.json into my MCP config so the `easingwizard` MCP server (`@easingwizard/mcp-server@^1.0.7`) is enabled.
3. Verify `node`, `npx`, `ffmpeg`, and `ffprobe` are available (`npx --yes hyperframes --version`).
4. Read motion-design/settings/motion-settings.json and motion-design/settings/render-pipeline.md so you apply the exact V8.1 true 4K 60fps stage, zero-cursor live capture, SVG draw-on outro, and silky audio fade + isolated click mastering pipeline.
5. Confirm everything is installed and ready.
```

---

## Folder Layout (`motion-design/`)

```text
motion-design/
├── README.md                             # Showcase, full stack inventory & AI install prompt
├── assets/
│   └── banner-motion.svg                 # Studio Pack V8.1 banner
├── showcase/
│   ├── Kova_Motion_16x9_Showcase.mp4     # Full 1080p 60fps supersampled-from-4K showcase (8.01 MB)
│   ├── showcase-preview.gif              # Auto-playing multi-beat GitHub preview
│   └── showcase-poster.jpg               # 4-panel 4K frame breakdown poster
├── mcp/
│   └── easingwizard.mcp.json             # Ready-to-merge EasingWizard MCP server config
├── settings/
│   ├── motion-settings.json              # Exact V8.1 4K canvas, lighting, GSAP & audio tokens
│   └── render-pipeline.md                # Step-by-step zero-cursor capture, 4K render & audio audit guide
├── scripts/
│   ├── capture-live-nocursor.ps1         # Windows gdigrab (-draw_mouse 0) 60fps + 2x Lanczos 4K capture
│   ├── mix-audio.ps1                     # 48kHz stereo BGM loudnorm + hsin URL fade + isolated Foley click
│   └── render-and-encode.ps1             # HyperFrames 4K 60fps render + <10 MB supersampled Discord encoder
├── templates/
│   ├── studio-16x9.html                  # True 4K (3840x2160 @ 60fps) starter with SVG draw-on + black cursor
│   └── studio-9x16.html                  # True 4K Reels (2160x3840 @ 60fps) starter with safe zones
└── skills/                               # 25 complete motion-design skills (561 files)
```

---

## Complete Tool, Plugin, MCP &amp; Skill Inventory (Everything Used in V8.1)

### 1. Core Execution Engines, CLIs &amp; MCP Servers

| Tool / Plugin / MCP | Version / Package | Exact Role in the V8.1 Showcase |
|---|---|---|
| **Google Antigravity** | Agentic IDE + Multi-Step Verification | Orchestrated live capture, cursor cleanup, GSAP choreography, audio mastering, 4K renders, and frame-by-frame visual audits |
| **HyperFrames CLI** | `hyperframes@0.10.55` (`npx`) | Deterministic `lint`, multi-worker headless Chromium frame capture, and native 4K UHD `60 fps` `--quality high` rendering |
| **GSAP** | `3.12.7` (bundled locally `assets/gsap.min.js`) | 3D camera glides, macro zooms, `clip-path` reveals, 3D polygon logo assembly &amp; shutter split, SVG `pathLength` draw-on, sleek black cursor click |
| **`easingwizard` MCP** | `@easingwizard/mcp-server@^1.0.7` | Physics-based `SPRING` &amp; `OVERSHOOT` motion curves translated into GSAP `back.out`, `expo.out`, `power2.inOut`, `power4.in` |
| **FFmpeg &amp; FFprobe** | Local CLI (`libx264`, `aac`, `gdigrab`, `delogo`, `loudnorm`, `alimiter`, `volumedetect`) | Live cursor-free capture (`-draw_mouse 0`), `delogo` cleanup, 2× Lanczos 4K upscaling + micro `unsharp`, silky `hsin` audio fade-out, `< 10 MB` Discord supersampling, contact-sheet auditing |
| **Win32 PowerShell UI Automation** | `user32.dll` (`GetWindowRect`, `SetForegroundWindow`, `SetCursorPos`) | Programmatic hover sweeps across live charts &amp; order books while `-draw_mouse 0` keeps every pixel 100% cursor-free |
| **Studio Foley SFX &amp; Music Bed** | `skills/media-use/audio/assets/sfx/` + Mixkit `#634` | 6 real Foley files (`whoosh-short`, `pop`, `impact-bass-1`, `whoosh-cinematic`, `click`, `chime`) layered cleanly over an instrumental tech-house groove |
| **GitHub CLI (`gh`)** | `gh` | Release asset publishing and automated repo deployment |

### 2. All 25 Bundled Motion Design Skills (`motion-design/skills/`)

| Group | Skills Included | What They Cover |
|---|---|---|
| **HyperFrames Composition Suite (8)** | `hyperframes` · `hyperframes-core` · `hyperframes-creative` · `hyperframes-animation` · `hyperframes-audio` · `hyperframes-cli` · `hyperframes-keyframes` · `hyperframes-studio` | Deterministic HTML/GSAP timelines, studio lighting &amp; contrast (`house-style.md`, `video-composition.md`), 3D camera adapters, audio tracks, CLI lint/render workflows |
| **Audio &amp; Foley Asset Pack (1)** | `media-use` | Real studio Foley SFX library (`click.mp3`, `chime.mp3`, `whoosh-short.mp3`, `whoosh-cinematic.mp3`, `pop.mp3`, `impact-bass-1.mp3`) and loudness rules |
| **Motion Craft &amp; Physics (9)** | `motion` · `motion-doctrine` · `motion-advanced` · `motion-foundations` · `motion-graphics` · `motion-patterns` · `motion-system` · `animation-principles` · `design-motion-principles` | Velocity choreography, anticipation, squash-and-stretch, easing hierarchy, visual polish audits |
| **Transitions, Easing &amp; Cursor Polish (4)** | `cut-the-curve` · `seam-craft` · `easing-advice` · `oversized-cursor` | Velocity-matched whip cuts, zero-flash opaque seams, precision spring/bezier tuning, off-screen pointer glide &amp; tip-accurate click physics |
| **Product Launch &amp; Delivery (3)** | `product-launch-video` · `short-video-distribution` · `video-editing` | Narrative beat pacing, Reels/TikTok/Shorts safe zones, Discord `< 10 MB` supersampled export rules |
