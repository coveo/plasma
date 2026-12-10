# @coveord/plasma-llms

## 60.6.0

### Minor Changes

- Add the Manage resources experience pattern [#4753](https://github.com/coveo/plasma/pull/4753)

  The new `ManageResources` pattern spec describes how users browse, create, manage and delete the resources of one type. It lists the page template each phase uses, when to choose each one, and the six parts of the Manage phase.

- Add the Troubleshooting experience pattern [#4755](https://github.com/coveo/plasma/pull/4755)

  The new `Troubleshooting` pattern spec describes diagnostic tools, where users find one item by its ID or by narrowing a large set with filters, then read everything known about it. It lists the page template each phase uses and when to choose each one. The `ManageResources` spec now links to it.

- Add the List page template to the LLM documentation [#4737](https://github.com/coveo/plasma/pull/4737)

  The List page is the first page template: the page where the user sees every item of one kind, finds one and opens it, or adds a new one. It explains when to use it instead of a Browse page, and which interaction patterns it uses. Agents can read it at `llms/patterns/ListPage.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.

- Add the Form page template to the LLM documentation [#4740](https://github.com/coveo/plasma/pull/4740)

  The Form page is where the user creates an item, or edits one that has no Detail page, with a form on a full page, in one piece or split into steps. It explains when to use a Live editor page, an Edit page or a routed modal instead, and how a form in steps behaves: the footer, what Enter does on each step, validating one step at a time, and where Cancel goes. The Detail page and the Edit page now link to it. Agents can read it at `llms/patterns/FormPage.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.

- Add the Boundaries page template to the LLM documentation [#4748](https://github.com/coveo/plasma/pull/4748)

  The Boundaries page is where the user lands when they cannot continue to the page they wanted: an error, missing access, or a step before entering the product. It shows a short message and one way forward, and explains why an empty list or an empty search result is not a boundaries page. Agents can read it at `llms/patterns/BoundariesPage.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.

- Add the Routed modal pattern to the LLM documentation [#4731](https://github.com/coveo/plasma/pull/4731)

  The pattern explains when to open a routed modal, a modal over a page with its own URL, so it can be linked to and the page stays visible behind it, and when to use a full page instead. Agents can read it at `llms/patterns/RoutedModal.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.

- Add the Browse page template to the LLM documentation [#4749](https://github.com/coveo/plasma/pull/4749)

  The Browse page is where the user searches records the platform produces, such as indexed items, log lines, activity or visits, with filters until they find the one they need. Nothing is created or changed there. It explains when to use a Lookup page or a List page instead. Agents can read it at `llms/patterns/BrowsePage.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.

- Add the Leave with unsaved changes pattern to the LLM documentation [#4760](https://github.com/coveo/plasma/pull/4760)

  The pattern explains how to confirm when a user leaves a form, page or modal with changes they haven't saved: when the prompt appears, its wording ("Discard changes?", "Keep editing", "Close & discard"), that it uses `Prompt.Critical`, and that closing the prompt keeps the user editing. Agents can read it at `llms/patterns/LeaveWithUnsavedChanges.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.

- Add the Tabs and sub-tabs pattern to the LLM documentation [#4729](https://github.com/coveo/plasma/pull/4729)

  The pattern explains how a page splits its content into up to three layers: the page, horizontal tabs, and vertical sub-tabs inside a tab. It covers when to use tabs and sub-tabs, and the rules for their URLs, defaults, and hidden tabs. Agents can read it at `llms/patterns/TabsAndSubTabs.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.

- Add the Edit page template to the LLM documentation [#4739](https://github.com/coveo/plasma/pull/4739)

  The Edit page is the edit counterpart of the Detail page: the same tabs shown as fields, with the side navigation hidden and one footer that saves every tab. It explains when to use a Detail page, a Form page or a Live editor page instead, and which interaction patterns it uses. The Detail page now links to it. Agents can read it at `llms/patterns/EditPage.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.

- Add the Live editor page template to the LLM documentation [#4741](https://github.com/coveo/plasma/pull/4741)

  The Live editor page is where the user edits a rule or a configuration on one side and watches what end users would get change on the other, then saves or publishes it. It explains when to use a Form page or an Edit page instead. Agents can read it at `llms/patterns/LiveEditorPage.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.

- Add specs for five more components [#4769](https://github.com/coveo/plasma/pull/4769)

  Agents and the Plasma MCP server now get guidelines and an API reference for `ColorSwatch`, `Divider`, `List`, `Paper` and `Text`. The `DateRangePicker` spec also documents its `presets`, `rangeCalendarProps`, `startProps` and `endProps` props.

- Add the Detail page template to the LLM documentation [#4738](https://github.com/coveo/plasma/pull/4738)

  The Detail page is where the user reads one item they opened, such as a resource, an end-user interface or the detail behind a number, with tabs when its content falls into groups. It explains when to use an Edit page, a Form page or a List page instead, and which interaction patterns it uses. Agents can read it at `llms/patterns/DetailPage.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.

- Add the Hide or disable an action pattern to the LLM documentation [#4759](https://github.com/coveo/plasma/pull/4759)

  The pattern explains when an action is hidden, disabled with a reason, or shown, based on the user's privileges and the state of what it acts on. It applies the same rule to page headers, empty states, table rows, menus and footers. Agents can read it at `llms/patterns/HideOrDisableAnAction.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.

  The `Button`, `ActionIcon` and `Menu` guidelines now follow it: their disabled examples explain a temporary block instead of a missing permission, and they say to hide actions the user doesn't have the privilege for.

- Add the Lookup page template to the LLM documentation [#4751](https://github.com/coveo/plasma/pull/4751)

  The Lookup page is the landing where the user gives one identifier, such as a search ID or a conversation ID, to see what happened. It sets the rules the result must follow, and explains when to use a Browse page instead. Agents can read it at `llms/patterns/LookupPage.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.

- Add the Manage end-user interfaces experience pattern [#4754](https://github.com/coveo/plasma/pull/4754)

  The new `ManageEndUserInterfaces` pattern spec describes how users build, look after and tune an end-user interface, such as a query pipeline, a listing page or a search page, with rules. It lists the page template each phase uses, when to choose each one, and the six parts of the Manage phase. The `ManageResources` spec now links to it.

### Patch Changes

- Add `Alert` guidelines for when to offer a close button [#4717](https://github.com/coveo/plasma/pull/4717)

- Update the Stepper guidelines for forms in steps [#4756](https://github.com/coveo/plasma/pull/4756)

  The Stepper guidelines now say to hide Previous on the first step, keep values when going back, validate only the current step, and show errors inside the step since the Stepper has no error state. They also say when to confirm with a notification instead of `Stepper.Completed`: when the steps create something on a Form page, the user leaves the page.

- Add LLM documentation for the `DateTimeRangePicker` component [#4746](https://github.com/coveo/plasma/pull/4746)

  `DateTimeRangePicker` now has a file with guidelines and an API reference. It covers ranges that need a time of day, sends date-only ranges to `DatePickerInput` with `type="range"`, and recommends `presets` for recent time windows. The props are listed with their defaults, and the example is a log filter with two presets.

- Add guideline to always use `ActionIcon.Tertiary` for icon actions in `Header.Right` [#4711](https://github.com/coveo/plasma/pull/4711)

- Add LLM documentation for the `Tree` component [#4742](https://github.com/coveo/plasma/pull/4742)

  `Tree` now has a file with usage guidance and an API reference. It says when to use a tree and when to use `Navigation` or `Accordion` instead, and states the wiring a tree needs: `elementProps` spread in `renderNode`, a `data` array with a stable reference, an accessible name, and `checkOnSpace` with `expandOnSpace={false}` when nodes have checkboxes. The example is a field picker with checkboxes and an indeterminate state. The `Accordion` file now points to `Tree` for hierarchical content.

- Add LLM documentation for the `InlineConfirm` component [#4747](https://github.com/coveo/plasma/pull/4747)

  `InlineConfirm` now has a file with guidelines and an API reference. It covers confirming a destructive action on one item in place, and sends bulk actions, and actions whose consequences need explaining, to `Prompt` and undoable ones to a plain `Button`. It states that the root holds the actions of one row or item only and that `InlineConfirm.Prompt` is a direct child, or is rendered by one, with the same `inlineConfirmId` as its target. The props of the root, the target and the prompt are listed with their defaults, and the example shows the actions of a table row.

- Add LLM documentation for the `Combobox` component [#4743](https://github.com/coveo/plasma/pull/4743)

  `Combobox` now has a file with usage guidance and an API reference. It says when to build a custom picker and when to use `Select`, `MultiSelect` or `Popover` instead, and states the wiring a button-opened picker needs: a `store` from `useCombobox`, `targetType="button"` on `Combobox.Target`, and the current value marked `active`. The example is a sort picker opened from a button. The `Select` and `MultiSelect` files now point to `Combobox` for pickers a field cannot express.

- Split every component spec into Guidelines, shared with Storybook, and an API reference [#4728](https://github.com/coveo/plasma/pull/4728)

  Component guidance now has a single source. The usage guidance that each spec and its Storybook page kept separately is merged into the spec's `# Guidelines` section (Overview, When to use, When not to use, Best practices, Content guidelines), which the Storybook Docs page renders. Props, sub-components and code examples move under `# API reference`, unchanged.

  In `llms-full.txt`, both sections now stay nested under their component's heading instead of `API reference` appearing as a sibling of the components.

- Add LLM documentation for the `Popover` component [#4744](https://github.com/coveo/plasma/pull/4744)

  `Popover` now has a file with usage guidance and an API reference. It says when to use a popover and when to use `Tooltip`, `ContextualHelp`, `Select`, `Combobox`, `Menu` or `Prompt` instead, and states what an interactive popover needs: a `Button` or `ActionIcon` target, `trapFocus` when the dropdown holds inputs or buttons, and no portal for the dropdown of an input inside it (`comboboxProps` on `Select`, `MultiSelect`, `Autocomplete` and `TagsInput`, `popoverProps` on the date pickers and `TimePicker`). It also notes that Escape closes the popover only when focus is inside it. The example is a filter panel opened from a toolbar button that applies each change at once. The `Select` file gains the same rule about popovers, and the `ContextualHelp`, `Menu`, `Prompt` and `Modal` files now point to `Popover`. The disabled tooltip in the `Menu` example no longer uses "MUST" in its copy.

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
