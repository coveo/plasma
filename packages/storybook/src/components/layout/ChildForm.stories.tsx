import {ChildForm, type ChildFormProps} from '@coveord/plasma-mantine/components/ChildForm';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {FunctionComponent, ReactNode} from 'react';

const meta: Meta<ChildFormProps> = {
    title: 'Components/Inputs/ChildForm',
    id: 'ChildForm',
    component: ChildForm,
    parameters: {
        layout: 'centered',
    },
    args: {
        expanded: true,
    },
    argTypes: {
        expanded: {
            control: 'boolean',
            description: 'Displays the child form.',
            table: {type: {summary: 'boolean'}, defaultValue: {summary: 'undefined'}},
        },
        title: {
            control: 'text',
            description: 'Sets the title displayed above the content.',
            table: {type: {summary: 'string'}, defaultValue: {summary: 'undefined'}},
        },
        description: {
            control: 'text',
            description: 'Sets the text displayed below the title.',
            table: {type: {summary: 'ReactNode'}, defaultValue: {summary: 'undefined'}},
        },
    },
};
export default meta;
type Story = StoryObj<ChildFormProps>;

const Inside = () => (
    <div
        style={{
            height: 72,
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'var(--mantine-color-blue-2)',
        }}
    >
        Inside
    </div>
);
Inside.displayName = 'Inside';

const Text: FunctionComponent<{children: ReactNode}> = ({children}) => <div style={{width: 300}}>{children}</div>;
Text.displayName = 'Text';

export const Demo: Story = {
    name: 'ChildForm',
    render: (args) => (
        <>
            <Text>Above</Text>
            <ChildForm {...args}>
                <Inside />
            </ChildForm>
            <Text>Below</Text>
        </>
    ),
};
