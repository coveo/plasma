import {Input} from '@coveord/plasma-mantine';
import {IconSearch} from '@coveord/plasma-react-icons';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {Args} from '../../../Args.js';
import {withLabelContextualHelpProps} from '../ContextualHelpArgs.js';
import {
    BaseInputArgs,
    InputWrapperArgs,
    type BaseInputStoryArgs,
    type InputWrapperStoryArgs,
} from '../InputWrapperArgs.js';

type InputStoryArgs = BaseInputStoryArgs &
    InputWrapperStoryArgs & {
        placeholder: string;
        leftSection: boolean;
    };

const inInputWrapper = (argType: (typeof InputWrapperArgs.ArgsTypes)['label']) => ({
    ...argType,
    table: {...argType?.table, category: 'Input.Wrapper'},
});

const meta = {
    title: 'Components/Inputs/Input',
    id: 'Input',
    component: Input,
    parameters: {
        layout: 'centered',
        controls: {
            include: [
                'label',
                'contextualHelp',
                'description',
                'error',
                'required',
                'disabled',
                'readOnly',
                'placeholder',
                'leftSection',
            ],
        },
    },
    args: {
        ...InputWrapperArgs.Args,
        ...BaseInputArgs.Args,
        placeholder: Args.placeholder.initialValue,
        leftSection: true,
    },
    argTypes: {
        ...InputWrapperArgs.ArgsTypes,
        label: inInputWrapper(InputWrapperArgs.ArgsTypes.label),
        contextualHelp: inInputWrapper(InputWrapperArgs.ArgsTypes.contextualHelp),
        description: inInputWrapper(InputWrapperArgs.ArgsTypes.description),
        ...BaseInputArgs.ArgsTypes,
        placeholder: Args.placeholder.type,
        leftSection: {
            control: 'boolean',
            description: 'Toggles a representative search icon before the value in this example.',
            table: {
                type: {summary: 'ReactNode'},
                defaultValue: {summary: 'undefined'},
            },
        },
    },
} satisfies Meta<InputStoryArgs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Demo: Story = {
    name: 'Input',
    render: ({disabled, readOnly, placeholder, leftSection, ...wrapperArgs}) => {
        const {label, description, error, required} = withLabelContextualHelpProps(wrapperArgs);
        return (
            <Input.Wrapper label={label} description={description} error={error} required={required} w={300}>
                <Input
                    placeholder={placeholder}
                    disabled={disabled}
                    readOnly={readOnly}
                    required={required}
                    error={!!error}
                    leftSection={leftSection ? <IconSearch size={16} /> : undefined}
                />
            </Input.Wrapper>
        );
    },
};
