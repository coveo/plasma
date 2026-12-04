---
'@coveord/plasma-llms': minor
---

Add the Leave with unsaved changes pattern to the LLM documentation

The pattern explains how to confirm when a user leaves a form, page or modal with changes they haven't saved: when the prompt appears, its wording ("Discard changes?", "Keep editing", "Close & discard"), that it uses `Prompt.Critical`, and that closing the prompt keeps the user editing. Agents can read it at `llms/patterns/LeaveWithUnsavedChanges.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.
