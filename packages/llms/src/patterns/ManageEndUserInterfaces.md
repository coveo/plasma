---
name: Manage end-user interfaces
description: Experience pattern for an end-user interface (a query pipeline, a listing page, a search page, a recommendation slot) that the user builds, looks after and tunes with rules; its three phases, the page template each phase uses, and the six parts of Manage.
---

# Manage end-user interfaces

## Summary

The user builds an end-user interface, looks after it, and tunes it over time by adding and adjusting rules. An end-user interface is where rules are attached to shape what end users get. It is either something end users see (a product listing page, a search page, a recommendation slot, a support panel) or the configuration behind it: a query pipeline is not seen by end users, it holds the rules for how results are retrieved.

## When to use

This experience is about controlling what end users get through rules that belong to a parent. Typical requests: "let merchandisers pin products on a listing page", "add a new rule type to query pipelines", "configure facets for search", "show how a listing page performs". The parent has a page of its own that acts as a hub, and the rules are listed inside it by type.

It covers query pipelines in the Administration Console; Product Listings, Search, Recommendations, Facets and Badges in the Merchandising Hub; Case Assist and Insight Panel configurations; and the search page and in-product experience builders.

## When not to use

- The thing has settings but no rules under it (an API key, a field): use [Manage resources]({{BASE_URL}}/llms/patterns/ManageResources.md).
- The numbers are about the whole organization or a whole product, not one end-user interface: use Monitor health and usage (later milestone). How one end-user interface performs is part of this experience, under Manage.

## How it unfolds

| Phase         | What the user does                                                                                                                                                                                                                    | Page templates                                      |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| **1. Browse** | From the navigation, the user sees which end-user interfaces exist and finds the one to work on, or finds that it does not exist yet.                                                                                                 | List page                                           |
| **2. Create** | From the list, the user creates the end-user interface, such as a product listing page, a recommendation slot or a search page. It starts with no rules.                                                                              | Form page, Live editor page                         |
| **3. Manage** | From the end-user interface's own page, the user checks how it performs, reviews its rules by type, adds or changes rules to improve what end users get, and looks after the end-user interface itself: its settings and its history. | Detail page, Form page, Live editor page, Edit page |

Manage has six parts, described under "Parts of Manage" below.

## Choosing a page template

Where a phase lists several page templates, this is when to use each one. It describes how the product uses them today, so it is guidance, not a rule your team has confirmed.

| Phase      | Page template        | Use it when                                                                                                                                                                                                                                                                                         |
| ---------- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Browse** | List page            | In the Administration Console. The page lists the end-user interfaces and nothing else.                                                                                                                                                                                                             |
|            | List page, with tabs | In the Merchandising Hub. The first tab lists the end-user interfaces and the others list the rules across all end-user interfaces, one tab per rule type. See Tabs and sub-tabs.                                                                                                                   |
| **Create** | Form page            | By default. Use steps when the end-user interface needs several decisions in order.                                                                                                                                                                                                                 |
|            | Live editor page     | The end-user interface is itself a visual interface, or its result can be shown while it is set up. Only in the Merchandising Hub for now. The search page, in-product experience and Insight Panel builders do the same job in a separate application.                                             |
| **Manage** | Detail page          | By default. It is the end-user interface's own page, with its performance and its rules by type as tabs. On a query pipeline, a listing page and a recommendation slot, its settings are a tab too.                                                                                                 |
|            | Live editor page     | Adding or changing a rule, or the configuration of an end-user interface, when the effect can be shown while editing. Only in the Merchandising Hub for now: all 12 current pages are there. In the Administration Console the Case Assist and Insight Panel edit pages are older, legacy versions. |
|            | Form page            | Adding or changing a rule that is a form of its own. Use steps when creating the rule has distinct parts.                                                                                                                                                                                           |
|            | Edit page            | Changing a rule whose settings fall into groups, with one tab per group (ranking weight rules of a query pipeline).                                                                                                                                                                                 |

## Parts of Manage

Managing an end-user interface and tuning it are done from the same place: the end-user interface's own page, or pages one step away from it. That is why they are one phase. The phase has six parts, and not every end-user interface has all six.

| Part                     | What it is for                                                                                                       |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| **Check performance**    | Seeing how one end-user interface performs over a period, to decide what to adjust.                                  |
| **Review rules**         | Seeing which rules apply to the end-user interface, by type, with their status.                                      |
| **Add or change a rule** | Creating a rule of one type under the end-user interface, or changing an existing one, then saving or publishing it. |
| **Test a change**        | Trying a change on real traffic and comparing the result before keeping it. Unlike a preview, real end users see it. |
| **Change settings**      | Changing what the end-user interface itself is: its name, its targets, its configuration.                            |
| **Keep track**           | Seeing who changed the end-user interface and when, and moving its rules in or out.                                  |

## Common anti-patterns

- An end-user interface with rules managed as a plain resource, with its rules on pages of their own instead of tabs of its own page.
- A Preview tab added to the end-user interface's page.
- Numbers about the whole organization or a whole product shown on one end-user interface's page.

## Related

- Components: `Header`, `Table`, `Tabs`, `StickyFooter`.
- Experiences: Manage resources. Page templates: List page, Form page, Live editor page, Detail page, Edit page. Patterns: Tabs and sub-tabs.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-manage-end-user-interfaces--docs)
