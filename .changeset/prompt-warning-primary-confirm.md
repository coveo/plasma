---
'@coveord/plasma-mantine': major
---

Render the `Prompt.Warning` confirm button as a regular primary button

`Prompt.ConfirmButton` inside a `Prompt.Warning` now renders as `Button.Primary` instead of the red `Button.DestructivePrimary`. Use `Prompt.Warning` when an action needs caution but can be undone. `Prompt.Critical` keeps the red confirm button and is the variant for actions that delete something or can't be undone.

# Migration

Review your `Prompt.Warning` usages. Nothing fails to compile, but a prompt left as `Prompt.Warning` loses its red confirm button. If the prompt deletes something, or its action can't be undone, replace `Prompt.Warning` with `Prompt.Critical`.

```diff
-<Prompt.Warning opened={opened} onClose={close} title="Delete this source?">
+<Prompt.Critical opened={opened} onClose={close} title="Delete this source?">
     This action cannot be undone.
     <Prompt.Footer>
         <Prompt.CancelButton onClick={close}>Cancel</Prompt.CancelButton>
         <Prompt.ConfirmButton onClick={deleteSource}>Delete</Prompt.ConfirmButton>
     </Prompt.Footer>
-</Prompt.Warning>
+</Prompt.Critical>
```

Where a `Prompt.Warning` already forces a primary confirm button, remove that override.
