---
name: Code
description: Inline code text for a field name, value, path or command inside a sentence; for a block of code, use CodeEditor.
---

# Guidelines

## Overview

`Code` sets a short technical value apart from the sentence around it, so users can tell exactly what to type or look for.

## When to use

- A sentence names a field, a value, a file path or a command.
- Users need to tell a literal value apart from the text around it.

## When not to use

- If the content is a keyboard key or a shortcut, use `Kbd`.

## Best practices

- Never use `Code` with `block`, and use `CodeEditor` with `readOnly` instead, because code blocks need scrolling, highlighting and copy.

# API reference

## Props

_No additional props beyond the Mantine base component._

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `Code.Props`
- `Code.CssVariables`
- `Code.Factory`
- `Code.StylesNames`

## Usage

A field name and a value inside a sentence.

```tsx
import {Code, Text} from '@coveord/plasma-mantine';

// A field name and a value inside a sentence.
function MappingHint() {
    return (
        <Text>
            Map the <Code>author</Code> field to <Code>%[author]</Code> to index the document author.
        </Text>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
