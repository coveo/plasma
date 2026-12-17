import type {Meta, StoryObj} from '@storybook/react-vite';
import type {ComponentProps} from 'react';
import {PrerequisitesList} from '@coveord/plasma-mantine/components/PrerequisitesList';

const meta: Meta<typeof PrerequisitesList> = {
    title: 'Components/Feedback/PrerequisitesList',
    id: 'PrerequisitesList',
    component: PrerequisitesList,
    parameters: {
        layout: 'centered',
    },
};

export default meta;
type PrerequisitesListStoryArgs = ComponentProps<typeof PrerequisitesList>;

export const Demo: StoryObj<PrerequisitesListStoryArgs> = {
    name: 'PrerequisitesList',
    render: (args) => (
        <PrerequisitesList {...args}>
            <PrerequisitesList.Item label="Completed Prerequisite" status="complete" description="Description" />
            <PrerequisitesList.Item label="Incomplete Prerequisite" status="incomplete" description="Description" />
        </PrerequisitesList>
    ),
};

export const PrerequisiteListItem = {
    args: {
        label: 'Prerequisite item',
        description: 'Optional description of the item.',
        status: 'complete',
    },
    argTypes: {
        label: {
            control: 'text',
            description: 'Sets the text of the prerequisite.',
            table: {
                category: 'PrerequisitesList.Item',
                type: {summary: 'string'},
                defaultValue: {summary: 'undefined'},
            },
        },
        description: {
            control: 'text',
            description: 'Sets the text displayed below the label.',
            table: {
                category: 'PrerequisitesList.Item',
                type: {summary: 'string'},
                defaultValue: {summary: 'undefined'},
            },
        },
        status: {
            control: 'select',
            options: ['complete', 'incomplete'],
            description: 'Sets the icon that shows whether the prerequisite is met.',
            table: {
                category: 'PrerequisitesList.Item',
                type: {summary: "'complete' | 'incomplete'"},
                defaultValue: {summary: 'undefined'},
            },
        },
    },
    render: (args: ComponentProps<typeof PrerequisitesList.Item>) => (
        <PrerequisitesList>
            <PrerequisitesList.Item {...args} />
        </PrerequisitesList>
    ),
};
