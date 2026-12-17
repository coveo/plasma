import {Progress} from '@coveord/plasma-mantine/components/Progress';
import type {Meta, StoryObj} from '@storybook/react-vite';

const meta: Meta<typeof Progress> = {
    title: 'Components/Feedback/Progress',
    id: 'Progress',
    component: Progress,
    parameters: {
        layout: 'centered',
    },
    args: {
        value: 50,
    },
    argTypes: {
        value: {
            control: {type: 'range', min: 0, max: 100, step: 1},
            description: 'Sets the progress, from 0 to 100.',
            table: {
                type: {summary: 'number'},
                defaultValue: {summary: 'undefined'},
            },
        },
        variant: {
            name: 'color',
            control: 'select',
            options: ['info', 'success', 'caution', 'error'],
            description:
                'Sets the color of the bar. The options stand for the primary color, `success`, `yellow`, and `red` in this example.',
            table: {
                type: {summary: 'MantineColor'},
                defaultValue: {summary: 'theme.primaryColor'},
            },
        },
    },
};
export default meta;
type Story = StoryObj<typeof Progress>;

const colorMapping = {
    info: 'var(--mantine-primary-color-filled)',
    success: 'success',
    caution: 'yellow',
    error: 'red',
} as const;

export const Demo: Story = {
    name: 'Progress',
    render: (args) => (
        <Progress
            value={args.value}
            w={300}
            color={colorMapping[(args.variant ?? 'info') as keyof typeof colorMapping]}
        />
    ),
};
