---
name: Slider
description: Range control for choosing a numeric value by moving a thumb along a track.
---

# Guidelines

## Overview

The `Slider` makes a value's position within a bounded range visible and directly adjustable.

It supports stepped values, reference marks, hover labels, and keyboard interaction.

## When to use

- Users choose within a clear minimum and maximum.
- Relative position matters as much as the exact value, such as for a volume, a confidence threshold, or a budget allocation.
- A few meaningful points can be shown as marks.

## When not to use

- For exact values or fine decimal precision, use a `NumberInput`.
- For an unbounded or very large range, such as thousands of discrete steps, use a `NumberInput`.
- For an on or off choice, use a `Switch`.
- When the slider needs a visible field label, description, or error message, use a `SliderInput`.

## Best practices

- Set `min`, `max`, and `step` to match the real domain. Never rely on the implicit 0 to 100 range when it doesn't match.
- Add marks only at meaningful reference points, such as 25%, 50%, and 75%, so users can land on them intentionally.
- Keep the hover label available unless the current value is already clear nearby.
- Use `labelAlwaysOn` only when the exact value needs continuous emphasis, such as in a settings panel where the current value is the focal point.
- Provide `thumbLabel` so assistive technology can identify the control.
- Provide `thumbValueText` when the displayed value uses units, currency, or a transformed scale.

# API reference

## States

- **Default**: thumb is draggable, label appears on hover.
- **Label always on**: label floats above the thumb at all times.
- **Disabled**: track and thumb are non-interactive and visually muted.

## Interaction notes

- Keyboard: arrow keys move the thumb by one step; `Home`/`End` jump to min/max.
- The tooltip label appears above the thumb while hovering or dragging.
- The underlying `<input type="range">` receives focus and is keyboard-navigable out of the box.
- Mark labels help sighted users orient themselves but are decorative for assistive technology.

## Props

> Extends: Mantine `SliderProps`. No additional Plasma-specific props — refer to [Mantine Slider docs](https://mantine.dev/core/slider/) for the full API.

_No additional props beyond the Mantine base component._

## Usage

```tsx
import {Slider} from '@coveord/plasma-mantine';

function Example() {
    return (
        <Slider
            min={0}
            max={100}
            step={1}
            marks={[
                {value: 25, label: '25%'},
                {value: 50, label: '50%'},
                {value: 75, label: '75%'},
            ]}
        />
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
