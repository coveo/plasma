import type {StoryObj, Meta} from '@storybook/react-vite';
import {BrowserPreview} from '@coveord/plasma-mantine/components/BrowserPreview';
import {Center} from '@coveord/plasma-mantine/components/Center';

const Placeholder = () => (
    <Center
        c="var(--mantine-color-blue-text)"
        bg="var(--mantine-color-blue-light)"
        fw="var(--coveo-fw-bold)"
        bd="2px dashed var(--mantine-color-blue-filled)"
        bdrs="sm"
        mih={224}
        miw={400}
    >
        Children
    </Center>
);
Placeholder.displayName = 'Placeholder';

const meta: Meta<typeof BrowserPreview> = {
    title: 'Components/Data display/BrowserPreview',
    id: 'BrowserPreview',
    component: BrowserPreview,
    parameters: {
        layout: 'centered',
    },
    tags: ['!autodocs'],
    argTypes: {
        title: {
            control: 'text',
            description: 'Sets the title displayed in the header.',
            table: {type: {summary: 'string'}, defaultValue: {summary: "'Preview'"}},
        },
        headerTooltip: {
            control: 'text',
            description: 'Adds a help icon to the header, with this text in its tooltip.',
            table: {type: {summary: 'string'}, defaultValue: {summary: 'undefined'}},
        },
    },
};
export default meta;
type Story = StoryObj<typeof BrowserPreview>;

export const Demo: Story = {
    name: 'BrowserPreview',
    args: {
        title: 'Preview Title',
        headerTooltip: 'Tooltip',
    },
    render: (args) => (
        <BrowserPreview {...args}>
            <Placeholder />
        </BrowserPreview>
    ),
};
