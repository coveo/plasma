# coveo-frontend

Claude Code plugin that sets up Plasma for coding agents in one install: the [Plasma skill](skills/plasma/SKILL.md), the [DS check skill](skills/ds-check/SKILL.md), plus the Plasma, Mantine and Playwright MCP servers.

For other agents, or to set things up by hand, see the [AI Coding Agents guide](https://github.com/coveo/plasma#ai-coding-agents).

## Install

```text
/plugin marketplace add coveo/ai-tools
/plugin install coveo-frontend@ai-tools
```

The MCP servers run through `npx`, so you need Node.js. The Playwright server, used only for DS check screenshots, also needs Google Chrome. Run `/mcp` to check they're connected.

## What you get

- **`plasma` skill**: loads by itself when you work with `@coveord/plasma-mantine`. Covers setup, imports, patterns, content guidelines and design tokens.
- **`ds-check` skill**: checks a prototype branch against Plasma and writes a coverage report: which components are covered, which need to evolve, and which are new. Also checks copy, patterns and design tokens. Report only; it never changes the prototype.
- **`plasma` MCP server** ([`@coveord/plasma-mcp-server`](../mcp-server/README.md)): Plasma component docs, patterns, content guidelines and foundations.
- **`mantine` MCP server** (`@mantine/mcp-server`): Mantine docs, the fallback when Plasma doesn't document a component.
- **`playwright` MCP server** ([`@playwright/mcp`](https://github.com/microsoft/playwright-mcp)): drives a hidden Chrome window the `ds-check` skill uses to screenshot each component. Chrome only opens when a DS check takes screenshots.

## Run a DS check without interruptions

A DS check runs many small commands: `git` to find what the branch changed, the Plasma docs, the dev server and a hidden browser for screenshots. By default Claude Code asks before each kind, so the check stops and waits for you. To answer once and let it run, add these rules to `.claude/settings.local.json` in the prototype repo. That file is yours only and isn't committed.

```json
{
    "permissions": {
        "allow": [
            "mcp__plugin_coveo-frontend_plasma__*",
            "mcp__plugin_coveo-frontend_mantine__*",
            "mcp__plugin_coveo-frontend_playwright__*",
            "Bash(git rev-parse *)",
            "Bash(git symbolic-ref *)",
            "Bash(git merge-base *)",
            "Bash(git diff *)",
            "Bash(git ls-files *)",
            "Bash(git status *)",
            "Bash(git check-ignore *)",
            "Bash(date *)",
            "Bash(pnpm dev *)",
            "Bash(curl -sI http://localhost:*)",
            "Bash(rm -rf .playwright-mcp)",
            "Edit(/ds-check-reports/**)"
        ]
    }
}
```

What these allow: reading the Plasma and Mantine docs, driving the hidden browser, read-only `git` commands, starting the dev server (change `pnpm dev` if your repo uses another command), checking that it responds, writing the report under `ds-check-reports/`, and deleting the browser's leftover folder. Nothing here lets the check change your prototype.

The check still asks its own questions once, at the start: whether it can take screenshots, and where your admin-ui copy is if it can't find one. If your admin-ui copy is outside the prototype repo, add `"Read(~/path/to/admin-ui/**)"` so reading it doesn't ask either. Claude Code may still ask about a command this list doesn't cover; choose "Yes, and don't ask again" and it's saved to the same file.

## Example prompts

- "Add a settings page with a form using Plasma"
- "What props does the Modal component accept?"
- "Rewrite this error message to follow Plasma's content guidelines"
- "Run a DS check on my prototype branch"
