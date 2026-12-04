---
name: Tooltip
description: Non-interactive popover that reveals brief supplementary text on hover or focus.
---

# Guidelines

## Overview

The `Tooltip` provides optional context without adding persistent text to a compact interface, keeping layouts clean while details stay available to users who need them.

It is available to pointer and keyboard users when its trigger can receive focus.

## When to use

- Label an icon-only action, such as a toolbar `ActionIcon`, while keeping an accessible name on the trigger.
- Add brief context to a UI element.
- Show the full value of truncated text, such as an `EllipsisText`, or explain an abbreviation.

## When not to use

- For information users need to complete a task, show visible text, such as a form field `description` or inline text. If everyone needs it, show it inline.
- For links, buttons, or other interactive content, use a `Popover`. A tooltip closes when the pointer leaves the trigger, so users can't reach its content.
- For content longer than two short sentences, use a more suitable surface, such as a `Popover` or a drawer.
- Never nest a tooltip inside another tooltip. Redesign the interaction instead.

## Best practices

- Always use a focusable trigger, such as a `button`, a link, or an element with `tabIndex={0}`, so keyboard users can open the tooltip.
- Always give icon-only triggers an accessible name, such as `aria-label`, independent of the tooltip.
- Make custom triggers forward their ref for positioning.
- Let placement adjust automatically unless a specific `position` solves clipping or overlap.
- Never keep a tooltip permanently open with `opened` as a substitute for visible text. Reserve it for development and debugging.

## Content guidelines

- Write one short phrase or sentence.
- Add context instead of repeating visible text.
- Keep essential instructions visible outside the tooltip.

# API reference

## Interaction notes

- The tooltip appears on hover (pointer devices) and on keyboard focus of the trigger element.
- It disappears when the pointer leaves the trigger or focus moves away.
- The tooltip is non-interactive: users cannot move the pointer into the tooltip itself to click a link.
- Setting `opened` to `true` pins the tooltip visible regardless of hover state, useful during development to inspect styling.
- Mantine's `Tooltip` uses `aria-describedby` to associate the tooltip text with the trigger, so screen readers announce it on focus.
- Custom trigger components MUST use `forwardRef` to pass the ref required for tooltip positioning.

## Props

> Extends: `TooltipProps` from `@mantine/core`. No additional Plasma-specific props.

Key props relevant to Plasma usage patterns:

**`label`** `ReactNode` · required — The content rendered inside the tooltip bubble.

**`position`** `'top' | 'bottom' | 'left' | 'right' | ...` · optional — Preferred placement of the tooltip relative to the trigger. Mantine supports full compass positions and their `-start`/`-end` variants.

**`opened`** `boolean` · optional — When `true`, forces the tooltip to stay visible regardless of hover state. Useful for debugging; avoid in production.

**`children`** `ReactElement` · required — The trigger element. MUST be a single ref-forwarding element.

## Sub-components

**`Tooltip.Floating`** — A variant that positions the tooltip at the cursor location rather than relative to the trigger element. Use for large interactive surfaces (e.g. a chart canvas) where a fixed anchor is not meaningful.

## Usage

```tsx
import {Tooltip, ActionIcon} from '@coveord/plasma-mantine';
import {IconTrash} from '@coveord/plasma-react-icons';

// Labelling an icon-only button
function DeleteButton() {
    return (
        <Tooltip label="Delete item">
            <ActionIcon aria-label="Delete item" color="red">
                <IconTrash />
            </ActionIcon>
        </Tooltip>
    );
}

// Showing a keyboard shortcut hint
function SaveButton() {
    return (
        <Tooltip label="Save (Ctrl+S)" position="bottom">
            <button>Save</button>
        </Tooltip>
    );
}

// Custom component as trigger — must use forwardRef
import {forwardRef} from 'react';

const TriggerCard = forwardRef<HTMLDivElement, React.ComponentPropsWithoutRef<'div'>>((props, ref) => (
    <div ref={ref} {...props} tabIndex={0}>
        Hover me
    </div>
));
TriggerCard.displayName = 'TriggerCard';

function TooltipOnCustomElement() {
    return (
        <Tooltip label="More information about this card">
            <TriggerCard />
        </Tooltip>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
