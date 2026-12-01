---
name: Form page
description: Page template for creating an item, or editing one that has no Detail page, with a form on a full page; in one piece or split into steps, and when to use a Live editor page, an Edit page or a modal with its own URL instead.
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
- It is a short operation on something the user is already looking at, such as reading its history: use a [modal with its own URL]({{BASE_URL}}/llms/patterns/ModalWithItsOwnUrl.md) over that page.

## Common anti-patterns

- Creating an item in a modal instead of on a Form page.
- A Form page to edit an item that has a Detail page, instead of its Edit page.
- Steps for a form that fits in one piece, or one long form for decisions the user makes in order.
- Hiding the form from a user who cannot edit, instead of showing it read-only.

## Related

- Components: `Header`, `Stepper`, `StickyFooter`, `Button`.
- Page templates: Detail page, Edit page, Live editor page. Patterns: Modal with its own URL.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-form-page--docs)
