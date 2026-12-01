---
name: Pagination
description: Page navigation control that lets users move through a multi-page dataset with numbered pages, ellipsis, and optional first/last shortcuts.
---

# Guidelines

## Overview

The `Pagination` shows the current page and lets users move to another numbered page without displaying every page at once.

It truncates long page ranges with an ellipsis, so the control stays compact even for datasets with hundreds of pages.

## When to use

- A list, table, or grid spans multiple pages.
- The total number of pages is known.
- Users benefit from jumping directly to a numbered page, not only to the previous or next one.

## When not to use

- For one page of results or a dataset that fits comfortably on one page, show the full list.
- When the experience uses infinite scrolling or a load-more pattern, use that pattern instead.
- Inside a dropdown or menu, show a scrollable list or a load-more pattern. Pagination there forces extra clicks.

## Best practices

- Keep the active page in application state with `value` and `onChange`, and update it after selection, so it stays in sync with the data.
- Show edge controls with `withEdges` when users often jump to the first or last page.
- Increase `siblings` only when users need to jump across nearby pages. Keep `siblings` and `boundaries` low enough that the control fits on small screens.
- Disable controls while new page data loads, to prevent conflicting requests.
- Hide pagination when no results or only one page exists. Never leave it permanently disabled.
- Move focus to the top of the updated content after the page changes, so keyboard and screen reader users know the page has updated.
- Always name the icon-only controls through `getControlProps`, such as **Previous page** and **Next page**, and **First page** and **Last page** when `withEdges` is on. Without a name, screen readers announce them as unlabeled buttons.

# API reference

## States

- **Default** — shows numbered pages with previous/next arrows
- **Disabled** — all controls non-interactive; apply while data is loading
- **With edges** — adds first-page and last-page jump buttons

## Interaction notes

Clicking a page number updates the active page and SHOULD trigger a new data fetch. The current page button is visually distinguished from neighbours and gets `aria-current="page"`. Ellipsis (`…`) appears when there are more pages than can fit within `siblings` and `boundaries`.

`Pagination` renders a plain `div` root with `<button>` elements; it adds no navigation landmark. The previous, next, first and last controls are icon-only and have no accessible name unless one is passed through `getControlProps`.

## Props

_No additional props beyond the Mantine base component._

> Extends: `PaginationProps` from `@mantine/core`. Refer to [Mantine Pagination documentation](https://mantine.dev/core/pagination/) for the full prop list.

Key props in practice:

- **`total`** `number` · required — Total number of pages
- **`value`** `number` · optional — Controlled current page (1-based)
- **`onChange`** `(page: number) => void` · optional — Called when the user selects a page
- **`siblings`** `number` · optional · default: `1` — Pages shown on each side of the active page
- **`boundaries`** `number` · optional · default: `1` — Pages always shown at the start and end of the range
- **`withEdges`** `boolean` · optional · default: `false` — Shows first/last page jump buttons
- **`disabled`** `boolean` · optional · default: `false` — Disables all interactive controls

## Usage

```tsx
import {Pagination} from '@coveord/plasma-mantine';
import {useState} from 'react';

function PaginatedTable() {
    const [page, setPage] = useState(1);
    const pageSize = 20;
    const totalRecords = 348;
    const totalPages = Math.ceil(totalRecords / pageSize);

    return (
        <>
            {/* table content */}
            <Pagination value={page} onChange={setPage} total={totalPages} withEdges siblings={2} />
        </>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
