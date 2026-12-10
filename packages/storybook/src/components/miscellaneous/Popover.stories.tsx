import {ActionIcon, Button, Checkbox, Group, Popover, Stack} from '@coveord/plasma-mantine';
import {IconSettings} from '@coveord/plasma-react-icons';
import type {Meta, StoryObj} from '@storybook/react-vite';

const meta: Meta<typeof Popover> = {
    title: 'Components/Overlays/Popover',
    id: 'Popover',
    component: Popover,
    parameters: {
        layout: 'centered',
    },
    args: {
        position: 'bottom-start',
        trapFocus: true,
        withArrow: false,
    },
    argTypes: {
        position: {
            control: 'select',
            options: ['bottom-start', 'bottom', 'bottom-end', 'top-start', 'top', 'top-end', 'left', 'right'],
            description: 'Sets where the dropdown opens relative to the trigger.',
            table: {
                type: {summary: 'FloatingPosition'},
                defaultValue: {summary: "'bottom-start'"},
            },
        },
        trapFocus: {
            control: 'boolean',
            description: 'Keeps keyboard focus inside the dropdown while it is open.',
            table: {
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
        withArrow: {
            control: 'boolean',
            description: 'Shows an arrow pointing to the trigger.',
            table: {
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
    },
};
export default meta;
type Story = StoryObj<typeof Popover>;

export const Demo: Story = {
    name: 'Popover',
    render: (args) => (
        <Popover {...args}>
            <Popover.Target>
                <ActionIcon.Tertiary aria-label="Edit columns">
                    <IconSettings height={16} />
                </ActionIcon.Tertiary>
            </Popover.Target>
            <Popover.Dropdown>
                <Stack gap="xs">
                    <Checkbox label="Name" defaultChecked />
                    <Checkbox label="Status" defaultChecked />
                    <Checkbox label="Last modified" />
                    <Group justify="flex-end">
                        <Button.Tertiary>Reset columns</Button.Tertiary>
                    </Group>
                </Stack>
            </Popover.Dropdown>
        </Popover>
    ),
};
