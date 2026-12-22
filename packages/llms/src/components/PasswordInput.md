---
name: PasswordInput
description: Password field that masks sensitive values and lets users reveal them temporarily.
---

# Guidelines

## Overview

`PasswordInput` protects passwords, tokens, and other secret values from casual viewing during entry.

It keeps the value masked by default while providing a built-in reveal action for verification. A read-only style keeps a secret in a field layout when users can review it but not edit it.

## When to use

- Users enter a password, secret, token, or similar sensitive value.
- The value should be masked by default but available for temporary verification.
- A secret must remain in a field layout while edits are unavailable.

## When not to use

- Use `TextInput` for values that are not sensitive.
- Avoid masking values users need to scan or compare frequently.
- Avoid masking when it makes the task harder without protecting anything meaningful.
- Pair a read-only input with `CopyToClipboard` when users primarily need to copy a generated secret.

## Best practices

- Provide a visible label that identifies the expected secret.
- Use `readOnly` when users can review the value but cannot edit it.
- Use `disabled` only when the field is unavailable, never for a value that should stay readable.
- Give users a copy action, such as `CopyToClipboard`, for a generated secret they need elsewhere.
- Keep requirements visible instead of relying on placeholder text.

## Content guidelines

- Name the specific secret in the label, such as **Database password**.
- State format or rotation requirements in the description.
- Explain how to fix the value in validation messages.

# API reference

## States

- **Read-only**: `readOnly` without `disabled` applies the read-only style. The reveal button stays available.
- **Disabled**: the reveal button is hidden.

## Interaction notes

- The reveal button is a toggle: the value stays visible until the user selects the button again.
- The reveal button has the accessible name `Toggle password visibility` and exposes `aria-pressed`. Pass `visibilityToggleButtonProps={{'aria-label': '...'}}` to change or translate the name.
- The reveal button is not in the tab order by default. `visibilityToggleFocusable` MAY be set to make it keyboard focusable.
- `rightSection` replaces the reveal button.
- Control the revealed state with `visible` and `onVisibilityChange`, or set `defaultVisible`.

## Props

_No additional props beyond the Mantine base component._

## Usage

```tsx
import {PasswordInput} from '@coveord/plasma-mantine';

function Example() {
    return <PasswordInput label="Database password" />;
}
```

---

[Full Plasma documentation]({{BASE_URL}})
