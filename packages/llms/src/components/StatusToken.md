---
name: StatusToken
description: Compact icon that communicates an object's semantic status.
---

# Guidelines

## Overview

The `StatusToken` helps users scan state, health, progress, or recency in dense interfaces such as tables and lists.

Its color and shape support nearby status text rather than replacing it.

## When to use

- A compact marker supports a nearby status label.
- Space is constrained in a table, list, or similar dense layout.
- The status maps to a supported semantic variant.

## When not to use

- When the status text needs to be visible, use a `Badge`.
- When users need an explanation or recovery action, use an `Alert`.
- For a semantic cue attached to explanatory text, use an `InfoToken`.
- When the status is the main content of the item and needs a full label, use a `Badge` or text.
- When the token would appear without adjacent context, such as a label, a column heading, or a legend.
- Never use a status token as an interactive control.

## Best practices

- Match the variant to the state it represents.
- Use the same variant consistently for the same meaning, and never use similar colors for different meanings in the same view.
- Provide nearby text, a table heading, a legend, or an accessible label so the meaning is clear.
- Never rely on color or icon shape alone for critical meaning.

# API reference

## Variants

- Use `success` for healthy or completed states.
- Use `caution` for warning or attention states.
- Use `error` for failure or critical states.
- Use `waiting` for pending or in-progress states.
- Use `disabled` for unavailable states.
- Use `edited` or `new` for recently changed or newly created items.

## Props

> Extends: `BoxProps`, `StylesApiProps<StatusTokenFactory>`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`size`** `'sm' | 'lg'` · optional · default: `'lg'` — The size of the token MAY be set to control the rendered icon dimensions.
**`variant`** `'success' | 'caution' | 'error' | 'disabled' | 'waiting' | 'edited' | 'new'` · required — The variant of the token MUST match the status semantics you need to communicate.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `StatusToken.Props`
- `StatusToken.CssVariables`
- `StatusToken.Factory`

## Usage

Use `success` for healthy or completed states, `caution` for warnings, `error` for failures, `waiting` for in-progress work, and `edited` or `new` for recently changed items.

```tsx
import {StatusToken} from '@coveord/plasma-mantine';

<StatusToken variant="success" />
<StatusToken variant="caution" />
<StatusToken variant="error" />
<StatusToken variant="waiting" />
<StatusToken variant="edited" />
<StatusToken variant="new" />
```

---

[Full Plasma documentation]({{BASE_URL}})
