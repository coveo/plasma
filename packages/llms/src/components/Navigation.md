---
name: Navigation
description: Collapsible application sidebar with top-level links, nested sections, and active destination states.
---

# Guidelines

## Overview

The `Navigation` provider coordinates a sidebar's collapsed state with an `AppShell`. Its links and expandable sections organize primary destinations while keeping the current destination visible.

## When to use

- An application needs persistent navigation across primary destinations.
- Related destinations benefit from collapsible groups.
- The sidebar must collapse while the main application shell adapts.

## When not to use

- If a small set of links belongs within page content or a local component, keep the links there.
- If users are switching between peer panels in one view, use `Tabs` instead.
- If the hierarchy needs more than the supported top-level and nested link levels, simplify it first.

## Best practices

- Wrap the shell with `Navigation`, then use `useNavigation` to pass the collapsed state to the `AppShell` navbar.
- Use level 1 for top-level links and level 2 for links inside a section.
- Mark the current destination as active and provide a router component when navigation changes routes.
- Let `Navigation.SideBar` provide its collapse toggle. Hide it with `withToggle={false}` only when collapsing must not be possible, and disable it with `toggleProps` when collapsing is temporarily unavailable.
- Use `footer` for a destination that must stay visible below the links. Keep it to one or two items.
- You don't need to hide empty sections yourself: a section with no children is omitted automatically.

## Content guidelines

- Use short, distinct labels that describe destinations.
- Keep section labels broad enough to describe all links they contain.
- Use badges only for the supported status meanings: beta, work in progress, or new.

# API reference

## Props

### Navigation

**`defaultCollapsed`** `boolean` · optional · default: `false` — Whether the navigation starts in collapsed state.

### Navigation.Link

> Extends: `NavLinkProps` from Mantine (excluding `component` and `active`).

**`level`** `number` · required — Nesting level of the link. Use `1` for top-level links and `2` for nested links.
**`active`** `boolean` · optional — Whether the link is currently active/selected.
**`badge`** `'beta' | 'wip' | 'new'` · optional — Badge to display next to the label.
**`component`** `ElementType` · optional — Custom component to render the link as (e.g., a router Link component).

### Navigation.Section

> Extends: `NavLinkProps` from Mantine. Renders as an expandable group that hides itself when all children are removed.

**`defaultOpened`** `boolean` · optional — Whether the section starts expanded.

### Navigation.SideBar

> Extends: `AppShellNavbarProps` (excluding `hidden`).

**`header`** `ReactNode` · optional · default: `undefined` — Content rendered at the top of the sidebar (e.g., a logo or app switcher slot).
**`footer`** `ReactNode` · optional · default: `undefined` — Content pinned at the bottom of the sidebar, below the scrollable links.
**`withToggle`** `boolean` · optional · default: `true` — Whether the collapse toggle is rendered. Set it to `false` when users must not collapse the sidebar.
**`toggleProps`** `Omit<NavigationToggleProps, 'className'>` · optional · default: `undefined` — Props passed down to the collapse toggle (labels, disabled state).

### Navigation.Toggle

**`expandLabel`** `string` · optional · default: `'Expand'` — Accessible label for the expand button.
**`collapseLabel`** `string` · optional · default: `'Collapse'` — Accessible label for the collapse button.
**`disabled`** `boolean` · optional · default: `false` — Whether the toggle is disabled. A disabled toggle stays visible but does not change the collapsed state.

## Sub-components

- `Navigation.SideBar` — The sidebar container (renders inside `AppShell.Navbar`).
- `Navigation.Section` — Collapsible group of navigation links.
- `Navigation.Link` — Individual navigation item.
- `Navigation.Toggle` — Collapse/expand chevron button (included automatically in `Navigation.SideBar`).
- `Navigation.Badge` — Status badge (`beta`, `wip`, `new`) shown on links.

> **Backward compatibility:** Standalone named imports (`NavigationSection`, `NavigationLink`, `NavigationToggle`, `NavigationBadge`) are still exported and work identically.

## Hooks

- `useNavigation()` — Returns `{ collapsed: boolean, toggleCollapsed: (collapse?) => void }`. Provides the collapsed state and toggle function.

## CSS Variables

The Navigation component uses three CSS custom properties for accent colors. Consumers SHOULD define these on the `Navigation.SideBar` element or in their theme to customize the appearance:

- `--coveo-navigation-gradient-color` — Radial gradient accent at the top-left of the sidebar.
- `--coveo-text-main-menu-selected` — Text color for active/hovered level-2 links.
- `--coveo-background-main-menu` — Background color for active/hovered links.

If not defined, the defaults are teal-based (matching the Administration Console theme).

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `Navigation.Props`
- `Navigation.SideBar.Props`
- `Navigation.Link.Props`
- `Navigation.Toggle.Props`
- `Navigation.Badge.Props`

## Usage

The `Navigation` provider MUST wrap `AppShell` so that the shell can read the collapsed state. Use a component inside `Navigation` that calls `useNavigation()` to pass the collapsed state to `AppShell`.

```tsx
import {AppShell} from '@coveord/plasma-mantine';
import {Navigation, useNavigation} from '@coveord/plasma-mantine';
import {IconHome, IconDatabase} from '@coveord/plasma-react-icons';
import {useState} from 'react';

function Shell({children}) {
    const {collapsed} = useNavigation();
    return (
        <AppShell navbar={{width: 240, breakpoint: 0, collapsed: {desktop: collapsed}}} layout="alt" withBorder={false}>
            {children}
        </AppShell>
    );
}

function Example() {
    const [active, setActive] = useState('Home');

    return (
        <Navigation>
            <Shell>
                <Navigation.SideBar
                    header={<AppShell.Section p="md">Logo</AppShell.Section>}
                    style={{
                        '--coveo-navigation-gradient-color': '#18d4bb',
                        '--coveo-text-main-menu-selected': '#1CEBCF',
                        '--coveo-background-main-menu': 'rgba(7, 123, 107, 0.4)',
                    }}
                >
                    <Navigation.Link
                        level={1}
                        label="Home"
                        leftSection={<IconHome size={20} />}
                        active={active === 'Home'}
                        onClick={() => setActive('Home')}
                    />
                    <Navigation.Section leftSection={<IconDatabase size={20} />} label="Content" defaultOpened>
                        <Navigation.Link
                            level={2}
                            label="Sources"
                            active={active === 'Sources'}
                            onClick={() => setActive('Sources')}
                        />
                        <Navigation.Link level={2} label="Fields" badge="new" />
                    </Navigation.Section>
                </Navigation.SideBar>
                <AppShell.Main>Main content</AppShell.Main>
            </Shell>
        </Navigation>
    );
}
```

- Use `level={1}` for top-level items (standalone links or sections) and `level={2}` for nested links within a section.
- Pass a `component` prop to `Navigation.Link` to integrate with your router (e.g., React Router's `Link`).
- The `Navigation.Toggle` is automatically included in `Navigation.SideBar`. Use `withToggle={false}` to remove it, or `toggleProps={{disabled: true}}` to keep it visible but inactive.
- Use the `footer` prop for content that must stay visible below the links, such as a call-to-action link. It does not scroll with the links.

---

[Full Plasma documentation]({{BASE_URL}})
