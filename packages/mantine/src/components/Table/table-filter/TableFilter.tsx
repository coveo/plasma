import {Box, BoxProps, CompoundStylesApiProps, Factory, factory, useProps} from '@mantine/core';
import {useDidUpdate} from '@mantine/hooks';
import {useEffect, useState} from 'react';

import {SearchInput} from '../../SearchInput/SearchInput.js';
import {useTableContext} from '../TableContext.js';

export type TableFilterStylesNames = 'filterRoot' | 'filterWrapper';

export interface TableFilterProps extends BoxProps, CompoundStylesApiProps<TableFilterFactory> {
    /**
     * The placeholder for the filter input, also used as its accessible name
     *
     * @default "Search by any field"
     */
    placeholder?: string;
    /**
     * Whether to show a loader in the filter input, in place of the clear button.
     * It is independent of the `loading` prop of the `Table`.
     *
     * @default false
     */
    loading?: boolean;
}

export type TableFilterFactory = Factory<{
    props: TableFilterProps;
    ref: HTMLDivElement;
    stylesNames: TableFilterStylesNames;
    compound: true;
}>;

const defaultProps = {
    placeholder: 'Search by any field',
} satisfies Partial<TableFilterProps>;

export const TableFilter = factory<TableFilterFactory>((props) => {
    const {store, getStyles} = useTableContext();
    const {placeholder, loading, classNames, className, styles, style, vars, ref, ...others} = useProps(
        'PlasmaTableFilter',
        defaultProps,
        props,
    );
    const [filter, setFilter] = useState(store.state.globalFilter);

    const goToFirstPage = () =>
        store.setPagination((pagination) => (pagination.page === 0 ? pagination : {...pagination, page: 0}));

    const handleSearch = (value: string) => {
        if (value === store.state.globalFilter) {
            return;
        }
        store.setGlobalFilter(value);
        goToFirstPage();
    };

    useEffect(() => {
        setFilter(store.state.globalFilter);
    }, [store.state.globalFilter]);

    // Covers the changes made outside of this input, such as `store.clearFilters()`.
    useDidUpdate(goToFirstPage, [store.state.globalFilter]);

    const stylesApiProps = {classNames, styles};
    return (
        <Box ref={ref} {...getStyles('filterRoot', {className, style, ...stylesApiProps})} {...others}>
            <SearchInput
                {...getStyles('filterWrapper', stylesApiProps)}
                aria-label={placeholder}
                placeholder={placeholder}
                loading={loading}
                value={filter}
                onChange={setFilter}
                onSearch={handleSearch}
            />
        </Box>
    );
});

TableFilter.displayName = 'Table.Filter';
