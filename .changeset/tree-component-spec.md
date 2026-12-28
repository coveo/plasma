---
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Update the `Tree` spec for the Plasma rows, checkboxes, icons and disabled nodes

The `Tree` spec now documents the Plasma row that `Tree` renders by default, the `withCheckbox` and `renderIcon` props, disabled nodes with `nodeProps: {disabled: true}`, and a search built with `SearchInput`, `filterTreeData` and `Highlight`, instead of a custom `renderNode`. It keeps the accessible name and stable `data` rules, and the components overview now lists `Tree` under Data display.
