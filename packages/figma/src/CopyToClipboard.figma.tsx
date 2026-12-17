import {CopyToClipboard} from '@coveord/plasma-mantine';
import {figma} from '@figma/code-connect';

const COPY_TO_CLIPBOARD_URL =
    'https://www.figma.com/design/FIkUthFdwxiJKSBE06qjY0/Plasma---Components?node-id=4410-2181';

// _state and copied are Figma-only previews of the hover and copied states.
const props = {
    // Figma lists sm first because its variants are sorted smallest first; the code default stays md.
    size: figma.enum('size', {
        sm: 'sm',
        md: undefined,
        lg: 'lg',
    }),
    disabled: figma.enum('disabled', {
        false: undefined,
        true: true,
    }),
};

figma.connect(CopyToClipboard, COPY_TO_CLIPBOARD_URL, {
    variant: {opened: false},
    props,
    example: ({size, disabled}) => <CopyToClipboard value="Text to copy" size={size} disabled={disabled} />,
});

figma.connect(CopyToClipboard.Menu, COPY_TO_CLIPBOARD_URL, {
    variant: {opened: true},
    props,
    example: ({size, disabled}) => (
        <CopyToClipboard.Menu size={size} disabled={disabled}>
            <CopyToClipboard.MenuItem value="Source name" tooltipLabelCopied="Source name copied">
                Copy source name to clipboard
            </CopyToClipboard.MenuItem>
            <CopyToClipboard.MenuItem value="Source ID" tooltipLabelCopied="Source ID copied">
                Copy source ID to clipboard
            </CopyToClipboard.MenuItem>
        </CopyToClipboard.Menu>
    ),
});
