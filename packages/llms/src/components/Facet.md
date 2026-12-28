---
name: Facet
description: Searchable list of selectable values for filtering a result set.
---

# Guidelines

## Overview

The `Facet` helps users narrow search, analytics, catalog, or table results by a known dimension.

It supports multiple selections, grouped values, result counts, and search for longer lists.

## When to use

- Users filter results by one or more values in a category.
- Option counts help users understand the available results.
- A longer list benefits from search or grouping.

## When not to use

- For a value submitted as part of a form, use a form selection control such as a `Checkbox` group. Never use facets as general form fields.
- For a compact single-selection field, use a `Select` or `Radio`.
- For dates, ranges, or predicates, use a specialized filter.
- For a very short option list that doesn't need a filter panel, use a simpler control.

## Best practices

- Keep short lists directly scannable. Search is hidden by default for seven or fewer values, and only helps on longer lists where scanning is inefficient.
- Keep selected filters visible so users can explain the current results.
- Group related values under clear, distinct headings.
- Use counts only when they accurately reflect the available results.

## Content guidelines

- Name the filter dimension in the title, such as **Sources** or **Language**.
- Match option labels to terms users recognize in the results.
- Format counts consistently within the filter panel.
- Make empty and no-match messages concise and specific.

# API reference

## States

Important states include:

- no selected values
- one or more selected values
- searchable list
- no matching search results
- empty facet
- removable facet

## Props

> Extends: `BoxProps`, `StylesApiProps<FacetFactory>`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`data`** `FacetData` · required · default: `undefined` — The data to render in the component.
**`onChange`** `(values: string[]) => void` · optional · default: `undefined` — Function called when an item is selected or unselected. `values` contains the selected items.
**`onRemove`** `() => void` · optional · default: `undefined` — Called when the remove button is clicked. Only relevant when `removable` is `true`.
**`removable`** `boolean` · optional · default: `false` — When `true`, displays a close button in the facet header to allow removal.
**`initialSelection`** `string[]` · optional · default: `[]` — Initial items selection.
**`selection`** `string[]` · optional · default: `[]` — Determined items selection.
**`itemComponent`** `FacetItemComponent` · optional · default: `a checkbox with the label of the item` — Custom item component.
**`itemCountFormatter`** `(value: number) => string` · optional · default: `(count) => count.toString()` — Function to format the facet item count. `count` is the facet item count.
**`searchPlaceholder`** `string` · optional · default: `Search` — Search input placeholder, also used as its accessible name.
**`searchLoading`** `boolean` · optional · default: `false` — Whether to show a loader in the search input, in place of the clear button. You MAY set it while the values of a server-side search load.
**`onSearch`** `(value: string) => void` · optional · default: `undefined` — Called when the search query changes, 300ms after the last keystroke or right away when the user clicks the clear button. `value` is the search query. The items are filtered on every keystroke, without waiting for it.
**`filter`** `(query: string, item: FacetItem) => boolean` · optional · default: `function that compare the query with the label and value, case-insensitive` — Function to filter search results. `query` is the value of the search input. `item` is the current item.
**`query`** `string` · optional · default: `undefined` — Value of the search input. The input shows what the user types right away, and follows this value when it changes.
**`nothingFound`** `ReactNode` · optional · default: `No matching items` — Nothing found message.
**`placeholder`** `ReactNode` · optional · default: `No items` — Displayed when a list is empty and there is no search query.
**`title`** `ReactNode` · optional · default: `undefined` — Facet title.
**`height`** `number | 'auto'` · optional · default: `200` — Maximum height. This prop SHOULD only be used when there are more than 7 values.
**`radius`** `number | string` · optional · default: `md` — Predefined border-radius value from `theme.radius` or number for border-radius in px.
**`listComponent`** `FunctionComponent<any>` · optional · default: `FacetScrollArea` — Change list component. This prop MAY be used to add custom scrollbars.
**`limit`** `number` · optional · default: `Infinity` — Limit amount of items showed at a time.
**`hideSearch`** `boolean` · optional · default: `data.length <= 7` — This prop controls whether the search input is displayed.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `Facet.Props`
- `Facet.StylesNames`
- `Facet.Factory`

## Usage

```tsx
import {Facet} from '@coveord/plasma-mantine';
import {useState} from 'react';

const sourceOptions = [
    {value: 'documentation', label: 'Documentation', count: 128, group: 'Content type'},
    {value: 'community', label: 'Community posts', count: 42, group: 'Content type'},
    {value: 'support', label: 'Support cases', count: 17, group: 'Content type'},
    {value: 'english', label: 'English', count: 156, group: 'Language'},
    {value: 'french', label: 'French', count: 23, group: 'Language'},
    {value: 'spanish', label: 'Spanish', count: 8, group: 'Language'},
];

function Example() {
    const [selection, setSelection] = useState(['documentation', 'english']);

    return (
        <Facet
            title="Sources"
            data={sourceOptions}
            selection={selection}
            onChange={setSelection}
            searchPlaceholder="Search sources"
        />
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
