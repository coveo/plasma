---
name: Manage end-user interfaces
kind: experience
description: Experience pattern for an end-user interface (a query pipeline, a listing page, a search page, a recommendation slot) that the user builds, looks after and tunes with rules; its three phases, the page template each phase uses, and the seven parts of Manage.
---

# Manage end-user interfaces

## Summary

The user builds an end-user interface, looks after it, and tunes it over time by adding and adjusting rules. An end-user interface is where rules are attached to shape what end users get. It is either something end users see (a product listing page, a search page, a recommendation slot, a support panel) or the configuration behind it: a query pipeline is not seen by end users, it holds the rules for how results are retrieved.

## When to use

This experience is about controlling what end users get through rules that belong to a parent. Typical requests: "let merchandisers pin products on a listing page", "add a new rule type to query pipelines", "configure facets for search", "show how a listing page performs". The parent has a page of its own that acts as a hub, and the rules are listed inside it by type.

## When not to use

- The thing has settings but no rules under it (an API key, a field): use [Manage resources]({{BASE_URL}}/llms/patterns/ManageResources.md).
- The numbers are about the whole organization or a whole product, not one end-user interface: that is monitoring, outside this experience. How one end-user interface performs is part of this experience, under Manage.

## How it unfolds

| Phase         | What the user does                                                                                                                                                                                                                                          | Page templates                                      |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| **1. Browse** | From the navigation, the user sees which end-user interfaces exist and finds the one to work on, or finds that it does not exist yet.                                                                                                                       | List page                                           |
| **2. Create** | From the list, the user creates the end-user interface, such as a product listing page, a recommendation slot or a search page. It starts with no rules.                                                                                                    | Form page, Live editor page                         |
| **3. Manage** | From the end-user interface's own page, the user checks how it performs, reviews its rules by type, adds or changes rules to improve what end users get, and looks after the end-user interface itself: its settings and its history, until they delete it. | Detail page, Form page, Live editor page, Edit page |

The Browse phase uses the List page, not the Browse page: the Browse page is for records the platform produces, such as logs and indexed items.

Manage has seven parts, described under "Parts of Manage" below.

## Choosing a page template

Where a phase lists several page templates, this is when to use each one.

| Phase      | Page template        | Use it when                                                                                                                                                                                                  |
| ---------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Browse** | List page            | By default. The page lists the end-user interfaces and nothing else.                                                                                                                                         |
|            | List page, with tabs | When the user also browses the rules across end-user interfaces. The first tab lists the end-user interfaces and the others list the rules across all of them, one tab per rule type. See Tabs and sub-tabs. |
| **Create** | Form page            | By default. Use steps when the end-user interface needs several decisions in order.                                                                                                                          |
|            | Live editor page     | The end-user interface is itself a visual interface, or its result can be shown while it is set up.                                                                                                          |
| **Manage** | Detail page          | By default. It is the end-user interface's own page, with its performance and its rules by type as tabs. On a query pipeline, a listing page and a recommendation slot, its settings are a tab too.          |
|            | Live editor page     | Adding or changing a rule, or the configuration of an end-user interface, when the effect can be shown while editing.                                                                                        |
|            | Form page            | Adding or changing a rule that is a form of its own. Use steps when creating the rule has distinct parts.                                                                                                    |
|            | Edit page            | Changing a rule whose settings fall into groups, with one tab per group (ranking weight rules of a query pipeline).                                                                                          |

## Parts of Manage

Managing an end-user interface and tuning it are done from the same place: the end-user interface's own page, or pages one step away from it. That is why they are one phase. The phase has seven parts, and not every end-user interface has all of them.

| Part                     | What it is for                                                                                                                                                                                                             |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Check performance**    | Seeing how one end-user interface performs over a period, to decide what to adjust.                                                                                                                                        |
| **Review rules**         | Seeing which rules apply to the end-user interface, by type, with their status.                                                                                                                                            |
| **Add or change a rule** | Creating a rule of one type under the end-user interface, or changing an existing one, then saving or publishing it.                                                                                                       |
| **Test a change**        | Trying a change on real traffic and comparing the result before keeping it. Unlike a preview, real end users see it.                                                                                                       |
| **Change settings**      | Changing what the end-user interface itself is: its name, its targets, its configuration.                                                                                                                                  |
| **Keep track**           | Seeing who changed the end-user interface and when, and moving its rules in or out. Importing and exporting rules is a tab on its own page; its history opens in a routed modal.                                           |
| **Remove**               | Deleting the end-user interface and the rules under it. Delete is in the actions menu of its own page or in the row's actions in the list, and the user confirms it with `Prompt.Critical`, which names what goes with it. |

## Related

- Components: `Header`, `Table`, `Tabs`, `Prompt`, `StickyFooter`.
- Experiences: Manage resources. Page templates: List page, Form page, Live editor page, Detail page, Edit page. Patterns: Tabs and sub-tabs, Routed modal.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-manage-end-user-interfaces--docs)
