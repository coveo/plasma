---
name: MonthPickerInput
description: Form input that opens a calendar popover for selecting a single month, multiple months, or a month range.
---

# Guidelines

## Overview

The `MonthPickerInput` collects month-level values without requiring users to choose an unnecessary day or type a date format. Because users never type the value, it avoids format ambiguity and invalid-date errors.

It supports single, multiple, and range selection for reporting periods, billing cycles, and other month-based workflows. Choosing a month is less granular and less demanding than choosing a specific date.

## When to use

- Users need a reporting, billing, or planning month.
- Users need a continuous range of months, such as a subscription period or a fiscal window.
- Users need several specific, nonconsecutive months.

## When not to use

- For day-level precision, use a `DatePickerInput`.
- For year-level precision, use a `YearPickerInput`.
- For a small fixed set of months, use a `Select`, a `MultiSelect`, or checkboxes with month options.

## Best practices

- Use `type="default"` for one month, such as a report month, and `type="range"` for a continuous period, such as a filter over months.
- Use `type="multiple"` only when users genuinely need nonconsecutive months. This need is rare, so confirm it before you choose this mode.
- Limit the available period with `minDate` and `maxDate` when the workflow has known boundaries.
- Always enable `clearable` for optional fields, so users can remove a value without workarounds.
- Always give the input a visible label, with the `label` prop or an external label connected through `aria-labelledby`.
- Use the `description` and `error` props for guidance and validation feedback, so they're rendered in accessible positions.

## Content guidelines

- Use a short noun phrase for the label, such as **Report month** or **Billing period**, not **Select a report month**.
- Match the placeholder to the mode, such as **Pick a month** or **Pick a month range**.
- Explain how to correct an invalid range instead of using a generic error, such as **End month must be after start month** rather than **Invalid selection**.

# API reference

## Variants

**`type`** controls selection behaviour:

- `'default'` — single month selection.
- `'multiple'` — multiple individual months.
- `'range'` — continuous month range with start and end.

## Interaction notes

- The popover opens when the user focuses or clicks the input.
- In `type="range"` mode, the first click sets the start month and the second click sets the end month.
- When `clearable` is enabled, a clear button appears inside the input when a value is set.
- The popover calendar is keyboard-navigable: arrow keys move between months, Enter confirms selection, Escape closes the popover.

## Props

> Extends: `MonthPickerInputProps` from `@mantine/dates`.

_No additional props beyond the Mantine base component._

Key props relevant to Plasma usage patterns:

**`type`** `'default' | 'multiple' | 'range'` · optional · default: `'default'` — Controls selection mode.

**`clearable`** `boolean` · optional · default: `false` — Shows a clear button inside the input when a value is present.

**`placeholder`** `string` · optional — Placeholder text shown when no month is selected.

**`label`** `string` · optional — Visible label for the input.

**`description`** `string` · optional — Helper text displayed below the label.

**`error`** `string` · optional — Validation error message displayed below the input.

**`required`** `boolean` · optional · default: `false` — Marks the field as required and shows a required indicator.

**`disabled`** `boolean` · optional · default: `false` — Disables the input.

**`readOnly`** `boolean` · optional · default: `false` — Makes the input read-only.

## Usage

```tsx
import {MonthPickerInput} from '@coveord/plasma-mantine';

// Single month selection
function ReportMonthPicker() {
    return <MonthPickerInput label="Report month" placeholder="Pick a month" clearable />;
}

// Month range selection
function BillingPeriodPicker() {
    return <MonthPickerInput type="range" label="Billing period" placeholder="Pick a month range" clearable required />;
}
```

---

[Full Plasma documentation]({{BASE_URL}})
