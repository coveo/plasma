---
name: InfoToken
description: Compact semantic icon that reinforces the meaning of nearby text.
---

# Guidelines

## Overview

The `InfoToken` helps users recognize information, advice, warnings, errors, questions, or success at a glance.

It supports surrounding content and doesn't replace a visible message or label.

## When to use

- A small semantic cue helps users scan nearby text.
- The surrounding content already explains the meaning.
- Space is limited but a semantic icon adds useful context.

## When not to use

- For a visible status label, use a `Badge`.
- For a standalone object status or lifecycle state, use a `StatusToken`.
- For a message with explanatory text or actions, use an `Alert`.
- If the icon would be the only way to understand the meaning, add visible text.
- If no semantic cue is needed, leave the token out rather than add it as decoration.

## Best practices

- Choose intent with the matching semantic sub-component.
- Use `outline` for the default compact treatment and `light` for a filled background.
- Always pair the token with text that names the state or message. Never rely on color or icon shape alone to communicate critical meaning.
- Apply each semantic type consistently within the same interface.

# API reference

## Props

> Extends: `BoxProps`, `StylesApiProps`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`variant`** `InfoTokenVariant` · optional · default: `'outline'` — The variant of the token MAY be set to control its visual treatment.
**`size`** `InfoTokenSizes` · optional · default: `'xs'` — The size of the info token MAY be set to control its rendered size.

## Sub-components

Plasma provides pre-configured sub-components as convenience wrappers, and you MUST use these wrappers to select the semantic type because `type` is not part of the public `InfoTokenProps` API.

- `InfoToken.Information`
- `InfoToken.Advice`
- `InfoToken.Warning`
- `InfoToken.Error`
- `InfoToken.Question`
- `InfoToken.Success`

## Usage

Use the semantic sub-components to render the most common token types.

```tsx
import {InfoToken} from '@coveord/plasma-mantine';

function Example() {
    return (
        <>
            <InfoToken.Information />
            <InfoToken.Advice />
            <InfoToken.Success />
            <InfoToken.Warning />
            <InfoToken.Error />
            <InfoToken.Question />
        </>
    );
}
```

Use `variant` to switch between the default outlined appearance and the light style.

```tsx
import {InfoToken} from '@coveord/plasma-mantine';

function Variants() {
    return (
        <>
            <InfoToken.Information variant="outline" />
            <InfoToken.Information variant="light" />
        </>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
