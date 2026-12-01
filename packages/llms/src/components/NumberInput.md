---
name: NumberInput
description: Numeric text field with increment/decrement controls, configurable formatting, and optional prefix, suffix, and range constraints.
---

# Guidelines

## Overview

The `NumberInput` lets users type or step through numeric values while preserving intermediate input states.

Unlike a plain text input, it accepts only numbers, provides stepper controls, and handles formatting such as grouping separators, decimal separators, and unit or currency affixes, so products don't need custom number parsing.

## When to use

- Users need to enter an exact quantity, threshold, percentage, amount, or count.
- The value has a minimum, maximum, or increment.
- The value needs numeric formatting or an attached unit, such as a currency.
- You would otherwise validate numbers by hand in a `TextInput`.

## When not to use

- For values that aren't arithmetic, such as phone numbers or postal codes, use a `TextInput` with an appropriate `inputMode`.
- For a small set of discrete values, use a `Select`.
- When relative position matters more than exact entry, use a `Slider`.
- If the field expects free-form text alongside the number, use a different input.

## Best practices

- Set `min` and `max` when the domain has hard boundaries, so users can't enter an invalid value before they submit. Values are clamped on blur by default.
- Disable negative values with `allowNegative={false}` when the value can't be negative, such as a quantity, duration, or price.
- Disable decimal values with `allowDecimal={false}` when only whole numbers make sense.
- Use `prefix` or `suffix` to keep currencies and units visually connected to the value, such as `$` before a price or `%` after a percentage. Never place the unit as separate text next to the field.
- Add a thousands separator when it improves scanning of large values, such as financial amounts.
- Keep stepper controls when users benefit from small incremental changes.
- Always give the field a visible label, with the `label` prop or an `InputWrapper` label.

## Content guidelines

- Use a label that names the value and include the unit when needed, such as **Monthly budget** or **Threshold (%)**.
- Put units and constraints in the description when the context doesn't make them obvious, instead of relying on placeholder text.
- In error messages, say what's wrong and state the valid range.

# API reference

## States

- **Default** — editable with stepper buttons
- **Disabled** — field and steppers non-interactive
- **Error** — validation message shown below the field via `error` prop
- **Read-only** — set `readOnly` to display the value without allowing edits
- **Loading** — not built-in; represent via form-level state if needed

## Interaction notes

Users can type directly into the field or use the `+`/`−` stepper buttons. The field clamps the value to `min`/`max` on blur. Pressing the up/down arrow keys also increments/decrements by `step`.

## Props

_No additional props beyond the Mantine base component._

> Extends: `NumberInputProps` from `@mantine/core`. Refer to [Mantine NumberInput documentation](https://mantine.dev/core/number-input/) for the full prop list.

Key props in practice:

- **`min`** `number` · optional — Minimum allowed value
- **`max`** `number` · optional — Maximum allowed value
- **`step`** `number` · optional · default: `1` — Step size for stepper controls and arrow keys
- **`allowNegative`** `boolean` · optional · default: `true` — When `false`, negative values are rejected
- **`allowDecimal`** `boolean` · optional · default: `true` — When `false`, decimal entry is blocked
- **`prefix`** `string` · optional — Text displayed before the value (e.g. `"$"`)
- **`suffix`** `string` · optional — Text displayed after the value (e.g. `" %"`)
- **`thousandSeparator`** `string` · optional · default: `","` — Character used to group thousands
- **`decimalSeparator`** `string` · optional · default: `"."` — Character used for the decimal point
- **`leftSection`** `ReactNode` · optional — Icon or element placed inside the left side of the field

## Usage

```tsx
import {NumberInput} from '@coveord/plasma-mantine';
import {IconCoins} from '@coveord/plasma-react-icons';

function BudgetField() {
    return (
        <NumberInput
            label="Monthly budget"
            description="Enter the maximum spend in USD"
            prefix="$"
            thousandSeparator=","
            allowNegative={false}
            allowDecimal={false}
            min={0}
            max={1000000}
            leftSection={<IconCoins size={16} />}
            defaultValue={0}
        />
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
