---
name: Troubleshooting
kind: experience
description: Experience pattern for a diagnostic tool (an inspector, a content or log browser) where the user finds one item by its ID or by narrowing a large set, then reads everything known about it; its two phases and the page template each phase uses.
---

# Troubleshooting

## Summary

The user wants to know why something happened: why an item is or is not in the index, why a query returned these results, why an answer was generated, what happened across the organization in the audit logs. They browse a large log or look up one thing by its ID and inspect it.

## When to use

Use this when the request is a diagnostic tool: "let admins inspect X", "show what happened for this query / conversation / item", "let support search the logs". The input is an ID or a set of filters; the output is read-only detail.

## When not to use

- The user configures the thing being inspected, such as a security identity provider: use [Manage resources]({{BASE_URL}}/llms/patterns/ManageResources.md).
- The user watches aggregated numbers over time: that is monitoring, outside this experience.
- The log is the change history of one resource: that is the history of changes, in the Keep track part of [Manage resources]({{BASE_URL}}/llms/patterns/ManageResources.md).

## How it unfolds

| Phase          | What the user does                                                                                                                                                                     | Page templates                                 |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| **1. Find**    | From the navigation, or from a link on another page that points to the item, the user says what they want to look at, either by giving an ID or by narrowing a large set with filters. | Lookup page, Browse page, List page            |
| **2. Inspect** | Once they pick a result or submit the lookup, the user reads everything known about that item.                                                                                         | Browse page, Detail page, no page template yet |

## Choosing a page template

Where a phase lists several page templates, this is when to use each one.

| Phase       | Page template        | Use it when                                                                                                                                              |
| ----------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Find**    | Lookup page          | The user starts from one ID.                                                                                                                             |
|             | Browse page          | The user starts from a large set and narrows it with filters.                                                                                            |
|             | List page            | The set is small enough for a plain table (the identities held by one security provider).                                                                |
| **Inspect** | Browse page          | A quick read of one item, in a routed modal over the results.                                                                                            |
|             | Detail page          | The item has several related views (relationships of a security identity).                                                                               |
|             | No page template yet | The item is the result of a lookup: the steps of a query or the turns of a conversation. Keep the ID in the URL and offer a way back to the Lookup page. |

## Related

- Components: `Header`, `Table`, `Modal`.
- Experiences: Manage resources. Page templates: Lookup page, Browse page, List page, Detail page. Patterns: Routed modal.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-troubleshooting--docs)
