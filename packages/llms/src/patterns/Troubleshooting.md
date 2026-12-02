---
name: Troubleshooting
description: Experience pattern for a diagnostic tool (an inspector, a content or log browser) where the user finds one item by its ID or by narrowing a large set, then reads everything known about it; its two phases and the page template each phase uses.
---

# Troubleshooting

## Summary

The user wants to know why something happened: why an item is or is not in the index, why a query returned these results, why an answer was generated, who changed a setting. They browse a large log or look up one thing by its ID and inspect it.

## When to use

Use this when the request is a diagnostic tool: "let admins inspect X", "show what happened for this query / conversation / item", "let support search the logs". The input is an ID or a set of filters; the output is read-only detail.

## When not to use

- The user configures the thing being inspected, such as a security identity provider: use [Manage resources]({{BASE_URL}}/llms/patterns/ManageResources.md).
- The user watches aggregated numbers over time: use Monitor health and usage (later milestone).
- The log is the change history of one resource: that is the activity modal inside [Manage resources]({{BASE_URL}}/llms/patterns/ManageResources.md).

## How it unfolds

| Phase          | What the user does                                                                                                                                                                               | Page templates                      |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| **1. Find**    | From the navigation, or from a link on another page such as "Open in Content Browser", the user says what they want to look at, either by giving an ID or by narrowing a large set with filters. | Lookup page, Browse page, List page |
| **2. Inspect** | Once they pick a result or submit the lookup, the user reads everything known about that item.                                                                                                   | Browse page, Detail page            |

## Choosing a page template

Where a phase lists several page templates, this is when to use each one. It describes how the product uses them today, so it is guidance, not a rule your team has confirmed.

| Phase       | Page template        | Use it when                                                                                                                                                                                           |
| ----------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Find**    | Lookup page          | The user starts from one ID.                                                                                                                                                                          |
|             | Browse page          | The user starts from a large set and narrows it with filters.                                                                                                                                         |
|             | List page            | The set is small enough for a plain table (the identities held by one security provider).                                                                                                             |
| **Inspect** | Browse page          | A quick read of one item, in a modal with its own URL over the results.                                                                                                                               |
|             | Detail page          | The item has several related views (relationships of a security identity).                                                                                                                            |
|             | No page template yet | The item is the result of a lookup: the steps of a query or the turns of a conversation. The two lookup tools lay it out differently. Keep the ID in the URL and offer a way back to the Lookup page. |

## Related

- Components: `Header`, `Table`, `Modal`.
- Experiences: Manage resources. Page templates: Lookup page, Browse page, List page, Detail page. Patterns: Modal with its own URL.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-troubleshooting--docs)
