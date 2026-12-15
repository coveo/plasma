---
name: DataList
description: Displays read-only label and value pairs, such as the properties of an item, as a semantic description list.
---

# Guidelines

## Overview

`DataList` shows a set of properties for a single item, each as a label followed by its value. Use it to summarize an item on a detail page, in a card, or in a drawer, instead of rebuilding label and value rows with `Group` and `Text`.

It renders a `<dl>` element with `<dt>` labels and `<dd>` values, so assistive technologies announce each value with its label. Labels are bold and dimmed so the values stand out.

## When to use

- You show a few properties of one item that users read but don't edit, such as its name, owner, creation date, or status.
- Each value needs a short label to make sense on its own.

## When not to use

- To compare the same properties across many items, use a `Table`.
- When users can edit the values, use form inputs.
- For a list of items without labels, use a `List`.

## Best practices

- Use the default `sm` size, which matches the font size of inputs. Use `xs` or `md` only to match the surrounding content. Avoid `lg` and `xl`: Plasma designs only `xs`, `sm` and `md`.
- Use the horizontal orientation when labels are short and there is enough width. Use the vertical orientation in narrow containers or when labels are long.
- In the horizontal orientation, a label longer than the label column widens its row and pushes its value out of line with the others. Raise `labelWidth` to fit the longest label, or switch to the vertical orientation.
- Add a divider between items when the list is long or the values span several lines, so each pair reads as one row.
- A value can be any node, such as a `Badge` for a status or an `Anchor` to a related page. Keep it to one element so the row stays easy to scan. The exception is a `CopyToClipboard` right after a value users need to copy, such as an ID or a URL. The row grows to fit its value, and the label lines up with the first line of text in the value. When the value starts with an element that has no text, such as an icon or an `Avatar`, the label lines up with the bottom edge of that element instead.

## Content guidelines

- Write labels as short nouns in sentence case, such as **Created by** or **Last updated**.
- Don't end labels with a colon. The layout already separates the label from its value.

# API reference

## Variants

- **Size** — `xs`, `sm` (default) and `md` are designed in Plasma. `lg` and `xl` come from Mantine and SHOULD NOT be used.
- **Orientation** — `horizontal` (default) puts the label next to its value; `vertical` stacks the label above its value, with a 4px (`xxs`) gap.
- **Divider** — `withDivider` adds a border between items. Off by default.

## Props

> Extends: `DataListProps` from `@mantine/core`.

_No additional props beyond the Mantine base component._

Key props relevant to Plasma usage patterns:

**`size`** `'xs' | 'sm' | 'md'` · optional · default: `'sm'` — Controls the font size and line height of labels and values.
**`orientation`** `'horizontal' | 'vertical'` · optional · default: `'horizontal'` — Controls whether the label sits next to or above its value.
**`withDivider`** `boolean` · optional · default: `false` — Adds a border between items.
**`labelWidth`** `string | number` · optional · default: `'7.5rem'` — Minimum width of the labels in the horizontal orientation. A longer label widens its own row instead of wrapping, which moves its value out of the column. SHOULD be raised to fit the longest label when it exceeds the default.

## Sub-components

- `DataList.Item` — One label and value pair.
- `DataList.ItemLabel` — The label, rendered as a `<dt>`.
- `DataList.ItemValue` — The value, rendered as a `<dd>`. Accepts any node.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `DataList.Props`
- `DataList.StylesNames`
- `DataList.CssVariables`
- `DataList.Factory`
- `DataList.Item.Props`
- `DataList.ItemLabel.Props`
- `DataList.ItemValue.Props`

## Usage

```tsx
import {Badge, DataList} from '@coveord/plasma-mantine';

function SourceSummary() {
    return (
        <DataList>
            <DataList.Item>
                <DataList.ItemLabel>Name</DataList.ItemLabel>
                <DataList.ItemValue>Product catalog</DataList.ItemValue>
            </DataList.Item>
            <DataList.Item>
                <DataList.ItemLabel>Status</DataList.ItemLabel>
                <DataList.ItemValue>
                    <Badge.Success>Active</Badge.Success>
                </DataList.ItemValue>
            </DataList.Item>
        </DataList>
    );
}

// Narrow container: labels above values, with dividers
function SidePanelSummary() {
    return (
        <DataList size="xs" orientation="vertical" withDivider>
            <DataList.Item>
                <DataList.ItemLabel>Created by</DataList.ItemLabel>
                <DataList.ItemValue>jdoe@example.com</DataList.ItemValue>
            </DataList.Item>
            <DataList.Item>
                <DataList.ItemLabel>Last updated</DataList.ItemLabel>
                <DataList.ItemValue>March 4, 2026</DataList.ItemValue>
            </DataList.Item>
        </DataList>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
