---
name: AppShell
description: Application frame with persistent regions and an independently scrollable main content area.
---

# Guidelines

## Overview

The `AppShell` structures an application around regions such as a header, navigation, main content, aside, and footer. Plasma keeps the main area scrollable while the surrounding shell remains stable.

## When to use

- A full application or product area needs a consistent page frame.
- Navigation, headers, or other regions need to stay stable around scrolling content.
- The shell needs responsive behavior around its main content.

## When not to use

- If a card, form section, or local panel only needs layout, use simple layout primitives.
- For a temporary task, use a `Modal`.
- If a modal or embedded preview needs its own smaller structure, use local layout primitives instead of a shell.
- If content is shown as a simulated browser output, use `BrowserPreview`.

## Best practices

- Use one shell as the application-level frame. Never nest shells inside each other.
- Keep page-level titles and actions in a `Header` within the shell.
- Preserve logical landmarks, and give navigation and header regions clear labels when needed.
- Keep the main content reachable by keyboard, without trapping focus in persistent regions.
- Avoid competing scroll containers between the shell and its inner content, which can hide content or actions.

# API reference

## Props

_No additional props beyond the Mantine base component._

## Sub-components

Plasma provides pre-configured sub-components as convenience wrappers. You SHOULD use these over setting props manually.

- `AppShell.Header`
- `AppShell.Navbar`
- `AppShell.Main`
- `AppShell.Aside`
- `AppShell.Footer`
- `AppShell.Section`

`AppShell.Main` wraps its children in a scrollable container that fills the available height. This ensures the main content area scrolls independently from the rest of the shell.

## Usage

```tsx
import {AppShell} from '@coveord/plasma-mantine';

function Example() {
    return (
        <AppShell header={{height: 60}} navbar={{width: 250, breakpoint: 'sm'}}>
            <AppShell.Header>Header</AppShell.Header>
            <AppShell.Navbar>Navigation</AppShell.Navbar>
            <AppShell.Main>Main content scrolls independently within this area.</AppShell.Main>
        </AppShell>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
