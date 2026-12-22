# @coveord/plasma-mantine

## 61.8.0

### Minor Changes

- Show `DataList` labels in bold to match the Plasma design, and require Mantine 9.4 or later [#4761](https://github.com/coveo/plasma/pull/4761)

  The Plasma theme now sets `DataList.ItemLabel` to the Plasma bold weight at every size. Labels stay dimmed, and the defaults are unchanged. In the vertical orientation, labels and values are now 4px apart. `DataList` is now listed in `@coveord/plasma-mantine/components.json` as a Plasma component.

  `DataList` first shipped in Mantine 9.4.0, so the `@mantine/*` peer dependencies now start at `^9.4.0`. Upgrade your Mantine packages to 9.4 or later before you upgrade Plasma.

- Add `CopyToClipboard.Menu` to copy one of several values from a single button [#4763](https://github.com/coveo/plasma/pull/4763)

  `CopyToClipboard.Menu` renders the `CopyToClipboard` button as a menu trigger. Its dropdown opens at `bottom-start` with one `CopyToClipboard.MenuItem` per value, such as a source's name and ID. Clicking an item copies its `value`, and the button shows the copied state for 2 seconds with that item's `tooltipLabelCopied`, such as **Source ID copied**. Clicks and double clicks on the menu don't reach parent elements, so it can sit in a selectable `Table` row without changing or clearing the selection.

  Once copied, `CopyToClipboard` and `CopyToClipboard.Menu` now show the copy-check icon in the `success` color without a hover background, as in the Plasma design. The existing `CopyToClipboard` props are unchanged.

- Style `RangeSlider` as `Slider` [#4765](https://github.com/coveo/plasma/pull/4765)

  `RangeSlider` now uses the `Slider` styles, so its track is the same light gray. It is listed in `@coveord/plasma-mantine/components.json` as a Plasma component, which changes how tools that read the manifest count its usage.

- Render `Tree` rows with the Plasma design and add the `withCheckbox` and `renderIcon` props [#4762](https://github.com/coveo/plasma/pull/4762)

  `Tree` now renders each row like the options of `Select` and the items of `Menu`: 32px high, with a hover background, a primary light background when selected, and a chevron on the nodes that have children. The connecting lines of `withLines` are centered on the taller rows. A `renderNode` you pass still replaces the Plasma row; spread `elementProps` on it to keep the row styles.

  Set `withCheckbox` to show a checkbox in each row, bound to the checked state of the tree controller, and `renderIcon` to show a leading icon. Disable a node with `nodeProps: {disabled: true}` in its data: the row shows the disabled color, users can't select or check it with a click, the keyboard or a range selection, and checking its parent leaves it as it is. Your own calls on the `useTree` controller, such as `checkAllNodes`, still apply to it. With `withCheckbox`, each tree item exposes `aria-checked`, and the Space key checks the focused node instead of expanding it. `Tree` is now listed in `@coveord/plasma-mantine/components.json` as a Plasma component.

  ```tsx
  <Tree
    data={data}
    withCheckbox
    renderIcon={({ hasChildren }) =>
      hasChildren ? <IconFolder size={16} /> : <IconFile size={16} />
    }
  />
  ```

## 61.7.0

### Minor Changes

- Add an optional `upload` prop to `CodeEditor` [#4719](https://github.com/coveo/plasma/pull/4719)

  Renders an upload button that replaces the editor value with the file content. Configure it with `upload.accept`, `upload.label`, `upload.onUpload` and `upload.onError`.

  ```tsx
  <CodeEditor
    language="json"
    value={value}
    onChange={setValue}
    upload={{ onUpload: (file) => track(file.name) }}
  />
  ```

- Add `@coveord/plasma-mantine/components.json`, the list of Plasma components [#4768](https://github.com/coveo/plasma/pull/4768)

  Lists the components Plasma has its own code or theme entry for, so usage tools can tell them apart from plain Mantine ones.

  ```ts
  import manifest from '@coveord/plasma-mantine/components.json' with {type: 'json'};
  ```

### Patch Changes

- Fix `CodeEditor` highlighting not updating when `language` changes, and update `monaco-editor` to 0.58.0 to fix DOMPurify XSS vulnerabilities [#4719](https://github.com/coveo/plasma/pull/4719), [#4710](https://github.com/coveo/plasma/pull/4710)

- Center the `Button` loading spinner when the user prefers reduced motion [#4705](https://github.com/coveo/plasma/pull/4705)

- Notifications can no longer be dragged or swiped sideways to dismiss them [#4702](https://github.com/coveo/plasma/pull/4702)

  To restore the previous behavior, pass `allowDragDismiss` or `allowScrollDismiss` to `<Notifications>`.

- Fix `Table` click outside when `additionalRootNodes` contains `null` [#4713](https://github.com/coveo/plasma/pull/4713)

## 61.6.2

### Patch Changes

- Keep `Table` row selection when Escape is pressed inside a modal or open dropdown above the table [#4689](https://github.com/coveo/plasma/pull/4689)

- Update the `CopyToClipboard` icons to match the Plasma Figma library [#4690](https://github.com/coveo/plasma/pull/4690)

  The button now shows the copy icon, and the copied state shows the copy check icon, instead of the clipboard icons.

## 61.6.1

### Patch Changes

- `Carousel` default previous and next controls now use chevron icons instead of arrows [#4681](https://github.com/coveo/plasma/pull/4681)

## 61.6.0

### Minor Changes

- Open `Anchor` links to another origin in a new tab [#4673](https://github.com/coveo/plasma/pull/4673)

  When its `href` points to another origin than the current page, `Anchor` now opens it in a new tab with `rel="noopener noreferrer"`. Relative and same-origin links still open in the same tab. Pass `target` or `rel` explicitly to override this behavior.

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

- Add `Anchor.External` for links that leave the application [#4645](https://github.com/coveo/plasma/pull/4645)

  `Anchor.External` opens its destination in a new tab with `rel="noopener noreferrer"`, renders an external link icon after the content, and tells screen reader users that the link opens in a new tab. Translate the announcement with `newTabLabel`.

  ```tsx
  <Anchor.External href="https://docs.coveo.com">
    Coveo documentation
  </Anchor.External>
  ```

### Patch Changes

- Vertically center `Collection` item content [#4671](https://github.com/coveo/plasma/pull/4671)

- `Notification` title no longer shows a hover background, so it no longer looks interactive [#4675](https://github.com/coveo/plasma/pull/4675)

## 61.5.0

### Minor Changes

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

- Deprecate `Header.BreadcrumbText` [#4648](https://github.com/coveo/plasma/pull/4648)

  Every breadcrumb item should be a link. Use `Header.BreadcrumbAnchor` for each ancestor page, and leave the current page out of the trail, since the header title already shows it. `Header.BreadcrumbText` still works and will be removed in the next major version.

### Patch Changes

- Remove the extra vertical padding around `SegmentedControl` and other `radiogroup` elements [#4655](https://github.com/coveo/plasma/pull/4655)

- Stop `CodeEditor` from pulling `monaco-editor` into the initial bundle of consuming apps [#4649](https://github.com/coveo/plasma/pull/4649)

- Use the default border color on `Card.Section` when `withBorder` is set [#4652](https://github.com/coveo/plasma/pull/4652)

- Style hover, active, highlighted and disabled states on every `Combobox.Option`, not only `Select` [#4643](https://github.com/coveo/plasma/pull/4643)

- Stop read-only `Collection` rows with `columns` from reserving space for the remove button, [#4656](https://github.com/coveo/plasma/pull/4656)

  so they line up with the header

## 61.4.0

### Minor Changes

- Add `footer` and toggle options to `Navigation.SideBar`, and `disabled` to `Navigation.Toggle` [#4634](https://github.com/coveo/plasma/pull/4634)

  `Navigation.SideBar` accepts a `footer` that stays pinned below the scrollable links, `withToggle={false}` to remove the collapse toggle, and `toggleProps` to customize it, for example `toggleProps={{disabled: true}}` to keep it visible while preventing the sidebar from being collapsed or expanded.

  `Navigation.Toggle` now also responds to clicks anywhere in its strip along the sidebar edge, not only on the chevron button.

  ```tsx
  <Navigation.SideBar
    header={<Logo />}
    footer={<SettingsLink />}
    toggleProps={{ disabled: isLocked }}
  >
    {links}
  </Navigation.SideBar>
  ```

- Add `SliderInput` for labeled slider fields [#4618](https://github.com/coveo/plasma/pull/4618)

  Use `SliderInput` to display a slider with an input label, supporting description, and validation feedback. The existing `Slider` API remains unchanged.

- Add Plasma headers and sticky actions to `Drawer` [#4619](https://github.com/coveo/plasma/pull/4619)

  String titles render with a secondary `Header`. Use `description` and `help` for supporting text and documentation links. `Drawer.Footer` keeps actions at the bottom of the drawer.

### Patch Changes

- Refine `Collection` spacing and alignment of the drag handle and remove button [#4631](https://github.com/coveo/plasma/pull/4631)

  Drag handles and remove buttons are now 36px tall and aligned with the top of the item inputs, so they stay in place when a field displays an error message. Items that can't be removed reserve the same 36px so their fields stay aligned with removable ones. The default `gap` between items is reduced from `md` to `sm`, and the legacy children pattern uses a tighter padding around its items. Pass `gap="md"` to keep the previous spacing.

- Respect reduced motion [#4628](https://github.com/coveo/plasma/pull/4628)

  `Plasmantine` now sets `respectReducedMotion: true`. When the user prefers reduced motion, `Collapse`, `Accordion`, and `Transition` can take Mantine's synchronous, animation-free path instead of running their `requestAnimationFrame`-driven timers. For this to take effect in your test environment, your `matchMedia` mock needs to return `true` for the `(prefers-reduced-motion: reduce)` query; setting that up removes a common source of animation-timing flakiness in tests.

- Update the `CodeEditor` layout and colors [#4638](https://github.com/coveo/plasma/pull/4638)

  Place the label above the editor and move the editor actions into a dedicated toolbar.

- Fix `Checkbox` label spacing to use the default inline input offset [#4622](https://github.com/coveo/plasma/pull/4622)

## 61.3.2

### Patch Changes

- Fix `CodeEditor` find widget buttons being unclickable due to tooltip flickering [#4611](https://github.com/coveo/plasma/pull/4611)

## 61.3.1

### Patch Changes

- Maintain compatibility with updated build dependencies [#4535](https://github.com/coveo/plasma/pull/4535)

- Fix `Table` rendering every row at 50% opacity when `enableRowSelection` is `false` [#4612](https://github.com/coveo/plasma/pull/4612)

  The reduced opacity is now reserved for rows rejected by an `enableRowSelection` predicate. A `Table` with selection disabled through the boolean `false` value renders its rows at full opacity.

- Updated dependencies [[`e1881a3`](https://github.com/coveo/plasma/commit/e1881a3d19b83db28604b97fd914e0a9c819455f)]:
  - @coveord/plasma-tokens@60.0.2
  - @coveord/plasma-react-icons@60.0.1

## 61.3.0

### Minor Changes

- Clear `Table` row selections with Escape [#4591](https://github.com/coveo/plasma/pull/4591)

  Press Escape to clear selected rows when row selection is enabled. Tables with `forceSelection` enabled preserve their selection.

- Improve `Table` row-selection controls [#4590](https://github.com/coveo/plasma/pull/4590)

  `Table` row and card layouts now share consistent row-selection checkbox behavior. Forced selections cannot be
  cleared through a checkbox, row checkboxes remain hidden until their row is hovered, focused, or selected, and the
  row-selection column uses less horizontal space.

- Allow conditional bulk row selection with `useTable` [#4608](https://github.com/coveo/plasma/pull/4608)

  `enableMultiRowSelection` now accepts a predicate in addition to a boolean. Return `false` for rows that should remain single-selectable but must be excluded from checkboxes, select-all, and Shift-click range selection. These rows are always selected exclusively.

  When multi-row selection is enabled, the selection checkboxes stay hidden until a bulk-eligible row is selected, at which point every checkbox is revealed. Selecting a row rejected by the predicate selects it exclusively, like single selection, without revealing the checkboxes, and the `Table.Header` selected-count control stays hidden while only such rows are selected.

- Allow conditional row selection with `useTable` [#4597](https://github.com/coveo/plasma/pull/4597)

  `enableRowSelection` now accepts a predicate in addition to a boolean. Return `false` for rows that users must not be able to select. Rejected rows are skipped by row and card interactions, checkboxes, select-all, and Shift-click range selection.

- Select ranges of `Table` rows with Shift-click [#4593](https://github.com/coveo/plasma/pull/4593)

  With multi-row selection enabled, click a row, card, or its checkbox and then Shift-click another selection target to
  select every selectable row between them on the displayed page. Existing selections outside the range are preserved.

### Patch Changes

- Distinguish rows unavailable for selection in the Table component [#4601](https://github.com/coveo/plasma/pull/4601)

  Rows rejected by the `enableRowSelection` predicate now appear at 50% opacity, do not display a selection checkbox, and do not trigger `onRowDoubleClick`.

- Let horizontal `Collection` rows inherit their container background [#4599](https://github.com/coveo/plasma/pull/4599)

- Publish source maps with embedded TypeScript sources [#4604](https://github.com/coveo/plasma/pull/4604)
- Updated dependencies [[`adb7ac2`](https://github.com/coveo/plasma/commit/adb7ac2e05eefdace63be0188e510aca07e098bf)]:
  - @coveord/plasma-react-icons@60.0.1
  - @coveord/plasma-tokens@60.0.1

## 61.2.0

### Minor Changes

- Add the `MantineTable` component export [#4585](https://github.com/coveo/plasma/pull/4585)

  Import `MantineTable` to use Mantine's table component when the Plasma `Table` component is not appropriate.

- Add `readOnly` support to `CodeEditor` [#4588](https://github.com/coveo/plasma/pull/4588)

  The `readOnly` prop prevents users from changing the editor content while displaying it with read-only styling.

- Add component namespace type aliases [#4568](https://github.com/coveo/plasma/pull/4568)

  Components expose type-only `Props`, `StylesNames`, `CssVariables`, and `Factory` aliases for public, resolvable types. Compound component aliases are available only through their parent namespace paths and add no runtime properties.

- Display validation feedback with `RadioCard.error` [#4572](https://github.com/coveo/plasma/pull/4572)

  `RadioCard` now accepts an `error` prop that renders validation feedback below the card, marks it invalid, and adds an error outline when it is unselected. Pass an actionable validation message to `error` when a radio option needs attention.

### Patch Changes

- Add missing `Table` exports [#4565](https://github.com/coveo/plasma/pull/4565)

  Some `Table` interfaces were missing from the public API. This commit adds them and exports them from `@coveord/plasma-mantine` for external use.

- Fix `Table` column types for inferred cell values [#4584](https://github.com/coveo/plasma/pull/4584)

- Restore read-only Checkbox styling [#4579](https://github.com/coveo/plasma/pull/4579)

  Correct styling for read-only Checkbox inputs so they receive the appropriate read-only appearance.

## 61.1.0

### Minor Changes

- Add `Navigation` component for collapsible sidebar navigation [#4491](https://github.com/coveo/plasma/pull/4491)

  The `Navigation` compound component provides a collapsible sidebar navigation system. `Navigation.SideBar` wraps Mantine's `AppShell.Navbar` with a scrollable content area and a built-in toggle. `Navigation.Section` renders a collapsible group of links that automatically hides when empty. `Navigation.Link` supports nesting levels, badges, and custom router components. `Navigation.Toggle` provides a chevron button to collapse or expand the sidebar. `Navigation.Badge` displays a status badge (Beta, WIP, or New) on links.

  The `useNavigation()` hook exposes `collapsed` state and `toggleCollapsed` for integrating with `AppShell`.

- Add `Table.Toolbar` sub-component for rendering filters outside the header grid [#4481](https://github.com/coveo/plasma/pull/4481)

  `Table.Toolbar` is a new opt-in container that renders above the table. Place `Table.Filter`, `Table.Predicate`, or `Table.DateRangePicker` inside it to display them outside the `Table.Header`. Components inside the toolbar skip the `Grid.Col` wrapper and render as plain flex items instead.

  The toolbar accepts standard Box props and supports `renderRoot` and `className` for full customization. Existing tables are unaffected — the toolbar is entirely additive.

### Patch Changes

- Improve `Table` row click interactions for selection and expand/collapse [#4554](https://github.com/coveo/plasma/pull/4554)

  Clicking anywhere on a `Table` row now consistently toggles selection in both single-select and multi-select modes. Previously, only single-select rows responded to row clicks while multi-select mode required clicking the checkbox directly.

  Rows with expandable content no longer expand or collapse on row click regardless of selection mode. Users must click the dedicated toggle icon to expand or collapse a row. This prevents accidental expansion when the intent is to select.

  When `enableRowSelection` is `false`, the user can no longer change the selection. With `enableMultiRowSelection: true`, existing selected rows are still shown with read-only checkboxes, while the checkboxes are hidden entirely when nothing is selected.

## 61.0.2

### Patch Changes

- Fix `CodeEditor` crashing when hidden and shown again by React's `Activity` [#4550](https://github.com/coveo/plasma/pull/4550)

  When a `CodeEditor` was placed inside a component that hides inactive content with React's `Activity` (such as `Tabs`, `Collapse`, or `Accordion` with `keepMountedMode="activity"`), switching away and back disposed the underlying Monaco editor and left it in a broken state. The editor now recreates itself when it is disposed while still mounted, so it keeps working across visibility changes.

## 61.0.1

### Patch Changes

- Publish the `dist` folder by declaring it in the package `files` field

  Newer pnpm versions honor the repository `.gitignore` when packing, which excluded the gitignored `dist` folder from the published tarball and caused `publint` to fail during release. Declaring `files: ["dist"]` (matching the other Plasma packages) ensures the built output is included. [#4543](https://github.com/coveo/plasma/pull/4543)

## 61.0.0

### Major Changes

#### Upgrade to Mantine 9 [#4528](https://github.com/coveo/plasma/pull/4528)

All `@mantine/*` peer dependencies now require `^9.0.0`, and `react`/`react-dom` now require `>= 19.2.0 < 20.0.0`.

##### Migration

###### Peer dependencies

- Upgrade all `@mantine/*` packages to `^9.0.0`.
- Upgrade `react` and `react-dom` to `>= 19.2.0 < 20.0.0`.

###### ChildForm

The `in` prop is now `expanded` (inherited from Mantine's `Collapse` component):

```diff
-<ChildForm in={true} title="Settings">
+<ChildForm expanded={true} title="Settings">
```

###### Upstream changes

For the full list of Mantine 9 breaking changes (renamed props, hook changes, etc.), see the [Mantine 8.x → 9.x migration guide](https://mantine.dev/guides/8x-to-9x/).

#### Remove the `info` variant from `StatusToken` and make `variant` required [#4528](https://github.com/coveo/plasma/pull/4528)

The `variant` prop no longer defaults to `info` — it is now required.

##### Migration

1. **If you used the `info` variant**, replace it with the variant that best matches your intent (e.g., `waiting` or `disabled`).
2. **If you relied on the default variant**, explicitly pass `variant="success"` to every `<StatusToken />` that did not already specify one.

```diff
- <StatusToken />
+ <StatusToken variant="success" />

- <StatusToken variant="info" />
+ <StatusToken variant="waiting" />
```

#### Remove the `borderTop` prop on `Table.Header` [#4528](https://github.com/coveo/plasma/pull/4528)

The table border is now handled automatically, so the prop is no longer needed.

##### Migration

Remove `borderTop` from any `Table.Header` usage:

```diff
- <Table.Header borderTop>
+ <Table.Header>
```

### Minor Changes

- Add `Table.Layouts.Cards` — a card-based layout for the Table component

  The new layout renders table data as a responsive grid of cards instead of rows. It supports single and multi-row selection (with a "Select all" checkbox), double-click handling, and integrates with the existing Table store (`forceSelection`, `enableMultiRowSelection`). Collapsible row content is intentionally excluded from this layout.

  Also extracts `TableSelectAllCheckbox` into a shared component reused by both the row layout selectable column and the card layout header. [#4493](https://github.com/coveo/plasma/pull/4493)

- Add `Table.Cell` for controlling text overflow in table cells

  Supports single-line ellipsis (default), multi-line clamping with `lineClamp`, word wrapping with `wrap`, and an expandable "Show more"/"Show less" toggle with `expandable`. [#4499](https://github.com/coveo/plasma/pull/4499)

### Patch Changes

- Hide `Table.Pagination` and `Table.PerPage` when there is nothing to paginate

  `Table.Pagination` is now hidden when there is only one page or fewer. `Table.PerPage` is now hidden when the total number of rows is smaller than or equal to the smallest page size option. [#4520](https://github.com/coveo/plasma/pull/4520)

- Fix table header inner grid min height [#4528](https://github.com/coveo/plasma/pull/4528)

- Set `keepMountedMode: 'display-none'` as the default for Tabs in the Plasma theme

  Mantine's default (`'activity'`) hides inactive panels using React's `Activity` component. This caused unexpected rendering issues in components that don't handle being suspended/hidden well, such as code editors: switching away from and back to a tab could leave the editor in a broken or stale state. Defaulting to `'display-none'` avoids this by hiding inactive panels with `display: none` styles instead, while still keeping their content mounted. [#4528](https://github.com/coveo/plasma/pull/4528)

## 60.0.1

### Patch Changes

- Fixed CSS cascade ordering in production builds by setting sideEffects to true [#4505](https://github.com/coveo/plasma/pull/4505)

## 60.0.0

### Major Changes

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
