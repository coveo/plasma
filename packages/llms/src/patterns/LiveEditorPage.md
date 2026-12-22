---
name: Live editor page
kind: page-template
description: Page template where the user edits a rule or a configuration on one side and watches what end users would get change on the other, then saves or publishes it; and when to use a Form page or an Edit page instead.
---

# Live editor page

## Summary

The user edits a rule or a configuration on one side and watches what end users would get change on the other, then saves or publishes it.

## When to use

- The user needs to see the result change while they edit: a rule and the products it affects, or an interface and how it renders.

## When not to use

- There is nothing to show beside the form: use the Form page, or the Edit page when the item has a Detail page with tabs.

## Common anti-patterns

- A Live editor page for a form with no result to preview, instead of a Form page or an Edit page.
- A preview the user has to refresh by hand instead of one that follows the form.

## Related

- Components: `Header`, `StickyFooter`, `Button`.
- Page templates: Form page, Edit page.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-live-editor-page--docs)
