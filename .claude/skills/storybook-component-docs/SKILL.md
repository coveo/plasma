---
name: storybook-component-docs
description: Create or update the Storybook Docs page of a Plasma component — the MDX shell, the representative story, and its controls. Use when adding a component page, fixing a demo or its controls, or adding a component-specific demo section. The page's description, overview and guidelines are rendered from the component spec in packages/llms/src/components; change those with the plasma-component-docs skill, never in MDX.
---

# Storybook component documentation

Create or update component pages under `packages/storybook/src/components/`. For a pattern page under `packages/storybook/src/patterns/`, use the `plasma-pattern-docs` skill instead.

A component page is a thin shell. Its description, Overview and Guidelines come from the component spec `packages/llms/src/components/<Name>.md`, rendered by the `ComponentIntro` and `ComponentGuidelines` blocks in `packages/storybook/.storybook/ComponentSpec.tsx`. This skill owns what the spec can't hold: the story, the Canvas demo and the Controls.

To change what the page says, edit the spec with the `plasma-component-docs` skill. Never write guidance in MDX; `pnpm component-docs:check` fails on a hand-written `## Guidelines` or any of its standard sections (`## Deprecation`, `## Overview`, `## When to use`, `## When not to use`, `## Best practices`, `## Content guidelines`).

See [references/page-structure.md](references/page-structure.md) for the canonical page shape.
See [references/mdx-patterns.md](references/mdx-patterns.md) for Storybook MDX patterns and troubleshooting.
Read [references/arg-types.md](references/arg-types.md) whenever a page exposes or changes Controls.
Complete [references/validation-checklist.md](references/validation-checklist.md) before reporting the work as done.

## Scope

This skill can:

- Create a missing component MDX page beside its story.
- Create or adjust a story when the page needs a representative demo or useful controls.
- Add a component-specific demo section, such as a second Canvas for an important sub-component.

This skill does not:

- Write descriptions, overviews, or guidelines in MDX. Those live in the spec.
- Copy API references, prop inventories, namespace aliases, or generated examples into Storybook.
- Edit component implementation unless the user expands the task beyond documentation.
- Commit, push, or open a pull request unless the user explicitly requests it.

## Workflow

### 1. Check repository state

1. Read `AGENTS.md`.
2. Run `git branch --show-current` and `git status --short`.
3. Treat all existing changes and untracked files as user-owned work.
4. Never edit on `master`. If a branch is needed, follow the Jira-based naming convention in `AGENTS.md`.
5. Do not switch branches when uncommitted work could be overwritten. Ask the user first.

### 2. Locate the component sources

For `<ComponentName>`, find and read in parallel when possible:

| Source            | Path pattern                                                       |
| ----------------- | ------------------------------------------------------------------ |
| Storybook page    | `packages/storybook/src/components/**/<ComponentName>.mdx`         |
| Storybook stories | `packages/storybook/src/components/**/<ComponentName>.stories.tsx` |
| Component spec    | `packages/llms/src/components/<ComponentName>.md`                  |
| Implementation    | `packages/mantine/src/**/<ComponentName>.tsx`                      |
| Tests             | Relevant co-located `*.spec.ts(x)` files                           |

If the spec is missing or has no `# Guidelines` section, write it first with the `plasma-component-docs` skill; the page can't render without it.

### 3. Prepare a representative story

Reuse an existing story whenever possible.
If no story adequately demonstrates the component, create or update one using nearby stories as the pattern.

When editing stories:

- Preserve valid exports and examples.
- Demonstrate the normal component experience rather than every edge case.
- Expose controls only for meaningful user-facing or developer-facing choices.
- Give every exposed arg type a clear description, documented type, and correct default.
- Keep control values and options compatible with the story argument type.
- Distinguish component defaults from initial values set only for the demo.
- Name adapter-only arguments clearly and document their story types and defaults.
- Do not fabricate args solely to make the Controls block nonempty.
- Import Plasma components from `@coveord/plasma-mantine`.
- Verify behavior against the implementation and relevant tests.

Follow [references/arg-types.md](references/arg-types.md) for the required `argTypes` structure and source rules.

### 4. Create or update the MDX page

1. Place `<ComponentName>.mdx` beside `<ComponentName>.stories.tsx`.
2. Follow the template in [references/page-structure.md](references/page-structure.md): `Meta`, H1, `<ComponentIntro of="<Name>" />`, `## Usage` with Canvas and Controls, then `<ComponentGuidelines of="<Name>" />`.
3. The `of` value is the spec's file name without `.md`.
4. When updating, preserve accurate custom demo sections between Usage and Guidelines.

### 5. Format and validate

1. Format intended files with oxfmt.
2. Run `pnpm fmt:check` and `pnpm component-docs:check` from the repository root.
3. Run `pnpm --filter @coveord/plasma-storybook build`.
4. If a story changed, run `pnpm --filter @coveord/plasma-storybook lint` and verify each exposed arg type in the generated Controls table.
5. Open the component's Docs tab and check that the intro, demo and guidelines render.
6. Run `git diff --check` and inspect the final diff for unexpected changes.

Use command exit status to determine whether a build passed.

### 6. Report the result

Report the pages and stories created or updated, the validation commands and outcomes, and any gap in the spec that the page exposed.

Do not commit, push, or open a pull request without an explicit user request.
