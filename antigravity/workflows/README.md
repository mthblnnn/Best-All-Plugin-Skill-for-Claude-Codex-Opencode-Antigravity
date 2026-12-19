# Antigravity Workflows

Example workflows for Antigravity, adapted from the OpenCode commands in [`opencode/commands/`](../../opencode/commands).

Antigravity reads global workflows from `~/.gemini/config/global_workflows/<name>.md` and invokes them as `/<name>` in a conversation.

## Install

```powershell
# Windows
New-Item -ItemType Directory -Force "$env:USERPROFILE\.gemini\config\global_workflows" | Out-Null
Copy-Item "antigravity\workflows\code-review.md","antigravity\workflows\test-coverage.md","antigravity\workflows\security-scan.md" "$env:USERPROFILE\.gemini\config\global_workflows\"
```

```bash
# macOS / Linux
mkdir -p ~/.gemini/config/global_workflows
cp antigravity/workflows/{code-review,test-coverage,security-scan}.md ~/.gemini/config/global_workflows/
```

## Included

| File | Purpose |
|---|---|
| `code-review.md` | Structured code review of a change |
| `test-coverage.md` | Find untested code and propose tests |
| `security-scan.md` | Security-focused review of the codebase |

> These are examples: the workflow format is plain markdown, but tool-specific syntax (`$ARGUMENTS`, frontmatter) may be ignored by Antigravity.
