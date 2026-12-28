---
name: Prompt
description: Confirmation modal with semantic variants and optional footer actions.
---

# Guidelines

## Overview

The `Prompt` asks users to confirm or acknowledge an important decision before continuing, in a focused modal. Information, success, warning, and critical variants communicate the consequence or tone of that decision. Only `Prompt.Critical` has a red confirm button, which marks actions that delete something or can't be undone.

## When to use

- Users must confirm a meaningful or consequential action.
- The decision has risk, consequence, or important feedback.
- Semantic tone helps communicate information, success, warning, or critical impact.
- The decision has a clear cancel and confirm path.

## When not to use

- The overlay contains a larger form or custom task. Use `Modal` instead.
- The message can remain visible inline. Use `Alert` instead.
- A routine, low-risk action does not need confirmation.
- Users need to compare information on the underlying page while deciding.
- For content that is not a confirmation and that users can dismiss freely, use `Popover`.

## Best practices

- Choose the variant by asking whether the action can be undone, not by the wording of its button.
- Always use `Prompt.Critical` when the action deletes something or can't be undone, such as deleting a source or an API key. Its confirm button is red.
- Use `Prompt.Warning` when the action has consequences worth pausing for but can be undone, such as saving a change that affects live storefronts or removing an association that can be added back. Its confirm button is a regular primary button.
- Never use `Prompt.Warning` for a deletion. A regular confirm button under-signals an action that can't be undone.
- Don't ask for confirmation when users can fully restore what they removed in a few clicks, or when the removal isn't saved yet and they can still discard it. If users can't get it back, always ask with `Prompt.Critical`.
- Use `Prompt.Information` for neutral acknowledgment and `Prompt.Success` for positive confirmation or completion messages.
- Keep the prompt focused on one decision and place its actions in `Prompt.Footer`.
- Never put complex forms inside a prompt.

## Content guidelines

- Name the decision in the title.
- Explain the consequences and whether the action is reversible.
- Use a specific confirm label such as **Delete source**, not **OK**. This matters most in a `Prompt.Critical`.
- Make the safe alternative clear in the cancel label.

# API reference

## Props

> Extends: `Omit<ModalRootProps, 'classNames' | 'styles' | 'vars' | 'attributes' | 'variant'>`, `Omit<StylesApiProps<PromptFactory>, 'variant'>`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`children`** `ReactNode` · required · default: `undefined` — Prompt body content MUST be provided. It MAY include `Prompt.Footer` for action buttons.
**`title`** `ReactNode` · required · default: `undefined` — Prompt title content MUST be provided and is rendered in the header.

## Sub-components

Plasma provides pre-configured sub-components as convenience wrappers. You SHOULD use these over setting props manually.

`Prompt.ConfirmButton` renders as `Button.Primary` in `Prompt.Information`, `Prompt.Success` and `Prompt.Warning`, and as `Button.DestructivePrimary` in `Prompt.Critical`. You MUST use `Prompt.Critical` when the confirmed action deletes something or cannot be undone, because the confirm button always follows its prompt: `Prompt.ConfirmButton` does not accept a `variant` prop.

- `Prompt.Information`
- `Prompt.Success`
- `Prompt.Warning`
- `Prompt.Critical`
- `Prompt.Footer`
- `Prompt.CancelButton`
- `Prompt.ConfirmButton`

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `Prompt.Props`
- `Prompt.StylesNames`
- `Prompt.CssVariables`
- `Prompt.Factory`
- `Prompt.Information.Props`
- `Prompt.Success.Props`
- `Prompt.Warning.Props`
- `Prompt.Critical.Props`
- `Prompt.Footer.Props`
- `Prompt.CancelButton.Props`
- `Prompt.ConfirmButton.Props`

## Usage

```tsx
import {Prompt} from '@coveord/plasma-mantine';

function DeleteSourcePrompt({opened, onClose, onConfirm}) {
    return (
        <Prompt.Critical opened={opened} onClose={onClose} title="Delete this source?">
            Deleting this source permanently removes its configuration and stops all scheduled crawls. This action
            cannot be undone.
            <Prompt.Footer>
                <Prompt.CancelButton onClick={onClose}>Keep source</Prompt.CancelButton>
                <Prompt.ConfirmButton onClick={onConfirm}>Delete source</Prompt.ConfirmButton>
            </Prompt.Footer>
        </Prompt.Critical>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
