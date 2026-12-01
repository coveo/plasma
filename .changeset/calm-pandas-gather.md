---
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Add content structure and surface rules to the `Card` LLM documentation

The `Card` file now states that a clickable card holds no buttons or links, which surface style every card keeps, when a card uses a `Header` or a `Title`, how its content is ordered and spaced, and where extra actions go. Its API reference gains interaction notes on `Card.Section` for tables, sections of text and `Tabs`, lists `Card.Section` as a sub-component, and marks the disabled tile of the example with `aria-disabled`. The `Header` and `Tabs` files gain the matching card lines.
