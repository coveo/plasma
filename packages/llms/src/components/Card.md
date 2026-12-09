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

- Always use `variant="hover"` for a card that is entirely a click target, such as a results tile that navigates or toggles a selection, and the default variant for static content.
- Never use `variant="hover"` without an `onClick` handler. The pointer cursor implies an interaction that isn't there.
- Never include buttons or links in a card with `variant="hover"`, because clicks on them also trigger the card's `onClick`. Use the default variant with a `Button` for each action.
- Never nest a `Card` inside another `Card`. Flatten the hierarchy or use layout primitives instead.
- Give selectable cards an appropriate role and state so assistive technology announces them, such as `role="radio"` with `aria-checked` within a `role="radiogroup"`, or `role="option"` with `aria-selected` within a `role="listbox"`.
- Communicate a disabled state with `aria-disabled="true"`, not only with visual styling.
- Use a border and no shadow for a static card, and a shadow only for a card with `variant="hover"`, because the shadow signals that the whole card is clickable. The theme gives every card the `xs` shadow, so set `shadow="none"` on a static card.
- Use a `Header` with `variant="secondary"` when the card has a description or actions, with `Header.Right` for those actions, and a `Title` when it has only a title.
- Order the content as title, supporting content, metadata, then actions.
- Use a `Stack` with `gap="sm"` between groups and `gap="xs"` within a group, not margins on each element.
- Always put a `Table` in a `Card.Section`, so the table runs edge to edge.
- Use a `Card.Section` for other full-bleed content, such as media and dividers, because it removes the card padding.
- Set `inheritPadding` on a `Card.Section` that holds text, so the text keeps the card padding.
- Put `Tabs` in a full-bleed `Card.Section`, with each panel padded like the card.

## Content guidelines

- Keep each card focused on one subject, and never mix unrelated content in one card.
- Use the same content structure across cards in a collection, with the same types of information in the same positions.
- Keep content concise enough to identify the item at a glance.
- Give each card at most 2 actions, and put any more in a `Menu`.

# API reference

## Variants

- **`undefined`** (default) — static bordered surface with no hover behavior. Use for informational containers.
- **`hover`** — adds a larger shadow and a pointer cursor on hover. Use for clickable tiles.

## States

- **Normal** — border and the theme's default `xs` shadow, which `shadow="none"` removes.
- **Hover** — with `variant="hover"`, a larger `sm` shadow and a pointer cursor signal interactivity.
- **Selected** — primary-color border communicates active selection, with any variant.
- **Disabled** — pointer events removed, with any variant; with `variant="hover"`, the hover shadow is also removed.

## Interaction notes

- An interactive `Card` gets no keyboard handling from Plasma: you MUST make it activate on Enter or Space, with `tabIndex={disabled ? -1 : 0}` and an `onKeyDown` handler.
- You MUST set `selected` and `disabled` through the `mod` prop, such as `mod={{selected: true}}`, rather than as top-level props.

## Props

> Extends: `CardProps` from `@mantine/core`. No additional Plasma-specific props beyond the Mantine base component; interactive behavior is controlled via `variant` and `mod`.

**`variant`** `'hover' | undefined` · optional · default: `undefined` — When set to `'hover'`, the card gains a hover shadow and a pointer cursor.

**`mod`** `{selected?: boolean; disabled?: boolean}` · optional · default: `undefined` — Data attributes that apply the selection border (`data-selected`) and remove pointer events (`data-disabled`), with any variant.

## Sub-components

Plasma exposes Mantine's compound card API.

- `Card.Section` — full-bleed by default: it removes the card padding. Set `inheritPadding` to keep the card's horizontal padding.

## Usage

```tsx
import {Card, createColumnHelper, Stack, Table, Text, Title, useTable} from '@coveord/plasma-mantine';
import {useEffect} from 'react';

// Static content container
function InfoCard() {
    return (
        <Card shadow="none">
            <Text>Some grouped content here.</Text>
        </Card>
    );
}

// Clickable tile: the whole card opens the result, by mouse or keyboard
type ResultTileProps = {title: string; summary: string; disabled?: boolean; onOpen: () => void};

function ResultTile({title, summary, disabled = false, onOpen}: ResultTileProps) {
    const open = () => {
        if (!disabled) {
            onOpen();
        }
    };

    return (
        <Card
            variant="hover"
            mod={{disabled}}
            role="button"
            tabIndex={disabled ? -1 : 0}
            aria-disabled={disabled}
            onClick={open}
            onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    open();
                }
            }}
        >
            <Stack gap="xs">
                <Title order={4}>{title}</Title>
                <Text>{summary}</Text>
            </Stack>
        </Card>
    );
}

// Table in a card: a full-bleed Card.Section runs it edge to edge
type Project = {id: string; name: string; owner: string};

const columnHelper = createColumnHelper<Project>();
const columns = [columnHelper.accessor('name', {header: 'Name'}), columnHelper.accessor('owner', {header: 'Owner'})];

function ProjectsCard({projects}: {projects: Project[]}) {
    const store = useTable<Project>({initialState: {totalEntries: projects.length}});
    const {setTotalEntries} = store;

    // `initialState` is read once: keep the count in step when projects arrive later.
    useEffect(() => {
        setTotalEntries(projects.length);
    }, [projects.length, setTotalEntries]);

    return (
        <Card shadow="none">
            <Card.Section inheritPadding py="sm">
                <Title order={4}>Projects</Title>
            </Card.Section>
            <Card.Section>
                <Table<Project> store={store} columns={columns} data={projects} getRowId={({id}) => id} />
            </Card.Section>
        </Card>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
