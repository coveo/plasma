---
name: Paper
description: Plain surface with an optional border, shadow and radius that sets content apart from the page background.
---

# Guidelines

## Overview

`Paper` is the base surface of the theme: a box with the body background color, the default radius, and an optional border and shadow. `Card`, `BlankSlate` and `ChildForm` build on it.

Plasma changes one thing compared with Mantine: in light mode, the `withBorder` border uses the theme's default border color, `--mantine-color-default-border`, instead of Mantine's `gray.3`. Plasma uses the same color for `Divider`, `Tabs`, `Accordion` and `Card` section borders. Dark mode keeps Mantine's color.

## When to use

- Set a custom block of content apart from the page background with a border or a shadow.
- Build a surface that none of the Plasma containers covers, such as a floating panel or a preview frame.

## When not to use

- For content about one subject, or a collection of items that users browse or select, use `Card`.
- For an empty state, use `BlankSlate`.
- For a nested group of form fields, use `ChildForm`.
- For a message or status, use `Alert`.
- When content doesn't need a visual boundary, use layout primitives such as `Stack` or `Group`.

## Best practices

- Use `withBorder` when the surface sits on a background of the same color, so its edges stay visible.
- Add padding with `p`, such as `p="md"`. `Paper` has no padding by default.
- Use theme values for `radius` and `shadow` instead of custom CSS.
- Avoid nesting bordered surfaces. Use spacing or a `Divider` to structure the content inside a `Paper`.

# API reference

## Props

> Extends: `PaperProps` from `@mantine/core`.

_No additional props beyond the Mantine base component._

Key props relevant to Plasma usage patterns:

**`withBorder`** `boolean` · optional · default: `false` — Adds a border. Plasma sets its color to `--mantine-color-default-border` in light mode.

**`shadow`** `MantineShadow | (string & {})` · optional · default: `undefined` — Box shadow from the theme, such as `'xs'` or `'md'`.

**`radius`** `MantineRadius | number` · optional · default: `theme.defaultRadius` (`'md'` in Plasma) — Border radius.

**`component`** `React.ElementType` · optional · default: `'div'` — Element rendered as the root, such as `'section'`.

## Usage

```tsx
import {Paper, Stack, Text, Title} from '@coveord/plasma-mantine';

function SourceSummary() {
    return (
        <Paper withBorder p="md">
            <Stack gap="xs">
                <Title order={4}>Source summary</Title>
                <Text>The source was last rebuilt 2 hours ago.</Text>
            </Stack>
        </Paper>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
