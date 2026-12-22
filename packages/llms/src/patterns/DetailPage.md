---
name: Detail page
kind: page-template
description: Page template for one item the user opened, such as a resource, an end-user interface or the detail behind a number, to read it; with tabs when its content falls into groups, and when to use an Edit page, a Form page or a List page instead.
---

# Detail page

## Summary

The user opens one item, such as a resource, an end-user interface or the detail behind a number, and reads what is known about it. When its content falls into groups, the page has tabs. To change the item, the user opens its [Edit page]({{BASE_URL}}/llms/patterns/EditPage.md).

## When to use

- One item the user opened from a list, a dashboard or another page. The page shows the item and does not change it.
- When the user can change the item, an Edit button in the header opens its [Edit page]({{BASE_URL}}/llms/patterns/EditPage.md). Other actions on the item go in an actions menu beside it.
- Tabs are optional: add them when the content falls into groups, which is the usual case for a resource or an end-user interface. A small item, such as the detail behind one number or one issue, needs no tabs.

## When not to use

- The user changes the item: use the [Edit page]({{BASE_URL}}/llms/patterns/EditPage.md).
- The user creates an item: use the [Form page]({{BASE_URL}}/llms/patterns/FormPage.md).
- The page shows several lists or views under tabs instead of one item: use a [List page]({{BASE_URL}}/llms/patterns/ListPage.md) with tabs.

## Interaction patterns

| Interaction pattern                                               | On this page                                                                             |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| [Tabs and sub-tabs]({{BASE_URL}}/llms/patterns/TabsAndSubTabs.md) | The content of the item falls into groups. A tab can hold sub-tabs.                      |
| [Routed modal]({{BASE_URL}}/llms/patterns/RoutedModal.md)         | A short action opens over the page, such as reading the history of the item or its JSON. |

## Common anti-patterns

- Fields the user can change on the Detail page instead of on its Edit page.
- Edit only in the actions menu, instead of a visible button.
- Tabs on a small item whose content doesn't fall into groups.
- Several lists or views under tabs presented as a Detail page instead of a List page with tabs.

## Related

- Components: `Header`, `Tabs`, `Menu`.
- Page templates: List page, Edit page, Form page. Patterns: Tabs and sub-tabs, Routed modal.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-detail-page--docs)
