---
name: SliderInput
description: Labeled range control for choosing a numeric value and displaying supporting or validation content.
---

# Guidelines

## Overview

The `SliderInput` combines Plasma's `Slider` with an input label, description, and error message. Use it when the slider needs the same context and validation treatment as other form fields.

## When to use

- The slider needs a visible field label.
- Supporting text helps users understand the range or its effect.
- Validation feedback needs to appear with the slider.

## When not to use

- When the surrounding interface already provides an accessible label and context, use `Slider`.
- When users need to enter an exact value, use `NumberInput`.
- When the value is an on or off choice, use `Switch`.

## Best practices

- Set `min`, `max`, and `step` to match the real domain.
- Provide a concise `inputLabel` that names the value being changed.
- Use `description` for guidance that applies before interaction.
- Use `error` for actionable validation feedback.
- Always set `thumbLabel`, usually to the same text as `inputLabel`. The visible label isn't linked to the slider, so without `thumbLabel` the control has no accessible name.

## Content guidelines

- Keep labels short and specific.
- Explain constraints in the description before users encounter an error.
- State how to fix the value in the error message.

# API reference

## Interaction notes

- `inputLabel` is the field label. `label` keeps its `Slider` meaning: it formats the value shown above the thumb.
- `withAsterisk` adds the required asterisk to `inputLabel`. `SliderInput` has no `required` prop.

## Props

> Extends: Mantine's `SliderProps` and selected `InputWrapperProps` (`description`, `error`, and `withAsterisk`). Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`inputLabel`** `ReactNode` · optional · default: `undefined` — Label displayed above the slider.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `SliderInput.Props`
- `SliderInput.StylesNames`
- `SliderInput.CssVariables`
- `SliderInput.Factory`

## Usage

```tsx
import {SliderInput} from '@coveord/plasma-mantine';

function Example() {
    return (
        <SliderInput
            inputLabel="Percentage"
            description="Select a value between 0 and 100."
            min={0}
            max={100}
            thumbLabel="Percentage"
        />
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
