import {ColumnDef, createColumnHelper} from '@tanstack/table-core';
import {render, screen, userEvent, within} from '@test-utils';

import {Table} from '../Table.js';
import {useTable} from '../use-table.js';

type RowData = {name: string};

const columnHelper = createColumnHelper<RowData>();
const columns: Array<ColumnDef<RowData>> = [columnHelper.accessor('name', {enableSorting: false})];

const predicateData = [
    {value: 'ALL', label: 'All'},
    {value: 'first', label: 'First'},
];

describe('Table.Toolbar', () => {
    it('renders nothing when it has no content', () => {
        const Fixture = () => {
            const store = useTable<RowData>();
            return (
                <Table store={store} data={[{name: 'fruit'}]} columns={columns}>
                    <Table.Toolbar data-testid="table-toolbar">{false}</Table.Toolbar>
                </Table>
            );
        };
        render(<Fixture />);

        expect(screen.queryByTestId('table-toolbar')).not.toBeInTheDocument();
    });

    it('renders when rows are selected and have actions', async () => {
        const user = userEvent.setup();
        const Fixture = () => {
            const store = useTable<RowData>();
            return (
                <Table
                    store={store}
                    data={[{name: 'fruit'}]}
                    columns={columns}
                    getRowActions={() => [
                        {group: '$$primary', component: <Table.ActionItem key="edit">Edit</Table.ActionItem>},
                    ]}
                >
                    <Table.Toolbar data-testid="table-toolbar" />
                </Table>
            );
        };
        render(<Fixture />);

        expect(screen.queryByTestId('table-toolbar')).not.toBeInTheDocument();
        await user.click(screen.getByRole('cell', {name: 'fruit'}));
        expect(screen.getByTestId('table-toolbar')).toBeVisible();
        expect(screen.getByRole('button', {name: 'Edit'})).toBeVisible();
    });

    it('renders outside of the table so its controls are not announced as column headers', () => {
        const Fixture = () => {
            const store = useTable<RowData>();
            return (
                <Table store={store} data={[{name: 'fruit'}]} columns={columns}>
                    <Table.Toolbar>
                        <Table.Filter placeholder="Search" />
                    </Table.Toolbar>
                </Table>
            );
        };
        render(<Fixture />);

        expect(screen.getByPlaceholderText('Search')).toBeVisible();
        expect(within(screen.getByRole('table')).queryByPlaceholderText('Search')).not.toBeInTheDocument();
        expect(screen.getAllByRole('columnheader')).toHaveLength(1);
    });

    it('puts Table.Filter before the other toolbar controls, whatever the children order', async () => {
        const user = userEvent.setup();
        const Fixture = () => {
            const store = useTable<RowData>({initialState: {predicates: {rank: 'ALL'}}});
            return (
                <Table store={store} data={[{name: 'fruit'}]} columns={columns}>
                    <Table.Toolbar>
                        <Table.Predicate id="rank" label="Rank" data={predicateData} />
                        <Table.Filter placeholder="Search" />
                    </Table.Toolbar>
                </Table>
            );
        };
        render(<Fixture />);

        await user.tab();
        expect(screen.getByPlaceholderText('Search')).toHaveFocus();
        await user.tab();
        expect(screen.getByRole('combobox', {name: 'Rank'})).toHaveFocus();
    });

    it('keeps the order of the other toolbar controls', async () => {
        const user = userEvent.setup();
        const Fixture = () => {
            const store = useTable<RowData>({initialState: {predicates: {rank: 'ALL', size: 'ALL'}}});
            return (
                <Table store={store} data={[{name: 'fruit'}]} columns={columns}>
                    <Table.Toolbar>
                        <Table.Predicate id="size" label="Size" data={predicateData} />
                        <Table.Predicate id="rank" label="Rank" data={predicateData} />
                    </Table.Toolbar>
                </Table>
            );
        };
        render(<Fixture />);

        await user.tab();
        expect(screen.getByRole('combobox', {name: 'Size'})).toHaveFocus();
        await user.tab();
        expect(screen.getByRole('combobox', {name: 'Rank'})).toHaveFocus();
    });

    it('renders the toolbar controls alongside the selected rows count and actions', async () => {
        const user = userEvent.setup();
        const Fixture = () => {
            const store = useTable<RowData>({enableMultiRowSelection: true});
            return (
                <Table
                    store={store}
                    data={[{name: 'fruit'}, {name: 'vegetable'}]}
                    columns={columns}
                    getRowActions={() => [
                        {group: '$$primary', component: <Table.ActionItem key="edit">Edit</Table.ActionItem>},
                    ]}
                >
                    <Table.Toolbar>
                        <Table.Filter placeholder="Search" />
                    </Table.Toolbar>
                </Table>
            );
        };
        render(<Fixture />);

        await user.click(screen.getByRole('cell', {name: 'fruit'}));

        expect(screen.getByPlaceholderText('Search')).toBeVisible();
        expect(screen.getByRole('button', {name: 'Edit'})).toBeVisible();
    });
});
