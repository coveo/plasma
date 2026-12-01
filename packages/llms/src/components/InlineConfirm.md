---
name: InlineConfirm
description: In-place confirmation (confirm inline, two-step delete) that swaps a row's actions for a short question before a destructive action; for a high-impact decision, use Prompt.
---

# Guidelines

## Overview

`InlineConfirm` asks users to confirm a destructive action on one item where they clicked, without opening a dialog. The question replaces the item's actions until the user confirms or cancels.

## When to use

- Users confirm without losing sight of the item they act on.

## When not to use

- If the action is bulk or irreversible, use `Prompt`, because an inline question has no room for the consequences.
- If the action can be undone, use a `Button` with no confirmation, because confirming undoable actions trains users to click through.

## Best practices

- Always keep `Button.Tertiary` for the cancel action.
- Keep `Button.DestructivePrimary` for the confirm action when you change its label.

## Content guidelines

- Name the action and the item in the question, such as **Delete Salesforce source?**, not the default **Are you sure?**.
- Label the confirm button with the same verb as the button that opened the question, such as **Delete**, not **Yes** or **OK**.

# API reference

## Interaction notes

- `InlineConfirm` MUST include only the actions of one row or item, because the prompt replaces every child of its `InlineConfirm`.
- `InlineConfirm.Prompt` MUST be a direct child of `InlineConfirm` with the same `inlineConfirmId` as its `InlineConfirm.Target`, because the root looks for the prompt only among its direct children.

## Props

### InlineConfirm

**`children`** `ReactNode` · required · default: `undefined` — The content of the component. Should contain at least one `InlineConfirm.Target` and one `InlineConfirm.Prompt` with matching ids

### InlineConfirm.Target

> Extends: `ButtonProps`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`inlineConfirmId`** `string` · required · default: `undefined` — Unique id to map the prompt to the target

### InlineConfirm.Prompt

> Extends: `Omit<GroupProps, 'children'>`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`inlineConfirmId`** `string` · required · default: `undefined` — Unique id to map the prompt to the target
**`label`** `ReactNode` · optional · default: `Are you sure?` — Label element
**`confirm`** `ReactElement` · optional · default: `<Button.DestructivePrimary>Delete</Button.DestructivePrimary>` — Confirm button element
**`cancel`** `ReactElement` · optional · default: `<Button.Tertiary>Cancel</Button.Tertiary>` — Cancel button element
**`onConfirm`** `() => void` · optional · default: `undefined` — Function called when the confirm button is clicked
**`onCancel`** `() => void` · optional · default: `undefined` — Function called when the cancel button is clicked

## Sub-components

- `InlineConfirm.Target`
- `InlineConfirm.Prompt`

## Usage

The actions of one table row. The question replaces them until the user confirms or cancels.

```tsx
import {Button, Group, InlineConfirm} from '@coveord/plasma-mantine';

// Delete one source in place: the question replaces the row's actions until the user answers.
function SourceActions({name, onEdit, onDelete}: {name: string; onEdit: () => void; onDelete: () => void}) {
    return (
        <InlineConfirm>
            <Group gap="xs">
                <Button.Tertiary onClick={onEdit}>Edit</Button.Tertiary>
                <InlineConfirm.Target component={Button.DestructiveTertiary} inlineConfirmId="delete">
                    Delete
                </InlineConfirm.Target>
            </Group>
            <InlineConfirm.Prompt
                inlineConfirmId="delete"
                label={`Delete ${name}?`}
                confirm={<Button.DestructivePrimary>Delete</Button.DestructivePrimary>}
                cancel={<Button.Tertiary>Cancel</Button.Tertiary>}
                onConfirm={onDelete}
            />
        </InlineConfirm>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
