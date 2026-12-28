import {ColumnDef, createColumnHelper} from '@tanstack/table-core';
import {createEvent, fireEvent, render, screen, userEvent, within} from '@test-utils';
import {createPortal} from 'react-dom';
import {Table} from '../../Table.js';
import {useTable} from '../../use-table.js';
import {CardLayout} from '../card-layout/CardLayout.js';

describe('CardLayout', () => {
    type RowData = {id: string; firstName: string; lastName?: string; disabled?: boolean};

    const columnHelper = createColumnHelper<RowData>();
    const columns: Array<ColumnDef<RowData>> = [
        columnHelper.accessor('firstName', {header: 'First Name', enableSorting: false}),
        columnHelper.accessor('lastName', {header: 'Last Name', enableSorting: false}),
    ];

    it('renders data as cards', () => {
        const data: RowData[] = [
            {id: '1', firstName: 'John', lastName: 'Doe'},
            {id: '2', firstName: 'Jane', lastName: 'Smith'},
        ];
        const Fixture = () => {
            const store = useTable<RowData>();
            return <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />;
        };
        render(<Fixture />);

        expect(screen.getByTestId('1')).toBeVisible();
        expect(screen.getByTestId('2')).toBeVisible();
        expect(screen.getByText('John')).toBeVisible();
        expect(screen.getByText('Doe')).toBeVisible();
        expect(screen.getByText('Jane')).toBeVisible();
        expect(screen.getByText('Smith')).toBeVisible();
    });

    it('renders column headers inside each card', () => {
        const data: RowData[] = [{id: '1', firstName: 'John', lastName: 'Doe'}];
        const Fixture = () => {
            const store = useTable<RowData>();
            return <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />;
        };
        render(<Fixture />);

        const card = screen.getByTestId('1');
        expect(within(card).getByText('First Name')).toBeVisible();
        expect(within(card).getByText('Last Name')).toBeVisible();
    });

    it('does not render column headers in the thead', () => {
        const data: RowData[] = [{id: '1', firstName: 'John', lastName: 'Doe'}];
        const Fixture = () => {
            const store = useTable<RowData>();
            return <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />;
        };
        render(<Fixture />);

        expect(screen.queryByRole('columnheader')).not.toBeInTheDocument();
    });

    it('selects a card on single click when row selection is enabled', async () => {
        const user = userEvent.setup();
        const data: RowData[] = [
            {id: '1', firstName: 'John', lastName: 'Doe'},
            {id: '2', firstName: 'Jane', lastName: 'Smith'},
        ];
        const Fixture = () => {
            const store = useTable<RowData>();
            return <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />;
        };
        render(<Fixture />);

        await user.click(screen.getByTestId('1'));
        expect(screen.getByTestId('1')).toHaveAttribute('aria-selected', 'true');

        // clicking same card again deselects it
        await user.click(screen.getByTestId('1'));
        expect(screen.getByTestId('1')).toHaveAttribute('aria-selected', 'false');
    });

    it('prevents deselection when row selection is forced', async () => {
        const user = userEvent.setup();
        const data: RowData[] = [
            {id: '1', firstName: 'John', lastName: 'Doe'},
            {id: '2', firstName: 'Jane', lastName: 'Smith'},
        ];
        const Fixture = () => {
            const store = useTable<RowData>({forceSelection: true});
            return <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />;
        };
        render(<Fixture />);

        await user.click(screen.getByTestId('1'));
        expect(screen.getByTestId('1')).toHaveAttribute('aria-selected', 'true');

        // clicking same card again should NOT deselect
        await user.click(screen.getByTestId('1'));
        expect(screen.getByTestId('1')).toHaveAttribute('aria-selected', 'true');
    });

    it('calls onRowDoubleClick on double click', async () => {
        const user = userEvent.setup();
        const doubleClickSpy = vi.fn();
        const data: RowData[] = [{id: '1', firstName: 'John', lastName: 'Doe'}];
        const Fixture = () => {
            const store = useTable<RowData>();
            return (
                <Table
                    store={store}
                    getRowId={({id}) => id}
                    data={data}
                    columns={columns}
                    layouts={[CardLayout]}
                    layoutProps={{onRowDoubleClick: doubleClickSpy}}
                />
            );
        };
        render(<Fixture />);

        await user.dblClick(screen.getByTestId('1'));
        expect(doubleClickSpy).toHaveBeenCalledWith(
            {id: '1', firstName: 'John', lastName: 'Doe'},
            0,
            expect.anything(),
        );
    });

    it('does not call onRowDoubleClick for a card rejected by the selection predicate', async () => {
        const user = userEvent.setup();
        const doubleClickSpy = vi.fn();
        const data: RowData[] = [{id: '1', firstName: 'John', lastName: 'Doe', disabled: true}];
        const Fixture = () => {
            const store = useTable<RowData>({enableRowSelection: (row) => !row.original.disabled});
            return (
                <Table
                    store={store}
                    getRowId={({id}) => id}
                    data={data}
                    columns={columns}
                    layouts={[CardLayout]}
                    layoutProps={{onRowDoubleClick: doubleClickSpy}}
                />
            );
        };
        render(<Fixture />);

        await user.dblClick(screen.getByTestId('1'));

        expect(doubleClickSpy).not.toHaveBeenCalled();
    });

    describe('when double clicking inside a row with interactive content', () => {
        const interactiveColumns: Array<ColumnDef<RowData, any>> = [
            columnHelper.accessor('firstName', {enableSorting: false}),
            columnHelper.display({
                id: 'interactive',
                cell: () => (
                    <>
                        <a href="#link">Link</a>
                        <button type="button">
                            <span>Button</span>
                        </button>
                        <input aria-label="Input" />
                        {createPortal(<div>Portal</div>, document.body)}
                    </>
                ),
            }),
            columnHelper.display({id: 'control', meta: {controlColumn: true}, cell: () => 'Control'}),
        ];
        const renderTable = () => {
            const doubleClickSpy = vi.fn();
            const Fixture = () => {
                const store = useTable<RowData>();
                return (
                    <Table<RowData>
                        store={store}
                        getRowId={({id}) => id}
                        data={[{id: '1', firstName: 'Mario'}]}
                        columns={interactiveColumns}
                        layouts={[CardLayout]}
                        layoutProps={{onRowDoubleClick: doubleClickSpy}}
                    />
                );
            };
            render(<Fixture />);
            return doubleClickSpy;
        };

        it.each([
            ['a link', () => screen.getByRole('link', {name: 'Link'})],
            ['the content of a button', () => screen.getByText('Button')],
            ['an input', () => screen.getByRole('textbox', {name: 'Input'})],
            ['the padding of a control column cell', () => screen.getByTestId('1_control')],
            ['an element rendered in a portal', () => screen.getByText('Portal')],
        ])('does not call onRowDoubleClick for %s', async (_, getElement) => {
            const user = userEvent.setup();
            const doubleClickSpy = renderTable();

            await user.dblClick(getElement());

            expect(doubleClickSpy).not.toHaveBeenCalled();
        });

        it.each([
            ['a plain cell', '1_firstName'],
            ['the padding of a cell containing interactive elements', '1_interactive'],
        ])('calls onRowDoubleClick for %s', async (_, testId) => {
            const user = userEvent.setup();
            const doubleClickSpy = renderTable();

            await user.dblClick(screen.getByTestId(testId));

            expect(doubleClickSpy).toHaveBeenCalledTimes(1);
        });
    });

    describe('multi-row selection', () => {
        it('renders a checkbox in each card', () => {
            const data: RowData[] = [
                {id: '1', firstName: 'John', lastName: 'Doe'},
                {id: '2', firstName: 'Jane', lastName: 'Smith'},
            ];
            const Fixture = () => {
                const store = useTable<RowData>({enableMultiRowSelection: true});
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            const card1 = screen.getByTestId('1');
            const card2 = screen.getByTestId('2');
            expect(within(card1).getByRole('checkbox', {name: /select row/i})).toBeVisible();
            expect(within(card2).getByRole('checkbox', {name: /select row/i})).toBeVisible();
        });

        it('selects only cards allowed by the row selection predicate', async () => {
            const user = userEvent.setup();
            const data: RowData[] = [
                {id: '1', firstName: 'Selectable'},
                {id: '2', firstName: 'Disabled', disabled: true},
            ];
            const Fixture = () => {
                const store = useTable<RowData>({
                    enableMultiRowSelection: true,
                    enableRowSelection: (row) => !row.original.disabled,
                });
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            const selectableCard = screen.getByTestId('1');
            const disabledCard = screen.getByTestId('2');
            expect(selectableCard).toHaveAttribute('data-selectable', 'true');
            expect(disabledCard).toHaveAttribute('data-selectable', 'false');
            expect(selectableCard).toHaveAttribute('data-selection-rejected', 'false');
            expect(disabledCard).toHaveAttribute('data-selection-rejected', 'true');
            expect(within(selectableCard).getByRole('checkbox', {name: /select row/i})).toBeVisible();
            expect(within(disabledCard).queryByRole('checkbox', {name: /select row/i})).not.toBeInTheDocument();

            await user.click(disabledCard);
            expect(disabledCard).toHaveAttribute('aria-selected', 'false');

            await user.click(selectableCard);
            expect(selectableCard).toHaveAttribute('aria-selected', 'true');
        });

        it('excludes cards rejected by the multi-row selection predicate from bulk selection', async () => {
            const user = userEvent.setup();
            const data: RowData[] = [
                {id: '1', firstName: 'Bulk selectable'},
                {id: '2', firstName: 'Single selectable', disabled: true},
                {id: '3', firstName: 'Also bulk selectable'},
            ];
            const Fixture = () => {
                const store = useTable<RowData>({enableMultiRowSelection: (row) => !row.original.disabled});
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            const singleSelectableCard = screen.getByTestId('2');
            expect(singleSelectableCard).toHaveAttribute('data-selectable', 'true');
            expect(singleSelectableCard).not.toHaveAttribute('data-selection-disabled');
            expect(within(singleSelectableCard).queryByRole('checkbox', {name: /select row/i})).not.toBeInTheDocument();

            await user.click(screen.getByRole('checkbox', {name: /select all from this page/i}));

            expect(screen.getByTestId('1')).toHaveAttribute('aria-selected', 'true');
            expect(singleSelectableCard).toHaveAttribute('aria-selected', 'false');
            expect(screen.getByTestId('3')).toHaveAttribute('aria-selected', 'true');

            await user.click(singleSelectableCard);

            expect(screen.getByTestId('1')).toHaveAttribute('aria-selected', 'false');
            expect(singleSelectableCard).toHaveAttribute('aria-selected', 'true');
            expect(screen.getByTestId('3')).toHaveAttribute('aria-selected', 'false');
        });

        it('does not render selection checkboxes when row selection is disabled and the selection is empty', () => {
            const data: RowData[] = [
                {id: '1', firstName: 'John', lastName: 'Doe'},
                {id: '2', firstName: 'Jane', lastName: 'Smith'},
            ];
            const Fixture = () => {
                const store = useTable<RowData>({enableMultiRowSelection: true, enableRowSelection: false});
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            expect(screen.queryByRole('checkbox', {name: /select row/i})).not.toBeInTheDocument();
        });

        it('does not mark cards as selection rejected when row selection is disabled', () => {
            const data: RowData[] = [
                {id: '1', firstName: 'John', lastName: 'Doe'},
                {id: '2', firstName: 'Jane', lastName: 'Smith'},
            ];
            const Fixture = () => {
                const store = useTable<RowData>({enableMultiRowSelection: true, enableRowSelection: false});
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            expect(screen.getByTestId('1')).toHaveAttribute('data-selection-rejected', 'false');
            expect(screen.getByTestId('2')).toHaveAttribute('data-selection-rejected', 'false');
        });

        it('renders read-only checkboxes when row selection is disabled and the selection is not empty', () => {
            const data: RowData[] = [
                {id: '1', firstName: 'John', lastName: 'Doe'},
                {id: '2', firstName: 'Jane', lastName: 'Smith'},
            ];
            const Fixture = () => {
                const store = useTable<RowData>({
                    enableMultiRowSelection: true,
                    enableRowSelection: false,
                    initialState: {rowSelection: {'2': {id: '2', firstName: 'Jane', lastName: 'Smith'}}},
                });
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            const rowCheckboxes = screen.getAllByRole('checkbox', {name: /select row/i});
            expect(rowCheckboxes).toHaveLength(2);
            expect(screen.getByTestId('1')).toHaveAttribute('aria-selected', 'false');
            expect(screen.getByTestId('2')).toHaveAttribute('aria-selected', 'true');
            expect(screen.getByTestId('1')).not.toHaveAttribute('data-selection-disabled');
            expect(screen.getByTestId('2')).not.toHaveAttribute('data-selection-disabled');
        });

        it('does not mark cards as selection disabled while loading', () => {
            const data: RowData[] = [{id: '1', firstName: 'Selectable'}];
            const Fixture = () => {
                const store = useTable<RowData>({
                    enableMultiRowSelection: true,
                    enableRowSelection: (row) => !row.original.disabled,
                });
                return (
                    <Table
                        store={store}
                        getRowId={({id}) => id}
                        data={data}
                        columns={columns}
                        layouts={[CardLayout]}
                        loading
                    />
                );
            };
            render(<Fixture />);

            expect(screen.getByTestId('1')).not.toHaveAttribute('data-selection-disabled');
        });

        it('selects a card when clicking its checkbox', async () => {
            const user = userEvent.setup();
            const data: RowData[] = [
                {id: '1', firstName: 'John', lastName: 'Doe'},
                {id: '2', firstName: 'Jane', lastName: 'Smith'},
            ];
            const Fixture = () => {
                const store = useTable<RowData>({enableMultiRowSelection: true});
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            const card1 = screen.getByTestId('1');
            await user.click(within(card1).getByRole('checkbox', {name: /select row/i}));
            expect(screen.getByTestId('1')).toHaveAttribute('aria-selected', 'true');
            expect(screen.getByTestId('2')).toHaveAttribute('aria-selected', 'false');
        });

        it('selects a range of cards with Shift-click', async () => {
            const user = userEvent.setup();
            const data: RowData[] = [
                {id: '1', firstName: 'One'},
                {id: '2', firstName: 'Two'},
                {id: '3', firstName: 'Three'},
                {id: '4', firstName: 'Four'},
            ];
            const Fixture = () => {
                const store = useTable<RowData>({enableMultiRowSelection: true});
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            await user.click(within(screen.getByTestId('4')).getByRole('checkbox', {name: /select row/i}));
            await user.keyboard('{Shift>}');
            await user.click(within(screen.getByTestId('2')).getByRole('checkbox', {name: /select row/i}));
            await user.keyboard('{/Shift}');

            expect(screen.getByTestId('1')).toHaveAttribute('aria-selected', 'false');
            for (const id of ['2', '3', '4']) {
                expect(screen.getByTestId(id)).toHaveAttribute('aria-selected', 'true');
            }
        });

        it('selects a range by Shift-clicking card surfaces', async () => {
            const user = userEvent.setup();
            const data: RowData[] = [
                {id: '1', firstName: 'One'},
                {id: '2', firstName: 'Two'},
                {id: '3', firstName: 'Three'},
                {id: '4', firstName: 'Four'},
            ];
            const Fixture = () => {
                const store = useTable<RowData>({enableMultiRowSelection: true});
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            await user.click(screen.getByTestId('1'));
            await user.keyboard('{Shift>}');
            await user.click(screen.getByTestId('3'));
            await user.keyboard('{/Shift}');

            for (const id of ['1', '2', '3']) {
                expect(screen.getByTestId(id)).toHaveAttribute('aria-selected', 'true');
            }
            expect(screen.getByTestId('4')).toHaveAttribute('aria-selected', 'false');
        });

        it('prevents text selection when Shift-clicking a selectable card', () => {
            const data: RowData[] = [{id: '1', firstName: 'One'}];
            const Fixture = () => {
                const store = useTable<RowData>({enableMultiRowSelection: true});
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            const card = screen.getByTestId('1');
            const shiftMouseDown = createEvent.mouseDown(card, {shiftKey: true});
            fireEvent(card, shiftMouseDown);

            expect(shiftMouseDown.defaultPrevented).toBe(true);
        });

        it('shares the range anchor between card surfaces and checkboxes', async () => {
            const user = userEvent.setup();
            const data: RowData[] = [
                {id: '1', firstName: 'One'},
                {id: '2', firstName: 'Two'},
                {id: '3', firstName: 'Three'},
                {id: '4', firstName: 'Four'},
                {id: '5', firstName: 'Five'},
            ];
            const Fixture = () => {
                const store = useTable<RowData>({enableMultiRowSelection: true});
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            await user.click(screen.getByTestId('1'));
            await user.keyboard('{Shift>}');
            await user.click(within(screen.getByTestId('3')).getByRole('checkbox', {name: /select row/i}));
            await user.keyboard('{/Shift}');

            await user.click(within(screen.getByTestId('5')).getByRole('checkbox', {name: /select row/i}));
            await user.keyboard('{Shift>}');
            await user.click(screen.getByTestId('4'));
            await user.keyboard('{/Shift}');

            for (const id of ['1', '2', '3', '4', '5']) {
                expect(screen.getByTestId(id)).toHaveAttribute('aria-selected', 'true');
            }
        });

        it('keeps selected cards selected through their checkboxes when row selection is forced', async () => {
            const user = userEvent.setup();
            const data: RowData[] = [
                {id: '1', firstName: 'John', lastName: 'Doe'},
                {id: '2', firstName: 'Jane', lastName: 'Smith'},
            ];
            const Fixture = () => {
                const store = useTable<RowData>({
                    enableMultiRowSelection: true,
                    forceSelection: true,
                    initialState: {rowSelection: {'1': data[0]}},
                });
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            const firstCard = screen.getByTestId('1');
            const secondCard = screen.getByTestId('2');
            await user.click(within(secondCard).getByRole('checkbox', {name: /select row/i}));
            expect(firstCard).toHaveAttribute('aria-selected', 'true');
            expect(secondCard).toHaveAttribute('aria-selected', 'true');

            await user.click(within(firstCard).getByRole('checkbox', {name: /select row/i}));
            expect(firstCard).toHaveAttribute('aria-selected', 'true');
            expect(secondCard).toHaveAttribute('aria-selected', 'true');
        });

        it('selects multiple cards', async () => {
            const user = userEvent.setup();
            const data: RowData[] = [
                {id: '1', firstName: 'John', lastName: 'Doe'},
                {id: '2', firstName: 'Jane', lastName: 'Smith'},
            ];
            const Fixture = () => {
                const store = useTable<RowData>({enableMultiRowSelection: true});
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            await user.click(screen.getByTestId('1'));
            await user.click(screen.getByTestId('2'));
            expect(screen.getByTestId('1')).toHaveAttribute('aria-selected', 'true');
            expect(screen.getByTestId('2')).toHaveAttribute('aria-selected', 'true');
        });

        it('does not trigger double click when double clicking the checkbox', async () => {
            const user = userEvent.setup();
            const doubleClickSpy = vi.fn();
            const data: RowData[] = [{id: '1', firstName: 'John', lastName: 'Doe'}];
            const Fixture = () => {
                const store = useTable<RowData>({enableMultiRowSelection: true});
                return (
                    <Table
                        store={store}
                        getRowId={({id}) => id}
                        data={data}
                        columns={columns}
                        layouts={[CardLayout]}
                        layoutProps={{onRowDoubleClick: doubleClickSpy}}
                    />
                );
            };
            render(<Fixture />);

            const card1 = screen.getByTestId('1');
            await user.dblClick(within(card1).getByRole('checkbox', {name: /select row/i}));
            expect(doubleClickSpy).not.toHaveBeenCalled();
        });

        it('renders a select all checkbox in the header', () => {
            const data: RowData[] = [
                {id: '1', firstName: 'John', lastName: 'Doe'},
                {id: '2', firstName: 'Jane', lastName: 'Smith'},
            ];
            const Fixture = () => {
                const store = useTable<RowData>({enableMultiRowSelection: true});
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            expect(screen.getByRole('checkbox', {name: /select all from this page/i})).toBeVisible();
        });

        it('selects all cards when clicking the select all checkbox', async () => {
            const user = userEvent.setup();
            const data: RowData[] = [
                {id: '1', firstName: 'John', lastName: 'Doe'},
                {id: '2', firstName: 'Jane', lastName: 'Smith'},
            ];
            const Fixture = () => {
                const store = useTable<RowData>({enableMultiRowSelection: true});
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            await user.click(screen.getByRole('checkbox', {name: /select all from this page/i}));
            expect(screen.getByTestId('1')).toHaveAttribute('aria-selected', 'true');
            expect(screen.getByTestId('2')).toHaveAttribute('aria-selected', 'true');
        });

        it('unselects all cards when clicking the select all checkbox while all are selected', async () => {
            const user = userEvent.setup();
            const data: RowData[] = [
                {id: '1', firstName: 'John', lastName: 'Doe'},
                {id: '2', firstName: 'Jane', lastName: 'Smith'},
            ];
            const Fixture = () => {
                const store = useTable<RowData>({enableMultiRowSelection: true});
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            const selectAll = screen.getByRole('checkbox', {name: /select all from this page/i});
            await user.click(selectAll);
            expect(screen.getByTestId('1')).toHaveAttribute('aria-selected', 'true');
            expect(screen.getByTestId('2')).toHaveAttribute('aria-selected', 'true');

            await user.click(screen.getByRole('checkbox', {name: /unselect all from this page/i}));
            expect(screen.getByTestId('1')).toHaveAttribute('aria-selected', 'false');
            expect(screen.getByTestId('2')).toHaveAttribute('aria-selected', 'false');
        });

        it('shows indeterminate state when some but not all cards are selected', async () => {
            const user = userEvent.setup();
            const data: RowData[] = [
                {id: '1', firstName: 'John', lastName: 'Doe'},
                {id: '2', firstName: 'Jane', lastName: 'Smith'},
            ];
            const Fixture = () => {
                const store = useTable<RowData>({enableMultiRowSelection: true});
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            await user.click(screen.getByTestId('1'));
            const selectAll = screen.getByRole('checkbox', {name: /select all from this page/i});
            expect(selectAll).not.toBeChecked();
            // Mantine renders a minus icon for indeterminate state
            expect(selectAll.closest('.mantine-Checkbox-inner')?.querySelector('.tabler-icon-minus')).toBeVisible();
        });

        it('does not render a select all checkbox when multi-row selection is disabled', () => {
            const data: RowData[] = [
                {id: '1', firstName: 'John', lastName: 'Doe'},
                {id: '2', firstName: 'Jane', lastName: 'Smith'},
            ];
            const Fixture = () => {
                const store = useTable<RowData>();
                return (
                    <Table store={store} getRowId={({id}) => id} data={data} columns={columns} layouts={[CardLayout]} />
                );
            };
            render(<Fixture />);

            expect(screen.queryByRole('checkbox', {name: /select all from this page/i})).not.toBeInTheDocument();
        });
    });

    describe('collapsible rows', () => {
        it('does not render expanded content even when getRowExpandedContent is provided', () => {
            const data: RowData[] = [{id: '1', firstName: 'John', lastName: 'Doe'}];
            const Fixture = () => {
                const store = useTable<RowData>();
                return (
                    <Table
                        store={store}
                        getRowId={({id}) => id}
                        data={data}
                        columns={columns}
                        layouts={[CardLayout]}
                        getRowExpandedContent={(row) => <div>Details for {row.firstName}</div>}
                    />
                );
            };
            render(<Fixture />);

            expect(screen.queryByText('Details for John')).not.toBeInTheDocument();
        });

        it('does not render the collapsible column in cards', () => {
            const collapsibleColumns: Array<ColumnDef<RowData>> = [
                ...columns,
                Table.CollapsibleColumn as ColumnDef<RowData>,
            ];
            const data: RowData[] = [{id: '1', firstName: 'John', lastName: 'Doe'}];
            const Fixture = () => {
                const store = useTable<RowData>();
                return (
                    <Table
                        store={store}
                        getRowId={({id}) => id}
                        data={data}
                        columns={collapsibleColumns}
                        layouts={[CardLayout]}
                        getRowExpandedContent={(row) => <div>Details for {row.firstName}</div>}
                    />
                );
            };
            render(<Fixture />);

            // The collapsible column's expand button should not be rendered
            expect(screen.queryByRole('button', {name: /expand/i})).not.toBeInTheDocument();
        });
    });

    it('is accessible via Table.Layouts.Cards', () => {
        expect(Table.Layouts.Cards).toBe(CardLayout);
    });
});
