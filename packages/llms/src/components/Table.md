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

- For a progression over time, use a chart.
- For editable repeated form items, use `Collection`.
- For a few simple items that do not need column comparison, use text or cards. A full table is also overkill when the entries are static and known in advance.
- If the layout would hide the most important information among many columns, rethink which fields to show.
- Never use a table only to arrange page content.

## Best practices

- Provide a stable `getRowId` when rows can be selected or reordered.
- Pass `data={null}` for the initial load, then use `loading` for later refreshes.
- Keep essential record identity in visible columns and use expansion for supporting detail.
- Place item-specific actions on rows and table-wide actions in the header or footer.
- Place filters inside `Table.Header` or `Table.Toolbar`. Use `Facet` or the table filter sub-components when users need to narrow data.
- Place `Table.ResultsRange`, `Table.LastUpdated`, `Table.Pagination`, and `Table.PerPage` inside `Table.Footer`. The footer shows the range and last update on the left, pagination in the center, and per page on the right, and stays pinned to the bottom of the scroll area.
- When selection is enabled, users can press Escape to clear it unless selection is forced.

## Content guidelines

- Keep column headers short and specific.
- Distinguish between no available data and no matching results in empty states.
- Label row actions with clear verbs and state destructive consequences.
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
- When multi-row selection is enabled, the selection checkboxes stay hidden until a bulk-eligible row is selected; selecting one reveals every checkbox. Selecting a row rejected by the `enableMultiRowSelection` predicate selects it exclusively (like single selection) without revealing the checkboxes, and the `Table.Header` selected-count control stays hidden while only such rows are selected.
- When multi-row selection is enabled, users MAY click a row, card, or its checkbox and then Shift-click another selection target to select all selectable rows between them on the displayed page. Existing selections outside the range are preserved.

## Props

> Extends: `BoxProps & StylesApiProps<TableFactory>`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`store`** `TableStore<TData>` · required · default: `undefined` — You MUST pass the table store returned by `useTable`.
**`data`** `TData[] | null` · required · default: `undefined` — Data to display in the table. You MUST use `null` when the table is initially loading.
**`getRowId`** `CoreOptions<TData>['getRowId']` · optional · default: `undefined` — Defines how each row is uniquely identified. You SHOULD specify this prop with an ID that makes sense.
**`getRowAttributes`** `(datum: TData, index: number, row: Row<TData>) => Record<string, unknown>` · optional · default: `undefined` — HTML attributes MAY be defined for each row with this prop.
**`getRowExpandedContent`** `(datum: TData, index: number, row: Row<TData>) => ReactNode` · optional · default: `undefined` — Function that generates the expandable content of a row. You MUST return `null` for rows that do not need to be expandable.
**`getRowActions`** `(data: TData[]) => TableAction[]` · optional · default: `() => []` — Function that generates the actions for the selected rows. If the table does not support multi selection, you MUST access `data[0]`. You MUST return an empty array for rows that do not have actions.
**`columns`** `Array<ColumnDef<TData>>` · required · default: `undefined` — Columns to display in the table. This prop MUST define the rendered columns.
**`layouts`** `TableLayout[]` · optional · default: `[Table.Layouts.Rows]` — Available layouts. This prop MAY be used to expose layout switching.
**`layoutProps`** `{onRowDoubleClick?: (selectedRow: TData, index: number, row: Row<TData>) => void} & Record<string, unknown>` · optional · default: `{}` — Props passed down to the active layout Header and Body components.
**`loading`** `boolean` · optional · default: `false` — Whether the table is loading or not. This prop MAY be used to show loading states.
**`children`** `ReactNode` · optional · default: `undefined` — Children can include sub-components like `Table.Toolbar`, `Table.Header`, `Table.Footer`, and `Table.NoData`. `Table.ResultsRange`, `Table.LastUpdated`, `Table.Pagination`, and `Table.PerPage` MUST be placed inside `Table.Footer`. Filter controls (`Table.Filter`, `Table.Predicate`, `Table.DateRangePicker`) MUST be placed inside `Table.Header` or `Table.Toolbar`.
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
- `Table.Header`
- `Table.LastUpdated`
- `Table.Layouts`
- `Table.Loading`
- `Table.NoData`
- `Table.Pagination`
- `Table.PerPage`
- `Table.Predicate`
- `Table.ResultsRange`
- `Table.Toolbar`

### Table.Toolbar

Use `Table.Toolbar` to render `Table.Filter`, `Table.Predicate`, and `Table.DateRangePicker` outside of the `Table.Header` grid layout. The toolbar renders above the table layout. Components inside `Table.Toolbar` are not wrapped in `Grid.Col` (unlike when placed in `Table.Header`). You MAY use `renderRoot` to provide a flex container (e.g., `renderRoot={(props) => <Group {...props} />}`) and/or customize styles via standard Box props.

```tsx
<Table store={store} columns={columns} data={data}>
    <Table.Toolbar>
        <Table.Filter />
        <Table.Predicate id="status" data={[...]} label="Status" />
        <Table.DateRangePicker />
    </Table.Toolbar>
    {/* Table.Header can still be used for layout controls and row selection actions */}
</Table>
```

You SHOULD use `Table.Toolbar` when filter components need to be rendered outside the table header grid (e.g., in a custom layout above the table). You MUST still render `Table.Toolbar` inside the `<Table>` component because it requires `useTableContext`.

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
- `Table.Header.{Props, StylesNames, Factory}`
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
