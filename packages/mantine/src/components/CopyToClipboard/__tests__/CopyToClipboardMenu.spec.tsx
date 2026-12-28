import {ColumnDef, createColumnHelper} from '@tanstack/table-core';
import {act, render, screen, userEvent, waitFor} from '@test-utils';

import {Table} from '../../Table/Table.js';
import {useTable} from '../../Table/use-table.js';
import {CopyToClipboard} from '../CopyToClipboard.js';

const SourceMenu = ({onCopy, disabled}: {onCopy?: () => void; disabled?: boolean}) => (
    <CopyToClipboard.Menu disabled={disabled}>
        <CopyToClipboard.MenuItem value="My source" tooltipLabelCopied="Source name copied">
            Copy source name to clipboard
        </CopyToClipboard.MenuItem>
        <CopyToClipboard.MenuItem value="source-id-123" tooltipLabelCopied="Source ID copied" onCopy={onCopy}>
            Copy source ID to clipboard
        </CopyToClipboard.MenuItem>
    </CopyToClipboard.Menu>
);

describe('CopyToClipboard.Menu', () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it('renders a trigger that opens a menu with one item per value', async () => {
        const user = userEvent.setup();
        render(<SourceMenu />);

        const trigger = screen.getByRole('button', {name: 'Copy to clipboard'});
        expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
        expect(trigger).toHaveAttribute('aria-expanded', 'false');
        expect(screen.queryByRole('menu')).not.toBeInTheDocument();

        await user.click(trigger);

        expect(await screen.findByRole('menu')).toBeVisible();
        expect(trigger).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getAllByRole('menuitem').map((item) => item.textContent)).toEqual([
            'Copy source name to clipboard',
            'Copy source ID to clipboard',
        ]);
    });

    it("copies the clicked item's value, closes the menu and confirms with the item tooltip", async () => {
        const onCopy = vi.fn();
        const user = userEvent.setup();
        render(<SourceMenu onCopy={onCopy} />);

        await user.click(screen.getByRole('button', {name: 'Copy to clipboard'}));
        await user.click(await screen.findByRole('menuitem', {name: 'Copy source ID to clipboard'}));

        await expect(navigator.clipboard.readText()).resolves.toBe('source-id-123');
        expect(onCopy).toHaveBeenCalledTimes(1);
        await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
        expect(await screen.findByText('Source ID copied')).toBeInTheDocument();
    });

    it('copies the value of the item selected with the keyboard', async () => {
        const user = userEvent.setup();
        render(<SourceMenu />);

        screen.getByRole('button', {name: 'Copy to clipboard'}).focus();
        await user.keyboard('{Enter}');
        await screen.findByRole('menu');
        await user.keyboard('{ArrowDown}{Enter}');

        await expect(navigator.clipboard.readText()).resolves.toBe('My source');
        expect(await screen.findByText('Source name copied')).toBeInTheDocument();
    });

    it('goes back to its idle state 2 seconds after a copy', async () => {
        vi.useFakeTimers({shouldAdvanceTime: true});
        const user = userEvent.setup({advanceTimers: vi.advanceTimersByTime});
        render(<SourceMenu />);

        await user.click(screen.getByRole('button', {name: 'Copy to clipboard'}));
        await user.click(await screen.findByRole('menuitem', {name: 'Copy source ID to clipboard'}));
        expect(await screen.findByText('Source ID copied')).toBeInTheDocument();

        act(() => {
            vi.advanceTimersByTime(2000);
        });

        await waitFor(() => expect(screen.queryByText('Source ID copied')).not.toBeInTheDocument());
    });

    it('does not open the menu when disabled', async () => {
        const user = userEvent.setup();
        render(<SourceMenu disabled />);

        const trigger = screen.getByRole('button', {name: 'Copy to clipboard'});
        expect(trigger).toBeDisabled();

        await user.click(trigger);

        expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    });

    it('opens on hover when the menu trigger is hover', async () => {
        const user = userEvent.setup();
        render(
            <CopyToClipboard.Menu trigger="hover">
                <CopyToClipboard.MenuItem value="source-id-123">Copy source ID to clipboard</CopyToClipboard.MenuItem>
            </CopyToClipboard.Menu>,
        );

        await user.hover(screen.getByRole('button', {name: 'Copy to clipboard'}));

        expect(await screen.findByRole('menu')).toBeVisible();
    });

    it('keeps its clicks from reaching a clickable parent, such as a selectable table row', async () => {
        const onParentClick = vi.fn();
        const onTargetClick = vi.fn();
        const user = userEvent.setup();
        render(
            <div onClick={onParentClick}>
                <CopyToClipboard.Menu targetProps={{onClick: onTargetClick}}>
                    <CopyToClipboard.MenuItem value="source-id-123">
                        Copy source ID to clipboard
                    </CopyToClipboard.MenuItem>
                </CopyToClipboard.Menu>
            </div>,
        );

        await user.click(screen.getByRole('button', {name: 'Copy to clipboard'}));
        await user.click(await screen.findByRole('menuitem', {name: 'Copy source ID to clipboard'}));

        await expect(navigator.clipboard.readText()).resolves.toBe('source-id-123');
        expect(onTargetClick).toHaveBeenCalledTimes(1);
        expect(onParentClick).not.toHaveBeenCalled();
    });

    it('keeps a double click on the trigger from reaching a parent and still calls its own handler', async () => {
        const onParentDoubleClick = vi.fn();
        const onTargetDoubleClick = vi.fn();
        const user = userEvent.setup();
        render(
            <div onDoubleClick={onParentDoubleClick}>
                <CopyToClipboard.Menu targetProps={{color: 'gray', onDoubleClick: onTargetDoubleClick}}>
                    <CopyToClipboard.MenuItem value="source-id-123">
                        Copy source ID to clipboard
                    </CopyToClipboard.MenuItem>
                </CopyToClipboard.Menu>
            </div>,
        );

        await user.dblClick(screen.getByRole('button', {name: 'Copy to clipboard'}));

        expect(onTargetDoubleClick).toHaveBeenCalledTimes(1);
        expect(onParentDoubleClick).not.toHaveBeenCalled();
    });

    it('keeps the selected row of a single-selection table selected while copying', async () => {
        type Source = {id: string; name: string};
        const columnHelper = createColumnHelper<Source>();
        const columns: Array<ColumnDef<Source, unknown>> = [
            columnHelper.accessor('name', {enableSorting: false}),
            columnHelper.display({
                id: 'copy',
                cell: ({row}) => (
                    // jsdom has no layout, so the trigger looks detached and Mantine would hide the dropdown right
                    // after it opens
                    <CopyToClipboard.Menu tooltipLabelCopy={`Copy ${row.original.name} details`} hideDetached={false}>
                        <CopyToClipboard.MenuItem value={row.original.id}>
                            Copy source ID to clipboard
                        </CopyToClipboard.MenuItem>
                    </CopyToClipboard.Menu>
                ),
            }),
        ];
        const Fixture = () => {
            const store = useTable<Source>();
            return (
                <Table
                    store={store}
                    getRowId={({id}) => id}
                    data={[
                        {id: 'catalog-id', name: 'Catalog'},
                        {id: 'docs-id', name: 'Docs'},
                    ]}
                    columns={columns}
                />
            );
        };
        const user = userEvent.setup();
        // The default env renders the dropdown in a portal, outside the table, as in the browser
        render(<Fixture />, {env: 'default'});

        await user.click(screen.getByRole('cell', {name: 'Docs'}));
        expect(screen.getByRole('row', {name: /Docs/, selected: true})).toBeInTheDocument();

        await user.click(screen.getByRole('button', {name: 'Copy Docs details'}));
        await user.click(await screen.findByRole('menuitem', {name: 'Copy source ID to clipboard'}));

        await expect(navigator.clipboard.readText()).resolves.toBe('docs-id');
        expect(screen.getByRole('row', {name: /Docs/, selected: true})).toBeInTheDocument();
    });

    it('uses tooltipLabelCopy as the accessible name of the trigger', () => {
        render(
            <CopyToClipboard.Menu tooltipLabelCopy="Copy source details">
                <CopyToClipboard.MenuItem value="source-id-123">Copy source ID to clipboard</CopyToClipboard.MenuItem>
            </CopyToClipboard.Menu>,
        );

        expect(screen.getByRole('button', {name: 'Copy source details'})).toBeVisible();
    });
});
