import {Paper, Text} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';

const meta: Meta<typeof Paper> = {
    title: 'Components/Layout/Paper',
    id: 'Paper',
    component: Paper,
    parameters: {
        layout: 'centered',
    },
    args: {
        withBorder: true,
        shadow: undefined,
        radius: 'md',
        p: 'md',
    },
    argTypes: {
        withBorder: {
            control: 'boolean',
            description: 'Adds a border in the theme default border color.',
            table: {
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
        shadow: {
            control: 'select',
            options: [undefined, 'xs', 'sm', 'md', 'lg', 'xl'],
            description: 'Sets the box shadow from the theme.',
            table: {
                type: {summary: "'xs' | 'sm' | 'md' | 'lg' | 'xl'"},
                defaultValue: {summary: 'undefined'},
            },
        },
        radius: {
            control: 'select',
            options: ['none', 'xs', 'sm', 'md', 'lg', 'xl', 'xxl'],
            description: 'Sets the border radius from the theme.',
            table: {
                type: {summary: 'MantineRadius | number'},
                defaultValue: {summary: "'md'"},
            },
        },
        p: {
            control: 'select',
            options: [undefined, 'xs', 'sm', 'md', 'lg', 'xl'],
            description: 'Sets the padding. Paper has no padding by default.',
            table: {
                type: {summary: 'MantineSpacing | number'},
                defaultValue: {summary: 'undefined'},
            },
        },
    },
};
export default meta;
type Story = StoryObj<typeof Paper>;

export const Demo: Story = {
    name: 'Paper',
    render: (props) => (
        <Paper {...props} w={320}>
            <Text>The source was last rebuilt 2 hours ago.</Text>
        </Paper>
    ),
};
