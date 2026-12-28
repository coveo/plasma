import {ColorSwatch, Group, Text} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';

const meta: Meta<typeof ColorSwatch> = {
    title: 'Components/Data display/ColorSwatch',
    id: 'ColorSwatch',
    component: ColorSwatch,
    parameters: {
        layout: 'centered',
    },
    args: {
        color: 'var(--mantine-color-blue-6)',
        size: 8,
        withShadow: false,
    },
    argTypes: {
        color: {
            control: 'text',
            description: 'Sets the CSS color to display. Pass theme colors as CSS variables.',
            table: {
                type: {summary: 'string'},
                defaultValue: {summary: 'undefined'},
            },
        },
        size: {
            control: 'number',
            description: 'Sets the width and height of the swatch. Numbers are converted to rem.',
            table: {
                type: {summary: "CSSProperties['width']"},
                defaultValue: {summary: '8'},
            },
        },
        withShadow: {
            control: 'boolean',
            description: 'Adds an inner shadow to the swatch.',
            table: {
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
    },
};
export default meta;
type Story = StoryObj<typeof ColorSwatch>;

export const Demo: Story = {
    name: 'ColorSwatch',
    render: (args) => (
        <Group gap="xs">
            <ColorSwatch {...args} />
            <Text size="sm">Queries</Text>
        </Group>
    ),
};
