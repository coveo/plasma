import {ActionIconProps, CopyButton, MantineColor, TextInput, Tooltip} from '@mantine/core';
import {FunctionComponent, MouseEventHandler} from 'react';
import {CopyToClipboardActionIcon} from './CopyToClipboardActionIcon.js';
import {
    CopyToClipboardMenu,
    CopyToClipboardMenuItem,
    type CopyToClipboardMenuItemProps,
    type CopyToClipboardMenuProps,
} from './CopyToClipboardMenu.js';

export interface CopyToClipboardProps extends ActionIconProps {
    /**
     * The value to be copied to the clipboard.
     */
    value: string;
    /**
     * @deprecated Place the CopyToClipboard component inside the `rightSection` of input components instead.
     * Whether to display the string to be copied alongside the button.
     *
     * @default false
     */
    withLabel?: boolean;
    /**
     * Called each time the value is copied to the clipboard
     */
    onCopy?: MouseEventHandler<HTMLButtonElement>;
    /**
     * The color of the icon when idle
     *
     * @default 'gray'
     */
    color?: MantineColor | (string & {});
    /**
     * The text displayed when hovering over the button
     *
     * @default 'Copy to clipboard'
     */
    tooltipLabelCopy?: string;
    /**
     * The text displayed when the value is copied to the clipboard
     *
     * @default 'Copied'
     */
    tooltipLabelCopied?: string;
}

const CopyToClipboardButton: FunctionComponent<Omit<CopyToClipboardProps, 'withLabel'>> = ({
    value,
    onCopy,
    color,
    tooltipLabelCopy = 'Copy to clipboard',
    tooltipLabelCopied = 'Copied',
    ...others
}) => (
    <CopyButton value={value} timeout={2000}>
        {({copied, copy}) => (
            <Tooltip label={copied ? tooltipLabelCopied : tooltipLabelCopy}>
                <CopyToClipboardActionIcon
                    aria-label={tooltipLabelCopy}
                    copied={copied}
                    color={color}
                    onClick={(clickEvent) => {
                        copy();
                        onCopy?.(clickEvent);
                    }}
                    {...others}
                />
            </Tooltip>
        )}
    </CopyButton>
);

const _CopyToClipboard: FunctionComponent<CopyToClipboardProps> = ({withLabel, ...others}) =>
    withLabel ? (
        <TextInput
            value={others.value}
            readOnly
            autoComplete="off"
            rightSection={<CopyToClipboardButton {...others} />}
        />
    ) : (
        <CopyToClipboardButton {...others} />
    );

_CopyToClipboard.displayName = 'CopyToClipboard';

export const CopyToClipboard = Object.assign(_CopyToClipboard, {
    Menu: CopyToClipboardMenu,
    MenuItem: CopyToClipboardMenuItem,
});

export namespace CopyToClipboard {
    export type Props = CopyToClipboardProps;

    export namespace Menu {
        export type Props = CopyToClipboardMenuProps;
    }

    export namespace MenuItem {
        export type Props = CopyToClipboardMenuItemProps;
    }
}

export type {CopyToClipboardMenuItemProps, CopyToClipboardMenuProps} from './CopyToClipboardMenu.js';
