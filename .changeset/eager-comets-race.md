---
'@coveord/plasma-mantine': major
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Show `Table` bulk actions in an `ActionBar`

When `enableMultiRowSelection` is set, selecting rows opens a bar at the bottom of the viewport, in every layout. It shows the number of selected rows, a "Select all" button for the current page, the actions of the selected rows, and a button that clears the selection. It stays open across pages and while the table is loading. In a `Modal` or a `Drawer`, the bar is at the end of the table.

`getRowActions` provides the actions of the bar: it is called with every selected row, on top of the calls with a single row for the menu of each row. The `$$primary` and `$$destructive` actions are buttons, and the others are in a "•••" menu.

The "n selected" button is removed from `Table.Toolbar`, with its `unselectAllLabel` and `selectedCountLabel` props. The `bulkActionsRoot` and `bulkActionsCount` styles names target the bar.

# Migration

Remove `unselectAllLabel` and `selectedCountLabel` from `Table.Toolbar`. To change the labels, use the `PlasmaTableBulkActions` default props of your theme.

```diff
-<Table.Toolbar selectedCountLabel={(count) => `${count} sélectionnés`} unselectAllLabel="Tout désélectionner">
+<Table.Toolbar>
```

```diff
 const theme = createTheme({
     components: {
+        PlasmaTableBulkActions: {
+            defaultProps: {
+                selectedCountLabel: (count: number) => `${count} sélectionnés`,
+                unselectAllLabel: 'Tout désélectionner',
+            },
+        },
     },
 });
```

In tables with multi-row selection, make `getRowActions` support several rows. Leave out the actions that only support one row, and use `$$primary` or `$$destructive` for the ones to show as buttons in the bar.

```diff
-getRowActions={([source]) => [
-    {group: '$$primary', component: <Table.ActionItem key="edit" onClick={() => edit(source)}>Edit</Table.ActionItem>},
+getRowActions={(sources) => [
+    ...(sources.length === 1
+        ? [{group: '$$primary', component: <Table.ActionItem key="edit" onClick={() => edit(sources[0])}>Edit</Table.ActionItem>}]
+        : []),
     {
         group: '$$destructive',
         component: (
-            <Table.ActionItem key="delete" onClick={() => setSourceToDelete(source)}>
+            <Table.ActionItem key="delete" onClick={() => setSourcesToDelete(sources)}>
                 Delete
             </Table.ActionItem>
         ),
     },
 ]}
```

In the `enableRowSelection` and `enableMultiRowSelection` predicates, only rely on the `id` and `original` of the row. They are now also called with the selected rows of other pages, where `index` is always `0`. Make sure the rows preselected with `initialState.rowSelection` contain the fields the predicates read.

Call `store.clearRowSelection()` after an action that removes the selected rows, otherwise the bar stays open.

```diff
 const handleDelete = async () => {
     await deleteSources(sourcesToDelete);
+    store.clearRowSelection();
 };
```

In tests, look for the number of selected rows as text, and clear the selection with the "Unselect all" button.

```diff
-await user.click(screen.getByRole('button', {name: '2 selected'}));
+expect(screen.getByText('2 selected')).toBeVisible();
+await user.click(screen.getByRole('button', {name: 'Unselect all'}));
```
