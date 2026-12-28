import {IconDots} from '@coveord/plasma-react-icons';
import {
    type ActionIconProps,
    Box,
    CompoundStylesApiProps,
    CSSProperties,
    ExtendComponent,
    Factory,
    FocusTrap,
    MantineThemeComponent,
    Menu,
    MenuProps,
    ScrollArea,
    Tooltip,
    useProps,
} from '@mantine/core';
import {KeyboardEvent, ReactNode, SyntheticEvent, useCallback, useState} from 'react';
import {ActionIcon} from '../../ActionIcon/ActionIcon.js';
import {TableAction} from '../Table.types.js';
import {useTableContext} from '../TableContext.js';
import {TableActionProvider} from './TableActionContext.js';

export type TableActionsListStylesNames =
    | 'actionsRoot'
    | 'actionsTarget'
    | 'actionsDropdown'
    | 'actionsScrollArea'
    | 'actionsTooltip'
    | 'actionsGroup'
    | 'actionsGroupLabel'
    | 'actionsGroupDivider'
    | 'actionsGroupItems';

export interface TableActionsListProps
    extends
        Omit<MenuProps, 'classNames' | 'styles' | 'vars' | 'variant'>,
        CompoundStylesApiProps<TableActionsListFactory> {
    actions: TableAction[];
    /**
     * Accessible name and tooltip of the button opening the menu
     * @default 'Actions'
     */
    label?: string;
    /**
     * Label for the primary actions group. The group has no label by default.
     */
    primaryGroupLabel?: string;
    /**
     * Icon of the button opening the menu
     */
    icon?: ReactNode;
    /**
     * Size of the button opening the menu
     */
    targetSize?: ActionIconProps['size'];
}

type TableActionsListFactory = Factory<{
    props: TableActionsListProps;
    ref: HTMLDivElement;
    stylesNames: TableActionsListStylesNames;
    compound: true;
}>;

const defaultProps = {
    label: 'Actions',
    icon: <IconDots size={16} />,
} satisfies Partial<TableActionsListProps>;

export const PRIMARY_GROUP = '$$primary';
export const DESTRUCTIVE_GROUP = '$$destructive';

interface ActionGroup {
    name: string;
    actions: ReactNode[];
}

/**
 * Groups the actions by name, primary actions first and destructive actions last
 */
const groupActions = (actions: TableAction[]): ActionGroup[] => {
    const groups = new Map<string, ReactNode[]>([[PRIMARY_GROUP, []]]);
    actions.forEach(({group, component}) => groups.set(group, [...(groups.get(group) ?? []), component]));
    const destructiveActions = groups.get(DESTRUCTIVE_GROUP) ?? [];
    groups.delete(DESTRUCTIVE_GROUP);
    groups.set(DESTRUCTIVE_GROUP, destructiveActions);
    return Array.from(groups, ([name, components]) => ({name, actions: components})).filter(
        (group) => group.actions.length > 0,
    );
};

const stopPropagation = (event: SyntheticEvent) => event.stopPropagation();

/**
 * Keeps the keys pressed in a dialog rendered by an action out of the menu.
 * The menu would otherwise move the focus to its items on arrow keys and typed characters.
 */
const ignoreKeysOutsideMenu = (event: KeyboardEvent<HTMLElement>) => {
    const inMenu = event.target instanceof Element && !!event.target.closest('[data-menu-dropdown]');
    if (!inMenu && (event.key.startsWith('Arrow') || event.key.length === 1)) {
        event.stopPropagation();
    }
};

export function TableActionsList(props: TableActionsListProps) {
    const {getStyles, markPressAsInside} = useTableContext();
    const {
        actions,
        icon,
        label,
        primaryGroupLabel,
        targetSize,
        classNames,
        styles,
        vars: _vars,
        opened: controlledOpened,
        onChange: onMenuChange,
        transitionProps,
        ...others
    } = useProps('PlasmaTableActionsListColumn', defaultProps, props);
    const [uncontrolledOpened, setOpened] = useState(false);
    const [focusTrapped, setFocusTrapped] = useState(false);
    const [hasItems, setHasItems] = useState(true);
    const opened = controlledOpened ?? uncontrolledOpened;

    // An action component can render nothing, for example when the user lacks a privilege.
    // Only the DOM tells whether the menu is empty.
    const itemsRef = useCallback((node: HTMLDivElement | null) => {
        if (!node) {
            return undefined;
        }
        const update = () => setHasItems(!!node.querySelector('[data-menu-item]'));
        update();
        const observer = new MutationObserver(update);
        observer.observe(node, {childList: true, subtree: true});
        return () => observer.disconnect();
    }, []);

    if (actions.length === 0) {
        return null;
    }

    const onChange = (newOpened: boolean) => {
        setOpened(newOpened);
        if (!newOpened) {
            setFocusTrapped(false);
        }
        onMenuChange?.(newOpened);
    };

    const stylesApiProps = {classNames, styles};

    return (
        // React events bubble through portals: without this, using the menu would also select or double click the row, and clear the selection
        <Box
            {...getStyles('actionsRoot', stylesApiProps)}
            onClick={stopPropagation}
            onDoubleClick={stopPropagation}
            onMouseDown={markPressAsInside}
            onTouchStart={markPressAsInside}
        >
            <Menu
                position="bottom-end"
                {...others}
                opened={opened}
                onChange={onChange}
                transitionProps={{
                    ...transitionProps,
                    // The items cannot receive focus while the dropdown is hidden
                    onEnter: () => {
                        setFocusTrapped(true);
                        transitionProps?.onEnter?.();
                    },
                }}
                keepMounted
                keepMountedMode="display-none"
            >
                <Menu.Target>
                    <Tooltip label={label} {...getStyles('actionsTooltip', stylesApiProps)}>
                        <ActionIcon.Quaternary
                            size={targetSize}
                            c="var(--mantine-color-text)"
                            aria-label={label}
                            aria-haspopup="menu"
                            aria-expanded={opened}
                            display={hasItems ? undefined : 'none'}
                            {...getStyles('actionsTarget', stylesApiProps)}
                        >
                            {icon}
                        </ActionIcon.Quaternary>
                    </Tooltip>
                </Menu.Target>
                <Menu.Dropdown {...getStyles('actionsDropdown', stylesApiProps)}>
                    {/* Menu does not trap the focus when its dropdown is kept mounted */}
                    <FocusTrap active={opened && focusTrapped}>
                        <Box tabIndex={-1} data-mantine-stop-propagation onKeyDown={ignoreKeysOutsideMenu}>
                            <FocusTrap.InitialFocus />
                            <ScrollArea.Autosize {...getStyles('actionsScrollArea', stylesApiProps)}>
                                <div ref={itemsRef}>
                                    <ActionsGroupsMenuItems
                                        {...stylesApiProps}
                                        actionGroups={groupActions(actions)}
                                        primaryGroupLabel={primaryGroupLabel}
                                    />
                                </div>
                            </ScrollArea.Autosize>
                        </Box>
                    </FocusTrap>
                </Menu.Dropdown>
            </Menu>
        </Box>
    );
}

interface ActionsGroupsMenuItemsProps {
    styles?: Partial<Record<TableActionsListStylesNames, CSSProperties>>;
    classNames?: Partial<Record<TableActionsListStylesNames, string>>;
    actionGroups: ActionGroup[];
    primaryGroupLabel?: string;
}

const getGroupLabel = (name: string, primaryGroupLabel?: string): string | undefined => {
    if (name === PRIMARY_GROUP) {
        return primaryGroupLabel;
    }
    return name.startsWith('$$') ? undefined : name;
};

const ActionsGroupsMenuItems = ({
    styles = {},
    classNames = {},
    actionGroups,
    primaryGroupLabel,
}: ActionsGroupsMenuItemsProps) => {
    const {getStyles} = useTableContext();
    return actionGroups.map(({name, actions}, index) => (
        <Box key={name} {...getStyles('actionsGroup', {styles, classNames})}>
            {actionGroups.length > 1 && getGroupLabel(name, primaryGroupLabel) ? (
                <Menu.Label {...getStyles('actionsGroupLabel', {styles, classNames})}>
                    {getGroupLabel(name, primaryGroupLabel)}
                </Menu.Label>
            ) : null}
            <TableActionProvider value={{asButton: false, destructive: name === DESTRUCTIVE_GROUP}}>
                <Box {...getStyles('actionsGroupItems', {styles, classNames})}>{actions}</Box>
            </TableActionProvider>
            {index < actionGroups.length - 1 ? (
                <Menu.Divider {...getStyles('actionsGroupDivider', {styles, classNames})} />
            ) : null}
        </Box>
    ));
};

TableActionsList.extend = (input: ExtendComponent<TableActionsListFactory>): MantineThemeComponent => input;
