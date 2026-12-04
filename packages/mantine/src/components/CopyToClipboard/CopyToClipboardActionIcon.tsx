import {IconCopy, IconCopyCheck} from '@coveord/plasma-react-icons';
import {ElementProps} from '@mantine/core';
import {ActionIcon, ActionIconProps} from '../ActionIcon/ActionIcon.js';

export interface CopyToClipboardActionIconProps
    extends Omit<ActionIconProps, 'children'>, Omit<ElementProps<'button'>, 'color' | 'onClick' | 'style'> {
    copied: boolean;
}

const copiedVars = () => ({
    root: {
        '--ai-color': 'var(--mantine-color-success-text)',
        '--ai-hover': 'transparent',
    },
});

/**
 * The trigger shared by `CopyToClipboard` and `CopyToClipboard.Menu`.
 * Once copied, it shows the copy-check icon in the success color, without the hover background.
 */
export const CopyToClipboardActionIcon = ({copied, color, ...others}: CopyToClipboardActionIconProps) => (
    <ActionIcon.Quaternary
        color={copied ? 'success' : color}
        data-copied={copied || undefined}
        {...(copied ? {vars: copiedVars} : null)}
        {...others}
    >
        {copied ? <IconCopyCheck /> : <IconCopy />}
    </ActionIcon.Quaternary>
);
