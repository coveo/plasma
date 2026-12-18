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
- **`plasma-trail` skill and prompt trail hooks**: record each session's prompts, tool calls and replies on your machine, so you can share how a prototype or change was made. See [Prompt trail](#prompt-trail).
- **`playwright` MCP server** ([`@playwright/mcp`](https://github.com/microsoft/playwright-mcp)): drives a hidden Chrome window the `ds-check` skill uses to screenshot each component. Chrome only opens when a DS check takes screenshots.

## Prompt trail

The plugin keeps a trail of each Claude Code session, so whoever reviews a prototype or a change can see the prompts behind it, and the design system team can see where the Plasma docs and MCP server help or fall short.

- **What it records**: every prompt, every tool call (name and arguments; written file content is replaced by its size) and failed call with its error, a short excerpt of each MCP result with a flag when it came back empty, and the final reply of each turn with its model. Recording runs in the background, so it doesn't slow a turn down.
- **Where**: on your machine only, one file per repo and branch under `~/.claude/plasma-trail` (`PLASMA_TRAIL_DIR` to change it). Nothing is sent anywhere.
- **Sharing**: run `/plasma-trail` to see the trail of your current branch and, if you want, add it to your PR description or save it next to your work. You choose what goes out.
- **Turning it off**: set `PLASMA_TRAIL=off`, for example in `env` of `.claude/settings.local.json`. Delete a branch's file to delete its trail.

A line at the start of each session reminds you that the trail is on.

## Example prompts

- "Add a settings page with a form using Plasma"
- "What props does the Modal component accept?"
- "Rewrite this error message to follow Plasma's content guidelines"
- "Run a DS check on my prototype branch"
