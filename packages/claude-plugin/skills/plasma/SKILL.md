---
name: plasma
description: Plasma design system setup, conventions, and component documentation for `@coveord/plasma-mantine`, Coveo's Mantine-based React component library. Use when building or modifying UI in a project that uses Plasma, looking up component props or usage patterns, setting up a new Plasma project, or any task involving `@coveord/plasma-mantine` components.
---

Plasma is Coveo's design system built on top of [Mantine](https://mantine.dev/). It provides React components, a custom theme, design tokens, and icons for Coveo Cloud products.

## Install

```bash
pnpm add @coveord/plasma-mantine @mantine/core @mantine/hooks @mantine/notifications react react-dom
```

## Setup

Wrap your application with the `Plasmantine` provider:

```tsx
import {Plasmantine} from '@coveord/plasma-mantine/plasmantine';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';

function App() {
    return <Plasmantine>{/* your app */}</Plasmantine>;
}
```

## Key Conventions

- **Always import from `@coveord/plasma-mantine`**, not directly from `@mantine/*` packages. Plasma components wrap Mantine with Coveo-specific styling and behaviour.
- **Prefer Plasma sub-components** over passing raw props. For example, use `Button.Primary` instead of `<Button variant="filled">`.
- **Theme is already applied** via `Plasmantine`. Do not create a separate `MantineProvider` unless you have a specific reason.

## Finding Component Docs

Use the Plasma and Mantine MCP servers for on-demand documentation. MCP clients may prefix the tool names with the server name.

**Step 1: Query Plasma first.** Plasma is authoritative for Plasma-specific behaviour, props, sub-components, and usage patterns.

- Use `list_components` to discover which components Plasma documents.
- Use `get_component_doc` for complete documentation about a known component.
- Use `get_component_props` when only the props table is needed.
- Use `search_docs` to find components or guidance by topic.

**Step 2: Fall back to Mantine.** If Plasma does not document a component or inherited API, use the Mantine MCP server's `list_items`, `get_item_doc`, `get_item_props`, or `search_docs` tool.

Even when Mantine supplies the API reference, import the component from `@coveord/plasma-mantine`.

## Patterns

Plasma patterns describe how to combine components to solve a recurring user need. There are three kinds, from the widest to the narrowest:

- **Experience patterns** describe a whole feature or flow, such as managing a resource: its phases, and the page template each phase uses.
- **Page templates** describe one page, such as a List page or a Form page: its layout and the components in it.
- **Interaction patterns** describe one recurring interaction inside a page, such as navigating with links or hiding an action.

When the task is a feature, a flow or a new page, follow the patterns before picking components, from the widest to the narrowest:

1. Find the experience pattern the feature belongs to, using its "When to use" and "When not to use" sections, and the phase each page is in.
2. Build each page from the page template that phase names. When a phase names several, use the experience's "Choosing a page template" section.
3. Pick the components inside the page template, and follow every interaction pattern that applies.

Patterns are the default, not a limit. At each level, use the pattern's "When to use" and "When not to use" sections to decide which case applies, and tell the designer which one it is:

- **A pattern fits:** follow it, and name it. A feature that fits an experience pattern uses that experience and the page templates its phases name.
- **A pattern fits, but the design departs from it:** name the pattern and what differs, and ask why. Keep the departure only when there's a reason the pattern doesn't cover.
- **Nothing fits:** say so, name the closest pattern and how this is different, and treat the new part as a proposal. When no experience fits, start from the page templates; when no page template fits, choose components directly. Help the designer think the new part through, and suggest sharing it with the Design System team so it can become a pattern.

Never present something new as an existing Plasma pattern.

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

**Always import from `@coveord/plasma-mantine`**, even when using Mantine docs as the API reference. `@coveord/plasma-mantine` re-exports all Mantine components with Coveo's theme and any Plasma overrides applied.

```tsx
// ✓ Always — even for components only documented by Mantine
import {TextInput, Select, Checkbox} from '@coveord/plasma-mantine';

// ✗ Never
import {TextInput} from '@mantine/core';
```
