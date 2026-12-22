---
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Fill gaps in the `Chip`, `SliderInput`, `PasswordInput`, `Loader` and `AppShell` specs

The `Chip` spec no longer says that `variant` is stripped, and its usage example wraps the chips in a `Group`, because `Chip.Group` renders no element. The `SliderInput` spec now asks for `thumbLabel` on every slider, because the visible label doesn't name the control. The `PasswordInput` spec documents the reveal button, the `Loader` spec gives the pixel sizes and keeps `type` at its default, and the `AppShell` spec lists the Plasma theme defaults.
