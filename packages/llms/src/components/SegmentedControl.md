---
name: SegmentedControl
description: Compact control for switching immediately between a small set of mutually exclusive views or modes.
---

# Guidelines

## Overview

The `SegmentedControl` keeps every option visible in a compact bar and always maintains one active selection.

It works best for quick view, mode, or filter changes that don't require a separate submit action or a dropdown.

## When to use

- Users switch between two to five views, modes, or filters, such as **List** and **Grid**, or **Day**, **Week**, and **Month**.
- Every option stays visible and one is always active.
- A selection takes effect immediately.

## When not to use

- When each option reveals its own content panel, use `Tabs`. A `SegmentedControl` changes a mode or setting; `Tabs` navigate between content areas.
- For a value submitted as part of a form or saved as data, use `Radio.Group`.
- When no selection is a valid state, use another pattern. A `SegmentedControl` always has an active segment.
- Avoid more than five options or labels that need to wrap. The bar becomes too wide and each segment too small.

## Best practices

- Use the control for mode changes, not navigation between content sections.
- Keep the option set stable so users can build familiarity.
- Disable an individual segment when its mode is temporarily unavailable, instead of removing it from view.
- Give the control an accessible name when surrounding context doesn't provide one.

## Content guidelines

- Keep labels short, such as single words or very short phrases, so they don't wrap.
- Make each label meaningful on its own, without depending on surrounding context, so screen reader users understand it in isolation.
- Use parallel labels with the same grammatical form, such as all nouns or all verbs.

# API reference

## States

- default (one segment active)
- individual segment disabled
- whole control disabled

## Interaction notes

- `SegmentedControl` renders with `role="radiogroup"` semantics internally; individual segments behave as radio buttons.

## Props

_No additional props beyond the Mantine base component._

> Extends: `SegmentedControlProps` from `@mantine/core`. Refer to Mantine documentation for all available props including `data`, `value`, `defaultValue`, `onChange`, `orientation`, `fullWidth`, and `disabled`.

## Usage

```tsx
import {SegmentedControl} from '@coveord/plasma-mantine';
import {useState} from 'react';

function Example() {
    const [view, setView] = useState('list');

    return (
        <SegmentedControl
            value={view}
            onChange={setView}
            data={[
                {label: 'List', value: 'list'},
                {label: 'Grid', value: 'grid'},
                {label: 'Table', value: 'table'},
            ]}
        />
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
