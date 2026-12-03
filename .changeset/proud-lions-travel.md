---
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Add LLM documentation for the `InlineConfirm` component

`InlineConfirm` now has a file with guidelines and an API reference. It covers confirming a destructive action on one item in place, and sends bulk actions, and actions whose consequences need explaining, to `Prompt` and undoable ones to a plain `Button`. It states that the root holds the actions of one row or item only and that `InlineConfirm.Prompt` is a direct child, or is rendered by one, with the same `inlineConfirmId` as its target. The props of the root, the target and the prompt are listed with their defaults, and the example shows the actions of a table row.
