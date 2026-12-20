<div align="center">

# Best All Plugins & Skills for Claude Code, Codex, OpenCode & Antigravity

**Curated by `mth.blnn` on Discord**

*Every plugin, skill, agent, command, and **60 fps Motion Design Studio Pack** I use across **Claude Code**, **Codex** (ChatGPT), **OpenCode**, and **Antigravity / Antigravity IDE** is archived in this public repo. Give the link (or the dedicated [`motion-design/`](motion-design/) folder) to your AI agent and it installs everything for you.*

[![Claude Plugins](https://img.shields.io/badge/Claude_Plugins-475-F97316?style=for-the-badge&logo=anthropic&logoColor=white)](https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity)
[![Skills](https://img.shields.io/badge/Skills-8%2C538-14B8A6?style=for-the-badge)](https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity)
[![Motion Design Pack](https://img.shields.io/badge/Motion_Design_Pack-V4_60fps-60A5FA?style=for-the-badge)](motion-design/)
[![MCP Servers](https://img.shields.io/badge/MCP_Servers-40%2B-8B5CF6?style=for-the-badge)](#mcp-servers--api-keys)
[![Files](https://img.shields.io/badge/Files-97%2C716-14B8A6?style=for-the-badge)](https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity)
[![Discord](https://img.shields.io/badge/Discord-mth.blnn-8B5CF6?style=for-the-badge&logo=discord&logoColor=white)](https://github.com/mthblnnn)

![Best All Plugins & Skills for Claude Code, Codex, OpenCode and Antigravity](assets/banner.svg)

<img src="assets/icons/claude.svg" width="26" alt="Claude"> &nbsp;&nbsp; <img src="assets/icons/openai-white.svg" width="26" alt="ChatGPT Codex"> &nbsp;&nbsp; <img src="assets/icons/opencode.svg" width="26" alt="OpenCode"> &nbsp;&nbsp; <img src="assets/icons/google.svg" width="26" alt="Antigravity">

</div>

> [!IMPORTANT]
> **THIRD-PARTY CONTENT.** Every plugin comes from a public marketplace and belongs to its original authors (see [CREDITS.md](CREDITS.md)); each stays under its own license. A secret scan found no real credentials - only placeholder examples in docs and tests - and no personal settings, tokens or API keys are included.

---

## Install With Your AI (Recommended)

Copy the prompt that matches your tool, paste it in a new conversation with the GitHub link - the agent does every copy for you.

### <img src="assets/icons/claude.svg" width="18" alt=""> Claude Code

```text
Install all Claude Code plugins from https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity

1. Run: /plugin marketplace add mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity
2. Then install every plugin listed in claude/INVENTORY.md from the "best-all-plugins" marketplace.
3. At the end, tell me what you installed and what needs an API key.
```

### <img src="assets/icons/openai-white.svg" width="18" alt=""> ChatGPT / Codex

```text
Install all Codex plugins from https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity

1. Copy the whole codex/plugins/kova-claude-ports folder into ~/.codex/plugins/cache/ so you get ~/.codex/plugins/cache/kova-claude-ports/<plugin>/<version>/.
2. Enable each plugin in ~/.codex/config.toml:
   [plugins."<name>@kova-claude-ports"]
   enabled = true
3. Restart Codex and list what you installed. Do not copy the openai-* folders; Codex manages them itself.
```

### <img src="assets/icons/opencode.svg" width="18" alt=""> OpenCode

```text
Install all OpenCode skills, agents and commands from https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity

Copy:
- opencode/skills/*   into ~/.config/opencode/skills/
- opencode/agents/*   into ~/.config/opencode/agents/
- opencode/commands/* into ~/.config/opencode/commands/

Then list what you installed. No restart is needed.
```

### <img src="assets/icons/google.svg" width="18" alt=""> Antigravity / Antigravity IDE

```text
Install all Antigravity skills from https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity

1. Copy antigravity/plugins/best-all-skills/skills/* into ~/.gemini/config/skills/
2. Merge antigravity/mcp_config.json into ~/.gemini/config/mcp_config.json (replace C:\Users\<you> with my home path).
3. Copy code-review.md, test-coverage.md and security-scan.md from antigravity/workflows/ into ~/.gemini/config/global_workflows/
4. Restart Antigravity and list what you installed.
```

---

## Motion Design Studio Pack (`motion-design/`)

Want your AI agent to produce **60 fps studio-grade product promo videos** (`16:9` Discord `< 10 MB` + `9:16` Instagram Reels / TikTok / Shorts) with 3D camera moves, macro zooms, studio lighting on dark UIs, bare vector brand marks, Apple/Arc frosted-glass URL outros, instrumental tech-house mastering (`-14 LUFS`), and real Foley SFX?

Everything is bundled inside **[`motion-design/`](motion-design/)** (full guide: [`motion-design/README.md`](motion-design/README.md)):

- **15 bundled motion skills (`motion-design/skills/`, 501 files)**: `hyperframes-creative` & `media-use` (with real studio Foley SFX MP3s: `whoosh-short`, `impact-bass-1`, `whoosh-cinematic`, `click`, `chime`) + the full companion suite (`hyperframes`, `hyperframes-core`, `hyperframes-animation`, `hyperframes-audio`, `hyperframes-cli`, `motion`, `motion-doctrine`, `motion-advanced`, `cut-the-curve`, `seam-craft`, `oversized-cursor`, `product-launch-video`, `short-video-distribution`).
- **Ready-to-merge MCP config (`motion-design/mcp/easingwizard.mcp.json`)**: `easingwizard` (`@easingwizard/mcp-server@^1.0.7`) for `SPRING` & `OVERSHOOT` physics curves.
- **Exact V4 Studio Settings & Guardrails (`motion-design/settings/`)**: `motion-settings.json` + `render-pipeline.md` (HyperFrames `0.10.55` `--quality looks --fps 60`, local `GSAP 3.12.7`, `immediateRender: false` & cold-seek multi-worker fixes, dark-UI studio grading `brightness(1.24) contrast(1.08) saturate(1.14)`, machined glass rims & glare sweeps, bare floating SVG mark rules).
- **PowerShell Mastering & Render Scripts (`motion-design/scripts/`)**: `mix-audio.ps1` (48 kHz stereo `-14 LUFS` FFmpeg mixer) and `render-and-encode.ps1` (HyperFrames lint + 60 fps render + auto `< 10 MB` Discord/Reels H.264/AAC encoder).
- **Reusable 60 fps Templates (`motion-design/templates/`)**: `studio-16x9.html` (`1920×1080`) and `studio-9x16.html` (`1080×1920` with Instagram Reels safe zones).

```text
Install the Motion Design Studio Pack from https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity/tree/main/motion-design

1. Copy all 15 folders from motion-design/skills/* into my tool's skills folder.
2. Merge motion-design/mcp/easingwizard.mcp.json into my MCP config (`@easingwizard/mcp-server@^1.0.7`).
3. Read motion-design/settings/motion-settings.json and motion-design/settings/render-pipeline.md so you follow the exact 60 fps studio lighting, GSAP, Foley SFX (-14 LUFS), and <10 MB H.264/AAC export pipeline.
4. Confirm everything is installed and ready.
```

---

## Stats Per Tool

| Tool | Plugins | Skills | Other | MCP servers | Files | Marketplace |
|---|---|---|---|---|---|---|
| <img src="assets/icons/claude.svg" width="14" alt=""> **Claude Code** | 475 entries | **8,538** | 1,121 commands · 793 agents · 42 hook configs | **40+** (32 configs) | 71,826 | ✅ **Yes** - `best-all-plugins` |
| <img src="assets/icons/openai-white.svg" width="14" alt=""> **ChatGPT / Codex** | 22 ports + ECC + 3 OpenAI-managed groups | **1,381** | plugins enabled via `config.toml` | **5** (`codex_app`, `cua_repl`, `figma`, `heygen`, `higgsfield`) | 11,602 | ❌ No - manual copy |
| <img src="assets/icons/opencode.svg" width="14" alt=""> **OpenCode** | ECC plugin | **415** folders (430 SKILL.md) | 27 agents · 102 commands · prompts, tools, instructions | configured in `opencode.json` (not exported) | 6,015 | ❌ No - manual copy |
| <img src="assets/icons/google.svg" width="14" alt=""> **Antigravity / IDE** | 2 plugins (`best-all-skills`, `ecc`) | **820** in best-all-skills (837 SKILL.md) | 3 workflow examples · `GEMINI.md` | **26** (example config) | 7,748 | ⚠️ Plugin folder format |
| **Motion Design Pack** (`motion-design/`) | Standalone V4 Studio Pack | **15** curated motion skills (501 files) | Studio settings JSON · 16:9 & 9:16 60 fps templates · FFmpeg/HyperFrames scripts · Foley SFX | **1** (`easingwizard`) | **510** | ✅ Universal (all 4 tools) |
| **Total** | | | | | **97,716** | |

## Or Do It Yourself

<details>
<summary><b>Raw commands (PowerShell / bash)</b></summary>

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.codex\plugins\cache","$env:USERPROFILE\.config\opencode\skills","$env:USERPROFILE\.config\opencode\agents","$env:USERPROFILE\.config\opencode\commands","$env:USERPROFILE\.gemini\config\skills" | Out-Null

# Claude Code - inside Claude Code:
# /plugin marketplace add mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity
# /plugin install <name>@best-all-plugins

# Codex
Copy-Item -Recurse "codex\plugins\kova-claude-ports" "$env:USERPROFILE\.codex\plugins\cache\"

# OpenCode
Copy-Item -Recurse "opencode\skills\*"   "$env:USERPROFILE\.config\opencode\skills\"
Copy-Item -Recurse "opencode\agents\*"   "$env:USERPROFILE\.config\opencode\agents\"
Copy-Item -Recurse "opencode\commands\*" "$env:USERPROFILE\.config\opencode\commands\"

# Antigravity
Copy-Item -Recurse "antigravity\plugins\best-all-skills\skills\*" "$env:USERPROFILE\.gemini\config\skills\"
```

```bash
# macOS / Linux
git clone https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity
cd Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity
mkdir -p ~/.codex/plugins/cache ~/.config/opencode/{skills,agents,commands} ~/.gemini/config/skills
cp -r codex/plugins/kova-claude-ports ~/.codex/plugins/cache/
cp -r opencode/skills/*   ~/.config/opencode/skills/
cp -r opencode/agents/*   ~/.config/opencode/agents/
cp -r opencode/commands/* ~/.config/opencode/commands/
cp -r antigravity/plugins/best-all-skills/skills/* ~/.gemini/config/skills/
```

</details>

## MCP Servers & API Keys

Some plugins bundle MCP servers (`.mcp.json`). They work out of the box when no key is needed; otherwise:

| Server | Required variable |
|---|---|
| perplexity | `PERPLEXITY_API_KEY` |
| pr-spec-analyzer | `GITHUB_TOKEN` |
| databricks-workspace-mcp | Databricks credentials |
| slack | `SLACK_*` |
| figma, heygen, higgsfield (Codex) | provider account / OAuth |

Financial servers (daloopa, morningstar, factset, pitchbook, and others) require an OAuth login on first use. Remote servers need internet access and may ask you to sign in.

## Known Limitations (Detailed)

- **Two kinds of content**: plugins are full packages (skills + commands + agents + hooks + MCP), while plain skills are just `SKILL.md` + reference files.
- **Dependencies**: `node_modules` and Python virtualenvs are not included. A plugin whose MCP server or scripts need npm packages will fail until you run `npm install` in its folder.
- **Hooks** only run in Claude Code (one bundled plugin also ships Cursor hooks).
- **Commands**: syntax like `$ARGUMENTS` and frontmatter are Claude Code / OpenCode specific - other tools ignore it.
- **Codex**: copying into the cache does not enable a plugin, you must enable it in `config.toml` (or the in-app manager). The `openai-*` folders are managed by Codex itself and get stale if you copy them by hand.
- **Antigravity**: no public marketplace - skills are read from `~/.gemini/config/skills/`, MCP from `~/.gemini/config/mcp_config.json`, workflows from `~/.gemini/config/global_workflows/`. The MCP example config uses `C:\Users\<you>` placeholders - replace them with your home path, and only keep servers whose paths exist on your machine.
- **MCP servers** may need API keys, OAuth, a running local service (dolt, databricks...) or internet access. Some remote endpoints may be down.
- **Licenses**: 117 of the 475 plugin folders ship no license file - check the original marketplace in [CREDITS.md](CREDITS.md).
- **Windows specifics**: some hooks/scripts are bash scripts and need Git Bash or WSL; paths with spaces can break unquoted `${CLAUDE_PLUGIN_ROOT}` usages.
- **Size**: the first clone is heavy (~2 GB with git history, 85k+ files) - use `git clone --depth 1` for a fast clone.
- **Skills assume tooling**: Git, Python, Node/`npx`, `uv`... Check each `SKILL.md` for its prerequisites.
- Some plugins are experiments or outdated - every plugin stays exactly as its author published it.

## Troubleshooting

- **A plugin doesn't appear in Claude Code**: register the marketplace first (`/plugin marketplace add ...`), then `/plugin install <name>@best-all-plugins`; run `/reload-plugins` or restart Claude Code.
- **A skill is missing after a copy**: the folder must contain `SKILL.md` with YAML frontmatter (`name:` and `description:`); restart the tool afterwards.
- **A plugin fails to start**: run `npm install` in its folder, check that `node -v` works, and read its `README`.
- **An MCP server fails**: give it its API key (see the table), check internet access, or remove it from your MCP config if the service is gone.
- **Codex shows no plugin**: enable it in `config.toml` (`[plugins."<name>@kova-claude-ports"] enabled = true`) and restart.
- **Antigravity ignores a skill**: verify the path is exactly `~/.gemini/config/skills/<name>/SKILL.md` and restart Antigravity.
- **Long paths on Windows**: enable long path support (`git config core.longpaths true`) and clone into a short path like `C:\dev\`.
- **PowerShell blocks a script**: `Set-ExecutionPolicy Bypass -Scope Process` in the current terminal only.
- **Invalid JSON after editing a config**: validate it (`Get-Content file.json | ConvertFrom-Json`) before restarting the tool.

## Credits

<div align="center">

<img src="assets/icons/github.svg" width="18" alt="GitHub"> All content belongs to its original authors - I only archive it. Full source list in [CREDITS.md](CREDITS.md). <img src="assets/icons/discord.svg" width="18" alt="Discord"> Thanks to every marketplace maintainer 🙏

</div>
