import {
    Box,
    type BoxProps,
    type Factory,
    polymorphicFactory,
    type StylesApiProps,
    useProps,
    useStyles,
} from '@mantine/core';
import {type ReactNode} from 'react';
import {EllipsisText, type EllipsisTextProps} from '../../EllipsisText/EllipsisText.js';
import {type TableDensity} from '../Table.types.js';
import {TableLayouts} from '../layouts/TableLayouts.js';
import {useOptionalTableContext} from '../TableContext.js';
import classes from './TableCell.module.css';
import {ExpandableCell} from './ExpandableCell.js';

export type TableCellStylesNames = 'root' | 'content' | 'toggle';

export interface TableCellProps extends BoxProps, Omit<StylesApiProps<TableCellFactory>, 'variant'> {
    children: ReactNode;
    /**
     * When true, shows a "Show more" / "Show less" toggle when content overflows.
     * The collapsed text shows 2 lines, or 1 line in a `normal` or `large` Table, where the toggle takes the second line.
     * Ignored in a `compact` Table, where cells always hold a single line.
     */
    expandable?: boolean;
    /**
     * Props forwarded to the EllipsisText tooltip.
     * Only applies in ellipsis mode (no `expandable`).
     */
    tooltipProps?: EllipsisTextProps['tooltipProps'];
}

export type TableCellFactory = Factory<{
    props: TableCellProps;
    defaultRef: HTMLDivElement;
    defaultComponent: 'div';
    stylesNames: TableCellStylesNames;
}>;

const defaultProps = {} satisfies Partial<TableCellProps>;

/**
 * Lines a cell shows at each Table density, so cells never grow the row past its density height
 */
const LINES_PER_DENSITY: Record<TableDensity, number> = {compact: 1, normal: 2, large: 2};

export const TableCell = polymorphicFactory<TableCellFactory>((props) => {
    const {className, children, style, classNames, styles, unstyled, expandable, tooltipProps, ref, ...others} =
        useProps('TableCell', defaultProps, props);

    const getStyles = useStyles<TableCellFactory>({
        name: 'TableCell',
        classes,
        props,
        className,
        style,
        classNames,
        styles,
        unstyled,
    });

    const tableContext = useOptionalTableContext();
    const layout = tableContext && (tableContext.store.state.layout ?? tableContext.layouts[0]?.displayName);
    // Density only sizes rows: in other layouts and outside of a Table, cells show a single line, and expandable cells collapse to 2 lines
    const density = layout === TableLayouts.Rows.displayName ? tableContext?.density : undefined;
    const lines = density ? LINES_PER_DENSITY[density] : undefined;

    // Expandable mode, the "Show more" toggle takes a line of its own
    if (expandable && lines !== 1) {
        return (
            <ExpandableCell ref={ref} getStyles={getStyles} lineClamp={lines ? lines - 1 : 2} {...others}>
                {children}
            </ExpandableCell>
        );
    }

    // Default: ellipsis (single-line or line-clamped)
    return (
        <Box ref={ref} {...getStyles('root')} {...others}>
            <EllipsisText lineClamp={lines && lines > 1 ? lines : undefined} tooltipProps={tooltipProps}>
                {children}
            </EllipsisText>
        </Box>
    );
});

TableCell.displayName = 'Table.Cell';
