---
name: Form page
kind: page-template
description: Page template for creating an item, or editing one that has no Detail page, with a form on a full page; in one piece or split into steps, and when to use a Live editor page, an Edit page or a routed modal instead.
---

# Form page

## Summary

The user fills in a form to create or change something, on a full page with nothing else competing for attention. The form is in one piece, or split into steps when the user makes several decisions in order.

## When to use

- Creating any item on a full page.
- Editing an item only when it has no [Detail page]({{BASE_URL}}/llms/patterns/DetailPage.md): the same form opens filled in, and it is read-only for a user who cannot edit. When the item has a Detail page, it is edited on the [Edit page]({{BASE_URL}}/llms/patterns/EditPage.md).
- One form when everything fits in it. Steps when the user makes several decisions in order, or when an operation checks something before it commits.

## When not to use

- The user needs to see the effect while editing: use the Live editor page.
- The user changes an item that has a [Detail page]({{BASE_URL}}/llms/patterns/DetailPage.md), with its settings in tabs: use the [Edit page]({{BASE_URL}}/llms/patterns/EditPage.md).
- It is a short operation on something the user is already looking at, such as reading its history: use a [routed modal]({{BASE_URL}}/llms/patterns/RoutedModal.md) over that page.

## Steps

When the form is split into steps, every step lives in one form, under one `Stepper`, with one footer.

### Footer

- Cancel (tertiary) on the left. Back (secondary) and Next (primary) on the right.
- Step 1 has no Back button. It appears from step 2.
- On the last step, Next becomes the final action, labeled with its verb and object, such as "Create API key". Never "Next" or "Finish".

### Moving through the steps

| The user                                                                | What happens                                                                                                                                                   |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Clicks Next, or presses Enter in a single-line field                    | Only the current step is validated. If it's valid, the next step opens. If not, errors show in this step and focus moves to the first invalid field.           |
| Presses Enter on the last step                                          | Same as the final action.                                                                                                                                      |
| Presses Enter in a textarea, or while a Select or Combobox list is open | The field handles it. The form doesn't move or submit.                                                                                                         |
| Clicks Back, or a completed step in the `Stepper`                       | That step opens with every value kept. Nothing is validated.                                                                                                   |
| Clicks an upcoming step in the `Stepper`                                | Nothing. Upcoming steps can't be selected.                                                                                                                     |
| Clicks Cancel                                                           | If they entered anything, they confirm leaving with unsaved changes. Then they go back to where they came from, or to the list when there is no previous page. |
| Completes the final action                                              | They leave the form for the item or the list, and a notification confirms the outcome.                                                                         |

### Rules

- Validate only the current step when the user moves forward. Never show errors on steps the user hasn't reached.
- Enter in a single-line field acts like Next on every step but the last, and submits on the last.
- Completed steps can be clicked to go back. Upcoming steps never can: the `Stepper` makes them clickable by default, so handle `onStepClick` and ignore steps after the current one.
- When the final action fails because of a field on an earlier step, open the first step in error and show the error there. The `Stepper` has no error state, so the step's content shows it.
- When the user first picks a type that changes the steps that follow, that choice is step 1 of the form, never a screen before it.
- Keep to five steps or fewer.
- A review step at the end is optional.

## Common anti-patterns

- Creating an item in a modal instead of on a Form page.
- A Form page to edit an item that has a Detail page, instead of its Edit page.
- Steps for a form that fits in one piece, or one long form for decisions the user makes in order.
- Hiding the form from a user who cannot edit, instead of showing it read-only.
- Submitting the whole form when the user presses Enter on an early step, which shows errors on steps they haven't reached yet.
- Ignoring Enter on every step but the last, so keyboard users have to tab to Next.
- A Back button on step 1, or a type picker before the form that step 1 goes back to.

## Related

- Components: `Header`, `Stepper`, `StickyFooter`, `Button`.
- Page templates: Detail page, Edit page, Live editor page. Patterns: Routed modal.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-form-page--docs)
