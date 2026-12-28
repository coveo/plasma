---
'@coveord/plasma-mantine': patch
'@coveord/plasma-llms': patch
---

Ignore double-clicks on interactive elements in `Table` rows

Double-clicking a link, button, input or other interactive element inside a `Table` row or card no longer triggers `onRowDoubleClick`. Double-clicks anywhere in a control column cell (`meta.controlColumn: true`), padding included, are ignored too.
