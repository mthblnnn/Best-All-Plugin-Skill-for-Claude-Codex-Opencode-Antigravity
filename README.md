# Best All Plugin / Skill for Claude / Codex / OpenCode

Tous mes plugins, skills, agents, commandes et serveurs MCP pour **Claude Code**, **Codex** et **OpenCode**, sauvegardés ici et réinstallables en quelques commandes. Bonus : compatible **Antigravity**.

> Dépôt : `mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode`

---

## 🚀 Installation rapide

### Claude Code

```
/plugin marketplace add mthblnnn/Best-All-Plugin-Skill-for-Claude-Codex-Opencode
/plugin install superpowers@best-all-plugins
```

Ou tape `/plugin` pour parcourir et installer la liste interactivement. Tous les noms sont dans [`claude/INVENTORY.md`](claude/INVENTORY.md).

### Codex

```powershell
# Windows
Copy-Item -Recurse "codex\plugins\*" "$env:USERPROFILE\.codex\plugins\cache\"
```

```bash
# macOS / Linux
cp -r codex/plugins/* ~/.codex/plugins/cache/
```

Puis redémarre Codex.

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

### Antigravity (bonus)

```powershell
Copy-Item -Recurse "claude\skills\*" "$env:USERPROFILE\.gemini\config\skills\"
```

---

## 📦 Ce qu'il y a dedans (chiffres réels)

| Outil | Contenu | Chiffres |
|---|---|---|
| **Claude Code** (`claude/`) | 476 plugins complets | **8 538 skills** (SKILL.md), **1 121 commandes**, **793 agents**, **32 serveurs MCP** (`.mcp.json`), **42 hooks** - 71 913 fichiers |
| **Codex** (`codex/`) | plugins installés | 6 323 fichiers |
| **OpenCode** (`opencode/`) | skills, agents, commandes | **128 skills**, **27 agents**, **85 commandes** - 5 329 fichiers |
| **Total** | | **83 569 fichiers** |

---

## 🧭 Structure du dépôt

```
.
├── .claude-plugin/
│   └── marketplace.json      # Manifeste : ce dépôt EST une marketplace Claude Code
├── claude/
│   ├── plugins/              # 476 plugins complets (par marketplace d'origine)
│   ├── skills/               # 186 skills installés hors plugins
│   ├── commands/             # commandes globales
│   └── INVENTORY.md          # liste complète des plugins + descriptions
├── codex/
│   └── plugins/              # plugins Codex
├── opencode/
│   ├── skills/
│   ├── agents/
│   └── commands/
├── CREDITS.md                # auteurs et sources d'origine
└── README.md
```

---

## 📖 Tutos détaillés

### Claude Code : marketplace ou copie manuelle

**Option A - marketplace (recommandé)** : la commande `/plugin marketplace add` enregistre ce dépôt comme marketplace, puis `/plugin install <nom>@best-all-plugins` installe un plugin précis. `/plugin` ouvre le menu pour tout parcourir.

**Option B - copie manuelle** d'un skill précis :

```powershell
Copy-Item -Recurse "claude\plugins\<marketplace>\<plugin>\<version>\skills\<skill>" "$env:USERPROFILE\.claude\skills\"
```

### Codex

Le dossier `codex/plugins/` contient les plugins déjà installés sur ma machine. Colle-les dans `~/.codex/plugins/cache/` et redémarre Codex : il détecte les plugins au lancement.

### OpenCode

OpenCode lit trois dossiers de configuration :
- `~/.config/opencode/skills/<nom>/SKILL.md` - skills
- `~/.config/opencode/agents/*.md` - sous-agents
- `~/.config/opencode/commands/*.md` - commandes slash

Copie ce qui t'intéresse, redémarre OpenCode, c'est prêt.

---

## 🔌 Serveurs MCP et clés API

Certains plugins embarquent des serveurs MCP (`.mcp.json`). Ils marchent direct quand aucune clé n'est demandée ; sinon :

| Serveur | Variable nécessaire |
|---|---|
| perplexity | `PERPLEXITY_API_KEY` |
| pr-spec-analyzer | `GITHUB_TOKEN` |
| databricks-workspace-mcp | identifiants Databricks |
| slack | `SLACK_*` |

Les serveurs financiers (daloopa, morningstar, factset, pitchbook…) demandent une connexion OAuth à la première utilisation.

---

## ⚠️ Limites connues

- **`node_modules` non inclus** : si un plugin en a besoin, lance `npm install` dans son dossier.
- **Hooks** : uniquement fonctionnels dans Claude Code.
- **Commandes** : la syntaxe (`$ARGUMENTS`, frontmatter) dépend de l'outil.
- Certains skills supposent des outils précis (Git, Python, `npx`…). Vérifie leur `SKILL.md`.

---

## 🙏 Crédits

Tout ce contenu vient de marketplaces et d'auteurs tiers, je ne fais que l'archiver. Voir [CREDITS.md](CREDITS.md) - chaque plugin reste sous sa licence d'origine.
