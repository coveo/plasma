import {BlankSlate, Button, Title} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';

const meta: Meta<typeof BlankSlate> = {
    title: 'Components/Feedback/BlankSlate',
    id: 'BlankSlate',
    component: BlankSlate,
    parameters: {
        layout: 'padded',
        controls: {include: ['withBorder']},
    },
    argTypes: {
        withBorder: {
            control: 'boolean',
            description: 'Renders a border and a shadow around the empty state.',
            table: {
                type: {summary: 'boolean'},
                defaultValue: {summary: 'true'},
            },
        },
    },
    args: {
        withBorder: true,
    },
};
export default meta;
type Story = StoryObj<typeof BlankSlate>;

export const Demo: Story = {
    name: 'BlankSlate',
    render: (props) => (
        <BlankSlate {...props}>
            <Title order={4}>No data found for those filters</Title>
            <Button.Tertiary>Clear filters</Button.Tertiary>
        </BlankSlate>
    ),
};
