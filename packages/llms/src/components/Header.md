---
name: Header
description: Page-level header with a title and optional breadcrumbs, actions, and a documentation link.
---

# Guidelines

## Overview

The `Header` establishes the purpose and hierarchy of a page or major section. It gives related context and page-level actions a consistent location around the title.

It can hold breadcrumbs, a description, a documentation link, and right-aligned actions.

## When to use

- A page or major section needs a clear title and supporting context.
- Breadcrumbs or external documentation help users understand the view.
- Actions apply to the page or section as a whole.
- A description helps users understand the scope of the view.

## When not to use

- If a card or small form group only needs a local heading, use a title instead. Never use page headers inside repeated cards. A `secondary` `Header` isn't a page header, so a card with a description or actions can use one.
- If the surrounding page already provides its title structure, don't add another `Header`.
- If actions belong near a form, in a modal footer, or in a sticky footer, place them there instead of in the header.

## Best practices

- Never add an `onClick` handler to the `Header.Breadcrumbs` container; only the anchors are clickable.
- Use the `primary` variant for page headers and the `secondary` variant for lower-level sections.
- Use the `secondary` variant, with `Header.Right` for the actions, as the header of a `Card` that has a description or actions.
- Place only page-level actions in the `Header.Right` of a `primary` header, and limit them to the most relevant commands. Never fill the header with competing actions.
- Use `ActionIcon.Tertiary` for every icon-only action in `Header.Right`, so icon actions look the same on every page. Never use `ActionIcon.Secondary` there.
- Use `Header.Breadcrumbs` to show hierarchy, with a link for each ancestor page. Leave the current page out of the trail; the header title already shows it.
- With one ancestor, set `single` on `Header.BreadcrumbAnchor` to show the back arrow; it isn't added automatically.
- Make every breadcrumb item a `Header.BreadcrumbAnchor`. Never use `Header.BreadcrumbText`, which is deprecated.
- Link to relevant external help through `Header.DocAnchor` on the `primary` variant. It opens the documentation, not the current page.

## Content guidelines

- Write specific, scannable titles.
- Use the description to explain the page purpose rather than repeat the title.
- Keep breadcrumb labels aligned with the application's hierarchy.

# API reference

## Props

> Extends: `GroupProps`, `StylesApiProps`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`description`** `ReactNode` · optional · default: `undefined` — Optional description text displayed inside the header underneath the title.
**`borderBottom`** `boolean` · optional · default: `undefined` — Adds a bottom border to the header when set.
**`variant`** `'primary' | 'secondary'` · optional · default: `'primary'` — You SHOULD use the `primary` variant for page headers and the `secondary` variant elsewhere.
**`children`** `ReactNode` · required · default: `undefined` — The title of the header MUST be provided.
**`titleComponent`** `ElementType` · optional · default: `Title` — The component used to render the title MAY be customized.

## Sub-components

Plasma provides pre-configured sub-components as convenience wrappers. You SHOULD use these instead of setting props manually.

- `Header.Breadcrumbs`
- `Header.BreadcrumbAnchor`
- `Header.BreadcrumbText` (deprecated: use `Header.BreadcrumbAnchor`)
- `Header.Right`
- `Header.DocAnchor`

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `Header.Props`
- `Header.StylesNames`
- `Header.Factory`
- `Header.Breadcrumbs.Props`
- `Header.Right.Props`
- `Header.DocAnchor.Props`

## Usage

```tsx
import {ActionIcon, Button, Header} from '@coveord/plasma-mantine';
import {IconSettings} from '@coveord/plasma-react-icons';

// One ancestor: a single breadcrumb with a back arrow
function SourceDetailHeader() {
    return (
        <Header>
            <Header.Breadcrumbs>
                <Header.BreadcrumbAnchor href="/sources" single>
                    Sources
                </Header.BreadcrumbAnchor>
            </Header.Breadcrumbs>
            Product catalog
        </Header>
    );
}

// Two or more ancestors: a breadcrumb trail
function SearchPageHeader() {
    return (
        <Header description="Review search performance, analytics, and recent query trends." borderBottom>
            <Header.Breadcrumbs>
                <Header.BreadcrumbAnchor href="/admin">Administration</Header.BreadcrumbAnchor>
                <Header.BreadcrumbAnchor href="/admin/search">Search</Header.BreadcrumbAnchor>
            </Header.Breadcrumbs>
            Query dashboard
            <Header.Right>
                <ActionIcon.Tertiary aria-label="Settings">
                    <IconSettings />
                </ActionIcon.Tertiary>
                <Button.Secondary>Share</Button.Secondary>
                <Button.Primary>Create report</Button.Primary>
            </Header.Right>
        </Header>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
