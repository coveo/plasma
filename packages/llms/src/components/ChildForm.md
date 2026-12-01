---
name: ChildForm
description: Expandable nested form section for optional or conditional fields.
---

# Guidelines

## Overview

The `ChildForm` reveals related fields inside a parent form while keeping them visually grouped. It supports configurations that apply only after users opt into an additional setting.

## When to use

- A parent form contains optional or conditional fields.
- Fields appear only after users opt into a related configuration.
- Nested fields configure the same parent entity.
- A title and description help explain why the fields appear.

## When not to use

- The fields are required and should remain visible. Never hide required fields behind an optional-looking control.
- The nested task is complex enough to need a separate page, step, or modal.
- The relationship between the parent and child fields is unclear.
- Collapsing the section would hide validation errors from users.
- The content only needs a general layout container. Use a `Card` or layout primitives instead.

## Best practices

- Pair the child form with a control that clearly explains what it reveals, such as a `Checkbox` or `Switch`.
- Preserve entered values when the section collapses unless the workflow explicitly confirms their removal.
- Keep the hierarchy shallow and avoid nesting several child forms.
- Make validation errors discoverable even when the section is collapsed.

## Content guidelines

- Name the nested object or configuration in the title.
- Use the description to explain why the additional fields are needed.

# API reference

## Props

> Extends: `CollapseProps`, `StylesApiProps`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`title`** `string` · optional · default: `undefined` — MAY define the title of the child form.
**`description`** `ReactNode` · optional · default: `undefined` — MAY define the description of the child form.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `ChildForm.Props`
- `ChildForm.StylesNames`
- `ChildForm.Factory`

## Usage

```tsx
import {Checkbox, ChildForm, Stack, TextInput} from '@coveord/plasma-mantine';
import {useState} from 'react';

function Example() {
    const [hasSecondaryContact, setHasSecondaryContact] = useState(false);

    return (
        <Stack>
            <Checkbox
                label="Add a secondary contact"
                checked={hasSecondaryContact}
                onChange={(event) => setHasSecondaryContact(event.currentTarget.checked)}
            />
            <ChildForm
                in={hasSecondaryContact}
                title="Secondary contact"
                description="Collect backup contact details only when they are needed."
            >
                <TextInput label="Full name" placeholder="Taylor Smith" />
                <TextInput label="Email" placeholder="taylor@example.com" />
            </ChildForm>
        </Stack>
    );
}
```

`ChildForm` SHOULD be used to reveal optional nested fields within a larger parent form while keeping related inputs visually grouped.

---

[Full Plasma documentation]({{BASE_URL}})
