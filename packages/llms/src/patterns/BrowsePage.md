---
name: Browse page
kind: page-template
description: Page template for searching records the platform produces (indexed items, log lines, activity, visits) with filters until the user finds the one they need; nothing is created or changed, and when to use a Lookup page or a List page instead.
---

# Browse page

## Summary

The user searches records the platform produces, such as indexed items, log lines, entries in the activity log or visits, with filters until they find the one they need. Nothing is created or changed here.

## When to use

- The entries are records the platform produces and the user only reads them, narrowing the set with filters to find one entry.

## When not to use

- The user already has an identifier: use the Lookup page.
- The entries are items the user's team creates and looks after, each with its own page where it can be changed: use the List page.

## Interaction patterns

| Interaction pattern | On this page                                                        |
| ------------------- | ------------------------------------------------------------------- |
| Routed modal        | The user opens a quick read of one result over the list of results. |

## Common anti-patterns

- Items the team creates and changes shown on a Browse page instead of a List page.
- Create, edit or delete actions on a Browse page: nothing is created or changed here.
- Filters and search on a Browse page for a user who already has an identifier, instead of a Lookup page.

## Related

- Components: `Facet`, `Table`, `Pagination`.
- Page templates: Lookup page, List page. Patterns: Routed modal.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-browse-page--docs)
