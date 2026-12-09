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

## Close button

The close button (`withCloseButton`) lets users hide an alert once they have read it. Offer it only when hiding the message has no consequence.

| Alert                        | Close button | Why                                                              |
| ---------------------------- | ------------ | ---------------------------------------------------------------- |
| Information, Advice, Success | Optional     | The message is useful once and hiding it doesn't hide a problem. |
| Warning                      | Avoid        | Users can proceed, but the risk should stay visible.             |
| Critical                     | Never        | Closing it would hide an unresolved problem.                     |

- Add a close button to a warning only if the risk stays visible somewhere else after it's closed, such as in a status or a field message.
- Remove a critical alert when the problem is fixed, not when the user dismisses it.
- Never make closing an alert a step users must take to continue. Closing only hides the message.
- Don't close alerts automatically after a delay. Use a `Notification` for transient feedback.
- Give the close button an accessible name with `closeButtonLabel`, such as "Close", and remove the alert in `onClose`.
- Keep closing behavior consistent for the same kind of alert across the product.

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

```tsx
import {Alert} from '@coveord/plasma-mantine';
import {useState} from 'react';

// Closable alert: low-impact information the user only needs once
function NewFeatureAlert() {
    const [visible, setVisible] = useState(true);

    if (!visible) {
        return null;
    }

    return (
        <Alert.Information
            title="New filters available"
            withCloseButton
            closeButtonLabel="Close"
            onClose={() => setVisible(false)}
        >
            You can now filter results by source type.
        </Alert.Information>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
