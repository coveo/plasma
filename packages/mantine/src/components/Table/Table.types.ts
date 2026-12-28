import {TablerIcon} from '@coveord/plasma-react-icons';
import {BoxProps, StylesApiProps} from '@mantine/core';
import {ColumnDef, CoreOptions, Row, TableOptions} from '@tanstack/table-core';
import {ReactElement, ReactNode} from 'react';

import {type PlasmaTableFactory} from './Table.js';
import {TableStore} from './use-table.js';

export type TableLayoutProps<TData = unknown> = Pick<
    TableProps<TData>,
    'getRowExpandedContent' | 'getRowAttributes' | 'getRowActions' | 'loading'
> &
    TableProps<TData>['layoutProps'];

export interface TableLayout {
    (props: {children: ReactNode}): ReactElement;
    /**
     * Name of the layout.
     * Will be displayed in the layout control
     */
    displayName: string;
    /**
     * Icon illustrating the layout.
     * Will be displayed in the layout control
     */
    Icon?: TablerIcon;
    /**
     * Header portion of the table.
     * In the standard row layout that is where column headers would be displayed.
     */
    Header: <TData>(props: TableLayoutProps<TData>) => ReactElement;
    /**
     * Body portion of the table.
     * In the standard row layout that is where the rows would be displayed.
     */
    Body: <TData>(props: TableLayoutProps<TData>) => ReactElement;
}
/**
 * Row density of the table.
 *
 * @default 'normal'
 */
export type TableDensity = 'compact' | 'normal' | 'large';

export interface TableProps<TData> extends BoxProps, StylesApiProps<PlasmaTableFactory> {
    /**
     * Row density of the table
     *
     * @default 'normal'
     */
    density?: TableDensity;
    store: TableStore<TData>;
    /**
     * Data to display in the table. Use `null` when the table is initially loading.
     */
    data: TData[] | null;
    /**
     * Defines how each row is uniquely identified. It is highly recommended that you specify this prop to an ID that makes sense.
     */
    getRowId?: CoreOptions<TData>['getRowId'];
    /**
     * Allows to define html attributes that will be passed down to each row.
     */
    getRowAttributes?: (datum: TData, index: number, row: Row<TData>) => Record<string, unknown>;
    /**
     * Function that generates the expandable content of a row
     * Return null for rows that don't need to be expandable
     *
     * @param datum the row for which the children should be generated.
     */
    getRowExpandedContent?: (datum: TData, index: number, row: Row<TData>) => ReactNode;
    /**
     * Function that generates the actions of a row, displayed in a menu at the end of the row (or in the corner of the card).
     * When rows can be multi selected, it also generates the actions of the bar shown while rows are selected.
     * It is called with an array containing only the row for its menu, and with every selected row for the bar.
     * Return an empty array when there are no actions.
     *
     * @param data the rows for which the actions should be generated, never empty.
     */
    getRowActions?: (data: TData[]) => TableAction[];
    /**
     * Columns to display in the table.
     *
     * @see https://tanstack.com/table/v8/docs/guide/column-defs
     */
    columns: Array<ColumnDef<TData, any>>;
    /**
     * Available layouts
     *
     * @default [Table.Layouts.Rows]
     */
    layouts?: TableLayout[];
    /**
     * Props passed down to the active layout Header and Body components
     */
    layoutProps?: {
        /**
         * Called by the table layout when a row is double clicked.
         * Rows rejected by the `enableRowSelection` predicate do not trigger this callback.
         * @param selectedRow The data of the row that was double clicked
         * @param index The index of the row that was double clicked
         * @param row The row object that was double clicked
         * @returns
         */
        onRowDoubleClick?: (selectedRow: TData, index: number, row: Row<TData>) => void;
    } & Record<string, unknown>;
    /**
     * Whether the table is loading or not
     *
     * @default false
     */
    loading?: boolean;
    /**
     * Children to display in the table. They need to be wrap in either `Table.Toolbar` or `Table.Footer`
     *
     * @example
     * <Table ...>
     *     <Table.Toolbar>
     *         <div>Hello</div>
     *     </Table.Toolbar>
     * </Table>
     */
    children?: ReactNode;
    /**
     * Nodes that are considered inside the table.
     *
     * Rows normally get unselected when clicking outside the table, but sometimes it has difficulties guessing what is inside or outside, for example when using modals.
     * You can use this prop to force the table to consider some nodes to be inside the table.
     * Nodes that are `null` or `undefined` (for example the ref of a modal that is not mounted) are ignored.
     *
     * @see https://mantine.dev/hooks/use-click-outside/#multiple-nodes
     */
    additionalRootNodes?: Array<HTMLElement | null | undefined>;
    /**
     * Additional options that can be passed to the table
     */
    options?: Omit<
        Partial<TableOptions<TData>>,
        | 'initialState'
        | 'data'
        | 'columns'
        | 'manualPagination'
        | 'enableMultiRowSelection'
        | 'getRowId'
        | 'getRowCanExpand'
        | 'enableRowSelection'
        | 'onRowSelectionChange'
    >;
}

export interface TableAction {
    /**
     * Group to which the action belongs
     * `$$primary` is reserved for primary actions, displayed first in the menu of a row and as buttons in the bulk actions bar.
     * `$$destructive` is reserved for destructive actions, displayed in red: last in the menu of a row, and as buttons after the primary ones in the bulk actions bar.
     * Any other string creates a group labelled with that string.
     * Start the string with `$$` (for example `$$openIn`) to create a group without a label.
     */
    group: '$$primary' | '$$destructive' | (string & {});
    /**
     * Component to render, either a `Table.ActionItem` or a `Menu.Sub` containing them
     */
    component: ReactNode;
}
