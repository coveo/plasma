---
name: Input
description: Base input wrapper and sub-components for building custom form fields.
---

# Guidelines

## Overview

The `Input` family provides the shared form-field structure behind Plasma inputs: labels, descriptions, placeholders, errors, and the wrapper that arranges them.

Use its sub-components to build custom fields that stay consistent with Plasma form styling.

## When to use

- You compose a custom form field that follows the Plasma input structure.
- Descriptions, errors, or placeholders need to align with Mantine input patterns.
- A custom field needs to stay consistent with Plasma form styling.

## When not to use

- If a dedicated input such as `TextInput`, `Select`, or `PasswordInput` already provides the structure you need, use it instead of composing a custom field.
- For broader form-level guidance or warnings, use an `Alert`.
- Never use `Input.LabelInfo`, which is deprecated. To add short optional help next to a label, put a `ContextualHelp` with `ml="xxs"` inside the `label` prop instead.

## Best practices

- Use field descriptions for guidance users need to read before they enter a value.
- Use `ContextualHelp` inside the `label` prop for optional clarifying context.
- Keep required guidance visible instead of hiding it in a tooltip.
- Associate error text with the field through the input component.

## Content guidelines

- Always write labels that clearly identify the field.
- Use descriptions to explain the expected input, constraints, or consequences.
- Write error text that says what is wrong and how to fix it.

# API reference

## Props

_No additional props beyond the Mantine base component._

## Sub-components

Plasma provides pre-configured sub-components as convenience wrappers. You SHOULD use these over setting props manually.

- `Input.Label`
- `Input.Description`
- `Input.Error`
- `Input.Wrapper`
- `Input.Placeholder`
- `Input.LabelInfo` (deprecated)

`Input.LabelInfo` is deprecated and MUST NOT be used in new code. Use `ContextualHelp` with `ml="xxs"` instead. It renders a `ContextualHelp` (text variant) with that spacing.

### Input.LabelInfo props

> Extends: `StylesApiProps<InputLabelInfoFactory>`, plus `className` and `style`. Other `TooltipProps` are still accepted for backward compatibility but are deprecated and ignored; you MUST NOT pass them.

**`children`** `ReactNode` · required · default: `undefined` — The tooltip content to display.
**`position`** `FloatingPosition` · optional · default: `'top'` — The position of the tooltip relative to the icon.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `Input.Props`
- `Input.Factory`
- `Input.LabelInfo.Props`
- `Input.LabelInfo.StylesNames`
- `Input.LabelInfo.Factory`

## Usage

```tsx
import {ContextualHelp, TextInput} from '@coveord/plasma-mantine';

function Example() {
    return (
        <TextInput
            label={
                <>
                    API key
                    <ContextualHelp ml="xxs">The secret key used to authenticate API requests.</ContextualHelp>
                </>
            }
            placeholder="sk_live_..."
        />
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
