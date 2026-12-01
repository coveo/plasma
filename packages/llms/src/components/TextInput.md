---
name: TextInput
description: Single-line field for names, email addresses, search queries, URLs, and other short text values.
---

# Guidelines

## Overview

`TextInput` is the standard control for collecting one line of free-form text in a form or focused search experience.

It supports labels, descriptions, validation feedback, and optional content on either side of the value.

## When to use

- Users enter a short, free-form string.
- The value belongs to a form and may need inline guidance or validation.
- A compact search or filter needs a single-line field.

## When not to use

- Use `Textarea` for text that can span multiple lines.
- Use `NumberInput` for numeric values, to get proper type handling and increment and decrement controls.
- Use `Select` or `Autocomplete` when values come from a known list.
- Use a date or time input, such as `DatePickerInput` or `TimePicker`, for temporal values.

## Best practices

- Provide a visible `label` unless nearby context gives the field a clear accessible name, such as a standalone search bar with a search icon. Without a visible label, set `aria-label` or `aria-labelledby`.
- Never use `placeholder` as the only label. Placeholders disappear on input and not every screen reader announces them.
- Match the HTML input `type` to the expected value, such as `email`, `tel`, or `url`, so browsers show the right keyboard and apply native validation.
- Use `description` for guidance users need before entering a value. It stays visible, unlike a tooltip.
- Mark the field `required` when an empty submission would fail.
- Keep interactive section content keyboard accessible.
- Show validation feedback inline with `error` after users interact with the field. Never show errors only in a toast or banner.

## Content guidelines

- Use a noun or short noun phrase for the label, such as **Email address** or **First name**.
- Use placeholder text for an example or format hint, such as **e.g. john@example.com** or **DD/MM/YYYY**, not as the label.
- Explain what is wrong and how to fix it in error messages. Write **Email address must contain @**, not **Invalid input**.

# API reference

## States

- **Default**: editable, no value.
- **With value**: user has typed or the field is pre-filled.
- **Disabled**: non-interactive; typically used when a field's value is determined by another control.
- **Read-only**: non-editable but the value can be selected and copied.
- **Error**: red border and inline error message below the field.
- **Required**: label marked with a required indicator.

## Interaction notes

- `leftSection` and `rightSection` accept any `ReactNode`; icons or small interactive elements (e.g., a clear button) work well here.
- Section elements do not receive focus automatically; interactive elements inside sections MUST be individually focusable.
- The `label` prop renders a `<label>` associated with the `<input>` via `id`/`htmlFor`.
- `required` adds the visual required indicator and sets `aria-required="true"` on the native input.

## Props

> Extends: Mantine `TextInputProps`. No additional Plasma-specific props — refer to [Mantine TextInput docs](https://mantine.dev/core/text-input/) for the full API.

_No additional props beyond the Mantine base component._

## Usage

```tsx
import {TextInput} from '@coveord/plasma-mantine';
import {IconSearch, IconX} from '@coveord/plasma-react-icons';

// Standard form field
function FormExample() {
    return (
        <TextInput
            label="Email address"
            description="We'll send confirmations here."
            placeholder="e.g. john@example.com"
            required
        />
    );
}

// Search field with icons
function SearchExample() {
    return (
        <TextInput
            aria-label="Search"
            placeholder="Search…"
            leftSection={<IconSearch size={16} />}
            rightSection={<IconX size={16} />}
        />
    );
}

// Field with validation error
function ErrorExample() {
    return <TextInput label="Username" error="Username must be at least 3 characters." value="ab" />;
}
```

---

[Full Plasma documentation]({{BASE_URL}})
