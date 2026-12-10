# Report template

Use this structure exactly. Order component rows by attention needed: Off-system rebuild and misused first, then New component, then needs to evolve. Covered rows without issues don't get rows; they go in the Covered summary.

`<details>` blocks render as expandable rows on GitHub and in most Markdown viewers.

````markdown
# DS check — <prototype name or branch>

- **What was checked:** the <N> files changed on `<branch>` since it split from `<base>`. <!-- or, for a full-app check: "the whole prototype on `<branch>`." -->
- **When:** <YYYY-MM-DD HH:MM TZ>, on commit `<short hash>`<", plus changes not yet committed" if git status wasn't clean>.
- **Plasma version in the prototype:** <version>
- **Screenshots:** <"Taken from the running prototype." or "Not taken: <reason in plain words>.">
- **Product components:** <"Compared with your local copy of admin-ui (last updated <YYYY-MM-DD>)." or "Not compared: no local copy of admin-ui.">
  <!-- if the admin-ui copy isn't on its default branch or is more than two weeks old, add: "Your admin-ui copy is out of date. Pull it for better matches." -->

## Summary

| Outcome                            | Count |
| ---------------------------------- | ----- |
| Covered                            | <n>   |
| Existing component needs to evolve | <n>   |
| New Plasma component               | <n>   |
| New product component              | <n>   |
| Local component                    | <n>   |

Hand-off mismatches: <n> · Copy findings: <n> · Pattern findings: <n> · Token findings: <n> · Flags: <n>

> Outcomes are proposals for the DS check session. The DS team confirms them.

## Components

| Preview                                   | Component | Type   | Instances | Outcome   | Matches            | Confidence        |
| ----------------------------------------- | --------- | ------ | --------- | --------- | ------------------ | ----------------- |
| <img src="images/<slug>.png" width="160"> | <name>    | <Type> | <count>   | <Outcome> | <see Matches rule> | <High/Medium/Low> |

### <name>

<img src="images/<slug>.png" width="480">
<!-- or, when there's no screenshot: _No screenshot: <reason, e.g. opens on Alt + double-click>._ -->

- **<Outcome>:** <outcome meaning, from "Label meanings" below>
- **<Type>:** <type meaning, from "Label meanings" below>
- **<High/Medium/Low> confidence:** <confidence meaning, from "Label meanings" below>

**Description:** <what it is and what it does for the user, one or two sentences>

**Use instead:** <Plasma component to use> <!-- or **Missing in Plasma:** <what the existing component lacks>; omit if neither applies -->

**Why:** <one or two short, plain sentences — see "Writing the Why" below>
<sub>Source: <doc → section, e.g. ContextualHelp → Common anti-patterns></sub>

<!-- notes, only when relevant, one line each: -->
<!-- 🔎 Possible match in admin-ui: `ComponentName` (`path`). Check with the owning team. -->
<!-- 🔎 Likely copy of admin-ui `ComponentName` (`path`). Reuse it when implementing. -->
<!-- 🔎 May already exist in admin-ui. Check with the owning team. -->
<!-- ⬆️ Needs a Plasma upgrade (installed <version>). -->
<!-- 🚫 Deprecated in Plasma. <Use X instead, or: the DS team needs to say what replaces it.> -->
<!-- ⚠️ Visual match only: looks like `<Component>`, but <what's uncertain>. Check it at `<route>`. -->

<details>
<summary>Code and instances (<count>)</summary>

```tsx
<one short representative snippet>
```

- `<route>` — `<file>:<line>`
- `<route>` — `<file>:<line>`

</details>

---

<!-- repeat one section per row, in the same order as the table -->

## Covered

<n> of the <Covered count from the Summary> Covered groups use Plasma as documented and need no changes: <comma-separated names>. The other Covered groups are listed under Components or Flags.
Undocumented Plasma components used (no Plasma guidance yet, layout primitives left out): <names or "none">.

## Hand-off check

Compared with the `dsComponents` entries in `stages.ts`, using the rule in `docs/handoff-fields.md`.

| Stage / entry | Mismatch                                                                  | Suggested entry    |
| ------------- | ------------------------------------------------------------------------- | ------------------ |
| <stage key>   | <False checkmark / Missing entry / Unneeded prefix>: <one plain sentence> | `<corrected text>` |

<!-- or: "Skipped: no hand-off entries for this prototype." / "All entries match." -->

## Copy

| String     | Location        | Rule                  | Suggestion  |
| ---------- | --------------- | --------------------- | ----------- |
| "<string>" | `<file>:<line>` | <Guideline → Section> | "<rewrite>" |

## Patterns

Experience: <experience pattern, or "None of the documented experience patterns fits: <why>">

| Route     | Phase   | Page template                                                                      | Fit                                                                          |
| --------- | ------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `<route>` | <phase> | <page template, "None fits (closest: <page template>)", or "No page template yet"> | <Follows / Departs: <what differs> / New: <how it differs from the closest>> |

| Pattern   | Kind                                       | Where     | Finding                                         |
| --------- | ------------------------------------------ | --------- | ----------------------------------------------- |
| <pattern> | <Experience / Page template / Interaction> | `<route>` | <what doesn't follow the pattern, and the rule> |

Pattern candidates (new, for the Design System team): <routes marked New, with what they'd add, or "None">.

Not checked (no documented pattern yet): <patterns the experience or a page template names that aren't documented, and any other uncovered area, or "Nothing">.

## Foundations

| Value     | Instances | Use token                        |
| --------- | --------- | -------------------------------- |
| `<value>` | <count>   | `<token>` or _No matching token_ |

## Flags

Not issues, but worth fixing before implementation.

- **Mantine imports** — <n> files import from `@mantine/*`. Import from `@coveord/plasma-mantine` instead. <files> <!-- only names Plasma exports as the plain Mantine component; the others are rows under Components -->
````

Leave out any section that has no findings, except Summary, Components, and under Patterns the Experience line, the route table, the "Pattern candidates" line and the "Not checked" line, which always appear. A route marked Departs also gets a row in the pattern findings table that asks for the reason. Leave out the pattern findings table when it has no rows.

## Matches column

Every row names the component it maps to, so a reviewer sees at a glance what covers it:

- **Covered** (including misused and off-system rebuilds): the Plasma component that covers it, e.g. `Badge.Critical`.
- **Existing component needs to evolve:** the Plasma component that needs the change.
- **New component** with an admin-ui hint: the product component, e.g. `ProjectPicker` (admin-ui, to verify).
- **New component** with no match: `None`.

## Label meanings

Under each component's image, list its Outcome, Type and Confidence as bullets, each with the short meaning below. Use this wording so every report reads the same; only fill in the component names.

| Label                              | Meaning                                                                          |
| ---------------------------------- | -------------------------------------------------------------------------------- |
| Covered                            | Plasma already has a component for this: `<component>`.                          |
| Existing component needs to evolve | `<component>` exists in Plasma but is missing something this design needs.       |
| New Plasma component               | Nothing in Plasma does this yet, and it's general enough to add to Plasma.       |
| New product component              | Nothing in Plasma does this. It's specific to Coveo and likely reused elsewhere. |
| Local component                    | Specific to this feature. The squad builds it in their own code.                 |
| Existing Plasma                    | Uses the Plasma component.                                                       |
| Existing Plasma, misused           | Uses a Plasma component, but not the way Plasma says to.                         |
| Plasma, undocumented               | Comes from Plasma, but Plasma has no usage guidance for it yet.                  |
| Mantine import                     | Imported from Mantine directly instead of from Plasma.                           |
| Off-system rebuild                 | Built by hand, though Plasma already has a component for it.                     |
| New component                      | Nothing in Plasma does this.                                                     |
| High confidence                    | The code clearly shows it.                                                       |
| Medium confidence                  | Likely, but it's a judgment call.                                                |
| Low confidence                     | Could go either way. The Why says what's uncertain.                              |

## Writing the Why

The reader is a product designer or PM, not someone who has read the Plasma docs. Write the Why so they understand it in one read:

- Say what's wrong and what to do, in plain words. One or two short sentences.
- Don't quote the docs, use rule IDs, or refer to the skill's own files ("detection table", "Recognizing look-alikes"). The doc reference goes on the Source line, not in the Why.
- Put uncertainty in plain words too: "We're not sure because…", not "Low: the alternative reading is…".

Examples:

| Instead of                                                                                                                                                                                                                  | Write                                                                                                                                       |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| ContextualHelp → "It replaces hand-built Tooltip + InfoToken combinations"; anti-pattern "Rebuilding it with Tooltip and InfoToken.Question". The icon is also not focusable, against Tooltip → Accessibility expectations. | Plasma has a ready-made help icon for this. This one is built by hand and can't be reached with the keyboard.                               |
| Modal → When not to use: "the overlay is only a simple confirmation; use Prompt".                                                                                                                                           | This window only asks "Are you sure?". Plasma uses a Prompt for that, with the red style for deletions.                                     |
| Low, because Header → When not to use also says "a small card or form group only needs a local heading"…                                                                                                                    | Plasma's section header fits the big sections. For the small form sections, a simple title is fine. We're not sure which ones count as big. |
