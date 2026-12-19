# agent-plugins-backup

Sauvegarde complète de mes plugins d'agents IA, directement réinstallables : **Claude Code**, **Codex** et **OpenCode** (bonus : Antigravity).

> 476 plugins Claude Code, plus de 8 000 skills, des agents, des commandes et des serveurs MCP.

---

## Contenu du dépôt

```
.
├── .claude-plugin/
│   └── marketplace.json      # Manifeste : ce dépôt est une marketplace Claude Code
├── claude/
│   ├── plugins/              # 476 plugins complets (skills, commands, agents, hooks, MCP)
│   └── INVENTORY.md          # Liste de tous les plugins avec leur description
├── codex/
│   └── plugins/              # Plugins Codex (cache d'installation)
├── opencode/
│   ├── skills/               # Skills OpenCode
│   ├── agents/               # Sous-agents OpenCode
│   └── commands/             # Commandes slash OpenCode
├── CREDITS.md                # Auteurs et sources d'origine de chaque marketplace
└── README.md
```

---

## Installation - Claude Code

### Méthode 1 : via la marketplace (recommandé)

Dans Claude Code :

```
/plugin marketplace add mthblnnn/agent-plugins-backup
```

Puis :

```
/plugin install <nom-du-plugin>@agent-plugins-backup
```

Exemple :

```
/plugin install superpowers@agent-plugins-backup
```

Pour parcourir et installer interactivement, tape simplement :

```
/plugin
```

La liste complète des noms de plugins est dans [claude/INVENTORY.md](claude/INVENTORY.md).

### Méthode 2 : copie manuelle

Copie les dossiers de skills dont tu as besoin dans ton dossier de skills :

```powershell
# Windows
Copy-Item -Recurse "claude/plugins/<marketplace>/<plugin>/<version>/skills/*" "$env:USERPROFILE\.claude\skills\"
```

```bash
# macOS / Linux
cp -r claude/plugins/<marketplace>/<plugin>/<version>/skills/* ~/.claude/skills/
```

---

## Installation - Codex

Copie les plugins dans le cache de plugins de Codex :

```powershell
# Windows
Copy-Item -Recurse "codex\plugins\*" "$env:USERPROFILE\.codex\plugins\cache\"
```

```bash
# macOS / Linux
cp -r codex/plugins/* ~/.codex/plugins/cache/
```

Redémarre Codex ensuite. Les plugins contenant un `AGENTS.md` ou des skills sont lus automatiquement.

---

## Installation - OpenCode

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

---

## Bonus - Antigravity (Google)

Antigravity lit les skills dans `~/.gemini/config/skills/<nom>/SKILL.md` :

```powershell
Copy-Item -Recurse "claude\plugins\superpowers-dev\superpowers\7.1.0\skills\*" "$env:USERPROFILE\.gemini\config\skills\"
```

---

## Serveurs MCP et clés API

Certains plugins embarquent des serveurs MCP (`.mcp.json`). Ils fonctionnent tel quel quand aucune clé n'est requise ; sinon il faut une variable d'environnement, par exemple :

| Serveur | Variable nécessaire |
|---|---|
| perplexity | `PERPLEXITY_API_KEY` |
| pr-spec-analyzer | `GITHUB_TOKEN` |
| databricks-workspace-mcp | identifiants Databricks |
| slack | `SLACK_*` |

Les serveurs financiers (daloopa, morningstar, factset, pitchbook…) demandent une connexion OAuth à la première utilisation.

---

## Limitations connues

- **`node_modules` non inclus** : si un plugin a besoin de dépendances npm, lance `npm install` dans son dossier.
- **Hooks Claude Code** : ils ne fonctionnent que dans Claude Code, pas dans les autres agents.
- **Commandes `$ARGUMENTS`** : spécifiques à Claude Code / OpenCode selon la syntaxe.
- Certains skills supposent des outils précis (Git, Python, `npx`…). Vérifie les prérequis dans leur `SKILL.md`.

---

## Crédits

Tout ce contenu provient de marketplaces et d'auteurs tiers - je ne fais que l'archiver.
Voir [CREDITS.md](CREDITS.md) pour la liste complète des sources. Chaque plugin reste sous sa licence d'origine.
