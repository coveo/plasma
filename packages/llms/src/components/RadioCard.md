---
name: RadioCard
description: Selectable card for a single-choice option that needs supporting context or a larger target.
---

# Guidelines

## Overview

`RadioCard` gives an option more visual weight than a standard radio and leaves room to explain its impact.

It preserves radio semantics while making the full card available for selection. It shows a label, supporting text, and validation feedback.

## When to use

- Users choose one option from a small set.
- Each option benefits from a description or a larger selection target.
- The consequences or eligibility of each choice need explanation.

## When not to use

- Use `Checkbox` when users can choose multiple options.
- Use `Radio` or `Select` for short, simple choices, and `Select` for a compact choice from a larger list.
- Avoid cards when a long option set would become difficult to scan.
- Do not use selectable cards for passive information or metadata.

## Best practices

- Present related radio cards as one clearly labeled single-choice group.
- Keep descriptions comparable in length and level of detail, so the comparison is fair.
- Use `disabledTooltip` to explain why a disabled option is unavailable. Never disable an option without explaining why.
- Show validation feedback close to the affected card or group.

## Content guidelines

- Name each option directly in its label.
- Explain impact, eligibility, or key differences in the description.
- Keep descriptions about the option. Never mix in unrelated marketing copy.
- Tell users what needs attention and how to fix it in error messages.

# API reference

## States

Important states include:

- selected
- unselected
- disabled with optional tooltip
- read-only
- error, with validation feedback below the card and an error outline when unselected

## Props

> Extends: `RadioCardProps`, `StylesApiProps`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`label`** `ReactNode` · required · default: `undefined` — Content rendered as the primary label next to the radio indicator.
**`description`** `ReactNode` · optional · default: `undefined` — Content rendered below the label as supporting text.
**`error`** `ReactNode` · optional · default: `undefined` — Renders validation feedback below the card, marks the card invalid, and applies an error outline when the card is unselected.
**`readOnly`** `boolean` · optional · default: `undefined` — When `true`, the card appears read-only and prevents users from changing its value through direct interaction.
**`disabledTooltip`** `string` · optional · default: `undefined` — When the card is disabled, this message can be shown in a tooltip to explain why selection is unavailable.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `RadioCard.Props`
- `RadioCard.StylesNames`
- `RadioCard.CssVariables`
- `RadioCard.Factory`

## Usage

```tsx
import {Radio, RadioCard} from '@coveord/plasma-mantine';

function Example() {
    return (
        <Radio.Group defaultValue="team" label="Visibility">
            <RadioCard value="team" label="Team access" description="All team members can use this configuration." />
            <RadioCard
                value="private"
                label="Private access"
                description="Only you can use this configuration."
                disabled
                disabledTooltip="You MUST upgrade your plan to use private access."
            />
        </Radio.Group>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
