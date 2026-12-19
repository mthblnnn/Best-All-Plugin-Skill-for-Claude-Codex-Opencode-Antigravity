# Antigravity (Google)

Everything needed to bring this plugin collection into **Antigravity** and **Antigravity IDE**.

Antigravity reads its configuration from `~/.gemini/`:

| What | Where | Format |
|---|---|---|
| Skills | `~/.gemini/config/skills/<name>/SKILL.md` | YAML frontmatter (`name`, `description`) + markdown |
| MCP servers | `~/.gemini/config/mcp_config.json` | `{"mcpServers": {"<name>": {"command": "...", "args": [], "env": {}}}}` or `{"mcpServers": {"<name>": {"serverUrl": "..."}}}` |
| Plugins (marketplace) | `~/.gemini/config/plugins/<name>/` | `plugin.json` + optional `skills/`, `mcp.json`, `mcp_config.json` |
| Global workflows | `~/.gemini/config/global_workflows/<name>.md` | markdown |

## Install skills

```powershell
# Windows - the 186 standalone skills (plugin skills live under claude\plugins\<marketplace>\<plugin>\<version>\skills))
Copy-Item -Recurse "claude\skills\*" "$env:USERPROFILE\.gemini\config\skills\"
```

```bash
# macOS / Linux
cp -r claude/skills/* ~/.gemini/config/skills/
```

Restart Antigravity afterwards. Skills are loaded progressively: only their name and description are exposed until the agent decides to read one.

## Install MCP servers

1. Back up your current config:
   ```powershell
   Copy-Item "$env:USERPROFILE\.gemini\config\mcp_config.json" "$env:USERPROFILE\.gemini\config\mcp_config.json.bak"
   ```
2. Merge the servers you want from [`mcp_config.json`](mcp_config.json) into yours.
3. Replace `C:\Users\<you>` with your real home path, and adjust commands for your OS.
4. Restart Antigravity. Connected servers appear under `~/.gemini/antigravity/mcp/`.

> Servers using `npx` download their package on first launch. Remote servers may ask for an OAuth login on first use.

## Notes

- `SKILLS.md` lists every skill that was installed on the reference machine.
- Antigravity plugins also support skills: a plugin folder with a `plugin.json` and a `skills/` directory is a valid package.
- Claude Code-specific features (hooks, `$ARGUMENTS` commands) do not carry over.
