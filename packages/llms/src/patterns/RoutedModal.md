---
name: Routed modal
kind: interaction
description: When to open a routed modal, a modal over a page with its own URL, so it can be linked to and the page stays visible behind it, how its URL works, and when to use a full page instead.
---

# Routed modal

## Summary

A routed modal opens over a page and has its own URL, so it can be linked to and the page stays visible behind it.

## How its URL works

The modal's URL is the page's URL with a segment for the modal, such as `/sources/:sourceId/history`. Opening that URL loads the page with the modal open over it, so a reload or a shared link shows the same thing. Closing the modal goes back to the page's URL.

## When to use

- Something short the user does without leaving the page they are on: reading the history of a resource, viewing details that cannot be edited, or running a short operation.

## When not to use

- The user creates an item: use the [Form page]({{BASE_URL}}/llms/patterns/FormPage.md).
- The form is long or has several steps: use the [Form page]({{BASE_URL}}/llms/patterns/FormPage.md).
- The user checks how an end-user interface performs, or imports or exports its rules: these are tabs on its [Detail page]({{BASE_URL}}/llms/patterns/DetailPage.md), because the user comes back to them. Reading the history or the JSON of any item still opens in a routed modal.

## Common anti-patterns

- Creating a resource in a modal instead of on a Form page.
- A long form, or a form with steps, in a modal.
- A modal opened only from component state, so a reload or a shared link loses it.
- The performance of an end-user interface, or the import and export of its rules, in a modal instead of on its Detail page.

## Related

- Components: `Modal`.
- Page templates: Form page, for creating an item or a long form; Detail page, for the performance of an end-user interface and the import and export of its rules.
- Experiences: Manage resources, Manage end-user interfaces.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-routed-modal--docs)
