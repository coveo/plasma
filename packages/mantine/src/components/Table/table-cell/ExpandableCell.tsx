import {Box, type BoxProps, Spoiler, type useStyles} from '@mantine/core';
import {forwardRef, type MouseEvent, type ReactNode, useCallback, useState} from 'react';
import {type TableCellFactory} from './TableCell.js';

interface ExpandableCellProps extends BoxProps {
    children: ReactNode;
    lineClamp: number;
    getStyles: ReturnType<typeof useStyles<TableCellFactory>>;
}

/**
 * Table.Cell content with a "Show more" / "Show less" toggle when it overflows `lineClamp` lines
 */
export const ExpandableCell = forwardRef<HTMLDivElement, ExpandableCellProps>(
    ({children, lineClamp, getStyles, ...others}, ref) => {
        const [maxHeight, setMaxHeight] = useState(0);

        const measureRef = useCallback(
            (node: HTMLDivElement | null) => {
                if (node) {
                    const lineHeight = parseFloat(getComputedStyle(node).lineHeight);
                    setMaxHeight(lineHeight * lineClamp);
                }
            },
            [lineClamp],
        );

        return (
            <Box ref={ref} {...getStyles('root')} {...others}>
                <Spoiler
                    maxHeight={maxHeight}
                    showLabel="Show more"
                    hideLabel="Show less"
                    onClick={(e: MouseEvent) => e.stopPropagation()}
                >
                    <Box ref={measureRef} {...getStyles('content')}>
                        {children}
                    </Box>
                </Spoiler>
            </Box>
        );
    },
);

ExpandableCell.displayName = 'ExpandableCell';
