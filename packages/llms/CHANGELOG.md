# @coveord/plasma-llms

## 60.6.0

### Minor Changes

- Add the Manage resources experience pattern [#4753](https://github.com/coveo/plasma/pull/4753)

  The new `ManageResources` pattern spec describes how users browse, create, manage and delete the resources of one type. It lists the page template each phase uses, when to choose each one, and the six parts of the Manage phase.

- Add the Troubleshooting experience pattern [#4755](https://github.com/coveo/plasma/pull/4755)

  The new `Troubleshooting` pattern spec describes diagnostic tools, where users find one item by its ID or by narrowing a large set with filters, then read everything known about it. It lists the page template each phase uses and when to choose each one. The `ManageResources` spec now links to it.

- Add the Form page template to the LLM documentation [#4740](https://github.com/coveo/plasma/pull/4740)

  The Form page is where the user creates an item, or edits one that has no Detail page, with a form on a full page, in one piece or split into steps. It explains when to use a Live editor page, an Edit page or a routed modal instead, and how a form in steps behaves: the footer, what Enter does on each step, validating one step at a time, and where Cancel goes. The Detail page and the Edit page now link to it. Agents can read it at `llms/patterns/FormPage.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.

- Add the Edit page template to the LLM documentation [#4739](https://github.com/coveo/plasma/pull/4739)

  The Edit page is the edit counterpart of the Detail page: the same tabs shown as fields, with the side navigation hidden and one footer that saves every tab. It explains when to use a Detail page, a Form page or a Live editor page instead, and which interaction patterns it uses. The Detail page now links to it. Agents can read it at `llms/patterns/EditPage.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.

- Add the Detail page template to the LLM documentation [#4738](https://github.com/coveo/plasma/pull/4738)

  The Detail page is where the user reads one item they opened, such as a resource, an end-user interface or the detail behind a number, with tabs when its content falls into groups. It explains when to use an Edit page, a Form page or a List page instead, and which interaction patterns it uses. Agents can read it at `llms/patterns/DetailPage.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.

- Add the Manage end-user interfaces experience pattern [#4754](https://github.com/coveo/plasma/pull/4754)

  The new `ManageEndUserInterfaces` pattern spec describes how users build, look after and tune an end-user interface, such as a query pipeline, a listing page or a search page, with rules. It lists the page template each phase uses, when to choose each one, and the six parts of the Manage phase. The `ManageResources` spec now links to it.

### Patch Changes

- Split every component spec into Guidelines, shared with Storybook, and an API reference [#4728](https://github.com/coveo/plasma/pull/4728)

  Component guidance now has a single source. The usage guidance that each spec and its Storybook page kept separately is merged into the spec's `# Guidelines` section (Overview, When to use, When not to use, Best practices, Content guidelines), which the Storybook Docs page renders. Props, sub-components and code examples move under `# API reference`, unchanged.

  In `llms-full.txt`, both sections now stay nested under their component's heading instead of `API reference` appearing as a sibling of the components.

## 60.5.0

### Minor Changes

- Add Plasma patterns to the LLM documentation and MCP server, starting with Navigate with links [#4647](https://github.com/coveo/plasma/pull/4647)

  Patterns describe how to combine components to solve a recurring user need. The first one, Navigate with links, explains when to use a standalone, inline, external, or documentation link, and when to use a `Button` instead.

  `@coveord/plasma-llms` now publishes each pattern under `llms/patterns/`, lists patterns in `llms.txt` and `llms-full.txt`, and the Plasma skill tells agents to follow a matching pattern before picking components.

  `@coveord/plasma-mcp-server` adds the `list_patterns` and `get_pattern` tools, and `search_docs` now includes patterns in its results.

## 60.4.0

### Minor Changes

- Add `ContextualHelp` component to explain nearby content behind a question icon [#4660](https://github.com/coveo/plasma/pull/4660)

  `ContextualHelp` renders a question icon that reveals help content on hover or keyboard focus. Use `variant="text"` (default) for plain text and `variant="interactive"` when the content contains links.

  ```tsx
  <ContextualHelp aria-label="About clickthrough rate">
    The percentage of times a View is followed by a click.
  </ContextualHelp>
  ```

  `Input.LabelInfo` is deprecated in favor of `ContextualHelp`. It now renders a `ContextualHelp`, so it can be reached with the keyboard, and existing queries for the image named "question" keep working. Its `ref` now points to the button, and `Tooltip` props other than `position` are still accepted but ignored.

  To migrate, replace `Input.LabelInfo` with `ContextualHelp`, keep the label spacing with `ml="xxs"`, and query the icon as a button.

  ```diff
  - <Input.LabelInfo>Helpful tooltip</Input.LabelInfo>
  + <ContextualHelp ml="xxs">Helpful tooltip</ContextualHelp>
  ```

  ```diff
  - screen.getByRole('img', {name: 'question'});
  + screen.getByRole('button', {name: 'More information'});
  ```

## 60.3.2

### Patch Changes

- Require `Button.Tertiary` for Cancel buttons and fix examples that used `Button.Secondary` [#4653](https://github.com/coveo/plasma/pull/4653)

- Document single breadcrumbs, and clarify that tabs and the current page are never breadcrumb levels [#4648](https://github.com/coveo/plasma/pull/4648)

- Add the `Carousel` component [#4654](https://github.com/coveo/plasma/pull/4654)

  `Carousel` and `Carousel.Slide` are now exported from `@coveord/plasma-mantine` with Plasma styling for the indicators and controls. The controls use Plasma arrow icons that point left and right, or up and down when `orientation` is `vertical`, including when the orientation is set through the theme. Pass `nextControlIcon` or `previousControlIcon` to replace them.

  The `Carousel.Props`, `Carousel.StylesNames`, `Carousel.CssVariables`, `Carousel.Factory`, `Carousel.ContextValue`, and `Carousel.Slide.Props` type aliases are available, matching the Mantine API.

  To use it, install the optional peer dependencies `@mantine/carousel` and `embla-carousel-react`, and import `@mantine/carousel/styles.layer.css` alongside the other Mantine styles.

  ```tsx
  import { Carousel } from "@coveord/plasma-mantine";

  <Carousel withIndicators>
    <Carousel.Slide>First slide</Carousel.Slide>
    <Carousel.Slide>Second slide</Carousel.Slide>
  </Carousel>;
  ```

- Require `Table.Filter` placeholders to name the fields users can filter by [#4644](https://github.com/coveo/plasma/pull/4644)

## 60.3.1

### Patch Changes

- Add `SliderInput` for labeled slider fields [#4618](https://github.com/coveo/plasma/pull/4618)

  Use `SliderInput` to display a slider with an input label, supporting description, and validation feedback. The existing `Slider` API remains unchanged.

- Add Plasma headers and sticky actions to `Drawer` [#4619](https://github.com/coveo/plasma/pull/4619)

  String titles render with a secondary `Header`. Use `description` and `help` for supporting text and documentation links. `Drawer.Footer` keeps actions at the bottom of the drawer.

## 60.3.0

### Minor Changes

- Document Plasma foundations for AI agents [#4610](https://github.com/coveo/plasma/pull/4610)

  Added a `Foundations` documentation page to `@coveord/plasma-llms` covering the design tokens components build on: color, typography, spacing, radii, shadows, and iconography. It is available as `llms/foundations/Foundations.md`, listed in `llms.txt`, and inlined in `llms-full.txt`.

  The `@coveord/plasma-mcp-server` now exposes a `get_foundations` tool that returns this documentation, and `search_docs` includes foundations in its results.

## 60.2.2

### Patch Changes

- Clear `Table` row selections with Escape [#4591](https://github.com/coveo/plasma/pull/4591)

  Press Escape to clear selected rows when row selection is enabled. Tables with `forceSelection` enabled preserve their selection.

- Distinguish rows unavailable for selection in the Table component [#4601](https://github.com/coveo/plasma/pull/4601)

  Rows rejected by the `enableRowSelection` predicate now appear at 50% opacity, do not display a selection checkbox, and do not trigger `onRowDoubleClick`.

- Allow conditional bulk row selection with `useTable` [#4608](https://github.com/coveo/plasma/pull/4608)

  `enableMultiRowSelection` now accepts a predicate in addition to a boolean. Return `false` for rows that should remain single-selectable but must be excluded from checkboxes, select-all, and Shift-click range selection. These rows are always selected exclusively.

  When multi-row selection is enabled, the selection checkboxes stay hidden until a bulk-eligible row is selected, at which point every checkbox is revealed. Selecting a row rejected by the predicate selects it exclusively, like single selection, without revealing the checkboxes, and the `Table.Header` selected-count control stays hidden while only such rows are selected.

- Select ranges of `Table` rows with Shift-click [#4593](https://github.com/coveo/plasma/pull/4593)

  With multi-row selection enabled, click a row, card, or its checkbox and then Shift-click another selection target to
  select every selectable row between them on the displayed page. Existing selections outside the range are preserved.

## 60.2.1

### Patch Changes

- Prefer MCP tools in Plasma agent guidance [#4586](https://github.com/coveo/plasma/pull/4586)

- Add `readOnly` support to `CodeEditor` [#4588](https://github.com/coveo/plasma/pull/4588)

  The `readOnly` prop prevents users from changing the editor content while displaying it with read-only styling.

- Add component namespace type aliases [#4568](https://github.com/coveo/plasma/pull/4568)

  Components expose type-only `Props`, `StylesNames`, `CssVariables`, and `Factory` aliases for public, resolvable types. Compound component aliases are available only through their parent namespace paths and add no runtime properties.

- Display validation feedback with `RadioCard.error` [#4572](https://github.com/coveo/plasma/pull/4572)

  `RadioCard` now accepts an `error` prop that renders validation feedback below the card, marks it invalid, and adds an error outline when it is unselected. Pass an actionable validation message to `error` when a radio option needs attention.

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

### Patch Changes

- Switched transpiler from swc to tsgo for all packages [#4412](https://github.com/coveo/plasma/pull/4412)

#### Renamed pagination attributes [#4412](https://github.com/coveo/plasma/pull/4412)

Renamed pagination state attributes to match Coveo API standards for pagination (RFC 0002).

- `pageIndex` → `page` (zero-based page index)
- `pageSize` → `perPage` (number of items per page)

This affects `PaginationState`, `TableState.pagination`, and all components that read/write pagination state (`Table.Pagination`, `Table.PerPage`, `Table.Filter`, `Table.Predicate`, `Table.DateRangePicker`).

The URL parameter for items per page also changed from `pageSize` to `perPage`.

##### Migration

```diff
 const store = useTable({
   initialState: {
-    pagination: {pageIndex: 0, pageSize: 25},
+    pagination: {page: 0, perPage: 25},
   },
 });

-store.state.pagination.pageIndex
+store.state.pagination.page

-store.state.pagination.pageSize
+store.state.pagination.perPage
```
