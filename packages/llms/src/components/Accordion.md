---
name: Accordion
description: Collapsible content group that reveals related sections without leaving the current page.
---

# Guidelines

## Overview

The `Accordion` helps users scan section headings and open only the details they need. It keeps secondary content available without showing every section at once.

It works best when content is secondary to the main task, grouped into clear sections, and worth keeping on the same page.

## When to use

- Related content can be grouped under short, meaningful headings.
- Users benefit from scanning the available sections before reading details.
- The content belongs on the current page but does not need to remain visible.

## When not to use

- If required fields, errors, warnings, or decisions need to stay visible, show them inline or in an `Alert`.
- If sections represent destinations, use navigation. Never use an accordion as primary navigation.
- If sections are peer views and users choose one at a time, use `Tabs`.
- If users need to compare substantial amounts of content at the same time, use a table, list, or cards.
- If there are only one or two very short details, show them inline.
- If the content is a hierarchy users browse or pick from, use `Tree`.
- Never use an accordion to avoid designing a clearer content hierarchy.

## Best practices

- Enable `multiple` when users need to compare sections or refer between them while working.
- Keep each panel focused on the topic named by its control.
- Use icons only as supporting cues. Labels need to stay clear on their own.
- Use `Accordion.ControlDisabled` when a section heading belongs in the accordion structure but shouldn't be interactive.
- Keep interactive content inside an open panel reachable by keyboard.
- Avoid nesting accordions unless the relationship between levels is unmistakable.

## Content guidelines

- Use short, specific labels that describe the panel content, not the action of expanding it.
- Avoid vague labels such as **Details** or **More information**.
- If every label needs a long sentence to be understood, the content likely needs another structure.

# API reference

## Variants

- Use `default` for the standard accordion treatment.
- Use `contained` when the accordion needs a clearer boundary from surrounding page content.
- Use `separated` when each item should read as an independent expandable section.
- Use `filled` when the accordion needs stronger visual weight.

## States

Important states include:

- collapsed
- expanded
- multiple expanded items, when `multiple` is enabled
- disabled control, through `Accordion.ControlDisabled`

## Interaction notes

- Each section needs a unique, consistent identifier so the accordion can track which panels are open or closed.
- A section heading can be made non-interactive — it appears in the accordion structure but cannot be expanded or collapsed.

## Props

_No additional props beyond the Mantine base component._

## Sub-components

Plasma exposes Mantine's compound accordion API and adds a disabled control convenience wrapper.

- `Accordion.Item`
- `Accordion.Control`
- `Accordion.Panel`
- `Accordion.ControlDisabled`

## Usage

```tsx
import {Accordion} from '@coveord/plasma-mantine';

function Example() {
    return (
        <Accordion defaultValue="details">
            <Accordion.Item value="details">
                <Accordion.Control>Project details</Accordion.Control>
                <Accordion.Panel>Configure the project name, description, and visibility settings.</Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value="billing">
                <Accordion.ControlDisabled>Billing (managed by your organization)</Accordion.ControlDisabled>
                <Accordion.Panel>
                    Users can't open this panel: its control has no chevron and doesn't respond to clicks.
                </Accordion.Panel>
            </Accordion.Item>
        </Accordion>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
