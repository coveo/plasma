---
name: PrerequisitesList
description: List of required conditions with complete or incomplete status indicators.
---

# Guidelines

## Overview

The `PrerequisitesList` groups prerequisite items in a semantic list.

Each `PrerequisitesList.Item` pairs a label with a status icon and can include a short description.

## When to use

- Users need to see a set of prerequisites and whether each one is complete.
- A prerequisite needs a short label and optional supporting detail.

## When not to use

- Statuses require more detail than complete or incomplete.
- The content isn't a set of prerequisites.

## Best practices

- Render each condition as a `PrerequisitesList.Item`.
- Set `status` to `complete` or `incomplete` based on the current condition.
- Add a description only when the label doesn't provide enough context.
- Keep status meaning available through each item's label, not only its icon.

## Content guidelines

- Write labels as concise conditions users can recognize quickly.
- Use descriptions for necessary context, not to repeat the label.

# API reference

## Props

> Extends: `BoxProps`, `StylesApiProps`, `ElementProps<'ul'>`. Only Plasma-specific props are listed below; inherited props MUST be referenced in Mantine documentation.

**`children`** `ReactNode` · required — The `PrerequisitesList.Item` elements to render.

## Sub-components

- `PrerequisitesList.Item` — A single prerequisite entry with a status icon and label.

### PrerequisitesList.Item Props

**`status`** `'complete' | 'incomplete'` · required — Determines the icon and color displayed. `complete` shows a green checkmark, `incomplete` shows a grey dot.
**`label`** `string` · required — The text content of the prerequisite.
**`description`** `string` · optional · default: `undefined` — Optional description text displayed below the label in a smaller, dimmed font.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `PrerequisitesList.Props`
- `PrerequisitesList.Factory`

## Usage

```tsx
import {PrerequisitesList} from '@coveord/plasma-mantine';

<PrerequisitesList>
    <PrerequisitesList.Item
        label="Completed Prerequisite"
        status="complete"
        description="Optional description of the item."
    />
    <PrerequisitesList.Item
        label="Incomplete Prerequisite"
        status="incomplete"
        description="Optional description of the item."
    />
</PrerequisitesList>;
```

---

[Full Plasma documentation]({{BASE_URL}})
