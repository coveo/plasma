import {createSafeContext, GetStylesApi} from '@mantine/core';
import {Row, Table} from '@tanstack/table-core';
import {ReactNode, RefObject} from 'react';
import {type PlasmaTableFactory} from './Table.js';
import {TableAction, TableLayout} from './Table.types.js';
import {TableStore} from './use-table.js';

export interface TableContextValue<TData = unknown> {
    getStyles: GetStylesApi<PlasmaTableFactory>;
    store: TableStore<TData>;
    layouts: TableLayout[];
    getRowActions: (datum: TData[]) => TableAction[];
    table: Table<TData>;
    containerRef: RefObject<HTMLDivElement | null>;
    selectionCheckboxesVisible: boolean;
    rangeSelectionAnchorRef: RefObject<string | null>;
    handleRowSelection: (row: Row<TData>, selectRange: boolean) => void;
    handlePageSelection: (rows: Row<TData>[], selected: boolean) => void;
    /**
     * Lets Table.Toolbar report its height so the column headers stick right below it
     */
    setToolbarHeight: (height: number) => void;
}

export interface TableProviderProps<T> {
    value: TableContextValue<T>;
    children: ReactNode;
}

export const [TableProvider, useTableContext] = createSafeContext<TableContextValue>(
    'Table component was not found in the tree',
) as unknown as [<TData>(props: TableProviderProps<TData>) => ReactNode, <TData>() => TableContextValue<TData>];
