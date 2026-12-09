---
'@coveord/plasma-llms': minor
---

Add the Form page template to the LLM documentation

The Form page is where the user creates an item, or edits one that has no Detail page, with a form on a full page, in one piece or split into steps. It explains when to use a Live editor page, an Edit page or a routed modal instead, and how a form in steps behaves: the footer, what Enter does on each step, validating one step at a time, and where Cancel goes. The Detail page and the Edit page now link to it. Agents can read it at `llms/patterns/FormPage.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.
