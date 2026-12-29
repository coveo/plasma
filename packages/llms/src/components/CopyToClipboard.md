---
name: CopyToClipboard
description: Icon button that copies an exact string, or one of several strings from a menu, and confirms the result in a tooltip.
---

# Guidelines

## Overview

The `CopyToClipboard` helps users copy read-only values that are difficult or error-prone to select manually, such as technical identifiers, API keys, tokens, URLs, and generated IDs.

It is only the button: it doesn't display the value, so place it next to the text, table cell, or field that shows what gets copied.

When one item has several values worth copying, such as a source's name and ID in a list, `CopyToClipboard.Menu` opens a menu with one item per value. Closed, it looks the same as the single-value button.

## When to use

- Users need to copy an exact identifier, key, token, URL, or generated value.
- The value is read-only and used elsewhere.
- Copying is a secondary utility action attached to a visible value.
- Use `CopyToClipboard.Menu` when a single item has two or more values to copy and one button per value would crowd the layout, such as in a table row.

## When not to use

- If users need to edit the value before using it, use an editable input.
- If copying the value is not a meaningful task, leave the action out. Don't add copy actions to every minor label on a page.
- If a sensitive value should require confirmation before exposure, don't offer a one-click copy.
- If copying is the main action on the page, such as **Copy invite link**, use a `Button` with a text label. The icon alone doesn't carry enough weight.
- If the item has a single value to copy, use the single-value `CopyToClipboard` instead of a menu with one item.

## Best practices

- Place the action right after the value it copies: next to text, inside a table cell, or in the `rightSection` of a read-only input.
- In read-only content, such as a `DataList`, a `Table` cell, or a paragraph, place it next to plain text. In a form, where the value sits among other fields, use a read-only `TextInput` with the action in its `rightSection`.
- For a labeled value, such as a property on a detail page, use a `DataList` and place the `CopyToClipboard` in the `DataList.ItemValue`, right after the text.
- Keep the action right after the value even when the value wraps onto several lines. Don't push it to the far edge of the container, where it reads as an action on the whole row.
- Always make the copied value clear through its label or nearby context. Never copy hidden or ambiguous values.
- Avoid placing several ambiguous copy actions close together; users can't tell them apart by the icon alone. Group them in a `CopyToClipboard.Menu` instead.
- Keep the menu's default `bottom-start` position and 220px width. Other positions and widths aren't part of the Plasma design.
- Give each `CopyToClipboard.MenuItem` its own `tooltipLabelCopied`, so the confirmation names the value that was copied.
- Never use the deprecated `withLabel` mode. Place the action next to the value instead.

## Content guidelines

- Keep copy and confirmation tooltips concise.
- Name the value in nearby content when the destination is not obvious.
- Label each menu item **Copy [value name] to clipboard**, such as **Copy source ID to clipboard**.
- Write each item's confirmation as **[Value name] copied**, such as **Source ID copied**.

# API reference

## Props

> Extends: `ActionIconProps`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`value`** `string` · required · default: `undefined` — The value copied to the clipboard.
**`withLabel`** `boolean` · optional · default: `false` — Deprecated. You SHOULD place the `CopyToClipboard` component next to the value, or inside the `rightSection` of input components, instead. When used, this prop displays the string to be copied alongside the button.
**`onCopy`** `MouseEventHandler<HTMLButtonElement>` · optional · default: `undefined` — If provided, this callback is called each time the value is copied to the clipboard.
**`color`** `MantineColor | (string & {})` · optional · default: `gray` — The icon uses this color when idle.
**`tooltipLabelCopy`** `string` · optional · default: `Copy to clipboard` — The tooltip displays this text when hovering over the button.
**`tooltipLabelCopied`** `string` · optional · default: `Copied` — The tooltip displays this text when the value is copied to the clipboard.

Once copied, the button shows a copy-check icon in the `success` color, without a background, for 2 seconds.

## Sub-components

- `CopyToClipboard.Menu` — the same button as a menu trigger. It opens a `Menu` at `bottom-start`, 8px from the button, 220px wide. After a copy, the button shows the copied state for 2 seconds with the clicked item's `tooltipLabelCopied`. Clicks and double clicks on the button and its items don't reach parent elements, so it MAY sit in a selectable `Table` row without changing or clearing the selection.
- `CopyToClipboard.MenuItem` — a `Menu.Item` that copies its `value` when clicked. It MUST be rendered inside a `CopyToClipboard.Menu`.

### `CopyToClipboard.Menu` props

> Extends: `MenuProps` from `@mantine/core`, without `children`. `disabled` disables the button and keeps the menu closed. You SHOULD keep the default `position`, `offset`, and `width`.

**`children`** `ReactNode` · required · default: `undefined` — The menu items, one `CopyToClipboard.MenuItem` per value to copy.
**`size`** `MantineSize | (string & {}) | number` · optional · default: `'md'` — The size of the trigger.
**`tooltipLabelCopy`** `string` · optional · default: `'Copy to clipboard'` — The text displayed when hovering over the trigger. Also used as its accessible name.
**`targetProps`** `ActionIconProps & ElementProps<'button'>` · optional · default: `undefined` — Additional props passed to the trigger `ActionIcon`, including button attributes and event handlers. Its `onClick` and `onDoubleClick` are still called.

### `CopyToClipboard.MenuItem` props

> Extends: `MenuItemProps`, without `onClick`. Only Plasma-specific props are listed below.

**`value`** `string` · required · default: `undefined` — The value to be copied to the clipboard when the item is clicked.
**`tooltipLabelCopied`** `string` · optional · default: `'Copied'` — The text displayed in the trigger tooltip once this item's value is copied, such as `Source ID copied`.
**`onCopy`** `MouseEventHandler<HTMLButtonElement>` · optional · default: `undefined` — Called each time the value is copied to the clipboard.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `CopyToClipboard.Props`
- `CopyToClipboard.Menu.Props`
- `CopyToClipboard.MenuItem.Props`

## Usage

Use `CopyToClipboard` next to a read-only value, such as text or the `rightSection` of a read-only input, when users need to quickly copy values like API keys, tokens, or IDs.

```tsx
import {CopyToClipboard, Group, Text, TextInput} from '@coveord/plasma-mantine';

export function ApiKeyField() {
    const apiKey = 'sk_live_1234567890abcdef';

    return <TextInput label="API key" value={apiKey} readOnly rightSection={<CopyToClipboard value={apiKey} />} />;
}

export function SourceId({id}: {id: string}) {
    return (
        <Group gap="xs">
            <Text>{id}</Text>
            <CopyToClipboard value={id} tooltipLabelCopied="Source ID copied" />
        </Group>
    );
}
```

For a labeled value, such as a property on a detail page, place it after the text in a `DataList.ItemValue`.

```tsx
import {CopyToClipboard, DataList, Group, Text} from '@coveord/plasma-mantine';

export function ServerSummary({endpoint}: {endpoint: string}) {
    return (
        <DataList orientation="vertical">
            <DataList.Item>
                <DataList.ItemLabel>Endpoint</DataList.ItemLabel>
                <DataList.ItemValue>
                    <Group gap="xs" wrap="nowrap">
                        <Text inherit style={{overflowWrap: 'anywhere'}}>
                            {endpoint}
                        </Text>
                        <CopyToClipboard value={endpoint} tooltipLabelCopied="Endpoint copied" />
                    </Group>
                </DataList.ItemValue>
            </DataList.Item>
        </DataList>
    );
}
```

Use `CopyToClipboard.Menu` when one item has several values to copy.

```tsx
import {CopyToClipboard} from '@coveord/plasma-mantine';

export function SourceCopyMenu({source}: {source: {name: string; id: string}}) {
    return (
        <CopyToClipboard.Menu>
            <CopyToClipboard.MenuItem value={source.name} tooltipLabelCopied="Source name copied">
                Copy source name to clipboard
            </CopyToClipboard.MenuItem>
            <CopyToClipboard.MenuItem value={source.id} tooltipLabelCopied="Source ID copied">
                Copy source ID to clipboard
            </CopyToClipboard.MenuItem>
        </CopyToClipboard.Menu>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
