# @coveord/plasma-mcp-server

## 60.4.3

### Patch Changes

- State six hard rules with "Always" and "Never" in five component specs [#4798](https://github.com/coveo/plasma/pull/4798)

  The `Checkbox`, `ScrollArea`, `Collection`, `Breadcrumbs` and `Pill` specs each stated a required rule as a plain sentence, which reads as a recommendation. The label and keyboard rules for `Checkbox`, the keyboard rule for `ScrollArea`, the `newItem` rule for `Collection`, the current-page rule for `Breadcrumbs` and the removal rule for `Pill` now open with "Always" or "Never".

- Document destructive items and right-aligned triggers in the `Menu` spec [#4794](https://github.com/coveo/plasma/pull/4794)

  The `Menu` spec now says to mark a destructive `Menu.Item` with `color="red"`, and to open the menu with `position="bottom-end"` or `position="top-end"` when its trigger sits at the right edge of its container.

- Add footer action rules to the Modal spec [#4799](https://github.com/coveo/plasma/pull/4799)

  The `Modal` spec now says which actions go in `Modal.Footer`, which one gets the primary emphasis and where it sits, and that **Cancel** uses `Button.Tertiary`. It also notes what the header shows with a string or a node `title`, and that the footer stays visible while the body scrolls.

- List every Mantine import the Plasma skill allows [#4783](https://github.com/coveo/plasma/pull/4783)

  The import rule now says to import from `@coveord/plasma-mantine` everything it exports, and from a Mantine package only what Plasma does not export: charts from `@mantine/charts`, the modals manager (`ModalsProvider`, `modals.*`) from `@mantine/modals`, `CodeHighlight` from `@mantine/code-highlight`, and date utilities such as `DatesProvider` from `@mantine/dates`. For date inputs and pickers, it points to the ones Plasma exports, and says they need `@mantine/dates` and its styles. The skill and the package READMEs no longer say that Plasma re-exports every Mantine component. The skill now points confirmations to `Prompt` and no longer suggests the deprecated `DateRangePicker`. `ds-check` reports these imports as Covered instead of as a new component, and a `@mantine/dates` component as Covered when no date component Plasma exports fits.

- Update the `Tree` spec for the Plasma rows, checkboxes, icons and disabled nodes [#4762](https://github.com/coveo/plasma/pull/4762)

  The `Tree` spec now documents the Plasma row that `Tree` renders by default, the `withCheckbox` and `renderIcon` props, disabled nodes with `nodeProps: {disabled: true}`, and a search built with `TextInput`, `filterTreeData` and `Highlight`, instead of a custom `renderNode`. It keeps the accessible name and stable `data` rules, and the components overview now lists `Tree` under Data display.

## 60.4.2

### Patch Changes

- Clarify the Plasma skill for existing apps, charts, font weights and installed versions [#4778](https://github.com/coveo/plasma/pull/4778)

  The Plasma skill now says that its Install and Setup steps apply only when Plasma is not set up in the repo yet, names `@mantine/charts` as the exception to the import rule and `MantineTable` for small static tables, limits font weights to 400 and 500, and tells agents to trust the installed type definitions when the docs describe a newer release. The `Table` and Foundations docs name `@mantine/charts` and `MantineTable`, and state the font weight limit. The `llms.txt` and `llms-full.txt` files carry the same setup condition and charts exception.

  The skill's description now asks agents to load it for every UI change in a project that uses Plasma, however small, such as adding a table or a chart, making text bold or changing a label, so it applies even when the request does not mention Plasma.

## 60.4.1

### Patch Changes

- Add LLM documentation for `Combobox`, `DateTimeRangePicker`, `InlineConfirm`, `Popover` and `Tree` [#4743](https://github.com/coveo/plasma/pull/4743), [#4746](https://github.com/coveo/plasma/pull/4746), [#4747](https://github.com/coveo/plasma/pull/4747), [#4744](https://github.com/coveo/plasma/pull/4744), [#4742](https://github.com/coveo/plasma/pull/4742)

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
