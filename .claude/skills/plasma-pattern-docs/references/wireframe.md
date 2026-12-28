# Pattern wireframes

The wireframe on a pattern page is a **supporting visual**. It shows the shape of the pattern at a glance and must not
compete with the guidance around it. It matches the drawings in the design team's pattern artifact: a schematic
Administration Console screen, not a realistic one.

## Look

| Aspect      | Rule                                                                                                                                                                                                                                                                             |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Style       | Schematic. Chrome and content are gray placeholder bars, not real data.                                                                                                                                                                                                          |
| Components  | Only what the pattern is about is a real Plasma component (for example `Header`, `Tabs`, `Button`), clickable.                                                                                                                                                                   |
| Labels      | Generic: "Title", "Tab", "Sub-tab", "Section title", "Action", "Add". No product data.                                                                                                                                                                                           |
| Interaction | Only what the pattern itself does: tabs switch, a modal opens and closes, steps advance. No extra controls (sliders, toggles) added just to animate the drawing: they add visual noise.                                                                                          |
| Size        | Frame `maw={560}`, `aspectRatio: '4 / 3'`, centered on a dotted background.                                                                                                                                                                                                      |
| Type        | Small and quiet: `WireframeTheme` scales the wireframe down (`scale: 0.85`, smaller font sizes) and gives the `Header` a quiet title, weight 500, never bold. Use the default `Header`. Tabs `fz="xs"`, buttons `size="xs"`, section and group titles `Text size="xs" fw={500}`. |
| Actions     | The page's primary action, in the `Header`, is `Button.Primary`. Actions deeper in the content are `Button.Secondary`.                                                                                                                                                           |
| A11y        | The frame has `role="img"` and an `aria-label` that describes the drawing in one sentence.                                                                                                                                                                                       |

## Colors

`Wireframe` draws in `WireframeTheme`, which takes the primary color picked in the Storybook toolbar (teal, blue, violet…)
and the docs color scheme, light or dark. Use the theme's variables, never a hard-coded palette, so the drawing changes
with them:

| Element                        | Variable                                                                                    |
| ------------------------------ | ------------------------------------------------------------------------------------------- |
| Primary button, tab indicator  | Set by the component from the theme's primary color                                         |
| Highlight (selected row, card) | `--mantine-primary-color-light`, `--mantine-primary-color-filled`                           |
| Sidebar background             | `--mantine-color-navy-9` (the product's navigation is navy in every theme)                  |
| Sidebar glow, selected item    | `--mantine-primary-color-filled` mixed with transparent, bar `--mantine-primary-color-3`    |
| Placeholder bars, borders      | `--mantine-color-default-border`, `--mantine-color-default-hover`, `--mantine-color-dimmed` |
| Unsaved-changes dot on a tab   | `--mantine-color-warning-6` (the theme's `yellow` isn't the token yellow)                   |

## Building blocks

The blocks live in `packages/storybook/src/patterns/Wireframe.tsx`. Import them from there (`'../Wireframe'` in a
group folder) instead of declaring them in the page; when a second page needs a new block, add it to that file. Their
styles live in `Wireframe.module.css`: put new ones there, not in inline `style` objects.

| Export                         | What it draws                                                                                                                    |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `Wireframe`                    | The frame: dotted background, a 4:3 screen with the sidebar, the top bar and a padded content area                               |
| `WireframeCaption`             | The caption under the frame                                                                                                      |
| `WireframeTheme`               | The smaller theme with the toolbar's primary color. `Wireframe` applies it; use it directly only for a drawing without the frame |
| `line`, `Bar`                  | The border color, and a placeholder bar for text or content                                                                      |
| `SchematicSideBar`             | The navy side navigation with one highlighted item                                                                               |
| `SchematicTable`               | A table as rows of bars, with `rowCount` and an optional `selected` row                                                          |
| `SchematicField`               | A form field: a label bar over an input                                                                                          |
| `ReadOnlyCard`, `EditableCard` | A titled group of read-only values or of fields                                                                                  |

`Wireframe` props: `label` (required, the `aria-label`), `withSideBar` and `withTopBar` (default `true`), `footer`
(for a sticky footer at the bottom of the frame), and `bare` (renders the children without the padded content area).

## Page header inside the frame

```jsx
<Header description={<Bar w={160} h={6} />}>
    <Group gap={6} component="span">
        Title
        <InfoToken.Question />
    </Group>
    <Header.Right>
        <Button.Primary size="xs">Action</Button.Primary>
    </Header.Right>
</Header>
```

## Rendering it

```mdx
export const BrowsePageDemo = () => (
    <Wireframe label="A page with … (one sentence describing the drawing).">{/* header, then the pattern */}</Wireframe>
);

<Unstyled>
    <BrowsePageDemo />
    <WireframeCaption>One sentence on what the drawing shows.</WireframeCaption>
</Unstyled>
```

Hide the sidebar (`withSideBar={false}`) for screens the product shows without navigation, such as a full-page
form. Also hide the top bar (`withTopBar={false}`) for pages outside the product shell, such as the Boundaries page.

## A modal in the wireframe

Use the real Plasma `Modal`. The frame's `transform: 'translateZ(0)'` makes it the containing block of fixed elements,
so with `withinPortal={false}` the modal and its overlay stay inside the drawing:

```mdx
{/* Built from its parts so the title isn't a heading in the docs page's table of contents. */}

<Modal.Root
    opened={opened}
    onClose={() => setOpened(false)}
    size={280}
    centered
    withinPortal={false}
    trapFocus={false}
    returnFocus={false}
    lockScroll={false}
    closeOnEscape={false}
    transitionProps={{duration: 0}}
    xOffset={16}
    yOffset={16}
    // The inner layer is fixed with no `left`, so without this it starts where the modal sits in the page flow, after
    // the sidebar, and the modal isn't centered in the frame.
    styles={{inner: {left: 0, right: 0}}}
>
    <Modal.Overlay />
    <Modal.Content aria-label="Title">
        <Modal.Header>
            <Text size="sm" fw={500}>
                Title
            </Text>
            <Modal.CloseButton />
        </Modal.Header>
        <Modal.Body>
            {/* placeholder content */}
            <Modal.Footer>
                <Button.Tertiary size="xs">Cancel</Button.Tertiary>
                <Button.Primary size="xs">Save</Button.Primary>
            </Modal.Footer>
        </Modal.Body>
    </Modal.Content>
</Modal.Root>
```

- `trapFocus`, `returnFocus` and `lockScroll` are off so a modal that starts open doesn't move focus or scroll the docs
  page on load.
- Don't use the `title` prop: it renders an `h2`, which shows up in the docs page's table of contents.
- Cancel is always `Button.Tertiary`.
- Let the user reopen it: wire a button on the page underneath (for example **Action**) to `setOpened(true)`.
- Check that the modal is centered in the frame at the docs' real width (inside the Storybook shell, not only the
  iframe URL): the frame is narrower there.
