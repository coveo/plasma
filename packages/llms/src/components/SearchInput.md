---
name: SearchInput
description: Text field for searching or filtering the content next to it, with a search icon, a clear button and a built-in debounce.
---

# Guidelines

## Overview

The `SearchInput` lets users narrow a list, a table or a set of results by typing.

It looks and behaves the same everywhere: the search icon is always on the left, a clear button shows on the right once there is a value, and the search runs on its own shortly after users stop typing. The icon is not a button, so users don't need to click anything to search.

## When to use

- Users search or filter content that is on the same page, such as a list, a tree or a set of cards.
- The results update as users type.

## When not to use

- To filter a `Table`, use `Table.Filter`, which already contains a `SearchInput`.
- To filter by the values of one category, use a `Facet`, which already contains a `SearchInput`.
- When users search for a value to choose in a form, use a searchable `Select` or `MultiSelect`. These have a visible label, a description and an error message. Use `Combobox` when you need a custom picker.
- For free-form text that is saved or submitted, use a `TextInput`.

## Best practices

- Always set `aria-label`. The input has no visible label, and a placeholder is not an accessible name on its own.
- Place the input directly above the content it searches, aligned to the left.
- Use `onSearch` to run the search, so that it waits for users to stop typing. Use `onChange` only to keep the value in your state, or to filter a short list that is already loaded.
- Keep the default delay. Increase `debounce` only when each search is slow or costly.
- Set `loading` while results load from a server. The loader takes the place of the clear button until loading ends.
- Tell users when nothing matches, next to the results. The input doesn't show messages.

## Content guidelines

- Always start the placeholder with **Search by**, followed by the fields users can search, such as **Search by name** or **Search by name or email**.
- Don't end the placeholder with an ellipsis.
- Use the same text for `aria-label` as for the placeholder, unless the page has several search inputs. In that case, also name the content, such as **Search sources by name**.

# API reference

## States

- **Default**: search icon on the left, no value.
- **With value**: the clear button shows on the right.
- **Loading**: a loader replaces the clear button.
- **Disabled** and **read-only**: the clear button does not show, even with a value.

## Interaction notes

- The input has `type="search"`, so its role is `searchbox`. In tests, query it with `getByRole('searchbox')`.
- `onChange` runs on every keystroke. `onSearch` runs once, `debounce` milliseconds after the last keystroke, with the value the input has at that time.
- In browsers that clear a search input with the Escape key, such as Chrome, `onChange('')` runs right away and `onSearch('')` runs after the debounce. `onClear` does not run.
- The clear button empties the value, calls `onChange('')`, `onClear()` and `onSearch('')` without waiting for the debounce, and returns the focus to the input.
- `value` and `onChange` receive the text itself, not a DOM event. Without `value`, the input keeps its own state and `defaultValue` MAY be used to set its initial text.

## Props

> Extends: Mantine `TextInputProps`, without `label`, `description`, `error`, `success`, `withAsterisk`, `type`, `loadingPosition`, the props of these elements, and every `leftSection` and `rightSection` prop. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`aria-label`** `string` · required · default: `undefined` — Accessible name of the input, required because a search input has no visible label.
**`value`** `string` · optional · default: `undefined` — Value of the input, for controlled usage.
**`defaultValue`** `string` · optional · default: `''` — Initial value of the input, for uncontrolled usage.
**`onChange`** `(value: string) => void` · optional · default: `undefined` — Function called on every change of the value, without debounce.
**`onSearch`** `(value: string) => void` · optional · default: `undefined` — Function called with the text to search for, once the user stops typing for the `debounce` delay. Clearing the input calls it right away with an empty string.
**`debounce`** `number` · optional · default: `300` — Delay in milliseconds between the last keystroke and the `onSearch` call.
**`onClear`** `() => void` · optional · default: `undefined` — Function called when the user clicks the clear button.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `SearchInput.Props`
- `SearchInput.StylesNames`
- `SearchInput.Factory`

## Usage

```tsx
import {SearchInput} from '@coveord/plasma-mantine';
import {useState} from 'react';

// Search on a server, once users stop typing
function SourceSearch({loading, fetchSources}: {loading: boolean; fetchSources: (query: string) => void}) {
    return (
        <SearchInput
            aria-label="Search by name"
            placeholder="Search by name"
            onSearch={fetchSources}
            loading={loading}
        />
    );
}

// Filter a short list that is already loaded, on every keystroke
function FruitList({fruits}: {fruits: string[]}) {
    const [query, setQuery] = useState('');
    return (
        <>
            <SearchInput aria-label="Search by name" placeholder="Search by name" value={query} onChange={setQuery} />
            <ul>
                {fruits
                    .filter((fruit) => fruit.toLowerCase().includes(query.toLowerCase()))
                    .map((fruit) => (
                        <li key={fruit}>{fruit}</li>
                    ))}
            </ul>
        </>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
