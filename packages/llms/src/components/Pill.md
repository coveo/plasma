---
name: Pill
description: Compact token that represents a selected value and can include a remove action.
---

# Guidelines

## Overview

`Pill` makes individual values distinct inside a multi-value input or tag list.

It is the building block for tag inputs, multiselect fields, and filter chips inside an input. It can show a remove button when users are allowed to remove that value.

## When to use

- Show selected values inside a `PillsInput` or multi-value field.
- Represent removable tags or tokens in a custom input, where each item is a discrete selection.

## When not to use

- For read-only status or category metadata outside an input, use a `Badge`.
- For choosing between options, use a `Chip` or `Select`.
- For a single selected value, use a simpler input control such as `Select` or `TextInput`.
- For navigation or action triggers, use a `Chip` or `Button`.
- For tags that need their own color or icon, use a `Badge` or `Chip`.

## Best practices

- Prefer `MultiSelect` over a hand-built `PillsInput` when users choose values from a known list.
- Show the remove button only when users can remove the value. Never show it in read-only or display-only contexts.
- Always connect `onRemove` when `withRemoveButton` is enabled, so the button isn't a no-op.
- Always give keyboard and screen reader users another way to remove a value. The remove button is hidden from assistive technologies and skipped by Tab, so an `aria-label` on it has no effect. `TagsInput` and `MultiSelect` remove the last value on Backspace; a custom `PillsInput` needs the same behavior.

## Content guidelines

- Use the selected value as the label.
- Keep labels short and avoid sentences.

# API reference

## Variants

`Pill` does not expose semantic variants. It inherits Mantine's theming and displays consistently as a neutral tag. For colour-coded tags, use `Badge`.

- Use `size="sm"` (the default) for inline use within `PillsInput`.
- Use `size="md"` when `Pill` is displayed outside of a dense input context.

## States

- **Default** — read-only token display
- **With remove button** — adds an `×` button the user can click to deselect the value

## Interaction notes

When `withRemoveButton` is set, clicking the `×` triggers the `onRemove` callback. The remove action SHOULD immediately remove the item from the selection and return focus to the surrounding input.

## Props

_No additional props beyond the Mantine base component._

> Extends: `PillProps` from `@mantine/core`. Refer to [Mantine Pill documentation](https://mantine.dev/core/pill/) for the full prop list.

Key props in practice:

- **`children`** `ReactNode` · required — The value label displayed inside the pill
- **`withRemoveButton`** `boolean` · optional · default: `false` — Shows the remove (`×`) button
- **`onRemove`** `() => void` · optional — Callback fired when the remove button is clicked
- **`size`** `'sm' | 'md'` · optional · default: `'sm'` — Controls the pill's overall size

## Usage

```tsx
import {Pill} from '@coveord/plasma-mantine';
import {useState} from 'react';

function TagList() {
    const [tags, setTags] = useState(['React', 'TypeScript', 'Python']);

    return (
        <div style={{display: 'flex', gap: 4, flexWrap: 'wrap'}}>
            {tags.map((tag) => (
                <Pill key={tag} withRemoveButton onRemove={() => setTags((prev) => prev.filter((t) => t !== tag))}>
                    {tag}
                </Pill>
            ))}
        </div>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
