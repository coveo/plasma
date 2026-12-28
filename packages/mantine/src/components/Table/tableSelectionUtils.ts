import {createRow, type Row, type Table} from '@tanstack/table-core';
import type {TableState, TableStore} from './use-table.js';

interface SelectableRow {
    id: string;
    getCanSelect: () => boolean;
    getCanMultiSelect: () => boolean;
}

interface SelectionRow<T> extends SelectableRow {
    original: T;
}

type SelectionVisibilityStore<T> = Pick<
    TableStore<T>,
    'multiRowSelectionEnabled' | 'rowSelectionEnabled' | 'getSelectedRows'
>;

type RowSelectionStore<T> = Pick<TableStore<T>, 'multiRowSelectionEnabled' | 'rowSelectionEnabled'>;

type SelectionStore<T> = RowSelectionStore<T> & {state: Pick<TableState<T>, 'rowSelection'>};

interface RangeSelectionOptions<T, TRow extends SelectionRow<T>> {
    row: TRow;
    rows: TRow[];
    anchorId: string | null;
}

export interface RangeSelection<TRow> {
    rows: TRow[];
    nextAnchorId: string;
}

interface RangeSelectionMouseEvent {
    shiftKey: boolean;
    currentTarget: HTMLElement;
    preventDefault: () => void;
}

export const areSelectionCheckboxesVisible = <T>(store: SelectionVisibilityStore<T>): boolean =>
    !!store.multiRowSelectionEnabled && (!!store.rowSelectionEnabled || store.getSelectedRows().length > 0);

export const isRowSelectionPredicateRejected = <T>(row: Row<T>, store: TableStore<T>): boolean =>
    typeof store.rowSelectionEnabled === 'function' && !store.rowSelectionEnabled(row);

export const isRowMultiSelectionPredicateRejected = <T>(row: Row<T>, store: TableStore<T>): boolean =>
    typeof store.multiRowSelectionEnabled === 'function' && !row.getCanMultiSelect();

export const isRowBulkSelectable = (row: SelectableRow): boolean => row.getCanSelect() && row.getCanMultiSelect();

/**
 * Whether a selected row matches the predicate, on any page.
 * The table has no row for a selection that left the data, so that row is rebuilt from the selection.
 */
const someSelectedRow = <T>(
    store: SelectionStore<T>,
    table: Table<T>,
    predicate: (row: Row<T>) => boolean,
): boolean => {
    const {rowsById} = table.getCoreRowModel();
    return Object.entries(store.state.rowSelection).some(([id, original]) =>
        predicate(rowsById[id] ?? createRow(table, id, original, 0, 0)),
    );
};

/**
 * Whether a bulk-eligible row is currently selected, on any page.
 *
 * Used to reveal the selection checkboxes and the bulk actions only once a row that participates in bulk selection has
 * been selected. Rows rejected by the multi-row selection predicate are selected exclusively and therefore do not
 * activate bulk selection.
 */
export const hasActiveBulkSelection = <T>(store: SelectionStore<T>, table: Table<T>): boolean => {
    const {multiRowSelectionEnabled, rowSelectionEnabled} = store;
    if (!multiRowSelectionEnabled || !rowSelectionEnabled) {
        return false;
    }
    return someSelectedRow(
        store,
        table,
        // Not `getCanSelect`, which is false while the table is loading
        (row) => row.getCanMultiSelect() && (typeof rowSelectionEnabled !== 'function' || rowSelectionEnabled(row)),
    );
};

/**
 * Whether a row that rejects multi-row selection is currently selected, on any page.
 */
export const hasSingleSelectOnlySelection = <T>(store: SelectionStore<T>, table: Table<T>): boolean =>
    someSelectedRow(store, table, (row) => !row.getCanMultiSelect());

export const getSelectableRowsInRange = <TRow extends SelectableRow>(
    rows: TRow[],
    anchorId: string,
    targetId: string,
): TRow[] | null => {
    const anchorIndex = rows.findIndex(({id}) => id === anchorId);
    const targetIndex = rows.findIndex(({id}) => id === targetId);

    if (anchorIndex === -1 || targetIndex === -1) {
        return null;
    }

    const startIndex = Math.min(anchorIndex, targetIndex);
    const endIndex = Math.max(anchorIndex, targetIndex);
    return rows.slice(startIndex, endIndex + 1).filter(isRowBulkSelectable);
};

export const getRangeSelection = <T, TRow extends SelectionRow<T>>({
    row,
    rows,
    anchorId,
}: RangeSelectionOptions<T, TRow>): RangeSelection<TRow> => {
    const selectableRows = anchorId ? getSelectableRowsInRange(rows, anchorId, row.id) : null;

    return {
        rows: selectableRows ?? [row],
        nextAnchorId: selectableRows ? (anchorId ?? row.id) : row.id,
    };
};

export const selectRange = <T, TRow extends SelectionRow<T>>(
    currentSelection: TableState<T>['rowSelection'],
    rows: TRow[],
): TableState<T>['rowSelection'] => {
    const nextSelection = {...currentSelection};

    rows.forEach(({id, original}) => {
        nextSelection[id] = original;
    });

    return nextSelection;
};

export const preventRangeSelectionTextSelection = <T>(
    event: RangeSelectionMouseEvent,
    row: SelectableRow,
    store: RowSelectionStore<T>,
) => {
    if (event.shiftKey && store.multiRowSelectionEnabled && store.rowSelectionEnabled && isRowBulkSelectable(row)) {
        event.preventDefault();
        const {ownerDocument} = event.currentTarget;
        const clearTextSelection = () => ownerDocument.getSelection()?.removeAllRanges();
        clearTextSelection();
        ownerDocument.defaultView?.requestAnimationFrame(clearTextSelection);
    }
};
