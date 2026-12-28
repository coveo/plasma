import {Box, BoxProps, Collapse, CompoundStylesApiProps, Factory, useProps} from '@mantine/core';
import {flexRender} from '@tanstack/react-table';
import {defaultColumnSizing} from '@tanstack/table-core';
import {ForwardedRef, Fragment, type MouseEvent} from 'react';
import {CustomComponentThemeExtend, identity} from '../../../../utils/createFactoryComponent.js';
import {TableLayoutProps} from '../../Table.types.js';
import {useTableContext} from '../../TableContext.js';
import {isRowSelectionPredicateRejected, preventRangeSelectionTextSelection} from '../../tableSelectionUtils.js';
import {TableCollapsibleColumn} from '../../table-column/TableCollapsibleColumn.js';
import {TableSelectableColumn} from '../../table-column/TableSelectableColumn.js';
import {TableLoading} from '../../table-loading/TableLoading.js';
import {isRowDoubleClickIgnored} from '../isRowDoubleClickIgnored.js';
import {useRowLayout} from './RowLayoutContext.js';

export type RowLayoutBodyStylesNames = 'row' | 'cell' | 'collapsibleRow' | 'collapsibleWrapper';

export interface RowLayoutBodyProps<T>
    extends BoxProps, TableLayoutProps<T>, CompoundStylesApiProps<RowLayoutBodyFactory> {}

export type RowLayoutBodyFactory = Factory<{
    props: RowLayoutBodyProps<unknown>;
    ref: HTMLTableRowElement;
    stylesNames: RowLayoutBodyStylesNames;
    compound: true;
}>;

const defaultProps = {} satisfies Partial<RowLayoutBodyProps<unknown>>;

export const RowLayoutBody = <T,>(props: RowLayoutBodyProps<T> & {ref?: ForwardedRef<HTMLTableRowElement>}) => {
    const ctx = useRowLayout();
    const {
        getRowExpandedContent,
        onRowDoubleClick,
        loading,
        classNames,
        className,
        styles,
        style,
        getRowAttributes,
        ...others
    } = useProps('RowLayoutBody', defaultProps, props);
    const {table, store, handleRowSelection} = useTableContext<T>();

    const rows = table.getRowModel()?.rows.map((row) => {
        const rowChildren = getRowExpandedContent?.(row.original, row.index, row) ?? null;
        const isSelected = !!row.getIsSelected();
        const isRowSelectionRejected = isRowSelectionPredicateRejected(row, store);
        const onClick = (event: MouseEvent<HTMLTableRowElement>) => {
            preventRangeSelectionTextSelection(event, row, store);
            handleRowSelection(row, event.shiftKey);
        };
        const onMouseDown = (event: MouseEvent<HTMLTableRowElement>) => {
            preventRangeSelectionTextSelection(event, row, store);
        };

        return (
            <Fragment key={row.id}>
                <tr
                    onClick={onClick}
                    onMouseDown={onMouseDown}
                    onDoubleClick={(event) => {
                        if (!isRowSelectionRejected && !isRowDoubleClickIgnored(event)) {
                            onRowDoubleClick?.(row.original, row.index, row);
                        }
                    }}
                    data-selectable={row.getCanSelect()}
                    data-selection-rejected={isRowSelectionRejected}
                    data-selected={isSelected}
                    data-expanded={!!rowChildren && row.getIsExpanded()}
                    data-multi-selection={!!store.multiRowSelectionEnabled}
                    aria-selected={isSelected}
                    data-testid={row.id}
                    {...ctx.getStyles('row', {classNames, className, styles, style})}
                    {...(getRowAttributes?.(row.original, row.index, row) ?? {})}
                    {...others}
                >
                    {row.getVisibleCells().map((cell) => {
                        const columnSizing = {
                            ...defaultColumnSizing,
                            size: cell.column.columnDef.size,
                            minSize: cell.column.columnDef.minSize,
                            maxSize: cell.column.columnDef.maxSize,
                        };

                        const onCollapsibleCellClick = (event: MouseEvent<HTMLTableCellElement>) => {
                            if (cell.column.id === TableSelectableColumn.id && row.getCanSelect()) {
                                event.stopPropagation();
                            }
                        };

                        return (
                            <td
                                key={cell.id}
                                data-testid={cell.id}
                                className={ctx.getStyles('cell', {classNames, styles}).className}
                                style={{
                                    width: columnSizing.size ? `${columnSizing.size}px` : 'auto',
                                    minWidth: `${columnSizing.minSize}px`,
                                    maxWidth: `${columnSizing.maxSize}px`,
                                    ...ctx.getStyles('cell', {classNames, styles}).style,
                                }}
                                data-collapsible-cell={cell.column.id === TableCollapsibleColumn.id}
                                data-control-column={!!cell.column.columnDef.meta?.controlColumn}
                                onClick={onCollapsibleCellClick}
                            >
                                <TableLoading visible={loading}>
                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                </TableLoading>
                            </td>
                        );
                    })}
                </tr>
                {rowChildren ? (
                    <tr {...ctx.getStyles('collapsibleRow', {classNames, styles})}>
                        <td
                            colSpan={table.getAllColumns().length}
                            style={{
                                padding: 0,
                            }}
                        >
                            <Collapse expanded={row.getIsExpanded()}>
                                <Box {...ctx.getStyles('collapsibleWrapper', {classNames, styles})}>{rowChildren}</Box>
                            </Collapse>
                        </td>
                    </tr>
                ) : null}
            </Fragment>
        );
    });

    return <>{rows}</>;
};

RowLayoutBody.extend = identity as CustomComponentThemeExtend<RowLayoutBodyFactory>;
