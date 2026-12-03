---
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Add LLM documentation for the `Tree` component

`Tree` now has a file with usage guidance and an API reference. It says when to use a tree and when to use `Navigation` or `Accordion` instead, and states the wiring a tree needs: `elementProps` spread in `renderNode`, a `data` array with a stable reference, an accessible name, and `checkOnSpace` with `expandOnSpace={false}` when nodes have checkboxes. The example is a field picker with checkboxes and an indeterminate state. The `Accordion` file now points to `Tree` for hierarchical content.
