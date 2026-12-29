import {BoxProps, CompoundStylesApiProps, factory, Factory, Text, useProps} from '@mantine/core';
import {ReactNode} from 'react';

import {useTableContext} from '../TableContext.js';

export type TableResultsRangeStylesNames = 'resultsRange';

export interface TableResultsRange {
    /**
     * One-based index of the first displayed item.
     */
    start: number;
    /**
     * One-based index of the last displayed item.
     */
    end: number;
    /**
     * Total number of items.
     */
    total: number;
}

export interface TableResultsRangeProps extends BoxProps, CompoundStylesApiProps<TableResultsRangeFactory> {
    /**
     * Formats the range of displayed items.
     *
     * @default ({start, end, total}) => `Showing ${start}-${end} of ${total}`, with localized numbers
     */
    formatter?: (range: TableResultsRange) => ReactNode;
}

export type TableResultsRangeFactory = Factory<{
    props: TableResultsRangeProps;
    ref: HTMLParagraphElement;
    stylesNames: TableResultsRangeStylesNames;
    compound: true;
}>;

const defaultProps = {
    formatter: ({start, end, total}) =>
        `Showing ${start.toLocaleString()}-${end.toLocaleString()} of ${total.toLocaleString()}`,
} satisfies Partial<TableResultsRangeProps>;

export const TableResultsRange = factory<TableResultsRangeFactory>((_props) => {
    const {store, table, getStyles} = useTableContext();
    const {
        formatter,
        classNames,
        className,
        styles,
        style,
        vars: _vars,
        ref,
        ...others
    } = useProps('PlasmaTableResultsRange', defaultProps, _props);

    const total = table.getRowCount();
    const displayedCount = table.getRowModel().rows.length;

    if (total === 0 || displayedCount === 0) {
        return null;
    }

    const start = store.state.pagination.page * store.state.pagination.perPage + 1;
    const end = Math.min(start + displayedCount - 1, total);

    return (
        <Text
            ref={ref}
            role="status"
            size="xs"
            {...getStyles('resultsRange', {classNames, className, styles, style})}
            {...others}
        >
            {formatter({start, end, total})}
        </Text>
    );
});

TableResultsRange.displayName = 'Table.ResultsRange';
