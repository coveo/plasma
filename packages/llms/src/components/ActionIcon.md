---
name: ActionIcon
description: Icon-only button for compact, familiar actions.
---

# Guidelines

## Overview

The `ActionIcon` triggers an action without adding a visible text label. It works best in dense layouts and repeated item controls, such as tables, cards, and toolbars, where a full text button would add visual noise.

## When to use

- The action has a familiar, recognizable icon, such as edit, remove, copy, open, or refresh.
- Space is limited in a table, card, or toolbar, or the action repeats on every row or card.
- The action supports nearby content instead of carrying the main page task.

## When not to use

- For a primary, unfamiliar, or high-impact action, use a `Button` with a visible label.
- If the icon is ambiguous, use a text label.
- If users need to compare choices by reading command names, use buttons with visible labels.
- If many adjacent icons are difficult to distinguish, simplify or regroup the actions.
- Never replace an important text button with an icon-only action just to save space.

## Best practices

- Always give every icon-only action an accessible name that describes the action, with `aria-label` on the control or on the icon.
- Select emphasis through the Plasma sub-components shown in Usage.
- Use lower-emphasis sub-components for repeated row actions so they don't compete with page-level actions.
- Reserve destructive emphasis for actions that remove, delete, revoke, or otherwise negatively affect data.
- Explain why a disabled action is unavailable with `disabledTooltip`.
- Use `ActionIcon.Group` to group related icon actions visually.

# API reference

## Variants

- Ignore Mantine's `variant` values (`filled`, `light`, `outline`, `subtle`, `default`); always select emphasis through the Plasma sub-components below.
- Use `Primary` for the most important compact action in a local context.
- Use `Secondary`, `Tertiary`, or `Quaternary` as emphasis decreases.
- Use `DestructivePrimary` for the primary destructive action in a local context (e.g. the confirming delete in a toolbar or row).
- Use `DestructiveSecondary`, `DestructiveTertiary`, or `DestructiveQuaternary` as the destructive action's emphasis decreases — e.g. `DestructiveQuaternary` for a low-emphasis remove in a repeated row.

## Props

> Extends: `MantineActionIconProps`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`onClick`** `ClickHandler<HTMLButtonElement>` · optional · default: `undefined` — Handler executed on click. Supports standard, async, and parameterless handlers. Async handlers MAY be provided; the button shows a loading state while the promise resolves.
**`disabledTooltip`** `string` · optional · default: `undefined` — Tooltip message displayed when `disabled` is `true`.
**`disabledTooltipProps`** `Omit<TooltipProps, 'disabled' | 'label' | 'children'>` · optional · default: `undefined` — Additional tooltip props that MAY be set on the disabled button tooltip.

## Sub-components

Plasma provides pre-configured sub-components as convenience wrappers. You SHOULD use these over setting props manually.

- `ActionIcon.Group`
- `ActionIcon.Primary`
- `ActionIcon.Secondary`
- `ActionIcon.Tertiary`
- `ActionIcon.Quaternary`
- `ActionIcon.DestructivePrimary`
- `ActionIcon.DestructiveSecondary`
- `ActionIcon.DestructiveTertiary`
- `ActionIcon.DestructiveQuaternary`

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `ActionIcon.Props`
- `ActionIcon.StylesNames`
- `ActionIcon.CssVariables`
- `ActionIcon.Factory`
- `ActionIcon.{Primary, Secondary, Tertiary, Quaternary, DestructivePrimary, DestructiveSecondary, DestructiveTertiary, DestructiveQuaternary}.Props`

## Usage

```tsx
import {ActionIcon} from '@coveord/plasma-mantine';
import {IconTrash} from '@coveord/plasma-react-icons';

const removeItem = () => {};
const deleteItem = async () => {};

// Common pattern: use a sub-component for the intended emphasis.
<ActionIcon.Quaternary onClick={removeItem}>
    <IconTrash aria-label="Remove" />
</ActionIcon.Quaternary>;

// Async handlers automatically show a loading state while pending.
<ActionIcon.DestructivePrimary onClick={deleteItem}>
    <IconTrash aria-label="Delete" />
</ActionIcon.DestructivePrimary>;

// Disabled actions explain why they are unavailable. Hide actions the user doesn't have the privilege for.
<ActionIcon.Primary disabled disabledTooltip="This item is used by a pipeline. Remove it from the pipeline first.">
    <IconTrash aria-label="Remove" />
</ActionIcon.Primary>;
```

---

[Full Plasma documentation]({{BASE_URL}})
