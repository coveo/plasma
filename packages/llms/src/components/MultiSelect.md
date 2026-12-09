---
name: MultiSelect
description: Compact dropdown field for selecting multiple values from a predefined list.
---

# Guidelines

## Overview

The `MultiSelect` combines a searchable option list with removable pills for selected values.

It keeps larger multi-selection sets compact while supporting standard form labels, guidance, and validation.

## When to use

- Users choose multiple values from a known list, such as labels, product categories, or permissions.
- The option list is too long for a scannable checkbox or chip group, usually more than about six options.
- Search helps users find options quickly.

## When not to use

- For one selected value, use a `Select`.
- For a small set of two to four options that benefit from being visible at once, use `Checkbox.Group` or `Chip.Group`.
- For free-form values that aren't limited to a predefined list, use a `Collection`, which manages an array of similar grouped inputs.
- For a picker that needs a layout or behavior a field cannot express, use a `Combobox`.

## Best practices

- Turn on `searchable` for longer lists, usually more than about eight options, so users can filter by typing instead of scrolling.
- Make optional fields `clearable` so users can reset all selections at once.
- Set a useful width with `w` within layouts where the field would otherwise expand to its container and become too wide.
- Keep option labels short and easy to scan, so they work as pills without truncation. If options need descriptions or icons, use a custom `renderOption` or a different pattern.
- Always give the input a visible label, with the `label` prop or an external label connected through `aria-labelledby`.
- Use the `description` and `error` props for guidance and validation feedback, so they're rendered in accessible positions.

## Content guidelines

- Use a noun phrase for the label, such as **Assigned labels**, not **Select labels to assign**.
- Use an action-oriented placeholder, such as **Pick values** or **Select categories**.
- Write specific errors, such as **Select at least one category**, not **Invalid selection**.

# API reference

## Interaction notes

- Selected values appear as dismissible pills inside the input field.
- Clicking the input opens the dropdown; typing filters the list when `searchable` is enabled.
- Each pill has an individual remove button. The clear button (when `clearable` is enabled) removes all selections at once.
- The dropdown closes when the user clicks outside or presses Escape.
- The component is keyboard navigable: Tab focuses the input, arrow keys navigate options, Enter/Space toggles selection, Escape closes the dropdown, Backspace removes the last selected pill.

## Props

> Extends: `MultiSelectProps` from `@mantine/core`.

_No additional props beyond the Mantine base component._

Key props relevant to Plasma usage patterns:

**`data`** `string[] | {value: string; label: string}[] | {group: string; items: ...}[]` · required — The list of options users can choose from.

**`searchable`** `boolean` · optional · default: `false` — Allows users to filter options by typing in the input.

**`clearable`** `boolean` · optional · default: `false` — Shows a clear button to remove all selected values at once.

**`placeholder`** `string` · optional — Placeholder text shown when no values are selected.

**`label`** `string` · optional — Visible label for the input.

**`description`** `string` · optional — Helper text displayed below the label.

**`error`** `string` · optional — Validation error message displayed below the input.

**`required`** `boolean` · optional · default: `false` — Marks the field as required and shows a required indicator.

**`disabled`** `boolean` · optional · default: `false` — Disables the input.

**`readOnly`** `boolean` · optional · default: `false` — Makes the input read-only (selections cannot be changed).

## Usage

```tsx
import {MultiSelect} from '@coveord/plasma-mantine';

// Basic multi-select with search
function LabelAssignment() {
    return (
        <MultiSelect
            label="Assigned labels"
            placeholder="Pick values"
            data={['Bug', 'Feature', 'Enhancement', 'Documentation', 'Testing', 'Security', 'Performance']}
            searchable
            clearable
            w={300}
        />
    );
}

// Grouped options
function CategoryFilter() {
    return (
        <MultiSelect
            label="Categories"
            placeholder="Select categories"
            data={[
                {group: 'Fruits', items: ['Apple', 'Orange', 'Banana']},
                {group: 'Vegetables', items: ['Carrot', 'Broccoli']},
            ]}
            searchable
            clearable
        />
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
