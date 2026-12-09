---
name: Tree
description: Tree view of nested, expandable nodes for browsing, selecting or checking items in a hierarchy; for an application's main menu, use Navigation.
---

# Guidelines

## Overview

`Tree` shows nested items as branches that users expand and collapse to find, select or check an item in a hierarchy.

## When to use

- Users select or check items inside a hierarchy.
- Users expand and collapse branches to find an item.

## When not to use

- If the hierarchy is the application's primary navigation, use `Navigation`.
- If sections of page content show and hide, use `Accordion`.

## Best practices

- Always give the tree an accessible name with `aria-label` or `aria-labelledby`.
- Always show hover, selected and disabled states on rows.
- Always show a partly checked parent as indeterminate when nodes have checkboxes.
- Always set lines, checkboxes, icons and search for the whole tree, never node by node.
- Always match the row height, padding, radius and state colors of `Select.Item` and `Menu.Item`.
- Don't use checkboxes together with click selection in one tree, and use checkboxes for multiple selection instead, because two selection models make a click ambiguous.
- Add a search input that filters the nodes when they overflow the container.
- Truncate a label that can exceed the row width with `EllipsisText`.

# API reference

## States

- `Tree` has no `disabled` prop: `renderNode` draws the disabled state.
- `renderNode` draws the indeterminate checkbox from `tree.isNodeIndeterminate`.

## Interaction notes

- `Tree` MUST have `elementProps` spread on the root element of `renderNode`, because clicks reach a node only through them.
- `Tree` MUST have a `data` array with a stable reference, defined outside the component or memoized.
- `Tree` MUST have `checkOnSpace` and `expandOnSpace={false}` when nodes have checkboxes, because only Space can check a node.
- `Tree` SHOULD have `expandOnClick={false}` when `selectOnClick` is on, because a row click would both expand and select.
- One `renderNode` draws every node, so checkbox and icon markup goes there, not in a node's `label`.
- `filterTreeData` filters `data` for a search input.

## Props

_No additional props beyond the Mantine base component._

## TypeScript namespace aliases

These type-only aliases are available for annotations and do not add runtime static properties.

- `Tree.Props`
- `Tree.StylesNames`
- `Tree.Factory`
- `Tree.NodeData`
- `Tree.RenderNodePayload`

## Usage

A field picker with checkboxes. `useTree` holds the checked state, and `renderNode` draws each node.

```tsx
import {Checkbox, Group, Tree, useTree, type RenderTreeNodePayload, type TreeNodeData} from '@coveord/plasma-mantine';
import {IconChevronDown} from '@coveord/plasma-react-icons';

// Defined outside the component so the array keeps the same reference between renders.
const fieldGroups: TreeNodeData[] = [
    {
        value: 'content',
        label: 'Content',
        children: [
            {value: 'content/title', label: 'Title'},
            {value: 'content/author', label: 'Author'},
        ],
    },
    {value: 'system', label: 'System', children: [{value: 'system/date', label: 'Date'}]},
];

function FieldNode({node, expanded, hasChildren, elementProps, tree}: RenderTreeNodePayload) {
    const checked = tree.isNodeChecked(node.value);
    return (
        <Group gap="xs" {...elementProps}>
            {/* A labelled checkbox exposes the checked and mixed state; the tree item keeps focus and Space. */}
            <Checkbox
                aria-label={String(node.label)}
                tabIndex={-1}
                checked={checked}
                indeterminate={tree.isNodeIndeterminate(node.value)}
                onClick={(event) => event.stopPropagation()}
                onKeyDown={(event) => event.code === 'Space' && event.stopPropagation()}
                onChange={() => (checked ? tree.uncheckNode(node.value) : tree.checkNode(node.value))}
            />
            <span>{node.label}</span>
            {hasChildren && <IconChevronDown size={16} style={{transform: expanded ? 'rotate(180deg)' : undefined}} />}
        </Group>
    );
}

// Pick the fields to export: checking a group checks its fields, and a partly checked group shows as indeterminate.
function FieldPicker({onChange}: {onChange: (fields: string[]) => void}) {
    const tree = useTree({onCheckedStateChange: onChange});
    return (
        <Tree
            aria-label="Fields to export"
            data={fieldGroups}
            tree={tree}
            renderNode={FieldNode}
            checkOnSpace
            expandOnSpace={false}
        />
    );
}
```

---

[Full Plasma documentation]({{BASE_URL}})
