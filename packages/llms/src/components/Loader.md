---
name: Loader
description: Animated spinner that indicates an asynchronous operation is in progress.
---

# Guidelines

## Overview

The `Loader` reassures users that the application is working when progress can't be measured or the final layout is unknown, so the interface doesn't look frozen.

Use it for inline, section-level, or page-level loading states.

## When to use

- Content is loading and its shape isn't known, such as the first load of a data table.
- A section or view is waiting for an asynchronous operation.
- A compact interface needs an inline loading indicator.

## When not to use

- When completion can be measured, use `Progress`.
- When the shape of incoming content is known, use `Skeleton`.
- Inside a button, use the `Button` loading state. Never place a `Loader` inside a `Button`.
- Avoid showing a loader for near-instant operations, under about 300 ms, that would make it flash. Consider a debounce or a minimum display duration.

## Best practices

- Use a size that fits the surrounding interface: `sm` for compact interfaces such as table cells or small panels, `md` for sections, and `lg` for full-page or prominent loading states.
- Center section-level loaders within their container.
- Always add `aria-busy="true"` to the loading region or provide an accessible live announcement. The `Loader` itself isn't announced to screen readers.
- Replace the loader with an error state if the operation fails. Never leave it visible indefinitely.
- Remove the loader as soon as the operation finishes.

# API reference

## States

`Loader` is itself a state indicator — it has no internal states. Show or hide it conditionally based on your loading flag.

## Props

> Extends: `LoaderProps` from `@mantine/core`.

_No additional props beyond the Mantine base component._

Key props relevant to Plasma usage patterns:

**`size`** `'sm' | 'md' | 'lg' | number` · optional · default: `'md'` — Controls the diameter of the spinner.

**`color`** `string` · optional — Mantine color key or CSS color value; defaults to the theme's primary color.

**`type`** `'circle' | 'oval' | 'bars' | 'dots'` · optional · default: `'circle'` — Visual style of the spinner.

## Usage

```tsx
import {Loader} from '@coveord/plasma-mantine';

// Section-level loader
function SectionLoader() {
    return (
        <div style={{display: 'flex', justifyContent: 'center', padding: 32}}>
            <Loader />
        </div>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
