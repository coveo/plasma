---
name: Leave with unsaved changes
kind: interaction
description: How to confirm when a user leaves a form, page or modal with changes they haven't saved, including when the prompt appears, its wording, and what each action does.
---

# Leave with unsaved changes

## Summary

When users leave a form, page or modal after entering or changing something, a prompt asks them to confirm before their changes are lost. The same prompt is used when creating and when editing.

## The prompt

| Part    | Content                                                       |
| ------- | ------------------------------------------------------------- |
| Variant | `Prompt.Critical`, because discarding changes can't be undone |
| Title   | Discard changes?                                              |
| Body    | Your changes won't be applied.                                |
| Cancel  | Keep editing                                                  |
| Confirm | Close & discard                                               |

## When to use

- The user leaves a form, page or modal where they entered or changed something without saving: with Cancel, the back button, a breadcrumb, a link in the navigation, or the browser's back button.
- The user closes a modal where they entered or changed something: with its Cancel button, the close button, Esc or a click outside.

## When not to use

- Nothing was entered or changed: let the user leave right away.
- The user saves: the changes are kept, so there's nothing to confirm.
- The user deletes something: use a delete confirmation that names what will be deleted.

## Rules

- **Ask only when there's something to lose.** Show the prompt only when the user entered or changed something since the last save.
- **In a modal, every way of closing it counts as leaving.** Cancel, the close button, Esc and a click outside all show the prompt, on top of the modal. Keep editing returns to the modal with its changes. Close & discard closes both.
- **Use the same wording when creating and when editing.** "Discard changes?" fits both.
- **Keeping editing is the safe way out.** Closing the prompt with the close button, Esc or a click outside keeps the user where they were, with their changes.
- **Close & discard leaves and drops the changes.** The user then goes where they were heading.
- **Always use `Prompt.Critical`.** Discarding changes can't be undone.

## Common anti-patterns

- "Quit editing?" on a form that creates something.
- "Quit without saving" or other wording with "Quit", which suggests leaving the application.
- A prompt when the user didn't change anything.
- Different titles or buttons for the same prompt from one page to another, such as "Leave without saving?" or "Exit without applying changes".
- A close button or Esc that discards the changes.
- A modal that closes on Esc or a click outside and loses what the user entered.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-leave-with-unsaved-changes--docs)
