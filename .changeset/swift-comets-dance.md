---
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Add LLM documentation for the `Popover` component

`Popover` now has a file with usage guidance and an API reference. It says when to use a popover and when to use `Tooltip`, `ContextualHelp`, `Select`, `Combobox`, `Menu` or `Prompt` instead, and states what an interactive popover needs: a `Button` or `ActionIcon` target, `trapFocus` when the dropdown holds inputs or buttons, and no portal for the dropdown of an input inside it (`comboboxProps` on `Select`, `MultiSelect`, `Autocomplete` and `TagsInput`, `popoverProps` on the date pickers and `TimePicker`). It also notes that Escape closes the popover only when focus is inside it. The example is a filter panel opened from a toolbar button that applies each change at once. The `Select` file gains the same rule about popovers, and the `ContextualHelp`, `Menu`, `Prompt` and `Modal` files now point to `Popover`. The disabled tooltip in the `Menu` example no longer uses "MUST" in its copy.
