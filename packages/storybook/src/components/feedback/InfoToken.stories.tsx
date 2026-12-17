import {InfoToken, type InfoTokenProps} from '@coveord/plasma-mantine/components/InfoToken';
import type {Meta, StoryObj} from '@storybook/react-vite';

type InfoTokenTypes = keyof typeof InfoToken;

type InfoTokenStoryArgs = InfoTokenProps & {
    type: InfoTokenTypes;
};

const meta: Meta<InfoTokenStoryArgs> = {
    title: 'Components/Feedback/InfoToken',
    id: 'InfoToken',
    component: InfoToken.Information,
    parameters: {
        layout: 'centered',
    },
    args: {
        type: 'Information',
        variant: 'outline',
        size: 'xs',
    },
    argTypes: {
        type: {
            name: 'semanticVariant',
            control: 'select',
            options: ['Information', 'Advice', 'Success', 'Warning', 'Error', 'Question'] as InfoTokenTypes[],
            description:
                'Selects the semantic `InfoToken` sub-component, such as `InfoToken.Information`, used by this example.',
            table: {
                defaultValue: {summary: "'Information'"},
                type: {summary: "'Information' | 'Advice' | 'Success' | 'Warning' | 'Error' | 'Question'"},
            },
        },
        variant: {
            control: 'select',
            options: ['outline', 'light'],
            description: 'Displays the icon alone, or on a light background in the same color.',
            table: {
                defaultValue: {summary: "'outline'"},
                type: {summary: "'outline' | 'light'"},
            },
        },
        size: {
            control: 'select',
            options: ['xs', 'sm', 'md', 'lg'],
            description: 'Sets the size of the icon.',
            table: {
                defaultValue: {summary: "'xs'"},
                type: {summary: "'xs' | 'sm' | 'md' | 'lg'"},
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Demo: Story = {
    name: 'InfoToken',
    render: ({type, variant, ...props}) => {
        const Component = InfoToken[type];
        return <Component variant={variant} {...props} />;
    },
};
