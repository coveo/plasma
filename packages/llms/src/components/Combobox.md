---
name: Combobox
description: Building blocks for a custom dropdown picker (combobox, listbox, searchable picker) opened from an input or a button; for a standard form field, use Select or MultiSelect.
---

# Guidelines

## Overview

`Combobox` gives the parts of a dropdown picker (target, dropdown, options, search) so a team can build one that the standard inputs do not cover. Users get the same keyboard and option states as in `Select`.

## When to use

- A picker needs a layout or behavior that `Select`, `MultiSelect` and `Menu` cannot express.

## When not to use

- If the floating panel holds content that is not a list of options, use `Popover`.

## Best practices

- Don't use `Combobox` when `Select` or `MultiSelect` covers the need; use `Select` or `MultiSelect`, because they carry the label, error and read-only handling.
- Always make the dropdown at least as wide as its `Button` or `ActionIcon` target.
- Always mark the current value with `active` on its `Combobox.Option`.
- Add `Combobox.Search` when the options overflow the dropdown.
- Add `Combobox.Empty` when the picker has `Combobox.Search`, so a search with no match says so.
- Show a `Loader` in `Combobox.Options` while the options load.

# API reference

## Interaction notes

- `Combobox` MUST have a `store` from `useCombobox`, because the target opens and closes the dropdown only through it.
- `Combobox.Target` MUST have `targetType="button"` when its child is a `Button` or `ActionIcon`, because Space and Enter open the dropdown only with it.

## Props

_No additional props beyond the Mantine base component._

## Sub-components

All sub-components are standard Mantine.

- `Combobox.Target`
- `Combobox.EventsTarget`
- `Combobox.DropdownTarget`
- `Combobox.Dropdown`
- `Combobox.Options`
- `Combobox.Option`
- `Combobox.Group`
- `Combobox.Search`
- `Combobox.Empty`
- `Combobox.Header`
- `Combobox.Footer`
- `Combobox.Chevron`
- `Combobox.ClearButton`
- `Combobox.HiddenInput`

## Usage

A sort picker opened from a button. `useCombobox` holds the open state, and the current choice is the `active` option.

```tsx
import {Button, Combobox, useCombobox} from '@coveord/plasma-mantine';
import {useState} from 'react';

const sortOptions = [
    {value: 'name', label: 'Name'},
    {value: 'modified', label: 'Last modified'},
    {value: 'size', label: 'Size'},
];

// Sort picker opened from a button: the current choice is marked `active`.
function SortPicker({onSort}: {onSort: (value: string) => void}) {
    const [sort, setSort] = useState('name');
    const combobox = useCombobox({onDropdownClose: () => combobox.resetSelectedOption()});
    const current = sortOptions.find((option) => option.value === sort);

    return (
        <Combobox
            store={combobox}
            onOptionSubmit={(value) => {
                setSort(value);
                onSort(value);
                combobox.closeDropdown();
            }}
        >
            <Combobox.Target targetType="button">
                <Button.Secondary rightSection={<Combobox.Chevron />} onClick={() => combobox.toggleDropdown()}>
                    Sort by: {current?.label}
                </Button.Secondary>
            </Combobox.Target>
            <Combobox.Dropdown>
                <Combobox.Options>
                    {sortOptions.map((option) => (
                        <Combobox.Option key={option.value} value={option.value} active={option.value === sort}>
                            {option.label}
                        </Combobox.Option>
                    ))}
                </Combobox.Options>
            </Combobox.Dropdown>
        </Combobox>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
