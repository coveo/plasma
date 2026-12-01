---
name: Radio
description: Single-selection control for choosing exactly one option from a small, visible set.
---

# Guidelines

## Overview

`Radio` keeps mutually exclusive options visible so users can compare them before choosing, which reduces errors in high-stakes selections.

Use `Radio.Group` to provide shared labeling, validation, value management, and keyboard navigation.

## When to use

- Users choose one value from a small, fixed set, typically two to six options.
- Every option should remain visible for comparison.
- Options are simple enough to describe with short labels.

## When not to use

- Use `Checkbox` when users can choose multiple options.
- Use `Select` for a longer list, beyond about six to eight options, that does not need to remain visible.
- Use `RadioCard` when each option needs a description, an icon, supporting content, or stronger emphasis.
- Use `Switch` or `Checkbox` for one setting that turns on or off.
- For settings that take effect immediately without a submit action, use `SegmentedControl` or `Switch`.

## Best practices

- Always put radio items inside `Radio.Group` for group semantics, label association, and keyboard navigation.
- Label both the group decision and every option. Never use icon-only radios.
- Use a horizontal layout for a few short labels and a vertical layout for longer labels or more options.
- Apply required state and validation to the group, not individual items.
- Use `readOnly` on the items when the current selection should be visible but not editable.
- Never pre-select more than one option in a group.

## Content guidelines

- Name the decision in the group label, such as **Notification frequency**, not the concept, such as **Notifications**.
- Keep option labels short, parallel, and in sentence case.
- Avoid double negatives and technical jargon.

# API reference

## States

- unchecked
- checked
- disabled (whole group or individual item)
- read-only
- error (applied via `Radio.Group` validation)

## Interaction notes

- `Radio.Group` MUST have a `label`, or an `aria-label` when no visible label fits.
- Within a `Radio.Group`, keyboard users move between options with the arrow keys.

## Props

_No additional props beyond the Mantine base component._

> Extends: `RadioProps` and `RadioGroupProps` from `@mantine/core`. `Radio.Group` is the sub-component for grouping. Refer to Mantine documentation for all available props.

## Sub-components

- `Radio.Group` — wraps multiple `Radio` items, providing a shared `value`, label, description, and error.

## Usage

```tsx
import {Group, Radio} from '@coveord/plasma-mantine';
import {useState} from 'react';

function Example() {
    const [value, setValue] = useState<string>('1');

    return (
        <Radio.Group
            label="Preferred contact method"
            description="We will only use this for account alerts."
            value={value}
            onChange={setValue}
            required
        >
            <Group mt="xs">
                <Radio value="1" label="Email" />
                <Radio value="2" label="SMS" />
                <Radio value="3" label="Phone" />
            </Group>
        </Radio.Group>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
