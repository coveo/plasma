---
'@coveord/plasma-mantine': minor
---

Render `Tree` rows with the Plasma design and add the `withCheckbox` and `renderIcon` props

`Tree` now renders each row like the options of `Select` and the items of `Menu`: 32px high, with a hover background, a primary light background when selected, and a chevron on the nodes that have children. The connecting lines of `withLines` are centered on the taller rows. A `renderNode` you pass still replaces the Plasma row; spread `elementProps` on it to keep the row styles.

Set `withCheckbox` to show a checkbox in each row, bound to the checked state of the tree controller, and `renderIcon` to show a leading icon. Disable a node with `nodeProps: {disabled: true}` in its data: the row shows the disabled color and can't be selected or checked by click, keyboard or range selection, and checking its parent leaves it as it is. With `withCheckbox`, each tree item exposes `aria-checked`, and the Space key checks the focused node instead of expanding it. `Tree` is now listed in `@coveord/plasma-mantine/components.json` as a Plasma component.

```tsx
<Tree
    data={data}
    withCheckbox
    renderIcon={({hasChildren}) => (hasChildren ? <IconFolder size={16} /> : <IconFile size={16} />)}
/>
```
