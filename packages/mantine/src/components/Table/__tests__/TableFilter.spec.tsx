import {ColumnDef, createColumnHelper} from '@tanstack/table-core';
import {act, render, screen, userEvent, within} from '@test-utils';

import {Table} from '../Table.js';
import {useTable} from '../use-table.js';

type RowData = {name: string};

const columnHelper = createColumnHelper<RowData>();
const columns: Array<ColumnDef<RowData>> = [columnHelper.accessor('name', {enableSorting: false})];

describe('Table.Filter', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });
    afterEach(() => {
        vi.useRealTimers();
    });
    it('displays the placeholder', () => {
        const Fixture = () => {
            const store = useTable<RowData>();
            return (
                <Table store={store} data={[{name: 'fruit'}, {name: 'vegetable'}]} columns={columns}>
                    <Table.Toolbar>
                        <Table.Filter placeholder="hello fruits" />
                    </Table.Toolbar>
                </Table>
            );
        };
        render(<Fixture />);

        expect(screen.getByPlaceholderText('hello fruits')).toBeVisible();
    });

    it('goes back to the first page when changing the filter', async () => {
        const user = userEvent.setup({advanceTimers: vi.advanceTimersByTime});
        const Fixture = () => {
            const store = useTable<RowData>({initialState: {pagination: {page: 1}, totalEntries: 52}});
            return (
                <Table store={store} data={[{name: 'fruit'}, {name: 'vegetable'}]} columns={columns}>
                    <Table.Toolbar>
                        <Table.Filter />
                    </Table.Toolbar>
                    <Table.Footer>
                        <Table.Pagination />
                    </Table.Footer>
                </Table>
            );
        };
        render(<Fixture />);

        expect(screen.getByRole('button', {name: '1'})).toBeVisible();
        expect(screen.getByRole('button', {name: '2', current: 'page'})).toBeVisible();

        await user.type(screen.getByRole('searchbox'), 'veg');
        act(() => {
            // 300 ms debounce on TableFilter input
            vi.advanceTimersByTime(300);
        });

        expect(screen.getByRole('button', {name: '1', current: 'page'})).toBeVisible();
        expect(screen.getByRole('button', {name: '2'})).toBeVisible();
    });

    describe('when the table is on the second page', () => {
        const Fixture = () => {
            const store = useTable<RowData>({
                initialState: {globalFilter: 'foo', pagination: {page: 1}, totalEntries: 52},
            });
            return (
                <>
                    <Table store={store} data={[{name: 'fruit'}, {name: 'vegetable'}]} columns={columns}>
                        <Table.Toolbar>
                            <Table.Filter />
                        </Table.Toolbar>
                        <Table.Footer>
                            <Table.Pagination />
                        </Table.Footer>
                    </Table>
                    <button onClick={store.clearFilters}>Clear filters</button>
                    <button onClick={() => store.setGlobalFilter('bar')}>Filter by bar</button>
                </>
            );
        };

        it('stays on that page on the first render', () => {
            render(<Fixture />);
            act(() => {
                vi.advanceTimersByTime(300);
            });

            expect(screen.getByRole('searchbox')).toHaveValue('foo');
            expect(screen.getByRole('button', {name: '2', current: 'page'})).toBeVisible();
        });

        it.each([
            {name: 'Clear filters', value: ''},
            {name: 'Filter by bar', value: 'bar'},
        ])('goes back to the first page when the filter changes from outside with "$name"', async ({name, value}) => {
            const user = userEvent.setup({advanceTimers: vi.advanceTimersByTime});
            render(<Fixture />);

            await user.click(screen.getByRole('button', {name}));

            expect(screen.getByRole('searchbox')).toHaveValue(value);
            expect(screen.getByRole('button', {name: '1', current: 'page'})).toBeVisible();
        });

        it('stays on that page when the user erases what they typed before the debounce ends', async () => {
            const user = userEvent.setup({advanceTimers: vi.advanceTimersByTime, delay: null});
            render(<Fixture />);

            await user.type(screen.getByRole('searchbox'), 'd{Backspace}');
            act(() => {
                vi.advanceTimersByTime(300);
            });

            expect(screen.getByRole('searchbox')).toHaveValue('foo');
            expect(screen.getByRole('button', {name: '2', current: 'page'})).toBeVisible();
        });
    });

    it('clears the filter when clicking on the cross icon', async () => {
        const user = userEvent.setup({delay: null});
        const Fixture = () => {
            const store = useTable<RowData>({initialState: {globalFilter: 'foo'}});
            return (
                <Table store={store} data={[{name: 'fruit'}, {name: 'vegetable'}]} columns={columns}>
                    <Table.Toolbar>
                        <Table.Filter placeholder="hello fruits" />
                    </Table.Toolbar>
                </Table>
            );
        };
        render(<Fixture />);
        expect(screen.getByRole('searchbox')).toHaveValue('foo');
        await user.click(screen.getByRole('button', {name: /clear/i}));
        expect(screen.getByRole('searchbox')).toHaveValue('');
    });

    it('replaces the clear button with a loader while loading', () => {
        const Fixture = ({loading}: {loading?: boolean}) => {
            const store = useTable<RowData>({initialState: {globalFilter: 'foo'}});
            return (
                <Table store={store} data={[{name: 'fruit'}, {name: 'vegetable'}]} columns={columns}>
                    <Table.Toolbar>
                        <Table.Filter loading={loading} />
                    </Table.Toolbar>
                </Table>
            );
        };
        const {rerender} = render(<Fixture loading />);
        expect(screen.getByRole('searchbox')).toHaveValue('foo');
        expect(screen.queryByRole('button', {name: 'Clear search'})).not.toBeInTheDocument();

        rerender(<Fixture />);
        expect(screen.getByRole('button', {name: 'Clear search'})).toBeVisible();
    });

    describe('when multi row selection is enabled', () => {
        it('does not unselect rows that get filtered out', async () => {
            const user = userEvent.setup({delay: null});
            const Fixture = () => {
                const store = useTable<RowData>({enableMultiRowSelection: true});
                return (
                    <Table store={store} data={[{name: 'fruit'}, {name: 'vegetable'}]} columns={columns}>
                        <Table.Toolbar>
                            <Table.Filter />
                        </Table.Toolbar>
                    </Table>
                );
            };
            render(<Fixture />);

            await user.click(
                within(screen.getByRole('row', {name: /fruit/i})).getByRole('checkbox', {name: /select row/i}),
            );
            await user.type(screen.getByRole('searchbox'), 'veg');
            expect(screen.getByRole('button', {name: /1 selected/i})).toBeInTheDocument();
        });
    });

    describe('when url sync is activated', () => {
        afterEach(() => {
            window.history.replaceState(null, '', '/');
        });

        it('sets the current filter value in the url using the parameter "filter"', async () => {
            const user = userEvent.setup({advanceTimers: vi.advanceTimersByTime});
            const Fixture = () => {
                const store = useTable<RowData>({initialState: {globalFilter: ''}, syncWithUrl: true});
                return (
                    <Table store={store} data={[{name: 'fruit'}, {name: 'vegetable'}]} columns={columns}>
                        <Table.Toolbar>
                            <Table.Filter />
                        </Table.Toolbar>
                    </Table>
                );
            };
            render(<Fixture />);
            await user.type(screen.getByRole('searchbox'), 'veg');
            act(() => {
                // 300 ms debounce on TableFilter input
                vi.advanceTimersByTime(300);
            });
            expect(window.location.search).toBe('?filter=veg');
        });

        it('determines the initial filter value from the url', async () => {
            window.history.replaceState(null, '', '?filter=veg');
            const Fixture = () => {
                const store = useTable<RowData>({initialState: {globalFilter: ''}, syncWithUrl: true});
                return (
                    <Table store={store} data={[{name: 'fruit'}, {name: 'vegetable'}]} columns={columns}>
                        <Table.Toolbar>
                            <Table.Filter />
                        </Table.Toolbar>
                    </Table>
                );
            };
            render(<Fixture />);
            expect(screen.getByRole('searchbox')).toHaveValue('veg');
        });
    });
});
