---
name: Hide or disable an action
kind: interaction
description: How to decide whether an action is hidden, disabled with a reason, or shown, based on the user's privileges and the state of what it acts on.
---

# Hide or disable an action

## Summary

When a user can't run an action, hide it or show it disabled depending on why. The same rule applies everywhere an action appears: page headers, empty states, table rows, menus and footers.

## The three states

| State        | When                                                                              | What the user sees                                                           |
| ------------ | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **Hidden**   | The user doesn't have the privilege, or nothing the user does can make it apply   | Nothing. The other actions close the gap.                                    |
| **Disabled** | The action applies, but something blocks it for now, such as a limit or a process | The action, disabled, with its reason in a tooltip or already visible nearby |
| **Shown**    | Nothing blocks it                                                                 | The action, ready to use                                                     |

## When to use

- Deciding whether to render an action: a button, a menu item, a row action or an icon action.

## When not to use

- A whole page or section the user can't see: hide it from the navigation instead of disabling it.
- A form that isn't ready to submit: that's form validation, not a blocked action.

## Rules

- **Hide what the user isn't allowed to do.** Never show an action disabled because of a missing privilege: it suggests access is one click away.
- **Hide what never applies in this state**, such as **Set as default** on the default item.
- **Disable what is blocked for now, and say why.** A tooltip says what blocks the action and how to unblock it. Skip the tooltip only when the reason is already visible nearby, such as a banner that says a rebuild is running. Never disable an action without a reason.
- **When unsure, ask whether the block can end.** Hide the action when nothing the user does can change the state. Disable it when the user can unblock it, or when it comes back on its own, such as **Rescan** while a rebuild runs.
- **Give every disabled action its reason.** When several actions are blocked for the same reason, each one repeats it in its own tooltip.
- **A missing privilege wins.** When the user lacks the privilege and a limit also applies, hide the action.
- **Apply the same rule on every surface.** Page headers, empty states, table rows, menus and footers all follow it.
- **Remove what's left empty.** When every action in a menu or an actions column is hidden, don't render the menu trigger or the column.
- **Keep the empty state.** When the user doesn't have the privilege to create, the empty state still explains the page, without its create button. When a limit blocks creation, keep the button disabled with its reason.

## Common anti-patterns

- A disabled button with the tooltip "You do not have sufficient privileges", instead of hiding it.
- A disabled create button in an empty state for a user without the privilege to create.
- A disabled action with no tooltip and no reason visible nearby.
- An action blocked by a limit that disappears, so the user doesn't know why it's gone.
- A gap, an empty action area or a menu trigger with nothing in it where hidden actions used to be.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-hide-or-disable-an-action--docs)
