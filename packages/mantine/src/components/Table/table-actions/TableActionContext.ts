import {createSafeContext} from '@mantine/core';

export interface TableActionContextValue {
    /**
     * Whether the action is a button of the bulk actions bar instead of a menu item
     */
    asButton: boolean;
    /**
     * Whether the action is in the `$$destructive` group
     */
    destructive: boolean;
}

export const [TableActionProvider, useTableActionContext] = createSafeContext<TableActionContextValue>(
    'TableActionProvider component was not found in the tree',
);
