---
'@coveord/plasma-mantine': major
'@coveord/plasma-llms': patch
---

Restyle `Table` rows and cells, and add a `density` prop

`Table` rows and cells follow the new Plasma design. Cells use 8px horizontal padding, so the first column is no longer indented by 40px. Every row highlights on hover, except rows rejected by the `enableRowSelection` predicate. Selected rows no longer get a background color, the checked checkbox shows the selection. Expanded content sits on a gray background and shares one bottom border with its row. The selection, collapsible and actions columns are narrower to match the new padding.

The new `density` prop sets the row density: `compact` (40px rows), `normal` (56px rows, the default and the previous height) or `large` (72px rows). The `TableDensity` type is exported. In the rows layout, `Table.Cell` follows the density: it shows 1 line in `compact` and up to 2 lines in `normal` and `large`, counting the **Show more** toggle of an `expandable` cell as a line, and ignores `expandable` in `compact`. Its `lineClamp` and `wrap` props are removed, so cell text never grows a row past its density height.

```tsx
<Table density="compact" store={store} data={data} columns={columns} />
```

# Migration

Review tables that relied on the previous look: remove custom styles that compensated for the 40px first-column indent or for the selected row background. Use `density="compact"` for dense tables instead of overriding the cell height.

Remove the `lineClamp` and `wrap` props from `Table.Cell`. The table density now sets how many lines a cell shows, and `expandable` lets users reveal the full text.

```diff
- <Table.Cell wrap>{bio}</Table.Cell>
- <Table.Cell lineClamp={2}>{description}</Table.Cell>
+ <Table.Cell>{bio}</Table.Cell>
+ <Table.Cell>{description}</Table.Cell>
```

`Table.Cell` text in `normal` and `large` tables now wraps to a second line before truncating, and `expandable` cells show 1 line of text above their **Show more** toggle.
