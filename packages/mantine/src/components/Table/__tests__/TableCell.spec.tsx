import {act, render, screen, userEvent} from '@test-utils';

import {TableCell} from '../table-cell/TableCell.js';
import {TableLayouts} from '../layouts/TableLayouts.js';
import {type TableDensity} from '../Table.types.js';
import {type TableContextValue, TableProvider} from '../TableContext.js';

// Table.Cell only reads the density, the selected layout and the available layouts from the table context
const tableContext = (density: TableDensity, layout: string | null = null) =>
    ({
        density,
        store: {state: {layout}},
        layouts: [TableLayouts.Rows, TableLayouts.Cards],
    }) as unknown as TableContextValue;

describe('Table.Cell', () => {
    it('renders children', () => {
        render(<TableCell>Hello world</TableCell>);

        expect(screen.getByText('Hello world')).toBeVisible();
    });

    describe('line clamp', () => {
        it('shows a single line outside of a table', () => {
            render(<TableCell>Long text</TableCell>);

            expect(screen.getByText('Long text')).not.toHaveStyle({'--text-line-clamp': '2'});
        });

        it.each(['normal', 'large'] as const)('shows up to 2 lines in a %s density table', (density) => {
            render(
                <TableProvider value={tableContext(density)}>
                    <TableCell>Long text</TableCell>
                </TableProvider>,
            );

            expect(screen.getByText('Long text')).toHaveStyle({'--text-line-clamp': '2'});
        });

        it('ignores the density in the card layout', () => {
            render(
                <TableProvider value={tableContext('normal', TableLayouts.Cards.displayName)}>
                    <TableCell>Long text</TableCell>
                </TableProvider>,
            );

            expect(screen.getByText('Long text')).not.toHaveStyle({'--text-line-clamp': '2'});
        });

        it('shows a single line in a compact density table', () => {
            render(
                <TableProvider value={tableContext('compact')}>
                    <TableCell>Long text</TableCell>
                </TableProvider>,
            );

            expect(screen.getByText('Long text')).not.toHaveStyle({'--text-line-clamp': '2'});
        });
    });

    describe('expandable mode', () => {
        let resizeObserverCallback: ResizeObserverCallback;
        let observedElements: Set<Element>;

        beforeEach(() => {
            observedElements = new Set();

            vi.stubGlobal(
                'ResizeObserver',
                class ResizeObserverMock {
                    constructor(callback: ResizeObserverCallback) {
                        resizeObserverCallback = callback;
                    }
                    observe(el: Element) {
                        observedElements.add(el);
                    }
                    unobserve(el: Element) {
                        observedElements.delete(el);
                    }
                    disconnect() {
                        observedElements.clear();
                    }
                },
            );

            const originalGetComputedStyle = window.getComputedStyle;
            vi.spyOn(window, 'getComputedStyle').mockImplementation((el) => {
                const style = originalGetComputedStyle(el);
                return new Proxy(style, {
                    get(target, prop) {
                        if (prop === 'lineHeight') return '20px';
                        const value = Reflect.get(target, prop);
                        return typeof value === 'function' ? value.bind(target) : value;
                    },
                });
            });
            vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
                cb(0);
                return 0;
            });
        });

        afterEach(() => {
            vi.restoreAllMocks();
        });

        function triggerResize(height: number) {
            act(() => {
                for (const el of observedElements) {
                    resizeObserverCallback(
                        [
                            {
                                target: el,
                                contentRect: {
                                    x: 0,
                                    y: 0,
                                    width: 200,
                                    height,
                                    top: 0,
                                    left: 0,
                                    bottom: height,
                                    right: 200,
                                },
                                borderBoxSize: [{inlineSize: 200, blockSize: height}],
                                contentBoxSize: [{inlineSize: 200, blockSize: height}],
                                devicePixelContentBoxSize: [{inlineSize: 200, blockSize: height}],
                            } as unknown as ResizeObserverEntry,
                        ],
                        {} as ResizeObserver,
                    );
                }
            });
        }

        it('does not show toggle when content does not overflow', () => {
            render(<TableCell expandable>Short text</TableCell>);

            // Content height (30px) is less than maxHeight (2 lines × 20px = 40px)
            triggerResize(30);

            expect(screen.getByText('Short text')).toBeVisible();
            expect(screen.queryByRole('button', {name: /show more/i})).not.toBeInTheDocument();
        });

        it('shows "Show more" button when content overflows', () => {
            render(<TableCell expandable>Long text that overflows</TableCell>);

            // Content height (200px) exceeds maxHeight (2 lines × 20px = 40px)
            triggerResize(200);

            expect(screen.getByRole('button', {name: 'Show more'})).toBeVisible();
        });

        it('expands content when "Show more" is clicked', async () => {
            const user = userEvent.setup();
            render(<TableCell expandable>Expandable content</TableCell>);

            triggerResize(200);

            await user.click(screen.getByRole('button', {name: 'Show more'}));

            expect(screen.getByRole('button', {name: 'Show less'})).toBeVisible();
        });

        it('collapses content when "Show less" is clicked', async () => {
            const user = userEvent.setup();
            render(<TableCell expandable>Expandable content</TableCell>);

            triggerResize(200);

            await user.click(screen.getByRole('button', {name: 'Show more'}));
            await user.click(screen.getByRole('button', {name: 'Show less'}));

            expect(screen.getByRole('button', {name: 'Show more'})).toBeVisible();
        });

        it.each(['normal', 'large'] as const)(
            'keeps the collapsed text and its toggle within 2 lines in a %s density table',
            (density) => {
                render(
                    <TableProvider value={tableContext(density)}>
                        <TableCell expandable>Content that overflows</TableCell>
                    </TableProvider>,
                );

                // The toggle takes the second line, so the text shows 1 line × 20px lineHeight = 20px maxHeight
                triggerResize(30);

                expect(screen.getByRole('button', {name: 'Show more'})).toBeVisible();
            },
        );

        it('stays on a single line without a toggle in a compact density table', () => {
            render(
                <TableProvider value={tableContext('compact')}>
                    <TableCell expandable>Long text that overflows</TableCell>
                </TableProvider>,
            );

            triggerResize(200);

            expect(screen.getByText('Long text that overflows')).toBeVisible();
            expect(screen.queryByRole('button', {name: /show more/i})).not.toBeInTheDocument();
        });

        it('keeps the toggle in the card layout of a compact density table', () => {
            render(
                <TableProvider value={tableContext('compact', TableLayouts.Cards.displayName)}>
                    <TableCell expandable>Long text that overflows</TableCell>
                </TableProvider>,
            );

            // Collapses to 2 lines × 20px = 40px, like outside of a table
            triggerResize(200);

            expect(screen.getByRole('button', {name: 'Show more'})).toBeVisible();
        });

        it('stops event propagation on toggle click', async () => {
            const user = userEvent.setup();
            const onClick = vi.fn();

            render(
                <div onClick={onClick}>
                    <TableCell expandable>Content</TableCell>
                </div>,
            );

            triggerResize(200);

            await user.click(screen.getByRole('button', {name: 'Show more'}));

            expect(onClick).not.toHaveBeenCalled();
        });
    });
});
