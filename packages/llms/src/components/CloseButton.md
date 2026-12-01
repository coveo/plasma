---
name: CloseButton
description: Icon-only button for closing or dismissing an interface element.
---

# Guidelines

## Overview

The `CloseButton` provides a consistent, lightweight close action for overlays and removable items. It keeps the dismiss affordance, a small cross icon, the same across the product.

## When to use

- To dismiss a modal, drawer, popover, notification, alert, or banner.
- To remove a tag, chip, or filter from a selection.
- To provide a compact close action within a dismissible element.

## When not to use

- If the action needs a visible label, use a `Button.Tertiary` labeled **Close** or **Dismiss**.
- For deleting data or triggering another destructive action. The `CloseButton` communicates closure, not deletion.
- For a prominent cancel action in a form footer, use a `Button.Tertiary` labeled **Cancel**.
- If nothing is being closed or removed, use an `ActionIcon` with an appropriate icon and label.

## Best practices

- Use `size="md"` for standalone overlays such as modals and drawers, and `size="sm"` for compact items such as chips, tags, and inline alerts.
- Provide a specific `aria-label`, such as **Close notification** or **Remove tag: Sales**, when the default **close** label does not identify the target clearly.
- Never make the `CloseButton` the only way to close a modal. Pair it with another keyboard-accessible way to dismiss it, such as a **Cancel** button, the Escape key, or a backdrop click.
- Return focus to the element that opened an overlay after it closes.
- Stop event propagation when you place a `CloseButton` inside an element that already has a click handler.

# API reference

## Props

> Extends: `CloseButtonProps` from `@mantine/core`. No additional Plasma-specific props beyond the Mantine base component.

**`size`** `'sm' | 'md'` · optional · default: `'md'` — Controls the icon size. `sm` renders a 12 px icon; `md` renders a 16 px icon.

## Usage

```tsx
import {CloseButton, TextInput} from '@coveord/plasma-mantine';
import {useState} from 'react';

// Clear button inside an input
function ClearableInput() {
    const [value, setValue] = useState('');
    return (
        <TextInput
            value={value}
            onChange={(event) => setValue(event.currentTarget.value)}
            rightSection={
                value ? <CloseButton size="sm" aria-label="Clear value" onClick={() => setValue('')} /> : null
            }
        />
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
