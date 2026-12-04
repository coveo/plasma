---
name: NavLink
description: Navigation link component for sidebars and menus that supports active state, icons, badges, and nested child links.
---

# Guidelines

## Overview

The `NavLink` renders a navigation item that communicates the current location within an application.

It gives icons, badges, active highlighting, disabled states, and one level of nested links a consistent interactive target.

## When to use

- To build a sidebar or vertical navigation menu.
- To identify the section that users are viewing.
- To group one level of child navigation links that expand beneath a parent.
- To add a helpful route icon or status badge.

## When not to use

- For links within prose, use an `Anchor`.
- For commands, form submissions, or data changes, use a `Button`.
- For flat horizontal navigation, use tabs or another navigation pattern.

## Best practices

- Mark only the link for the current route as `active`. Never mark several items active at once, and never mark a parent active when one of its children is.
- Always set `href` when the item navigates to a destination, so it works with the keyboard and the browser's link menu.
- Use the left section for route icons, so users can scan the menu quickly, and the right section for contextual badges, such as an unread count or **New**. Fill both only when each has a clear purpose.
- Keep nested navigation to one level. Deeper hierarchies are hard to navigate.
- Remove unavailable destinations instead of relying on disabled links alone. A disabled link is never the only way to reach a destination.

## Content guidelines

- Give each item a short, specific navigation label.
- Use title case for navigation menu items.
- Keep labels distinct enough to scan quickly.

# API reference

## Variants

Mantine's `NavLink` supports `variant` values (`filled`, `light`, `subtle`). Plasma does not restrict the available variants; use the design token–compatible variant that fits the application shell.

## States

- **Default** — unvisited, not active
- **Active** — current page; apply `active` prop. It only changes the visual state (`data-active`); it does not set `aria-current`.
- **Hover** — automatic via CSS
- **Disabled** — prevents interaction and dims the link
- **With children (collapsed/expanded)** — chevron indicates toggleable children; defaults to collapsed

## Interaction notes

Clicking a NavLink with children toggles its expanded state rather than navigating. Navigation only occurs when `href` resolves to a real destination. If using a client-side router, pass the router's `Link` component via the `component` prop.

`NavLink` renders as an anchor (`<a>`) by default.

## Props

_No additional props beyond the Mantine base component._

> Extends: `NavLinkProps` from `@mantine/core`. Refer to [Mantine NavLink documentation](https://mantine.dev/core/nav-link/) for the full prop list.

## Sub-components

Mantine exposes `NavLink` only as a single component; sub-items are created by rendering `NavLink` as children.

## Usage

```tsx
import {Badge, NavLink} from '@coveord/plasma-mantine';
import {IconHome2} from '@coveord/plasma-react-icons';

function SidebarNav() {
    return (
        <>
            <NavLink
                label="Home"
                href="/home"
                active
                leftSection={<IconHome2 size={16} />}
                rightSection={<Badge.Primary>New</Badge.Primary>}
            />
            <NavLink label="Reports" href="#">
                <NavLink label="Overview" href="#" />
                <NavLink label="Details" href="#" />
            </NavLink>
        </>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
