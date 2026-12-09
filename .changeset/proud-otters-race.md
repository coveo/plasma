---
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Add LLM documentation for the `Combobox` component

`Combobox` now has a file with usage guidance and an API reference. It says when to build a custom picker and when to use `Select`, `MultiSelect` or `Popover` instead, and states the wiring a button-opened picker needs: a `store` from `useCombobox`, `targetType="button"` on `Combobox.Target`, and the current value marked `active`. The example is a sort picker opened from a button. The `Select` and `MultiSelect` files now point to `Combobox` for pickers a field cannot express.
