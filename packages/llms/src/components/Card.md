---
name: Card
description: Container that groups related content in a distinct surface and can represent an interactive item.
---

# Guidelines

## Overview

`Card` gives one subject a clear visual boundary so users can scan related items or focus on a self-contained section. Each card summarizes one subject and gives enough information to identify it without reading everything.

The default card is a static container. The hover variant signals that the entire surface is interactive.

## When to use

- Group related content about one subject in a distinct surface.
- Present a collection of independent items, such as results, resources, options, or feature summaries, that users need to browse or compare.
- Build a grid or list of tiles that users click to choose one, with the hover variant.
- Set apart a self-contained block of content, such as an onboarding step or a settings panel, from the surrounding content.

## When not to use

- For large structured datasets, use a `Table`. Cards don't scale to many rows of comparable data.
- For alerts or status messages, use an `Alert`.
- For selection with form semantics, use a `RadioCard` or `Checkbox`, which have the correct native behavior.
- For content meant to be read sequentially as continuous text, use plain text. Cards imply independent, scannable units.
- When content does not need a visual boundary, use layout primitives such as `Stack`, `Flex`, or `Grid`.

## Best practices

- Use the default variant for static content and `variant="hover"` only when the entire card is a clickable target, such as a results tile that navigates or toggles a selection.
- Never use `variant="hover"` without an `onClick` handler. The pointer cursor implies an interaction that isn't there.
- Manage the selected and disabled states yourself and pass them through `mod`, such as `mod={{selected: true}}`. Never pass `selected` or `disabled` as top-level props.
- Give interactive cards keyboard support so users can activate them with Enter or Space. Add `tabIndex={0}` and an `onKeyDown` handler alongside `onClick` if needed.
- Give selectable cards an appropriate role, such as `role="radio"` within a `role="radiogroup"` or `role="option"`, and `aria-selected` so assistive technology announces their state.
- Communicate a disabled state with `aria-disabled="true"`, not only with visual styling.
- Never include buttons or links in a card with `variant="hover"`; use the default variant with a `Button` for each action, because clicks on inner elements also trigger the card's `onClick`.
- Never nest a `Card` inside another `Card`; use `Card.Section` or layout primitives such as `Stack` inside one `Card`.
- Use the theme's border and `xs` shadow, not a custom `withBorder` or `shadow`, because interactivity shows through `variant="hover"`, not a different surface.
- Use a `Header` with `variant="secondary"` when the card has a description or actions, with `Header.Right` for those actions. Use a `Title` when the card has only a title.
- Use the order title, supporting content, metadata, actions for the content.
- Use a `Stack` with `gap="sm"` between groups and `gap="xs"` within a group, not margins on each element.

## Content guidelines

- Keep each card focused on one subject, and never mix unrelated content in one card.
- Use the same content structure across cards in a collection, with the same types of information in the same positions.
- Keep content concise enough to identify the item at a glance.
- Limit each card to one or two actions. If you need more, use a `Menu` for them.

# API reference

## Variants

- **`undefined`** (default) — static bordered surface with no hover behaviour. Use for informational containers.
- **`hover`** — adds a box-shadow on hover, a selection border when `data-selected` is set, and pointer-cursor. Use for clickable tiles.

## States

Relevant to `variant="hover"` only:

- **Normal** — no shadow.
- **Hover** — elevated box-shadow signals interactivity.
- **Selected** — primary-colour border communicates active selection.
- **Disabled** — pointer events removed; visually inert.

## Interaction notes

- `Card` MUST use `Card.Section` to embed a `Table`, because the table then runs edge to edge.
- `Card.Section` SHOULD default to full-bleed, overriding the `Card` padding, for media, tables and dividers.
- `Card.Section` SHOULD use `inheritPadding` when it creates sections of text within the `Card`.
- `Card` SHOULD have its `Tabs` in a full-bleed `Card.Section`, with each panel padded like the card, because the tab list then runs edge to edge.

## Props

> Extends: `CardProps` from `@mantine/core`. No additional Plasma-specific props beyond the Mantine base component; interactive behaviour is controlled via `variant` and `mod`.

**`variant`** `'hover' | undefined` · optional · default: `undefined` — When set to `'hover'`, the card gains hover shadow and supports selected/disabled data attributes.

**`mod`** `{selected?: boolean; disabled?: boolean}` · optional — Data attributes used to apply selection border (`data-selected`) and disable pointer events (`data-disabled`). Only meaningful when `variant="hover"`.

## Sub-components

- `Card.Section` — full-bleed area that overrides the card's padding; set `inheritPadding` to keep it.

## Usage

```tsx
import {Card, Text} from '@coveord/plasma-mantine';

// Static content container
function InfoCard() {
    return (
        <Card>
            <Text>Some grouped content here.</Text>
        </Card>
    );
}

// Disabled tile
function DisabledTile({onSelect}: {onSelect: () => void}) {
    return (
        <Card variant="hover" mod={{disabled: true}} aria-disabled="true" onClick={onSelect}>
            <Text>This option is unavailable.</Text>
        </Card>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
