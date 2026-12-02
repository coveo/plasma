---
name: Manage resources
description: Experience pattern for a feature about a resource (a source, a field, an API key, a group), which the user browses, creates, manages over time and deletes; its three phases, the page template each phase uses, and the six parts of Manage.
---

# Manage resources

## Summary

The user looks through the resources of one type, creates the one they need if it does not exist, manages it over time and eventually deletes it. The resource is the unit of work: a source, a field, an API key, a group, a model, a condition, a catalog.

## When to use

Use this when the feature is about a resource.

The Coveo documentation defines a [resource](https://docs.coveo.com/en/2820/) as an entity in the Coveo Platform, such as a source, an indexing pipeline extension, a query pipeline or a report. Resources make up a Coveo implementation. In the privilege system, a resource is an instance of an organization domain: a Web source is a resource of the Sources domain.

Typical requests:

- **A new type of resource is added to the product**: "let admins create and manage X". The new type gets all three phases.
- **An existing type of resource changes**: "add a setting to X", "let users duplicate or deactivate X". The change lands in the phase it belongs to, usually Manage.

Signs that something is a resource: there can be several of it, each has a name and its own settings, and it has its own privilege domain. Many types can also be grouped in a [project](https://docs.coveo.com/en/n7ef0517/) or copied in a [resource snapshot](https://docs.coveo.com/en/3239/), but neither list covers every type yet.

The internal (Coveo Only) resources follow the same three phases: indexes, organizations, global groups and announcements.

## When not to use

- **The thing exists once per organization and has no list** (organization name, single sign-on, internal event filters): use Configure organization settings (later milestone).
- **The resource is an end-user interface, and the work is in its rules.** Query pipelines, search pages and Insight Panels are resources in the documentation, and they are browsed, created and deleted this way. But the user's real work is adding and tuning the rules or the interface under them: use [Manage end-user interfaces]({{BASE_URL}}/llms/patterns/ManageEndUserInterfaces.md) for that part.
- **The page only shows numbers or logs and nothing can be created**: use Monitor health and usage (later milestone) or Troubleshooting. Reports are resources in the documentation, but reading one is monitoring.

## How it unfolds

| Phase         | What the user does                                                                                                                                                                                                                                                                                           | Page templates                               |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| **1. Browse** | From the navigation, or on the way back from any page of a resource, the user sees which resources exist and finds the one they need, or finds that it does not exist yet.                                                                                                                                   | List page                                    |
| **2. Create** | From the list, the user adds a new resource of this type, sometimes by duplicating an existing one.                                                                                                                                                                                                          | Form page, List page                         |
| **3. Manage** | From the list or the resource's own page, the user looks after one existing resource over time: they read and change its settings, adjust who can access it, check who changed it and when, run actions on it such as rebuilding a source or applying a snapshot, and delete it when it is no longer needed. | Detail page, Edit page, Form page, List page |

Manage has six parts: Configure, Control access, Operate, Keep track, Reuse and Remove. Each is described under "Parts of Manage" below.

## Choosing a page template

Where a phase lists several page templates, this is when to use each one. It describes how the product uses them today, so it is guidance, not a rule your team has confirmed.

| Phase      | Page template | Use it when                                                                                                                                                                                                                                         |
| ---------- | ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Create** | Form page     | By default. Use one form when everything fits in it, and steps when the user makes several decisions in order.                                                                                                                                      |
|            | List page     | Only for a lightweight creation, in a modal with its own URL over the list: a short form where the user benefits from keeping the list in view. What counts as lightweight is not defined yet, and older pages use the modal more widely than this. |
| **Manage** | Detail page   | The resource's own page, when its settings fall into groups such as configuration, privileges and access. The user reads them here.                                                                                                                 |
|            | Edit page     | The user changes a resource that has a Detail page. It opens from Edit in the actions menu, keeps the same tabs, and one Save covers them all. Configuring the resource and controlling access to it happen here.                                   |
|            | Form page     | The resource has no Detail page and everything fits in one form. It is the create page, filled in. Use steps for a long action that validates before it commits.                                                                                    |
|            | List page     | The user acts from the list without opening the resource, in a modal with its own URL: history of changes, statistics, a JSON editor, a short operation. The same modals can open from the resource's own page.                                     |

In Manage the choice comes down to one question: does the user stay on the resource's own page, or act over it? Of the 147 Manage pages, 65 are modals that open over the list or over the resource's own page. They are counted under the page they open from.

## Parts of Manage

Manage is the broadest phase, so it is split into six parts. Every resource has Configure and Remove; the other four appear where they make sense for the resource type. The part names are not product or documentation terms: the documentation names each action per resource ("Deactivate an API key", "Pause a source update").

| Part               | What it is for                                                                                                                                                                                    |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Configure**      | Deciding what the resource is and how it behaves: reading its settings, changing them through the form or as JSON or code, connecting it to other resources, or going back to an earlier version. |
| **Control access** | Deciding who can see or change the resource and what it is allowed to do, through its access, privileges and members.                                                                             |
| **Operate**        | Making the resource do something, now or on a schedule: turning it on or off, running an operation, or setting when operations run by themselves.                                                 |
| **Keep track**     | Finding out what happened to the resource and whether it works: its change history, its status and usage, and notifications about it.                                                             |
| **Reuse**          | Taking the resource somewhere else or starting another one from it: duplicating it, copying its identifier, or moving it to another organization.                                                 |
| **Remove**         | Getting rid of the resource: deleting it, or revoking it when it grants something.                                                                                                                |

## Common anti-patterns

- A resource created in a modal when its form is more than a short, lightweight one. Full pages are the newer approach.
- A setting that exists once per organization given a list and its own Create phase.
- The rules under an end-user interface managed as standalone resources, away from the interface they shape.

## Related

- Components: `Header`, `Table`, `Tabs`, `Modal`, `StickyFooter`.
- Page templates: List page, Form page, Detail page, Edit page. Patterns: Modal with its own URL, Tabs and sub-tabs.

---

[Full Plasma documentation]({{BASE_URL}}/?path=/docs/patterns-manage-resources--docs)
