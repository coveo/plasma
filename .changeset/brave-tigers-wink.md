---
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Clarify the Plasma skill for existing apps, charts, font weights and installed versions

The Plasma skill now says that its Install and Setup steps apply only when Plasma is not set up in the repo yet, names `@mantine/charts` as the exception to the import rule and `MantineTable` for small static tables, limits font weights to 400 and 500, and tells agents to trust the installed type definitions when the docs describe a newer release. The `Table` and Foundations docs name `@mantine/charts` and `MantineTable`, and state the font weight limit. The `llms.txt` and `llms-full.txt` files carry the same setup condition and charts exception.

The skill's description now asks agents to load it for every UI change in a project that uses Plasma, however small, such as adding a table or a chart, making text bold or changing a label, so it applies even when the request does not mention Plasma.
