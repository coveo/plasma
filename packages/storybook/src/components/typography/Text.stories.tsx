import {Text} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';

const meta: Meta<typeof Text> = {
    title: 'Components/Data display/Text',
    id: 'Text',
    component: Text,
    parameters: {
        layout: 'centered',
    },
    args: {
        children: 'Queries are grouped by the search hub that sent them.',
        size: 'sm',
        c: undefined,
        fw: undefined,
    },
    argTypes: {
        children: {
            control: 'text',
            description: 'Sets the text content.',
            table: {
                type: {summary: 'ReactNode'},
                defaultValue: {summary: 'undefined'},
            },
        },
        size: {
            control: 'select',
            options: ['xxs', 'xs', 'sm', 'md', 'lg', 'xl'],
            description: 'Sets the font size and line height from the theme.',
            table: {
                type: {summary: "'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'"},
                defaultValue: {summary: "'sm'"},
            },
        },
        c: {
            control: 'select',
            options: [undefined, 'dimmed', 'red.6', 'green.6'],
            description: 'Sets the text color.',
            table: {
                type: {summary: "MantineColor | 'dimmed' | 'bright'"},
                defaultValue: {summary: 'undefined'},
            },
        },
        fw: {
            control: 'select',
            options: [undefined, 400, 500],
            description: 'Sets the font weight. Plasma uses 400 for normal text and 500 for bold text.',
            table: {
                type: {summary: 'number | string'},
                defaultValue: {summary: 'undefined'},
            },
        },
    },
};
export default meta;
type Story = StoryObj<typeof Text>;

export const Demo: Story = {
    name: 'Text',
    render: (props) => <Text {...props} />,
};
