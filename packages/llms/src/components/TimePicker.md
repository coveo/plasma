---
name: TimePicker
description: Form input for selecting a specific time of day in 12-hour or 24-hour format, with optional seconds.
---

# Guidelines

## Overview

The `TimePicker` separates a time into editable segments and provides a dropdown for selecting valid values. It removes the ambiguity and format errors of a plain text field, where users might type **2pm**, **14:00**, or **2:00 PM**.

It keeps time entry consistent while supporting keyboard input, constrained time ranges, and minute or second precision.

## When to use

- Users know the specific time they want to enter, such as a meeting start time or a scheduled job time.
- A form collects date and time in separate fields.
- The workflow needs a consistent time format or bounded time range.

## When not to use

- For a time range, use two labeled `TimePicker` fields and validate that the start comes before the end.
- For broad relative periods such as morning or evening, or relative times such as **in 2 hours**, use a `Select` with predefined options.
- When seconds have no practical meaning, leave them out to reduce cognitive load.

## Best practices

- Use the Plasma default 12-hour format when it matches the product context, such as consumer-facing products and locales that use 12-hour time.
- Use 24-hour format for technical, scientific, or international contexts that require it.
- Add seconds with `withSeconds` only when the workflow needs that precision, such as a precise cron schedule or a recorded timestamp.
- Set `min` and `max` when only part of the day is valid.
- Enable `clearable` for optional fields, so users can remove a value they set.
- Always provide a visible label, with `label` or an element connected through `aria-labelledby`.
- Show validation messages with `error`, so screen readers announce them in context.
- When you collect both date and time, place the `DatePickerInput` before the `TimePicker` and group them under a common fieldset label.

## Content guidelines

- Use a short noun phrase for the label, such as **Start time** or **Scheduled time**, not an instruction such as **Choose a start time**.
- Use the description to clarify format, time zone, or constraints when the surrounding context does not.
- State the valid time range in validation feedback.

# API reference

## States

- **Default** — editable, showing `placeholder` when empty.
- **Disabled** — interaction blocked; use when the time field is not applicable given other form state.
- **Read-only** — value visible but not editable.
- **Error** — validation message shown below the field.

## Interaction notes

- The input uses segmented editing: clicking or tabbing into the field places the cursor in the hours, minutes, AM/PM, or seconds segment. Typing a number advances through segments automatically.
- Arrow keys increment or decrement the value of the focused segment.
- The clear button (when `clearable` is enabled) appears inside the input whenever a value is present.

## Props

> Extends: `TimePickerProps` from `@mantine/dates`. No additional Plasma-specific props.

Key props relevant to Plasma usage patterns:

**`format`** `'12h' | '24h'` · optional · default: `'12h'` — Whether to show a 12-hour clock with AM/PM or a 24-hour clock.

**`withSeconds`** `boolean` · optional · default: `false` — Adds a seconds segment to the picker.

**`clearable`** `boolean` · optional · default: `false` — Renders a clear button inside the input when a value is present.

**`label`** `ReactNode` · optional — Visible field label rendered above the input.

**`description`** `ReactNode` · optional — Helper text rendered below the label.

**`error`** `ReactNode` · optional — Validation message rendered below the input in an error state.

**`required`** `boolean` · optional · default: `false` — Marks the field as required with a visual indicator and `aria-required`.

**`disabled`** `boolean` · optional · default: `false` — Prevents interaction and dims the field.

**`readOnly`** `boolean` · optional · default: `false` — Displays the value without allowing edits.

## Usage

```tsx
import {TimePicker} from '@coveord/plasma-mantine';

// 12-hour time picker (default)
function MeetingTimeField() {
    return <TimePicker label="Meeting time" description="Select the start time" format="12h" clearable />;
}

// 24-hour time picker with seconds
function ScheduledJobField() {
    return <TimePicker label="Scheduled time" format="24h" withSeconds required />;
}
```

---

[Full Plasma documentation]({{BASE_URL}})
