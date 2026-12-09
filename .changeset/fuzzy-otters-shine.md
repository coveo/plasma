---
'@coveord/plasma-llms': minor
---

Add the Boundaries page template to the LLM documentation

The Boundaries page is where the user lands when they cannot continue to the page they wanted: an error, missing access, or a step before entering the product. It shows a short message and one way forward, and explains why an empty list or an empty search result is not a boundaries page. Agents can read it at `llms/patterns/BoundariesPage.md`, and through the `list_patterns` and `get_pattern` tools of `@coveord/plasma-mcp-server`.
