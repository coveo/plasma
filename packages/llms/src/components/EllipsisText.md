---
name: EllipsisText
description: Text component that truncates overflowing content and can show the full value in a tooltip.
---

# Guidelines

## Overview

`EllipsisText` keeps long labels and names from disrupting constrained layouts while still letting users access the full value when it overflows.

It supports single-line and multi-line truncation, and shows the tooltip only when the text is actually truncated.

## When to use

- Text appears in a constrained area such as a table cell, card, or compact panel.
- The full value is useful, but doesn't need to remain visible.
- Truncation prevents wrapping or overflow from disrupting the layout.

## When not to use

- If the full text is essential for the primary task, use normal text, multi-line text, or a layout that fits it.
- If truncation would hide errors, warnings, or required decisions, show the full text.
- If the content is already short enough to fit, use normal text.
- If the tooltip would contain long-form guidance, put the guidance in the page.

## Best practices

- Keep enough visible text to distinguish similar items. Never truncate away the key differentiators between items.
- Use `lineClamp` when a fixed number of lines provides useful context.
- Change the layout when the full content is central to the task. Never use truncation to avoid designing a layout that supports the expected content length.
- Don't truncate every label by default; use it where space is actually constrained.
- Keep truncated text understandable from its visible context. Never rely on the tooltip as the only source of critical information.

## Content guidelines

- Put the most distinctive information first so it remains visible before truncation.
- Keep the full value concise enough to scan in a tooltip.

# API reference

## Props

> Extends: `BoxProps`, `StylesApiProps<EllipsisTextFactory>`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`children`** `ReactNode` · required · default: `undefined` — Consumers MUST provide the content rendered inside the truncated text, and that value can also be used as the tooltip label when overflow occurs.
**`variant`** `TextProps['variant']` · optional · default: `undefined` — Consumers MAY use this text variant to align the truncated content with surrounding typography.
**`lineClamp`** `TextProps['lineClamp']` · optional · default: `undefined` — Consumers MAY set this line clamp for multi-line truncation; when omitted, the component uses single-line ellipsis behavior.
**`tooltipProps`** `Partial<Omit<TooltipProps, 'label' | 'opened' | 'children'>>` · optional · default: `{}` — Consumers MAY customize the internal Mantine `Tooltip`, but MUST NOT provide `label`, `opened`, or `children`.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `EllipsisText.Props`
- `EllipsisText.StylesNames`
- `EllipsisText.Factory`

## Usage

Use `EllipsisText` to truncate long text inside a constrained container. The most common use case is a single-line label that shows the full value on hover when it overflows.

```tsx
import {EllipsisText} from '@coveord/plasma-mantine';

function Example() {
    return <EllipsisText maw={250}>This is a very long text that is truncated with an ellipsis.</EllipsisText>;
}
```

---

[Full Plasma documentation]({{BASE_URL}})
