---
name: Switch
description: Toggle control for a binary on/off setting, with optional group support for multiple related toggles.
---

# Guidelines

## Overview

The `Switch` communicates the current state of an independent setting and lets users change it directly. The change can apply immediately or be saved with the surrounding form, depending on the flow.

Use `Switch.Group` when several related settings remain independent from one another.

## When to use

- Users turn a true binary setting on or off, such as notifications, dark mode, or a feature flag.
- The control represents states such as enabled, visible, or active.
- Several independent settings share one category. Group them under a shared label with `Switch.Group` instead of repeating individual labels.

## When not to use

- For mutually exclusive options, use a `Radio` or `SegmentedControl`.
- For selecting any number of options from a set, use a `Checkbox`.
- For destructive or irreversible actions, use an explicit confirmation flow. A switch implies safety and immediacy.

## Best practices

- Always give every switch a visible, programmatically associated `label`. Never rely only on an icon or surrounding text.
- Describe the active state, not the action of toggling it.
- Add a concise `description` when users need to understand the setting's effect.
- Keep grouped switches independent. Use a different control, such as `Radio.Group`, when only one option can be active.
- Show the current state when a switch is disabled or read-only, so users understand the system's configuration.

## Content guidelines

- Use labels such as **Email notifications**, not **Enable email notifications**.
- Keep descriptions to one sentence and explain the result of turning the setting on.

# API reference

## States

- **Unchecked / checked**: controlled via `checked` prop.
- **Disabled**: non-interactive.
- **Read-only**: non-interactive but communicates the value clearly.
- **Error**: shows validation feedback below the control.

## Interaction notes

- Toggling fires `onChange` immediately; whether the change applies right away or is saved with the surrounding form is up to the consumer.
- Inside `Switch.Group`, each `Switch` carries its own `value` string; the group's `value` array reflects which switches are on.
- The underlying element is a native `<input type="checkbox" role="switch">`, so screen readers announce it as a switch.
- `description` and `error` text are linked via `aria-describedby` by Mantine automatically.

## Props

> Extends: Mantine `SwitchProps`. No additional Plasma-specific props — refer to [Mantine Switch docs](https://mantine.dev/core/switch/) for the full API.

_No additional props beyond the Mantine base component._

## Sub-components

- `Switch.Group` — wraps multiple `Switch` controls under a shared label; manages a `string[]` value.

## Usage

```tsx
import {Group, Switch} from '@coveord/plasma-mantine';
import {useState} from 'react';

// Single switch
function SingleExample() {
    const [checked, setChecked] = useState(false);
    return (
        <Switch
            label="Email notifications"
            description="Receive a daily digest of activity."
            checked={checked}
            onChange={(e) => setChecked(e.currentTarget.checked)}
        />
    );
}

// Group of switches
function GroupExample() {
    return (
        <Switch.Group label="Notification channels" description="Choose which channels to enable.">
            <Group mt="xs">
                <Switch value="email" label="Email" />
                <Switch value="sms" label="SMS" />
                <Switch value="push" label="Push" />
            </Group>
        </Switch.Group>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
