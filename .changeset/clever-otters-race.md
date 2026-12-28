---
'@coveord/plasma-mantine': major
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Move `Table` row actions from the toolbar to a menu on each row

When `getRowActions` is set, `Table` now shows a "•••" button at the end of each row, or in the top right corner of each card in the cards layout. The button opens the actions of that row in a menu, without selecting the row. `Table.ActionsColumn` is added for you, unless it is already in your `columns`. The button is hidden on rows where no action renders.

The menu shows each `group` with its name as a label, `$$primary` first. A group starting with `$$`, such as `$$danger`, has no label. Set `color="red"` on the `Table.ActionItem` of a destructive action, and pass a `Menu.Sub` as the `component` to add a sub menu.

`Table.Toolbar` no longer shows the actions of the selected rows, and its `showActions` prop is removed. `getRowActions` is now called with a single row. The `headerActionsRoot` and `headerActionsGroup` styles names are removed.

# Migration

Remove the `showActions` prop from `Table.Toolbar`. You can remove `Table.ActionsColumn` from your `columns` when it is the last one.

```diff
 <Table
     store={store}
     data={data}
-    columns={[...columns, Table.ActionsColumn]}
+    columns={columns}
     getRowActions={getRowActions}
 >
-    <Table.Toolbar showActions={false}>
+    <Table.Toolbar>
         <Table.Filter />
     </Table.Toolbar>
 </Table>
```

Review the groups of your actions, because their names are now visible to users. Read the row from `data[0]`, and mark destructive actions in red.

```diff
-getRowActions={(selected) => [
-    {group: '$$primary', component: <Table.ActionItem key="edit">Edit {selected.length} sources</Table.ActionItem>},
-    {group: 'secondary', component: <Table.ActionItem key="delete">Delete</Table.ActionItem>},
+getRowActions={([source]) => [
+    {group: '$$primary', component: <Table.ActionItem key="edit">Edit {source.name}</Table.ActionItem>},
+    {group: '$$danger', component: <Table.ActionItem key="delete" color="red">Delete</Table.ActionItem>},
 ]}
```

In tests, open the menu of the row before looking for an action, instead of selecting the row.

```diff
-await user.click(screen.getByRole('row', {name: /my source/i}));
-await user.click(screen.getByRole('button', {name: 'Delete'}));
+const row = screen.getByRole('row', {name: /my source/i});
+await user.click(within(row).getByRole('button', {name: 'Actions'}));
+await user.click(await screen.findByRole('menuitem', {name: 'Delete'}));
```
