---
name: Tree
description: Displays hierarchical data as expandable rows, with optional connecting lines, checkboxes and icons; for an application's main menu, use Navigation.
---

# Guidelines

## Overview

`Tree` shows items nested in parents, such as folders and files or categories and their values. Users expand a parent to see its children, select a row, or check rows to act on several items at once.

Plasma renders each row like the options of a `Select` and the items of a `Menu`: the same height, padding, hover and selected colors. A chevron shows on every row that has children, and the rows with no chevron keep its space so the labels stay aligned.

## When to use

- The items have a parent and child hierarchy that users need to see, such as a folder structure or a category taxonomy.
- Users browse the hierarchy to find and select one item, or check several items at any depth.

## When not to use

- For a flat list of items, use a `List`, or a `Table` when each item has several properties.
- To navigate between pages of the application, use `NavLink` or the `Navigation` components.
- To show and hide sections of page content, use an `Accordion`.
- To pick a value in a form, use a `Select` or a `MultiSelect`. Reserve `Tree` for when the hierarchy matters to the choice.

## Best practices

- Always give the tree an accessible name with `aria-label` or `aria-labelledby`.
- Set the display options on `Tree`, never on single nodes. Checkboxes, icons and lines show on every row or on none, so the rows stay aligned.
- Use selection or checkboxes, rarely both. Select a row (`selectOnClick`) when users pick one item to open or view, such as a tree that drives a detail panel. Show checkboxes when users choose several items to act on at once. Selection and checks are separate states, so showing both makes users wonder which one an action applies to.
- Checking a parent checks all its children except the disabled ones, and a parent shows as indeterminate when only some of its children are checked.
- Show icons only when they help tell items apart, such as folders and files. Use a folder icon for the rows that have children.
- Turn on `withLines` when the tree is deep or long, so users can follow which children belong to which parent.
- Disable a node when users can see it but not select or check it. A disabled row keeps its selected background, and it still expands so its children stay reachable.
- Add a search field above trees that overflow their container. Filter the nodes as the user types, keep the parents of the matches, expand them, and highlight the matching text.
- Avoid nesting deeper than five levels. Plasma designs the rows up to five levels.

## Content guidelines

- Write node labels as short nouns, in the case the item uses in the product, such as a file name or a field name.
- Keep labels to one line. A label that is too long for the row ends with an ellipsis.

## Design decisions

- Display options are set on the `Tree`, not on each node (DL-0282).
- Rows show a hover background, a primary light background with primary text when selected, and the disabled text color when disabled (DL-0283).
- Rows match the options of `Select` and the items of `Menu`: 32px high, `xs` padding and gap, `md` radius and `sm` text (DL-0284, DL-0288).

# API reference

## States

- **Hover** — Rows show the default hover background. Disabled and selected rows don't change on hover.
- **Selected** — Rows show the primary light background, with the label, icon and chevron in the primary text color. Selection needs `selectOnClick` or the `tree` controller. It is separate from the checked state: selecting a row doesn't check it, and checking a row doesn't select it.
- **Disabled** — Set `nodeProps: {disabled: true}` on the node data. The row shows the disabled text color and a disabled checkbox, and its tree item gets `aria-disabled="true"` (`"false"` on the others, so the enabled children of a disabled node stay enabled for assistive technologies). Users can't select or check it with a click, the Space key or a Shift range selection, but a click still expands it when `expandOnClick` is on. Checking a parent leaves its disabled descendants as they are. These rules apply to user input only: calls on your own `useTree` controller, such as `checkAllNodes` or `setCheckedState`, still change disabled nodes. A parent with an unchecked disabled descendant stays indeterminate, as the tree controller reports it; checking it again unchecks its enabled descendants.
- **Expanded** — The chevron points down when the node is expanded and right when it is collapsed.

## Interaction notes

- Clicking a row toggles its expansion (`expandOnClick`, default `true`) and selects it when `selectOnClick` is set.
- Clicking the chevron only toggles the expansion. With `selectOnClick`, you SHOULD set `expandOnClick={false}` so clicking a row only selects it and the chevron expands it.
- Clicking a checkbox only checks or unchecks the node. With `withCheckbox` and the default row, the Space key checks the focused node instead of expanding it (`checkOnSpace` and `expandOnSpace` default to `true` and `false`; a custom `renderNode` keeps Mantine's defaults), and the arrow keys still expand and collapse it. Each tree item exposes its state with `aria-checked`.
- The keyboard behavior is Mantine's: arrow keys move the focus and expand or collapse nodes, and Shift with a click or an arrow key selects a range.
- Search is not a `Tree` prop. Filter the data with `filterTreeData`, expand the results with `getTreeExpandedState`, and wrap the labels in `Highlight`, as shown in the usage below.
- Drag and drop and async loading are not designed in Plasma. They work as in Mantine.

## Props

> Extends: `TreeProps` from `@mantine/core`. Only Plasma-specific props are listed below; refer to Mantine documentation for inherited props.

**`withCheckbox`** `boolean` · optional · default: `false` — Shows a checkbox in each row, bound to the checked state of the tree controller. Clicking it checks or unchecks the node and its children. The Space key checks the focused node, unless `checkOnSpace` is set. Ignored when `renderNode` is set.
**`renderIcon`** `(payload: RenderTreeNodePayload) => ReactNode` · optional · default: `undefined` — Renders the leading icon of each row, for example a folder for nodes with children. Rows show no icon when it is not set. Ignored when `renderNode` is set.

Key Mantine props relevant to Plasma usage patterns:

**`data`** `TreeNodeData[]` · required · default: `undefined` — The nodes to render. MUST keep a stable reference, defined outside the component or memoized: a new array on every render resets the tree in a loop. Set `nodeProps: {disabled: true}` on a node to disable it.
**`tree`** `TreeController` · optional · default: `undefined` — Controller returned by `useTree`. MUST be provided to read or set the expanded, selected or checked state.
**`withLines`** `boolean` · optional · default: `false` — Draws lines that connect each child to its parent.
**`selectOnClick`** `boolean` · optional · default: `false` — Selects a node when its row is clicked.
**`renderNode`** `(payload: RenderTreeNodePayload) => ReactNode` · optional · default: Plasma row — Replaces the Plasma row. SHOULD NOT be used for a design that `withCheckbox` and `renderIcon` already cover. When used, `elementProps` MUST be spread on the row element so it keeps the Plasma row styles.

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `Tree.Props`
- `Tree.StylesNames`
- `Tree.CssVariables`
- `Tree.Factory`
- `Tree.NodeData`
- `Tree.RenderNodePayload`

## Usage

```tsx
import {IconFile, IconFolder} from '@coveord/plasma-react-icons';
import {Tree, type TreeNodeData, useTree} from '@coveord/plasma-mantine';

const data: TreeNodeData[] = [
    {
        label: 'src',
        value: 'src',
        children: [
            {label: 'index.ts', value: 'src/index.ts'},
            {label: 'legacy.ts', value: 'src/legacy.ts', nodeProps: {disabled: true}},
        ],
    },
    {label: 'package.json', value: 'package.json'},
];

function FilePicker() {
    const tree = useTree();
    return (
        <Tree
            aria-label="Files to deploy"
            data={data}
            tree={tree}
            withLines
            withCheckbox
            renderIcon={({hasChildren}) => (hasChildren ? <IconFolder size={16} /> : <IconFile size={16} />)}
        />
    );
}

// Search: filter the data, expand the results and highlight the matches
import {filterTreeData, getTreeExpandedState, Highlight, Stack, TextInput} from '@coveord/plasma-mantine';
import {IconSearch} from '@coveord/plasma-react-icons';
import {useEffect, useMemo, useState} from 'react';

// Assumes string labels: filterTreeData and Highlight both need the label text.
const highlightLabels = (nodes: TreeNodeData[], query: string): TreeNodeData[] =>
    nodes.map((node) => ({
        ...node,
        label: <Highlight highlight={query}>{String(node.label)}</Highlight>,
        children: node.children && highlightLabels(node.children, query),
    }));

function SearchableTree() {
    const [query, setQuery] = useState('');
    const tree = useTree();
    const filteredData = useMemo(() => filterTreeData(data, query), [query]);
    // Memoize the data passed to Tree: a new array on every render resets the tree in a loop.
    const highlightedData = useMemo(() => highlightLabels(filteredData, query), [filteredData, query]);

    useEffect(() => {
        if (query) {
            tree.setExpandedState(getTreeExpandedState(filteredData, '*'));
        }
    }, [filteredData]);

    return (
        <Stack gap="xs">
            <TextInput
                placeholder="Search"
                leftSection={<IconSearch size={16} />}
                value={query}
                onChange={(event) => setQuery(event.currentTarget.value)}
            />
            <Tree aria-label="Files" data={highlightedData} tree={tree} />
        </Stack>
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
