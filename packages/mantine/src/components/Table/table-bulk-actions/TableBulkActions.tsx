import {type CompoundStylesApiProps, type Factory, Text, useProps} from '@mantine/core';
import {isValidElement, type ReactNode, type RefObject, useState} from 'react';

import {ActionBar} from '../../ActionBar/ActionBar.js';
import {Button} from '../../Button/Button.js';
import {Menu} from '../../Menu/Menu.js';
import {TableActionProvider} from '../table-actions/TableActionContext.js';
import {DESTRUCTIVE_GROUP, PRIMARY_GROUP, TableActionsList} from '../table-actions/TableActionsList.js';
import {type TableAction} from '../Table.types.js';
import {useTableContext} from '../TableContext.js';
import {isRowBulkSelectable} from '../tableSelectionUtils.js';
import {useBulkActionsPlacement} from './useBulkActionsPlacement.js';

export type TableBulkActionsStylesNames = 'bulkActionsRoot' | 'bulkActionsCount';

export interface TableBulkActionsProps extends CompoundStylesApiProps<TableBulkActionsFactory> {
    /**
     * Accessible name of the bar
     *
     * @default 'Bulk actions'
     */
    label?: string;
    /**
     * Text showing how many rows are selected
     *
     * @default (count) => `${count} selected`
     */
    selectedCountLabel?: (count: number) => ReactNode;
    /**
     * Label of the button selecting every row of the page
     *
     * @default 'Select all'
     */
    selectAllLabel?: string;
    /**
     * Accessible name of the button clearing the selection
     *
     * @default 'Unselect all'
     */
    unselectAllLabel?: string;
    /**
     * Accessible name and tooltip of the button opening the menu of the actions that are not buttons
     *
     * @default 'More actions'
     */
    moreActionsLabel?: string;
}

/**
 * Set by `Table`, not part of the default props of the theme
 */
interface TableBulkActionsInternalProps {
    /** Whether rows that support multi-row selection are selected */
    active: boolean;
    /** Element containing the table and its footer */
    tableContainerRef: RefObject<HTMLDivElement | null>;
}

export type TableBulkActionsFactory = Factory<{
    props: TableBulkActionsProps;
    ref: HTMLDivElement;
    stylesNames: TableBulkActionsStylesNames;
    compound: true;
}>;

const defaultProps = {
    label: 'Bulk actions',
    selectedCountLabel: (count) => `${count} selected`,
    selectAllLabel: 'Select all',
    unselectAllLabel: 'Unselect all',
    moreActionsLabel: 'More actions',
} satisfies Partial<TableBulkActionsProps>;

const BUTTON_GROUPS = [PRIMARY_GROUP, DESTRUCTIVE_GROUP];

/**
 * A sub menu only works inside a menu, so it can't be a button of the bar, even in the primary or destructive group
 */
const isButtonAction = ({group, component}: TableAction): boolean =>
    BUTTON_GROUPS.includes(group) && !(isValidElement(component) && component.type === Menu.Sub);

/**
 * Bar showing the size of the selection and the actions that apply to all of it.
 * `Table` renders it when rows are selected and multi-row selection is enabled.
 */
export const TableBulkActions = ({
    active,
    tableContainerRef,
    ...props
}: TableBulkActionsProps & TableBulkActionsInternalProps) => {
    const {store, getStyles} = useTableContext();
    const {label, selectedCountLabel, selectAllLabel, unselectAllLabel, moreActionsLabel, classNames, styles} =
        useProps('PlasmaTableBulkActions', defaultProps, props);
    const {tableVisible, insideDialog, bottom, zIndex} = useBulkActionsPlacement(active, tableContainerRef);

    // The bar stays rendered while it fades out, after the selection is cleared
    const {rowSelection} = store.state;
    const [lastRowSelection, setLastRowSelection] = useState(rowSelection);
    if (active && lastRowSelection !== rowSelection) {
        setLastRowSelection(rowSelection);
    }
    const selectedRows = Object.values(active ? rowSelection : lastRowSelection);

    return (
        <ActionBar
            opened={active && tableVisible}
            onClose={store.clearRowSelection}
            aria-label={label}
            position={{bottom, left: 0, right: 0}}
            zIndex={zIndex}
            // In a dialog, the bar must be inside of its focus trap
            withinPortal={!insideDialog}
            data-inside-dialog={insideDialog || undefined}
            {...getStyles('bulkActionsRoot', {classNames, styles})}
        >
            <Text
                size="sm"
                fw={500}
                px="xs"
                aria-live="polite"
                {...getStyles('bulkActionsCount', {classNames, styles})}
            >
                {selectedCountLabel(selectedRows.length)}
            </Text>
            <ActionBar.Divider />
            <SelectAllButton>{selectAllLabel}</SelectAllButton>
            <SelectedRowsActions selectedRows={selectedRows} moreActionsLabel={moreActionsLabel} />
            {store.rowSelectionForced ? null : (
                <>
                    <ActionBar.Divider />
                    <ActionBar.CloseButton aria-label={unselectAllLabel} />
                </>
            )}
        </ActionBar>
    );
};

const SelectAllButton = ({children}: {children: ReactNode}) => {
    const {table, handlePageSelection} = useTableContext();
    const selectableRows = table.getRowModel().rows.filter(isRowBulkSelectable);

    return (
        <Button.Tertiary
            disabled={selectableRows.every((row) => row.getIsSelected())}
            onClick={() => handlePageSelection(selectableRows, true)}
        >
            {children}
        </Button.Tertiary>
    );
};

interface SelectedRowsActionsProps {
    selectedRows: unknown[];
    moreActionsLabel: string;
}

const SelectedRowsActions = ({selectedRows, moreActionsLabel}: SelectedRowsActionsProps) => {
    const {getRowActions} = useTableContext();
    const actions = getRowActions(selectedRows);
    const buttonActions = actions.filter(isButtonAction);

    return (
        <>
            {BUTTON_GROUPS.map((name) => (
                <TableActionProvider key={name} value={{asButton: true, destructive: name === DESTRUCTIVE_GROUP}}>
                    {buttonActions.filter(({group}) => group === name).map(({component}) => component)}
                </TableActionProvider>
            ))}
            <TableActionsList
                actions={actions.filter((action) => !isButtonAction(action))}
                label={moreActionsLabel}
                targetSize="lg"
                position="top-end"
            />
        </>
    );
};
