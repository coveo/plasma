---
name: Kbd
description: Represents keyboard keys and shortcuts with the appearance and semantics of a physical key.
---

# Guidelines

## Overview

`Kbd` makes keyboard instructions easier to find and understand within help text, menus, and command interfaces.

It renders a `<kbd>` element, so screen readers recognize it as keyboard input without extra ARIA attributes.

## When to use

- Instructions identify a key that users need to press, such as "Press `⌘` + `K` to open search".
- A menu or command interface shows an available keyboard shortcut next to its action.

## When not to use

- If the content is code, a command, or a file path, use `Code` or `CodeEditor` instead.
- If the keyboard styling adds no meaning to the surrounding content, use plain text.

## Best practices

- Use a separate `Kbd` for each key in a shortcut. Never put a full shortcut such as `Ctrl+Shift+P` in a single `Kbd`.
- Separate keys with a plain-text plus sign, as in `<Kbd>⌘</Kbd> + <Kbd>K</Kbd>`.
- Include surrounding text that explains what the shortcut does, so the key reference makes sense without the visual styling.

## Content guidelines

- Use short key names or symbols.
- Use platform-native symbols such as `⌘`, `⇧`, `⌥` and `⌃` for macOS-specific instructions.
- Use labels such as **Ctrl**, **Shift** and **Alt** for cross-platform or Windows-first instructions.

# API reference

## Props

> Extends: `KbdProps` from `@mantine/core`.

_No additional props beyond the Mantine base component._

Key props relevant to Plasma usage patterns:

**`children`** `ReactNode` · required — The key name or symbol to display (e.g. `'⌘'`, `'Ctrl'`, `'Enter'`).

## Usage

```tsx
import {Kbd, Text} from '@coveord/plasma-mantine';

// Single key
function SingleKeyExample() {
    return <Kbd>⌘</Kbd>;
}

// Key combination inline in text
function KeyCombinationExample() {
    return (
        <Text>
            Press <Kbd>⌘</Kbd> + <Kbd>K</Kbd> to open the command palette.
        </Text>
    );
}

// Cross-platform shortcut
function CrossPlatformExample() {
    return (
        <Text>
            <Kbd>Ctrl</Kbd> + <Kbd>Shift</Kbd> + <Kbd>P</Kbd>
        </Text>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
