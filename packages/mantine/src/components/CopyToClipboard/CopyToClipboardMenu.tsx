import {createSafeContext, MantineSize, MenuProps, Tooltip} from '@mantine/core';
import {useClipboard} from '@mantine/hooks';
import {MouseEventHandler, ReactNode, SyntheticEvent, useState} from 'react';
import {Menu, MenuItemProps} from '../Menu/Menu.js';
import {CopyToClipboardActionIcon, CopyToClipboardActionIconProps} from './CopyToClipboardActionIcon.js';

interface CopyToClipboardMenuContextValue {
    onItemCopy: (value: string, tooltipLabelCopied: string) => void;
}

// Keeps events away from a clickable parent, such as a selectable table row
const stopPropagation = (event: SyntheticEvent) => event.stopPropagation();

const [CopyToClipboardMenuProvider, useCopyToClipboardMenuContext] = createSafeContext<CopyToClipboardMenuContextValue>(
    'CopyToClipboard.MenuItem must be rendered inside a CopyToClipboard.Menu',
);

export interface CopyToClipboardMenuProps extends Omit<MenuProps, 'children'> {
    /**
     * The menu items, one `CopyToClipboard.MenuItem` per value to copy.
     */
    children: ReactNode;
    /**
     * The size of the trigger.
     *
     * @default 'md'
     */
    size?: MantineSize | (string & {}) | number;
    /**
     * The text displayed when hovering over the trigger. Also used as its accessible name.
     *
     * @default 'Copy to clipboard'
     */
    tooltipLabelCopy?: string;
    /**
     * Additional props passed to the trigger `ActionIcon`, including button attributes and event handlers.
     */
    targetProps?: Omit<CopyToClipboardActionIconProps, 'copied' | 'size' | 'disabled'>;
}

export const CopyToClipboardMenu = ({
    children,
    size,
    disabled,
    tooltipLabelCopy = 'Copy to clipboard',
    targetProps,
    position = 'bottom-start',
    offset = 8,
    width = 220,
    ...others
}: CopyToClipboardMenuProps) => {
    const clipboard = useClipboard({timeout: 2000});
    const [tooltipLabelCopied, setTooltipLabelCopied] = useState<string>();

    const onItemCopy = (value: string, label: string) => {
        clipboard.copy(value);
        setTooltipLabelCopied(label);
    };

    return (
        <CopyToClipboardMenuProvider value={{onItemCopy}}>
            <Menu position={position} offset={offset} width={width} disabled={disabled} {...others}>
                <Tooltip
                    label={clipboard.copied ? tooltipLabelCopied : tooltipLabelCopy}
                    opened={clipboard.copied || undefined}
                >
                    <Menu.Target>
                        <CopyToClipboardActionIcon
                            aria-label={tooltipLabelCopy}
                            copied={clipboard.copied}
                            size={size}
                            disabled={disabled}
                            {...targetProps}
                            onClick={(event) => {
                                stopPropagation(event);
                                return targetProps?.onClick?.(event);
                            }}
                            onDoubleClick={(event) => {
                                stopPropagation(event);
                                targetProps?.onDoubleClick?.(event);
                            }}
                        />
                    </Menu.Target>
                </Tooltip>
                {/* React bubbles the portaled dropdown's events to the trigger's parents. Stopping mousedown also
                keeps a single-selection table from treating it as a click outside and clearing its selected row */}
                <Menu.Dropdown
                    onClick={stopPropagation}
                    onDoubleClick={stopPropagation}
                    onMouseDown={stopPropagation}
                    onTouchStart={stopPropagation}
                >
                    {children}
                </Menu.Dropdown>
            </Menu>
        </CopyToClipboardMenuProvider>
    );
};

CopyToClipboardMenu.displayName = 'CopyToClipboard.Menu';

export interface CopyToClipboardMenuItemProps extends Omit<MenuItemProps, 'onClick' | 'value'> {
    /**
     * The value to be copied to the clipboard when the item is clicked.
     */
    value: string;
    /**
     * The text displayed in the trigger tooltip once this item's value is copied, such as `Source ID copied`.
     *
     * @default 'Copied'
     */
    tooltipLabelCopied?: string;
    /**
     * Called each time the value is copied to the clipboard.
     */
    onCopy?: MouseEventHandler<HTMLButtonElement>;
}

export const CopyToClipboardMenuItem = ({
    value,
    tooltipLabelCopied = 'Copied',
    onCopy,
    ...others
}: CopyToClipboardMenuItemProps) => {
    const {onItemCopy} = useCopyToClipboardMenuContext();
    return (
        <Menu.Item
            onClick={(event: Parameters<MouseEventHandler<HTMLButtonElement>>[0]) => {
                onItemCopy(value, tooltipLabelCopied);
                onCopy?.(event);
            }}
            {...others}
        />
    );
};

CopyToClipboardMenuItem.displayName = 'CopyToClipboard.MenuItem';
