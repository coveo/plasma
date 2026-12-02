import {ColumnDef, createColumnHelper, getPaginationRowModel} from '@tanstack/table-core';
import {render, screen, userEvent} from '@test-utils';

import {Table} from '../Table.js';
import {useTable} from '../use-table.js';

type RowData = {name: string};

const columnHelper = createColumnHelper<RowData>();
const columns: Array<ColumnDef<RowData>> = [columnHelper.accessor('name', {enableSorting: false})];
const rows = (count: number): RowData[] => Array.from({length: count}, (_, index) => ({name: `row ${index}`}));
const fourteenRows = rows(14);

describe('Table.ResultsRange', () => {
    beforeEach(() => {
        HTMLElement.prototype.scrollIntoView ??= vi.fn();
    });

    it('displays the range of the current page out of the total entries', () => {
        const Fixture = () => {
            const store = useTable<RowData>({initialState: {pagination: {page: 2, perPage: 25}, totalEntries: 4938}});
            return (
                <Table store={store} data={rows(25)} columns={columns}>
                    <Table.Footer>
                        <Table.ResultsRange />
                    </Table.Footer>
                </Table>
            );
        };
        render(<Fixture />);

        expect(screen.getByRole('status')).toHaveTextContent('Showing 51-75 of 4,938');
    });

    it('ends the range at the total on the last page', () => {
        const Fixture = () => {
            const store = useTable<RowData>({initialState: {pagination: {page: 0, perPage: 10}}});
            return (
                <Table
                    store={store}
                    data={fourteenRows}
                    columns={columns}
                    options={{getPaginationRowModel: getPaginationRowModel()}}
                >
                    <Table.Footer>
                        <Table.ResultsRange />
                        <Table.Pagination />
                    </Table.Footer>
                </Table>
            );
        };
        render(<Fixture />);

        expect(screen.getByRole('status')).toHaveTextContent('Showing 1-10 of 14');
    });

    it('updates the range when changing page', async () => {
        const user = userEvent.setup();
        const Fixture = () => {
            const store = useTable<RowData>({initialState: {pagination: {page: 0, perPage: 10}}});
            return (
                <Table
                    store={store}
                    data={fourteenRows}
                    columns={columns}
                    options={{getPaginationRowModel: getPaginationRowModel()}}
                >
                    <Table.Footer>
                        <Table.ResultsRange />
                        <Table.Pagination />
                    </Table.Footer>
                </Table>
            );
        };
        render(<Fixture />);

        await user.click(screen.getByRole('button', {name: 'next page'}));

        expect(screen.getByRole('status')).toHaveTextContent('Showing 11-14 of 14');
    });

    it('uses the custom formatter', () => {
        const Fixture = () => {
            const store = useTable<RowData>({initialState: {pagination: {page: 0, perPage: 25}, totalEntries: 250}});
            return (
                <Table store={store} data={rows(25)} columns={columns}>
                    <Table.Footer>
                        <Table.ResultsRange formatter={({end, total}) => `${end} out of ${total} rows`} />
                    </Table.Footer>
                </Table>
            );
        };
        render(<Fixture />);

        expect(screen.getByRole('status')).toHaveTextContent('25 out of 250 rows');
    });

    it('renders nothing when there are no rows', () => {
        const Fixture = () => {
            const store = useTable<RowData>({initialState: {totalEntries: 0}});
            return (
                <Table store={store} data={[]} columns={columns}>
                    <Table.Footer>
                        <Table.ResultsRange />
                    </Table.Footer>
                </Table>
            );
        };
        render(<Fixture />);

        expect(screen.queryByRole('status')).not.toBeInTheDocument();
    });
});
