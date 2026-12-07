---
name: plasma-component-docs
description: Write or update the Plasma component specs in `packages/llms/src/components/` and pattern specs in `packages/llms/src/patterns/`, the single source of guidance for both Storybook and AI tools. Use when adding a component or a pattern, changing a component's usage guidelines (when to use, best practices, content guidelines), writing or changing a pattern (an interaction pattern, a page template, an experience pattern), updating a spec after an API change, or auditing docs. Trigger phrases include "write docs for [Component]", "update the guidelines for [Component]", "update the LLM spec for [Component]", "add [Component] to llms", "document [Component]", "write a pattern for…", "add a guideline for when to…".
---

Write or update per-component Markdown specs in `packages/llms/src/components/<Name>.md`. Each spec is the single source of the component's documentation:

- Its `# Guidelines` section is rendered on the component's Storybook Docs page and served to agents.
- Its `# API reference` section is served to agents only (MCP server, `plasma.coveo.com/llms`, `llms-full.txt`).

Never write guidance in a Storybook MDX page; it would duplicate the spec. See [references/format.md](references/format.md) for the exact format, writing style and annotated example. For the Storybook page itself (stories, demo, controls), use the `storybook-component-docs` skill.

## Workflow

### 1. Gather sources

Read in parallel:

| Source                      | Path pattern                                        |
| --------------------------- | --------------------------------------------------- |
| Existing spec (if updating) | `packages/llms/src/components/<Name>.md`            |
| Component implementation    | `packages/mantine/src/components/<Name>/<Name>.tsx` |
| Storybook stories           | `packages/storybook/src/**/<Name>.stories.tsx`      |
| Storybook page              | `packages/storybook/src/components/**/<Name>.mdx`   |
| Tests                       | Co-located `*.spec.ts(x)` files                     |
| Writing guidance            | `packages/llms/src/content/WritingMechanics.md`     |

Use `grep`/`glob` to locate files when the exact path is unknown.

### 2. Extract what matters

From the component source, identify:

- **Plasma-specific props**: props defined in the Plasma wrapper (not inherited from Mantine). Include prop name, type, required flag, default, and JSDoc description.
- **Sub-components**: static properties assigned to the component (e.g. `Button.Primary`, `Table.Header`).
- **Extends**: if the component extends a Mantine base, note it in the Props section header (see format).
- **Behavior** that guidance depends on: loading, disabled, selection, keyboard and focus handling.

From stories, extract:

- **Usage examples**: the most common real-world snippet(s); see [references/format.md](references/format.md) for the Usage section rules.

### 3. Write the spec

Follow [references/format.md](references/format.md) exactly. Key rules:

- YAML frontmatter `description` must be one sentence (used in `llms.txt` and under the Storybook page title).
- `# Guidelines` comes first, with `## Overview`, `## When to use`, `## When not to use`, `## Best practices`, and `## Content guidelines` when the component shows user-facing copy.
- Write `# Guidelines` for people: plain language, complete sentences, **Always**/**Never** for hard rules, no RFC 2119 keywords, no em dashes, every component name and code fragment in backticks.
- `# API reference` follows, with RFC 2119 keywords for requirements.
- Omit the Props table entirely if no Plasma-specific props exist; use the `_No additional props_` shorthand instead.
- End every file with `[Full Plasma documentation]({{BASE_URL}})`. Use the literal placeholder `{{BASE_URL}}`; it is substituted at build time.

### 4. Check both outputs

```bash
pnpm turbo run build --filter=@coveord/plasma-mcp-server
pnpm component-docs:check
pnpm --filter @coveord/plasma-storybook build
```

The first rebuilds `packages/llms/dist/` and the MCP server's bundled data from the specs. `component-docs:check` verifies every spec has the required sections and that no Storybook page hand-writes guidance. The Storybook build catches rendering errors on the Docs page.

If the component has a Storybook page, open its Docs tab and check that the guidelines render.

### 5. Add a changeset

Spec changes are releasable changes to `@coveord/plasma-llms`. Use the `changesets-author` skill.

## Pattern specs

A pattern spec (`packages/llms/src/patterns/<Name>.md`) follows the same loop with a different format: see [references/patterns.md](references/patterns.md). In short:

- `## Summary`, `## When to use`, `## When not to use`, then `## Rules` (interaction patterns) or the kind's own sections, then `## Common anti-patterns`.
- A new pattern also needs its Storybook page in `packages/storybook/src/patterns/<kind>/` and its title in the `storySort` order in `packages/storybook/.storybook/preview.tsx`.
- When the pattern changes how a component is used, add a cross-reference in that component's spec and fix any example that contradicts the pattern, in the same PR.
- `pnpm component-docs:check` doesn't check patterns. Run `pnpm --filter @coveord/plasma-llms build` and open the pattern's Storybook page to check it.
