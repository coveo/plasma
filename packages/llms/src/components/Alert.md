---
name: Alert
description: Persistent callout that communicates contextual information, advice, warnings, errors, or success.
---

# Guidelines

## Overview

The `Alert` keeps an important message visible near the page, form, or workflow it affects, so users can notice, read, and act on it without relying on hover or transient feedback.

Use its semantic sub-components to give each message a consistent icon and visual treatment.

## When to use

- A message needs to remain visible in the page layout until the user has had a chance to read it.
- Users need context, advice, or feedback near related content.
- The message matters more than helper text but doesn't require an interruption.
- The information is important and shouldn't depend on hover or focus, as it would in a `Tooltip`.

## When not to use

- For lightweight, transient feedback, use a `Notification`.
- For optional field clarification, use helper text or `ContextualHelp`.
- For a blocking decision the user has to make before continuing, use a `Prompt` or `Modal`.
- For a compact status, use a `Badge` or `StatusToken`.

## Best practices

- Select intent with `Alert.Information`, `Alert.Advice`, `Alert.Warning`, `Alert.Critical`, or `Alert.Success`.
- Match the alert intent to the importance of the message. Never use `Alert.Critical` for neutral information.
- Group related messages instead of stacking several alerts.
- Link to supporting content instead of placing long documentation in an alert.

## Content guidelines

- Write a short title that states the purpose of the message.
- Explain the impact or next step in the body.
- For critical alerts, make the consequence and recovery path clear.

# API reference

## Variants

- Ignore Mantine's `color`/`variant` props for choosing intent; select the message type through the Plasma sub-components below.
- Use `Alert.Information` for neutral contextual information.
- Use `Alert.Advice` for recommendations or next-best-action guidance.
- Use `Alert.Warning` when users can proceed but should be careful.
- Use `Alert.Critical` for errors, failures, or blocking issues.
- Use `Alert.Success` for persistent success states that remain relevant in context.

## Props

_No additional props beyond the Mantine base component._

## Sub-components

Plasma provides pre-configured sub-components as convenience wrappers. You SHOULD use these over setting props manually.

- `Alert.Information`
- `Alert.Advice`
- `Alert.Warning`
- `Alert.Critical`
- `Alert.Success`

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `Alert.Props`
- `Alert.StylesNames`
- `Alert.CssVariables`
- `Alert.Factory`
- `Alert.{Information, Advice, Warning, Critical, Success}.Props`

## Usage

```tsx
import {Alert} from '@coveord/plasma-mantine';

<Alert.Information title="Note">This is an informational message.</Alert.Information>
<Alert.Warning title="Warning">Proceed with caution.</Alert.Warning>
<Alert.Critical title="Error">Something went wrong.</Alert.Critical>
```

---

[Full Plasma documentation]({{BASE_URL}})
