<div align="center">

<img src="assets/banner.svg" alt="Best All Plugins, Skills and Motion Design Studio Pack for Claude Code, Codex, OpenCode and Antigravity" width="100%">

<br><br>

# Best All Plugins &amp; Skills

**Curated by [`mth.blnn`](https://github.com/mthblnnn) on Discord**

*Every plugin, skill, agent, command, MCP server, and **60 fps Motion Design Studio Pack** used across **Claude Code**, **ChatGPT / Codex**, **OpenCode**, and **Antigravity / IDE** — archived in one structured public repository.*

<br>

[![Claude Plugins](https://img.shields.io/badge/Claude_Plugins-475-D97757?style=for-the-badge&logo=anthropic&logoColor=white)](claude/INVENTORY.md)
[![Skills](https://img.shields.io/badge/Skills-8%2C538-10A37F?style=for-the-badge)](claude/INVENTORY.md)
[![Motion Design Pack](https://img.shields.io/badge/Motion_Design-V4_60fps-60A5FA?style=for-the-badge)](motion-design/)
[![MCP Servers](https://img.shields.io/badge/MCP_Servers-40%2B-8B5CF6?style=for-the-badge)](#mcp-servers-directory)
[![Tracked Files](https://img.shields.io/badge/Files-97%2C717-3B82F6?style=for-the-badge)](#repository-architecture)
[![Discord](https://img.shields.io/badge/Discord-mth.blnn-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://github.com/mthblnnn)

<br>

<img src="assets/icons/claude.svg" width="24" alt="Claude Code"> &nbsp;&nbsp;&nbsp;
<img src="assets/icons/openai-white.svg" width="24" alt="ChatGPT Codex"> &nbsp;&nbsp;&nbsp;
<img src="assets/icons/opencode.svg" width="24" alt="OpenCode"> &nbsp;&nbsp;&nbsp;
<img src="assets/icons/google.svg" width="24" alt="Antigravity IDE">

<br><br>

[Quick Install](#install-with-your-ai-recommended) &nbsp;·&nbsp;
[Repository Map](#repository-architecture) &nbsp;·&nbsp;
[Motion Design Pack](#motion-design-studio-pack) &nbsp;·&nbsp;
[Catalog by Category](#catalog-by-category) &nbsp;·&nbsp;
[MCP Directory](#mcp-servers-directory) &nbsp;·&nbsp;
[Manual CLI](#manual-cli-install) &nbsp;·&nbsp;
[Troubleshooting](#known-limitations--troubleshooting)

</div>

---

> [!IMPORTANT]
> **Third-Party Archive & Clean Security Baseline.** Every archived plugin originates from a public marketplace and remains the property of its respective authors under its original license (full attribution in [CREDITS.md](CREDITS.md) and [NOTICE](NOTICE)). No personal credentials, private tokens, or live API keys are included — only placeholder examples in documentation and templates.

---

## Repository Architecture

<div align="center">
  <img src="assets/architecture.svg" alt="Repository architecture map showing five modules: claude, codex, opencode, antigravity, and motion-design" width="100%">
</div>

<br>

| Module | Directory &amp; Index | Plugins | Skills | Extras Included | MCP Servers | Files | Install Mode |
|---|---|---|---|---|---|---|---|
| <img src="assets/icons/claude.svg" width="15" alt=""> **Claude Code** | [`claude/`](claude/) · [Inventory](claude/INVENTORY.md) | **475** entries | **8,538** | 1,121 commands · 793 agents · 42 hooks | **40+** (32 configs) | 71,826 | Marketplace (`best-all-plugins`) |
| <img src="assets/icons/openai-white.svg" width="15" alt=""> **ChatGPT / Codex** | [`codex/`](codex/) · [Inventory](codex/INVENTORY.md) | 22 ports + ECC + 3 OpenAI groups | **1,381** | Enabled via `~/.codex/config.toml` | **5** (`codex_app`, `cua_repl`, `figma`, `heygen`, `higgsfield`) | 11,602 | Copy to plugin cache |
| <img src="assets/icons/opencode.svg" width="15" alt=""> **OpenCode** | [`opencode/`](opencode/) · [Inventory](opencode/INVENTORY.md) | ECC plugin | **415** folders (430 `SKILL.md`) | 27 agents · 102 commands · prompts &amp; tools | Configured in `opencode.json` | 6,015 | Direct folder copy |
| <img src="assets/icons/google.svg" width="15" alt=""> **Antigravity / IDE** | [`antigravity/`](antigravity/) · [Skills](antigravity/SKILLS.md) | 2 plugins (`best-all-skills`, `ecc`) | **820** (837 `SKILL.md`) | 3 workflows · `GEMINI.md` · `mcp_config.json` | **26** (example config) | 7,748 | Plugin folder copy + MCP merge |
| **Motion Design Pack** | [`motion-design/`](motion-design/) · [Guide](motion-design/README.md) | Standalone V4 Studio Pack | **15** curated skills (501 files) | Settings JSON · 16:9 &amp; 9:16 templates · FFmpeg scripts · Foley SFX | **1** (`easingwizard`) | **510** | Universal (all 4 tools) |
| **Total Archive** | | **475+** | **8,538+** | | **40+** | **97,717** | |

---

## Install With Your AI (Recommended)

Copy the prompt for your AI coding tool and paste it into a new conversation. Your agent handles cloning, copying, and config wiring automatically.

### <img src="assets/icons/claude.svg" width="17" alt=""> Claude Code

```text
Install all Claude Code plugins from https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity

1. Run: /plugin marketplace add mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity
2. Install every plugin listed in claude/INVENTORY.md from the "best-all-plugins" marketplace.
3. At the end, summarize what was installed and which MCP servers require an API key or OAuth login.
```

### <img src="assets/icons/openai-white.svg" width="17" alt=""> ChatGPT / Codex

```text
Install all Codex plugins from https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity

1. Copy codex/plugins/kova-claude-ports into ~/.codex/plugins/cache/ so the structure is ~/.codex/plugins/cache/kova-claude-ports/<plugin>/<version>/.
2. Enable each plugin in ~/.codex/config.toml:
   [plugins."<name>@kova-claude-ports"]
   enabled = true
3. Restart Codex and list what was installed. Skip the openai-* folders (Codex manages those automatically).
```

### <img src="assets/icons/opencode.svg" width="17" alt=""> OpenCode

```text
Install all OpenCode skills, agents and commands from https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity

Copy:
- opencode/skills/*   into ~/.config/opencode/skills/
- opencode/agents/*   into ~/.config/opencode/agents/
- opencode/commands/* into ~/.config/opencode/commands/

List what was installed when finished. No restart is required.
```

### <img src="assets/icons/google.svg" width="17" alt=""> Antigravity / Antigravity IDE

```text
Install all Antigravity skills and MCP config from https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity

1. Copy antigravity/plugins/best-all-skills/skills/* into ~/.gemini/config/skills/
2. Merge antigravity/mcp_config.json into ~/.gemini/config/mcp_config.json (replace C:\Users\<you> with my real home directory and drop any server whose local path does not exist).
3. Copy code-review.md, test-coverage.md and security-scan.md from antigravity/workflows/ into ~/.gemini/config/global_workflows/
4. Restart Antigravity and list what was installed.
```

---

## Motion Design Studio Pack

<div align="center">
  <a href="motion-design/">
    <img src="motion-design/assets/banner-motion.svg" alt="Motion Design Studio Pack V4 — HyperFrames, GSAP 3.12, EasingWizard MCP and FFmpeg" width="100%">
  </a>
</div>

<br>

A dedicated, self-contained **[`motion-design/`](motion-design/)** module built to produce **60 fps studio-grade product promo videos** (`16:9` Discord `< 10 MB` no-Nitro + `9:16` Instagram Reels / TikTok / Shorts) directly from real screen recordings, vector brand marks, instrumental music, and real studio Foley SFX.

### Install Only the Motion Design Pack

```text
Install the Motion Design Studio Pack from https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity/tree/main/motion-design

1. Copy all 15 skill folders from motion-design/skills/* into my tool's skills folder.
2. Merge motion-design/mcp/easingwizard.mcp.json into my MCP config (@easingwizard/mcp-server@^1.0.7).
3. Read motion-design/settings/motion-settings.json and motion-design/settings/render-pipeline.md so you apply the exact V4 60 fps studio lighting, GSAP determinism, -14 LUFS Foley audio, and <10 MB H.264/AAC export pipeline.
4. Verify node, npx, and ffmpeg are available, then confirm everything is ready.
```

### What Is Bundled Inside [`motion-design/`](motion-design/)

| Layer | Files Included | Highlights |
|---|---|---|
| **Core V4 Skills** | [`skills/hyperframes-creative/`](motion-design/skills/hyperframes-creative/) · [`skills/media-use/`](motion-design/skills/media-use/) | Studio lighting &amp; typography rules (`house-style.md`, `video-composition.md`) + 5 real Foley SFX (`whoosh-short`, `impact-bass-1`, `whoosh-cinematic`, `click`, `chime`) |
| **Companion Motion Suite** | 13 skills in [`motion-design/skills/`](motion-design/skills/) | `hyperframes`, `hyperframes-core`, `hyperframes-animation`, `hyperframes-audio`, `hyperframes-cli`, `motion`, `motion-doctrine`, `motion-advanced`, `cut-the-curve`, `seam-craft`, `oversized-cursor`, `product-launch-video`, `short-video-distribution` |
| **Physics MCP Server** | [`mcp/easingwizard.mcp.json`](motion-design/mcp/easingwizard.mcp.json) | `@easingwizard/mcp-server@^1.0.7` (`SPRING` &amp; `OVERSHOOT` curves mapped cleanly to GSAP `back.out`, `expo.out`, `power4`) |
| **V4 Studio Settings** | [`settings/motion-settings.json`](motion-design/settings/motion-settings.json) · [`settings/render-pipeline.md`](motion-design/settings/render-pipeline.md) | Luminous graphite stage, dark-UI grading (`brightness(1.24) contrast(1.08) saturate(1.14)`), bare floating vector logo rules, frosted-glass omnibar click, GSAP multi-worker determinism |
| **Automation Scripts** | [`scripts/mix-audio.ps1`](motion-design/scripts/mix-audio.ps1) · [`scripts/render-and-encode.ps1`](motion-design/scripts/render-and-encode.ps1) | 48 kHz stereo `-14 LUFS` FFmpeg mastering + HyperFrames `lint --strict`, `render --quality looks --fps 60`, auto CRF 19/21 `< 10 MB` encoder |
| **60 fps Starter Templates** | [`templates/studio-16x9.html`](motion-design/templates/studio-16x9.html) · [`templates/studio-9x16.html`](motion-design/templates/studio-9x16.html) | Drop-in `1920×1080` Discord &amp; `1080×1920` Instagram Reels safe-zone starters with local `GSAP 3.12.7` wiring |

---

## Catalog by Category

All 23 upstream marketplaces and curated packs grouped by engineering domain so you can quickly locate what you need (see full plugin-by-plugin tables in [`claude/INVENTORY.md`](claude/INVENTORY.md), [`codex/INVENTORY.md`](codex/INVENTORY.md), [`opencode/INVENTORY.md`](opencode/INVENTORY.md), and [`antigravity/SKILLS.md`](antigravity/SKILLS.md)).

| Category | Included Marketplaces &amp; Packs | Key Capabilities |
|---|---|---|
| **Core Engineering &amp; Agent Systems** | `claude-plugins-official` (11) · `anthropic-agent-skills` (5) · `ecc` · `superpowers-dev` · `karpathy-skills` · `mattpocock` · `piercelamb-plugins` (3) · `nextjs` | TDD workflows, deep planning, code review, verification loops, Next.js &amp; TypeScript best practices, multi-agent orchestration |
| **UI, Design Systems &amp; Motion** | [`motion-design/`](motion-design/) (15 skills) · `ui-ux-pro-max-skill` · `taste-skill` · `open-design` · `shadcn` · `easingwizard` | 60 fps product videos, WCAG 2.2 accessibility audits, design tokens, component systems, bespoke frontend direction |
| **Automation, QA &amp; Developer Ops** | `n8n` · `playwright` · `chrome-devtools` · `api-debugger` · `pr-spec-analyzer` · `code-metrics` · `workflow-engine` · `a2a-client` | Headless browser testing, DevTools tracing, OpenAPI debugging, PR drift inspection, workflow orchestration |
| **Memory, Knowledge &amp; Prompts** | `thedotmack` (`claude-mem`) · `graphify` · `prompts-chat` · `context7` · `rea` · `ponytail` | Persistent local session memory, codebase knowledge graphs, live library docs lookup, reverse-engineering helpers |
| **Finance &amp; Market Research** | `claude-for-financial-services` (5) · `claude-equity-research-marketplace` · `financial-services-archive` | DCF/LBO/3-statement modeling, comps analysis, earnings previews, IC memos, institutional data connectors |
| **Full-Stack Community Mega-Packs** | `claude-code-plugins-plus` (430) · `agentic-awesome-skills` · `claude-community` (4) | API gateways, cloud/DevOps packs, security scanners, database migrations, multi-language testing &amp; architecture suites |

---

## MCP Servers Directory

MCP configurations are archived in [`antigravity/mcp_config.json`](antigravity/mcp_config.json), [`motion-design/mcp/easingwizard.mcp.json`](motion-design/mcp/easingwizard.mcp.json), and per-plugin `.mcp.json` files inside [`claude/plugins/`](claude/plugins/).

### Ready Out of the Box (No API Key Required)

| Server | Category | What It Powers |
|---|---|---|
| `easingwizard` | Motion &amp; Physics | Real `SPRING`, `OVERSHOOT`, `BOUNCE`, `BEZIER`, and `WIGGLE` curves (`@easingwizard/mcp-server`) |
| `context7` | Documentation | Live, version-accurate framework &amp; library docs lookup |
| `playwright` · `chrome-devtools` | Browser &amp; QA | Automated browser control, console/network inspection, Lighthouse &amp; performance traces |
| `shadcn` · `open-design` · `design-converter` | UI &amp; Design | Component registry inspection, Figma parsing, screenshot-to-component conversion |
| `prompts.chat` · `knowledge-base` | Knowledge | Prompt discovery, semantic local document storage and retrieval |
| `api-debugger` · `code-metrics` · `workflow-engine` · `a2a-client` | Engineering | OpenAPI failure repros, git churn &amp; test mapping, agent-to-agent task execution |

### Credentials or OAuth Required

| Server(s) | Required Auth / Environment Variable |
|---|---|
| `perplexity` | `PERPLEXITY_API_KEY` |
| `pr-spec-analyzer` | `GITHUB_TOKEN` |
| `databricks-workspace-mcp` | Databricks workspace credentials |
| `slack` | `SLACK_*` OAuth / Bot tokens |
| `figma`, `heygen`, `higgsfield` (Codex) | Provider account / OAuth sign-in |
| `daloopa`, `morningstar`, `sp-global`, `factset`, `moodys`, `mtnewswire`, `aiera`, `lseg`, `pitchbook`, `chronograph`, `egnyte`, `box` | Institutional OAuth login on first connection |

---

## Manual CLI Install

<details>
<summary><b>Windows (PowerShell) — Copy all packs manually</b></summary>

```powershell
# Enable long paths on Windows before cloning the full archive
git config --global core.longpaths true
git clone --depth 1 https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity.git
cd Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity

New-Item -ItemType Directory -Force `
  "$env:USERPROFILE\.codex\plugins\cache", `
  "$env:USERPROFILE\.config\opencode\skills", `
  "$env:USERPROFILE\.config\opencode\agents", `
  "$env:USERPROFILE\.config\opencode\commands", `
  "$env:USERPROFILE\.gemini\config\skills" | Out-Null

# Claude Code (run inside Claude Code):
# /plugin marketplace add mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity
# /plugin install <name>@best-all-plugins

# Codex
Copy-Item -Recurse "codex\plugins\kova-claude-ports" "$env:USERPROFILE\.codex\plugins\cache\"

# OpenCode
Copy-Item -Recurse "opencode\skills\*"   "$env:USERPROFILE\.config\opencode\skills\"
Copy-Item -Recurse "opencode\agents\*"   "$env:USERPROFILE\.config\opencode\agents\"
Copy-Item -Recurse "opencode\commands\*" "$env:USERPROFILE\.config\opencode\commands\"

# Antigravity (all skills + Motion Design Studio Pack)
Copy-Item -Recurse "antigravity\plugins\best-all-skills\skills\*" "$env:USERPROFILE\.gemini\config\skills\"
Copy-Item -Recurse "motion-design\skills\*" "$env:USERPROFILE\.gemini\config\skills\"
```

</details>

<details>
<summary><b>macOS / Linux (Bash) — Copy all packs manually</b></summary>

```bash
git clone --depth 1 https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity.git
cd Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity

mkdir -p ~/.codex/plugins/cache ~/.config/opencode/{skills,agents,commands} ~/.gemini/config/skills

cp -r codex/plugins/kova-claude-ports ~/.codex/plugins/cache/
cp -r opencode/skills/*   ~/.config/opencode/skills/
cp -r opencode/agents/*   ~/.config/opencode/agents/
cp -r opencode/commands/* ~/.config/opencode/commands/
cp -r antigravity/plugins/best-all-skills/skills/* ~/.gemini/config/skills/
cp -r motion-design/skills/* ~/.gemini/config/skills/
```

</details>

<details>
<summary><b>Fast Sparse Checkout (Download ONLY <code>motion-design/</code> in 2 seconds)</b></summary>

```bash
git clone --filter=blob:none --sparse https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity.git
cd Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity
git sparse-checkout set motion-design
```

</details>

---

## Known Limitations &amp; Troubleshooting

<details>
<summary><b>Known Limitations (Dependencies, Platform Notes &amp; Licenses)</b></summary>

| Topic | Details |
|---|---|
| **Plugins vs Skills** | Plugins bundle skills, commands, agents, hooks, and `.mcp.json` together; plain skills contain `SKILL.md` plus reference files and scripts. |
| **Runtime Dependencies** | `node_modules` and Python virtualenvs are excluded to keep the repo clean. Run `npm install` inside any plugin whose local MCP server or script requires packages. |
| **Hooks &amp; Commands** | Hooks run in Claude Code (one plugin also ships Cursor hooks). Command variables like `$ARGUMENTS` are specific to Claude Code and OpenCode. |
| **Codex Config** | Copying into `~/.codex/plugins/cache/` does not activate plugins automatically — enable each entry in `~/.codex/config.toml` and never overwrite `openai-*` folders. |
| **Antigravity Paths** | Replace `C:\Users\<you>` placeholders in [`antigravity/mcp_config.json`](antigravity/mcp_config.json) with your home path and keep only servers installed on your machine. |
| **Clone Size &amp; Windows Paths** | Full history is ~2 GB across 97k+ files. Always use `git clone --depth 1` (or sparse checkout) and enable `git config --global core.longpaths true` on Windows. |
| **Upstream Licenses** | 117 of the 475 archived plugin folders do not bundle a standalone `LICENSE` file — verify upstream terms in [CREDITS.md](CREDITS.md) before commercial redistribution. |

</details>

<details>
<summary><b>Troubleshooting Quick Fixes</b></summary>

| Symptom | Fix |
|---|---|
| **Plugin missing in Claude Code** | Register the marketplace first (`/plugin marketplace add ...`), run `/plugin install <name>@best-all-plugins`, then `/reload-plugins` or restart. |
| **Skill not detected after copy** | Confirm the folder contains `SKILL.md` with valid YAML frontmatter (`name:` and `description:`) at `~/.gemini/config/skills/<name>/SKILL.md`, then restart. |
| **MCP server fails to boot** | Provide its required API key/OAuth token (see [MCP Servers Directory](#mcp-servers-directory)), verify `node -v` / internet access, or remove unused entries. |
| **Codex shows no plugins** | Add `[plugins."<name>@kova-claude-ports"] enabled = true` in `~/.codex/config.toml` and restart Codex. |
| **Windows `Filename too long` on clone** | Run `git config --global core.longpaths true` and clone into a short path such as `C:\dev\` (or use sparse checkout). |
| **PowerShell blocks a `.ps1` script** | Run `Set-ExecutionPolicy Bypass -Scope Process` in the current terminal session only. |
| **Invalid JSON after editing MCP config** | Validate before restarting: `Get-Content mcp_config.json \| ConvertFrom-Json`. |

</details>

---

<div align="center">

<img src="assets/icons/github.svg" width="18" alt="GitHub"> &nbsp;
All archived plugins &amp; skills remain the property of their original authors — see [CREDITS.md](CREDITS.md) &amp; [NOTICE](NOTICE). &nbsp;
<img src="assets/icons/discord.svg" width="18" alt="Discord"> &nbsp;
Curated by **`mth.blnn`**

</div>
