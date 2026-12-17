import {Chip} from '@coveord/plasma-mantine/components/Chip';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {useArgs} from 'storybook/preview-api';

const meta: Meta<typeof Chip> = {
    title: 'Components/Inputs/Chip',
    id: 'Chip',
    component: Chip,
    parameters: {
        layout: 'centered',
    },
    args: {
        children: 'Chip',
        size: 'sm',
        disabled: false,
        checked: false,
    },
    argTypes: {
        children: {
            control: 'text',
            description: 'Sets the label of the chip.',
            table: {type: {summary: 'ReactNode'}, defaultValue: {summary: 'undefined'}},
        },
        size: {
            control: 'select',
            options: ['xs', 'sm'],
            description: 'Sets the height, padding, and text size of the chip.',
            table: {type: {summary: 'MantineSize'}, defaultValue: {summary: "'sm'"}},
        },
        disabled: {
            control: 'boolean',
            description: 'Disables the chip.',
            table: {type: {summary: 'boolean'}, defaultValue: {summary: 'false'}},
        },
        checked: {
            control: 'boolean',
            description: 'Sets the selected state of the chip.',
            table: {type: {summary: 'boolean'}, defaultValue: {summary: 'false'}},
        },
    },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Demo: Story = {
    name: 'Chip',
    render: (props) => {
        const [{checked}, updateArgs] = useArgs();
        return <Chip {...props} checked={checked} onChange={(newValue) => updateArgs({checked: newValue})} />;
    },
};
