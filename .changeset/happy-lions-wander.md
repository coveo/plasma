---
'@coveord/plasma-llms': patch
'@coveord/plasma-mcp-server': patch
---

Add LLM documentation for the `Code` component

`Code` now has a file with guidelines and an API reference, including its type-only namespace aliases. It covers inline code inside a sentence, such as a field name, a value, a path or a command, and sends keyboard keys to `Kbd`. A block of code goes in `CodeEditor` with `readOnly` instead of `Code` with `block`.
