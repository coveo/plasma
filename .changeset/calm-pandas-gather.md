---
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Add layout, surface and wiring rules to the `Card` LLM documentation

The `Card` file now says when a card uses `variant="hover"`, that a clickable card holds no buttons or links, that a static card has a border and no shadow while a clickable one keeps the shadow, when a card uses a `Header` or a `Title`, how its content is ordered and spaced, and where extra actions go. Its API reference gains interaction notes on keyboard activation, the `mod` prop, and `Card.Section` for tables, sections of text and `Tabs`, lists `Card.Section` as a sub-component, and gives the normal state the theme's `xs` shadow. The example shows a clickable tile wired for the keyboard and a table in a `Card.Section`. The `Header` and `Tabs` files gain the matching card lines.
