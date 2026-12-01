---
name: Popover
description: Floating panel (popup, flyout, dropdown panel) opened by clicking a button, for short interactive content anchored to that button; for a hover hint, use Tooltip.
---

# Guidelines

## Overview

`Popover` shows a small panel next to the button that opens it, so users reach a few controls or details without leaving the page. It closes on Escape or an outside click, which suits content users can dismiss.

## When to use

- Short content or a few controls belong next to the button that opens them.
- Users act on the content without leaving the page behind it.

## When not to use

- If a hint appears on hover or focus, use `Tooltip`.
- If an icon explains a label or a field, use `ContextualHelp`.
- If the panel lists values to pick, use `Select` or `Combobox`.
- If the user confirms a destructive action, use `Prompt`.

## Best practices

- Always open a popover from a `Button` or an `ActionIcon`, not from a `Badge` or plain text.
- Don't include content the user needs to finish the task in a popover; use inline content or a `Modal`, because an outside click closes it and discards input.
- Do not open another `Popover` or a `Modal` from a popover, because stacked overlays lose focus and dismissal order. Use a `Modal` in place of the popover.
- Add a `CloseButton` when the dropdown holds inputs or buttons.

# API reference

## Interaction notes

- `Popover` MUST have `trapFocus` when its dropdown includes inputs or buttons, because the portaled dropdown sits outside the tab order.
- `Popover` SHOULD have `returnFocus` when it has `trapFocus`.
- `Select` MUST have `comboboxProps={{withinPortal: false}}` inside a `Popover.Dropdown`, because a portaled list closes the popover on pick.
- `Popover` closes on Escape and on a click outside its target and dropdown.

## Props

_No additional props beyond the Mantine base component._

## Sub-components

All sub-components are standard Mantine.

- `Popover.Target`
- `Popover.Dropdown`

## Usage

A status filter opened from a toolbar button. Focus moves into the panel on open and returns to the button on close.

```tsx
import {Button, Checkbox, CloseButton, Group, Popover, Stack, Text} from '@coveord/plasma-mantine';
import {useState} from 'react';

const statuses = ['Active', 'Paused', 'Error'];

// Filter panel opened from a toolbar button: focus moves into the panel on open and returns to the button on close.
function StatusFilter({onApply}: {onApply: (statuses: string[]) => void}) {
    const [opened, setOpened] = useState(false);
    const [selected, setSelected] = useState<string[]>([]);

    return (
        <Popover opened={opened} onChange={setOpened} width={240} trapFocus returnFocus>
            <Popover.Target>
                <Button.Secondary onClick={() => setOpened((current) => !current)}>Filters</Button.Secondary>
            </Popover.Target>
            <Popover.Dropdown>
                <Group justify="space-between">
                    <Text fw={500}>Filters</Text>
                    <CloseButton aria-label="Close filters" onClick={() => setOpened(false)} />
                </Group>
                <Checkbox.Group label="Status" value={selected} onChange={setSelected}>
                    <Stack gap="xs" mt="xs">
                        {statuses.map((status) => (
                            <Checkbox key={status} value={status} label={status} />
                        ))}
                    </Stack>
                </Checkbox.Group>
                <Button.Primary
                    mt="sm"
                    onClick={() => {
                        onApply(selected);
                        setOpened(false);
                    }}
                >
                    Apply
                </Button.Primary>
            </Popover.Dropdown>
        </Popover>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
