import {List} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';

const meta: Meta<typeof List> = {
    title: 'Components/Data display/List',
    id: 'List',
    component: List,
    parameters: {
        layout: 'centered',
    },
    args: {
        type: 'unordered',
        size: 'sm',
        withPadding: false,
    },
    argTypes: {
        type: {
            control: 'inline-radio',
            options: ['unordered', 'ordered'],
            description: 'Renders a bulleted list or a numbered list.',
            table: {
                type: {summary: "'unordered' | 'ordered'"},
                defaultValue: {summary: "'unordered'"},
            },
        },
        size: {
            control: 'select',
            options: ['xs', 'sm', 'md', 'lg', 'xl'],
            description: 'Sets the font size and line height of the items.',
            table: {
                type: {summary: "'xs' | 'sm' | 'md' | 'lg' | 'xl'"},
                defaultValue: {summary: "'sm'"},
            },
        },
        withPadding: {
            control: 'boolean',
            description: 'Adds horizontal padding to the list, useful for nested lists.',
            table: {
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
    },
};
export default meta;
type Story = StoryObj<typeof List>;

export const Demo: Story = {
    name: 'List',
    render: (args) => (
        <List {...args}>
            <List.Item>Create an API key.</List.Item>
            <List.Item>Copy the key to your application.</List.Item>
            <List.Item>Send a test query.</List.Item>
        </List>
    ),
};
