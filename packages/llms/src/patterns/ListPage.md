---
name: List page
description: Page template for the items of one kind (resources, end-user interfaces, rules), where the user finds one and opens it, or adds a new one; when to use it instead of a Browse page, and which interaction patterns it uses.
---

# List page

## Summary

The user sees every item of one kind, finds the one they need and opens it, or adds a new one. The items can be resources, end-user interfaces, rules or any other set the user looks after.

## When to use

- The user needs to see the items of one kind, find one and open it, or add a new one: resources (API keys, sources), end-user interfaces (query pipelines, listing pages), rules, and so on.
- It is often the home of those items in the navigation.
- When an area holds several lists, such as the lists and rules of Search in the Merchandising Hub, each list goes under a tab of the same page.

## When not to use

- The entries are records the platform produces, not items the user's team creates and looks after (indexed items, log lines, entries in the activity log, visits): use the Browse page instead.

A quick check: if each entry has its own page where it can be changed, it belongs on a List page.

## Interaction patterns

| Interaction pattern                                                        | On this page                                                                                     |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| [Tabs and sub-tabs]({{BASE_URL}}/llms/patterns/TabsAndSubTabs.md)          | The area holds several lists. Each list goes under a tab.                                        |
| [Modal with its own URL]({{BASE_URL}}/llms/patterns/ModalWithItsOwnUrl.md) | A short action opens over the list, such as reading its history or a short operation on one row. |

## Common anti-patterns

- Records the platform produces, such as logs, activity or visits, shown on a List page instead of a Browse page.
- Several lists of one area stacked on one page instead of one tab per list.

## Related

- Components: `Header`, `Table`, `Tabs`, `Modal`.
- Patterns: Tabs and sub-tabs, Modal with its own URL. Page templates: Browse page.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-list-page--docs)
