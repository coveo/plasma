import {Anchor, Box, Button, Flex, Group, Header, Stack, StickyFooter, Tabs, Text} from '@coveord/plasma-mantine';
import {IconArrowRight, IconChevronDown, IconSearch} from '@coveord/plasma-react-icons';
import type {ReactNode} from 'react';
import {
    Bar,
    EditableCard,
    line,
    ReadOnlyCard,
    SchematicTable,
    Wireframe,
    WireframeCanvas,
    wireframeHeaderStyles,
} from '../Wireframe';

/**
 * The drawing on an experience page: its phases side by side, each as a small frame of the page template it uses, with
 * the phase name and one sentence under it. It stands for the "At a glance" section of the pattern artifact.
 */

const BreadcrumbTitle = ({children}: {children?: ReactNode}) => (
    <Header p={0} variant="secondary" styles={wireframeHeaderStyles}>
        <Header.Breadcrumbs>
            <Header.BreadcrumbAnchor href="#" single fz="xs">
                Breadcrumb
            </Header.BreadcrumbAnchor>
        </Header.Breadcrumbs>
        Title
        {children}
    </Header>
);

/** A List page: a title with an Add button, a filter and a table. */
export const ListFrame = ({label}: {label: string}) => (
    <Wireframe withCanvas={false} label={label}>
        <Header p={0} variant="secondary" styles={wireframeHeaderStyles}>
            Title
            <Header.Right>
                <Button.Primary size="xs">Add</Button.Primary>
            </Header.Right>
        </Header>
        <Box w={140} h={24} style={{border: `1px solid ${line}`, borderRadius: 4}} />
        <SchematicTable rowCount={5} />
    </Wireframe>
);

/** A Form page: no side navigation, a breadcrumb and title, one form, and a footer with Cancel and Add. */
export const FormFrame = ({label}: {label: string}) => (
    <Wireframe
        withCanvas={false}
        withSideBar={false}
        label={label}
        footer={
            <StickyFooter borderTop px="md" py={8}>
                <Button.Tertiary size="xs">Cancel</Button.Tertiary>
                <Button.Primary size="xs">Add</Button.Primary>
            </StickyFooter>
        }
    >
        <Stack gap="sm" px="16%">
            <BreadcrumbTitle />
            <EditableCard values={['55%', '75%', '40%', '65%']} />
        </Stack>
    </Wireframe>
);

/** A Detail page: a breadcrumb, a title, a Manage menu, tabs and read-only groups. */
export const DetailFrame = ({label, tabs = ['Tab', 'Tab', 'Tab']}: {label: string; tabs?: string[]}) => (
    <Wireframe withCanvas={false} label={label}>
        <BreadcrumbTitle>
            <Header.Right>
                <Button.Secondary size="xs" rightSection={<IconChevronDown size={12} />}>
                    Manage
                </Button.Secondary>
            </Header.Right>
        </BreadcrumbTitle>
        <Tabs defaultValue="tab-0">
            <Tabs.List>
                {tabs.map((tab, i) => (
                    <Tabs.Tab key={i} value={`tab-${i}`} fz="xs" py={6}>
                        {tab}
                    </Tabs.Tab>
                ))}
            </Tabs.List>
            {tabs.map((tab, i) => (
                <Tabs.Panel key={i} value={`tab-${i}`} pt="sm">
                    <Group gap="sm" align="stretch" wrap="nowrap">
                        <ReadOnlyCard values={['55%', '75%', '40%']} />
                        <ReadOnlyCard values={['65%', '45%', '55%']} />
                    </Group>
                </Tabs.Panel>
            ))}
        </Tabs>
    </Wireframe>
);

/** A Lookup page: no page header; an explanation of the ID with a help link and the ID input, an illustration beside it. */
export const LookupFrame = ({label}: {label: string}) => (
    <Wireframe withCanvas={false} label={label}>
        <Group gap="lg" wrap="nowrap" align="center" px="6%" style={{flex: 1}}>
            <Stack gap="sm" style={{flex: 3, minWidth: 0}}>
                <Text size="sm" fw={500}>
                    Title
                </Text>
                <Stack gap={6}>
                    <Bar w="95%" h={6} />
                    <Bar w="80%" h={6} />
                    <Bar w="60%" h={6} />
                </Stack>
                <Anchor href="#" fz="xs" onClick={(event) => event.preventDefault()}>
                    Learn more
                </Anchor>
                <Group gap="xs" wrap="nowrap">
                    <Box h={28} style={{flex: 1, border: `1px solid ${line}`, borderRadius: 4}} />
                    <Button.Primary size="xs">Inspect</Button.Primary>
                </Group>
            </Stack>
            <Box
                display="flex"
                c="var(--mantine-primary-color-filled)"
                bg="var(--mantine-primary-color-light)"
                style={{flex: 2, aspectRatio: '1', borderRadius: 8, alignItems: 'center', justifyContent: 'center'}}
            >
                <IconSearch size={40} aria-hidden />
            </Box>
        </Group>
    </Wireframe>
);

/** A Browse page: a header, facets with counts on the left, and search, results and pagination on the right. */
export const BrowseFrame = ({label}: {label: string}) => (
    <Wireframe withCanvas={false} label={label}>
        <Header p={0} variant="secondary" styles={wireframeHeaderStyles} description="Description">
            Title
        </Header>
        <Group gap="sm" align="stretch" wrap="nowrap" style={{flex: 1, minHeight: 0}}>
            <Stack gap="md" w="28%" style={{flex: 'none'}}>
                {[4, 3].map((count, facet) => (
                    <Stack key={facet} gap={8}>
                        <Bar w="55%" h={6} c="var(--mantine-color-dimmed)" />
                        {Array.from({length: count}, (_, i) => (
                            <Group key={i} gap={6} wrap="nowrap">
                                <Box
                                    w={10}
                                    h={10}
                                    style={{flex: 'none', border: `1px solid ${line}`, borderRadius: 2}}
                                />
                                <Bar w={`${60 - i * 8}%`} h={5} />
                                <Bar w={12} h={5} c="var(--mantine-color-dimmed)" />
                            </Group>
                        ))}
                    </Stack>
                ))}
            </Stack>
            <Stack gap="xs" style={{flex: 1, minWidth: 0}}>
                <Group gap="xs" wrap="nowrap">
                    <Box h={24} style={{flex: 1, border: `1px solid ${line}`, borderRadius: 4}} />
                    <Box w={70} h={24} style={{border: `1px solid ${line}`, borderRadius: 4}} />
                </Group>
                {['70%', '55%', '65%', '50%'].map((w, i) => (
                    <Stack key={i} gap={6} py={6} style={{borderBottom: `1px solid ${line}`}}>
                        <Bar w={w} h={6} c="var(--mantine-primary-color-3)" />
                        <Bar w="90%" h={5} />
                    </Stack>
                ))}
                <Group gap={6} justify="flex-end" mt="auto">
                    {[0, 1, 2].map((i) => (
                        <Bar key={i} w={14} h={14} c={i === 0 ? 'var(--mantine-primary-color-3)' : line} />
                    ))}
                </Group>
            </Stack>
        </Group>
    </Wireframe>
);

export interface Phase {
    /** The phase, numbered: "1. Browse". */
    name: string;
    /** A frame of the page template the phase starts on, such as `ListFrame`. */
    frame: ReactNode;
    /** One sentence on what the user does in this phase. */
    text: string;
}

/** The phases of an experience side by side, with an arrow between them. On a narrow page they stack. */
export const ExperiencePhases = ({phases}: {phases: Phase[]}) => (
    <WireframeCanvas>
        <Flex direction={{base: 'column', sm: 'row'}} gap={{base: 'lg', sm: 'xs'}} align="flex-start">
            {phases.flatMap(({name, frame, text}, i) => [
                i > 0 && (
                    <Box key={`arrow-${name}`} visibleFrom="sm" mt={48} c="dimmed" style={{flex: 'none'}}>
                        <IconArrowRight size={16} aria-hidden />
                    </Box>
                ),
                <Stack key={name} gap={6} w="100%" style={{flex: 1, minWidth: 0}}>
                    {/* Each frame is drawn at full size and scaled down, so the phases fit side by side. */}
                    <Box style={{zoom: 0.45}}>{frame}</Box>
                    <Text size="sm" fw={500}>
                        {name}
                    </Text>
                    <Text size="xs" c="dimmed">
                        {text}
                    </Text>
                </Stack>,
            ])}
        </Flex>
    </WireframeCanvas>
);
