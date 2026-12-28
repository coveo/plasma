import {createTheme, MantineThemeProvider} from '@mantine/core';
import {ColumnDef, createColumnHelper} from '@tanstack/table-core';
import {act, render, screen, userEvent, waitFor, within} from '@test-utils';
import {useState} from 'react';

import {Menu} from '../../Menu/Menu.js';
import {Modal} from '../../Modal/Modal.js';
import {Tabs} from '../../Tabs/Tabs.js';
import {Table} from '../Table.js';
import {type TableAction, type TableProps} from '../Table.types.js';
import {useTable, type UseTableOptions} from '../use-table.js';

type RowData = {name: string};
const columnHelper = createColumnHelper<RowData>();
const columns: Array<ColumnDef<RowData>> = [columnHelper.accessor('name', {enableSorting: false})];
const pages: RowData[][] = [
    [{name: 'fruit'}, {name: 'vegetable'}],
    [{name: 'bread'}, {name: 'cheese'}],
];

interface FixtureProps extends Partial<TableProps<RowData>> {
    storeOptions?: UseTableOptions<RowData>;
}

/**
 * Only receives the data of the current page, like a server-paginated table
 */
const Fixture = ({storeOptions, ...props}: FixtureProps) => {
    const store = useTable<RowData>({
        enableMultiRowSelection: true,
        initialState: {totalEntries: 4, pagination: {page: 0, perPage: 2}},
        ...storeOptions,
    });
    return (
        <Table<RowData>
            store={store}
            data={pages[store.state.pagination.page]}
            getRowId={({name}) => name}
            columns={columns}
            {...props}
        >
            <Table.Footer>
                <Table.Pagination />
            </Table.Footer>
        </Table>
    );
};

const queryBar = () => screen.queryByRole('group', {name: 'Bulk actions'});
const getBar = () => within(screen.getByRole('group', {name: 'Bulk actions'}));
const isSelected = (name: string) => screen.getByTestId(name).getAttribute('aria-selected') === 'true';

const layouts = [
    {name: 'rows', layout: Table.Layouts.Rows},
    {name: 'cards', layout: Table.Layouts.Cards},
];

describe('Table bulk actions', () => {
    beforeEach(() => {
        Element.prototype.scrollIntoView = vi.fn();
    });

    describe.each(layouts)('in the $name layout', ({layout}) => {
        const props = {layouts: [layout]} satisfies FixtureProps;

        it('shows how many rows are selected, only while rows are selected', async () => {
            const user = userEvent.setup();
            render(<Fixture {...props} />);
            expect(queryBar()).not.toBeInTheDocument();

            await user.click(screen.getByText('fruit'));
            expect(getBar().getByText('1 selected')).toBeVisible();

            await user.click(screen.getByText('vegetable'));
            expect(getBar().getByText('2 selected')).toBeVisible();

            await user.click(getBar().getByRole('button', {name: 'Unselect all'}));
            await waitFor(() => expect(queryBar()).not.toBeInTheDocument());
            expect(isSelected('fruit')).toBe(false);
            expect(isSelected('vegetable')).toBe(false);
        });

        it('selects every row of the page, and keeps the rows selected on the other pages', async () => {
            const user = userEvent.setup();
            render(<Fixture {...props} />);

            await user.click(screen.getByText('fruit'));
            await user.click(screen.getByRole('button', {name: '2'}));
            expect(getBar().getByText('1 selected')).toBeVisible();

            await user.click(getBar().getByRole('button', {name: 'Select all'}));

            expect(getBar().getByText('3 selected')).toBeVisible();
            expect(isSelected('bread')).toBe(true);
            expect(isSelected('cheese')).toBe(true);
            expect(getBar().getByRole('button', {name: 'Select all'})).toBeDisabled();
        });

        it('shows the primary actions as buttons and the others in the overflow menu', async () => {
            const user = userEvent.setup();
            const onRescan = vi.fn();
            const onExport = vi.fn();
            const getRowActions = (rows: RowData[]): TableAction[] => [
                {
                    group: '$$primary',
                    component: (
                        <Table.ActionItem key="rescan" onClick={() => onRescan(rows)}>
                            Rescan
                        </Table.ActionItem>
                    ),
                },
                {
                    group: 'Files',
                    component: (
                        <Table.ActionItem key="export" onClick={() => onExport(rows)}>
                            Export {rows.length}
                        </Table.ActionItem>
                    ),
                },
            ];
            // The bar and its menu are only rendered in a portal, outside of the table, in the default environment
            render(<Fixture {...props} getRowActions={getRowActions} />, {env: 'default'});
            await user.click(screen.getByText('fruit'));
            await user.click(screen.getByText('vegetable'));

            await user.click(await screen.findByRole('button', {name: 'Rescan'}));
            expect(onRescan).toHaveBeenCalledExactlyOnceWith(pages[0]);
            expect(getBar().queryByRole('button', {name: 'Export 2'})).not.toBeInTheDocument();

            await user.click(getBar().getByRole('button', {name: 'More actions'}));
            // jsdom has no layout, so the dropdown is considered detached from its button and hidden
            await user.click(await screen.findByRole('menuitem', {name: 'Export 2', hidden: true}));
            expect(onExport).toHaveBeenCalledExactlyOnceWith(pages[0]);

            expect(isSelected('fruit')).toBe(true);
            expect(isSelected('vegetable')).toBe(true);
        });

        it('stays hidden when the selected row only supports single selection', async () => {
            const user = userEvent.setup();
            render(<Fixture {...props} storeOptions={{enableMultiRowSelection: ({id}) => id !== 'fruit'}} />);

            await user.click(screen.getByText('fruit'));

            expect(isSelected('fruit')).toBe(true);
            expect(queryBar()).not.toBeInTheDocument();
        });
    });

    it('stays hidden when multi-row selection is disabled', async () => {
        const user = userEvent.setup();
        render(<Fixture storeOptions={{enableMultiRowSelection: false}} />);

        await user.click(screen.getByText('fruit'));

        expect(isSelected('fruit')).toBe(true);
        expect(queryBar()).not.toBeInTheDocument();
    });

    it('stays hidden after leaving the page of a selected row that only supports single selection', async () => {
        const user = userEvent.setup();
        render(
            <Fixture
                storeOptions={{
                    enableMultiRowSelection: ({id}) => id !== 'fruit',
                    initialState: {totalEntries: 4, pagination: {page: 0, perPage: 2}},
                }}
            />,
        );

        await user.click(screen.getByText('fruit'));
        await user.click(screen.getByRole('button', {name: '2'}));

        expect(screen.getByText('bread')).toBeVisible();
        expect(queryBar()).not.toBeInTheDocument();
    });

    it('stays hidden when a preselected row that only supports single selection was never displayed', async () => {
        const user = userEvent.setup();
        render(
            <Fixture
                storeOptions={{
                    enableMultiRowSelection: ({original}) => original.name !== 'fruit',
                    initialState: {
                        totalEntries: 4,
                        pagination: {page: 1, perPage: 2},
                        rowSelection: {fruit: {name: 'fruit'}},
                    },
                }}
            />,
        );
        expect(screen.getByText('bread')).toBeVisible();
        expect(queryBar()).not.toBeInTheDocument();

        await user.click(screen.getByText('bread'));

        expect(getBar().getByText('1 selected')).toBeVisible();
    });

    it('never asks for the actions of an empty selection', async () => {
        const user = userEvent.setup();
        const getRowActions = vi.fn((rows: RowData[]): TableAction[] => [
            {group: '$$primary', component: <Table.ActionItem key="eat">Eat {rows[0].name}</Table.ActionItem>},
        ]);
        // The bar only fades out in the default environment, it closes at once in the test one
        render(<Fixture getRowActions={getRowActions} />, {env: 'default'});

        await user.click(screen.getByText('fruit'));
        await user.click(await screen.findByRole('button', {name: 'Unselect all'}));
        await waitFor(() => expect(queryBar()).not.toBeInTheDocument());

        expect(getRowActions).not.toHaveBeenCalledWith([]);
    });

    it('stays open while the table is loading', async () => {
        const user = userEvent.setup();
        const {rerender} = render(<Fixture />);
        await user.click(screen.getByText('fruit'));

        rerender(<Fixture loading />);

        expect(getBar().getByText('1 selected')).toBeVisible();
        expect(getBar().getByRole('button', {name: 'Select all'})).toBeDisabled();
    });

    it('does not offer to clear the selection when it is forced', async () => {
        const user = userEvent.setup();
        render(<Fixture storeOptions={{enableMultiRowSelection: true, forceSelection: true}} data={pages[0]} />);

        await user.click(screen.getByText('fruit'));

        expect(getBar().getByText('1 selected')).toBeVisible();
        expect(getBar().queryByRole('button', {name: 'Unselect all'})).not.toBeInTheDocument();
    });

    it('hides the overflow menu button when no action renders in it', async () => {
        const user = userEvent.setup();
        const ForbiddenAction = () => null;
        render(<Fixture getRowActions={() => [{group: 'Files', component: <ForbiddenAction key="forbidden" />}]} />);

        await user.click(screen.getByText('fruit'));

        expect(getBar().queryByRole('button', {name: 'More actions'})).not.toBeInTheDocument();
    });

    it('shows the destructive actions as buttons, after the primary ones', async () => {
        const user = userEvent.setup();
        const onDelete = vi.fn();
        render(
            <Fixture
                getRowActions={(rows) => [
                    {
                        group: '$$destructive',
                        component: (
                            <Table.ActionItem key="delete" onClick={() => onDelete(rows)}>
                                Delete
                            </Table.ActionItem>
                        ),
                    },
                    {group: 'Files', component: <Table.ActionItem key="export">Export</Table.ActionItem>},
                    {group: '$$primary', component: <Table.ActionItem key="rescan">Rescan</Table.ActionItem>},
                ]}
            />,
        );
        await user.click(screen.getByText('fruit'));
        await user.click(screen.getByText('vegetable'));

        const rescanButton = getBar().getByRole('button', {name: 'Rescan'});
        const deleteButton = getBar().getByRole('button', {name: 'Delete'});
        expect(rescanButton.compareDocumentPosition(deleteButton)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);

        await user.click(deleteButton);
        expect(onDelete).toHaveBeenCalledExactlyOnceWith(pages[0]);
    });

    it('puts a primary sub menu in the overflow menu', async () => {
        const user = userEvent.setup();
        render(
            <Fixture
                getRowActions={() => [
                    {
                        group: '$$primary',
                        component: (
                            <Menu.Sub key="open" floatingStrategy="fixed">
                                <Menu.Sub.Target>
                                    <Menu.Sub.Item>Open in</Menu.Sub.Item>
                                </Menu.Sub.Target>
                                <Menu.Sub.Dropdown>
                                    <Table.ActionItem>Fridge</Table.ActionItem>
                                </Menu.Sub.Dropdown>
                            </Menu.Sub>
                        ),
                    },
                ]}
            />,
        );

        await user.click(screen.getByText('fruit'));
        await user.click(getBar().getByRole('button', {name: 'More actions'}));

        expect(await getBar().findByRole('menuitem', {name: 'Open in'})).toBeVisible();
    });

    it('keeps the selection when Escape closes the overflow menu, then clears it', async () => {
        const user = userEvent.setup();
        render(
            <Fixture
                getRowActions={() => [
                    {group: 'Files', component: <Table.ActionItem key="export">Export</Table.ActionItem>},
                ]}
            />,
        );
        await user.click(screen.getByText('fruit'));

        const button = getBar().getByRole('button', {name: 'More actions'});
        button.focus();
        await user.keyboard('{Enter}');
        const menu = await getBar().findByRole('menu');
        await waitFor(() => expect(menu).toContainElement(document.activeElement as HTMLElement));
        await user.keyboard('{Escape}');
        await waitFor(() => expect(button).toHaveFocus());
        expect(isSelected('fruit')).toBe(true);

        await user.keyboard('{Escape}');
        await waitFor(() => expect(queryBar()).not.toBeInTheDocument());
        expect(isSelected('fruit')).toBe(false);
    });

    it('keeps the selection of every page while using a dialog opened by an action', async () => {
        const user = userEvent.setup();
        const onDelete = vi.fn();
        const DialogFixture = () => {
            const [opened, setOpened] = useState(false);
            const store = useTable<RowData>({
                enableMultiRowSelection: true,
                initialState: {totalEntries: 4, pagination: {page: 0, perPage: 2}},
            });
            return (
                <>
                    <Table<RowData>
                        store={store}
                        data={pages[store.state.pagination.page]}
                        getRowId={({name}) => name}
                        columns={columns}
                        getRowActions={() => [
                            {
                                group: '$$primary',
                                component: (
                                    <Table.ActionItem key="delete" color="red" onClick={() => setOpened(true)}>
                                        Delete
                                    </Table.ActionItem>
                                ),
                            },
                        ]}
                    >
                        <Table.Footer>
                            <Table.Pagination />
                        </Table.Footer>
                    </Table>
                    <Modal opened={opened} onClose={() => setOpened(false)} title="Delete food">
                        <button onClick={() => onDelete(store.getSelectedRows())}>Confirm</button>
                    </Modal>
                </>
            );
        };
        render(<DialogFixture />, {env: 'default'});

        await user.click(screen.getByText('fruit'));
        await user.click(screen.getByRole('button', {name: '2'}));
        await user.click(screen.getByText('cheese'));
        await user.click(await screen.findByRole('button', {name: 'Delete'}));
        await user.click(await screen.findByRole('button', {name: 'Confirm'}));

        expect(onDelete).toHaveBeenCalledExactlyOnceWith([{name: 'fruit'}, {name: 'cheese'}]);

        await user.keyboard('{Escape}');
        await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
        expect(getBar().getByText('2 selected')).toBeVisible();
    });

    it('calls the bulk actions with the selected rows of every page', async () => {
        const user = userEvent.setup();
        const onDelete = vi.fn();
        render(
            <Fixture
                getRowActions={(rows) => [
                    {
                        group: '$$primary',
                        component: (
                            <Table.ActionItem key="delete" onClick={() => onDelete(rows)}>
                                Delete
                            </Table.ActionItem>
                        ),
                    },
                ]}
            />,
        );

        await user.click(screen.getByText('fruit'));
        await user.click(screen.getByText('vegetable'));
        await user.click(screen.getByRole('button', {name: '2'}));
        await user.click(screen.getByText('cheese'));
        await user.click(getBar().getByRole('button', {name: 'Delete'}));

        expect(onDelete).toHaveBeenCalledExactlyOnceWith([{name: 'fruit'}, {name: 'vegetable'}, {name: 'cheese'}]);
    });

    it('leaves the rows that cannot be bulk selected out of "Select all"', async () => {
        const user = userEvent.setup();
        render(
            <Fixture
                data={[...pages[0], ...pages[1]]}
                storeOptions={{
                    enableRowSelection: ({id}) => id !== 'bread',
                    enableMultiRowSelection: ({id}) => id !== 'cheese',
                }}
            />,
        );

        await user.click(screen.getByText('fruit'));
        await user.click(getBar().getByRole('button', {name: 'Select all'}));

        expect(getBar().getByText('2 selected')).toBeVisible();
        expect(isSelected('vegetable')).toBe(true);
        expect(isSelected('bread')).toBe(false);
        expect(isSelected('cheese')).toBe(false);
    });

    it('uses the labels set in the theme', async () => {
        const user = userEvent.setup();
        const theme = createTheme({
            components: {
                PlasmaTableBulkActions: {
                    defaultProps: {
                        label: 'Actions groupées',
                        selectedCountLabel: (count: number) => `${count} sélectionnés`,
                        selectAllLabel: 'Tout sélectionner',
                        unselectAllLabel: 'Tout désélectionner',
                    },
                },
            },
        });
        render(
            <MantineThemeProvider theme={theme}>
                <Fixture />
            </MantineThemeProvider>,
        );

        await user.click(screen.getByText('fruit'));

        const bar = within(screen.getByRole('group', {name: 'Actions groupées'}));
        expect(bar.getByText('1 sélectionnés')).toBeVisible();
        expect(bar.getByRole('button', {name: 'Tout sélectionner'})).toBeVisible();
        expect(bar.getByRole('button', {name: 'Tout désélectionner'})).toBeVisible();
    });

    it.each([
        {source: 'selected by the user', initialSelection: {}},
        {source: 'selected initially', initialSelection: {fruit: {name: 'fruit'}}},
    ])(
        'stays hidden on another page after the table remounts when a single-select-only row was $source',
        async ({initialSelection}) => {
            const user = userEvent.setup();
            const RemountFixture = () => {
                const store = useTable<RowData>({
                    enableMultiRowSelection: ({id}) => id !== 'fruit',
                    initialState: {
                        totalEntries: 4,
                        pagination: {page: 0, perPage: 2},
                        rowSelection: initialSelection,
                    },
                });
                const {page} = store.state.pagination;
                return (
                    <>
                        <button onClick={() => store.setPagination({page: 1, perPage: 2})}>Next</button>
                        <Table<RowData>
                            key={page}
                            store={store}
                            data={pages[page]}
                            getRowId={({name}) => name}
                            columns={columns}
                        />
                    </>
                );
            };
            render(<RemountFixture />);
            if (!isSelected('fruit')) {
                await user.click(screen.getByText('fruit'));
            }

            await user.click(screen.getByRole('button', {name: 'Next'}));

            expect(screen.getByText('bread')).toBeVisible();
            expect(queryBar()).not.toBeInTheDocument();
        },
    );

    it('hides the bar while the table is in the panel of an inactive tab', async () => {
        const user = userEvent.setup();
        // jsdom has no layout: it doesn't implement checkVisibility, and never calls the resize observers
        const observers = new Set<() => void>();
        vi.stubGlobal(
            'ResizeObserver',
            class {
                constructor(private callback: () => void) {}
                observe() {
                    observers.add(this.callback);
                }
                unobserve() {}
                disconnect() {
                    observers.delete(this.callback);
                }
            },
        );
        const isDisplayed = (element: Element | null): boolean =>
            !element || (getComputedStyle(element).display !== 'none' && isDisplayed(element.parentElement));
        HTMLElement.prototype.checkVisibility = function () {
            return isDisplayed(this);
        };
        const notifyResize = () => act(() => observers.forEach((callback) => callback()));
        onTestFinished(() => {
            vi.unstubAllGlobals();
            Reflect.deleteProperty(HTMLElement.prototype, 'checkVisibility');
        });
        render(
            <Tabs defaultValue="food">
                <Tabs.List>
                    <Tabs.Tab value="food">Food</Tabs.Tab>
                    <Tabs.Tab value="drinks">Drinks</Tabs.Tab>
                </Tabs.List>
                <Tabs.Panel value="food">
                    <Fixture />
                </Tabs.Panel>
                <Tabs.Panel value="drinks">Water</Tabs.Panel>
            </Tabs>,
            {env: 'default'},
        );
        await user.click(screen.getByText('fruit'));
        await waitFor(() => expect(screen.getByText('1 selected')).toBeVisible());

        await user.click(screen.getByRole('tab', {name: 'Drinks'}));
        notifyResize();
        await waitFor(() => expect(screen.queryByText('1 selected')).not.toBeInTheDocument());

        await user.click(screen.getByRole('tab', {name: 'Food'}));
        notifyResize();
        await waitFor(() => expect(screen.getByText('1 selected')).toBeVisible());
    });

    it('moves above the table footer when both are at the bottom of the viewport', async () => {
        const user = userEvent.setup();
        const footerTop = window.innerHeight - 60;
        vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(
            new DOMRect(0, footerTop, window.innerWidth, 60),
        );
        onTestFinished(() => {
            vi.restoreAllMocks();
        });
        render(<Fixture />, {env: 'default'});

        await user.click(screen.getByText('fruit'));

        const bar = await screen.findByRole('group', {name: 'Bulk actions'});
        // 60px for the footer and a gap of 30px, in rem
        expect(bar.parentElement?.style.getPropertyValue('--affix-bottom')).toBe(
            'calc(5.625rem * var(--mantine-scale))',
        );
    });

    describe('in a dialog', () => {
        const DialogFixture = ({preselected = false}: {preselected?: boolean}) => (
            <Modal opened onClose={vi.fn()} title="Pick food">
                <Fixture
                    storeOptions={{
                        enableMultiRowSelection: true,
                        initialState: {
                            totalEntries: 4,
                            pagination: {page: 0, perPage: 2},
                            rowSelection: preselected ? {fruit: {name: 'fruit'}} : {},
                        },
                    }}
                />
            </Modal>
        );

        it.each([
            {when: 'after the table is displayed', preselected: false},
            {when: 'before the table is displayed', preselected: true},
        ])('lets keyboard users reach the bar when rows are selected $when', async ({preselected}) => {
            const user = userEvent.setup();
            render(<DialogFixture preselected={preselected} />, {env: 'default'});
            const dialog = await screen.findByRole('dialog', {name: 'Pick food'});
            if (!preselected) {
                await user.click(within(dialog).getByText('fruit'));
            }
            const unselectAll = await within(dialog).findByRole('button', {name: 'Unselect all'});

            // The bar is at the end of the dialog
            within(dialog).getAllByRole('button')[0].focus();
            await user.tab({shift: true});

            expect(unselectAll).toHaveFocus();
            await user.keyboard('{Enter}');
            expect(isSelected('fruit')).toBe(false);
        });
    });
});
