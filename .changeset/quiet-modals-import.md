---
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

List every Mantine import the Plasma skill allows

The import rule now says to import from `@coveord/plasma-mantine` everything it exports, and from a Mantine package only what Plasma does not export: charts from `@mantine/charts`, the modals manager (`ModalsProvider`, `modals.*`) from `@mantine/modals`, `CodeHighlight` from `@mantine/code-highlight`, and date utilities such as `DatesProvider` from `@mantine/dates`. For date inputs and pickers, it points to the ones Plasma exports, and says they need `@mantine/dates` and its styles. The skill and the package READMEs no longer say that Plasma re-exports every Mantine component. The skill now points confirmations to `Prompt` and no longer suggests the deprecated `DateRangePicker`. `ds-check` reports these imports as Covered instead of as a new component, and a `@mantine/dates` component as Covered when no date component Plasma exports fits.
