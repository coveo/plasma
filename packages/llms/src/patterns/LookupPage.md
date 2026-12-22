---
name: Lookup page
kind: page-template
description: Page template for the landing where the user gives one identifier, such as a search ID or a conversation ID, to see what happened; the rules the result must follow, and when to use a Browse page instead.
---

# Lookup page

## Summary

The user gives one identifier, such as a search ID or a conversation ID, to open a detailed account of what happened. This page template covers the landing only: what the user sees after the lookup differs from one tool to the other.

## When to use

- The user has a unique identifier, such as a search ID or a conversation ID, and wants to understand what happened.

## When not to use

- The user starts from filters, not from an identifier: use the Browse page.

## After the lookup

The result is not part of this page template. It can open on a separate page or stay on the same page beside the landing. Either way:

- The result has the identifier in its URL, so it can be reloaded and shared.
- The result offers a way back to the landing, such as a breadcrumb or a button.

## Common anti-patterns

- Filters on a Lookup page for a user who has no identifier, instead of a Browse page.
- A result whose URL does not hold the identifier, so it cannot be reloaded or shared.

## Related

- Components: `EmptyState`, `TextInput`, `Button`.
- Page templates: Browse page.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-lookup-page--docs)
