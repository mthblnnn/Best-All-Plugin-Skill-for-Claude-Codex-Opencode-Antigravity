<div align="center">

# Motion Design Studio Pack (V4)

![Motion Design Studio Pack](assets/banner-motion.svg)

**Complete 60 fps studio motion design setup for Claude Code, Codex, OpenCode & Antigravity**

[![Skills](https://img.shields.io/badge/Motion_Skills-15-60A5FA?style=for-the-badge)](skills/)
[![MCP](https://img.shields.io/badge/MCP-EasingWizard-8B5CF6?style=for-the-badge)](mcp/easingwizard.mcp.json)
[![Engine](https://img.shields.io/badge/Engine-HyperFrames_%2B_GSAP_3.12-14B8A6?style=for-the-badge)](settings/motion-settings.json)
[![Output](https://img.shields.io/badge/Output-60fps_16:9_%26_9:16-F97316?style=for-the-badge)](settings/render-pipeline.md)

</div>

> Everything used to generate studio-grade 60 fps product promo videos (`16:9` Discord `< 10 MB` + `9:16` Instagram Reels / TikTok / Shorts) from real screen recordings, brand SVGs, instrumental music, and real Foley SFX — bundled cleanly with zero API keys or personal files.

---

## Install With Your AI (Paste-Ready Prompt)

Give this folder link directly to **Claude Code**, **Codex**, **OpenCode**, or **Antigravity**:

```text
Install the Motion Design Studio Pack from https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity/tree/main/motion-design

1. Copy all 15 skill folders from motion-design/skills/* into my tool's skills folder:
   - Antigravity: ~/.gemini/config/skills/
   - Claude Code: ~/.claude/skills/
   - OpenCode:    ~/.config/opencode/skills/
   - Codex:       ~/.codex/skills/
2. Merge motion-design/mcp/easingwizard.mcp.json into my MCP config so the `easingwizard` MCP server (`@easingwizard/mcp-server@^1.0.7`) is enabled.
3. Verify `node`, `npx`, and `ffmpeg` are installed (`npx --yes hyperframes --version`).
4. Read motion-design/settings/motion-settings.json and motion-design/settings/render-pipeline.md, then confirm everything is ready.
```

---

## What Is Inside `motion-design/`

```text
motion-design/
├── README.md                         # Full setup guide & AI install prompt
├── assets/
│   └── banner-motion.svg             # Studio pack banner
├── mcp/
│   └── easingwizard.mcp.json         # Ready-to-merge EasingWizard MCP server config
├── settings/
│   ├── motion-settings.json          # Exact V4 canvas, lighting, grading, GSAP & audio tokens
│   └── render-pipeline.md            # Step-by-step FFmpeg + HyperFrames + GSAP determinism checklist
├── scripts/
│   ├── mix-audio.ps1                 # 48kHz stereo -14 LUFS instrumental + real Foley SFX mixer
│   └── render-and-encode.ps1         # HyperFrames 60fps lint + render + <10 MB H.264/AAC encoder
├── templates/
│   ├── studio-16x9.html              # 1920x1080 @ 60fps starter (studio stage + 3D glare + glass omnibar)
│   └── studio-9x16.html              # 1080x1920 @ 60fps Reels starter (safe zones + tight captions)
└── skills/                           # 15 complete motion-design skills (501 files, ~6.4 MB)
```

---

## Exact V4 Production Stack (Core vs Companion)

### Core V4 Stack (Actively Executed in the V4 Render)

| Component | Source / Version | Role in V4 |
|---|---|---|
| **`hyperframes-creative`** | `skills/hyperframes-creative/` | Studio lighting rules (`house-style.md`, `video-composition.md`), video typography scale, contrast & depth |
| **`media-use`** | `skills/media-use/` | 5 real studio Foley SFX (`whoosh-short.mp3`, `impact-bass-1.mp3`, `whoosh-cinematic.mp3`, `click.mp3`, `chime.mp3`) |
| **`easingwizard` MCP** | `@easingwizard/mcp-server@^1.0.7` | `SPRING` & `OVERSHOOT` physics curve reference translated into GSAP `back.out`, `expo.out`, `power4` |
| **HyperFrames CLI** | `hyperframes@0.10.55` (`npx`) | Deterministic `lint`, multi-timestamp `snapshot` contact sheets, and `render --quality looks --fps 60` |
| **GSAP** | `3.12.7` (bundled locally as `assets/gsap.min.js`) | 3D camera tilts, macro zooms into charts/UI, `clip-path` reveals, physical logo bounce, macOS cursor click |
| **FFmpeg / FFprobe** | Local CLI | Strip source audio (`-an`), crop browser/OS bars, mix instrumental track (`Mixkit #634`) + SFX at `-14 LUFS`, encode `< 10 MB` H.264/AAC |

### Full Companion Motion Suite Included in `skills/`

All 13 additional motion, transition, pacing, and distribution skills used across the motion workflow are also bundled so your agent has the full creative toolkit:

| Skill | Purpose |
|---|---|
| `hyperframes` · `hyperframes-core` | Core composition contract, media/audio sync, deterministic timelines |
| `hyperframes-animation` | Transition catalog, 3D adapters, directional animation patterns |
| `hyperframes-audio` · `hyperframes-cli` | Audio track wiring, CLI check/snapshot/render troubleshooting |
| `motion` · `motion-doctrine` · `motion-advanced` | Motion craft critique, velocity physics, anticipation & overshoot |
| `cut-the-curve` · `seam-craft` | Velocity-matched whip cuts and zero-flash opaque scene seams |
| `oversized-cursor` | Off-screen macOS pointer glide, `21% 14%` tip targeting, synced click physics |
| `product-launch-video` · `short-video-distribution` | Beat structure for product launches + Discord/Reels/TikTok safe-zone delivery |

---

## Key V4 Quality Guardrails (Why V4 Looks Like Studio Footage)

1. **Bright Studio Graphite Stage + Screen Grading** — Dark-mode UI recordings are lit on `#22293a → #151a24 → #0d1017` with `brightness(1.24) contrast(1.08) saturate(1.14)`, bright top specular window rims (`rgba(255,255,255,0.46)`), and animated diagonal glass glare sweeps.
2. **Bare Floating Vector Brand Mark** — Raw SVG strokes with zero rounded-square box or blurry orb behind them (and no DOM-cloning motion-blur wrapper that causes double-logo ghosting).
3. **Instrumental Groove + Restrained Foley** — Clean modern instrumental tech-house track (zero goofy vocal loops, zero AI synth beeps) paired with only 4–5 surgical real SFX normalized to `-14 LUFS`.
4. **Frosted-Glass Omnibar Outro** — Apple/Arc translucent browser pill (`🔒 domain.com ↗`) physically clicked by a macOS cursor synced to `click.mp3 + chime.mp3`.
5. **Zero Multi-Worker Render Bugs** — Local `gsap.min.js`, immediate `gsap.set(...)` outside the timeline, `immediateRender: false` on delayed `fromTo`s, explicit `opacity: 1` in reveal destination vars, and mandatory visual snapshot review before rendering.
