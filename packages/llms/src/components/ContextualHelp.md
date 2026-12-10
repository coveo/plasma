---
name: ContextualHelp
description: Question icon that reveals extra explanation about nearby content.
---

# Guidelines

## Overview

The `ContextualHelp` lets users get optional details about a label, metric, column, title, or value without adding text to the page.

The help opens on hover or keyboard focus. Use the `text` variant for plain text, shown in a tooltip, and the `interactive` variant when it contains a link, shown in a hover card that users can move into.

## When to use

- A term, metric, or column needs a short definition.
- The explanation is optional and supplements what is already visible.
- The explanation points to documentation.

## When not to use

- For information users need to complete a task, show visible text instead.
- For warnings or errors, use an `Alert` or error text.
- For long documentation, link to the documentation instead of putting it in the help.
- For content with controls the user acts on, use a `Popover`.

## Best practices

- Inside a clickable container, such as a card rendered as a button, set `focusable={false}`. The help then opens on hover only, so keep essential information in the container's own description. You don't need to set it in a `RadioCard` label: `RadioCard` does it automatically.
- Place it right after the term it explains, with `xxs` spacing: `ml="xxs"` inside the `label` prop of a form field, or a `Group` with `gap="xxs"` next to a table header, card title, or value. It replaces `Input.LabelInfo`, which is deprecated.
- Use the `text` variant for plain text and the `interactive` variant for links. Users can't interact with the content of the `text` variant, so never put links in it.
- In the `interactive` variant, always open documentation links in a new tab.
- Use `ContextualHelp` instead of combining `Tooltip` and `InfoToken` yourself, so icons, size, color, and spacing stay consistent.

## Content guidelines

- Keep the help short. One or two sentences is usually enough.
- Define the term or explain how the value is calculated. Don't repeat the label.

## Accessibility

- Never hide required information in `ContextualHelp`; some users never open it.
- Screen readers announce the icon as "More information" unless you set an `aria-label`.
- When several help icons appear on the same page, give each one an `aria-label` that names its subject, such as "About clickthrough rate".
- Tell screen reader users when a link opens in a new tab, for example with visually hidden text such as "(opens in a new tab)".

# API reference

## Props

> Extends: `BoxProps`, `StylesApiProps`, `ElementProps<'button'>`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`children`** `ReactNode` · required · default: `undefined` — The help content. Use the `interactive` variant when it contains links or other interactive elements.
**`variant`** `'text' | 'interactive'` · optional · default: `'text'` — How the help content is displayed: `text` for short, plain text content, shown in a tooltip; `interactive` for content with links or other interactive elements, shown in a hover card.
**`size`** `InfoTokenSizes` · optional · default: `'xs'` — The size of the question icon.
**`position`** `FloatingPosition` · optional · default: `'top'` — The position of the help content relative to the icon.
**`focusable`** `boolean` · optional · default: `true` — Whether the icon is a focusable button. Set it to `false` only inside an interactive container (e.g. a card rendered as a button), where a nested button is invalid; the help then opens on hover only. Inside a `RadioCard` label, it defaults to `false`.
**`aria-label`** `string` · optional · default: `'More information'` — The accessible name of the icon button.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `ContextualHelp.Props`
- `ContextualHelp.StylesNames`
- `ContextualHelp.Factory`

## Usage

```tsx
import {Anchor, ContextualHelp, Group, Text, VisuallyHidden} from '@coveord/plasma-mantine';

// Short definition next to a table header
<Group gap="xxs">
    Clickthrough rate
    <ContextualHelp aria-label="About clickthrough rate">
        The percentage of times a View is followed by a click on a product.
    </ContextualHelp>
</Group>

// Content with a link
<Group gap="xxs">
    <Text fw={500}>Attributed revenue</Text>
    <ContextualHelp variant="interactive" aria-label="About attributed revenue">
        Total gross revenue attributed to Coveo. Based on{' '}
        <Anchor href="https://docs.coveo.com" target="_blank" rel="noopener noreferrer">
            Coveo's attribution model
            <VisuallyHidden> (opens in a new tab)</VisuallyHidden>
        </Anchor>
        .
    </ContextualHelp>
</Group>
```

---

[Full Plasma documentation]({{BASE_URL}})
