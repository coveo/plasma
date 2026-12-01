---
name: DatePickerInput
description: Calendar input for selecting one date, multiple dates, or a continuous date range.
---

# Guidelines

## Overview

The `DatePickerInput` lets users select calendar dates without entering a date format manually, so they don't risk typing the wrong format.

It supports common date shortcuts, constrained date ranges, and different selection modes in the same familiar input pattern.

## When to use

- Users need to select a specific calendar date, such as an event date or a due date.
- Users need several individual dates or a continuous date range, such as a report period or a filter interval.
- Common date or range presets, such as **Today** or **Last 7 days**, can make repeated selections faster.

## When not to use

- For month-level selection, use a `MonthPickerInput`.
- For year-level selection, use a `YearPickerInput`.
- For a small set of relative periods that never requires exact dates, use a `Select` with predefined options.

## Best practices

- Match `type` to the task: `default` for one date, `multiple` for separate dates, and `range` for an interval.
- Show two months in range mode with `numberOfColumns={2}` when comparing adjacent dates helps users complete the selection. Add `columnsToScroll={1}` so users can step one month at a time while keeping the two-month view.
- Never set `numberOfColumns` without `type="range"`; the multi-column layout only helps when selecting a range.
- Limit selectable dates with `minDate` and `maxDate` when the domain has clear boundaries.
- Always enable `clearable` for optional fields so users can remove a selection.
- Offer presets only for frequently used dates or ranges.
- Always give the input a visible label, with `label` or an external label connected through `aria-labelledby`.
- Use `description` for supplementary information and `error` for validation feedback, so they render in accessible positions relative to the input.

## Content guidelines

- Use a short noun phrase for the label, such as **Due date** or **Report period**, not an instruction such as **Select a start date**.
- Use placeholder text that reflects the selection mode, such as **Pick a date** or **Pick a date range**.
- Explain how to correct an invalid selection, such as **End date must be after start date**, not a vague message such as **Invalid date**.

# API reference

## Interaction notes

- The calendar popover opens when the user focuses or clicks the input.
- The calendar popover is keyboard-navigable: arrow keys move between days, Enter confirms selection, Escape closes the popover.
- In `type="range"` mode, the first click sets the start date and the second click sets the end date. Hovering between clicks previews the potential range.
- Preset buttons (when provided) appear beside the calendar and fill the range on click.
- The clear button appears inside the input when a value is set and `clearable` is enabled.

## Props

> Extends: `DatePickerInputProps` from `@mantine/dates`. No additional Plasma-specific props beyond the Mantine base component.

Key props relevant to Plasma usage patterns:

**`type`** `'default' | 'multiple' | 'range'` · optional · default: `'default'` — Controls selection mode.

**`presets`** `Array<{label: string; value: string}> | Array<{label: string; value: [string, string]}>` · optional — Shortcut buttons displayed beside the calendar. The value shape depends on `type`: a single ISO date string (`YYYY-MM-DD`) for `type="default"`, or a `[start, end]` tuple for `type="range"`.

**`numberOfColumns`** `number` · optional · default: `1` — Number of calendar months shown simultaneously. Set to `2` with `type="range"` for a better range-selection experience.

**`columnsToScroll`** `number` · optional · default: `1` — Number of months to advance per navigation arrow click.

**`clearable`** `boolean` · optional · default: `false` — Shows a clear button inside the input when a value is present.

**`placeholder`** `string` · optional — Placeholder text shown when no date is selected.

## Usage

```tsx
import {DatePickerInput} from '@coveord/plasma-mantine';
import dayjs from 'dayjs';

// Single date
function SingleDateExample() {
    return <DatePickerInput label="Due date" placeholder="Pick a date" clearable />;
}

// Date range with presets
function DateRangeExample() {
    return (
        <DatePickerInput
            type="range"
            label="Report period"
            placeholder="Pick a date range"
            numberOfColumns={2}
            columnsToScroll={1}
            clearable
            presets={[
                {
                    label: 'Last week',
                    value: [
                        dayjs().subtract(1, 'week').startOf('week').format('YYYY-MM-DD'),
                        dayjs().subtract(1, 'week').endOf('week').format('YYYY-MM-DD'),
                    ],
                },
                {
                    label: 'Last 7 days',
                    value: [dayjs().subtract(7, 'day').format('YYYY-MM-DD'), dayjs().format('YYYY-MM-DD')],
                },
                {
                    label: 'This week',
                    value: [dayjs().startOf('week').format('YYYY-MM-DD'), dayjs().endOf('week').format('YYYY-MM-DD')],
                },
            ]}
        />
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
