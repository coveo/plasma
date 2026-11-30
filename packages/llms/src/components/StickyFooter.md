---
name: StickyFooter
description: Persistent page-level action footer for editing and creation flows.
---

# Guidelines

## Overview

The `StickyFooter` stays fixed to the bottom of the viewport and keeps actions such as save and cancel available while users work through long page content. It prevents page-level commitments from scrolling out of view.

## When to use

- Users need persistent actions while editing or creating an item.
- Long page content would otherwise move page-level actions out of view.
- The actions confirm or discard changes to the whole page.

## When not to use

- The page isn't in an editing or creation state.
- Actions apply only to a local section, row, or card. Use inline buttons instead.
- Actions are inside a modal. Use `Modal.Footer` instead, never the deprecated `modal-footer` variant.

## Best practices

- Keep the main commitment visually prominent and supporting actions secondary.
- Always pair the primary action with a safe way to leave the flow without applying changes.
- Always use `Button.Tertiary` for **Cancel**.
- Keep action order consistent across similar workflows.
- Avoid unrelated utility actions in the footer.

## Content guidelines

- Label the primary action with the result, such as **Save changes** or **Create project**.
- Use a clear exit label such as **Cancel** for the safe alternative.

# API reference

## Props

> Extends: `Omit<GroupProps, 'classNames' | 'styles' | 'vars' | 'variant'>`, `StylesApiProps<StickyFooterFactory>`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`borderTop`** `boolean` · optional · default: `undefined` — When `true`, a border is rendered on top of the footer.
**`children`** `ReactNode` · optional · default: `undefined` — Footer children SHOULD usually be buttons.
**`variant`** `'default' | 'modal-footer'` · optional · default: `undefined` — The `modal-footer` variant SHOULD be used when rendering the `StickyFooter` inside `Modal`. The `modal-footer` variant removes the modal's default padding so that the footer properly hugs the bottom of the modal. It also adds a border on top of the footer. Deprecated: You SHOULD use `Modal.Footer` from `@coveord/plasma-mantine/Modal` for modal footers. For other cases, the `default` variant SHOULD suffice.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `StickyFooter.Props`
- `StickyFooter.StylesNames`
- `StickyFooter.Factory`

## Usage

```tsx
import {Button, StickyFooter} from '@coveord/plasma-mantine';

export const SettingsPage = () => (
    <>
        <main>{/* Form fields and page content */}</main>

        <StickyFooter borderTop>
            <Button.Tertiary>Cancel</Button.Tertiary>
            <Button.Secondary>Preview</Button.Secondary>
            <Button.Primary>Save changes</Button.Primary>
        </StickyFooter>
    </>
);
```

---

[Full Plasma documentation]({{BASE_URL}})
