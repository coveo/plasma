# @coveord/plasma-mcp-server

## 60.4.1

### Patch Changes

- Add LLM documentation for the `DateTimeRangePicker` component [#4746](https://github.com/coveo/plasma/pull/4746)

  `DateTimeRangePicker` now has a file with guidelines and an API reference. It covers ranges that need a time of day, sends date-only ranges to `DatePickerInput` with `type="range"`, and recommends `presets` for recent time windows. The props are listed with their defaults, and the example is a log filter with two presets.

- Add LLM documentation for the `Tree` component [#4742](https://github.com/coveo/plasma/pull/4742)

  `Tree` now has a file with usage guidance and an API reference. It says when to use a tree and when to use `Navigation` or `Accordion` instead, and states the wiring a tree needs: `elementProps` spread in `renderNode`, a `data` array with a stable reference, an accessible name, and `checkOnSpace` with `expandOnSpace={false}` when nodes have checkboxes. The example is a field picker with checkboxes and an indeterminate state. The `Accordion` file now points to `Tree` for hierarchical content.

- Add LLM documentation for the `InlineConfirm` component [#4747](https://github.com/coveo/plasma/pull/4747)

  `InlineConfirm` now has a file with guidelines and an API reference. It covers confirming a destructive action on one item in place, and sends bulk actions, and actions whose consequences need explaining, to `Prompt` and undoable ones to a plain `Button`. It states that the root holds the actions of one row or item only and that `InlineConfirm.Prompt` is a direct child, or is rendered by one, with the same `inlineConfirmId` as its target. The props of the root, the target and the prompt are listed with their defaults, and the example shows the actions of a table row.

- Add LLM documentation for the `Combobox` component [#4743](https://github.com/coveo/plasma/pull/4743)

  `Combobox` now has a file with usage guidance and an API reference. It says when to build a custom picker and when to use `Select`, `MultiSelect` or `Popover` instead, and states the wiring a button-opened picker needs: a `store` from `useCombobox`, `targetType="button"` on `Combobox.Target`, and the current value marked `active`. The example is a sort picker opened from a button. The `Select` and `MultiSelect` files now point to `Combobox` for pickers a field cannot express.

- Add LLM documentation for the `Popover` component [#4744](https://github.com/coveo/plasma/pull/4744)

  `Popover` now has a file with usage guidance and an API reference. It says when to use a popover and when to use `Tooltip`, `ContextualHelp`, `Select`, `Combobox`, `Menu` or `Prompt` instead, and states what an interactive popover needs: a `Button` or `ActionIcon` target, `trapFocus` when the dropdown holds inputs or buttons, and no portal for the dropdown of an input inside it (`comboboxProps` on `Select`, `MultiSelect`, `Autocomplete` and `TagsInput`, `popoverProps` on the date pickers and `TimePicker`). It also notes that Escape closes the popover only when focus is inside it. The example is a filter panel opened from a toolbar button that applies each change at once. The `Select` file gains the same rule about popovers, and the `ContextualHelp`, `Menu`, `Prompt` and `Modal` files now point to `Popover`. The disabled tooltip in the `Menu` example no longer uses "MUST" in its copy.

## 60.4.0

### Minor Changes

- Add Plasma patterns to the LLM documentation and MCP server, starting with Navigate with links [#4647](https://github.com/coveo/plasma/pull/4647)

  Patterns describe how to combine components to solve a recurring user need. The first one, Navigate with links, explains when to use a standalone, inline, external, or documentation link, and when to use a `Button` instead.

  `@coveord/plasma-llms` now publishes each pattern under `llms/patterns/`, lists patterns in `llms.txt` and `llms-full.txt`, and the Plasma skill tells agents to follow a matching pattern before picking components.

  `@coveord/plasma-mcp-server` adds the `list_patterns` and `get_pattern` tools, and `search_docs` now includes patterns in its results.

## 60.3.0

### Minor Changes

- Document Plasma foundations for AI agents [#4610](https://github.com/coveo/plasma/pull/4610)

  Added a `Foundations` documentation page to `@coveord/plasma-llms` covering the design tokens components build on: color, typography, spacing, radii, shadows, and iconography. It is available as `llms/foundations/Foundations.md`, listed in `llms.txt`, and inlined in `llms-full.txt`.

  The `@coveord/plasma-mcp-server` now exposes a `get_foundations` tool that returns this documentation, and `search_docs` includes foundations in its results.

## 60.2.2

### Patch Changes

- Publish source maps with embedded TypeScript sources [#4604](https://github.com/coveo/plasma/pull/4604)

## 60.2.1

### Patch Changes

- Prefer MCP tools in Plasma agent guidance [#4586](https://github.com/coveo/plasma/pull/4586)

## 60.2.0

### Minor Changes

- Add `Navigation` component for collapsible sidebar navigation [#4491](https://github.com/coveo/plasma/pull/4491)

  The `Navigation` compound component provides a collapsible sidebar navigation system. `Navigation.SideBar` wraps Mantine's `AppShell.Navbar` with a scrollable content area and a built-in toggle. `Navigation.Section` renders a collapsible group of links that automatically hides when empty. `Navigation.Link` supports nesting levels, badges, and custom router components. `Navigation.Toggle` provides a chevron button to collapse or expand the sidebar. `Navigation.Badge` displays a status badge (Beta, WIP, or New) on links.

  The `useNavigation()` hook exposes `collapsed` state and `toggleCollapsed` for integrating with `AppShell`.

- Add `Table.Toolbar` sub-component for rendering filters outside the header grid [#4481](https://github.com/coveo/plasma/pull/4481)

  `Table.Toolbar` is a new opt-in container that renders above the table. Place `Table.Filter`, `Table.Predicate`, or `Table.DateRangePicker` inside it to display them outside the `Table.Header`. Components inside the toolbar skip the `Grid.Col` wrapper and render as plain flex items instead.

  The toolbar accepts standard Box props and supports `renderRoot` and `className` for full customization. Existing tables are unaffected — the toolbar is entirely additive.

- Publish component guidance, catalog, and glossary to AI agents [#4564](https://github.com/coveo/plasma/pull/4564)

  Published agent-ready component usage guidance, including APIs and implementation patterns throughout Plasma. `ComponentsOverview` now lets agents discover Plasma and Mantine components before they retrieve detailed guidance. The LLM documentation and MCP server now also publish the Plasma glossary as a content guideline, enabling agents to reference design-system terminology.

## 60.1.0

### Minor Changes

- Add content guidelines to LLM documentation outputs and MCP server

  - Include content guideline files (Voice, Writing Mechanics, Product Vocabulary, Target Audience) in `llms.txt` and `llms-full.txt`
  - Component docs have moved from `plasma.coveo.com/llms/<Component>.md` to `plasma.coveo.com/llms/components/<Component>.md`
  - Content guidelines are available at `plasma.coveo.com/llms/content/<Guideline>.md`
  - Add `list_content_guidelines` and `get_content_guideline` MCP tools
  - Extend `search_docs` to search across both components and content guidelines
  - Update `plasma-skill.md` to reference content guidelines [#4522](https://github.com/coveo/plasma/pull/4522)

## 60.0.0

### Major Changes

#### Plasma 60 — internal modernization overhaul [#4412](https://github.com/coveo/plasma/pull/4412)

##### Pure ESM Packages

All Plasma packages are now shipped as **ESM only**. CommonJS (CJS) builds are no longer included.

**What this means for consumers:**

- Your bundler or runtime must support ES module imports.
- If you use Node.js directly (e.g. in scripts or tests), ensure you're running Node 18+ with ESM support or use a loader that handles it.
- If your project uses `"type": "module"` in `package.json`, no changes are needed.
- If you rely on `require()` to import Plasma packages, you'll need to migrate those imports to `import` statements or use dynamic `import()`.

For more details on ESM migration, see [Pure ESM package](https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c).

##### TypeScript 7 (Preview)

The monorepo now uses the [TypeScript 7 preview](https://devblogs.microsoft.com/typescript/announcing-typescript-7-beta/) via `tsgo`. This is an internal toolchain change — **no action required from consumers**. Published type definitions remain compatible with TypeScript 5.x and above.

##### Strict TypeScript

Strict type checking (`"strict": true`) is now enabled across the entire monorepo. This improves the reliability of exported types. In rare cases, you may notice more precise types (e.g., narrower unions, stricter nullability) in your IDE — but no intentional runtime behavior changes were introduced.

##### Changesets for Versioning

Plasma now uses [Changesets](https://github.com/changesets/changesets) for versioning and changelog generation. This replaces the previous custom publishing workflow and makes version history clearer for contributors and consumers.

##### Removed Legacy Website

The `packages/website` documentation site has been removed. All component documentation now lives in [Storybook](https://plasma.coveo.com).

##### Internal: Developer Tooling Overhaul

These changes affect **contributors** to the Plasma monorepo, not consumers of the published packages.

| Before   | After                                              |
| -------- | -------------------------------------------------- |
| ESLint   | [Oxlint](https://oxc.rs/docs/guide/usage/linter)   |
| Prettier | [Oxfmt](https://oxc.rs/docs/guide/usage/formatter) |

The linting and formatting experience is significantly faster. If you contribute to Plasma, update your editor extensions accordingly.
