# Pattern wireframes

The wireframe on a pattern page is a **supporting visual**. It shows the shape of the pattern at a glance and must not
compete with the guidance around it. It matches the drawings in the design team's pattern artifact: a schematic
Administration Console screen, not a realistic one.

## Look

| Aspect     | Rule                                                                                                                             |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Style      | Schematic. Chrome and content are gray placeholder bars, not real data.                                                          |
| Components | Only what the pattern is about is a real Plasma component (for example `Header`, `Tabs`, `Button`), clickable.                   |
| Labels     | Generic: "Title", "Tab", "Sub-tab", "Section title", "Action", "Add". No product data.                                           |
| Size       | Frame `maw={560}`, `aspectRatio: '4 / 3'`, centered on a dotted background.                                                      |
| Type       | Small and quiet: `Header variant="secondary"`, `Tabs.Tab fz="xs"`, `Button size="xs"`, section titles `Text size="xs" fw={500}`. |
| Actions    | The page's primary action, in the `Header`, is `Button.Primary`. Actions deeper in the content are `Button.Secondary`.           |
| Colors     | Tokens, not the Storybook primary (blue): wrap the demo in `WireframeTheme`.                                                     |
| Theme      | Always light. The products have no dark mode, so the wireframe stays light when the docs switch to dark.                         |
| A11y       | The frame has `role="img"` and an `aria-label` that describes the drawing in one sentence.                                       |

## Color tokens

| Element                       | Token                                   | Variable                                                                                    |
| ----------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------- |
| Primary button, tab indicator | accent teal 6 (`#0ba893`)               | `--mantine-color-new-6`                                                                     |
| Sidebar background            | primary navy 9 (`#181d3a`)              | `--mantine-color-navy-9`                                                                    |
| Sidebar glow                  | accent teal 6 at 45%                    | `color-mix(…new-6 45%…)`                                                                    |
| Sidebar selected item         | accent teal 5 at 40%, bar accent teal 3 | `--mantine-color-new-5`, `-3`                                                               |
| Placeholder bars, borders     | theme border and hover colors           | `--mantine-color-default-border`, `--mantine-color-default-hover`, `--mantine-color-dimmed` |

`new` is the Plasma theme color built from the accent teal of `@coveord/plasma-tokens`. The docs pages default to
blue, so `WireframeTheme` switches the primary color to `new` at shade 6 for the wireframe only. Plasma resolves
`--mantine-primary-color-filled` and `--coveo-color-text-primary` at the page root, so they are overridden on the
wrapper too; `Button.Secondary` reads `--coveo-color-text-primary`.

To stay light, `WireframeTheme` sets the theme's light-mode variables (from `plasmaCSSVariablesResolver`) on the
wrapper, with `data-mantine-color-scheme="light"` and `color-scheme: light`. This works for the components used here
(`Header`, `Tabs`, `Button`, `Text`, `InfoToken`) because their colors come from theme variables. If you add another
component, check it with the docs in dark mode: a component with dark-only CSS rules may need its variables set too.

## Building blocks

Copy these exports into the `.mdx` file, after the imports. Import `Box`, `Group`, `Stack`, `MantineThemeProvider`,
`plasmaCSSVariablesResolver` and `useMantineTheme` from `@coveord/plasma-mantine`.

```jsx
export const WireframeTheme = ({children}) => {
    // The products have no dark mode, so the wireframe always uses the light theme variables, whatever the docs theme.
    // Its primary color is `new`, the accent teal of @coveord/plasma-tokens, at shade 6.
    const theme = {...useMantineTheme(), primaryColor: 'new', primaryShade: 6};
    const {variables, light} = plasmaCSSVariablesResolver(theme);
    return (
        <MantineThemeProvider theme={theme}>
            <Box
                data-mantine-color-scheme="light"
                c="var(--mantine-color-text)"
                style={{
                    ...variables,
                    ...light,
                    colorScheme: 'light',
                    '--mantine-color-new-filled': 'var(--mantine-color-new-6)',
                    '--mantine-color-new-filled-hover': 'var(--mantine-color-new-7)',
                    '--mantine-primary-color-filled': 'var(--mantine-color-new-6)',
                    '--mantine-primary-color-filled-hover': 'var(--mantine-color-new-7)',
                    '--coveo-color-text-primary': 'var(--mantine-color-new-6)',
                }}
            >
                {children}
            </Box>
        </MantineThemeProvider>
    );
};

export const line = 'var(--mantine-color-default-border)';

export const Bar = ({w, h = 8, c = line, radius = 4}) => (
    <Box w={w} h={h} bg={c} style={{borderRadius: radius, flex: 'none'}} />
);

export const rows = [
    ['28%', '18%', '14%', '10%'],
    ['24%', '20%', '11%', '12%'],
    ['30%', '15%', '13%', '9%'],
    ['22%', '19%', '12%', '11%'],
    ['26%', '16%', '14%', '10%'],
];

export const SchematicSideBar = () => (
    <Stack
        w="18%"
        gap={8}
        p="sm"
        style={{
            flex: 'none',
            background:
                'linear-gradient(161deg, color-mix(in srgb, var(--mantine-color-new-6) 45%, transparent), transparent 45%), var(--mantine-color-navy-9)',
        }}
    >
        <Bar w="75%" h={10} c="rgb(255 255 255 / 90%)" />
        {[3, 3, 2].map((count, section) => (
            <Stack key={section} gap={8} mt="xs">
                <Bar w="45%" h={6} c="rgb(255 255 255 / 16%)" />
                {Array.from({length: count}, (_, i) =>
                    section === 0 && i === 1 ? (
                        <Box
                            key={i}
                            p={6}
                            mx={-6}
                            style={{
                                borderRadius: 6,
                                background: 'color-mix(in srgb, var(--mantine-color-new-5) 40%, transparent)',
                            }}
                        >
                            <Bar w="60%" c="var(--mantine-color-new-3)" />
                        </Box>
                    ) : (
                        <Bar key={i} w={`${85 - i * 12}%`} c="rgb(255 255 255 / 30%)" />
                    ),
                )}
            </Stack>
        ))}
    </Stack>
);

export const SchematicTable = () => (
    <Box style={{border: `1px solid ${line}`, borderRadius: 8, overflow: 'hidden'}}>
        {[rows[0], ...rows].map((widths, i) => (
            <Group
                key={i}
                gap="5%"
                wrap="nowrap"
                px="sm"
                py={8}
                bg={i === 0 ? 'var(--mantine-color-default-hover)' : undefined}
                style={{borderTop: i ? `1px solid ${line}` : undefined}}
            >
                {widths.map((w, j) => (
                    <Bar key={j} w={w} h={6} c={i === 0 ? 'var(--mantine-color-dimmed)' : line} />
                ))}
            </Group>
        ))}
    </Box>
);

// The frame: dotted background, then a 4:3 screen with the sidebar, the top bar and the page.
export const Wireframe = ({label, withSideBar = true, children}) => (
    <Box
        my="md"
        p="lg"
        bg="var(--mantine-color-gray-0)"
        style={{
            border: `1px solid ${line}`,
            borderRadius: 8,
            backgroundImage: `radial-gradient(${line} 1px, transparent 1px)`,
            backgroundSize: '18px 18px',
        }}
    >
        <Group
            role="img"
            aria-label={label}
            gap={0}
            align="stretch"
            wrap="nowrap"
            bg="var(--mantine-color-body)"
            maw={560}
            mx="auto"
            style={{border: `1px solid ${line}`, borderRadius: 8, overflow: 'hidden', aspectRatio: '4 / 3'}}
        >
            {withSideBar && <SchematicSideBar />}
            <Stack gap={0} style={{flex: 1, minWidth: 0}}>
                <Group justify="flex-end" gap="xs" px="sm" h={32} style={{borderBottom: `1px solid ${line}`}}>
                    <Bar w={90} h={12} c="var(--mantine-color-default-hover)" />
                    <Bar w={16} h={16} c="var(--mantine-color-dimmed)" radius="50%" />
                </Group>
                <Stack gap="sm" px="md" py="sm">
                    {children}
                </Stack>
            </Stack>
        </Group>
    </Box>
);
```

## Page header inside the frame

```jsx
<Header p={0} variant="secondary" description={<Bar w={160} h={6} />}>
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
<Unstyled>
    <WireframeTheme>
        <Wireframe label="A page with … (one sentence describing the drawing).">
            {/* header, then the pattern */}
        </Wireframe>
    </WireframeTheme>
</Unstyled>
```

Hide the sidebar (`withSideBar={false}`) for screens the product shows without navigation, such as a full-page
form. For a modal, draw the page underneath with bars and put the real `Modal` content in an absolutely positioned
box over a dimmed overlay inside the frame, rather than opening a real portal-based `Modal`.
