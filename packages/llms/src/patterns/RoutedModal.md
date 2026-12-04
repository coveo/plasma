---
name: Routed modal
description: How to open a routed modal, a modal over a page with its own URL, so it can be linked to and the page stays visible behind it, and when to use a full page instead.
---

# Routed modal

## Summary

A routed modal opens over a page and has its own URL, so it can be linked to and the page stays visible behind it.

## When to use

- Something short the user does without leaving the page they are on: reading the history of a resource, viewing details that cannot be edited, or running a short operation.

## When not to use

- The user creates a resource: the newer way is a full page, so use the Form page.
- The user creates an end-user interface: use the Form page.
- The user imports, exports or reads the activity of an end-user interface: this belongs on its Detail page.
- The form is long or has several steps: use the Form page.

## Common anti-patterns

- Creating a resource in a modal instead of on a Form page.
- A long form, or a form with steps, in a modal.
- A modal opened only from component state, so a reload or a shared link loses it.
- The import, export or activity of an end-user interface in a modal instead of on its Detail page.

## Related

- Components: `Modal`.
- Page templates: Form page, for creating a resource or a long form; Detail page, for the import, export and activity of an end-user interface.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-routed-modal--docs)
