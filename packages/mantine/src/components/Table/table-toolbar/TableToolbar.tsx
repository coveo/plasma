import {Box, BoxProps, CompoundStylesApiProps, factory, Factory, useProps} from '@mantine/core';
import {useMergedRef} from '@mantine/hooks';
import {Children, isValidElement, ReactNode, useEffect, useRef} from 'react';

import {TableLayoutControl} from '../layouts/TableLayoutControl.js';
import {TableFilter} from '../table-filter/TableFilter.js';
import {useTableContext} from '../TableContext.js';

export type TableToolbarStylesNames = 'toolbarRoot' | 'toolbarFilter' | 'toolbarControls';

export interface TableToolbarProps
    extends Omit<BoxProps, 'classNames' | 'styles' | 'vars'>, CompoundStylesApiProps<TableToolbarFactory> {
    /**
     * Children of the toolbar (ie: Table.Filter, Table.Predicate, Table.DateRangePicker, etc.).
     * `Table.Filter` is always rendered on the left, every other child is rendered on the right in the order given.
     */
    children?: ReactNode;
}

export type TableToolbarFactory = Factory<{
    props: TableToolbarProps;
    ref: HTMLDivElement;
    stylesNames: TableToolbarStylesNames;
    compound: true;
}>;

const defaultProps = {} satisfies Partial<TableToolbarProps>;

export const TableToolbar = factory<TableToolbarFactory>((props) => {
    const {layouts, getStyles, setToolbarHeight} = useTableContext();
    const {
        children,
        classNames,
        className,
        styles,
        style,
        vars: _vars,
        ref,
        ...others
    } = useProps('PlasmaTableToolbar', defaultProps, props);

    const stylesApiProps = {classNames, styles};

    const childrenArray = Children.toArray(children);
    const filter = childrenArray.filter((child) => isValidElement(child) && child.type === TableFilter);
    const controls = childrenArray.filter((child) => !filter.includes(child));

    const showLayoutControl = layouts.length > 1;

    const isEmpty = filter.length === 0 && controls.length === 0 && !showLayoutControl;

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
                {controls}
                <TableLayoutControl />
            </Box>
        </Box>
    );
});

TableToolbar.displayName = 'Table.Toolbar';
