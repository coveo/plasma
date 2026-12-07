# Pattern spec format

A pattern spec lives in `packages/llms/src/patterns/<Name>.md`. It is the single source for the pattern's Storybook page and for agents (`llms.txt`, `{{BASE_URL}}/llms/patterns/<Name>.md`, the MCP server's `get_pattern`).

There are three kinds:

| Kind                | Storybook folder                                        | Example                                            |
| ------------------- | ------------------------------------------------------- | -------------------------------------------------- |
| Experience pattern  | `packages/storybook/src/patterns/experiences/`          | `ManageResources.md`                               |
| Page template       | `packages/storybook/src/patterns/page-templates/`       | `DetailPage.md`, `FormPage.md`                     |
| Interaction pattern | `packages/storybook/src/patterns/interaction-patterns/` | `HideOrDisableAnAction.md`, `NavigateWithLinks.md` |

Read one or two specs of the same kind before writing, and match their sections.

## File structure

```md
---
name: Hide or disable an action
description: One sentence on what the pattern decides or covers, and when to use something else instead.
---

# Hide or disable an action

## Summary ← REQUIRED, two or three sentences

## <Decision table> ← optional, before When to use (see below)

## When to use ← REQUIRED

## When not to use ← REQUIRED, each bullet names what to use instead

## Rules ← REQUIRED for interaction patterns

## Common anti-patterns ← REQUIRED

## Related ← links to other specs, when there are any

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-<slug>--docs)
```

- `name` is the page title in sentence case. The Storybook page id is `patterns-` plus `name` in kebab case, and the footer link uses it.
- Sections before `## When to use` render above the page's wireframe (`PatternIntro`). `## When to use` and everything after render below it (`PatternGuidelines`). Put a decision table that frames the whole pattern, such as "The three states", before `## When to use`.
- Page templates and experience patterns use their own middle sections (`## Interaction patterns`, `## How it unfolds`, `## Choosing a page template`, `## Steps`) instead of `## Rules`. Keep the first and last sections the same.
- Link to another pattern with `{{BASE_URL}}/llms/patterns/<Name>.md`. The Storybook page rewrites these links to the pattern's page.

## Rules section

- One bullet per rule. Start with the rule in bold as a short imperative sentence, then explain it in one to three sentences: `- **Hide what the user isn't allowed to do.** Never show...`
- Give one concrete example per rule, using real product names in bold (**Rescan**, **Set as default**). One example is enough; don't list several.
- Cover the edge where two rules meet ("A missing privilege wins.") and what's left behind ("Remove what's left empty.").
- Don't ask for visible text on the page for rare cases. Prefer a tooltip, or a reason that is already on the page.

## Common anti-patterns

One bullet per mistake, describing what the user sees, not the rule it breaks: "A disabled action with no tooltip and no reason visible nearby."

## Wire it into Storybook

A new pattern needs:

1. A page in the right folder, named like the spec:

    ```mdx
    import {Meta} from '@storybook/addon-docs/blocks';
    import {PatternGuidelines, PatternIntro} from '../../../.storybook/PatternSpec';

    <Meta title="Patterns/Interaction patterns/Leave with unsaved changes" id="patterns-leave-with-unsaved-changes" />

    # Leave with unsaved changes

    <PatternIntro of="LeaveWithUnsavedChanges" />

    <PatternGuidelines of="LeaveWithUnsavedChanges" />
    ```

    Add a wireframe or examples between the two parts when they help.

2. Its title in the `storySort` order in `packages/storybook/.storybook/preview.tsx`, under its kind.

## Cross-reference the components

A pattern often changes how a component should be used. In the same PR, add a one-line pointer in each affected component spec's `## Best practices`, and align that spec's examples with the pattern:

- `Modal.md`: "When the user closes a modal with unsaved changes, follow the Leave with unsaved changes pattern."
- `Button.md`: "Hide actions the user doesn't have the privilege for instead of disabling them."

Search the component specs for examples the pattern now contradicts, such as a disabled tooltip that says "You do not have sufficient privileges", and fix them too.

## Writing style

Same as component guidelines (see [format.md](format.md)): plain language, complete sentences, **Always**/**Never** for hard rules, no RFC 2119 keywords, no em dashes, UI labels in bold.
