---
'@coveord/plasma-mantine': minor
'@coveord/plasma-llms': minor
'@coveord/plasma-mcp-server': minor
---

Add `SearchInput`, a search field with a search icon, a clear button and a built-in debounce

The search icon is always on the left, and a clear button shows on the right when there is a value. `onSearch` runs 300 ms after the last keystroke, or after the delay you set with `debounce`, while `onChange` runs on every keystroke. Both receive the text instead of an event. `aria-label` is required because the field has no visible label.

```tsx
<SearchInput aria-label="Search by name" placeholder="Search by name" onSearch={fetchResults} loading={isFetching} />
```

The LLM docs include a new `SearchInput` spec.
