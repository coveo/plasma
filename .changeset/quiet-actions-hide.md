---
'@coveord/plasma-llms': minor
---

Add the Hide or disable an action pattern to the LLM documentation

The pattern explains when an action is hidden, disabled with a reason, or shown, based on the user's privileges and the state of what it acts on. It applies the same rule to page headers, empty states, table rows, menus and footers. Agents can read it at `llms/patterns/HideOrDisableAnAction.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.

The `Button`, `ActionIcon` and `Menu` guidelines now follow it: their disabled examples explain a temporary block instead of a missing permission, and they say to hide actions the user doesn't have the privilege for.
