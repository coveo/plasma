import {CrossSize16Px} from '@coveord/plasma-react-icons';
import {Box, BoxProps, CompoundStylesApiProps, factory, Factory, Tooltip, useProps} from '@mantine/core';
import {useMergedRef} from '@mantine/hooks';
import {Children, isValidElement, ReactNode, useEffect, useMemo, useRef} from 'react';

import {Button} from '../../Button/Button.js';
import {TableLayoutControl} from '../layouts/TableLayoutControl.js';
import {TableHeaderActions} from '../table-actions/TableHeaderActions.js';
import {TableFilter} from '../table-filter/TableFilter.js';
import {useTableContext} from '../TableContext.js';
import {hasActiveBulkSelection} from '../tableSelectionUtils.js';

export type TableToolbarStylesNames = 'toolbarRoot' | 'toolbarFilter' | 'toolbarControls';

export interface TableToolbarProps
    extends Omit<BoxProps, 'classNames' | 'styles' | 'vars'>, CompoundStylesApiProps<TableToolbarFactory> {
    /**
     * Children of the toolbar (ie: Table.Filter, Table.Predicate, Table.DateRangePicker, etc.).
     * `Table.Filter` is always rendered on the left, every other child is rendered on the right in the order given.
     */
    children?: ReactNode;
    unselectAllLabel?: string;
    selectedCountLabel?: (count: number) => string;
    /**
     * Whether to show actions when rows are selected
     *
     * default true
     */
    showActions?: boolean;
}

export type TableToolbarFactory = Factory<{
    props: TableToolbarProps;
    ref: HTMLDivElement;
    stylesNames: TableToolbarStylesNames;
    compound: true;
}>;

const defaultProps = {
    unselectAllLabel: 'Unselect all',
    selectedCountLabel: (count) => `${count} selected`,
    showActions: true,
} satisfies Partial<TableToolbarProps>;

export const TableToolbar = factory<TableToolbarFactory>((props) => {
    const {store, table, layouts, getStyles, getRowActions, setToolbarHeight} = useTableContext();
    const {
        showActions,
        unselectAllLabel,
        selectedCountLabel,
        children,
        classNames,
        className,
        styles,
        style,
        vars: _vars,
        ref,
        ...others
    } = useProps('PlasmaTableToolbar', defaultProps, props);
    const selectedRows = store.getSelectedRows();
    const bulkSelectionActive = hasActiveBulkSelection(table);

    const stylesApiProps = {classNames, styles};

    const childrenArray = Children.toArray(children);
    const filter = childrenArray.filter((child) => isValidElement(child) && child.type === TableFilter);
    const controls = childrenArray.filter((child) => !filter.includes(child));

    const actions = useMemo(() => {
        const rows = store.getSelectedRows();
        return showActions && rows.length > 0 ? getRowActions(rows) : [];
    }, [store.state.rowSelection, showActions]);
    const showSelectedCount = bulkSelectionActive && selectedRows.length > 0;
    const showLayoutControl = layouts.length > 1;

    const isEmpty =
        filter.length === 0 &&
        controls.length === 0 &&
        !showSelectedCount &&
        actions.length === 0 &&
        !showLayoutControl;

    const rootRef = useRef<HTMLDivElement>(null);
    const mergedRef = useMergedRef(ref, rootRef);
    useEffect(() => {
        const element = rootRef.current;
        if (!element) {
            return undefined;
        }
        const updateHeight = () => setToolbarHeight(element.offsetHeight);
        updateHeight();
        const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(updateHeight);
        observer?.observe(element);
        return () => {
            observer?.disconnect();
            setToolbarHeight(0);
        };
    }, [isEmpty]);

    if (isEmpty) {
        return null;
    }

    return (
        <Box ref={mergedRef} {...getStyles('toolbarRoot', {className, style, ...stylesApiProps})} {...others}>
            {filter.length > 0 ? <Box {...getStyles('toolbarFilter', stylesApiProps)}>{filter}</Box> : null}
            <Box {...getStyles('toolbarControls', stylesApiProps)}>
                {showSelectedCount ? (
                    <Tooltip label={unselectAllLabel}>
                        <Button.Quaternary
                            onClick={store.clearRowSelection}
                            disabled={!store.rowSelectionEnabled}
                            leftSection={<CrossSize16Px height={16} />}
                        >
                            {selectedCountLabel(selectedRows.length)}
                        </Button.Quaternary>
                    </Tooltip>
                ) : null}
                {actions.length > 0 ? <TableHeaderActions actions={actions} /> : null}
                {controls}
                <TableLayoutControl />
            </Box>
        </Box>
    );
});

TableToolbar.displayName = 'Table.Toolbar';
