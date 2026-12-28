---
name: Checkbox
description: Boolean selection control for choosing any number of visible options or confirming an optional commitment.
---

# Guidelines

## Overview

The `Checkbox` keeps choices visible so users can compare and select none, one, or many options. It works best when the list stays short enough to scan comfortably.

Use `Checkbox.Group` when related checkboxes form one field or choice set.

## When to use

- Users can choose any number of options from a visible set.
- A short list benefits from direct comparison.
- Users need to accept or request an optional commitment, with a stand-alone checkbox.

## When not to use

- For mutually exclusive choices, use a `Radio` or `SegmentedControl`.
- For a persistent binary setting, or a choice between view modes or display states that applies immediately, use a `Switch` or another toggle-like control.
- For a long list where scanning individual options becomes inefficient, use a searchable `MultiSelect`.

## Best practices

- Group related choices with `Checkbox.Group` and provide a group label, so they behave and read as a set.
- Avoid showing more than about 8 checkboxes together, unless there is a strong reason to keep the full list visible.
- Always give every checkbox a clear, programmatically associated label.
- Use the indeterminate state only for a real partial selection, such as a parent option when some but not all of its items are checked.
- Arrange grouped checkboxes in a single row or stacked vertically, based on how many there are and the space available. Stack longer labels vertically to make the set easier to scan.
- Always make sure keyboard users can move through and toggle the options predictably.

## Content guidelines

- Keep option labels short, distinct, parallel, and consistent across a group.
- Describe the selected outcome in a stand-alone checkbox label.
- Name the option category in a group label instead of repeating an instruction.

# API reference

## States

Important states include:

- unchecked
- checked
- indeterminate
- disabled
- read-only, when provided by the consumer

## Props

_No additional props beyond the Mantine base component._

## Sub-components

Plasma re-exports Mantine's grouped checkbox API.

- `Checkbox.Group`

## Usage

```tsx
import {Checkbox, Group} from '@coveord/plasma-mantine';

// Stand-alone checkbox
<Checkbox label="Send me a text notification" />;

// Grouped options
<Checkbox.Group label="Options">
    <Group mt="xs">
        <Checkbox value="1" label="Option 1" />
        <Checkbox value="2" label="Option 2" />
        <Checkbox value="3" label="Option 3" />
    </Group>
</Checkbox.Group>;

// Indeterminate state when a parent option is only partially selected
<Checkbox label="Select all" indeterminate />;
```

---

[Full Plasma documentation]({{BASE_URL}})
