---
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Clarify the Plasma skill for existing apps, charts, font weights and installed versions

The Plasma skill now says that its Install and Setup steps apply only when Plasma is not set up in the repo yet, names `@mantine/charts` as the exception to the import rule and `MantineTable` for small static tables, limits font weights to 400 and 500, and tells agents to trust the installed type definitions when the docs describe a newer release. The `Table` and Foundations docs name `@mantine/charts` and `MantineTable`, and state the font weight limit. The `llms.txt` and `llms-full.txt` files carry the same setup condition and charts exception.
