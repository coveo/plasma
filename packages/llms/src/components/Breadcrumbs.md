---
name: Breadcrumbs
description: Navigation trail that shows a page's ancestors within a hierarchy.
---

# Guidelines

## Overview

The `Breadcrumbs` helps users understand their location and return directly to an ancestor page, without using the browser's back button.

## When to use

- The page sits two or more levels deep in a navigation hierarchy.
- Users might need to return directly to an ancestor page, such as a grandparent, instead of going back one level at a time.
- A drill-down workflow moves from a list to item details.

## When not to use

- For a flat application without a meaningful hierarchy.
- Inside a modal or drawer, which users close instead of navigating away from.
- When the page header already provides breadcrumbs.

## Best practices

- Use `Header.Breadcrumbs` with `Header.BreadcrumbAnchor` inside a page header, and standalone `Breadcrumbs` elsewhere.
- With one ancestor, show a single breadcrumb anchor with a back arrow.
- Show no more than three ancestor links. A deeper trail becomes hard to read and suggests the information architecture needs rethinking.
- Don't include tabs in breadcrumbs, since tabs aren't pages. Link to the page that contains the tabs instead.
- Return users to the tab the item belongs to, however they reached it. For example, on a ranking rule, the breadcrumb
  reads **< Product listing** and opens Product listing on the Ranking rules tab. If the item doesn't belong to a
  specific tab, open the parent page's default tab.
- Link every item to a fixed parent page, never to the browser's previous page with `history.back()`.
- Never include the current page. The page header already identifies it.
- Always use `Anchor` with `inherit` for every item, never a plain `<a>` element, so items get Plasma theming and focus styles and stay keyboard-focusable.
- Let the component add separators. Never type separator characters between items.
- Never add an `onClick` handler to the `Breadcrumbs` container. Only the links are clickable.
- Consider wrapping `Breadcrumbs` in a `<nav aria-label="Breadcrumb">` landmark when the page has no dedicated navigation region for it.

## Content guidelines

- Use the parent page's name as the link text, such as **Sources** or **Product listing**.
- Don't use generic labels such as **Back**, **Go back**, **Previous**, or **Back to Answers**.
- Don't add the tab name to the link text, as in **Product listing - Ranking rules**.

# API reference

## Props

> Extends: `BreadcrumbsProps` from `@mantine/core`. No additional Plasma-specific props beyond the Mantine base component.

## Usage

```tsx
import {Anchor, Breadcrumbs, Flex} from '@coveord/plasma-mantine';
import {IconChevronLeft} from '@coveord/plasma-react-icons';

// Level 1: single parent with back-arrow affordance
function Level1() {
    return (
        <Breadcrumbs>
            <Anchor href="/catalog" inherit>
                <Flex align="center">
                    <IconChevronLeft aria-label="arrow pointing back" size={16} />
                    Catalog
                </Flex>
            </Anchor>
        </Breadcrumbs>
    );
}

// Level 2: two ancestors
function Level2() {
    return (
        <Breadcrumbs>
            <Anchor href="/home" inherit>
                Home
            </Anchor>
            <Anchor href="/catalog" inherit>
                Catalog
            </Anchor>
        </Breadcrumbs>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
