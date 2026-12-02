# Pattern wireframes

The wireframe on a pattern page is a **supporting visual**. It shows the shape of the pattern at a glance and must not
compete with the guidance around it. It matches the drawings in the design team's pattern artifact: a schematic
Administration Console screen, not a realistic one.

## Look

| Aspect      | Rule                                                                                                                                                                                                                                                                                                            |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Style       | Schematic. Chrome and content are gray placeholder bars, not real data.                                                                                                                                                                                                                                         |
| Components  | Only what the pattern is about is a real Plasma component (for example `Header`, `Tabs`, `Button`), clickable.                                                                                                                                                                                                  |
| Labels      | Generic: "Title", "Tab", "Sub-tab", "Section title", "Action", "Add". No product data.                                                                                                                                                                                                                          |
| Interaction | Only what the pattern itself does: tabs switch, a modal opens and closes, steps advance. No extra controls (sliders, toggles) added just to animate the drawing: they add visual noise.                                                                                                                         |
| Size        | Frame `maw={560}`, `aspectRatio: '4 / 3'`, centered on a dotted background.                                                                                                                                                                                                                                     |
| Type        | Small and quiet: inside the wireframe `xs` is 11 px and `sm` is 13 px (set by `WireframeTheme`). The page title is 13 px at weight 500, never bold (`styles={wireframeHeaderStyles}` on `Header variant="secondary"`). Tabs `fz="xs"`, buttons `size="xs"`, section and group titles `Text size="xs" fw={500}`. |
| Actions     | The page's primary action, in the `Header`, is `Button.Primary`. Actions deeper in the content are `Button.Secondary`.                                                                                                                                                                                          |
| Colors      | Tokens, not the Storybook primary (blue): `Wireframe` applies `WireframeTheme`.                                                                                                                                                                                                                                 |
| Theme       | Always light. The products have no dark mode, so the wireframe stays light when the docs switch to dark.                                                                                                                                                                                                        |
| A11y        | The frame has `role="img"` and an `aria-label` that describes the drawing in one sentence.                                                                                                                                                                                                                      |

## Color tokens

| Element                       | Token                                   | Variable                                                                                    |
| ----------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------- |
| Primary button, tab indicator | accent teal 6 (`#0ba893`)               | `--mantine-color-new-6`                                                                     |
| Sidebar background            | primary navy 9 (`#181d3a`)              | `--mantine-color-navy-9`                                                                    |
| Sidebar glow                  | accent teal 6 at 45%                    | `color-mix(…new-6 45%…)`                                                                    |
| Sidebar selected item         | accent teal 5 at 40%, bar accent teal 3 | `--mantine-color-new-5`, `-3`                                                               |
| Placeholder bars, borders     | theme border and hover colors           | `--mantine-color-default-border`, `--mantine-color-default-hover`, `--mantine-color-dimmed` |
| Unsaved-changes dot on a tab  | accent yellow 6 (`#e2b104`)             | `--mantine-color-warning-6` (the theme's `yellow` isn't the token yellow)                   |

`new` is the Plasma theme color built from the accent teal of `@coveord/plasma-tokens`. The docs pages default to
blue, so `WireframeTheme` switches the primary color to `new` at shade 6 for the wireframe only. Plasma resolves
`--mantine-primary-color-filled` and `--coveo-color-text-primary` at the page root, so they are overridden on the
wrapper too; `Button.Secondary` reads `--coveo-color-text-primary`.

To stay light, `WireframeTheme` sets the theme's light-mode variables (from `plasmaCSSVariablesResolver`) on the
wrapper, with `data-mantine-color-scheme="light"` and `color-scheme: light`. This works for the components used here
(`Header`, `Tabs`, `Button`, `Text`, `InfoToken`) because their colors come from theme variables. If you add another
component, check it with the docs in dark mode: a component with dark-only CSS rules may need its color set directly.
`CloseButton` is one: see the modal section below.

## Building blocks

The blocks live in `packages/storybook/src/patterns/Wireframe.tsx`. Import them from there (`'../Wireframe'` in a
group folder) instead of declaring them in the page; when a second page needs a new block, add it to that file.

| Export                         | What it draws                                                                                                           |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| `Wireframe`                    | The frame: dotted background, a 4:3 screen with the sidebar, the top bar and a padded content area, in `WireframeTheme` |
| `WireframeCaption`             | The caption under the frame, in the docs theme                                                                          |
| `WireframeTheme`               | The light, teal theme. `Wireframe` applies it; use it directly only for a drawing without the frame                     |
| `wireframeHeaderStyles`        | The quiet page title for `Header variant="secondary"`                                                                   |
| `line`, `Bar`                  | The border color, and a placeholder bar for text or content                                                             |
| `SchematicSideBar`             | The navy side navigation with one highlighted item                                                                      |
| `SchematicTable`               | A table as rows of bars, with `rowCount` and an optional `selected` row                                                 |
| `SchematicField`               | A form field: a label bar over an input                                                                                 |
| `ReadOnlyCard`, `EditableCard` | A titled group of read-only values or of fields                                                                         |

`Wireframe` props: `label` (required, the `aria-label`), `withSideBar` and `withTopBar` (default `true`), `footer`
(for a sticky footer at the bottom of the frame), and `bare` (renders the children without the padded content area).

## Page header inside the frame

```jsx
<Header p={0} variant="secondary" styles={wireframeHeaderStyles} description={<Bar w={160} h={6} />}>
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

```jsx
export const BrowsePageDemo = () => (
    <Wireframe label="A page with … (one sentence describing the drawing).">{/* header, then the pattern */}</Wireframe>
);

<Unstyled>
    <BrowsePageDemo />
    <WireframeCaption>One sentence on what the drawing shows.</WireframeCaption>
</Unstyled>;
```

Hide the sidebar (`withSideBar={false}`) for screens the product shows without navigation, such as a full-page
form. Also hide the top bar (`withTopBar={false}`) for pages outside the product shell, such as the Boundaries page.

## A modal in the wireframe

Use the real Plasma `Modal`. The frame's `transform: 'translateZ(0)'` makes it the containing block of fixed elements,
so with `withinPortal={false}` the modal and its overlay stay inside the drawing:

```jsx
// Built from its parts so the title isn't a heading in the docs page's table of contents.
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
            {/* CloseButton has a dark-only color rule, so set its light color here. */}
            <Modal.CloseButton c="var(--mantine-color-gray-7)" />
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
