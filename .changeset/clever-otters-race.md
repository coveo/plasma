---
'@coveord/plasma-mantine': major
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Move `Table` row actions from the toolbar to a menu on each row

When `getRowActions` is set, `Table` now shows a "•••" button at the end of each row, or in the top right corner of each card in the cards layout. The button opens the actions of that row in a menu, without changing the selection. `Table.ActionsColumn` is added for you, unless it is already in your `columns`. The button is hidden on rows where no action renders.

The menu shows each `group` with its name as a label, `$$primary` first. A group starting with `$$`, such as `$$danger`, has no label. Set `color="red"` on the `Table.ActionItem` of a destructive action, and pass a `Menu.Sub` as the `component` to add a sub menu.

`Table.Toolbar` no longer shows the actions of the selected rows, and its `showActions` prop is removed. `getRowActions` is now called with a single row for the menu of that row. The `headerActionsRoot` and `headerActionsGroup` styles names are removed.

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

Review the groups of your actions, because their names are now visible to users, and mark destructive actions in red. When only one row can be selected, read it from the first item of the array.

```diff
-getRowActions={(selected) => [
-    {group: '$$primary', component: <Table.ActionItem key="edit">Edit {selected.length} sources</Table.ActionItem>},
-    {group: 'secondary', component: <Table.ActionItem key="delete">Delete</Table.ActionItem>},
+getRowActions={([source]) => [
+    {group: '$$primary', component: <Table.ActionItem key="edit">Edit {source.name}</Table.ActionItem>},
+    {group: '$$danger', component: <Table.ActionItem key="delete" color="red">Delete</Table.ActionItem>},
 ]}
```

Stop reading the selection in the dialogs opened by an action. Using the menu doesn't change the selection, so `store.getSelectedRow()` can return another row, or none. Keep the clicked row in state instead.

```diff
-const [opened, {open, close}] = useDisclosure(false);
+const [sourceToDelete, setSourceToDelete] = useState<Source | null>(null);

 <Table
-    getRowActions={() => [
-        {group: '$$danger', component: <Table.ActionItem key="delete" onClick={open}>Delete</Table.ActionItem>},
+    getRowActions={([source]) => [
+        {
+            group: '$$danger',
+            component: (
+                <Table.ActionItem key="delete" color="red" onClick={() => setSourceToDelete(source)}>
+                    Delete
+                </Table.ActionItem>
+            ),
+        },
     ]}
 />
-<DeletePrompt opened={opened} onClose={close} source={store.getSelectedRow()} />
+<DeletePrompt opened={!!sourceToDelete} onClose={() => setSourceToDelete(null)} source={sourceToDelete} />
```

Make sure each action renders a `Table.ActionItem` or a `Menu.Sub`. Anything else, such as a `Button`, is skipped by the arrow keys, and the "•••" button stays hidden when a row only has such actions. Move inline confirmations, which replace the action with buttons, to a dialog.

```diff
-{group: '$$primary', component: <Button.Quaternary key="download" onClick={download}>Download</Button.Quaternary>},
+{group: '$$primary', component: <Table.ActionItem key="download" onClick={download}>Download</Table.ActionItem>},
```

In tests, open the menu of the row before looking for an action, instead of selecting the row.

```diff
-await user.click(screen.getByRole('row', {name: /my source/i}));
-await user.click(screen.getByRole('button', {name: 'Delete'}));
+const row = screen.getByRole('row', {name: /my source/i});
+await user.click(within(row).getByRole('button', {name: 'Actions'}));
+await user.click(await screen.findByRole('menuitem', {name: 'Delete'}));
```
