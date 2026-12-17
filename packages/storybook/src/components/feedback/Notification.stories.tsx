import {Button} from '@coveord/plasma-mantine/components/Button';
import {Notification} from '@coveord/plasma-mantine/components/Notification';
import {notifications} from '@coveord/plasma-mantine/notifications';
import {
    IconAlertSquareFilled,
    IconAlertTriangleFilled,
    IconCircleCheckFilled,
    IconInfoCircleFilled,
} from '@coveord/plasma-react-icons';
import type {Meta, StoryObj} from '@storybook/react-vite';

const meta: Meta<typeof Notification> = {
    title: 'Components/Feedback/Notification',
    id: 'Notification',
    component: Notification,
    parameters: {
        layout: 'centered',
    },
    argTypes: {
        title: {
            control: 'text',
            description: 'Sets the title displayed above the message.',
            table: {
                type: {summary: 'ReactNode'},
                defaultValue: {summary: 'undefined'},
            },
        },
        children: {
            control: 'text',
            description: 'Sets the message displayed below the title.',
            table: {
                type: {summary: 'ReactNode'},
                defaultValue: {summary: 'undefined'},
            },
        },
        variant: {
            name: 'icon',
            control: 'select',
            options: ['info', 'success', 'warning', 'error'],
            description:
                'Sets the icon displayed beside the title. Each option stands for a representative icon in this example.',
            table: {
                type: {summary: 'ReactNode'},
                defaultValue: {summary: '<IconInfoCircleFilled height={20} />'},
            },
        },
    },
    args: {
        title: 'Title',
        children: 'This is the notification message.',
        variant: 'info',
    },
};

const NotificationIconMap = {
    info: <IconInfoCircleFilled height={20} />,
    success: <IconCircleCheckFilled height={20} color="var(--mantine-color-green-2)" />,
    warning: <IconAlertTriangleFilled height={20} color="var(--mantine-color-yellow-3)" />,
    error: <IconAlertSquareFilled size={20} color="var(--mantine-color-red-4)" />,
};
export default meta;
type Story = StoryObj<typeof Notification>;

export const Demo: Story = {
    name: 'Notification',
    argTypes: {
        loading: {
            control: 'boolean',
            description: 'Displays a loader instead of the icon.',
            table: {
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
    },
    args: {
        loading: false,
    },
    render: ({variant, title, loading, children}) => (
        <Notification
            title={title}
            loading={loading}
            icon={NotificationIconMap[variant as keyof typeof NotificationIconMap]}
        >
            {children}
        </Notification>
    ),
};

export const NotificationSystem: Story = {
    argTypes: {
        // This example builds its own message, so the control would have no effect.
        children: {table: {disable: true}},
    },
    args: {
        variant: 'info',
    },
    render: (props) => {
        const showNotification = () => {
            notifications.show({
                title: props.title,
                message: `This is a ${props.variant} notification`,
                icon: NotificationIconMap[props.variant as keyof typeof NotificationIconMap],
            });
        };
        return <Button onClick={showNotification}>Show Notification</Button>;
    },
};
