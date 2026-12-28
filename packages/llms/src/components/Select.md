---
name: Select
description: Compact input for choosing one value from a predefined list.
---

# Guidelines

## Overview

The `Select` presents mutually exclusive options in a dropdown when they don't all need to remain visible, which keeps the form compact.

It supports searchable and clearable experiences while preserving familiar form-field structure.

## When to use

- Users choose exactly one value from a predefined list.
- The list is too long or secondary to show as visible radio options.
- A selected value needs a read-only field presentation.

## When not to use

- When users can choose multiple values, use `Checkbox` for a few always-visible options or `MultiSelect` for a longer list.
- When a small, important option set needs to stay visible, use `Radio`.
- When options need descriptions or stronger comparison, use `RadioCard`.
- When the value is informational and doesn't need a field affordance, use plain text.
- When the picker needs a layout or behavior a field cannot express, use `Combobox`.

## Best practices

- Turn on search when users would otherwise scan a long list.
- Use `readOnly` when users need to review the selected value without editing it. Plasma gives it a distinct read-only style that stays legible.
- Use `disabled` only when the field is unavailable, not when the value is informational.
- Order options predictably and keep their labels easy to distinguish.

## Content guidelines

- Label the decision users are making.
- Use placeholder text to prompt a choice, not repeat the label.
- Keep option labels concise and parallel.

# API reference

## States

Important states include:

- empty
- selected
- opened
- disabled
- read-only
- error, when used inside validation

## Interaction notes

- `Select` MUST have `comboboxProps={{withinPortal: false}}` inside a `Popover.Dropdown`; otherwise a click on an option counts as an outside click and closes the popover.

## Props

_No additional props beyond the Mantine base component._

## Usage

```tsx
import {Select} from '@coveord/plasma-mantine';
import {useState} from 'react';

function Example() {
    const [value, setValue] = useState<string | null>('apple');

    return (
        <Select
            label="Favorite fruit"
            data={[
                {value: 'apple', label: 'Apple'},
                {value: 'orange', label: 'Orange'},
                {value: 'banana', label: 'Banana'},
            ]}
            value={value}
            onChange={setValue}
            placeholder="Pick a fruit"
        />
    );
}
```

When `readOnly` is set (and `disabled` is not), Plasma applies a distinct read-only visual style — use this instead of `disabled` when the value is informational and not interactive.

---

[Full Plasma documentation]({{BASE_URL}})
