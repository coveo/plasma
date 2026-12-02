import {
    Box,
    MantineThemeProvider,
    plasmaCSSVariablesResolver,
    Group,
    Stack,
    Text,
    useMantineTheme,
} from '@coveord/plasma-mantine';
import type {CSSProperties, ReactNode} from 'react';

/**
 * Building blocks of the schematic wireframes on the pattern pages in `src/patterns/`.
 *
 * A wireframe is a drawing, not a screen: gray bars stand in for the chrome and the content, and only what the pattern
 * is about uses real Plasma components, with generic labels. See the `plasma-pattern-docs` skill for the full recipe.
 */

/** The color of the frame borders and of the placeholder bars. */
export const line = 'var(--mantine-color-default-border)';

/** Quiet page title for a `Header variant="secondary"` inside a wireframe: 13px, weight 500, never bold. */
export const wireframeHeaderStyles = {title: {fontSize: 'var(--mantine-font-size-sm)', fontWeight: 500}};

/**
 * The theme of every wireframe. The products have no dark mode, so the wireframe always uses the light theme variables,
 * whatever the docs theme. Its primary color is `new`, the accent teal of @coveord/plasma-tokens, at shade 6.
 */
export const WireframeTheme = ({children}: {children: ReactNode}) => {
    const theme = {...useMantineTheme(), primaryColor: 'new', primaryShade: 6 as const};
    const {variables, light} = plasmaCSSVariablesResolver(theme);
    return (
        <MantineThemeProvider theme={theme}>
            <Box
                data-mantine-color-scheme="light"
                c="var(--mantine-color-text)"
                style={
                    {
                        ...variables,
                        ...light,
                        colorScheme: 'light',
                        // Quieter type than the docs page: the wireframe only supports the guidance.
                        '--mantine-font-size-xs': '11px',
                        '--mantine-font-size-sm': '13px',
                        '--mantine-color-new-filled': 'var(--mantine-color-new-6)',
                        '--mantine-color-new-filled-hover': 'var(--mantine-color-new-7)',
                        '--mantine-primary-color-filled': 'var(--mantine-color-new-6)',
                        '--mantine-primary-color-filled-hover': 'var(--mantine-color-new-7)',
                        '--coveo-color-text-primary': 'var(--mantine-color-new-6)',
                    } as CSSProperties
                }
            >
                {children}
            </Box>
        </MantineThemeProvider>
    );
};

interface BarProps {
    w: number | string;
    h?: number;
    c?: string;
    radius?: number | string;
}

/** A placeholder for text or any content the pattern is not about. */
export const Bar = ({w, h = 8, c = line, radius = 4}: BarProps) => (
    <Box w={w} h={h} bg={c} style={{borderRadius: radius, flex: 'none'}} />
);

/** The product's side navigation: navy, with a teal glow and one highlighted item. */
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

/** The dotted background a wireframe sits on, in the wireframe theme. Holds one frame, or several side by side. */
export const WireframeCanvas = ({children}: {children: ReactNode}) => (
    <WireframeTheme>
        <Box
            my="md"
            p="lg"
            style={{
                border: `1px solid ${line}`,
                borderRadius: 8,
                // Not the `bg` prop: it sets the `background` shorthand, which would remove the dots.
                backgroundColor: 'var(--mantine-color-gray-0)',
                backgroundImage: `radial-gradient(${line} 1px, transparent 1px)`,
                backgroundSize: '18px 18px',
            }}
        >
            {children}
        </Box>
    </WireframeTheme>
);

interface WireframeProps {
    /** Describes the drawing for screen readers. */
    label: string;
    withSideBar?: boolean;
    withTopBar?: boolean;
    /** Sits at the bottom of the frame, under the content, such as a sticky footer. */
    footer?: ReactNode;
    /** Renders the children as they are, without the padded content area. */
    bare?: boolean;
    /** Draws the frame alone, for several frames placed together in one `WireframeCanvas`. */
    withCanvas?: boolean;
    children: ReactNode;
}

/** A 4:3 frame of a product page on a dotted background, in the wireframe theme. */
export const Wireframe = ({
    label,
    withSideBar = true,
    withTopBar = true,
    footer,
    bare = false,
    withCanvas = true,
    children,
}: WireframeProps) => {
    const frame = (
        <Group
            role="img"
            aria-label={label}
            gap={0}
            align="stretch"
            wrap="nowrap"
            bg="var(--mantine-color-body)"
            maw={560}
            mx="auto"
            style={{
                border: `1px solid ${line}`,
                borderRadius: 8,
                overflow: 'hidden',
                aspectRatio: '4 / 3',
                // Makes the frame the containing block of fixed elements, so a modal and its overlay stay inside it.
                transform: 'translateZ(0)',
            }}
        >
            {withSideBar && <SchematicSideBar />}
            <Stack gap={0} style={{flex: 1, minWidth: 0}}>
                {withTopBar && (
                    <Group justify="flex-end" gap="xs" px="sm" h={32} style={{borderBottom: `1px solid ${line}`}}>
                        <Bar w={90} h={12} c="var(--mantine-color-default-hover)" />
                        <Bar w={16} h={16} c="var(--mantine-color-dimmed)" radius="50%" />
                    </Group>
                )}
                {bare ? (
                    children
                ) : (
                    <Stack gap="sm" px="md" py="sm" style={{flex: 1, minHeight: 0}}>
                        {children}
                    </Stack>
                )}
                {footer}
            </Stack>
        </Group>
    );
    return withCanvas ? <WireframeCanvas>{frame}</WireframeCanvas> : <WireframeTheme>{frame}</WireframeTheme>;
};

/** The caption under a wireframe, in the docs theme. */
export const WireframeCaption = ({children}: {children: ReactNode}) => (
    <Text size="sm" c="dimmed" ta="center" mb="md">
        {children}
    </Text>
);

const tableRows = [
    ['28%', '18%', '14%', '10%'],
    ['24%', '20%', '11%', '12%'],
    ['30%', '15%', '13%', '9%'],
    ['22%', '19%', '12%', '11%'],
    ['26%', '16%', '14%', '10%'],
    ['24%', '18%', '12%', '10%'],
];

interface SchematicTableProps {
    /** The number of rows under the header, up to 6. */
    rowCount?: number;
    /** The row to highlight, from 1. */
    selected?: number;
}

/** A table drawn as rows of bars, under a header row. */
export const SchematicTable = ({rowCount = 6, selected}: SchematicTableProps) => {
    const rows = tableRows.slice(0, rowCount);
    return (
        <Box style={{border: `1px solid ${line}`, borderRadius: 8, overflow: 'hidden'}}>
            {[rows[0], ...rows].map((widths, i) => (
                <Group
                    key={i}
                    gap="5%"
                    wrap="nowrap"
                    px="sm"
                    py={8}
                    bg={
                        i === 0
                            ? 'var(--mantine-color-default-hover)'
                            : i === selected
                              ? 'var(--mantine-color-new-0)'
                              : undefined
                    }
                    style={{borderTop: i ? `1px solid ${line}` : undefined}}
                >
                    {widths.map((w, j) => (
                        <Bar key={j} w={w} h={6} c={i === 0 ? 'var(--mantine-color-dimmed)' : line} />
                    ))}
                </Group>
            ))}
        </Box>
    );
};

/** A form field: a label bar over an input holding a value bar. */
export const SchematicField = ({w}: {w: number | string}) => (
    <Stack gap={4}>
        <Bar w={60} h={5} c="var(--mantine-color-dimmed)" />
        <Box h={20} px={6} display="flex" style={{alignItems: 'center', border: `1px solid ${line}`, borderRadius: 4}}>
            <Bar w={w} h={5} />
        </Box>
    </Stack>
);

const Card = ({children}: {children: ReactNode}) => (
    <Stack gap="xs" p="sm" style={{flex: 1, minWidth: 0, border: `1px solid ${line}`, borderRadius: 8}}>
        <Text size="xs" fw={500}>
            Group title
        </Text>
        {children}
    </Stack>
);

/** A group of read-only values, each a label bar over a value bar. */
export const ReadOnlyCard = ({values}: {values: Array<number | string>}) => (
    <Card>
        {values.map((w, i) => (
            <Stack key={i} gap={4}>
                <Bar w={60} h={5} c="var(--mantine-color-dimmed)" />
                <Bar w={w} h={6} />
            </Stack>
        ))}
    </Card>
);

/** A group of form fields. */
export const EditableCard = ({values}: {values: Array<number | string>}) => (
    <Card>
        {values.map((w, i) => (
            <SchematicField key={i} w={w} />
        ))}
    </Card>
);
