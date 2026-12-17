import {Alert} from '@coveord/plasma-mantine/components/Alert';
import type {Meta, StoryObj} from '@storybook/react-vite';

const meta: Meta<typeof Alert> = {
    title: 'Components/Feedback/Alert',
    id: 'Alert',
    component: Alert,
    parameters: {
        layout: 'centered',
    },
    argTypes: {
        variant: {
            name: 'semanticVariant',
            control: 'select',
            options: ['Advice', 'Critical', 'Information', 'Warning', 'Success'],
            description: 'Selects the semantic `Alert` sub-component, such as `Alert.Advice`, used by this example.',
            table: {
                defaultValue: {summary: "'Advice'"},
                type: {summary: "'Advice' | 'Critical' | 'Information' | 'Warning' | 'Success'"},
            },
        },
        title: {
            control: 'text',
            description: 'Sets the title displayed above the content.',
            table: {
                defaultValue: {summary: 'undefined'},
                type: {summary: 'ReactNode'},
            },
        },
        withCloseButton: {
            control: 'boolean',
            description: 'Displays a close button.',
            table: {
                defaultValue: {summary: 'false'},
                type: {summary: 'boolean'},
            },
        },
        content: {
            name: 'children',
            control: 'text',
            description: 'Content displayed below the title.',
            table: {
                defaultValue: {summary: 'undefined'},
                type: {summary: 'ReactNode'},
            },
        },
    },
    args: {
        variant: 'Advice',
        title: 'Alert title',
        withCloseButton: true,
        content:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
};
export default meta;
type Story = StoryObj<typeof Alert>;

export const Demo: Story = {
    name: 'Alert',
    render: ({title, withCloseButton, variant, content}: any) => {
        const AlertComponent = Alert[variant as keyof typeof Alert] as React.ComponentType<any>;
        return (
            <AlertComponent title={title} withCloseButton={withCloseButton}>
                {content}
            </AlertComponent>
        );
    },
};
