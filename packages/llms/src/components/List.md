---
name: List
description: Displays a bulleted or numbered list of short related items.
---

# Guidelines

## Overview

`List` breaks related points into separate lines so users can scan them instead of reading a paragraph.

Plasma renders it at the `sm` text size used across the Administration Console, with disc bullets for unordered lists and decimal numbers for ordered lists.

## When to use

- Content is a set of related points, such as requirements, consequences of an action, or features.
- Users follow steps in a fixed order. Use `type="ordered"` so the numbers show the sequence.

## When not to use

- For items that users select, sort, or act on, use a `Table`, a `Collection`, or form controls.
- For prerequisites with a completion status, use a `PrerequisitesList`.
- For a single point, write a sentence instead.
- For a guided task that users progress through, use a `Stepper`.

## Best practices

- Use an unordered list when order doesn't matter, and an ordered list only when it does.
- Keep items parallel: start each one the same way, for example with a verb or a noun.
- Keep the Plasma `sm` size so the list matches surrounding body text. Change `size` only when the surrounding text uses another size.
- Use `withPadding` to indent nested lists so their hierarchy is visible.
- Replace the bullets with an `icon` only when the icon adds meaning, and keep the meaning in the item text too.

## Content guidelines

- Introduce the list with a sentence or heading that tells users what the items have in common.
- Keep items short, ideally one line each.
- Use the same grammatical form for every item. End each item with a period only when items are complete sentences.

# API reference

## Variants

- `type="unordered"` (the default) renders a `ul` with disc bullets.
- `type="ordered"` renders an `ol` with decimal numbers. `start` and `reversed` MAY be used to change the numbering.

## Props

> Extends: `ListProps` from `@mantine/core`.

_No additional props beyond the Mantine base component._

Plasma's theme changes these Mantine defaults:

**`size`** `MantineSize` · optional · default: `'sm'` (Mantine: `'md'`) — Controls `font-size` and `line-height`.

Plasma also sets `list-style-type` to `disc` on unordered lists and `decimal` on ordered lists. `listStyleType` or `icon` MAY be set to override the markers.

## Sub-components

- `List.Item` — A list item. `icon` MAY be set to replace its marker.

## Usage

```tsx
import {List, Text} from '@coveord/plasma-mantine';

function DeleteConsequences() {
    return (
        <>
            <Text size="sm">Deleting this source also removes:</Text>
            <List>
                <List.Item>Its indexed items</List.Item>
                <List.Item>Its schedules</List.Item>
                <List.Item>Its mapping rules</List.Item>
            </List>
        </>
    );
}

// Ordered steps
function SetupSteps() {
    return (
        <List type="ordered">
            <List.Item>Create an API key.</List.Item>
            <List.Item>Copy the key to your application.</List.Item>
            <List.Item>Send a test query.</List.Item>
        </List>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
