import {Prompt, type PromptProps} from '@coveord/plasma-mantine/components/Prompt';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {useArgs} from 'storybook/preview-api';

type PromptTypes = 'Information' | 'Success' | 'Warning' | 'Critical';

type PromptStoryArgs = PromptProps & {
    type: PromptTypes;
};

const meta: Meta<PromptStoryArgs> = {
    title: 'Components/Overlays/Prompt',
    id: 'Prompt',
    component: Prompt.Information,
    args: {
        opened: true,
        title: 'Title',
        type: 'Information',
    },
    argTypes: {
        opened: {
            control: 'boolean',
            description: 'Controls whether the prompt is open.',
            table: {
                type: {summary: 'boolean'},
                defaultValue: {summary: 'undefined'},
            },
        },
        title: {
            control: 'text',
            description: 'Sets the title displayed beside the icon.',
            table: {
                type: {summary: 'ReactNode'},
                defaultValue: {summary: 'undefined'},
            },
        },
        type: {
            name: 'semanticVariant',
            control: 'select',
            options: ['Information', 'Success', 'Warning', 'Critical'] as PromptTypes[],
            description:
                'Selects the semantic `Prompt` sub-component, such as `Prompt.Information`, used by this example.',
            table: {
                type: {summary: "'Information' | 'Success' | 'Warning' | 'Critical'"},
                defaultValue: {summary: "'Information'"},
            },
        },
    },
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Demo: Story = {
    name: 'Prompt',
    render: ({type, ...args}) => {
        const [{opened}, updateArgs] = useArgs();
        const close = () => updateArgs({opened: false});
        const Component = Prompt[type];
        return (
            <Component opened={opened} title={args.title} onClose={close}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam ut dui sed sapien finibus malesuada id
                sit amet risus. Praesent finibus sapien vel dolor bibendum, eget euismod metus dignissim.
                <Prompt.Footer>
                    <Prompt.CancelButton onClick={close}>Cancel</Prompt.CancelButton>
                    <Prompt.ConfirmButton onClick={close}>Continue</Prompt.ConfirmButton>
                </Prompt.Footer>
            </Component>
        );
    },
};
