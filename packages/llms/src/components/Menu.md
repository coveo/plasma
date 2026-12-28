---
name: Menu
description: Groups contextual commands in a compact dropdown near their trigger.
---

# Guidelines

## Overview

`Menu` keeps secondary and overflow actions available without giving each action permanent space in the layout.

It suits overflow actions, row actions, bulk actions, and command groups that need to stay close to their trigger.

## When to use

- Actions relate to a nearby trigger, selected item, or group of records.
- Secondary commands would compete with more important visible actions.
- Users need a compact list of related commands that is easier to scan than several visible buttons.

## When not to use

- If the action is primary or used frequently, keep it visible with a `Button` or `ActionIcon`.
- If users need to compare complex options or enter information, use form controls.
- If the choices navigate between major sections, use the navigation structure instead.
- If the dropdown holds controls or details rather than commands, use `Popover`.
- If hiding the actions would make the workflow hard to discover, keep them visible. Never make a menu the only path to an important action.

## Best practices

- Always give the trigger a clear label or accessible name.
- Group related actions with `Menu.Label` and `Menu.Divider`. Never mix unrelated commands in one menu without grouping.
- Keep important and frequent actions visible outside the menu.
- Hide items the user doesn't have the privilege for. Explain a disabled item with `disabledTooltip`, unless the reason is already visible nearby.
- Always set `color="red"` on the `Menu.Item` of a destructive action. Never build a separate component for it.
- When the trigger sits at the right edge of its container, open the menu with `position="bottom-end"`, or `position="top-end"` when it opens upward, so the dropdown lines up with the trigger's right edge.
- Wrap the items of a long list in a `ScrollArea.Autosize` and add `Menu.Search` above it, outside the scroll area, so the search stays pinned while the list scrolls.
- Set `floatingStrategy="fixed"` on a `Menu.Sub` placed inside a scroll area. Otherwise the scroll area clips its dropdown and pushes it over the parent menu.

## Content guidelines

- Start item labels with a specific verb, such as **Archive selected**.
- Keep labels concise and make destructive consequences explicit.
- Write disabled tooltips that explain how to make the action available.

# API reference

## Props

_No additional props beyond the Mantine base component._

## Sub-components

Plasma overrides `Menu.Item` transparently to add disabled tooltip support. All other sub-components are standard Mantine (`Menu.Label`, `Menu.Divider`, `Menu.Sub`, `Menu.Search`), styled by the Plasma theme: uppercase group labels, 8px item and dropdown padding, and `color="red"` for destructive items.

- `Menu.Item` — extends Mantine's `Menu.Item` with `disabledTooltip` and `disabledTooltipProps`

### Menu.Item additional props

**`disabledTooltip`** `string` · optional · default: `undefined` — Tooltip text MAY be provided to explain why a disabled item cannot be activated.
**`disabledTooltipProps`** `TooltipProps` · optional · default: `undefined` — Additional tooltip configuration MAY be provided for the disabled-state tooltip and SHOULD complement Plasma-managed fields.

## Usage

```tsx
import {Button, Menu} from '@coveord/plasma-mantine';

function Example() {
    return (
        <Menu shadow="md" width={220}>
            <Menu.Target>
                <Button.Secondary>Bulk actions</Button.Secondary>
            </Menu.Target>

            <Menu.Dropdown>
                <Menu.Label>Records</Menu.Label>
                <Menu.Item onClick={() => {}}>Archive selected</Menu.Item>
                <Menu.Item
                    disabled
                    disabledTooltip="Select at least one record before exporting."
                    disabledTooltipProps={{multiline: true, w: 240}}
                >
                    Export selected
                </Menu.Item>
                <Menu.Divider />
                <Menu.Item color="red" onClick={() => {}}>
                    Delete selected
                </Menu.Item>
            </Menu.Dropdown>
        </Menu>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
