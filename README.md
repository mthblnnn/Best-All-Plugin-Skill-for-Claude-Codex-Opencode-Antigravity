<div align="center">

# Best All Plugins & Skills for Claude Code, Codex, OpenCode & Antigravity

**Curated by Discord: `mth.blnn`**

*Every plugin, skill, agent and command I use across **Claude Code**, **Codex**, **OpenCode** and **Antigravity** - plus the MCP server configs they ship with - is archived in this public repo and reinstallable in minutes. It also works as a Claude Code marketplace.*

[![Claude Plugins](https://img.shields.io/badge/Claude_Plugins-475-F97316?style=for-the-badge&logo=anthropic&logoColor=white)](https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity)
[![Skills](https://img.shields.io/badge/Skills-8%2C538-14B8A6?style=for-the-badge)](https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity)
[![MCP Servers](https://img.shields.io/badge/MCP_Servers-40-8B5CF6?style=for-the-badge)](#mcp-servers--api-keys)
[![Files](https://img.shields.io/badge/Files-83%2C588-14B8A6?style=for-the-badge)](https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity)
[![Discord](https://img.shields.io/badge/Discord-mth.blnn-8B5CF6?style=for-the-badge&logo=discord&logoColor=white)](https://github.com/mthblnnn)

![Best All Plugins & Skills for Claude Code, Codex, OpenCode and Antigravity](assets/banner.svg)

<img src="assets/icons/claude.svg" width="26" alt="Claude"> &nbsp;&nbsp; <img src="assets/icons/codex.svg" width="26" alt="Codex"> &nbsp;&nbsp; <img src="assets/icons/opencode.svg" width="26" alt="OpenCode"> &nbsp;&nbsp; <img src="assets/icons/google.svg" width="26" alt="Antigravity">

</div>

## Quick Start

**Claude Code** - marketplace:

```text
/plugin marketplace add mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity
/plugin install superpowers@best-all-plugins
```

**Codex, OpenCode and Antigravity** - PowerShell, from the repo root:

```powershell
# Codex (then enable the plugin in ~/.codex/config.toml)
Copy-Item -Recurse "codex\plugins\kova-claude-ports\*" "$env:USERPROFILE\.codex\plugins\cache\"

# OpenCode
Copy-Item -Recurse "opencode\skills\*" "$env:USERPROFILE\.config\opencode\skills\"

# Antigravity
Copy-Item -Recurse "claude\skills\*" "$env:USERPROFILE\.gemini\config\skills\"
```

Then type `/plugin` to browse everything. All plugin names: [`claude/INVENTORY.md`](claude/INVENTORY.md).

After installing, plugins load at the next session start (or run `/reload-plugins`). Update the archive with `/plugin marketplace update best-all-plugins`, remove a plugin with `/plugin uninstall <name>`. Only add the **repository root** as a marketplace - some plugins contain their own nested marketplace files. Note the first clone is heavy (~2 GB including git history, 83k+ files).

> [!IMPORTANT]
> **THIRD-PARTY CONTENT.** Every plugin comes from a public marketplace and belongs to its original authors (see [CREDITS.md](CREDITS.md)); each stays under its own license. A secret scan found no real credentials - only placeholder examples in docs and tests - and no personal settings, tokens or API keys are included.

## Prerequisites

- **Git** (to clone) and optionally **npm / npx** (some plugins and MCP servers need them).
- `node_modules`, Python virtualenvs and `.env` files are **not** included in this archive: run `npm install` inside a plugin folder if it needs dependencies.
- Run every command below from the repository root (after cloning).

```powershell
git clone https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity
```

---

## Step-by-Step Installation

### <img src="assets/icons/claude.svg" width="20" alt=""> Claude Code - Marketplace (Recommended)

1. Open Claude Code.
2. Register this repository as a marketplace:

```text
/plugin marketplace add mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode-Antigravity
```

3. Install any plugin by name:

```text
/plugin install superpowers@best-all-plugins
```

4. Browse interactively with `/plugin`.

<details>
<summary><b>Claude Code - manual copy (one skill)</b></summary>

```powershell
# Windows
Copy-Item -Recurse "claude\plugins\<marketplace>\<plugin>\<version>\skills\<skill>" "$env:USERPROFILE\.claude\skills\"
```

```bash
# macOS / Linux
cp -r claude/plugins/<marketplace>/<plugin>/<version>/skills/<skill> ~/.claude/skills/
```

</details>

<details>
<summary><b><img src="assets/icons/codex.svg" width="16" alt=""> Codex</b></summary>

```powershell
# Windows - only the community ports; the openai-* folders are managed by Codex itself
Copy-Item -Recurse "codex\plugins\kova-claude-ports\*" "$env:USERPROFILE\.codex\plugins\cache\"
```

```bash
# macOS / Linux
mkdir -p ~/.codex/plugins/cache
cp -r codex/plugins/kova-claude-ports/* ~/.codex/plugins/cache/
```

Then enable each plugin in `~/.codex/config.toml` (or via the in-app plugin manager), e.g. `[plugins."<name>@kova-claude-ports"] enabled = true`, and restart Codex. Copying into the cache alone does not enable anything. Keep the versioned layout (`<plugin>/<version>/`): the version folder name must match the `version` field in `plugin.json`. These ports are skill-only plugins (no commands, agents or MCP).

</details>

<details>
<summary><b><img src="assets/icons/opencode.svg" width="16" alt=""> OpenCode</b></summary>

```powershell
# Windows
Copy-Item -Recurse "opencode\skills\*"   "$env:USERPROFILE\.config\opencode\skills\"
Copy-Item -Recurse "opencode\agents\*"   "$env:USERPROFILE\.config\opencode\agents\"
Copy-Item -Recurse "opencode\commands\*" "$env:USERPROFILE\.config\opencode\commands\"
```

```bash
# macOS / Linux
mkdir -p ~/.config/opencode/skills ~/.config/opencode/agents ~/.config/opencode/commands
cp -r opencode/skills/*   ~/.config/opencode/skills/
cp -r opencode/agents/*   ~/.config/opencode/agents/
cp -r opencode/commands/* ~/.config/opencode/commands/
```

No restart needed: OpenCode reloads skills, agents, commands and config automatically (`/reload` forces it). It also reads `~/.claude/skills` as a compatibility source. MCP servers for OpenCode are configured in `~/.config/opencode/opencode.json` (`mcp.servers`), not in these folders.

</details>

<details>
<summary><b><img src="assets/icons/google.svg" width="16" alt=""> Antigravity / Antigravity IDE</b></summary>

```powershell
# Windows
Copy-Item -Recurse "claude\skills\*" "$env:USERPROFILE\.gemini\config\skills\"
```

```bash
# macOS / Linux
cp -r claude/skills/* ~/.gemini/config/skills/
```

Restart Antigravity afterwards. Full guide, MCP config example and skill list: [`antigravity/README.md`](antigravity/README.md).

</details>

---

## What's Inside (Real Numbers)

| Tool | Content | Numbers |
|---|---|---|
| <img src="assets/icons/claude.svg" width="16" alt=""> **Claude Code** (`claude/`) | 475 marketplace entries | **8,538 skills** (SKILL.md), **1,121 commands**, **793 agents**, **40+ MCP servers** declared (32 configs + 5 in Codex), **42 hook configs** - 71,913 files |
| <img src="assets/icons/codex.svg" width="16" alt=""> **Codex** (`codex/`) | installed plugins | **207 SKILL.md** - 6,324 files |
| <img src="assets/icons/opencode.svg" width="16" alt=""> **OpenCode** (`opencode/`) | skills, agents, commands | **128 skill folders** (143 SKILL.md), **27 agents**, **85 commands** - 5,330 files |
| <img src="assets/icons/google.svg" width="16" alt=""> **Antigravity** (`antigravity/`) | install guide, MCP config, skill list | **820 skills** listed, `mcp_config.json` example |
| **Total** | all tools | **83,588 files** |

## MCP Servers & API Keys

Some plugins bundle MCP servers (`.mcp.json`). They work out of the box when no key is needed; otherwise:

| Server | Required variable |
|---|---|
| perplexity | `PERPLEXITY_API_KEY` |
| pr-spec-analyzer | `GITHUB_TOKEN` |
| databricks-workspace-mcp | Databricks credentials |
| slack | `SLACK_*` |

Financial servers (daloopa, morningstar, factset, pitchbook, and others) require an OAuth login on first use.

## Troubleshooting

- **A plugin doesn't appear in Claude Code**: register the marketplace (`/plugin marketplace add ...`) before `/plugin install <name>@best-all-plugins`.
- **A skill is missing after a manual copy**: the folder must contain a `SKILL.md` with YAML frontmatter (`name:` and `description:`); then restart the tool.
- **A plugin fails to start**: it probably needs npm dependencies - run `npm install` in its folder.
- **An MCP server fails**: it likely needs an API key (table above) or the external service is unreachable.
- **Hooks don't fire outside Claude Code**: expected, since hooks are a Claude Code feature.

## Repository Structure

```text
.
+-- .claude-plugin/
|   +-- marketplace.json      <-- [MANIFEST] This repo IS a Claude Code marketplace
+-- claude/
|   +-- plugins/              <-- [475 PLUGINS] Grouped by original marketplace
|   +-- skills/               <-- [186 STANDALONE SKILLS] Outside plugins (185 with SKILL.md)
|   +-- commands/             <-- [COMMANDS] Global commands
|   +-- INVENTORY.md          <-- Full plugin list with descriptions
+-- codex/
|   +-- plugins/              <-- Codex plugins
|   +-- INVENTORY.md          <-- Plugin list
+-- opencode/
|   +-- skills/ / agents/ / commands/
|   +-- INVENTORY.md          <-- Skills, agents and commands list
+-- antigravity/
|   +-- README.md             <-- Install guide for Antigravity + Antigravity IDE
|   +-- mcp_config.json       <-- MCP servers example (no secrets)
|   +-- SKILLS.md             <-- List of the 820 installed skills
+-- assets/
|   +-- banner.svg
|   +-- icons/                <-- Real brand icons
+-- CREDITS.md                <-- Original authors and sources
+-- NOTICE                    <-- Licensing notice
+-- README.md
```

## Known Limitations

- **Hooks** target Claude Code (one bundled plugin also ships Cursor hooks).
- **Licenses**: 117 of the 475 plugin folders ship no license file - check the original marketplace in [CREDITS.md](CREDITS.md).
- **Commands**: syntax (`$ARGUMENTS`, frontmatter) depends on the tool.
- Some skills assume specific tooling (Git, Python, `npx`, and others). Check their `SKILL.md`.

## Credits

<div align="center">

<img src="assets/icons/github.svg" width="18" alt="GitHub"> All content belongs to its original authors - I only archive it. Full source list in [CREDITS.md](CREDITS.md). <img src="assets/icons/discord.svg" width="18" alt="Discord"> Thanks to every marketplace maintainer 🙏

</div>
