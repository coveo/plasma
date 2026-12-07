---
name: Divider
description: Horizontal or vertical line that separates groups of content, with an optional label.
---

# Guidelines

## Overview

`Divider` draws a thin line between groups of related content, such as sections of a panel or groups of options in a list. With a `label`, it also names the group that follows.

Plasma changes one thing compared with Mantine: the line uses the theme's default border color, `--mantine-color-default-border`, instead of Mantine's `gray.3` (or `dark.4` in dark mode), so dividers match the other Plasma borders, such as `Tabs` and `Accordion`. `Header` and `Facet` use it for their separators.

## When to use

- Separate groups of content that belong to the same surface, such as sections of a card, a panel or a popover.
- Separate items in a horizontal row, such as metadata or toolbar groups, with `orientation="vertical"`.
- Name a group of options with a short `label`.

## When not to use

- When spacing alone makes the groups clear, use a layout primitive such as `Stack` with a larger `gap`.
- To set a whole block apart from the page, use `Paper` or `Card`.
- To separate items in a `Menu`, use `Menu.Divider`.
- For a border under a page header, use the `borderBottom` prop of `Header`.

## Best practices

- Keep the default color and `xs` size so dividers stay consistent with other borders.
- Use a divider only where one group ends and another begins, not at the start or end of a container.
- Place a vertical divider in a flex container such as `Group`, where it stretches to the height of its neighbors.

## Content guidelines

- Keep labels to a few words that name the group, in sentence case and without a period.

# API reference

## Interaction notes

`Divider` renders with `role="separator"` and `aria-orientation` set from `orientation`. It isn't focusable.

## Props

> Extends: `DividerProps` from `@mantine/core`.

_No additional props beyond the Mantine base component._

Plasma theme defaults and key props:

**`color`** `MantineColor` · optional · default: `'var(--mantine-color-default-border)'` — Line color. Mantine's default is `gray.3` in light mode and `dark.4` in dark mode.

**`orientation`** `'horizontal' | 'vertical'` · optional · default: `'horizontal'` — Direction of the line.

**`size`** `MantineSize | number | (string & {})` · optional · default: `'xs'` — Line thickness.

**`variant`** `'solid' | 'dashed' | 'dotted'` · optional · default: `'solid'` — Line style.

**`label`** `ReactNode` · optional · default: `undefined` — Text shown on the line. Horizontal dividers only.

**`labelPosition`** `'left' | 'center' | 'right'` · optional · default: `'center'` — Position of the label.

## Usage

```tsx
import {Divider, Group, Stack, Text} from '@coveord/plasma-mantine';

function Sections() {
    return (
        <Stack>
            <Text>General settings</Text>
            <Divider />
            <Text>Advanced settings</Text>
        </Stack>
    );
}

// Labeled divider
function LabeledDivider() {
    return <Divider label="Recently used" labelPosition="left" />;
}

// Vertical divider between inline items
function Metadata() {
    return (
        <Group gap="sm">
            <Text>12 sources</Text>
            <Divider orientation="vertical" />
            <Text>3 pipelines</Text>
        </Group>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
