---
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Add LLM documentation for the `DateTimeRangePicker` component

`DateTimeRangePicker` now has a file with guidelines and an API reference. It covers ranges that need a time of day, sends date-only ranges to `DatePickerInput` with `type="range"`, and recommends `presets` for recent time windows. The props are listed with their defaults, and the example is a log filter with two presets.
