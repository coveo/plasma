---
name: Text
description: Displays body copy and supporting text with the theme's font sizes, weights and colors.
---

# Guidelines

## Overview

`Text` renders paragraphs, labels and other copy that isn't a heading, so its size, weight and color come from theme tokens instead of custom CSS.

Plasma changes two things compared with Mantine: `Text` defaults to `size="sm"` (14px) instead of `md`, and its font weight comes from Plasma's `--coveo-fw-normal` token.

## When to use

- Show body copy, descriptions or helper text in a page, card, modal or panel.
- Show a secondary detail, such as a count or a timestamp, next to a primary value.
- Style a run of text inside another `Text` with `span` or `inherit`.

## When not to use

- For headings, use `Title`, or `Header` for the top of a page.
- For a link, use `Anchor`.
- For text that has to truncate with a tooltip, use `EllipsisText`.
- For code, commands or file paths, use `Code`.
- For keyboard keys, use `Kbd`.

## Best practices

- Keep the default `sm` size for body copy, and use a smaller size such as `xs` for secondary details.
- Use theme values for `size`, `c` and `fw`, such as `c="dimmed"`, instead of raw pixel sizes or hex colors.
- Use `fw={500}` for emphasis, the value of Plasma's bold token `--coveo-fw-bold`. `fw="bold"` renders at 700, heavier than Plasma's bold.
- Use `Text` as a `p` for paragraphs (the default), and set `component="span"` or `span` when it sits inside another block of text.
- Set `inherit` on a nested `Text` that only changes color or weight, so it keeps the size and line height of the surrounding text.
- Never rely on color alone to carry meaning, such as an error or a success. Pair it with words or an icon.

## Content guidelines

- Write in sentence case and keep paragraphs short enough to scan.
- End full sentences with a period. Leave the period off short labels and fragments.

# API reference

## Props

> Extends: `TextProps` from `@mantine/core`.

_No additional props beyond the Mantine base component._

Plasma theme defaults and key props:

**`size`** `'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | (string & {})` · optional · default: `'sm'` — Font size and line height from the theme. Mantine's default is `'md'`; Plasma adds `'xxs'` (10px).

**`c`** `MantineColor | 'dimmed' | 'bright'` · optional · default: `undefined` — Text color. Use `'dimmed'` for secondary text.

**`fw`** `number | string` · optional · default: `undefined` — Font weight. Defaults to `--coveo-fw-normal` (400) through Plasma's styles.

**`inherit`** `boolean` · optional · default: `false` — Inherits font size, line height and font weight from the parent element.

**`span`** `boolean` · optional · default: `false` — Shorthand for `component="span"`.

**`truncate`** `boolean | 'start' | 'end'` · optional · default: `undefined` — Truncates the text with an ellipsis on one line.

**`lineClamp`** `number` · optional · default: `undefined` — Number of lines after which the text is truncated.

## Usage

```tsx
import {Stack, Text} from '@coveord/plasma-mantine';

function Description() {
    return (
        <Stack gap="xs">
            <Text>Queries are grouped by the search hub that sent them.</Text>
            <Text size="xs" c="dimmed">
                Last updated 5 minutes ago.
            </Text>
        </Stack>
    );
}

// Emphasis inside a paragraph
function Emphasis() {
    return (
        <Text>
            This source has{' '}
            <Text span inherit fw={500}>
                12,345 items
            </Text>
            .
        </Text>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
