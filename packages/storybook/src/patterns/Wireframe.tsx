import {
    Box,
    createTheme,
    Group,
    MantineProvider,
    plasmaCSSVariablesResolver,
    Stack,
    Text,
    useComputedColorScheme,
} from '@coveord/plasma-mantine';
import {IconDots} from '@coveord/plasma-react-icons';
import {type ReactNode, useMemo} from 'react';
import {useDocsPrimaryColor} from '../../.storybook/DocsPrimaryColor.js';
import classes from './Wireframe.module.css';

/**
 * Building blocks of the schematic wireframes on the pattern pages in `src/patterns/`.
 *
 * A wireframe is a drawing, not a screen: gray bars stand in for the chrome and the content, and only what the pattern
 * is about uses real Plasma components, with generic labels. See the `plasma-pattern-docs` skill for the full recipe.
 */

const WIREFRAME_CLASS = 'pattern-wireframe';

/** Merged into the Plasma theme: the primary color picked in the toolbar, and a smaller scale and type. */
const createWireframeTheme = (primaryColor: string) =>
    createTheme({
        primaryColor,
        scale: 0.85,
        components: {
            // The page header of a wireframe: no padding, and a quiet title (`md`, weight 500, never bold).
            PlasmaHeader: {defaultProps: {p: 0}, classNames: {title: classes.headerTitle}},
        },
        // `scale` only affects rem values, and the Plasma font sizes are in px.
        fontSizes: {xxs: '9px', xs: '10px', sm: '12px', md: '14px', lg: '15px', xl: '17px'},
    });

export const WireframeTheme = ({children}: {children: ReactNode}) => {
    const scheme = useComputedColorScheme('light');
    const primaryColor = useDocsPrimaryColor();
    const theme = useMemo(() => createWireframeTheme(primaryColor), [primaryColor]);
    return (
        <MantineProvider
            theme={theme}
            cssVariablesSelector={`.${WIREFRAME_CLASS}`}
            cssVariablesResolver={plasmaCSSVariablesResolver}
            forceColorScheme={scheme}
            getRootElement={() => undefined}
            withGlobalClasses={false}
        >
            <div className={WIREFRAME_CLASS} data-mantine-color-scheme={scheme}>
                {children}
            </div>
        </MantineProvider>
    );
};

/** The color of the frame borders and of the placeholder bars. */
export const line = 'var(--mantine-color-default-border)';

interface BarProps {
    w: number | string;
    h?: number;
    c?: string;
    radius?: number | string;
}

/** A placeholder for text or any content the pattern is not about. */
export const Bar = ({w, h = 8, c = line, radius = 4}: BarProps) => (
    <Box className={classes.bar} w={w} h={h} bg={c} bdrs={radius} />
);

/** The product's side navigation: navy, with a glow of the primary color and one highlighted item. */
export const SchematicSideBar = () => (
    <Stack className={classes.sideBar} w="18%" gap={8} p="sm">
        <Bar w="75%" h={10} c="rgb(255 255 255 / 90%)" />
        {[3, 3, 2].map((count, section) => (
            <Stack key={section} gap={8} mt="xs">
                <Bar w="45%" h={6} c="rgb(255 255 255 / 16%)" />
                {Array.from({length: count}, (_, i) =>
                    section === 0 && i === 1 ? (
                        <Box key={i} className={classes.sideBarActiveItem} p={6} mx={-6}>
                            <Bar w="60%" c="var(--mantine-primary-color-3)" />
                        </Box>
                    ) : (
                        <Bar key={i} w={`${85 - i * 12}%`} c="rgb(255 255 255 / 30%)" />
                    ),
                )}
            </Stack>
        ))}
    </Stack>
);

/**
 * The dotted background a wireframe sits on. Holds one frame, or several side by side. It stays in the docs theme, so
 * text placed on it next to the frames reads like the rest of the page.
 */
export const WireframeCanvas = ({children}: {children: ReactNode}) => (
    <Box className={classes.canvas} my="md" p="lg">
        {children}
    </Box>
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

/** A 4:3 frame of a product page on a dotted background, in the theme picked in Storybook. */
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
        <WireframeTheme>
            <Group
                className={classes.frame}
                role="img"
                aria-label={label}
                gap={0}
                align="stretch"
                wrap="nowrap"
                bg="var(--mantine-color-body)"
                mx="auto"
            >
                {withSideBar && <SchematicSideBar />}
                <Stack className={classes.main} gap={0}>
                    {withTopBar && (
                        <Group className={classes.topBar} justify="flex-end" gap="xs" px="sm" h={32}>
                            <Bar w={90} h={12} c="var(--mantine-color-default-hover)" />
                            <Bar w={16} h={16} c="var(--mantine-color-dimmed)" radius="50%" />
                        </Group>
                    )}
                    {bare ? (
                        children
                    ) : (
                        <Stack className={classes.content} gap="sm" px="md" py="sm">
                            {children}
                        </Stack>
                    )}
                    {footer}
                </Stack>
            </Group>
        </WireframeTheme>
    );
    return withCanvas ? <WireframeCanvas>{frame}</WireframeCanvas> : frame;
};

/** The caption under a wireframe. */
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
    /** Whether each row ends with the button opening its actions. */
    rowActions?: boolean;
}

/** A table drawn as rows of bars, under a header row. */
export const SchematicTable = ({rowCount = 6, selected, rowActions}: SchematicTableProps) => {
    const rows = tableRows.slice(0, rowCount);
    return (
        <Box className={classes.table}>
            {[rows[0], ...rows].map((widths, i) => (
                <Group
                    key={i}
                    className={classes.tableRow}
                    gap="5%"
                    wrap="nowrap"
                    px="sm"
                    py={8}
                    bg={
                        i === 0
                            ? 'var(--mantine-color-default-hover)'
                            : i === selected
                              ? 'var(--mantine-primary-color-light)'
                              : undefined
                    }
                >
                    {widths.map((w, j) => (
                        <Bar key={j} w={w} h={6} c={i === 0 ? 'var(--mantine-color-dimmed)' : line} />
                    ))}
                    {rowActions && i > 0 ? (
                        <Box ml="auto" h={6} display="flex" style={{alignItems: 'center'}}>
                            <IconDots size={12} />
                        </Box>
                    ) : null}
                </Group>
            ))}
        </Box>
    );
};

/** A form field: a label bar over an input holding a value bar. */
export const SchematicField = ({w}: {w: number | string}) => (
    <Stack gap={4}>
        <Bar w={60} h={5} c="var(--mantine-color-dimmed)" />
        <Box className={classes.field} h={20} px={6} display="flex">
            <Bar w={w} h={5} />
        </Box>
    </Stack>
);

const Card = ({children}: {children: ReactNode}) => (
    <Stack className={classes.card} gap="xs" p="sm">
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
