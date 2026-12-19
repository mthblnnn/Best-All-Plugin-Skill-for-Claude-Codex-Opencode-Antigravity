<div align="center">

# Best All Plugin / Skill for Claude / Codex / OpenCode

**Curated by Discord: `mth.blnn`**

[![Plugins](https://img.shields.io/badge/Claude%20Plugins-476-F97316?style=for-the-badge)](https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode)
[![Skills](https://img.shields.io/badge/Skills-8%2C538-14B8A6?style=for-the-badge)](https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode)
[![Tools](https://img.shields.io/badge/Tools-Claude%20%C2%B7%20Codex%20%C2%B7%20OpenCode-8B5CF6?style=for-the-badge)](https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode)
[![MCP](https://img.shields.io/badge/MCP%20Servers-32-0EA5E9?style=for-the-badge)](https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode)
[![Files](https://img.shields.io/badge/Files-83%2C569-10B981?style=for-the-badge)](https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode)
[![Discord](https://img.shields.io/badge/Discord-mth.blnn-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode)

*Every plugin, skill, agent, command and MCP server I use across **Claude Code**, **Codex** and **OpenCode** - archived in one public repo and reinstallable in minutes. Bonus: **Antigravity-ready**.*

[**Get the Files**](https://github.com/mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode) · [**Installation Guide**](#-step-by-step-installation) · [**What's Inside**](#-whats-inside-real-numbers) · [**MCP Servers**](#-mcp-servers--api-keys) · [**Troubleshooting**](#-troubleshooting)

![Banner](assets/banner.svg)

</div>

> [!IMPORTANT]
> **THIRD-PARTY CONTENT - NO CREDENTIALS INSIDE.** Every plugin here comes from public marketplaces and their original authors (see [CREDITS.md](CREDITS.md)); each one stays under its own license. No personal settings, tokens or API keys are included.

> [!NOTE]
> `node_modules`, Python virtualenvs and `.env` files are excluded from the export. If a plugin needs npm dependencies, run `npm install` inside its folder.

---

## What's Inside (Real Numbers)

| Tool | Content | Numbers |
|---|---|---|
| **Claude Code** (`claude/`) | 476 full plugins | **8,538 skills** (SKILL.md), **1,121 commands**, **793 agents**, **32 MCP servers** (`.mcp.json`), **42 hooks** - 71,913 files |
| **Codex** (`codex/`) | installed plugins | 6,323 files |
| **OpenCode** (`opencode/`) | skills, agents, commands | **128 skills**, **27 agents**, **85 commands** - 5,329 files |
| **Total** | | **83,569 files** |

---

## Repository Structure

```text
.
+-- .claude-plugin/
|   +-- marketplace.json      <-- [MANIFEST] This repo IS a Claude Code marketplace
+-- claude/
|   +-- plugins/              <-- [476 PLUGINS] Grouped by original marketplace
|   +-- skills/               <-- [186 SKILLS] Installed outside plugins
|   +-- commands/             <-- [COMMANDS] Global commands
|   +-- INVENTORY.md          <-- Full plugin list with descriptions
+-- codex/
|   +-- plugins/              <-- Codex plugins
+-- opencode/
|   +-- skills/ / agents/ / commands/
+-- assets/
|   +-- banner.svg
+-- CREDITS.md                <-- Original authors and sources
+-- README.md
```

---

## Step-by-Step Installation

### Claude Code (Marketplace - Recommended)

1. Open Claude Code.
2. Register this repository as a marketplace:

```text
/plugin marketplace add mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode
```

3. Install any plugin by name (full list in [`claude/INVENTORY.md`](claude/INVENTORY.md)):

```text
/plugin install superpowers@best-all-plugins
```

4. Or just type `/plugin` to browse everything interactively.

### Claude Code (Manual Copy)

```powershell
# Windows - copy one skill
Copy-Item -Recurse "claude\plugins\<marketplace>\<plugin>\<version>\skills\<skill>" "$env:USERPROFILE\.claude\skills\"
```

```bash
# macOS / Linux
cp -r claude/plugins/<marketplace>/<plugin>/<version>/skills/<skill> ~/.claude/skills/
```

### Codex

```powershell
# Windows
Copy-Item -Recurse "codex\plugins\*" "$env:USERPROFILE\.codex\plugins\cache\"
```

```bash
# macOS / Linux
cp -r codex/plugins/* ~/.codex/plugins/cache/
```

Restart Codex afterwards - plugins are picked up at launch.

### OpenCode

```powershell
# Windows
Copy-Item -Recurse "opencode\skills\*"   "$env:USERPROFILE\.config\opencode\skills\"
Copy-Item -Recurse "opencode\agents\*"   "$env:USERPROFILE\.config\opencode\agents\"
Copy-Item -Recurse "opencode\commands\*" "$env:USERPROFILE\.config\opencode\commands\"
```

```bash
# macOS / Linux
cp -r opencode/skills/*   ~/.config/opencode/skills/
cp -r opencode/agents/*   ~/.config/opencode/agents/
cp -r opencode/commands/* ~/.config/opencode/commands/
```

OpenCode reads three folders: `skills/<name>/SKILL.md`, `agents/*.md` and `commands/*.md`.

### Antigravity (Bonus)

```powershell
Copy-Item -Recurse "claude\skills\*" "$env:USERPROFILE\.gemini\config\skills\"
```

---

## MCP Servers & API Keys

Some plugins bundle MCP servers (`.mcp.json`). They work out of the box when no key is needed; otherwise:

| Server | Required variable |
|---|---|
| perplexity | `PERPLEXITY_API_KEY` |
| pr-spec-analyzer | `GITHUB_TOKEN` |
| databricks-workspace-mcp | Databricks credentials |
| slack | `SLACK_*` |

Financial servers (daloopa, morningstar, factset, pitchbook...) ask for an OAuth login on first use.

---

## Troubleshooting

- **A plugin doesn't appear in Claude Code**: make sure the marketplace is registered (`/plugin marketplace add ...`) before running `/plugin install <name>@best-all-plugins`.
- **A skill is missing after a manual copy**: check that the folder contains a `SKILL.md` with a YAML frontmatter (`name:` and `description:`), then restart the tool.
- **A plugin fails to start**: it probably needs npm dependencies - run `npm install` in its folder.
- **An MCP server fails**: it likely needs an API key (see the table above) or the external service is unreachable.
- **Hooks don't fire outside Claude Code**: expected, hooks are a Claude Code feature.

---

## Known Limitations

- **`node_modules` not included**: install dependencies when a plugin needs them.
- **Hooks** only work in Claude Code.
- **Commands**: syntax (`$ARGUMENTS`, frontmatter) depends on the tool.
- Some skills assume specific tooling (Git, Python, `npx`...). Check their `SKILL.md`.

---

## Credits

All content belongs to its original authors - I only archive it. Full source list in [CREDITS.md](CREDITS.md). Thanks to every marketplace maintainer 🙏
