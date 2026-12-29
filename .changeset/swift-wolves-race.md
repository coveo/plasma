---
'@coveord/plasma-mantine': major
---

Remove the `InlineConfirm` component

`InlineConfirm`, `InlineConfirm.Target`, `InlineConfirm.Prompt` and the `useInlineConfirm` hook are no longer exported. The `$$confirmPrompt` group of table actions is removed with them, since it only existed to render an `InlineConfirm.Prompt` in place of the row actions.

# Migration

Confirm the action in a `Prompt` instead. Replace `InlineConfirm.Target` with a regular button that opens the prompt, and move the `onConfirm` logic to `Prompt.ConfirmButton`.

```diff
-<InlineConfirm>
-    <InlineConfirm.Target inlineConfirmId="delete">Delete</InlineConfirm.Target>
-    <InlineConfirm.Prompt inlineConfirmId="delete" label="Delete this source?" onConfirm={deleteSource} />
-</InlineConfirm>
+<Button onClick={open}>Delete</Button>
+<Prompt.Critical opened={opened} onClose={close} title="Delete this source?">
+    This action cannot be undone.
+    <Prompt.Footer>
+        <Prompt.CancelButton onClick={close}>Cancel</Prompt.CancelButton>
+        <Prompt.ConfirmButton onClick={deleteSource}>Delete</Prompt.ConfirmButton>
+    </Prompt.Footer>
+</Prompt.Critical>
```

In a `Table`, remove the actions that use the `$$confirmPrompt` group and render the `Prompt` from the action that needs a confirmation. An action left in the `$$confirmPrompt` group is now treated as a secondary group named `$$confirmPrompt`.
