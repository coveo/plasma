---
name: Chip
description: Compact pill-shaped control for selecting one or more short options.
---

# Guidelines

## Overview

The `Chip` keeps a small choice set visible while giving each option less visual weight than a standard form field.

Use `Chip.Group` to manage related chips as one single-select or multi-select choice set.

## When to use

- Users choose from a small set of short options.
- All choices fit comfortably in the available space.
- The selection needs less emphasis than a standard form field.

## When not to use

- For long or searchable lists, use a `Select` when only one option can be chosen or a `MultiSelect` when users pick several.
- For choices that need labels, descriptions, or standard form behavior, use a `Checkbox` or `Radio`.
- For a primary form field that needs stronger labeling or validation, use a standard form field.
- For non-interactive labels or metadata, use a `Badge`. Never use chips as decorative tags that users can't select.

## Best practices

- Group related choices with `Chip.Group`, and never mix unrelated choices in one group.
- Make the single-select or multi-select behavior clear from the surrounding context.
- Avoid chip sets that wrap across many lines or compete with primary actions.

## Content guidelines

- Keep labels short enough to remain on one line. If a label wraps or needs an explanation, use another control.
- Use parallel terms that users can compare quickly.
- Give the group a label that explains what the choices control.

# API reference

## States

Important states include:

- selected
- unselected
- disabled
- grouped single-selection or multiple-selection

## Props

_No additional props beyond the Mantine base component. The `variant` prop is stripped and has no effect._

## Sub-components

Plasma provides pre-configured sub-components as convenience wrappers. You SHOULD use these over setting props manually.

- `Chip.Group`

## Usage

```tsx
import {Chip} from '@coveord/plasma-mantine';

function Example() {
    return (
        <Chip.Group multiple defaultValue={['react']}>
            <Chip value="react">React</Chip>
            <Chip value="vue">Vue</Chip>
            <Chip value="angular">Angular</Chip>
        </Chip.Group>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
