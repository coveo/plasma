---
name: Button
description: Action button that triggers tasks and provides async loading and disabled-tooltip feedback.
---

# Guidelines

## Overview

The `Button` lets users intentionally trigger an action, submit a decision, or move a workflow forward.

It provides clear visual hierarchy for actions and supports async loading and disabled-state explanations.

## When to use

- Users need to trigger an explicit command.
- The action needs a visible text label.
- The action belongs to a form, modal, footer, toolbar, or page-level command area.

## When not to use

- For a compact, familiar action that doesn't need visible text, use an `ActionIcon`.
- For a persistent setting that takes effect immediately, use a selection or boolean control.
- For navigation to another destination, use a link.
- If many buttons compete for attention, simplify or regroup the available actions.

## Best practices

- Give one action the strongest emphasis within each decision area, with `Button.Primary`. Never use two primary buttons in the same decision area.
- Give supporting actions less emphasis: `Button.Secondary` for important alternatives, `Button.Tertiary` or `Button.Quaternary` for low-emphasis actions such as preview or back.
- Always use `Button.Tertiary` for **Cancel**, so it looks the same in forms, modals, drawers, sticky footers, and inline confirmations.
- Reserve destructive emphasis for actions that delete, revoke, archive, or negatively affect data.
- Group related actions and make their hierarchy visually clear.
- When you disable a button, explain what's missing with `disabledTooltip`, unless the reason is already visible nearby.

## Content guidelines

- Start labels with a specific verb that describes the result, such as **Save changes** or **Publish**.
- Keep labels to three words or fewer.
- Make destructive consequences explicit.
- Use specific labels such as **Delete project**, not vague labels such as **OK**.

### Action words

Use the same verb for the same action everywhere. Add the object after the verb unless the page or modal already names it.

| Verb                   | Use it to                                                                                                                                | Instead of              |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| **Create**             | Start a new resource from scratch, such as **Create pipeline**.                                                                          | New, Create a new       |
| **Add**                | Put an item into something that already exists, such as **Add condition**.                                                               | Add new, Add another    |
| **Edit**               | Change something that exists.                                                                                                            | Modify, Update, Change  |
| **Delete**             | Remove something permanently. Always ask users to confirm.                                                                               | Remove, Erase           |
| **Remove**             | Take an item out of a list without deleting it. Users can add it back, so it needs no confirmation.                                      | Delete                  |
| **Clear**              | Empty a field, a selection, or filters, such as **Clear filters**.                                                                       | Reset                   |
| **Copy**               | Duplicate content without changing the original, such as **Copy ID**.                                                                    | Duplicate               |
| **Select**             | Ask users to pick one or more options.                                                                                                   | Choose, Pick            |
| **View**               | Open something to inspect it without changing it.                                                                                        | See, Open               |
| **Cancel**             | Leave a flow or dialog without saving. Use it alone, without an icon.                                                                    | Back, Exit, Stop        |
| **Previous**, **Next** | Move between the steps of a flow. Put **Previous** on the left of **Next**.                                                              | Back, Continue, Go back |
| **Back**               | Return to the page users came from. Never use it inside a step-by-step flow.                                                             | Previous                |
| **Close**              | Dismiss a modal, drawer, or message. Use the close icon by default. Use a **Close** button only when it's the only action in the footer. | Done, OK                |

# API reference

## Variants

- Ignore Mantine's `variant` values (`filled`, `light`, `outline`, `subtle`, `default`); always select emphasis through the Plasma sub-components below.
- Use `Button.Primary` for the main action.
- Use `Button.Secondary` for important alternatives.
- Use `Button.Tertiary` or `Button.Quaternary` for low-emphasis actions.
- Use `Button.DestructivePrimary` for the primary destructive action in a decision area (e.g. the confirming delete in a dialog footer).
- Use `Button.DestructiveSecondary`, `Button.DestructiveTertiary`, or `Button.DestructiveQuaternary` as the destructive action's emphasis decreases.

## States

Important states include:

- normal
- loading during async `onClick`
- disabled with optional tooltip explanation
- full width when the surrounding layout requires it

## Props

> Extends: `ButtonProps`, `ButtonWithDisabledTooltipProps`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`onClick`** `ClickHandler<HTMLButtonElement>` · optional · default: `undefined` — Handler executed on click. Async handlers MAY be used; the button shows a loading state while the promise resolves.
**`disabledTooltip`** `string` · optional · default: `undefined` — The tooltip message displayed when the button is disabled.
**`disabled`** `boolean` · optional · default: `undefined` — Indicates whether the button underneath the tooltip is disabled.
**`disabledTooltipProps`** `Omit<TooltipProps, 'disabled' | 'label' | 'children'>` · optional · default: `undefined` — Additional tooltip props MAY be set on the disabled button tooltip.
**`fullWidth`** `boolean` · optional · default: `undefined` — When provided, sets the button width to 100% of the parent element.

## Sub-components

Plasma provides pre-configured sub-components as convenience wrappers. You SHOULD use these over setting props manually.

- `Button.Group`
- `Button.Primary`
- `Button.Secondary`
- `Button.Tertiary`
- `Button.Quaternary`
- `Button.DestructivePrimary`
- `Button.DestructiveSecondary`
- `Button.DestructiveTertiary`
- `Button.DestructiveQuaternary`

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `Button.Props`
- `Button.StylesNames`
- `Button.CssVariables`
- `Button.Factory`
- `Button.{Primary, Secondary, Tertiary, Quaternary, DestructivePrimary, DestructiveSecondary, DestructiveTertiary, DestructiveQuaternary}.Props`

## Usage

```tsx
import {Button} from '@coveord/plasma-mantine';

function Example() {
    return (
        <Button.Group>
            <Button.Tertiary>Cancel</Button.Tertiary>
            <Button.Primary>Save</Button.Primary>
        </Button.Group>
    );
}

async function handlePublish() {
    await new Promise((resolve) => setTimeout(resolve, 1000));
}

function AsyncExample() {
    return <Button.Primary onClick={handlePublish}>Publish</Button.Primary>;
}

function DisabledExample() {
    return (
        <Button.Primary
            disabled
            disabledTooltip="You've reached the limit of 50 sources. Delete a source to add another."
        >
            Add source
        </Button.Primary>
    );
}
```

- Use sub-components (`Button.Primary`, `Button.Secondary`, etc.) for semantic variants instead of passing `variant` manually.
- Async `onClick` handlers automatically show a loading state until the promise settles.
- Pair `disabled` with `disabledTooltip` to explain why an action is unavailable. Hide actions the user doesn't have the privilege for instead of disabling them.

---

[Full Plasma documentation]({{BASE_URL}})
