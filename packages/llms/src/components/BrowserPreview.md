---
name: BrowserPreview
description: Simulated browser frame that places preview content in context.
---

# Guidelines

## Overview

The `BrowserPreview` separates rendered output from the settings or authoring controls around it. Its browser-like header helps users understand that they are evaluating a preview rather than the current application page.

## When to use

- Users need to evaluate content as it will appear in a browser-like surface.
- A configuration or authoring flow needs a clear preview region that is distinct from the editable settings.
- A title or brief tooltip helps identify the preview.

## When not to use

- The content is the actual page rather than a preview.
- A browser frame adds decoration without useful context.
- The preview content is too small or abstract for a browser frame to add meaningful context.
- The interface needs a real application layout or a full application shell. Use `AppShell` instead.
- The content only needs ordinary grouping. Use a `Card` or layout primitives instead.

## Best practices

- Keep controls that change the output outside the preview frame when possible, and never put unrelated controls inside it.
- Include interactive preview content only when it helps users validate behavior.
- Never treat the preview frame as the real navigational shell of the page.

## Content guidelines

- Use a short title that identifies what is being previewed.
- Keep the header tooltip focused on the preview, not the entire feature.

# API reference

## Props

> Extends: `StackProps`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`headerTooltip`** `string` · optional · default: `undefined` — Text displayed in a tooltip in the header.
**`title`** `string` · optional · default: `undefined` — Custom title displayed at the center of the header.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `BrowserPreview.Props`

## Usage

```tsx
import {useState} from 'react';
import {BrowserPreview, Flex, Pagination, Stack, Text} from '@coveord/plasma-mantine';

const products = [
    {name: 'Wireless Mouse', department: 'Accessories', price: '$29'},
    {name: 'Mechanical Keyboard', department: 'Accessories', price: '$99'},
    {name: 'USB-C Dock', department: 'Peripherals', price: '$149'},
    {name: 'Noise-Cancelling Headphones', department: 'Audio', price: '$199'},
    {name: '4K Monitor', department: 'Displays', price: '$399'},
    {name: 'Laptop Stand', department: 'Workspace', price: '$59'},
];

const pageSize = 3;

export function Example() {
    const [page, setPage] = useState(1);
    const total = Math.ceil(products.length / pageSize);
    const currentPageProducts = products.slice((page - 1) * pageSize, page * pageSize);

    return (
        <BrowserPreview title="Product catalog" headerTooltip="Preview the content exactly as users will see it.">
            <Stack flex={1}>
                <Stack gap="xl" pb="sm">
                    {currentPageProducts.map((product) => (
                        <Stack key={product.name} gap={0}>
                            <Text>{product.name}</Text>
                            <Text size="xs" c="dimmed">
                                {product.department} • {product.price}
                            </Text>
                        </Stack>
                    ))}
                </Stack>

                <Flex justify="center" mt="auto">
                    <Pagination value={page} total={total} onChange={setPage} />
                </Flex>
            </Stack>
        </BrowserPreview>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
