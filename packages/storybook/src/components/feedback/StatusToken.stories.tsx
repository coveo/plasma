import {StatusToken} from '@coveord/plasma-mantine/components/StatusToken';
import {Meta, StoryObj} from '@storybook/react-vite';

const meta: Meta<typeof StatusToken> = {
    title: 'Components/Feedback/StatusToken',
    id: 'StatusToken',
    component: StatusToken,
    parameters: {
        layout: 'centered',
    },
};
export default meta;
type Story = StoryObj<typeof StatusToken>;

export const Demo: Story = {
    name: 'StatusToken',
    args: {
        variant: 'success',
        size: 'lg',
    },
    argTypes: {
        variant: {
            control: 'select',
            options: ['success', 'caution', 'error', 'disabled', 'waiting', 'edited', 'new'],
            description: 'Sets the status, which defines the shape and color of the token.',
            table: {
                type: {summary: "'success' | 'caution' | 'error' | 'disabled' | 'waiting' | 'edited' | 'new'"},
                defaultValue: {summary: 'undefined'},
            },
        },
        size: {
            control: 'select',
            options: ['sm', 'lg'],
            description: 'Sets the size of the token.',
            table: {
                type: {summary: "'sm' | 'lg'"},
                defaultValue: {summary: "'lg'"},
            },
        },
    },
    render: (args) => <StatusToken {...args} />,
};
