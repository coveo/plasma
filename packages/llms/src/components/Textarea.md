---
name: Textarea
description: Multi-line field for descriptions, comments, notes, and other longer free-form text.
---

# Guidelines

## Overview

`Textarea` gives users enough room to enter and review text that does not fit on one line, and makes the expected length of a response clear.

It can keep a fixed height or grow with content while remaining within layout limits.

## When to use

- Users enter descriptions, comments, notes, or message bodies.
- The expected response can span several lines.
- Showing the rough expected length helps users understand the task.

## When not to use

- Use `TextInput` when the value fits on one line, such as a name or email address. A `Textarea` overstates the expected length and wastes vertical space.
- Use a collection control, such as `Chip`, `Collection`, or `MultiSelect`, for tags, lists, or other structured values.
- Use `CodeEditor` for syntax-sensitive or tab-indented technical content.
- Use a rich-text editor when users need text formatting.

## Best practices

- Keep the default `rows` for most fields. Increase it only when the expected content is substantially longer, such as a full message body.
- Use `autosize` when content length is unpredictable, with `minRows` and `maxRows` limits. Never set a fixed `rows` together with `autosize`.
- Use a fixed size when the surrounding layout must remain stable. Keep `resize` at its default, `none`, in constrained layouts, such as cards or narrow panels, where user resizing would break the design.
- Always provide a visible label, with `label` or an element connected through `aria-labelledby`. Never rely on `placeholder` alone.
- Show validation feedback with `error` rather than custom adjacent text, so the message is associated with the field.
- Use `readOnly` for visible values users cannot edit, such as when they lack permission, and `disabled` for fields that don't apply in the current context.

## Content guidelines

- Use a short noun phrase for the label, such as **Description** or **Additional notes**, not an instruction such as **Enter your description**.
- Make placeholder text an example or hint, not a copy of the label.
- Put character limits in the description, such as **Max 500 characters**, and enforce them with `maxLength`.
- Make validation messages specific and actionable.

# API reference

## States

- **Default** — editable, showing `placeholder` when empty.
- **Disabled** — visually dimmed; interaction is blocked.
- **Read-only** — displays the value without allowing edits.
- **Error** — the `error` prop renders a validation message below the field in red and marks the border accordingly.

## Interaction notes

- Pressing Tab inside a `Textarea` moves focus to the next control by default; if users must enter tab-indented content, use `CodeEditor` or implement custom key handling.
- `rows` is ignored when `autosize` is active; use `minRows` instead.
- `clearable` is not a prop on `Textarea`; to allow clearing, provide a separate clear button or use a controlled value.
- `description` renders in an accessible position below the label; `required` adds a visual indicator and the `aria-required` attribute.

## Props

> Extends: `TextareaProps` from `@mantine/core`. No additional Plasma-specific props.

Key props relevant to Plasma usage patterns:

**`autosize`** `boolean` · optional · default: `false` — Grows the textarea vertically to fit its content instead of scrolling internally.

**`minRows`** `number` · optional — Minimum number of visible rows when `autosize` is enabled.

**`maxRows`** `number` · optional — Maximum number of visible rows when `autosize` is enabled; content scrolls beyond this.

**`rows`** `number` · optional — Fixed number of visible text lines (ignored when `autosize` is true).

**`resize`** `'none' | 'both' | 'horizontal' | 'vertical'` · optional · default: `'none'` — Controls the CSS resize handle.

**`placeholder`** `string` · optional — Hint text shown when the field is empty.

**`label`** `ReactNode` · optional — Visible field label rendered above the input.

**`description`** `ReactNode` · optional — Helper text rendered below the label.

**`error`** `ReactNode` · optional — Validation message rendered below the input in an error state.

**`required`** `boolean` · optional · default: `false` — Marks the field as required with a visual indicator and `aria-required`.

**`disabled`** `boolean` · optional · default: `false` — Prevents interaction and dims the field visually.

**`readOnly`** `boolean` · optional · default: `false` — Displays the value without allowing edits.

## Usage

```tsx
import {Textarea} from '@coveord/plasma-mantine';

// Fixed-size textarea
function FeedbackField() {
    return (
        <Textarea
            label="Feedback"
            description="Tell us what you think (max 500 characters)"
            placeholder="Your feedback here…"
            rows={5}
            maxLength={500}
            required
        />
    );
}

// Auto-growing textarea
function NotesField() {
    return (
        <Textarea
            label="Notes"
            placeholder="Add any additional context…"
            autosize
            minRows={3}
            maxRows={10}
            resize="none"
        />
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
