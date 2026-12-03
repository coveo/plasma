---
name: Hide or disable an action
description: How to decide whether an action is hidden, disabled with a reason, or shown, based on the user's privileges and the state of what it acts on.
---

# Hide or disable an action

## Summary

When a user can't run an action, hide it or show it disabled depending on why. The same rule applies everywhere an action appears: page headers, empty states, table rows, menus and footers.

## The three states

| State        | When                                                                               | What the user sees                                                       |
| ------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **Hidden**   | The user doesn't have the privilege, or the action never applies in this state     | Nothing. The other actions close the gap.                                |
| **Disabled** | The action applies, but something blocks it for now, such as a limit being reached | The action, disabled, with a tooltip that says why and how to unblock it |
| **Shown**    | Nothing blocks it                                                                  | The action, ready to use                                                 |

## When to use

- Deciding whether to render an action: a button, a menu item, a row action or an icon action.

## When not to use

- A whole page or section the user can't see: hide it from the navigation instead of disabling it.
- A form that isn't ready to submit: that's form validation, not a blocked action.

## Rules

- **Hide what the user isn't allowed to do.** Never show an action disabled because of a missing privilege: it suggests access is one click away.
- **Hide what never applies in this state**, such as **Set as default** on the default item, or **Rescan** while a rebuild runs.
- **Disable what is blocked for now, and say why.** The tooltip says what blocks the action and how to unblock it. Never disable an action without a reason.
- **A missing privilege wins.** When the user lacks the privilege and a limit also applies, hide the action.
- **Apply the same rule on every surface.** Page headers, empty states, table rows, menus and footers all follow it.
- **Keep the empty state.** When the user can't create, the empty state still explains the page, without its create button.
- **Decide item by item.** When privileges differ between items, hide row actions per row, and show a header action if the user can use it on at least one item.

## Common anti-patterns

- A disabled button with the tooltip "You do not have sufficient privileges", instead of hiding it.
- A disabled create button in an empty state for a user who can't create.
- A disabled action with no tooltip.
- An action blocked by a limit that disappears, so the user doesn't know why it's gone.
- **Rescan**, **Refresh** and **Rebuild** shown disabled while a rebuild runs, instead of hidden.
- A gap or an empty action area where a hidden action used to be.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-hide-or-disable-an-action--docs)
