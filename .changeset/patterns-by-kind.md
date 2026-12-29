---
'@coveord/plasma-llms': minor
'@coveord/plasma-mcp-server': minor
---

Group Plasma patterns by kind: experience patterns, page templates and interaction patterns

`llms.txt` and the MCP `list_patterns` tool now list the patterns in three groups, from the widest to the narrowest. Experience patterns describe a whole feature or flow and name the page template of each phase, page templates describe one page, and interaction patterns describe one recurring interaction inside a page. Each pattern's kind also appears in `llms/patterns/index.json`, and the groups with their order are in the new `llms/patterns/kinds.json`.

The Plasma skill now tells agents to start a feature, a flow or a new page from the experience pattern it belongs to, then build each page from the page template that phase names, then pick components.
