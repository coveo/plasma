import {MultiSelect} from '@coveord/plasma-mantine/components/MultiSelect';
import type {Meta, StoryObj} from '@storybook/react-vite';
import type {ComponentProps} from 'react';
import {Args} from '../../../Args.js';
import {withLabelContextualHelpProps} from '../ContextualHelpArgs.js';
import {
    BaseInputArgs,
    InputWrapperArgs,
    type BaseInputStoryArgs,
    type InputWrapperStoryArgs,
} from '../InputWrapperArgs.js';

type MultiSelectStoryArgs = ComponentProps<typeof MultiSelect> & BaseInputStoryArgs & InputWrapperStoryArgs;

const meta = {
    title: 'Components/Combobox/MultiSelect',
    id: 'MultiSelect',
    component: MultiSelect,
    parameters: {
        layout: 'centered',
    },
    args: {
        ...InputWrapperArgs.Args,
        ...BaseInputArgs.Args,
        placeholder: 'Pick values',
        data: ['Apple', 'Orange', 'Banana', 'Grape', 'Pineapple', 'Mango', 'Strawberry', 'Blueberry', 'Watermelon'],
        searchable: true,
        clearable: false,
    },
    argTypes: {
        ...InputWrapperArgs.ArgsTypes,
        ...BaseInputArgs.ArgsTypes,
        placeholder: Args.placeholder.type,
        data: {
            control: 'object',
            description: 'Sets the options of the dropdown.',
            table: {
                defaultValue: {summary: 'undefined'},
                type: {summary: 'ComboboxData'},
            },
        },
        searchable: {
            control: 'boolean',
            description: 'Lets users filter options by typing.',
            table: {
                defaultValue: {summary: 'false'},
                type: {summary: 'boolean'},
            },
        },
        clearable: Args.clearable.type,
    },
} satisfies Meta<MultiSelectStoryArgs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Demo: Story = {
    name: 'MultiSelect',
    render: (props) => <MultiSelect {...withLabelContextualHelpProps(props)} w={300} />,
};
