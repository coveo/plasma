---
'@coveord/plasma-mantine': minor
---

Show `DataList` labels in bold to match the Plasma design, and require Mantine 9.4 or later

The Plasma theme now sets `DataList.ItemLabel` to the Plasma bold weight at every size. Labels stay dimmed, and the defaults are unchanged. In the vertical orientation, labels and values are now 4px apart. `DataList` is now listed in `@coveord/plasma-mantine/components.json` as a Plasma component.

`DataList` first shipped in Mantine 9.4.0, so the `@mantine/*` peer dependencies now start at `^9.4.0`. Upgrade your Mantine packages to 9.4 or later before you upgrade Plasma.
