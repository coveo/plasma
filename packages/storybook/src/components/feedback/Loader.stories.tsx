import {Loader} from '@coveord/plasma-mantine/components/Loader';
import type {Meta, StoryObj} from '@storybook/react-vite';

const meta: Meta<typeof Loader> = {
    title: 'Components/Feedback/Loader',
    id: 'Loader',
    component: Loader,
    parameters: {
        layout: 'centered',
    },
    args: {
        size: 'md',
    },
    argTypes: {
        size: {
            control: 'select',
            options: ['sm', 'md', 'lg'],
            description: 'Sets the width and height of the loader.',
            table: {
                type: {summary: 'MantineSize | (string & {}) | number'},
                defaultValue: {summary: "'md'"},
            },
        },
    },
};
export default meta;
type Story = StoryObj<typeof Loader>;

export const Demo: Story = {
    name: 'Loader',
    render: ({size}) => <Loader size={size === 'md' ? undefined : size} />,
};
