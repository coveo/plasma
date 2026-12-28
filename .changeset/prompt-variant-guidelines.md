---
'@coveord/plasma-llms': patch
---

Clarify when to use `Prompt.Critical` and `Prompt.Warning` in the `Prompt` spec

The guidelines now base the choice on whether the action can be undone. Use `Prompt.Critical` for anything that deletes something or can't be undone, and `Prompt.Warning` for actions that need caution but can be undone. The usage example that deletes a source now uses `Prompt.Critical`, and the API reference says which confirm button each variant renders.
