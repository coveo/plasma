---
name: ScrollArea
description: Container that clips overflowing content and adds a styled scrollbar within a fixed-height or fixed-width region.
---

# Guidelines

## Overview

The `ScrollArea` keeps a panel, sidebar, list, or log within a stable region while its content grows. It provides scrolling inside the component instead of expanding the surrounding layout, with a consistent themed scrollbar in place of the browser's native one.

## When to use

- Variable content must stay within a fixed-height or fixed-width region.
- A panel, sidebar, list, or log needs its own scrolling boundary.
- A consistent themed scrollbar supports the surrounding interface.
- You need fine-grained control over scroll behavior, such as the scroll offset, scrolling an item into view, or when the scrollbar shows.

## When not to use

- The full page should scroll through normal document flow.
- Content always fits within the available region.
- A single line only needs truncation. Use `EllipsisText` instead.

## Best practices

- Always set an explicit height or width, such as `h`, so overflow has a defined boundary. Without it, the area grows with its content and never scrolls.
- Use `ScrollArea.Autosize` when the region should grow to a maximum before scrolling.
- Use `type="always"` when users must always see that the content scrolls, such as in long lists or logs.
- Always keep interactive content keyboard reachable, and never trap focus.
- Add an appropriate label or landmark, such as an `aria-label`, when the scrolling boundary has a distinct meaning, such as a message thread.

# API reference

## Interaction notes

The scrollbar appears within the component's own bounds and does not affect the surrounding layout. Scrolling is keyboard-accessible; the focused element inside scrolls into view automatically.

The default `type` is `hover`, which shows the scrollbar only while the user hovers over the area. `type="always"` keeps it visible.

## Props

_No additional props beyond the Mantine base component._

> Extends: `ScrollAreaProps` from `@mantine/core`. Refer to Mantine documentation for all available props including `type`, `offsetScrollbars`, `scrollbarSize`, and `onScrollPositionChange`.

## Sub-components

- `ScrollArea.Autosize` — variant that grows up to a `mah` (max-height) before enabling scroll, rather than requiring a fixed height.

## Usage

```tsx
import {ScrollArea} from '@coveord/plasma-mantine';

function Example() {
    return (
        <ScrollArea h={250} w={300}>
            {/* Content that may exceed 250px in height */}
            <p>Long content goes here…</p>
        </ScrollArea>
    );
}

// Grows to content, then scrolls beyond 300px
function AutosizeExample() {
    return (
        <ScrollArea.Autosize mah={300} w={300}>
            <p>Adaptive content goes here…</p>
        </ScrollArea.Autosize>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
