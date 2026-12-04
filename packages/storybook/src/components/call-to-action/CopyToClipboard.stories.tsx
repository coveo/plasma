import {CopyToClipboard, type CopyToClipboardMenuProps, Group, Text} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';

const meta: Meta<typeof CopyToClipboard> = {
    title: 'Components/Buttons/CopyToClipboard',
    id: 'CopyToClipboard',
    component: CopyToClipboard,
    parameters: {
        layout: 'centered',
    },
    argTypes: {
        value: {
            control: 'text',
            description: 'Sets the value copied to the clipboard.',
            table: {type: {summary: 'string'}, defaultValue: {summary: 'undefined'}},
        },
        size: {
            control: 'select',
            options: ['sm', 'md', 'lg'],
            description: 'Sets the width and height of the copy action.',
            table: {type: {summary: 'MantineSize | number'}, defaultValue: {summary: "'md'"}},
        },
        tooltipLabelCopy: {
            control: 'text',
            description: 'Sets the tooltip shown before the value is copied.',
            table: {type: {summary: 'string'}, defaultValue: {summary: "'Copy to clipboard'"}},
        },
        tooltipLabelCopied: {
            control: 'text',
            description: 'Sets the tooltip shown after the value is copied.',
            table: {type: {summary: 'string'}, defaultValue: {summary: "'Copied'"}},
        },
    },
    args: {
        size: 'md',
        value: 'value',
        tooltipLabelCopy: 'Copy to clipboard',
        tooltipLabelCopied: 'Copied',
    },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Demo: Story = {
    name: 'CopyToClipboard',
};

type MenuStoryArgs = Pick<CopyToClipboardMenuProps, 'size' | 'disabled' | 'tooltipLabelCopy'>;
type MenuStory = StoryObj<MenuStoryArgs>;

export const Menu: MenuStory = {
    name: 'Menu',
    argTypes: {
        value: {table: {disable: true}},
        tooltipLabelCopied: {table: {disable: true}},
        disabled: {
            control: 'boolean',
            description: 'Disables the copy action and keeps the menu closed.',
            table: {type: {summary: 'boolean'}, defaultValue: {summary: 'false'}},
        },
    } as MenuStory['argTypes'],
    args: {
        size: 'md',
        disabled: false,
        tooltipLabelCopy: 'Copy to clipboard',
    },
    // Meta args such as value also reach this story, so pass only the menu args.
    render: ({size, disabled, tooltipLabelCopy}) => (
        <Group gap="xs">
            <Text>Product catalog</Text>
            <CopyToClipboard.Menu size={size} disabled={disabled} tooltipLabelCopy={tooltipLabelCopy}>
                <CopyToClipboard.MenuItem value="Product catalog" tooltipLabelCopied="Source name copied">
                    Copy source name to clipboard
                </CopyToClipboard.MenuItem>
                <CopyToClipboard.MenuItem value="productcatalogxyz123" tooltipLabelCopied="Source ID copied">
                    Copy source ID to clipboard
                </CopyToClipboard.MenuItem>
            </CopyToClipboard.Menu>
        </Group>
    ),
};
