---
name: Popover
description: Floating panel (popup, flyout, dropdown panel) opened by clicking a button, for short interactive content anchored to that button; for a hover hint, use Tooltip.
---

# Guidelines

## Overview

`Popover` shows a small panel next to the button that opens it, so users reach a few controls or details without leaving the page. It closes on an outside click, and on Escape when focus is inside the panel (see `trapFocus`), which suits content users can dismiss.

## When to use

- Short content or a few controls belong next to the button that opens them.
- Users act on the content without leaving the page behind it.

## When not to use

- If a hint appears on hover or focus, use `Tooltip`.
- If an icon explains a label or a field, use `ContextualHelp`.
- If the panel lists values to pick, use `Select` or `Combobox`.
- If the panel is a list of commands, use `Menu`.
- If the user confirms a destructive action, use `Prompt`.

## Best practices

- Always open a popover from a `Button` or an `ActionIcon`, not from a `Badge` or plain text.
- Don't put content the user needs to finish the task in a popover. Use inline content or a `Modal` instead, because an outside click closes the popover before the user is done.
- Don't open another `Popover` or a `Modal` from a popover. Use a `Modal` in place of the popover, because stacked overlays lose focus and dismissal order.
- Add a `CloseButton` when the dropdown holds inputs or buttons.

# API reference

## Interaction notes

- `Popover` MUST have `trapFocus` when its dropdown includes inputs or buttons, because its portaled dropdown is out of tab order.
- An input with its own dropdown inside a `Popover.Dropdown` MUST render that dropdown without a portal; otherwise a click on one of its options counts as an outside click and closes the popover. Use `comboboxProps={{withinPortal: false}}` on `Select`, `MultiSelect`, `Autocomplete` and `TagsInput`, and `popoverProps={{withinPortal: false}}` on `DatePickerInput`, `MonthPickerInput`, `YearPickerInput` and `TimePicker`.
- `Popover` SHOULD have `returnFocus` when it has `trapFocus`.
- `Popover` closes on a click outside its target and dropdown. It closes on Escape only when focus is inside the dropdown: a click on the target leaves focus on the target unless `trapFocus` is set.

## Props

_No additional props beyond the Mantine base component._

## Sub-components

All sub-components are standard Mantine.

- `Popover.Target`
- `Popover.Dropdown`
- `Popover.ContextMenu`: a target that opens the dropdown on right-click, or on a long press on touch devices, positioned at the cursor.

## Usage

A status filter opened from a toolbar button. Each checkbox change applies at once, so closing the panel loses nothing. Focus moves into the panel on open and returns to the button on close.

```tsx
import {Button, Checkbox, CloseButton, Group, Popover, Stack, Text} from '@coveord/plasma-mantine';
import {useState} from 'react';

const statuses = ['Active', 'Paused', 'Error'];

// The parent owns the selection, and each change applies the filter.
function StatusFilter({value, onChange}: {value: string[]; onChange: (statuses: string[]) => void}) {
    const [opened, setOpened] = useState(false);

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
                <Checkbox.Group label="Status" value={value} onChange={onChange}>
                    <Stack gap="xs" mt="xs">
                        {statuses.map((status) => (
                            <Checkbox key={status} value={status} label={status} />
                        ))}
                    </Stack>
                </Checkbox.Group>
            </Popover.Dropdown>
        </Popover>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
