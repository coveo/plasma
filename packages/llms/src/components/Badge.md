---
name: Badge
description: Compact label that communicates status, category, count, or other metadata near an item.
---

# Guidelines

## Overview

The `Badge` makes short metadata easy to scan without interrupting the surrounding content.

Its semantic sub-components provide consistent emphasis for neutral, success, warning, critical, and disabled states.

## When to use

- Add a short status, category, count, or metadata label to a list item, card, or heading.
- Show a state or category that needs to be visible but not interruptive.
- Show a textual state that needs more context than an icon alone.

## When not to use

- For a message that needs explanation or action, use an `Alert` or inline text.
- For a small semantic marker without text, or when space is very constrained, use a `StatusToken`.
- For an interactive value, use a button, link, or selection control. Never use a badge as a button.
- Never use a badge for a long label or an explanatory message, since it can't be scanned as metadata.

## Best practices

- Choose the semantic sub-component by meaning, not visual preference.
- Use `Badge.Success`, `Badge.Warning`, and `Badge.Critical` consistently for matching states.
- Use the default `small` size in dense lists and inline metadata, and `large` only for a standalone status indicator.

## Content guidelines

- Keep labels to one to three words.
- Use concise nouns or state labels instead of sentences.
- Use consistent wording for badges in the same set.

# API reference

## Variants

- Ignore Mantine's `color`/`variant` props for choosing status; select meaning through the Plasma sub-components below.
- Use `Badge.Primary` for the most prominent neutral label on an item.
- Use `Badge.Secondary` for lower-emphasis neutral metadata.
- Use `Badge.Success` for healthy, enabled, or completed states.
- Use `Badge.Warning` for cautionary states.
- Use `Badge.Critical` for error or failure states.
- Use `Badge.Disabled` for unavailable or inactive states.

## Props

> Extends: `BadgeProps` (sub-components use `SemanticBadgeProps`, a restricted subset). Only Plasma-specific props are listed below; inherited props MUST be referenced in Mantine documentation.

**`size`** `'small' | 'large'` · optional · default: `'small'` — Controls the badge height and text size.
**`on`** `'light' | 'dark'` · optional · default: current colour scheme — Forces the light or dark colour variant.

## Sub-components

Plasma provides pre-configured sub-components as convenience wrappers. You SHOULD use these over setting props manually.

- `Badge.Primary`
- `Badge.Secondary`
- `Badge.Success`
- `Badge.Warning`
- `Badge.Critical`
- `Badge.Disabled`

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `Badge.Props`
- `Badge.StylesNames`
- `Badge.CssVariables`
- `Badge.Factory`
- `Badge.{Primary, Secondary, Success, Warning, Critical, Disabled}.Props`

## Usage

```tsx
import {Badge} from '@coveord/plasma-mantine';

<Badge.Primary>Active</Badge.Primary>
<Badge.Success>Enabled</Badge.Success>
<Badge.Critical>Error</Badge.Critical>
```

---

[Full Plasma documentation]({{BASE_URL}})
