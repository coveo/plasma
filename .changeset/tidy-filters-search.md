---
'@coveord/plasma-mantine': major
---

Use `SearchInput` in `Table.Filter` and `Facet`

The search icon of both fields moves to the left, and the clear button is the same in both and returns the focus to the field. The field now has `type="search"`, so its role is `searchbox` instead of `textbox`, and its placeholder is also its accessible name. Clearing `Table.Filter` updates the table right away instead of after 300 ms. In `Facet`, pressing Enter on the clear button or on the remove button no longer toggles the highlighted option.

The `filterEmpty` styles name of `Table.Filter` is removed, because the search icon no longer depends on the value. The accessible name of the clear button is now `Clear search` in both components, instead of `clear` in `Table.Filter` and `clear search` in `Facet`.

# Migration

Remove `filterEmpty` from the `classNames` and `styles` you pass to `Table` or `Table.Filter`.

```diff
-<Table.Filter classNames={{filterWrapper: classes.filter, filterEmpty: classes.icon}} />
+<Table.Filter classNames={{filterWrapper: classes.filter}} />
```

Update the tests that find the field by its role, or the clear button by its exact name.

```diff
-screen.getByRole('textbox');
+screen.getByRole('searchbox');
-screen.getByRole('button', {name: 'clear'});
+screen.getByRole('button', {name: 'Clear search'});
```
