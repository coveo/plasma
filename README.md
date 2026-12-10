# Plasma

[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/coveo/plasma/badge)](https://scorecard.dev/viewer/?uri=github.com/coveo/plasma)
[![TypeScript](https://img.shields.io/badge/TypeScript-ready-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
![module: ESM](https://img.shields.io/badge/module-ESM-F7DF1E)
[![linted with oxlint](https://img.shields.io/badge/linted%20with-oxlint-000?logo=oxc&logoColor=white)](https://oxc.rs)
[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)

Plasma is Coveo's design system used in Coveo Cloud Administration Console. It provides a Mantine-themed component library, design tokens, React icons, and documentation. All components and their documentation are available in [the demo page](https://plasma.coveo.com/).

## Usage

```bash
npm install @coveord/plasma-mantine @mantine/core @mantine/hooks react react-dom
```

Wrap your application with the `Plasmantine` provider — it applies the Plasma theme on top of Mantine, so you don't need a separate `MantineProvider`:

```tsx
import {Plasmantine} from '@coveord/plasma-mantine/plasmantine';
import '@mantine/core/styles.css';

function App() {
    return <Plasmantine>{/* your app */}</Plasmantine>;
}
```

> **Import invariant:** import from `@coveord/plasma-mantine` whatever it exports, even when Mantine docs were the reference source. Import from a Mantine package only what Plasma does not export, such as charts, the modals manager, `CodeHighlight` and `DatesProvider`.

Each package documents its own installation and usage in its README:

| Package                                                         | Purpose                                               |
| --------------------------------------------------------------- | ----------------------------------------------------- |
| [`@coveord/plasma-mantine`](packages/mantine/README.md)         | Mantine-themed component library (main package)       |
| [`@coveord/plasma-tokens`](packages/tokens/README.md)           | Design tokens (colors, typography, spacing, icons, …) |
| [`@coveord/plasma-react-icons`](packages/react-icons/README.md) | Plasma iconography as React components                |
| [`@coveord/plasma-llms`](packages/llms/README.md)               | LLM-friendly component documentation                  |
| [`@coveord/plasma-mcp-server`](packages/mcp-server/README.md)   | MCP server exposing Plasma docs to AI agents          |

## Compatibility

- **React** — requires React **19.2** or later (`react` and `react-dom`).
- **Mantine** — requires Mantine **9.4** or later (`@mantine/core` and `@mantine/hooks` are required peer dependencies). Optional Mantine packages (`@mantine/notifications`, `@mantine/dates`, `@mantine/form`, `@mantine/modals`, `@mantine/carousel`, `@mantine/code-highlight`) need the same version — install the ones you use.
- **TypeScript** — ships its own type declarations; no `@types` package needed.
- **Modules** — distributed as ES modules (`"type": "module"`); use a bundler or a Node.js version that supports ESM.

## AI Coding Agents

For the best agent experience, combine the [Plasma skill](https://plasma.coveo.com/plasma-skill.md) with both documentation MCP servers. They serve complementary purposes:

- **Plasma skill:** persistent setup, import, and documentation lookup conventions
- **Plasma MCP:** authoritative on-demand Plasma-specific props, sub-components, usage, and content guidelines
- **Mantine MCP:** on-demand fallback for re-exported components and inherited props

Use both the skill and MCP servers when the client supports them. The skill uses static [`@coveord/plasma-llms`](packages/llms/README.md) files only as a fallback when MCP is unavailable.

> **Import invariant:** import from `@coveord/plasma-mantine` whatever it exports, even when Mantine docs were the reference source. Import from a Mantine package only what Plasma does not export, such as charts, the modals manager, `CodeHighlight` and `DatesProvider`.

<details>
<summary><strong>Claude Code</strong></summary>

Install the [`coveo-frontend` plugin](packages/claude-plugin/README.md), which ships the Plasma skill, the DS check skill for prototypes, both documentation MCP servers, and a Playwright MCP server for DS check screenshots:

```
/plugin marketplace add coveo/ai-tools
/plugin install coveo-frontend@ai-tools
```

Or set them up by hand:

**Step 1: Install the Plasma skill.** Save the [Plasma skill](https://plasma.coveo.com/plasma-skill.md) as `~/.claude/skills/plasma/SKILL.md` so it is available in all your projects. Alternatively, save it as `.claude/skills/plasma/SKILL.md` in your project to share it with your team.

**Step 2: Configure the MCP servers.** Add both servers at the user scope so they are available in all your projects:

```bash
claude mcp add --scope user plasma -- npx -y @coveord/plasma-mcp-server
claude mcp add --scope user mantine -- npx -y @mantine/mcp-server
```

Alternatively, to share the setup with your team, add both servers to a project-scoped `.mcp.json` at your repository root and commit it:

```json
{
    "mcpServers": {
        "plasma": {
            "command": "npx",
            "args": ["-y", "@coveord/plasma-mcp-server"]
        },
        "mantine": {
            "command": "npx",
            "args": ["-y", "@mantine/mcp-server"]
        }
    }
}
```

Run `/mcp` inside Claude Code to verify both servers are connected.

</details>

<details>
<summary><strong>Opencode</strong></summary>

**Step 1: Install the Plasma skill.** Save the [Plasma skill](https://plasma.coveo.com/plasma-skill.md) as `.opencode/skills/plasma/SKILL.md` in your project.

**Step 2: Configure the MCP servers.** Add both servers to your [Opencode config](https://opencode.ai/docs/mcp-servers/) (`opencode.json` at your repository root, or `~/.config/opencode/opencode.json` for all projects):

```json
{
    "$schema": "https://opencode.ai/config.json",
    "mcp": {
        "plasma": {
            "type": "local",
            "command": ["npx", "-y", "@coveord/plasma-mcp-server"],
            "enabled": true
        },
        "mantine": {
            "type": "local",
            "command": ["npx", "-y", "@mantine/mcp-server"],
            "enabled": true
        }
    }
}
```

</details>

<details>
<summary><strong>GitHub Copilot CLI</strong></summary>

**Step 1: Install the Plasma skill.** Load it in the terminal:

```
/skill https://plasma.coveo.com/plasma-skill.md
```

**Step 2: Configure the MCP servers.** Add both servers from the terminal:

```bash
copilot mcp add plasma -- npx -y @coveord/plasma-mcp-server
copilot mcp add mantine -- npx -y @mantine/mcp-server
```

The CLI also reads shared workspace MCP configuration from `.mcp.json`.

</details>

<details>
<summary><strong>GitHub Copilot in VS Code (agent mode)</strong></summary>

**Step 1: Install the Plasma skill.** Save the [Plasma skill](https://plasma.coveo.com/plasma-skill.md) as `.github/skills/plasma/SKILL.md` in your project.

**Step 2: Configure the MCP servers.** Create `.vscode/mcp.json` in your project:

```json
{
    "servers": {
        "plasma": {
            "type": "stdio",
            "command": "npx",
            "args": ["-y", "@coveord/plasma-mcp-server"]
        },
        "mantine": {
            "type": "stdio",
            "command": "npx",
            "args": ["-y", "@mantine/mcp-server"]
        }
    }
}
```

</details>

<details>
<summary><strong>Kiro</strong></summary>

**Step 1: Install the Plasma skill.** Save the [Plasma skill](https://plasma.coveo.com/plasma-skill.md) as `~/.kiro/skills/plasma/SKILL.md` so it is available in all your projects. Alternatively, save it as `.kiro/skills/plasma/SKILL.md` in your project to share it with your team.

**Step 2: Configure the MCP servers.** Add both servers to `~/.kiro/settings/mcp.json` so they are available in all your projects. Alternatively, to share the setup with your team, add them to `.kiro/settings/mcp.json` in your project and commit it:

```json
{
    "mcpServers": {
        "plasma": {
            "command": "npx",
            "args": ["-y", "@coveord/plasma-mcp-server"]
        },
        "mantine": {
            "command": "npx",
            "args": ["-y", "@mantine/mcp-server"]
        }
    }
}
```

</details>

<details>
<summary><strong>Codex CLI</strong></summary>

**Step 1: Install the Plasma skill.** Save the [Plasma skill](https://plasma.coveo.com/plasma-skill.md) as `.agents/skills/plasma/SKILL.md` in your project.

**Step 2: Configure the MCP servers.** Add both servers to `~/.codex/config.toml` (global) or `.codex/config.toml` (project):

```toml
[mcp_servers.plasma]
command = "npx"
args = ["-y", "@coveord/plasma-mcp-server"]

[mcp_servers.mantine]
command = "npx"
args = ["-y", "@mantine/mcp-server"]
```

</details>

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to set up the repo, run the demo, test, and open a pull request. AI coding agents should read [AGENTS.md](AGENTS.md).

> `@coveord/plasma-style` and `@coveord/plasma-react` are in maintenance mode and live on the [`v53` branch](https://github.com/coveo/plasma/tree/v53).

See [CONTRIBUTING.md](CONTRIBUTING.md#writing-changesets) for the changeset format (title rules, per-bump requirements, and examples). You can scaffold a pre-filled changeset with `pnpm changeset:new` and check it with `pnpm changeset:validate`.

## License

All packages under this repository are distributed under [Apache 2.0 license](LICENSE).
