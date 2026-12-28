---
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Add footer action rules to the Modal spec

The `Modal` spec now says which actions go in `Modal.Footer`, which one gets the primary emphasis and where it sits, and that **Cancel** uses `Button.Tertiary`. It also notes what the header shows with a string or a node `title`, and that the footer stays visible while the body scrolls.
