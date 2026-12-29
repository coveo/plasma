---
name: ActionBar
description: Floating bar, fixed to the bottom of the viewport, that shows the selection count and the actions available for the current selection.
---

# Guidelines

## Overview

The `ActionBar` appears at the bottom of the viewport when users select items, such as table rows. It keeps bulk actions within reach while users scroll, and lets them clear the selection in one click.

## When to use

- Users select one or more items and need actions that apply to the whole selection.
- The list is long enough that a toolbar at the top would scroll out of view.

## When not to use

- For actions on a single item, use row or card actions.
- For actions that save or discard edits to the whole page, use a `StickyFooter`.

## Best practices

- Show the bar only while a selection exists. Never keep it open when the selection is empty.
- Start the bar with the selection count as `Text size="sm" fw={500} px="xs"`, followed by an `ActionBar.Divider`.
- Show the most frequent actions as `Button.Tertiary`, and use `Button.DestructiveTertiary` for destructive actions.
- When the bar holds more than three or four actions, move the less frequent ones into an overflow `Menu` with `position="top-end"` and an `ActionIcon.Quaternary size="lg"` target showing `IconDots`.
- End the bar with an `ActionBar.Divider` and an `ActionBar.CloseButton`, and make `onClose` clear the selection.
- Set `withBorder` to `false` when the shadow alone separates the bar from the surface below.

## Content guidelines

- Write the count as **3 selected**.
- Label actions with short verbs, such as **Delete** or **Export**.
- Give `ActionBar.CloseButton` an `aria-label` that describes the result, such as **Clear selection**.

# API reference

## Props

> Extends: `ActionBarProps` from `@mantine/core`. Plasma sets the theme defaults below; refer to Mantine documentation for the full API.

**`opened`** `boolean` · required · default: `undefined` — Controls visibility.
**`onClose`** `() => void` · optional · default: `undefined` — Called when the close button is clicked or Escape is pressed.
**`withBorder`** `boolean` · optional · default: `true` — Adds a border around the bar.
**`radius`** `MantineRadius` · optional · default: `'md'` — Border radius of the bar.
**`shadow`** `MantineShadow` · optional · default: `'md'` — Shadow of the bar.
**`closeOnEscape`** `boolean` · optional · default: `false` — Closes the bar when Escape is pressed.
**`withinPortal`** `boolean` · optional · default: `true` — Renders the bar in a portal, fixed to the viewport.

## Sub-components

- `ActionBar.Divider`: vertical divider between groups of content.
- `ActionBar.CloseButton`: 36 px close button that calls the bar's `onClose`.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `ActionBar.Props`
- `ActionBar.StylesNames`
- `ActionBar.Factory`
- `ActionBar.Divider.Props`
- `ActionBar.CloseButton.Props`

## Usage

```tsx
import {ActionBar, ActionIcon, Button, Menu, Text} from '@coveord/plasma-mantine';
import {IconDots} from '@coveord/plasma-react-icons';

<ActionBar opened={selected.length > 0} onClose={clearSelection}>
    <Text size="sm" fw={500} px="xs">
        {selected.length} selected
    </Text>
    <ActionBar.Divider />
    <Button.Tertiary onClick={selectAll}>Select all</Button.Tertiary>
    <Button.DestructiveTertiary onClick={deleteSelected}>Delete</Button.DestructiveTertiary>
    <Menu position="top-end">
        <Menu.Target>
            <ActionIcon.Quaternary size="lg" aria-label="More actions">
                <IconDots />
            </ActionIcon.Quaternary>
        </Menu.Target>
        <Menu.Dropdown>
            <Menu.Item onClick={exportSelected}>Export</Menu.Item>
        </Menu.Dropdown>
    </Menu>
    <ActionBar.Divider />
    <ActionBar.CloseButton aria-label="Clear selection" />
</ActionBar>;
```

---

[Full Plasma documentation]({{BASE_URL}})
