import {
    ActionIcon,
    Affix,
    Badge,
    Box,
    Button,
    CloseButton,
    createColumnHelper,
    Divider,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    Grid,
    Group,
    Header,
    InlineConfirm,
    MantineThemeProvider,
    Menu,
    Paper,
    Stack,
    Table,
    TableAction,
    TableProps,
    Text,
    Title,
    useTable,
    type DateRangePickerPreset,
    type TableStore,
} from '@coveord/plasma-mantine';
import {
    ArrowDownSize16Px,
    ArrowUpSize16Px,
    IconArrowsSort,
    IconChevronDown,
    IconDots,
} from '@coveord/plasma-react-icons';
import dayjs from 'dayjs';
import {type ReactNode, useEffect, useMemo, useRef, useState} from 'react';
import {makeSources, SEEDED_NOW, type Source, STATUS_OPTIONS, TYPE_OPTIONS} from './sourcesData.js';
import classes from './TablePrototype.module.css';

export type ControlPlacement = 'toolbar' | 'header';
export type SelectionMode = 'none' | 'single' | 'multi';
export type InitialSelection = 'none' | 'one' | 'some' | 'all';

export interface SourcesTableProps {
    /** Where the search, predicates, date range and ⋯ button sit. Rule 1: toolbar by default. */
    controlPlacement: ControlPlacement;
    selection: SelectionMode;
    /** Rows selected on the first page when the story opens. */
    initialSelection?: InitialSelection;
    /** 1: the source name is truncated on one line. 2: it wraps on up to two lines. */
    sourceNameLines: 1 | 2;
    /** Shows the floating action bar while rows are selected (multi selection only). */
    withActionBar?: boolean;
    withExpandableRows?: boolean;
    /** Sources managed by Coveo can't be selected. */
    withDisabledRows?: boolean;
    empty?: boolean;
    loading?: boolean;
    perPage?: 25 | 50 | 100;
    initialSearch?: string;
    withInitialDateRange?: boolean;
    /** Story script: opens something once the table is on screen. */
    open?:
        | 'rowMenuFirst'
        | 'rowMenuMiddle'
        | 'rowMenuLast'
        | 'rowMenuSubmenu'
        | 'rowMenuDeleteConfirm'
        | 'predicateMenu'
        | 'dateRange'
        | 'actionBarOverflow';
}

const columnHelper = createColumnHelper<Source>();

const today = dayjs(SEEDED_NOW).endOf('day').toISOString();
const datePresets: Record<string, DateRangePickerPreset> = {
    last7: {label: 'Last 7 days', range: [dayjs(SEEDED_NOW).subtract(7, 'day').startOf('day').toISOString(), today]},
    last30: {label: 'Last 30 days', range: [dayjs(SEEDED_NOW).subtract(30, 'day').startOf('day').toISOString(), today]},
    last90: {label: 'Last 90 days', range: [dayjs(SEEDED_NOW).subtract(90, 'day').startOf('day').toISOString(), today]},
};

const tableOptions: TableProps<Source>['options'] = {
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
};

/**
 * Theme overrides scoped to the prototype.
 * - PROTOTYPE: not in Plasma (rule 4). The unsorted icon is ↑↓; Plasma's default is a double chevron.
 * - Table.ActionsColumn renders its ⋯ menu in a portal (its `withinPortal` prop is ignored in the default
 *   "combined" variant), and Plasma's CSS only shows the ⋯ button when the dropdown is its sibling, so the
 *   button stays hidden. See `actionsTarget` in TablePrototype.module.css.
 */
const prototypeTheme = {
    components: {
        PlasmaTableTh: {
            defaultProps: {
                sortingIcons: {
                    none: (props: object) => <IconArrowsSort size={16} stroke={1.5} {...props} />,
                    asc: ArrowUpSize16Px,
                    desc: ArrowDownSize16Px,
                },
            },
        },
        PlasmaTableActionsColumn: {defaultProps: {position: 'bottom-end'}},
    },
};

const formatSize = (sizeMb: number) => (sizeMb >= 1000 ? `${(sizeMb / 1000).toFixed(1)} GB` : `${sizeMb} MB`);

const StatusBadge = ({status}: {status: Source['status']}) => {
    switch (status) {
        case 'OK':
            return <Badge.Success>OK</Badge.Success>;
        case 'Updating':
            return <Badge.Primary>Updating</Badge.Primary>;
        case 'Rebuild required':
            return <Badge.Warning>Rebuild required</Badge.Warning>;
        default:
            return <Badge.Critical>Failed</Badge.Critical>;
    }
};

const SourceCell = ({source, lines}: {source: Source; lines: 1 | 2}) => (
    <Stack gap={2} miw={0}>
        <Table.Cell fw={500} lineClamp={lines === 2 ? 2 : undefined}>
            {source.name}
        </Table.Cell>
        {source.description ? (
            <Table.Cell fz="xs" c="dimmed">
                {source.description}
            </Table.Cell>
        ) : null}
    </Stack>
);

/**
 * PROTOTYPE: not in Plasma. A predicate as a menu button with one choice (rule 2).
 * Plasma's Table.Predicate renders a "Label:" text next to a Select instead.
 * Built from Plasma Menu (Mantine Menu.RadioGroup) and Button, wired to the Plasma table store.
 */
const PredicateMenu = ({
    store,
    id,
    label,
    data,
    defaultOpened,
}: {
    store: TableStore<Source>;
    id: string;
    label: string;
    data: Array<{value: string; label: string}>;
    defaultOpened?: boolean;
}) => {
    const value = store.state.predicates[id] ?? '';
    const selected = value ? (data.find((option) => option.value === value)?.label ?? value) : 'All';
    return (
        <Menu position="bottom-start" withinPortal={false} defaultOpened={defaultOpened} width={220}>
            <Menu.Target>
                <Button.Tertiary
                    rightSection={<IconChevronDown size={16} aria-hidden />}
                    aria-label={`${label}: ${selected}`}
                >
                    {label}: {selected}
                </Button.Tertiary>
            </Menu.Target>
            <Menu.Dropdown>
                <Menu.RadioGroup
                    value={value}
                    onChange={(next) => {
                        store.setPredicates((prev) => ({...prev, [id]: next}));
                        store.setPagination((prev) => ({...prev, page: 0}));
                    }}
                >
                    {data.map((option) => (
                        <Menu.RadioItem key={option.value || 'all'} value={option.value} closeMenuOnClick>
                            {option.label}
                        </Menu.RadioItem>
                    ))}
                </Menu.RadioGroup>
            </Menu.Dropdown>
        </Menu>
    );
};

/**
 * PROTOTYPE: not in Plasma. The table ⋯ menu (rule 3: never Sort by or Order).
 * Built from Plasma Menu and ActionIcon.
 */
const TableMenu = () => (
    <Menu position="bottom-end" withinPortal={false} width={200}>
        <Menu.Target>
            <ActionIcon.Tertiary size="lg" aria-label="Table options">
                <IconDots size={16} />
            </ActionIcon.Tertiary>
        </Menu.Target>
        <Menu.Dropdown>
            <Menu.Item>Table options</Menu.Item>
            <Menu.Item>Export to CSV</Menu.Item>
        </Menu.Dropdown>
    </Menu>
);

/**
 * "Open in" submenu of the row ⋯ menu. Plasma's Menu is Mantine's Menu, so Menu.Sub works as is,
 * but neither the Plasma docs nor Table.ActionItem mention submenus.
 */
const OpenInSubmenu = ({defaultOpened}: {defaultOpened: boolean}) => {
    const [opened, setOpened] = useState(defaultOpened);
    return (
        <Menu.Sub opened={opened} onChange={setOpened} position="left-start">
            <Menu.Sub.Target>
                <Menu.Sub.Item>Open in</Menu.Sub.Item>
            </Menu.Sub.Target>
            <Menu.Sub.Dropdown>
                <Menu.Item>Content Browser</Menu.Item>
                <Menu.Item>Log Browser</Menu.Item>
                <Menu.Item rightSection={<Badge.Secondary>Coveo only</Badge.Secondary>}>Troubleshoot</Menu.Item>
            </Menu.Sub.Dropdown>
        </Menu.Sub>
    );
};

/**
 * PROTOTYPE: not in Plasma. Floating action bar shown while rows are selected.
 * Built from Plasma Affix, Paper, Button, ActionIcon, Menu, Divider and CloseButton.
 */
const FloatingActionBar = ({
    count,
    onSelectAll,
    onDelete,
    onClose,
    overflowDefaultOpened,
    barRef,
}: {
    count: number;
    onSelectAll: () => void;
    onDelete: () => void;
    onClose: () => void;
    overflowDefaultOpened?: boolean;
    barRef: (node: HTMLDivElement | null) => void;
}) => (
    <Affix position={{bottom: 24, left: '50%'}} className={classes.actionBarAffix}>
        <Paper ref={barRef} shadow="md" radius="md" withBorder p={8} className={classes.actionBar}>
            <Group gap="xs" wrap="nowrap">
                <Text fw={500} px="xs" className={classes.actionBarCount}>
                    {count} selected
                </Text>
                <Divider orientation="vertical" />
                <Button.Tertiary onClick={onSelectAll}>Select all</Button.Tertiary>
                <Button.Tertiary>Rescan</Button.Tertiary>
                <Button.DestructiveTertiary onClick={onDelete}>Delete</Button.DestructiveTertiary>
                <Menu position="top-start" withinPortal={false} defaultOpened={overflowDefaultOpened} width={240}>
                    <Menu.Target>
                        <ActionIcon.Quaternary size="lg" aria-label="More actions">
                            <IconDots size={16} />
                        </ActionIcon.Quaternary>
                    </Menu.Target>
                    <Menu.Dropdown>
                        <Menu.Item>Refresh</Menu.Item>
                        <Menu.Item>Rebuild</Menu.Item>
                        <Menu.Divider />
                        <Menu.Item>Subscribe to email notifications</Menu.Item>
                        <Menu.Item>Schedule automatic operations</Menu.Item>
                    </Menu.Dropdown>
                </Menu>
                <Divider orientation="vertical" />
                <CloseButton aria-label="Clear selection" onClick={onClose} />
            </Group>
        </Paper>
    </Affix>
);

/** Wraps a control in a Grid.Col when it sits inside Table.Header (Plasma's header is a reversed Grid). */
const HeaderSlot = ({placement, order, children}: {placement: ControlPlacement; order: number; children: ReactNode}) =>
    placement === 'header' ? (
        <Grid.Col span="content" order={order}>
            {children}
        </Grid.Col>
    ) : (
        <>{children}</>
    );

export const SourcesTable = ({
    controlPlacement,
    selection,
    initialSelection = 'none',
    sourceNameLines,
    withActionBar = false,
    withExpandableRows = false,
    withDisabledRows = false,
    empty = false,
    loading = false,
    perPage = 50,
    initialSearch = '',
    withInitialDateRange = false,
    open,
}: SourcesTableProps) => {
    const [rows, setRows] = useState<Source[]>(() => (empty ? [] : makeSources(250)));
    const [actionBarNode, setActionBarNode] = useState<HTMLDivElement | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const isSelectable = (source: Source) => !(withDisabledRows && source.managedByCoveo);

    const initialRowSelection = useMemo(() => {
        const firstPage = rows.slice(0, perPage).filter(isSelectable);
        const pick: Source[] =
            initialSelection === 'one'
                ? firstPage.slice(1, 2)
                : initialSelection === 'some'
                  ? [0, 1, 2, 7, 8].map((index) => firstPage[index]).filter(Boolean)
                  : initialSelection === 'all'
                    ? firstPage
                    : [];
        return Object.fromEntries(pick.map((source) => [source.id, source]));
    }, []);

    const store = useTable<Source>({
        initialState: {
            totalEntries: rows.length,
            pagination: {page: 0, perPage},
            globalFilter: initialSearch,
            dateRange: withInitialDateRange ? datePresets.last30.range : undefined,
            rowSelection: initialRowSelection,
            expanded: withExpandableRows && rows.length > 0 ? {[rows[0].id]: true} : {},
        },
        enableRowSelection: selection === 'none' ? false : (row) => isSelectable(row.original),
        enableMultiRowSelection: selection === 'multi',
    });

    const filteredRows = useMemo(() => {
        const {predicates, dateRange} = store.state;
        const [from, to] = dateRange ?? [null, null];
        return rows.filter(
            (source) =>
                (!predicates.status || source.status === predicates.status) &&
                (!predicates.type || source.type === predicates.type) &&
                (!from || dayjs(source.lastModified).isAfter(from)) &&
                (!to || dayjs(source.lastModified).isBefore(to)),
        );
    }, [rows, store.state.predicates, store.state.dateRange]);

    const deleteSources = (ids: string[]) => {
        setRows((prev) => prev.filter((source) => !ids.includes(source.id)));
        store.setRowSelection((prev) => Object.fromEntries(Object.entries(prev).filter(([id]) => !ids.includes(id))));
    };

    const columns = useMemo(() => {
        const base = [
            columnHelper.accessor('name', {
                header: 'Source',
                size: 300,
                cell: ({row}) => <SourceCell source={row.original} lines={sourceNameLines} />,
            }),
            columnHelper.accessor((source) => source.categories.join(' '), {
                id: 'categories',
                header: 'Category',
                size: 240,
                cell: ({row}) => (
                    <Group gap={4} wrap="nowrap">
                        {row.original.categories.map((category) => (
                            <Badge.Secondary key={category}>{category}</Badge.Secondary>
                        ))}
                    </Group>
                ),
            }),
            columnHelper.accessor('status', {
                header: 'Status',
                size: 170,
                cell: ({row}) => <StatusBadge status={row.original.status} />,
            }),
            columnHelper.accessor('items', {
                header: 'Content',
                size: 210,
                cell: ({row}) => (
                    <Table.Cell>
                        {row.original.items.toLocaleString('en-US')} items · {formatSize(row.original.sizeMb)}
                    </Table.Cell>
                ),
            }),
            columnHelper.accessor('lastModified', {
                header: 'Last modification',
                size: 210,
                cell: ({getValue}) => <Table.Cell>{dayjs(getValue()).format('MMM D, YYYY h:mm A')}</Table.Cell>,
            }),
            columnHelper.accessor('byUser', {
                header: 'By user',
                cell: ({getValue}) => <Table.Cell>{getValue()}</Table.Cell>,
            }),
        ];
        return [...base, ...(withExpandableRows ? [Table.CollapsibleColumn] : []), Table.ActionsColumn] as typeof base;
    }, [sourceNameLines, withExpandableRows]);

    // The row whose ⋯ menu opens with the "Open in" submenu expanded: the third row, so the whole menu
    // and its submenu fit in the window.
    const [submenuRowId] = useState(() => (open === 'rowMenuSubmenu' && rows.length > 2 ? rows[2].id : null));

    const getRowActions = (selected: Source[]): TableAction[] => {
        // Row ⋯ menu: Plasma passes the row as data[0].
        const source = selected[0];
        if (!source) {
            return [];
        }
        const opensSubmenu = open === 'rowMenuSubmenu' && source.id === submenuRowId;
        return [
            ...['Edit', 'Activity', 'Mappings', 'Duplicate'].map((label) => ({
                group: 'Source',
                component: <Table.ActionItem key={label}>{label}</Table.ActionItem>,
            })),
            ...['Refresh', 'Rescan', 'Rebuild', 'Schedule automatic operations'].map((label) => ({
                group: 'Content',
                component: <Table.ActionItem key={label}>{label}</Table.ActionItem>,
            })),
            ...[
                'View and map metadata',
                'Add extensions',
                'Edit configuration with JSON',
                'Subscribe to email notifications',
            ].map((label) => ({
                group: 'Configuration',
                component: <Table.ActionItem key={label}>{label}</Table.ActionItem>,
            })),
            // Submenu and Delete live in the last group, separated by dividers: Plasma prints a label for
            // every named group, and the Figma menu has no label above them.
            {group: 'Configuration', component: <Menu.Divider key="divider-open-in" />},
            {group: 'Configuration', component: <OpenInSubmenu key="open-in" defaultOpened={opensSubmenu} />},
            {group: 'Configuration', component: <Menu.Divider key="divider-delete" />},
            {
                group: 'Configuration',
                component: (
                    <InlineConfirm.Target key="delete" inlineConfirmId="delete" component={Menu.Item} color="red">
                        Delete
                    </InlineConfirm.Target>
                ),
            },
            {
                group: '$$confirmPrompt',
                component: (
                    // Plasma's prompt renders label, confirm, cancel. Figma shows Cancel before Delete,
                    // so Cancel goes in the `confirm` slot and Delete in the `cancel` slot.
                    <InlineConfirm.Prompt
                        key="delete-prompt"
                        inlineConfirmId="delete"
                        className={classes.inlineConfirm}
                        confirm={<Button.Tertiary>Cancel</Button.Tertiary>}
                        cancel={
                            <Button.DestructivePrimary onClick={() => deleteSources([source.id])}>
                                Delete
                            </Button.DestructivePrimary>
                        }
                    />
                ),
            },
        ];
    };

    useEffect(() => {
        if (!open) {
            return undefined;
        }
        const timer = window.setTimeout(() => {
            const root = containerRef.current;
            if (!root) {
                return;
            }
            const pageRows = Array.from(root.querySelectorAll<HTMLTableRowElement>('tbody tr[data-testid]'));
            // Acts on an item of the open menu once the row has settled (opening a row menu selects the row and
            // re-renders it), retrying while the menu mounts.
            const withOpenMenuButton = (label: string, act: (button: HTMLButtonElement) => void, tries = 40) => {
                const dropdown = Array.from(document.querySelectorAll<HTMLElement>('.mantine-Menu-dropdown')).find(
                    (element) => getComputedStyle(element).display !== 'none',
                );
                const button = Array.from(dropdown?.querySelectorAll<HTMLButtonElement>('button') ?? []).find(
                    (candidate) => candidate.textContent?.trim() === label,
                );
                if (button) {
                    act(button);
                } else if (tries > 0) {
                    window.setTimeout(() => withOpenMenuButton(label, act, tries - 1), 100);
                }
            };
            const clickRowMenu = (index: number) => {
                const row = pageRows[index];
                row?.scrollIntoView({block: 'center'});
                row?.querySelector<HTMLButtonElement>('td:last-child button')?.click();
                return row;
            };
            switch (open) {
                case 'rowMenuFirst':
                    clickRowMenu(0);
                    break;
                case 'rowMenuMiddle':
                    clickRowMenu(Math.floor(pageRows.length / 2));
                    break;
                case 'rowMenuSubmenu':
                    clickRowMenu(2);
                    window.setTimeout(
                        () => withOpenMenuButton('Open in', (button) => button.scrollIntoView({block: 'center'})),
                        700,
                    );
                    break;
                case 'rowMenuLast':
                    clickRowMenu(pageRows.length - 1);
                    break;
                case 'rowMenuDeleteConfirm':
                    clickRowMenu(2);
                    window.setTimeout(() => withOpenMenuButton('Delete', (button) => button.click()), 700);
                    break;
                case 'dateRange':
                    root.querySelector<HTMLButtonElement>(`.${classes.dateRange} button`)?.click();
                    break;
                default:
                    break;
            }
        }, 400);
        return () => window.clearTimeout(timer);
    }, []);

    const selectedCount = Object.keys(store.state.rowSelection).length;
    const showActionBar = withActionBar && selection === 'multi' && selectedCount > 0;

    const controls = [
        <HeaderSlot key="status" placement={controlPlacement} order={5}>
            <PredicateMenu
                store={store}
                id="status"
                label="Status"
                data={STATUS_OPTIONS}
                defaultOpened={open === 'predicateMenu'}
            />
        </HeaderSlot>,
        <HeaderSlot key="type" placement={controlPlacement} order={4}>
            <PredicateMenu store={store} id="type" label="Type" data={TYPE_OPTIONS} />
        </HeaderSlot>,
        <Table.DateRangePicker
            key="date"
            className={classes.dateRange}
            presets={datePresets}
            rangeCalendarProps={{maxDate: today}}
            placeholder="Last modification"
        />,
        <HeaderSlot key="menu" placement={controlPlacement} order={0}>
            <TableMenu />
        </HeaderSlot>,
    ];
    const search = (
        <Table.Filter
            key="search"
            placeholder="Search by source, category or user"
            // In Table.Header the search is a Grid.Col: push it to the far left and let it fill the space.
            style={controlPlacement === 'header' ? {order: 10, flex: 1} : undefined}
        />
    );

    return (
        <MantineThemeProvider inherit theme={prototypeTheme}>
            <Box ref={containerRef} className={classes.prototype} data-selection={selection}>
                <Table<Source>
                    store={store}
                    data={loading ? filteredRows.slice(0, perPage) : filteredRows}
                    columns={columns}
                    options={tableOptions}
                    loading={loading}
                    getRowId={({id}) => id}
                    getRowActions={getRowActions}
                    getRowExpandedContent={
                        withExpandableRows
                            ? (source) => (
                                  <Group gap="xl" py="xs" px="md" wrap="nowrap" className={classes.expanded}>
                                      <Stack gap={0}>
                                          <Text size="xs" c="dimmed">
                                              Source type
                                          </Text>
                                          <Text size="sm">{source.type}</Text>
                                      </Stack>
                                      <Stack gap={0}>
                                          <Text size="xs" c="dimmed">
                                              Source ID
                                          </Text>
                                          <Text size="sm">{source.id}</Text>
                                      </Stack>
                                      <Stack gap={0} maw={560}>
                                          <Text size="xs" c="dimmed">
                                              Description
                                          </Text>
                                          <Text size="sm">{source.description ?? 'No description'}</Text>
                                      </Stack>
                                  </Group>
                              )
                            : undefined
                    }
                    additionalRootNodes={actionBarNode ? [actionBarNode] : []}
                    classNames={{
                        root: classes.tableRoot,
                        table: classes.table,
                        selectRowCheckbox: classes.alwaysVisibleCheckbox,
                        actionsTarget: classes.actionsTarget,
                        headerRoot: classes.headerPlacement,
                        toolbarRoot: classes.toolbar,
                    }}
                >
                    {controlPlacement === 'toolbar' ? (
                        <Table.Toolbar>
                            {search}
                            <Group gap="xs" wrap="nowrap">
                                {controls}
                            </Group>
                        </Table.Toolbar>
                    ) : (
                        <Table.Header showActions={false}>
                            {search}
                            {controls}
                        </Table.Header>
                    )}
                    <Table.NoData>
                        {store.isFiltered ? (
                            <Stack align="center" gap="xs" py={48}>
                                <Title order={3}>No results</Title>
                                <Text c="dimmed">No results match the current filters.</Text>
                            </Stack>
                        ) : (
                            <Stack align="center" gap="xs" py={48} className={classes.emptyState}>
                                <Title order={3}>No sources yet</Title>
                                <Text c="dimmed">Add a source to start indexing content.</Text>
                                <Button.Primary mt="xs">Add source</Button.Primary>
                            </Stack>
                        )}
                    </Table.NoData>
                    <Table.Footer className={classes.footer}>
                        <Table.LastUpdated px={0} />
                        <Table.Pagination />
                        <Table.PerPage values={[25, 50, 100]} />
                    </Table.Footer>
                </Table>
                {showActionBar ? (
                    <FloatingActionBar
                        count={selectedCount}
                        barRef={setActionBarNode}
                        overflowDefaultOpened={open === 'actionBarOverflow'}
                        onSelectAll={() =>
                            store.setRowSelection(
                                Object.fromEntries(
                                    filteredRows.filter(isSelectable).map((source) => [source.id, source]),
                                ),
                            )
                        }
                        onDelete={() => deleteSources(Object.keys(store.state.rowSelection))}
                        onClose={store.clearRowSelection}
                    />
                ) : null}
            </Box>
        </MantineThemeProvider>
    );
};

/** Page frame around every story, so the table sits in an Administration Console-like page. */
export const PrototypePage = ({children}: {children: ReactNode}) => (
    <Box className={classes.page}>
        <Header description="Content sources indexed in your organization.">Sources</Header>
        <Box mt="lg">{children}</Box>
    </Box>
);
