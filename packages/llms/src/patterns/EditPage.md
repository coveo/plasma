---
name: Edit page
description: Page template for changing an item that has a Detail page, with the same tabs shown as fields, the side navigation hidden and one footer that saves every tab; and when to use a Detail page, a Form page or a Live editor page instead.
---

# Edit page

## Summary

The Edit page is the edit counterpart of the [Detail page]({{BASE_URL}}/llms/patterns/DetailPage.md): the same tabs, shown as fields, with the side navigation hidden and one footer that saves every tab.

## When to use

- The user changes an item that has a [Detail page]({{BASE_URL}}/llms/patterns/DetailPage.md).
- The user chooses Edit in the actions menu, changes fields in one or several tabs, and saves once.
- Tabs are optional and follow the Detail page.

## When not to use

- The user only reads the item: use the [Detail page]({{BASE_URL}}/llms/patterns/DetailPage.md).
- The user creates an item, or changes an item that has no Detail page: use the [Form page]({{BASE_URL}}/llms/patterns/FormPage.md).
- The user needs to see the result change while editing: use the Live editor page.

## Interaction patterns

| Interaction pattern                                                        | On this page                                                                 |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| [Tabs and sub-tabs]({{BASE_URL}}/llms/patterns/TabsAndSubTabs.md)          | The item's settings fall into groups. A tab can hold sub-tabs.               |
| [Modal with its own URL]({{BASE_URL}}/llms/patterns/ModalWithItsOwnUrl.md) | A short action opens over the page, such as reading the history of the item. |

## Common anti-patterns

- An Edit page for an item that has no Detail page, instead of a Form page.
- Tabs on the Edit page that don't match the Detail page's tabs.
- A save button per tab instead of one footer that saves every tab.
- The side navigation shown while editing.

## Related

- Components: `Header`, `Tabs`, `StickyFooter`, `Button`.
- Page templates: Detail page, Form page, Live editor page. Patterns: Tabs and sub-tabs, Modal with its own URL.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-edit-page--docs)
