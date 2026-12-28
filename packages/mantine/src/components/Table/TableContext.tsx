import {GetStylesApi} from '@mantine/core';
import {Row, Table} from '@tanstack/table-core';
import {createContext, ReactNode, RefObject, SyntheticEvent, useContext} from 'react';
import {type PlasmaTableFactory} from './Table.js';
import {TableAction, TableDensity, TableLayout} from './Table.types.js';
import {TableStore} from './use-table.js';

export interface TableContextValue<TData = unknown> {
    getStyles: GetStylesApi<PlasmaTableFactory>;
    store: TableStore<TData>;
    layouts: TableLayout[];
    getRowActions: (datum: TData[]) => TableAction[];
    table: Table<TData>;
    containerRef: RefObject<HTMLDivElement | null>;
    selectionCheckboxesVisible: boolean;
    /**
     * Whether rows that support multi selection are selected
     */
    bulkSelectionActive: boolean;
    footerRef: RefObject<HTMLDivElement | null>;
    rangeSelectionAnchorRef: RefObject<string | null>;
    handleRowSelection: (row: Row<TData>, selectRange: boolean) => void;
    handlePageSelection: (rows: Row<TData>[], selected: boolean) => void;
    /**
     * Marks a press as happening inside the table, so it does not clear the selection.
     * For content the table renders in a portal, such as the row actions menu.
     */
    markPressAsInside: (event: SyntheticEvent) => void;
    /**
     * Lets Table.Toolbar report its height so the column headers stick right below it
     */
    setToolbarHeight: (height: number) => void;
    /**
     * Row density of the table, set by its `density` prop
     */
    density: TableDensity;
}

export interface TableProviderProps<T> {
    value: TableContextValue<T>;
    children: ReactNode;
}

const TableContext = createContext<TableContextValue | null>(null);

export const TableProvider = TableContext.Provider as unknown as <TData>(props: TableProviderProps<TData>) => ReactNode;

export const useTableContext = <TData,>(): TableContextValue<TData> => {
    const context = useContext(TableContext);
    if (!context) {
        throw new Error('Table component was not found in the tree');
    }
    return context as unknown as TableContextValue<TData>;
};

/**
 * Same as `useTableContext`, but returns `undefined` outside of a Table instead of throwing.
 * For components that also render on their own, like Table.Cell.
 */
export const useOptionalTableContext = <TData,>(): TableContextValue<TData> | undefined =>
    (useContext(TableContext) ?? undefined) as TableContextValue<TData> | undefined;
