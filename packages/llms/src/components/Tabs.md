---
name: Tabs
description: Navigation pattern that organizes related peer content into labeled panels, showing one at a time.
---

# Guidelines

## Overview

The `Tabs` let users switch between categories of the same view without leaving the page. One panel appears at a time while the rest of the page keeps its context and scroll position.

## When to use

- Content belongs to parallel categories of similar importance, such as **Overview**, **Settings**, and **History**.
- Every panel describes the same entity or view, such as a resource's detail view.
- A small set of categories, between two and about six, can be understood at a glance.

## When not to use

- Categories are sequential steps. Use `Stepper` instead.
- Destinations are separate pages. Use application navigation, such as a `Link` or `NavLink`, instead.
- One panel or a large number of categories would make the tab list unnecessary or difficult to scan. For more than six or seven categories, consider a secondary sidebar navigation.

## Best practices

- Use uncontrolled tabs with `defaultValue` unless routing or external state, such as the URL hash, must determine the active panel.
- When the active tab is reflected in the URL, wire `value` to the router so the active tab doesn't reset on refresh.
- Use vertical orientation when the tab list and panels belong side by side, typically in a two-column layout.
- Keep every panel useful. Show a loading or empty state rather than an empty panel.
- Use a full-bleed `Card.Section` for the tabs inside a `Card`, with each panel padded like the card.
- Never mix tab-level and page-level navigation in the same `Tabs.List`.
- Avoid nesting tab sets with the same orientation. If nesting is unavoidable, use a different orientation for the inner set, such as vertical inside horizontal.

## Content guidelines

- Keep labels short, one to three words, distinct, and unique within the tab list.
- Use text labels. Add icons only when the text remains visible.

# API reference

## Variants

- **Horizontal** (default): tab list appears above the panels.
- **Vertical**: tab list appears to the left of the panels; set `orientation="vertical"`.

## Interaction notes

- Keyboard: arrow keys move focus between tabs; `Enter` or `Space` activates the focused tab.
- The component renders a `role="tablist"` with `role="tab"` items and associated `role="tabpanel"` elements, satisfying the ARIA Tabs pattern automatically.

## Props

> Extends: Mantine `TabsProps`. No additional Plasma-specific props — refer to [Mantine Tabs docs](https://mantine.dev/core/tabs/) for the full API.

_No additional props beyond the Mantine base component._

## Sub-components

- `Tabs.List` — container for `Tabs.Tab` elements; renders as `role="tablist"`.
- `Tabs.Tab` — individual tab button; requires a unique `value` prop.
- `Tabs.Panel` — content area shown when its `value` matches the active tab.

## Usage

```tsx
import {Tabs} from '@coveord/plasma-mantine';

function Example() {
    return (
        <Tabs defaultValue="overview">
            <Tabs.List>
                <Tabs.Tab value="overview">Overview</Tabs.Tab>
                <Tabs.Tab value="settings">Settings</Tabs.Tab>
                <Tabs.Tab value="history">History</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="overview">Overview content</Tabs.Panel>
            <Tabs.Panel value="settings">Settings content</Tabs.Panel>
            <Tabs.Panel value="history">History content</Tabs.Panel>
        </Tabs>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
