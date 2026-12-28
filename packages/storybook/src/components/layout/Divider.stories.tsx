import {Divider, Stack, Text} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';

const meta: Meta<typeof Divider> = {
    title: 'Components/Layout/Divider',
    id: 'Divider',
    component: Divider,
    parameters: {
        layout: 'centered',
    },
    args: {
        label: undefined,
        labelPosition: 'center',
        size: 'xs',
        variant: 'solid',
    },
    argTypes: {
        label: {
            control: 'text',
            description: 'Shows text on the line.',
            table: {
                type: {summary: 'ReactNode'},
                defaultValue: {summary: 'undefined'},
            },
        },
        labelPosition: {
            control: 'inline-radio',
            options: ['left', 'center', 'right'],
            description: 'Sets the position of the label.',
            table: {
                type: {summary: "'left' | 'center' | 'right'"},
                defaultValue: {summary: "'center'"},
            },
        },
        size: {
            control: 'select',
            options: ['xs', 'sm', 'md', 'lg', 'xl'],
            description: 'Sets the line thickness.',
            table: {
                type: {summary: "'xs' | 'sm' | 'md' | 'lg' | 'xl' | number"},
                defaultValue: {summary: "'xs'"},
            },
        },
        variant: {
            control: 'inline-radio',
            options: ['solid', 'dashed', 'dotted'],
            description: 'Sets the line style.',
            table: {
                type: {summary: "'solid' | 'dashed' | 'dotted'"},
                defaultValue: {summary: "'solid'"},
            },
        },
    },
};
export default meta;
type Story = StoryObj<typeof Divider>;

export const Demo: Story = {
    name: 'Divider',
    render: (props) => (
        <Stack w={320}>
            <Text>General settings</Text>
            <Divider {...props} />
            <Text>Advanced settings</Text>
        </Stack>
    ),
};
