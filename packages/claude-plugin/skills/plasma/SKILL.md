---
name: plasma
description: Plasma design system setup, conventions, and component documentation for `@coveord/plasma-mantine`, Coveo's Mantine-based React component library. Use for every UI change in a project that uses Plasma, however small, such as adding a table, a chart, a column or a form field, making text bold, changing a label or other user-facing text, or choosing which component to use. Also use when looking up component props or usage patterns, setting up a new Plasma project, or any task involving `@coveord/plasma-mantine` components. Load it before editing a React page or component in such a project, even when the request does not mention Plasma.
---

Plasma is Coveo's design system built on top of [Mantine](https://mantine.dev/). It provides React components, a custom theme, design tokens, and icons for Coveo Cloud products.

## Install

Install and Setup apply only when Plasma is not set up in the repo yet. Before either step, check `package.json` for `@coveord/plasma-mantine` and search the code for a `Plasmantine` provider. When the repo has both, skip to Key Conventions: install nothing and never add a second `Plasmantine`.

When `package.json` does not list `@coveord/plasma-mantine`:

```bash
pnpm add @coveord/plasma-mantine @mantine/core @mantine/hooks @mantine/notifications react react-dom
```

## Setup

When no `Plasmantine` provider wraps the application yet, add one at the root:

```tsx
import {Plasmantine} from '@coveord/plasma-mantine/plasmantine';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';

function App() {
    return <Plasmantine>{/* your app */}</Plasmantine>;
}
```

## Key Conventions

- **Always import from `@coveord/plasma-mantine`**, not directly from `@mantine/*` packages, for everything Plasma exports. Plasma components wrap Mantine with Coveo-specific styling and behaviour.
- **Import from a Mantine package only what Plasma does not export.** See [Import invariant](#import-invariant) for the list: charts, the modals manager, code highlighting, and date utilities such as `DatesProvider`.
- **For a small static table, use `MantineTable`** from `@coveord/plasma-mantine`. It is Mantine's simple compound table, exported since version 61.2.0, while `Table` is Plasma's data table. Import `Table` from `@mantine/core` only when the installed version does not export `MantineTable`.
- **Prefer Plasma sub-components** over passing raw props. For example, use `Button.Primary` instead of `<Button variant="filled">`.
- **Theme is already applied** via `Plasmantine`. Do not create a separate `MantineProvider` unless you have a specific reason.
- **Font weights are 400 and 500 only**, through the tokens `--coveo-fw-normal` (400) and `--coveo-fw-bold` (500). Never use a heavier weight, such as `fw={600}` or `fw={700}`. Under `Plasmantine`, `<strong>` and `<b>` render at `--coveo-fw-bold`.

## Finding Component Docs

Use the Plasma and Mantine MCP servers for on-demand documentation. MCP clients may prefix the tool names with the server name.

**Step 1: Query Plasma first.** Plasma is authoritative for Plasma-specific behaviour, props, sub-components, and usage patterns.

- Use `list_components` to discover which components Plasma documents.
- Use `get_component_doc` for complete documentation about a known component.
- Use `get_component_props` when only the props table is needed.
- Use `search_docs` to find components or guidance by topic.

**Step 2: Fall back to Mantine.** If Plasma does not document a component or inherited API, use the Mantine MCP server's `list_items`, `get_item_doc`, `get_item_props`, or `search_docs` tool.

Even when Mantine supplies the API reference, import the component from `@coveord/plasma-mantine` when Plasma exports it. See [Import invariant](#import-invariant) for what comes from a Mantine package.

### The installed version wins

The MCP servers and the static documentation describe the latest release, which can be ahead of the version installed in the repo. Check `package.json` for the installed `@coveord/plasma-mantine` and `@mantine/core` versions. When the docs name a prop, component or export that the installed type definitions do not have, trust the type definitions in `node_modules` and write code for the installed version.

## Patterns

Plasma patterns describe how to combine components to solve a recurring user need. There are three kinds, from the widest to the narrowest:

- **Experience patterns** describe a whole feature or flow, such as managing a resource: its phases, and the page template each phase uses.
- **Page templates** describe one page, such as a List page or a Form page: its layout and the components in it.
- **Interaction patterns** describe one recurring interaction inside a page, such as navigating with links or hiding an action.

When the task is a feature, a flow or a new page, follow the patterns before picking components, from the widest to the narrowest:

1. Find the experience pattern the feature belongs to, using its "When to use" and "When not to use" sections, and the phase each page is in.
2. Build each page from the page template that phase names. When a phase names several, use the experience's "Choosing a page template" section.
3. Pick the components inside the page template, and follow every interaction pattern that applies.

When no experience pattern fits, start from the page template. When no pattern fits, choose components directly and say that no pattern covers the task. Never make up a pattern.

When the task is a change inside one page, such as adding a link or an action, check the interaction patterns before picking components.

- Use `list_patterns` to discover the available patterns, grouped by kind.
- Use `get_pattern` to retrieve a pattern, such as `Manage resources`, `Form page` or `Navigate with links`.
- Use `search_docs` to find a relevant pattern by topic.

## Content Guidelines

Plasma provides content guidelines for writing UX copy in Coveo products. Always follow these when writing user-facing text such as labels, errors, tooltips, and descriptions.

- Use `list_content_guidelines` to discover the available guidelines.
- Use `get_content_guideline` to retrieve `Voice`, `Writing Mechanics`, `Product Vocabulary`, or `Target Audience`.
- Use `search_docs` to find relevant component or content guidance by topic.

## Foundations

Plasma exposes design foundations (color, typography, spacing, radii, shadows, and iconography) as theme tokens. Reference these tokens instead of hardcoding raw values.

- Use `get_foundations` to retrieve the foundations documentation and its token reference.
- Use `search_docs` to find a specific token or foundation by topic.

## Fallback When MCP Is Unavailable

If the Plasma or Mantine MCP tools are not configured, use the static LLM documentation instead.

Start with the Plasma index, then fetch only the component, pattern, or content guideline needed:

```
https://plasma.coveo.com/llms.txt
https://plasma.coveo.com/llms/components/ComponentName.md
https://plasma.coveo.com/llms/patterns/PatternName.md
https://plasma.coveo.com/llms/content/GuidelineName.md
https://plasma.coveo.com/llms/foundations/Foundations.md
```

Use the full documentation only when a task genuinely requires bulk context:

```
https://plasma.coveo.com/llms-full.txt
```

For Mantine fallback documentation, use:

```
https://mantine.dev/llms.txt
```

## Import invariant

**Always import from `@coveord/plasma-mantine`**, even when using Mantine docs as the API reference. `@coveord/plasma-mantine` re-exports `@mantine/core`, `@mantine/hooks`, `@mantine/form`, `@mantine/notifications` and `@mantine/carousel` with Coveo's theme and any Plasma overrides applied.

```tsx
// ✓ Always — even for components only documented by Mantine
import {TextInput, Select, Checkbox} from '@coveord/plasma-mantine';

// ✗ Never
import {TextInput} from '@mantine/core';
```

Plasma does not export these, so import them from their Mantine package:

- **Charts**, from `@mantine/charts`. Plasma has no chart components. It is a separate package: follow Mantine's charts getting-started guide to install it with `recharts` and to import `@mantine/charts/styles.css` after `@mantine/core/styles.css`.
- **The modals manager**, `ModalsProvider` and `modals.*`, from `@mantine/modals`. For a confirmation, prefer Plasma's `Prompt`, and for another modal you render yourself, Plasma's `Modal`.
- **Code highlighting**, `CodeHighlight`, from `@mantine/code-highlight`, with its styles.
- **Date utilities**, such as `DatesProvider`, from `@mantine/dates`. For a date input or picker, use one that `@coveord/plasma-mantine` exports: `DatePickerInput`, `MonthPickerInput`, `YearPickerInput`, `TimePicker`, or Plasma's own `DateTimeRangePicker`. Don't use `DateRangePicker`: it is deprecated. Import another `@mantine/dates` component, such as `DateInput`, only when none of these fits the need. Every date component needs `@mantine/dates` installed and `@mantine/dates/styles.css` imported after `@mantine/core/styles.css`.

```tsx
// ✓ Plasma does not export these
import {BarChart} from '@mantine/charts';
import {ModalsProvider} from '@mantine/modals';
// ✗ Plasma exports DatePickerInput
import {DatePickerInput} from '@mantine/dates';
```

When unsure, check the package root, `node_modules/@coveord/plasma-mantine/dist/index.d.ts`: a name is exported when that file declares it by name, or when a module behind one of its `export *` lines does. A name exported only by a component's own `.d.ts` file, such as `ButtonWithDisabledTooltip`, is not.

Mantine's simple compound table is not an exception. `@coveord/plasma-mantine` exports it as `MantineTable`:

```tsx
// ✓ Small static table
import {MantineTable} from '@coveord/plasma-mantine';
```

Import `Table` from `@mantine/core` only when the installed version of `@coveord/plasma-mantine` does not export `MantineTable`.
