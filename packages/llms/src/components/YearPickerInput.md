---
name: YearPickerInput
description: Form input that opens a year-grid popover for selecting one year, multiple years, or a year range.
---

# Guidelines

## Overview

The `YearPickerInput` collects year-level values without asking users for unnecessary month or day details.

It provides a structured grid for report years, milestones, and comparison periods, which prevents out-of-range entries and spares users from remembering which years are valid.

## When to use

- Users need a fiscal, calendar, graduation, or founding year, for example to filter or scope data.
- Users need a continuous span of years for reporting or comparison.
- A year grid is easier to scan than typing an unconstrained value.

## When not to use

- For a specific date, or when users must also specify a month or day, use a `DatePickerInput`.
- When the year is always the current year or is derived from other data, calculate it instead of asking users.
- For a small fixed set of years, use a `Select`. It is simpler and doesn't add a popover interaction.

## Best practices

- Use `default` for one year and `range` for a continuous span.
- Use `multiple` only for nonconsecutive years.
- Set `minDate` and `maxDate` when the domain limits valid years, such as no birth year in the future or no fiscal year before the company was founded.
- Always enable `clearable` for optional fields, so users can remove a selection.
- Always provide a visible label, with `label` or an element connected through `aria-labelledby`.
- Use `description` for supplementary guidance and `error` for validation feedback.

## Content guidelines

- Use a short noun phrase for the label, such as **Report year** or **Founding year**, not an instruction.
- Match the placeholder to the mode, such as **Pick a year** or **Pick a year range**.
- Explain the valid year or order in validation feedback, such as **End year must be after start year**, not a generic message such as **Invalid selection**.

# API reference

## Variants

`type` controls selection behaviour:

- `'default'` — single year.
- `'multiple'` — multiple individual years.
- `'range'` — contiguous year range with start and end.

## Interaction notes

- Clicking the input opens a popover showing a grid of years.
- In `type="range"` mode, the first click sets the start year and the second click sets the end year. Hovering previews the potential range.
- The clear button (when `clearable` is enabled) appears inside the input once a value is selected.
- Keyboard navigation within the popover uses arrow keys; Enter confirms, Escape closes.
- `required` adds a visual indicator and the `aria-required` attribute.

## Props

> Extends: `YearPickerInputProps` from `@mantine/dates`. No additional Plasma-specific props.

Key props relevant to Plasma usage patterns:

**`type`** `'default' | 'multiple' | 'range'` · optional · default: `'default'` — Controls whether one year, many years, or a year range can be selected.

**`clearable`** `boolean` · optional · default: `false` — Renders a clear button inside the input when a value is present.

**`placeholder`** `string` · optional — Hint text shown when no year is selected.

**`label`** `ReactNode` · optional — Visible field label rendered above the input.

**`description`** `ReactNode` · optional — Helper text rendered below the label.

**`error`** `ReactNode` · optional — Validation message rendered below the input in an error state.

**`required`** `boolean` · optional · default: `false` — Marks the field as required.

**`disabled`** `boolean` · optional · default: `false` — Prevents interaction and dims the field.

**`readOnly`** `boolean` · optional · default: `false` — Displays the value without allowing edits.

## Usage

```tsx
import {YearPickerInput} from '@coveord/plasma-mantine';

// Single year selection
function ReportYearField() {
    return <YearPickerInput label="Report year" placeholder="Pick a year" clearable />;
}

// Year range selection
function ComparisonRangeField() {
    return (
        <YearPickerInput type="range" label="Comparison period" placeholder="Pick a year range" clearable required />
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
