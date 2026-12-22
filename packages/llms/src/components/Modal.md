---
name: Modal
description: Overlay dialog that focuses attention on a contained task or information surface.
---

# Guidelines

## Overview

The `Modal` lets users complete, review, or inspect something without navigating away from the current page. It provides focused context, a clear close action, and an optional footer for decisions.

It can also show a description below the title and a help link in the header.

## When to use

- A contained task needs temporary prominence over the current page.
- Users need focused content and actions without losing page context.
- The task is related to the current view and can be completed in one overlay.

## When not to use

- If a task is complex enough to need its own page or step, such as a multi-step flow, many form inputs, or content that would need its own tabs, use page navigation instead.
- If users must compare the overlay content with the underlying page, keep the content on the page.
- For a simple confirmation decision, use `Prompt` instead.
- If the content is contextual and lightweight, use inline disclosure or a menu instead.
- If a few controls belong next to the button that opens them, use `Popover` instead.

## Best practices

- Give the modal a clear title and an intentional close behavior.
- Put the actions that complete or cancel the modal's task in `Modal.Footer`.
- Give one footer action the strongest emphasis, with `Button.Primary`, or with `Button.DestructivePrimary` when the task is destructive. Place it last.
- Always use `Button.Tertiary` for **Cancel**.
- Never stack modals. Resolve the current task before opening another. The only exception is the prompt that confirms closing a modal with unsaved changes, as described in the Leave with unsaved changes pattern.
- Center the modal with `centered`. Leave it top-aligned only when its height changes while it is open, for example with tabs, steps, or content that loads, so that it doesn't move on screen.
- Preserve or discard entered data according to the workflow, not as an accidental effect of closing.
- When the user closes a modal with unsaved changes, follow the Leave with unsaved changes pattern: Cancel, the close button, Esc and a click outside all show its prompt.
- Use `help` to link to the documentation for the task.

## Content guidelines

- Name the task in the title.
- Use the description to clarify impact when the task is risky or complex.
- Label footer actions with the result they produce.

# API reference

## Interaction notes

- With a string `title`, the header shows the title, the `description`, the `help` link and the close button.
- With a node `title`, the header shows that node and the close button. `description` and `help` are ignored.
- `Modal.Footer` aligns its actions to the right and stays visible while the body scrolls.

## Props

> Extends: `MantineModalProps`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`description`** `HeaderProps['description']` · optional · default: `undefined` — Description of the modal, displayed below the title, MAY be provided.
**`help`** `HeaderDocAnchorProps` · optional · default: `undefined` — Help link for the modal, displayed in the header, MAY be provided. It SHOULD provide a link to external documentation or help resources.

## Sub-components

Plasma provides pre-configured sub-components as convenience wrappers. You SHOULD use these over setting props manually.

- `Modal.Root`
- `Modal.Body`
- `Modal.Overlay`
- `Modal.Content`
- `Modal.Header`
- `Modal.Title`
- `Modal.CloseButton`
- `Modal.Stack`
- `Modal.Footer`

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `Modal.Props`
- `Modal.StylesNames`
- `Modal.CssVariables`
- `Modal.Factory`
- `Modal.Footer.{Props, StylesNames, Factory}`

## Usage

```tsx
import {Button, Modal, Text} from '@coveord/plasma-mantine';
import {useState} from 'react';

function Example() {
    const [opened, setOpened] = useState(false);

    return (
        <>
            <Button.Primary onClick={() => setOpened(true)}>Archive project</Button.Primary>
            <Modal
                opened={opened}
                onClose={() => setOpened(false)}
                centered
                title="Archive project"
                description="Review the impact before confirming this change."
            >
                <Text>
                    Archiving this project removes it from active dashboards and prevents new content from being added.
                </Text>
                <Text>You can restore it later from project settings if needed.</Text>
                <Modal.Footer>
                    <Button.Tertiary onClick={() => setOpened(false)}>Cancel</Button.Tertiary>
                    <Button.Primary onClick={() => setOpened(false)}>Archive project</Button.Primary>
                </Modal.Footer>
            </Modal>
        </>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
