---
name: ColorSwatch
description: Small filled circle that shows a color next to the label it identifies.
---

# Guidelines

## Overview

`ColorSwatch` shows a color sample, so users can match a label to the color that represents it elsewhere, such as a series in a chart.

Plasma renders it as a flat 8 px dot, without Mantine's inner shadow, so it sits on a line of text.

## When to use

- A legend or a list ties labels to colors shown elsewhere in the view, such as chart series.
- Users need to see the actual value of a color, such as a theme or palette color. Increase `size` in that case.

## When not to use

- For the status of an object, use a `StatusToken`.
- For a category or count that needs visible text, use a `Badge`.
- For decoration that doesn't map to any meaning, leave it out.

## Best practices

- Always place a text label next to the swatch. The swatch has no accessible name, so screen reader users rely on the label.
- Never rely on the color alone to convey meaning. Pick colors that users can tell apart, and keep the label visible.
- Use the same color for the same meaning everywhere in the view.
- Keep the Plasma 8 px size for legends and inline keys. Use a larger `size`, and `withShadow` for light colors, only when the color itself is the content.

# API reference

## Props

> Extends: `ColorSwatchProps` from `@mantine/core`.

_No additional props beyond the Mantine base component._

Plasma's theme changes these Mantine defaults:

**`size`** `React.CSSProperties['width']` · optional · default: `8` (Mantine: `28`) — Swatch `width` and `height`, any valid CSS value, numbers are converted to rem.
**`withShadow`** `boolean` · optional · default: `false` (Mantine: `true`) — If set, the swatch has an inner `box-shadow`.

Key props relevant to Plasma usage patterns:

**`color`** `string` · required · default: `undefined` — Valid CSS color to display. It is applied as is, not resolved against the theme, so theme colors MUST be passed as CSS variables, such as `var(--mantine-color-blue-6)`.

## Interaction notes

- `ColorSwatch` renders a non-interactive `div` by default. It is polymorphic: when users pick a color with it, it MUST be rendered as a button with `component="button"` and given an `aria-label`.

## Usage

```tsx
import {ColorSwatch, Group, Stack, Text} from '@coveord/plasma-mantine';

function ChartLegend() {
    return (
        <Stack gap="xs">
            <Group gap="xs">
                <ColorSwatch color="var(--mantine-color-blue-6)" />
                <Text size="sm">Queries</Text>
            </Group>
            <Group gap="xs">
                <ColorSwatch color="var(--mantine-color-teal-6)" />
                <Text size="sm">Clicks</Text>
            </Group>
        </Stack>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
