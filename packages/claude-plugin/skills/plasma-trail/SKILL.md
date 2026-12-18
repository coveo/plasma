---
name: plasma-trail
description: Show or share the Plasma prompt trail of the current branch, the prompts, tool calls and replies that produced a prototype or a change, recorded on this machine by the coveo-frontend plugin. Use when someone asks to "show my prompt trail", "share how I built this", "add my prompts to the PR", "what did I ask Claude on this branch", "/plasma-trail", or wants to know which Plasma MCP calls a design relied on. Shares nothing unless the author says where.
---

# Plasma prompt trail

The coveo-frontend plugin records each Claude Code session on this machine: every prompt, every tool call (Plasma and Mantine MCP calls with their arguments and a short excerpt of what came back), every failed call with its error, and the final reply of each turn. One file per repo and branch, under `~/.claude/plasma-trail` (or `PLASMA_TRAIL_DIR`). Nothing is sent anywhere.

The trail is for the author. They share it, when they choose to, so the people reviewing their work can see how it was made and the design system team can see where the Plasma docs and MCP help or fall short.

## Workflow

1. **Render.** Run the renderer from this skill's folder, in the project folder:

    ```bash
    node "<this skill's folder>/scripts/render.mjs"
    ```

    Options: `--branch <name>` and `--repo <name>` for another trail, `--session <id>` for one session, `--format json` for raw data, `--list` to see every recorded trail.

2. **Show it.** Give the author the summary line and the counts (prompts, Plasma/Mantine MCP calls, empty or failed results, turns that edited UI without an MCP call), then ask what they want to do with it.

3. **Share only where the author says.** The output is a collapsed `<details>` block, ready for:
    1. **The PR description.** Show the block, then the full new description, and ask before running `gh pr edit`. Append the block; never replace the author's text.
    2. **A file in the work**, such as `PROMPT-TRAIL.md` next to the prototype. Write it only at the path the author names.
    3. **Just reading it** in the conversation.

    Before sharing, offer to drop any prompt the author doesn't want others to see: re-render with `--session`, or remove the lines from the Markdown before it goes out. Never send a trail anywhere else, and never share another person's trail.

## Turning it off or deleting it

- `PLASMA_TRAIL=off` in the environment (or in `env` of `.claude/settings.local.json`) stops recording.
- Deleting a file under `~/.claude/plasma-trail` deletes that branch's trail. Ask before deleting anything.
