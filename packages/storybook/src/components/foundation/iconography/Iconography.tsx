import {
    Alert,
    Anchor,
    BlankSlate,
    Box,
    Button,
    Code,
    type ColumnDef,
    createColumnHelper,
    FilterFn,
    getFilteredRowModel,
    getPaginationRowModel,
    Stack,
    Table,
    Text,
    Title,
    useTable,
    useTableContext,
} from '@coveord/plasma-mantine';
import * as PlasmaIconList from '@coveord/plasma-react-icons';
import {
    icons as tablerIcons,
    iconsList as tablerIconsListModule,
    type PlasmaIcon,
    plasmaIconsList,
} from '@coveord/plasma-react-icons';
import {useMemo} from 'react';
import {FoundationSection} from '../FoundationSection.js';
import {FoundationPage} from '../FoundationPage.js';

const tablerIconsList: string[] = Array.isArray(tablerIconsListModule)
    ? tablerIconsListModule
    : ((tablerIconsListModule as any).default ?? []);

type IconSet = (typeof plasmaIconsList)[number];

const includesFilter: FilterFn<any> = (row, columnId, value: string) =>
    (row.getValue(columnId) as string).toLowerCase().includes(value.toLowerCase());

const useIcon = (variants: string[]) => {
    const table = useTableContext();
    const currentVariant = table.store.state.predicates.variant;
    const size = currentVariant?.replace('px', '') || '24';
    const variant = variants.find((v: string) => v.toLowerCase().includes(`${size}px`)) ?? variants[0];
    return {size, variant};
};

const PlasmaCodeCell = ({variants}: {variants: string[]}) => {
    const {size, variant} = useIcon(variants);
    return <Code>{`<${variant} height={${size}} />`}</Code>;
};

const PlasmaIconCell = ({variants}: {variants: string[]}) => {
    const {size, variant} = useIcon(variants);
    const Comp = variant in PlasmaIconList ? ((PlasmaIconList as any)[variant] as PlasmaIcon) : Box;
    return Comp ? <Comp height={size} /> : null;
};

const plasmaColumnHelper = createColumnHelper<IconSet>();
const plasmaColumns = [
    plasmaColumnHelper.accessor('iconName', {
        id: 'name',
        header: 'Name',
        enableSorting: false,
    }),
    plasmaColumnHelper.accessor('variants', {
        id: 'import',
        header: 'Code',
        enableGlobalFilter: false,
        enableSorting: false,
        cell: ({getValue}) => <PlasmaCodeCell variants={getValue()} />,
    }),
    plasmaColumnHelper.accessor('variants', {
        id: 'icon',
        header: 'Icon',
        enableGlobalFilter: false,
        enableSorting: false,
        cell: ({getValue}) => <PlasmaIconCell variants={getValue()} />,
    }),
];

const variantSizes = ['16px', '24px', '32px', '48px', '56px', '64px'];

const variantFilter = (icon: IconSet, predicates: Record<string, string>) => {
    const size = predicates['variant'];
    return icon.variants.some((v: string) => v.toLowerCase().includes(size.replace('px', '') + 'px'));
};

const PlasmaIconsTable = () => {
    const table = useTable<IconSet>({
        initialState: {totalEntries: plasmaIconsList.length, pagination: {perPage: 10}, predicates: {variant: '24px'}},
        enableRowSelection: false,
    });

    const filteredData = useMemo(
        () => plasmaIconsList.filter((icon: IconSet) => variantFilter(icon, table.state.predicates)),
        [table.state.predicates.variant],
    );

    return (
        <Table<IconSet>
            store={table}
            columns={plasmaColumns as Array<ColumnDef<IconSet, unknown>>}
            data={filteredData}
            getRowId={({iconName}) => iconName}
            options={{
                globalFilterFn: includesFilter,
                getFilteredRowModel: getFilteredRowModel(),
                getPaginationRowModel: getPaginationRowModel(),
            }}
        >
            <Table.Header>
                <Table.Filter placeholder="Search icons..." />
                <Table.Predicate id="variant" label="Size" data={variantSizes.map((s) => ({value: s, label: s}))} />
            </Table.Header>
            <Table.NoData>
                <BlankSlate withBorder={false}>
                    <Title order={4}>No icons match "{table.state.globalFilter}"</Title>
                    <Button.Tertiary onClick={table.clearFilters}>Clear filter</Button.Tertiary>
                </BlankSlate>
            </Table.NoData>
            <Table.Footer>
                <Table.PerPage values={[10, 25, 100]} />
                <Table.Pagination />
            </Table.Footer>
        </Table>
    );
};

type TablerIconRow = {
    name: string;
    componentName: string;
};

const tablerIconRows: TablerIconRow[] = tablerIconsList.map((name: string) => {
    const componentName =
        'Icon' +
        name
            .split('-')
            .map((s: string) => s.charAt(0).toUpperCase() + s.slice(1))
            .join('');
    return {name, componentName};
});

const tablerColumnHelper = createColumnHelper<TablerIconRow>();
const tablerColumns = [
    tablerColumnHelper.accessor('name', {
        header: 'Name',
        enableSorting: false,
    }),
    tablerColumnHelper.accessor('componentName', {
        id: 'import',
        header: 'Code',
        cell: ({getValue}) => <Code>{`<${getValue()} size={24} />`}</Code>,
        enableSorting: false,
    }),
    tablerColumnHelper.display({
        id: 'icon',
        header: 'Icon',
        cell: ({row}) => {
            const Comp = (tablerIcons as Record<string, React.ComponentType<{size?: number}>>)[
                row.original.componentName
            ];
            return Comp ? <Comp size={24} /> : null;
        },
    }),
];

const TablerIconsTable = () => {
    const table = useTable<TablerIconRow>({
        initialState: {totalEntries: tablerIconRows.length, pagination: {perPage: 10}},
        enableRowSelection: false,
    });
    return (
        <Table<TablerIconRow>
            store={table}
            columns={tablerColumns as Array<ColumnDef<TablerIconRow, unknown>>}
            data={tablerIconRows}
            getRowId={({name}) => name}
            options={{
                globalFilterFn: includesFilter,
                getFilteredRowModel: getFilteredRowModel(),
                getPaginationRowModel: getPaginationRowModel(),
            }}
        >
            <Table.Header>
                <Table.Filter placeholder="Search icons..." />
            </Table.Header>
            <Table.NoData>
                <BlankSlate withBorder={false}>
                    <Title order={4}>No icons match "{table.state.globalFilter}"</Title>
                    <Button.Tertiary onClick={table.clearFilters}>Clear filter</Button.Tertiary>
                </BlankSlate>
            </Table.NoData>
            <Table.Footer>
                <Table.PerPage values={[10, 25, 100]} />
                <Table.Pagination />
            </Table.Footer>
        </Table>
    );
};

export const Iconography = () => (
    <FoundationPage
        title="Iconography"
        description="Icons are used to visually represent actions, functionalities, and features."
    >
        <Stack gap="xl">
            <FoundationSection title="Tabler">
                <Alert.Advice title="Prefer Tabler Icons">
                    <Text>
                        We use the <Code>@tabler/icons-react</Code> library for our icons. Import them from{' '}
                        <Code>@coveord/plasma-react-icons</Code>. Consult the full list on{' '}
                        <Anchor target="_blank" href="https://tabler.io/icons" rel="noreferrer noopener">
                            tabler.io/icons
                        </Anchor>
                        .
                    </Text>
                </Alert.Advice>
                <div className="docs-table-frame">
                    <TablerIconsTable />
                </div>
            </FoundationSection>

            <FoundationSection title="Custom">
                <Alert.Warning title="Deprecated">
                    The icons in this list are deprecated in favor of Tabler Icons. Only use in-house icons if no Tabler
                    icon fits your needs.
                </Alert.Warning>
                <div className="docs-table-frame">
                    <PlasmaIconsTable />
                </div>
            </FoundationSection>
        </Stack>
    </FoundationPage>
);
