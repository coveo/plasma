---
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Add LLM documentation for the `Popover` component

`Popover` now has a file with usage guidance and an API reference. It says when to use a popover and when to use `Tooltip`, `ContextualHelp`, `Select`, `Combobox` or `Prompt` instead, and states what an interactive popover needs: a `Button` or `ActionIcon` target, `trapFocus` when the dropdown holds inputs or buttons, and `comboboxProps={{withinPortal: false}}` on a `Select` inside it. The example is a filter panel opened from a toolbar button. The `Select` file gains the same rule about popovers, and the `ContextualHelp`, `Prompt` and `Modal` files now point to `Popover`.
