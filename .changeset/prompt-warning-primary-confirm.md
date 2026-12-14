---
'@coveord/plasma-mantine': minor
---

Render the `Prompt.Warning` confirm button as a regular primary button

`Prompt.ConfirmButton` inside a `Prompt.Warning` now renders as `Button.Primary` instead of the red `Button.DestructivePrimary`. Use `Prompt.Warning` when an action needs caution but can be undone. `Prompt.Critical` keeps the red confirm button and is the variant for actions that delete something or can't be undone.

Review your `Prompt.Warning` usages before you upgrade. A prompt that deletes something, or whose action can't be undone, should use `Prompt.Critical` so its confirm button stays red. Where a `Prompt.Warning` already forces a primary confirm button, that override is no longer needed.

```diff
- <Prompt.Warning title="Delete this source?">
+ <Prompt.Critical title="Delete this source?">
```
