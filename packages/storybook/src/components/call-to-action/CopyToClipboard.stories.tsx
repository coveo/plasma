import {CopyToClipboard, type CopyToClipboardProps} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';

type CopyToClipboardStoryArgs = Pick<
    CopyToClipboardProps,
    'value' | 'size' | 'disabled' | 'tooltipLabelCopy' | 'tooltipLabelCopied'
> & {
    /** Story-only: renders `CopyToClipboard.Menu` instead of the single-value button. */
    menu: boolean;
};

const meta: Meta<CopyToClipboardStoryArgs> = {
    title: 'Components/Buttons/CopyToClipboard',
    id: 'CopyToClipboard',
    component: CopyToClipboard,
    parameters: {
        layout: 'centered',
    },
    argTypes: {
        menu: {
            control: 'boolean',
            description:
                'Story only. Shows `CopyToClipboard.Menu`, which copies one of several values from a menu of `CopyToClipboard.MenuItem`.',
            table: {type: {summary: 'boolean'}, defaultValue: {summary: 'false'}},
        },
        value: {
            control: 'text',
            description: 'Sets the value copied to the clipboard. In the menu, each item sets its own value.',
            table: {type: {summary: 'string'}, defaultValue: {summary: 'undefined'}},
            if: {arg: 'menu', truthy: false},
        },
        size: {
            control: 'select',
            options: ['sm', 'md', 'lg'],
            description: 'Sets the width and height of the copy action.',
            table: {type: {summary: 'MantineSize | number'}, defaultValue: {summary: "'md'"}},
        },
        disabled: {
            control: 'boolean',
            description: 'Disables the copy action. The menu stays closed.',
            table: {type: {summary: 'boolean'}, defaultValue: {summary: 'false'}},
        },
        tooltipLabelCopy: {
            control: 'text',
            description: 'Sets the tooltip shown before the value is copied.',
            table: {type: {summary: 'string'}, defaultValue: {summary: "'Copy to clipboard'"}},
        },
        tooltipLabelCopied: {
            control: 'text',
            description: 'Sets the tooltip shown after the value is copied. In the menu, each item sets its own.',
            table: {type: {summary: 'string'}, defaultValue: {summary: "'Copied'"}},
            if: {arg: 'menu', truthy: false},
        },
    },
    args: {
        menu: false,
        size: 'md',
        disabled: false,
        value: 'value',
        tooltipLabelCopy: 'Copy to clipboard',
        tooltipLabelCopied: 'Copied',
    },
};
export default meta;
type Story = StoryObj<CopyToClipboardStoryArgs>;

export const Demo: Story = {
    name: 'CopyToClipboard',
    render: ({menu, value, tooltipLabelCopied, ...shared}) =>
        menu ? (
            <CopyToClipboard.Menu {...shared}>
                <CopyToClipboard.MenuItem value="Product catalog" tooltipLabelCopied="Source name copied">
                    Copy source name to clipboard
                </CopyToClipboard.MenuItem>
                <CopyToClipboard.MenuItem value="productcatalogxyz123" tooltipLabelCopied="Source ID copied">
                    Copy source ID to clipboard
                </CopyToClipboard.MenuItem>
            </CopyToClipboard.Menu>
        ) : (
            <CopyToClipboard value={value} tooltipLabelCopied={tooltipLabelCopied} {...shared} />
        ),
};
