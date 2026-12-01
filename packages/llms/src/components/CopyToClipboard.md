---
name: CopyToClipboard
description: Icon button that copies an exact string and confirms the result in a tooltip.
---

# Guidelines

## Overview

The `CopyToClipboard` helps users copy read-only values that are difficult or error-prone to select manually, such as technical identifiers, API keys, tokens, URLs, and generated IDs.

It is only the button: it doesn't display the value, so pair it with a field or text that shows what gets copied.

## When to use

- Users need to copy an exact identifier, key, token, URL, or generated value.
- The value is read-only and used elsewhere.
- Copying is a secondary utility action attached to a visible value.

## When not to use

- If users need to edit the value before using it, use an editable input.
- If copying the value is not a meaningful task, leave the action out. Don't add copy actions to every minor label on a page.
- If a sensitive value should require confirmation before exposure, don't offer a one-click copy.
- If copying is the main action on the page, such as **Copy invite link**, use a `Button` with a text label. The icon alone doesn't carry enough weight.

## Best practices

- Place the action in the right section of a read-only input when possible. This is the most common and expected placement.
- Always make the copied value clear through its field label or nearby context. Never copy hidden or ambiguous values.
- Avoid placing several ambiguous copy actions close together; users can't tell them apart by the icon alone.
- Never use the deprecated `withLabel` mode. Place the action next to the value instead.

## Content guidelines

- Keep copy and confirmation tooltips concise.
- Name the value in nearby content when the destination is not obvious.

# API reference

## Props

> Extends: `ActionIconProps`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`value`** `string` · required · default: `undefined` — The value copied to the clipboard.
**`withLabel`** `boolean` · optional · default: `false` — Deprecated. You SHOULD place the `CopyToClipboard` component inside the `rightSection` of input components instead. When used, this prop displays the string to be copied alongside the button.
**`onCopy`** `MouseEventHandler<HTMLButtonElement>` · optional · default: `undefined` — If provided, this callback is called each time the value is copied to the clipboard.
**`color`** `MantineColor | (string & {})` · optional · default: `gray` — The icon uses this color when idle.
**`tooltipLabelCopy`** `string` · optional · default: `Copy to clipboard` — The tooltip displays this text when hovering over the button.
**`tooltipLabelCopied`** `string` · optional · default: `Copied` — The tooltip displays this text when the value is copied to the clipboard.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `CopyToClipboard.Props`

## Usage

Use `CopyToClipboard` in the `rightSection` of a read-only input when users need to quickly copy values like API keys, tokens, or IDs.

```tsx
import {CopyToClipboard, TextInput} from '@coveord/plasma-mantine';

export function ApiKeyField() {
    const apiKey = 'sk_live_1234567890abcdef';

    return <TextInput label="API key" value={apiKey} readOnly rightSection={<CopyToClipboard value={apiKey} />} />;
}
```

---

[Full Plasma documentation]({{BASE_URL}})
