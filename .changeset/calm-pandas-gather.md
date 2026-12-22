---
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Add layout, surface and wiring rules to the `Card` LLM documentation

The `Card` file now says when a card uses `variant="hover"`, that a clickable card holds no buttons or links, that a static card has a border and no shadow, with `shadow="none"` to remove the theme's `xs` shadow, while a clickable one keeps the shadow, when a card uses a `Header` or a `Title`, how its content is ordered and spaced, how `Card.Section` holds a `Table`, full-bleed content, text and `Tabs`, and where extra actions go. Its API reference gains interaction notes on keyboard activation and the `mod` prop, applies the selected and disabled states to every variant, lists `Card.Section` as a sub-component, and gives the normal state the theme's `xs` shadow. The example shows a clickable tile wired for the keyboard and a table in a `Card.Section`. The `Header` and `Tabs` files gain the matching card lines, and `Header` says that a `secondary` header in a card isn't a page header.
