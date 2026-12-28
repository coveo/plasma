import {SearchInput} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {Args} from '../../../Args.js';

const meta = {
    title: 'Components/Inputs/SearchInput',
    id: 'SearchInput',
    component: SearchInput,
    parameters: {
        layout: 'centered',
        controls: {
            include: [
                'aria-label',
                'placeholder',
                'debounce',
                'disabled',
                'loading',
                'onChange',
                'onSearch',
                'onClear',
            ],
        },
    },
    args: {
        'aria-label': 'Search by name',
        placeholder: 'Search by name',
        debounce: 300,
        disabled: false,
        loading: false,
    },
    argTypes: {
        'aria-label': {
            control: 'text',
            description:
                'Names the input for assistive technologies. Required, because the input has no visible label.',
            table: {
                type: {summary: 'string'},
                defaultValue: {summary: 'undefined'},
            },
        },
        placeholder: Args.placeholder.type,
        debounce: {
            control: 'number',
            description: 'Sets the delay in milliseconds between the last keystroke and the `onSearch` call.',
            table: {
                type: {summary: 'number'},
                defaultValue: {summary: '300'},
            },
        },
        disabled: Args.disabled.type,
        loading: {
            control: 'boolean',
            description: 'Shows a loader in place of the clear button.',
            table: {
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
        onChange: {
            control: false,
            description: 'Runs on every change of the value, without debounce.',
            table: {
                type: {summary: '(value: string) => void'},
                defaultValue: {summary: 'undefined'},
            },
        },
        onSearch: {
            control: false,
            description:
                'Runs when the user stops typing for the `debounce` delay, or right away when they click the clear button.',
            table: {
                type: {summary: '(value: string) => void'},
                defaultValue: {summary: 'undefined'},
            },
        },
        onClear: {
            control: false,
            description: 'Runs when the user clicks the clear button.',
            table: {
                type: {summary: '() => void'},
                defaultValue: {summary: 'undefined'},
            },
        },
    },
} satisfies Meta<typeof SearchInput>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Demo: Story = {
    name: 'SearchInput',
};

export const WithValue: Story = {
    name: 'With a value',
    args: {
        defaultValue: 'Shoes',
    },
};

export const Disabled: Story = {
    args: {
        disabled: true,
    },
};
