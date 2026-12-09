---
'@coveord/plasma-llms': patch
---

Split every component spec into Guidelines, shared with Storybook, and an API reference

Component guidance now has a single source. The usage guidance that each spec and its Storybook page kept separately is merged into the spec's `# Guidelines` section (Overview, When to use, When not to use, Best practices, Content guidelines), which the Storybook Docs page renders. Props, sub-components and code examples move under `# API reference`, unchanged.

In `llms-full.txt`, both sections now stay nested under their component's heading instead of `API reference` appearing as a sibling of the components.
