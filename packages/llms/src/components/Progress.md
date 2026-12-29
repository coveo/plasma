---
name: Progress
description: Horizontal bar that shows how far a measurable task or process has advanced.
---

# Guidelines

## Overview

The `Progress` gives users a proportional view of completion when a task has a known endpoint.

It provides more concrete feedback than an indeterminate loading indicator such as `Loader`.

## When to use

- A task has a measurable value between 0 and 100.
- Users benefit from seeing advancement toward a known endpoint, such as a file upload, onboarding steps, or form completion.
- Semantic color helps communicate the health or outcome of the process alongside its magnitude.

## When not to use

- When progress can't be measured, use a `Loader` or `Skeleton`.
- For a circular presentation, use `RingProgress` or `SemiCircleProgress`.
- For a distribution or proportion that isn't progress, use a suitable data visualization.

## Best practices

- Pair the bar with visible text when the exact value matters.
- Add a visible label or `aria-label` that names what the bar measures.
- Announce meaningful dynamic updates with a live region, such as `role="status"` or `aria-live` on the wrapping region.
- Use color consistently for information, success, caution, and error states.
- When the bar measures usage against a limit, such as a quota, follow the Show usage against a limit pattern.
- Keep the bar wide enough to read. 300 px is a useful minimum.

# API reference

## Semantic colors

`Progress` has no semantic `variant` prop. Map the intent to a colour token and pass it to Mantine's `color` prop:

| Intent           | Colour token   |
| ---------------- | -------------- |
| `info` (default) | primary colour |
| `success`        | `success`      |
| `caution`        | `warning`      |
| `error`          | `critical`     |

Use `info` for neutral progress, `success` for completed or healthy, `caution` for warnings, and `error` for failures or risk.

## Props

_No additional props beyond the Mantine base component._

> Extends: `ProgressProps` from `@mantine/core`. Refer to Mantine documentation for all available props.

## Usage

```tsx
import {Progress} from '@coveord/plasma-mantine';

const colorMapping = {
    info: 'var(--mantine-primary-color-filled)',
    success: 'success',
    caution: 'warning',
    error: 'critical',
} as const;

function Example() {
    return <Progress value={65} w={300} color={colorMapping['success']} aria-label="Profile completion" />;
}
```

---

[Full Plasma documentation]({{BASE_URL}})
