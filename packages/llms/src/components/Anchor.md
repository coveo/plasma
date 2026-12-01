---
name: Anchor
description: Inline text link that takes users to another page, section, or resource.
---

# Guidelines

## Overview

The `Anchor` adds navigation within text without giving the link the visual weight of a button.

It keeps users in the reading flow. A plain `<a>` element would miss Plasma styling, and a `Button` would be too heavy for navigation inside prose.

## When to use

- To link to another route, section, or external resource.
- To place a navigation action within a sentence or paragraph.
- To offer secondary navigation, such as **View documentation** or **See all results**, beside descriptive text.

## When not to use

- For an action that changes data, submits a form, or advances a workflow, use a `Button`.
- For an action with no destination, use a `Button.Tertiary` or an `ActionIcon`. Never give an `Anchor` an `onClick` without an `href`.
- For prominent standalone actions, use the appropriate button hierarchy.
- For hierarchical navigation, use `Breadcrumbs`, or `Header.Breadcrumbs` with `Header.BreadcrumbAnchor` inside a page header.

## Best practices

- Use `Anchor` instead of a plain `<a>` element, so Plasma theming, focus styles, and size tokens apply consistently.
- Use `inherit` when the link belongs inside another text component, such as `Text`, so it keeps the parent's font size and weight.
- Links to another site open in a new tab automatically, and links within the application open in the same tab. Pass `target` only to change that.
- Use `Anchor.External` instead of setting `target` on an `Anchor` when the link leaves the application, so users can tell before they select it.
- Translate the new tab announcement with `newTabLabel` when the interface isn't in English.
- Use `xs` in compact contexts, such as table cells or captions, and `sm` with body text.
- Keep the link on a meaningful, concise label instead of wrapping a large block of content in it.

## Content guidelines

- Use short link text that describes the destination.
- Avoid vague labels such as **Click here** or **Read more**.
- Include punctuation only when the link is part of a sentence.

# API reference

## Variants

`Anchor` wraps Mantine's `Anchor`, so the full Mantine `size` scale (`xs`–`xl`) is available.

## Props

> Extends: `AnchorProps` from `@mantine/core`. No additional Plasma-specific props beyond the Mantine base component.

When `href` points to another origin than `window.location.origin`, `target` defaults to `_blank` and `rel` to `noopener noreferrer`.

## Sub-components

Plasma provides pre-configured sub-components as convenience wrappers. You SHOULD use these over setting props manually.

- `Anchor.External` — link to a destination outside the application. Opens in a new tab with `rel="noopener noreferrer"`, renders an external link icon after the content, and appends visually hidden text announcing the new tab. `target` and `rel` MAY be overridden; the announcement is only rendered when `target` is `_blank`. When `aria-label` or `aria-labelledby` is set, the announcement is exposed through `aria-describedby` instead.

### `Anchor.External` props

> Extends: `AnchorProps` from `@mantine/core`. Only Plasma-specific props are listed below. Styles API selectors: `root`, `icon`.

**`newTabLabel`** `string` · optional · default: `'(opens in a new tab)'` — Text announced to screen readers when the link opens in a new tab.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `Anchor.Props`
- `Anchor.StylesNames`
- `Anchor.CssVariables`
- `Anchor.Factory`
- `Anchor.External.Props`
- `Anchor.External.StylesNames`

## Usage

```tsx
import {Alert, Anchor} from '@coveord/plasma-mantine';

// Standalone link within the application
function InternalLink() {
    return <Anchor href="/settings">Organization settings</Anchor>;
}

// Link outside the application — opens in a new tab with an external icon
function ExternalLink() {
    return <Anchor.External href="https://docs.coveo.com">Coveo documentation</Anchor.External>;
}

// Inside an Alert description — inherit the parent font size and weight
function SomeAlert() {
    return (
        <Alert.Information title="Alert title">
            Read the{' '}
            <Anchor inherit href="#details">
                setup details
            </Anchor>{' '}
            before continuing.
        </Alert.Information>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
