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
- If sections represent destinations, use `Navigation` for primary navigation, and `NavLink` or `Tabs` for other pages or views. Never use an accordion for navigation between pages or views.
- If sections are peer views and users choose one at a time, use `Tabs`.
- If users need to compare substantial amounts of content at the same time, use a table, list, or cards.
- If there are only one or two very short details, show them inline.
- If the content is a hierarchy users browse or pick from, use `Tree`.
- Never use an accordion to avoid designing a clearer content hierarchy.

## Best practices

- Outside of an always-open `Accordion.ControlDisabled` section, keep one panel open at a time. Enable `multiple` when users need to compare sections or refer between them while working.
- Collapse every panel on load. When one panel answers the most common need, open it with `defaultValue`.
- Keep the default variant rather than `filled`, `separated`, `contained` or `unstyled`.
- Keep each panel focused on the topic named by its control.
- Never put required fields, errors or warnings in a panel; keep them visible outside the `Accordion`.
- Use icons only as supporting cues. Labels need to stay clear on their own.
- Use `Accordion.ControlDisabled` when a section heading belongs in the accordion structure but shouldn't be interactive.
- Open the panel of an `Accordion.ControlDisabled` section on load: include its value in `defaultValue` or `value`, and enable `multiple` so opening another section doesn't close it.
- Never put buttons, links or other interactive elements in `Accordion.Control`; place them in `Accordion.Panel`.
- Keep interactive content inside an open panel reachable by keyboard.
- Set `order` to the heading level that fits the page outline.
- Avoid nesting an accordion in another one unless the relationship between levels is unmistakable; use headings or `Tabs` for the outer level.

## Content guidelines

- Use short, specific labels that describe the panel content, not the action of expanding it.
- Avoid vague labels such as **Details** or **More information**.
- If every label needs a long sentence to be understood, the content likely needs another structure.

# API reference

## States

Important states include:

- collapsed
- expanded
- multiple expanded items, when `multiple` is enabled
- disabled control, through `Accordion.ControlDisabled`

## Interaction notes

- Each section needs a unique, consistent identifier so the accordion can track which panels are open or closed.
- `Accordion.ControlDisabled` blocks the mouse only: it has no chevron and ignores clicks, but it stays in the tab order, and Enter or Space still toggles its panel.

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

// `multiple` keeps the disabled section open when users open another one.
function Example() {
    return (
        <Accordion multiple defaultValue={['billing']}>
            <Accordion.Item value="details">
                <Accordion.Control>Project details</Accordion.Control>
                <Accordion.Panel>Configure the project name, description, and visibility settings.</Accordion.Panel>
            </Accordion.Item>

            <Accordion.Item value="billing">
                <Accordion.ControlDisabled>Billing (managed by your organization)</Accordion.ControlDisabled>
                <Accordion.Panel>
                    This panel opens on load: its control has no chevron and doesn't respond to clicks.
                </Accordion.Panel>
            </Accordion.Item>
        </Accordion>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
