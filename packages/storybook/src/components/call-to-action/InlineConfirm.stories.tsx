import {Button, Group, InlineConfirm, Text} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';

type InlineConfirmStoryArgs = {
    label: string;
    confirmLabel: string;
    cancelLabel: string;
    onConfirm: () => void;
    onCancel: () => void;
};

const meta: Meta<InlineConfirmStoryArgs> = {
    title: 'Components/Buttons/InlineConfirm',
    id: 'InlineConfirm',
    parameters: {
        layout: 'centered',
    },
    argTypes: {
        label: {
            control: 'text',
            description: 'Sets the question shown in the prompt.',
            table: {
                category: 'InlineConfirm.Prompt',
                type: {summary: 'ReactNode'},
                defaultValue: {summary: "'Are you sure?'"},
            },
        },
        confirmLabel: {
            control: 'text',
            description:
                'Sets the text of the example confirm button, passed as a `Button.DestructivePrimary` to the prompt `confirm` prop.',
            table: {
                category: 'InlineConfirm.Prompt',
                type: {summary: 'string'},
                defaultValue: {summary: "'Delete'"},
            },
        },
        cancelLabel: {
            control: 'text',
            description:
                'Sets the text of the example cancel button, passed as a `Button.Tertiary` to the prompt `cancel` prop.',
            table: {
                category: 'InlineConfirm.Prompt',
                type: {summary: 'string'},
                defaultValue: {summary: "'Cancel'"},
            },
        },
        onConfirm: {
            action: 'confirmed',
            description: 'Runs when the user selects the confirm button, before the prompt closes.',
            table: {
                category: 'InlineConfirm.Prompt',
                type: {summary: '() => void'},
                defaultValue: {summary: 'undefined'},
            },
        },
        onCancel: {
            action: 'canceled',
            description: 'Runs when the user selects the cancel button, before the prompt closes.',
            table: {
                category: 'InlineConfirm.Prompt',
                type: {summary: '() => void'},
                defaultValue: {summary: 'undefined'},
            },
        },
    },
    args: {
        label: 'Delete this source?',
        confirmLabel: 'Delete',
        cancelLabel: 'Cancel',
    },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Demo: Story = {
    name: 'InlineConfirm',
    render: ({label, confirmLabel, cancelLabel, onConfirm, onCancel}) => (
        <Group w={400} h={36} justify="space-between" wrap="nowrap">
            <Text>Product catalog</Text>
            <InlineConfirm>
                <InlineConfirm.Target inlineConfirmId="delete-source" variant="subtle">
                    Delete
                </InlineConfirm.Target>
                <InlineConfirm.Prompt
                    inlineConfirmId="delete-source"
                    label={label}
                    confirm={<Button.DestructivePrimary>{confirmLabel}</Button.DestructivePrimary>}
                    cancel={<Button.Tertiary>{cancelLabel}</Button.Tertiary>}
                    onConfirm={onConfirm}
                    onCancel={onCancel}
                />
            </InlineConfirm>
        </Group>
    ),
};
