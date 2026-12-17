import {Group} from '@coveord/plasma-mantine/components/Group';
import {Switch} from '@coveord/plasma-mantine/components/Switch';
import type {Meta, StoryObj} from '@storybook/react-vite';
import type {ComponentProps} from 'react';
import {useArgs} from 'storybook/preview-api';
import {
    BaseInputArgs,
    InlineInputArgs,
    InputWrapperArgs,
    type BaseInputStoryArgs,
    type InlineInputStoryArgs,
    type InputWrapperStoryArgs,
} from '../InputWrapperArgs.js';
import {withLabelContextualHelpProps} from '../ContextualHelpArgs.js';

const meta: Meta<typeof Switch> = {
    title: 'Components/Inputs/Switch',
    id: 'Switch',
    component: Switch,
    parameters: {
        layout: 'centered',
    },
};

export default meta;
type SwitchStoryArgs = ComponentProps<typeof Switch> & InlineInputStoryArgs;
type SwitchGroupStoryArgs = ComponentProps<typeof Switch.Group> & BaseInputStoryArgs & InputWrapperStoryArgs;

export const Demo: StoryObj<SwitchStoryArgs> = {
    name: 'Switch',
    argTypes: {
        ...InlineInputArgs.ArgsTypes,
        checked: {
            control: 'boolean',
            description: 'Turns the switch on.',
            table: {type: {summary: 'boolean'}, defaultValue: {summary: 'false'}},
        },
    },
    args: {
        ...InlineInputArgs.Args,
        checked: false,
    },
    render: (props) => {
        const [{checked}, updateArgs] = useArgs<SwitchStoryArgs>();
        return <Switch {...withLabelContextualHelpProps(props)} onChange={() => updateArgs({checked: !checked})} />;
    },
};

export const SwitchGroup: StoryObj<SwitchGroupStoryArgs> = {
    name: 'Switch.Group',
    argTypes: {
        ...InputWrapperArgs.ArgsTypes,
        ...BaseInputArgs.ArgsTypes,
    },
    args: {
        ...InputWrapperArgs.Args,
        ...BaseInputArgs.Args,
    },
    render: (props) => (
        <Switch.Group {...withLabelContextualHelpProps(props)}>
            <Group>
                <Switch value="option1" label="Option 1" />
                <Switch value="option2" label="Option 2" />
                <Switch value="option3" label="Option 3" />
                <Switch value="option4" label="Option 4" />
            </Group>
        </Switch.Group>
    ),
};
