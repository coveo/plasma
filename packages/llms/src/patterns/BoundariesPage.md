---
name: Boundaries page
kind: page-template
description: Page template for when the user cannot continue to the page they wanted (an error, missing access, or a step before entering the product), with a short message and one way forward; and why empty lists and empty search results are not boundaries pages.
---

# Boundaries page

## Summary

The user cannot continue to the page they wanted: something failed, they lack access, or a step is needed before entering the product. They read a short message and take the one way forward it offers.

## When to use

- The user cannot continue: an error, missing access, or a step before entering the product.

## When not to use

- The list is empty or a search has no result: those are states inside a page, not a page of their own.

## Common anti-patterns

- A boundaries page for an empty list or an empty search result, instead of a state inside that page.
- Several ways forward on a boundaries page instead of at most one.
- A boundaries page shown inside the product shell, with the side navigation still visible.

## Related

- Components: `Button`.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-boundaries-page--docs)
