import {useClickOutside} from '@mantine/hooks';
import {type Row, type RowSelectionState, type Table} from '@tanstack/table-core';
import isEqual from 'fast-deep-equal';
import {type SyntheticEvent, useCallback, useEffect, useRef} from 'react';
import {getRangeSelection, hasActiveBulkSelection, selectRange} from './tableSelectionUtils.js';
import {type TableState, type TableStore} from './use-table.js';

interface UseTableSelectionOptions<T> {
    additionalRootNodes: Array<HTMLElement | null | undefined>;
    data: T[] | null;
    table: Table<T>;
    store: TableStore<T>;
}

/**
 * Whether an Escape keydown belongs to something other than the table, such as a dialog opened above it
 * or an open dropdown (Mantine marks those targets with `data-mantine-stop-propagation`).
 */
const isEscapeHandledElsewhere = (event: KeyboardEvent, tableContainer: HTMLElement | null): boolean => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) {
        return false;
    }
    if (target.closest('[data-mantine-stop-propagation="true"]')) {
        return true;
    }
    const dialog = target.closest('[role="dialog"], [role="alertdialog"], [aria-modal="true"]');
    return !!dialog && !dialog.contains(tableContainer);
};

type UseControlledTableSelectionOptions<T> = Pick<UseTableSelectionOptions<T>, 'data' | 'table' | 'store'>;

const useControlledTableSelection = <T>({data, table, store}: UseControlledTableSelectionOptions<T>) => {
    table.setOptions((prev) => ({
        ...prev,
        state: {
            ...prev.state,
            rowSelection: store.state.rowSelection as RowSelectionState,
        },
        onRowSelectionChange: (rowSelectionUpdater) => {
            store.setRowSelection((old) => {
                const newRowSelection = (
                    rowSelectionUpdater instanceof Function
                        ? rowSelectionUpdater(old as RowSelectionState)
                        : rowSelectionUpdater
                ) as TableState<T>['rowSelection'];

                if (isEqual(old, newRowSelection)) {
                    return old;
                }

                const rows = table.getRowModel().rowsById;

                Object.keys(newRowSelection).forEach((rowId) => {
                    if (newRowSelection[rowId] === true) {
                        if (!rows[rowId]) {
                            console.error(
                                'The table was not initialized properly, the rowSelection state should contain an object of type Record<string, TData>.',
                            );
                        }
                        newRowSelection[rowId] = rows[rowId]?.original ?? (true as T);
                    }
                });

                return newRowSelection;
            });
        },
    }));

    useEffect(() => {
        // Update the selected rows data when the data prop changes
        if (store.getSelectedRows().length > 0) {
            store.setRowSelection((old) => {
                const rowsById = table.getRowModel().rowsById;
                const newSelection = {...old};
                Object.keys(old).forEach((rowId) => {
                    if (rowsById[rowId]) {
                        newSelection[rowId] = rowsById[rowId].original;
                    }
                });
                return isEqual(newSelection, old) ? old : newSelection;
            });
        }
    }, [data]);
};

export const useTableSelection = <T>({additionalRootNodes, data, table, store}: UseTableSelectionOptions<T>) => {
    useControlledTableSelection({data, table, store});

    const containerRef = useRef<HTMLDivElement>(null);
    const rangeSelectionAnchorRef = useRef<string | null>(null);
    const {singleSelectOnlyRowIdRef} = store;
    const insidePressRef = useRef<Event | null>(null);

    const clearSelection = useCallback(() => {
        rangeSelectionAnchorRef.current = null;
        singleSelectOnlyRowIdRef.current = null;
        store.clearRowSelection();
    }, [store.clearRowSelection]);

    useEffect(() => {
        if (Object.keys(store.state.rowSelection).length === 0) {
            rangeSelectionAnchorRef.current = null;
            singleSelectOnlyRowIdRef.current = null;
        } else if (singleSelectOnlyRowIdRef.current && !store.state.rowSelection[singleSelectOnlyRowIdRef.current]) {
            singleSelectOnlyRowIdRef.current = null;
        }
        // The selection can also come from the initial state or from the store
        const singleSelectOnlyRow = table
            .getCoreRowModel()
            .rows.find((row) => row.getIsSelected() && !row.getCanMultiSelect());
        if (singleSelectOnlyRow) {
            singleSelectOnlyRowIdRef.current = singleSelectOnlyRow.id;
        }
    }, [store.state.rowSelection, data]);

    const markPressAsInside = useCallback((event: SyntheticEvent) => {
        insidePressRef.current = event.nativeEvent;
    }, []);

    useClickOutside(
        (event) => {
            if (
                event !== insidePressRef.current &&
                !store.multiRowSelectionEnabled &&
                store.getSelectedRows().length > 0
            ) {
                clearSelection();
            }
        },
        null,
        // Mantine's useClickOutside never fires if any node is null, so drop the ones that are not mounted
        [containerRef.current, ...additionalRootNodes.filter((node): node is HTMLElement => !!node)],
    );

    useEffect(() => {
        const clearRowSelection = (event: KeyboardEvent) => {
            if (
                event.key === 'Escape' &&
                store.rowSelectionEnabled &&
                !store.rowSelectionForced &&
                !isEscapeHandledElsewhere(event, containerRef.current)
            ) {
                clearSelection();
            }
        };

        document.addEventListener('keydown', clearRowSelection, true);
        return () => document.removeEventListener('keydown', clearRowSelection, true);
    }, [clearSelection, store.rowSelectionEnabled, store.rowSelectionForced]);

    const hasSingleSelectOnlySelection = () =>
        !!singleSelectOnlyRowIdRef.current ||
        table.getCoreRowModel().rows.some((row) => row.getIsSelected() && !row.getCanMultiSelect());

    const selectRowRange = (row: Row<T>) => {
        const clearCurrentSelection = hasSingleSelectOnlySelection();
        const rangeSelection = getRangeSelection<T, Row<T>>({
            row,
            rows: table.getRowModel().rows,
            anchorId: rangeSelectionAnchorRef.current,
        });

        store.setRowSelection((currentSelection) =>
            selectRange<T, Row<T>>(clearCurrentSelection ? {} : currentSelection, rangeSelection.rows),
        );
        singleSelectOnlyRowIdRef.current = null;
        rangeSelectionAnchorRef.current = rangeSelection.nextAnchorId;
    };

    const handleRowSelection = (row: Row<T>, rangeRequested: boolean) => {
        if (store.rowSelectionEnabled && row.getCanSelect()) {
            if (rangeRequested && store.multiRowSelectionEnabled && row.getCanMultiSelect()) {
                selectRowRange(row);
            } else {
                const rowWasSelected = row.getIsSelected();

                if (!store.rowSelectionForced || !rowWasSelected) {
                    const rowCanMultiSelect = row.getCanMultiSelect();
                    const replaceSingleSelectOnlyRow =
                        !rowWasSelected && rowCanMultiSelect && hasSingleSelectOnlySelection();

                    if (replaceSingleSelectOnlyRow) {
                        store.setRowSelection({[row.id]: row.original});
                    } else {
                        row.toggleSelected();
                    }

                    singleSelectOnlyRowIdRef.current = !rowWasSelected && !rowCanMultiSelect ? row.id : null;
                }
                rangeSelectionAnchorRef.current = row.id;
            }
        }
    };

    const handlePageSelection = (rows: Row<T>[], selected: boolean) => {
        const clearCurrentSelection = selected && hasSingleSelectOnlySelection();

        store.setRowSelection((currentSelection) => {
            const nextSelection = {...(clearCurrentSelection ? {} : currentSelection)};

            rows.forEach((row) => {
                if (selected) {
                    nextSelection[row.id] = row.original;
                } else {
                    delete nextSelection[row.id];
                }
            });

            return nextSelection;
        });

        if (selected) {
            singleSelectOnlyRowIdRef.current = null;
        }
    };

    const bulkSelectionActive = hasActiveBulkSelection(
        store,
        table.getCoreRowModel().rowsById,
        singleSelectOnlyRowIdRef.current,
    );

    return {
        containerRef,
        bulkSelectionActive,
        rangeSelectionAnchorRef,
        handleRowSelection,
        handlePageSelection,
        markPressAsInside,
    };
};
