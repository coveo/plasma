import {Portal} from '@mantine/core';
import {ColumnDef, createColumnHelper} from '@tanstack/table-core';
import {render, screen, userEvent, waitFor, within} from '@test-utils';
import {useState} from 'react';

import {Menu} from '../../Menu/Menu.js';
import {Table} from '../Table.js';
import {type TableAction, type TableProps} from '../Table.types.js';
import {useTable, type UseTableOptions} from '../use-table.js';

type RowData = {name: string};
const columnHelper = createColumnHelper<RowData>();
const columns: Array<ColumnDef<RowData>> = [columnHelper.accessor('name', {enableSorting: false})];

interface FixtureProps extends Partial<TableProps<RowData>> {
    storeOptions?: UseTableOptions<RowData>;
}

const Fixture = ({storeOptions, ...props}: FixtureProps) => {
    const store = useTable<RowData>(storeOptions);
    return (
        <Table<RowData>
            store={store}
            data={[{name: 'fruit'}, {name: 'vegetable'}]}
            getRowId={(row) => row.name}
            columns={columns}
            {...props}
        />
    );
};

const eatAction = ([{name}]: RowData[]): TableAction[] => [
    {group: '$$primary', component: <Table.ActionItem key="eat">Eat {name}</Table.ActionItem>},
];

const layouts = [
    {name: 'rows', layout: Table.Layouts.Rows},
    {name: 'cards', layout: Table.Layouts.Cards},
];

describe('Table row actions', () => {
    describe.each(layouts)('in the $name layout', ({layout}) => {
        const props = {layouts: [layout]} satisfies FixtureProps;
        const openMenu = async (user: ReturnType<typeof userEvent.setup>, rowId: string) => {
            const button = within(screen.getByTestId(rowId)).getByRole('button', {name: 'Actions'});
            await user.click(button);
            return button;
        };

        it('shows the actions of a row in the menu of that row, without selecting the row', async () => {
            const user = userEvent.setup();
            render(<Fixture {...props} getRowActions={eatAction} />);

            expect(screen.queryByRole('menuitem')).not.toBeInTheDocument();

            await openMenu(user, 'vegetable');

            expect(await screen.findByRole('menuitem', {name: 'Eat vegetable'})).toBeVisible();
            expect(screen.queryByRole('menuitem', {name: 'Eat fruit'})).not.toBeInTheDocument();
            expect(screen.getByTestId('vegetable')).toHaveAttribute('aria-selected', 'false');
        });

        it('triggers the action and closes the menu without selecting or double clicking the row', async () => {
            const user = userEvent.setup();
            const onEat = vi.fn();
            const onRowDoubleClick = vi.fn();
            render(
                <Fixture
                    {...props}
                    layoutProps={{onRowDoubleClick}}
                    getRowActions={() => [
                        {
                            group: '$$primary',
                            component: (
                                <Table.ActionItem key="eat" onClick={onEat} closeMenuOnClick={false}>
                                    Eat
                                </Table.ActionItem>
                            ),
                        },
                        {group: '$$primary', component: <Table.ActionItem key="peel">Peel</Table.ActionItem>},
                    ]}
                />,
            );

            await openMenu(user, 'fruit');
            await user.dblClick(await screen.findByRole('menuitem', {name: 'Eat'}));
            expect(onEat).toHaveBeenCalledTimes(2);

            await user.click(screen.getByRole('menuitem', {name: 'Peel'}));
            await waitFor(() => expect(screen.queryByRole('menuitem')).not.toBeInTheDocument());

            expect(onRowDoubleClick).not.toHaveBeenCalled();
            expect(screen.getByTestId('fruit')).toHaveAttribute('aria-selected', 'false');
        });

        it('keeps a dialog opened by an action mounted while the table is loading', async () => {
            const user = userEvent.setup();
            const RenameAction = () => {
                const [opened, setOpened] = useState(false);
                return (
                    <>
                        <Table.ActionItem onClick={() => setOpened(true)}>Rename</Table.ActionItem>
                        {opened ? (
                            <Portal>
                                <input aria-label="New name" />
                            </Portal>
                        ) : null}
                    </>
                );
            };
            const getRowActions = (): TableAction[] => [{group: 'Food', component: <RenameAction key="rename" />}];
            const {rerender} = render(<Fixture {...props} data={[{name: 'fruit'}]} getRowActions={getRowActions} />);
            await openMenu(user, 'fruit');
            await user.click(await screen.findByRole('menuitem', {name: 'Rename'}));
            await user.type(screen.getByRole('textbox', {name: 'New name'}), 'apple');

            rerender(<Fixture {...props} data={[{name: 'fruit'}]} getRowActions={getRowActions} loading />);

            expect(screen.getByRole('textbox', {name: 'New name'})).toHaveValue('apple');
        });

        it.each([
            {description: 'the selected row', rowId: 'fruit'},
            {description: 'another row', rowId: 'vegetable'},
        ])('keeps the selection when triggering an action of $description', async ({rowId}) => {
            const user = userEvent.setup();
            const onEat = vi.fn();
            // The menu is only rendered in a portal, outside of the table, in the default environment
            render(
                <Fixture
                    {...props}
                    getRowActions={([{name}]) => [
                        {
                            group: '$$primary',
                            component: (
                                <Table.ActionItem key="eat" onClick={() => onEat(name)}>
                                    Eat {name}
                                </Table.ActionItem>
                            ),
                        },
                    ]}
                />,
                {env: 'default'},
            );

            await user.click(screen.getByText('fruit'));
            expect(screen.getByTestId('fruit')).toHaveAttribute('aria-selected', 'true');

            await openMenu(user, rowId);
            // jsdom has no layout, so the dropdown is considered detached from its button and hidden
            await user.click(await screen.findByRole('menuitem', {name: `Eat ${rowId}`, hidden: true}));

            expect(onEat).toHaveBeenCalledWith(rowId);
            expect(screen.getByTestId('fruit')).toHaveAttribute('aria-selected', 'true');
            expect(screen.getByTestId('vegetable')).toHaveAttribute('aria-selected', 'false');
        });

        it('does not show the button on rows without actions', () => {
            const ForbiddenAction = () => null;
            render(
                <Fixture
                    {...props}
                    data={[{name: 'fruit'}, {name: 'vegetable'}, {name: 'bread'}]}
                    getRowActions={([{name}]) => {
                        if (name === 'fruit') {
                            return [];
                        }
                        return name === 'vegetable'
                            ? [{group: 'Food', component: <ForbiddenAction key="forbidden" />}]
                            : eatAction([{name}]);
                    }}
                />,
            );

            expect(within(screen.getByTestId('fruit')).queryByRole('button')).not.toBeInTheDocument();
            expect(within(screen.getByTestId('vegetable')).queryByRole('button')).not.toBeInTheDocument();
            expect(within(screen.getByTestId('bread')).getByRole('button', {name: 'Actions'})).toBeVisible();
        });

        it('shows the button once an action renders', async () => {
            const user = userEvent.setup();
            let allow: () => void;
            const LateAction = () => {
                const [allowed, setAllowed] = useState(false);
                allow = () => setAllowed(true);
                return allowed ? <Table.ActionItem>Eat</Table.ActionItem> : null;
            };
            render(
                <>
                    <button onClick={() => allow()}>Allow</button>
                    <Fixture
                        {...props}
                        data={[{name: 'fruit'}]}
                        getRowActions={() => [{group: 'Food', component: <LateAction key="late" />}]}
                    />
                </>,
            );
            expect(screen.queryByRole('button', {name: 'Actions'})).not.toBeInTheDocument();

            await user.click(screen.getByRole('button', {name: 'Allow'}));

            expect(await screen.findByRole('button', {name: 'Actions'})).toBeVisible();
        });
    });

    it('does not add a column when the table has no row actions', () => {
        render(<Fixture />);

        expect(screen.getAllByRole('columnheader')).toHaveLength(1);
    });

    it('puts the actions at the end of the row', () => {
        render(<Fixture storeOptions={{enableMultiRowSelection: true}} getRowActions={eatAction} />);

        const cells = within(screen.getByTestId('fruit')).getAllByRole('cell');
        expect(within(cells.at(-1)!).getByRole('button', {name: 'Actions'})).toBeVisible();
    });

    it('does not duplicate the column when it is already in the columns', () => {
        render(<Fixture columns={[...columns, Table.ActionsColumn as ColumnDef<RowData>]} getRowActions={eatAction} />);

        expect(within(screen.getByTestId('fruit')).getAllByRole('button')).toHaveLength(1);
    });

    it('labels the groups, except the ones starting with $$', async () => {
        const user = userEvent.setup();
        render(
            <Fixture
                data={[{name: 'fruit'}]}
                getRowActions={() => [
                    {group: 'Prepare', component: <Table.ActionItem key="peel">Peel</Table.ActionItem>},
                    {group: '$$primary', component: <Table.ActionItem key="eat">Eat</Table.ActionItem>},
                    {
                        group: '$$waste',
                        component: (
                            <Table.ActionItem key="trash" color="red">
                                Throw away
                            </Table.ActionItem>
                        ),
                    },
                    {group: 'Prepare', component: <Table.ActionItem key="chop">Chop</Table.ActionItem>},
                ]}
            />,
        );

        await user.click(screen.getByRole('button', {name: 'Actions'}));

        expect(await screen.findByText('Prepare')).toBeVisible();
        expect(screen.queryByText(/\$\$/)).not.toBeInTheDocument();
        expect(screen.getAllByRole('menuitem').map(({textContent}) => textContent)).toEqual([
            'Eat',
            'Peel',
            'Chop',
            'Throw away',
        ]);
    });

    it('puts the destructive actions last, without a label', async () => {
        const user = userEvent.setup();
        render(
            <Fixture
                data={[{name: 'fruit'}]}
                getRowActions={() => [
                    {group: '$$destructive', component: <Table.ActionItem key="trash">Throw away</Table.ActionItem>},
                    {group: 'Prepare', component: <Table.ActionItem key="peel">Peel</Table.ActionItem>},
                    {group: '$$primary', component: <Table.ActionItem key="eat">Eat</Table.ActionItem>},
                ]}
            />,
        );

        await user.click(screen.getByRole('button', {name: 'Actions'}));

        expect(await screen.findByText('Prepare')).toBeVisible();
        expect(screen.queryByText(/\$\$/)).not.toBeInTheDocument();
        expect(screen.getAllByRole('menuitem').map(({textContent}) => textContent)).toEqual([
            'Eat',
            'Peel',
            'Throw away',
        ]);
    });

    it('supports sub menus', async () => {
        const user = userEvent.setup();
        const onOpen = vi.fn();
        render(
            <Fixture
                data={[{name: 'fruit'}]}
                getRowActions={() => [
                    {
                        group: '$$openIn',
                        component: (
                            <Menu.Sub key="open" floatingStrategy="fixed">
                                <Menu.Sub.Target>
                                    <Menu.Sub.Item>Open in</Menu.Sub.Item>
                                </Menu.Sub.Target>
                                <Menu.Sub.Dropdown>
                                    <Table.ActionItem onClick={onOpen}>Fridge</Table.ActionItem>
                                </Menu.Sub.Dropdown>
                            </Menu.Sub>
                        ),
                    },
                ]}
            />,
        );

        await user.click(screen.getByRole('button', {name: 'Actions'}));
        const menu = await screen.findByRole('menu');
        await waitFor(() => expect(menu).toContainElement(document.activeElement as HTMLElement));
        await user.keyboard('{ArrowDown}{ArrowRight}');
        await waitFor(() => expect(screen.getByRole('menuitem', {name: 'Fridge'})).toHaveFocus());
        await user.keyboard('{Enter}');

        expect(onOpen).toHaveBeenCalledTimes(1);
        await waitFor(() => expect(screen.queryByRole('menuitem')).not.toBeInTheDocument());
        expect(screen.getByTestId('fruit')).toHaveAttribute('aria-selected', 'false');
    });

    it('is usable with the keyboard and keeps the selection when closing the menu with Escape', async () => {
        const user = userEvent.setup();
        const onEat = vi.fn();
        render(
            <Fixture
                data={[{name: 'fruit'}]}
                storeOptions={{enableMultiRowSelection: true}}
                getRowActions={() => [
                    {
                        group: '$$primary',
                        component: (
                            <Table.ActionItem key="eat" onClick={onEat}>
                                Eat
                            </Table.ActionItem>
                        ),
                    },
                ]}
            />,
        );
        await user.click(screen.getByRole('cell', {name: 'fruit'}));

        const button = screen.getByRole('button', {name: 'Actions'});
        button.focus();
        await user.keyboard('{Enter}');
        const menu = await screen.findByRole('menu');
        await waitFor(() => expect(menu).toContainElement(document.activeElement as HTMLElement));

        await user.keyboard('{Escape}');
        await waitFor(() => expect(button).toHaveFocus());
        expect(screen.queryByRole('menuitem')).not.toBeInTheDocument();
        expect(screen.getByTestId('fruit')).toHaveAttribute('aria-selected', 'true');

        await user.keyboard('{Enter}');
        await waitFor(() => expect(menu).toContainElement(document.activeElement as HTMLElement));
        await user.keyboard('{ArrowDown}{Enter}');
        expect(onEat).toHaveBeenCalledTimes(1);
    });

    it('leaves the arrow keys to a dialog opened by an action', async () => {
        const user = userEvent.setup();
        const onKeyDown = vi.fn();
        document.addEventListener('keydown', onKeyDown, {once: true, capture: true});
        render(
            <Fixture
                data={[{name: 'fruit'}]}
                getRowActions={() => [
                    {
                        group: 'Food',
                        component: (
                            <div key="rename">
                                <Table.ActionItem>Rename</Table.ActionItem>
                                <Portal>
                                    <input aria-label="New name" />
                                </Portal>
                            </div>
                        ),
                    },
                ]}
            />,
            {env: 'default'},
        );

        await user.click(screen.getByRole('textbox', {name: 'New name'}));
        await user.keyboard('{ArrowDown}');

        expect(onKeyDown.mock.calls[0][0].defaultPrevented).toBe(false);
        expect(screen.getByRole('textbox', {name: 'New name'})).toHaveFocus();
    });

    it('keeps the column selector available in the cards layout', () => {
        render(
            <Fixture
                layouts={[Table.Layouts.Cards]}
                getRowActions={eatAction}
                options={{meta: {rowConfigurable: true}}}
            />,
        );

        expect(screen.getAllByRole('button', {name: 'settings'})).toHaveLength(1);
    });

    it('updates the actions when the data changes', async () => {
        const user = userEvent.setup();
        type Food = {name: string; status: 'fresh' | 'eaten'};
        const foodColumnHelper = createColumnHelper<Food>();
        const foodColumns: Array<ColumnDef<Food>> = [foodColumnHelper.accessor('name', {enableSorting: false})];
        const FoodFixture = () => {
            const [data, setData] = useState<Food[]>([{name: 'fruit', status: 'fresh'}]);
            const store = useTable<Food>();
            return (
                <Table<Food>
                    store={store}
                    data={data}
                    columns={foodColumns}
                    getRowActions={([{status}]) => [
                        {
                            group: '$$primary',
                            component:
                                status === 'fresh' ? (
                                    <Table.ActionItem
                                        key="eat"
                                        onClick={() => setData([{name: 'fruit', status: 'eaten'}])}
                                    >
                                        Eat
                                    </Table.ActionItem>
                                ) : (
                                    <Table.ActionItem key="trash">Throw away</Table.ActionItem>
                                ),
                        },
                    ]}
                />
            );
        };
        render(<FoodFixture />);

        await user.click(screen.getByRole('button', {name: 'Actions'}));
        await user.click(await screen.findByRole('menuitem', {name: 'Eat'}));
        await user.click(screen.getByRole('button', {name: 'Actions'}));

        expect(await screen.findByRole('menuitem', {name: 'Throw away'})).toBeVisible();
        expect(screen.queryByRole('menuitem', {name: 'Eat'})).not.toBeInTheDocument();
    });
});
