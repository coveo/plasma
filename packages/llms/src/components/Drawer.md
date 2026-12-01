---
name: Drawer
description: Side panel that presents contextual content or a task without navigating away from the current page.
---

# Guidelines

## Overview

The `Drawer` opens from an edge of the viewport and keeps the current page in context, while giving more space than a popover.

String titles use a secondary header that can include a description and help link.

## When to use

- Users need to review or edit contextual information without leaving the current page.
- A focused task needs more space than a popover.
- Supporting content needs to remain available until users dismiss it.

## When not to use

- For a complex or multi-step workflow, use its own page.
- For a short, interruptive task that needs centered attention, use a `Modal`.
- For a simple confirmation that needs a clear decision, use a `Prompt`.

## Best practices

- Use a clear title so users and assistive technologies can identify the drawer.
- Open related drawers from the same side to create a predictable experience.
- Place drawer-wide actions in `Drawer.Footer` to keep them available at the bottom of the drawer, never in the scrolling content.
- Keep focus trapping, Escape handling, and focus return enabled unless you provide an accessible alternative.
- Use `Drawer.Stack` when a workflow requires multiple drawers so focus and layering remain coordinated.
- Decide whether closing the drawer preserves or discards user input, and make that behavior match the workflow.

## Content guidelines

- Name the task or content in the title.
- Keep supporting text concise and place the most important information first.
- Label footer actions with the result they produce.

# API reference

## Props

> Extends: `MantineDrawerProps`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`description`** `HeaderProps['description']` · optional · default: `undefined` — Description of the drawer, displayed below the title when `title` is a string.
**`help`** `HeaderDocAnchorProps` · optional · default: `undefined` — Help link for the drawer, displayed in the header when `title` is a string. Usually provides a link to external documentation or help resources.

String titles are rendered with Plasma's secondary `Header`. React node titles are rendered as provided, without applying `description` or `help`.

## Sub-components

Plasma provides pre-configured sub-components as convenience wrappers. You SHOULD use these over setting props manually.

- `Drawer.Root`
- `Drawer.Overlay`
- `Drawer.Content`
- `Drawer.Body`
- `Drawer.Header`
- `Drawer.Title`
- `Drawer.CloseButton`
- `Drawer.Stack`
- `Drawer.Footer`

`Drawer.Footer` uses `StickyFooter` and displays a top border by default. It accepts `StickyFooter` props except `variant`.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `Drawer.Props`
- `Drawer.StylesNames`
- `Drawer.CssVariables`
- `Drawer.Factory`
- `Drawer.Footer.{Props, StylesNames, Factory}`

## Usage

```tsx
import {Button, Drawer, Stack, TextInput} from '@coveord/plasma-mantine';
import {useState} from 'react';

function Example() {
    const [opened, setOpened] = useState(false);

    return (
        <>
            <Button.Primary onClick={() => setOpened(true)}>Edit source</Button.Primary>
            <Drawer
                opened={opened}
                onClose={() => setOpened(false)}
                title="Edit source"
                description="Update the source details."
                help={{href: '/docs/sources', label: 'Open source documentation'}}
            >
                <Stack>
                    <TextInput label="Name" />
                    <TextInput label="Description" />
                </Stack>
                <Drawer.Footer>
                    <Button.Tertiary onClick={() => setOpened(false)}>Cancel</Button.Tertiary>
                    <Button.Primary onClick={() => setOpened(false)}>Save</Button.Primary>
                </Drawer.Footer>
            </Drawer>
        </>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
