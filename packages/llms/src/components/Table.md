---
name: Table
description: Structured data view with optional filtering, pagination, selection, row actions, and alternate layouts.
---

# Guidelines

## Overview

`Table` helps users scan and compare records across consistent columns, then narrow or act on those records. It suits operational views where users inspect many records and act on one or more of them.

Its store coordinates table state with filters, sorting, pagination, selection, expansion, and layout controls.

## When to use

- Users need to compare several fields across many records.
- Users need filtering, pagination, selection, row actions, or expandable details.
- A view needs coordinated empty, loading, and pagination states.

## When not to use

- For a progression over time, use a chart from `@mantine/charts`.
- For editable repeated form items, use `Collection`.
- For a few simple items that do not need column comparison, use text or cards.
- For a small table whose entries are static and known in advance, use `MantineTable`, Mantine's simple compound table, exported by `@coveord/plasma-mantine`.
- If the layout would hide the most important information among many columns, rethink which fields to show.
- Never use a table only to arrange page content.

## Best practices

- Keep the default `normal` density. Use `density="compact"` for dense data where users scan many rows, and `density="large"` when cells hold a label with a description.
- In `compact` density, keep every cell to a single line. In `normal` and `large` density, keep cell content to two lines at most. Wrap text in `Table.Cell`: it shows as many lines as the density allows, truncates the rest with an ellipsis, and shows the full text in a tooltip.
- Provide a stable `getRowId` when rows can be selected or reordered.
- Pass `data={null}` for the initial load, then use `loading` for later refreshes.
- Keep essential record identity in visible columns and use expansion for supporting detail.
- Place item-specific actions in the row actions menu, and table-wide actions in the toolbar or footer.
- When users can select several rows, a bar at the bottom of the viewport shows the actions that apply to all of them. Show the two or three most used ones as buttons and leave the others in its overflow menu.
- Leave out of the bar the actions that only make sense for one row, such as **Edit**, when several rows are selected.
- Clear the selection after a bulk action that removes the rows.
- Order the row actions from most to least used, and group related ones when the menu holds more than a few.
- Put a destructive action in the `$$destructive` group: it is red, last in the menu of a row, and a button in the bar. Ask for confirmation in a dialog when users cannot undo it.
- Hide the actions a user doesn't have the privilege for. A row without any action doesn't show the menu button.
- Place filters inside `Table.Toolbar`. The text filter always sits on the left, and the other controls sit on the right in the order you add them. Use `Facet` or the table filter sub-components when users need to narrow data.
- Place `Table.ResultsRange`, `Table.LastUpdated`, `Table.Pagination`, and `Table.PerPage` inside `Table.Footer`. The footer shows the range and last update on the left, pagination in the center, and per page on the right, and stays pinned to the bottom of the scroll area.
- When selection is enabled, users can press Escape to clear it unless selection is forced.

## Content guidelines

- Keep column headers short and specific.
- Distinguish between no available data and no matching results in empty states.
- Label row actions with clear verbs and state destructive consequences.
- Label action groups with a short noun, such as **Content** or **Configuration**.
- Use familiar terms for filter labels and values.
- Make the `Table.Filter` placeholder name the fields users can filter by, such as **Filter by name or email**, instead of the generic **Search by any field**.

# API reference

## States

Important states include:

- initially loading with `data={null}`
- loaded with rows
- empty or no matching data
- selected rows
- expanded rows
- paginated data
- filtered data

## Interaction notes

- `enableRowSelection` MAY be a predicate when only some rows should be selectable. Rows rejected by the predicate are displayed at 50% opacity, do not render a selection checkbox, cannot be selected through their surface, do not trigger `onRowDoubleClick`, and are skipped by select-all and range selection.
- `enableMultiRowSelection` MAY be a predicate when some rows should only support single selection. Rows rejected by the predicate do not render a selection checkbox and are skipped by select-all and range selection, but remain selectable through their surface and continue to trigger `onRowDoubleClick`. Selecting one clears the current selection, and selecting another row afterward clears the single-select-only row.
- When multi-row selection is enabled, the selection checkboxes stay hidden until a bulk-eligible row is selected; selecting one reveals every checkbox. Selecting a row rejected by the `enableMultiRowSelection` predicate selects it exclusively (like single selection) without revealing the checkboxes or the bulk actions bar.
- When multi-row selection is enabled, users MAY click a row, card, or its checkbox and then Shift-click another selection target to select all selectable rows between them on the displayed page. Existing selections outside the range are preserved.
- When multi-row selection is enabled, the bulk actions bar opens as soon as a bulk-eligible row is selected, whether or not `getRowActions` is set. It stays open across pages and while the table is loading. See [Bulk actions](#bulk-actions).
- Rows highlight on hover, except rows rejected by the `enableRowSelection` predicate. In the rows layout, selected rows keep a gray background, with or without a selection checkbox.
- Expanded content renders below its row on a gray background, and the row and its content share one bottom border.
- Sortable column headers show the sort icon after the label: a double arrow when unsorted, an up arrow when ascending, and a down arrow when descending.
- In the rows layout, `Table.Cell` follows the table density: it shows 1 line in `compact` and up to 2 lines in `normal` and `large`, then truncates with an ellipsis. It has no `lineClamp` prop. An `expandable` cell shows 1 line of text in `normal` and `large`, because its **Show more** toggle takes the second line. In `compact`, `expandable` is ignored and the cell shows a single line with an ellipsis. In the card layout and outside of a `Table`, the density doesn't apply: the cell shows a single line, and an `expandable` cell collapses to 2 lines.

## Props

> Extends: `BoxProps & StylesApiProps<TableFactory>`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`store`** `TableStore<TData>` · required · default: `undefined` — You MUST pass the table store returned by `useTable`.
**`data`** `TData[] | null` · required · default: `undefined` — Data to display in the table. You MUST use `null` when the table is initially loading.
**`getRowId`** `CoreOptions<TData>['getRowId']` · optional · default: `undefined` — Defines how each row is uniquely identified. You SHOULD specify this prop with an ID that makes sense.
**`getRowAttributes`** `(datum: TData, index: number, row: Row<TData>) => Record<string, unknown>` · optional · default: `undefined` — HTML attributes MAY be defined for each row with this prop.
**`getRowExpandedContent`** `(datum: TData, index: number, row: Row<TData>) => ReactNode` · optional · default: `undefined` — Function that generates the expandable content of a row. You MUST return `null` for rows that do not need to be expandable.
**`getRowActions`** `(data: TData[]) => TableAction[]` · optional · default: `undefined` — Function that generates the actions of the rows it receives. It is called with an array containing a single row for the row actions menu, and with every selected row for the bulk actions bar, so it MUST support several rows when multi-row selection is enabled. The array is never empty. You MUST return an empty array when there are no actions. See [Row actions](#row-actions) and [Bulk actions](#bulk-actions).
**`columns`** `Array<ColumnDef<TData>>` · required · default: `undefined` — Columns to display in the table. This prop MUST define the rendered columns.
**`layouts`** `TableLayout[]` · optional · default: `[Table.Layouts.Rows]` — Available layouts. This prop MAY be used to expose layout switching.
**`layoutProps`** `{onRowDoubleClick?: (selectedRow: TData, index: number, row: Row<TData>) => void} & Record<string, unknown>` · optional · default: `{}` — Props passed down to the active layout Header and Body components.
**`loading`** `boolean` · optional · default: `false` — Whether the table is loading or not. This prop MAY be used to show loading states.
**`density`** `'compact' | 'normal' | 'large'` · optional · default: `'normal'` — Row density. `compact` renders 40px rows for dense, single-line data. `normal` renders 56px rows. `large` renders 72px rows, for cells with a label and a description. Cell content is vertically centered in every density. Density only applies to the rows layout.
**`children`** `ReactNode` · optional · default: `undefined` — Children can include sub-components like `Table.Toolbar`, `Table.Footer`, and `Table.NoData`. `Table.ResultsRange`, `Table.LastUpdated`, `Table.Pagination`, and `Table.PerPage` MUST be placed inside `Table.Footer`. Filter controls (`Table.Filter`, `Table.Predicate`, `Table.DateRangePicker`) MUST be placed inside `Table.Toolbar`.
**`additionalRootNodes`** `Array<HTMLElement | null | undefined>` · optional · default: `[]` — Nodes that are considered inside the table. Rows normally get unselected when clicking outside the table, but the component can have difficulty guessing what is inside or outside, for example when using modals. You MAY use this prop to force the table to consider some nodes to be inside the table. `null` and `undefined` entries (for example the ref of an unmounted modal) are ignored.
**`options`** `Omit<Partial<TableOptions<TData>>, 'initialState' | 'data' | 'columns' | 'manualPagination' | 'enableMultiRowSelection' | 'getRowId' | 'getRowCanExpand' | 'enableRowSelection' | 'onRowSelectionChange'>` · optional · default: `{}` — Additional options MAY be passed to the table with this prop.

## `useTable` row selection options

**`enableRowSelection`** `boolean | ((row: Row<TData>) => boolean)` · optional · default: `true`: Whether rows can be selected, or a predicate that determines whether each row can be selected. Rows rejected by the predicate are displayed at 50% opacity and do not render a selection checkbox. Selection is temporarily disabled while `Table` is loading.
**`enableMultiRowSelection`** `boolean | ((row: Row<TData>) => boolean)` · optional · default: `false`: Whether multiple rows can be selected at the same time, or a predicate that determines whether each row can be bulk selected. Rows rejected by the predicate remain single-selectable and are excluded from selection checkboxes, select-all, and range selection. Selection checkboxes stay hidden until a bulk-eligible row is selected; selecting a rejected row selects it exclusively without revealing them.
**`forceSelection`** `boolean` · optional · default: `false`: Forces the user to always have one row selected. When activating that setting, a good practice is to have a row already selected in the initial state.

## Sub-components

Plasma provides pre-configured sub-components as convenience wrappers. You SHOULD use these over setting props manually.

- `Table.AccordionColumn`
- `Table.ActionsColumn`
- `Table.ActionItem`
- `Table.CollapsibleColumn`
- `Table.DateRangePicker`
- `Table.Filter`
- `Table.Footer`
- `Table.LastUpdated`
- `Table.Layouts`
- `Table.Loading`
- `Table.NoData`
- `Table.Pagination`
- `Table.PerPage`
- `Table.Predicate`
- `Table.ResultsRange`
- `Table.Toolbar`

### Row actions

When `getRowActions` is set, `Table` adds a `•••` button that opens the actions of the row in a `Menu`: at the end of each row in the rows layout, in the top right corner of each card in the cards layout. You do not need to add `Table.ActionsColumn` to the `columns`, except to display the column selector of the `rowConfigurable` option in a table without row actions. When it is already in the `columns`, `Table` does not add a second one.

Each `TableAction` has two fields:

**`group`** `string` · required: Group of the action. Actions with the same `group` are displayed together, and groups are separated by a divider. The string is displayed as the group label when the menu has more than one group. Groups starting with `$$` have no label. `$$primary` is reserved for the primary actions: they are displayed first in the menu of a row, and as buttons in the bulk actions bar. `$$destructive` is reserved for the destructive actions: they are displayed in red, last in the menu of a row, and as buttons after the primary ones in the bulk actions bar. Other groups are displayed between the two, in the order given.
**`component`** `ReactNode` · required: A `Table.ActionItem`, or a `Menu.Sub` containing `Table.ActionItem` elements. It MUST have a `key`.

- `Table.ActionItem` accepts the props of `Menu.Item`, such as `leftSection`, `disabled` and `disabledTooltip`. Destructive actions MUST be in the `$$destructive` group. The `color` prop replaces the color of the group.
- `Menu.Sub` MUST set `floatingStrategy="fixed"`, because a long menu scrolls and would clip the sub menu.
- An action component MAY render nothing. The `•••` button is hidden when no action renders.
- Every action MUST render a `Table.ActionItem` or a `Menu.Sub`. The `•••` button stays hidden when a row only has other elements, such as a `Button`. Confirmations MUST open in a dialog, not replace the action in the menu.
- Opening the menu or triggering an action neither changes the selection nor calls `onRowDoubleClick`. The selected row can be another row, so a dialog opened by an action MUST use the rows received by `getRowActions`, kept in state, and MUST NOT read `store.getSelectedRow()` or `store.getSelectedRows()`.
- Rows rejected by the `enableRowSelection` predicate still display their actions. Return an empty array to hide them.

```tsx
<Table
    store={store}
    columns={columns}
    data={data}
    getRowActions={([source]) => [
        {
            group: 'Source',
            component: (
                <Table.ActionItem key="edit" onClick={() => edit(source)}>
                    Edit
                </Table.ActionItem>
            ),
        },
        {
            group: 'Content',
            component: (
                <Table.ActionItem key="rebuild" onClick={() => rebuild(source)}>
                    Rebuild
                </Table.ActionItem>
            ),
        },
        {
            group: '$$openIn',
            component: (
                <Menu.Sub key="open" floatingStrategy="fixed">
                    <Menu.Sub.Target>
                        <Menu.Sub.Item>Open in</Menu.Sub.Item>
                    </Menu.Sub.Target>
                    <Menu.Sub.Dropdown>
                        <Table.ActionItem onClick={() => openLogs(source)}>Log Browser</Table.ActionItem>
                    </Menu.Sub.Dropdown>
                </Menu.Sub>
            ),
        },
        {
            group: '$$destructive',
            component: (
                <Table.ActionItem key="delete" onClick={() => confirmDelete(source)}>
                    Delete
                </Table.ActionItem>
            ),
        },
    ]}
/>
```

### Bulk actions

When `enableMultiRowSelection` is set, selecting rows opens an `ActionBar` at the bottom of the viewport, above a sticky `Table.Footer`. It works the same in every layout and you MUST NOT render your own. It shows, in order:

- the number of selected rows, on all pages
- **Select all**, which adds every bulk-eligible row of the current page to the selection
- the `$$primary` actions returned by `getRowActions(selectedRows)`, as buttons
- the `$$destructive` actions, as destructive buttons
- a `•••` menu with the actions of the other groups, hidden when none renders
- a button that clears the selection, unless `forceSelection` is set

`getRowActions` cannot tell the bar from the menu when a single row is selected: both show the same actions. Use the length of the array to leave out the actions that only support one row, and to choose which ones are buttons.

- A `$$primary` or `$$destructive` action SHOULD be a `Table.ActionItem`. A `Menu.Sub` given directly as the `component` goes in the `•••` menu instead. A component that wraps a `Menu.Sub` MUST NOT be in either group.
- Triggering an action does not change the selection. After an action that removes the rows, you MUST call `store.clearRowSelection()`, because `Table` cannot tell a removed row from a row on another page.
- Bulk actions of a server-paginated table receive the rows as they were when their page was last displayed.
- Rows rejected by the `enableMultiRowSelection` predicate never open the bar.
- The `enableRowSelection` and `enableMultiRowSelection` predicates are also called with the selected rows of the other pages. They MUST only rely on the `id` and `original` of the row, because its `index` is unknown there. Rows preselected with `initialState.rowSelection` MUST contain the fields the predicates read.
- In a `Modal` or a `Drawer`, the bar is at the end of the table instead, and sticks to the bottom of the dialog while users scroll.
- The bar is hidden while the table is, for example in the panel of an inactive tab.
- A page SHOULD NOT show several tables with multi-row selection at once, because their bars would cover each other.

```tsx
const [sourcesToDelete, setSourcesToDelete] = useState<Source[]>([]);

<Table
    store={store}
    columns={columns}
    data={data}
    getRowActions={(sources) => [
        ...(sources.length === 1
            ? [
                  {
                      group: '$$primary',
                      component: (
                          <Table.ActionItem key="edit" onClick={() => edit(sources[0])}>
                              Edit
                          </Table.ActionItem>
                      ),
                  },
              ]
            : []),
        {
            // A button in the bar, the last item in the menu of a row
            group: '$$destructive',
            component: (
                <Table.ActionItem key="delete" onClick={() => setSourcesToDelete(sources)}>
                    Delete
                </Table.ActionItem>
            ),
        },
    ]}
/>;
```

The labels MAY be changed in the theme, with the `label`, `selectedCountLabel`, `selectAllLabel`, `unselectAllLabel` and `moreActionsLabel` default props of `PlasmaTableBulkActions`.

```tsx
const theme = createTheme({
    components: {
        PlasmaTableBulkActions: {
            defaultProps: {selectedCountLabel: (count: number) => `${count} sélectionnés`},
        },
    },
});
```

### Table.Toolbar

`Table.Toolbar` renders above the table, outside of the `<table>` element (not in its `<thead>`), and stays sticky with the column headers. `Table.Filter` is always rendered on the left, wherever it appears in the children. Every other child (`Table.Predicate`, `Table.DateRangePicker`, custom elements) is rendered on the right, in the order given. The layout switch is also rendered on the right. Row actions, bulk actions and the number of selected rows are never rendered in the toolbar. `Table.Toolbar` renders nothing when it has no content to show.

```tsx
<Table store={store} columns={columns} data={data}>
    <Table.Toolbar>
        <Table.Filter placeholder="Filter by name" />
        <Table.Predicate id="status" data={[...]} label="Status" />
        <Table.DateRangePicker />
    </Table.Toolbar>
</Table>
```

Children of `Table.Toolbar` MUST NOT be `Grid.Col` elements: the toolbar is a flex container, not a `Grid`.

### Table.Footer

`Table.Footer` renders below the table body. It is sticky: it stays pinned to the bottom of the nearest scroll container (or the viewport) while the table scrolls. It lays out its children on a three-column grid, regardless of their order:

- `Table.ResultsRange` on the left, above `Table.LastUpdated`
- `Table.LastUpdated` on the left
- `Table.Pagination` in the center
- `Table.PerPage` (a segmented control, default values `25 / 50 / 100`) on the right

`Table.ResultsRange` shows the range of displayed rows, by default `Showing 1-25 of 46,938`. Pass a `formatter` receiving `{start, end, total}` to change the text. It announces changes to screen readers and hides itself when there are no rows.

`Table.Pagination` hides itself when there is a single page, and `Table.PerPage` hides itself when all rows fit in the smallest page size. The other controls keep their position. When none of its children render anything, the footer is hidden. Works with every layout, including `Table.Layouts.Cards`.

```tsx
<Table store={store} columns={columns} data={data}>
    <Table.Footer>
        <Table.ResultsRange />
        <Table.LastUpdated />
        <Table.Pagination />
        <Table.PerPage />
    </Table.Footer>
</Table>
```

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `Table.Props<TData>`
- `Table.StylesNames`
- `Table.Factory`
- `Table.ActionItem.{Props, StylesNames, Factory}`
- `Table.Cell.{Props, StylesNames, Factory}`
- `Table.DateRangePicker.{Props, StylesNames, Factory}`
- `Table.Filter.{Props, StylesNames, Factory}`
- `Table.Footer.{Props, StylesNames, Factory}`
- `Table.LastUpdated.{Props, StylesNames, Factory}`
- `Table.Loading.Props`
- `Table.NoData.Props`
- `Table.Pagination.Props`
- `Table.PerPage.Props`
- `Table.Predicate.{Props, StylesNames, Factory}`
- `Table.ResultsRange.{Props, StylesNames, Factory}`
- `Table.Toolbar.{Props, StylesNames, Factory}`

## Usage

```tsx
import {createColumnHelper, Table, useTable} from '@coveord/plasma-mantine';
import {useMemo} from 'react';

type TData = {
    id: string;
    firstName: string;
    lastName: string;
    age: number;
    type: 'Custom' | 'System';
};

const columnHelper = createColumnHelper<TData>();

const columns = [
    columnHelper.accessor('firstName', {header: 'First name'}),
    columnHelper.accessor('lastName', {header: 'Last name'}),
    columnHelper.accessor('age', {header: 'Age'}),
];

export function Example() {
    const data = useMemo<TData[]>(
        () => [
            {id: '1', firstName: 'Ada', lastName: 'Lovelace', age: 36, type: 'Custom'},
            {id: '2', firstName: 'Grace', lastName: 'Hopper', age: 85, type: 'System'},
        ],
        [],
    );

    const store = useTable<TData>({
        initialState: {
            totalEntries: data.length,
            pagination: {page: 0, perPage: 10},
        },
        enableMultiRowSelection: (row) => row.original.type !== 'System',
    });

    return <Table<TData> store={store} columns={columns} data={data} getRowId={({id}) => id} />;
}
```

---

[Full Plasma documentation]({{BASE_URL}})
