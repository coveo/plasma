---
'@coveord/plasma-mantine': major
---

Replace `Table.Header` with `Table.Toolbar`, laid out with the filter on the left

`Table.Header` is renamed `Table.Toolbar` and replaces the former `Table.Toolbar`. It renders above the table, outside of the `<table>` element (no longer in a row of its `<thead>`), and stays sticky above the column headers. It is a flex container instead of a Mantine `Grid`: `Table.Filter` is always rendered on the left, wherever it appears in the children, and every other child (`Table.Predicate`, `Table.DateRangePicker`, custom elements) is rendered on the right in the order you give it, followed by the layout switch. It renders nothing when it has no content to show. `Table.Filter`, `Table.Predicate` and `Table.DateRangePicker` no longer render a `Grid.Col`.

The `TableHeaderProps`, `TableHeaderStylesNames` and `TableHeaderFactory` types become `TableToolbarProps`, `TableToolbarStylesNames` and `TableToolbarFactory`, and `Table.Header.*` namespace aliases become `Table.Toolbar.*`. The `TableComponentsOrder` export is removed. The styles names `headerRoot`, `headerGrid`, `headerGridInner` and `headerCol` are replaced by `toolbarRoot`, `toolbarFilter` (left slot) and `toolbarControls` (right slot). The former `Table.Toolbar` `toolbarRoot` styles name now targets the new toolbar.

The `<table>` element is now wrapped in a container with a border, rounded corners and the body background, targeted by the new `tableContainer` styles name.

# Migration

Rename `Table.Header` to `Table.Toolbar`, keeping its props (`showActions`, `unselectAllLabel`, `selectedCountLabel`).

```diff
 <Table store={store} columns={columns} data={data}>
-    <Table.Header>
+    <Table.Toolbar>
         <Table.Filter />
         <Table.Predicate id="status" label="Status" data={statuses} />
-    </Table.Header>
+    </Table.Toolbar>
 </Table>
```

If you used the former `Table.Toolbar` for its filters, drop the custom layout: the filter goes left and the rest goes right on its own. Merge its children with those of your former `Table.Header` if you had both.

```diff
-<Table.Toolbar renderRoot={(props) => <Group {...props} />}>
+<Table.Toolbar>
     <Table.Predicate id="status" label="Status" data={statuses} />
-    <Box flex={1} />
     <Table.Filter />
 </Table.Toolbar>
```

Order the right-side children in JSX instead of relying on the former fixed order, and replace custom `Grid.Col` children with plain elements.

```diff
-<Table.Header>
-    <Grid.Col span="content" order={TableComponentsOrder.Predicate}>
-        <MyControl />
-    </Grid.Col>
-</Table.Header>
+<Table.Toolbar>
+    <MyControl />
+</Table.Toolbar>
```

Rename the types and styles names you use.

```diff
-import {type TableHeaderProps} from '@coveord/plasma-mantine';
-<Table classNames={{headerRoot: classes.header, headerGridInner: classes.controls}} />
+import {type TableToolbarProps} from '@coveord/plasma-mantine';
+<Table classNames={{toolbarRoot: classes.header, toolbarControls: classes.controls}} />
```
