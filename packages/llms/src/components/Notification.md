---
name: Notification
description: Toast notification that communicates the outcome of an action with info, success, warning, or error severity.
---

# Guidelines

## Overview

The `Notification` provides timely, non-blocking feedback that users can understand at a glance. It appears briefly as a toast in the corner of the screen, then disappears on its own.

Because it's transient, it suits low-priority feedback that users should see but don't need to act on immediately. Use the notification system API to manage placement, timing, and multiple messages consistently.

## When to use

- Confirm an action completed successfully, such as **Changes saved**.
- Report that a background task finished or failed.
- Share a non-blocking warning or an asynchronous loading state.

## When not to use

- For critical feedback that users can't miss or must act on, use a `Prompt` or a persistent `Alert`. Toasts close on their own and can be missed.
- For an error that blocks progress, show the error near the affected content. A toast isn't enough.
- For field-specific feedback, including form validation errors, use inline validation.
- For a message that stays in the page until the user acts on it, use an `Alert`.
- If many similar events occur together, such as in a bulk operation, summarize them in one notification instead of stacking toasts.

## Best practices

- Prefer the `notifications` system API for transient toasts, so they're queued, dismissed, and announced consistently.
- Choose the severity that matches the message: info for neutral information, success for a positive confirmation, warning when something may go wrong and users should review it, and error when something went wrong and users may need to act.
- Never use the error severity for an informational message just to draw attention.
- Always pair the severity color with a matching icon, so meaning doesn't depend on color alone. The icon complements the text and never replaces it.
- Always include a descriptive title and a message body, so every user understands the context.
- Transition loading notifications to success or error when the operation finishes, instead of letting them disappear abruptly.
- Keep recovery guidance visible elsewhere when users may need it after the toast closes.

## Content guidelines

- Write a short title, three to six words, that states the outcome. Say what happened, not what to do.
- Keep the message brief and easy to scan, two lines at most.
- For errors and warnings, explain what users can do next. Avoid vague messages such as **Something went wrong** with no recovery path.

# API reference

## Variants

There is no semantic `variant` prop. Convey severity through the `color` prop and a matching `icon`:

- `info` — neutral information, no action required
- `success` — positive confirmation
- `warning` — something may go wrong; user should review
- `error` — something went wrong; user may need to act

## States

- **Default** — shows icon, optional title, and message body
- **Loading** — set `loading` to `true` to replace the icon with a spinner; use while awaiting an async result

## Interaction notes

- Toasts shown via `notifications.show()` auto-dismiss after a configurable timeout.

## Props

_No additional props beyond the Mantine base component._

> Extends: `NotificationProps` from `@mantine/core`. Refer to [Mantine Notification documentation](https://mantine.dev/core/notification/) for the full prop list.

Key props in practice:

- **`title`** `ReactNode` — Notification heading
- **`children`** `ReactNode` — Notification message body
- **`icon`** `ReactNode` — Icon displayed on the left; SHOULD match the intended severity
- **`loading`** `boolean` — Replaces the icon with a spinner
- **`withCloseButton`** `boolean` — Shows or hides the dismiss button (default `true`)

## Usage

```tsx
import {notifications} from '@coveord/plasma-mantine/notifications';
import {IconAlertSquareFilled} from '@coveord/plasma-react-icons';

// Toast via notifications system
function showError() {
    notifications.show({
        title: 'Export failed',
        message: 'The file could not be generated. Try again or contact support.',
        icon: <IconAlertSquareFilled size={20} color="var(--mantine-color-red-4)" />,
    });
}
```

---

[Full Plasma documentation]({{BASE_URL}})
