import {Facet} from '@coveord/plasma-mantine/components/Facet';
import {Box} from '@mantine/core';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {faker} from '@faker-js/faker';
import type {ComponentProps} from 'react';
import {Args} from '../../../Args.js';
import {withTitleContextualHelpProps} from '../ContextualHelpArgs.js';

// Set the seed for faker to avoid mismatch in chromatic
faker.seed(42);

type FacetStoryArgs = ComponentProps<typeof Facet> & {
    contextualHelp?: string;
};

const meta = {
    title: 'Components/Combobox/Facet',
    id: 'Facet',
    parameters: {
        layout: 'centered',
    },
} satisfies Meta<FacetStoryArgs>;
export default meta;
type Story = StoryObj<FacetStoryArgs>;

export const Demo: Story = {
    name: 'Facet',
    args: {
        title: 'Title',
        contextualHelp: Args.contextualHelp.initialValue,
        data: [
            {value: 'apple', label: 'Apple', count: faker.number.int({min: 1, max: 1000}), group: 'Fruits'},
            {value: 'banana', label: 'Banana', count: faker.number.int({min: 1, max: 1000}), group: 'Fruits'},
            {value: 'kiwi', label: 'Kiwi', count: faker.number.int({min: 1, max: 1000}), group: 'Fruits'},
            {value: 'mango', label: 'Mango', count: faker.number.int({min: 1, max: 1000}), group: 'Fruits'},
            {value: 'orange', label: 'Orange', count: faker.number.int({min: 1, max: 1000}), group: 'Fruits'},
            {value: 'pear', label: 'Pear', count: faker.number.int({min: 1, max: 1000}), group: 'Fruits'},
            {value: 'strawberry', label: 'Strawberry', count: faker.number.int({min: 1, max: 1000}), group: 'Fruits'},
            {value: 'broccoli', label: 'Broccoli', count: faker.number.int({min: 1, max: 1000}), group: 'Vegetables'},
            {value: 'carrot', label: 'Carrot', count: faker.number.int({min: 1, max: 1000}), group: 'Vegetables'},
            {value: 'cucumber', label: 'Cucumber', count: faker.number.int({min: 1, max: 1000}), group: 'Vegetables'},
            {value: 'onion', label: 'Onion', count: faker.number.int({min: 1, max: 1000}), group: 'Vegetables'},
            {value: 'pepper', label: 'Pepper', count: faker.number.int({min: 1, max: 1000}), group: 'Vegetables'},
            {value: 'potato', label: 'Potato', count: faker.number.int({min: 1, max: 1000}), group: 'Vegetables'},
        ],
        initialSelection: ['banana'],
        searchPlaceholder: 'Search',
    },
    argTypes: {
        title: {
            control: 'text',
            description: 'Sets the title of the facet.',
            table: {
                defaultValue: {summary: 'undefined'},
                type: {summary: 'ReactNode'},
            },
        },
        contextualHelp: {
            ...Args.contextualHelp.type,
            description: 'Adds a `ContextualHelp` with this text inside the facet `title` in this example.',
        },
        data: {
            control: 'object',
            description: 'Sets the items of the list. Items that share a `group` are displayed together.',
            table: {
                defaultValue: {summary: 'undefined'},
                type: {summary: 'FacetData'},
            },
        },
        initialSelection: {
            control: 'object',
            description: 'Sets the values selected on the first render.',
            table: {
                defaultValue: {summary: '[]'},
                type: {summary: 'string[]'},
            },
        },
        searchPlaceholder: {
            control: 'text',
            description: 'Sets the placeholder of the search input.',
            table: {
                defaultValue: {summary: "'Search'"},
                type: {summary: 'string'},
            },
        },
        nothingFound: {
            control: 'text',
            description: 'Sets the message displayed when no item matches the search.',
            table: {
                defaultValue: {summary: "'No matching items'"},
                type: {summary: 'ReactNode'},
            },
        },
        placeholder: {
            control: 'text',
            description: 'Sets the message displayed when the list is empty and there is no search.',
            table: {
                defaultValue: {summary: "'No items'"},
                type: {summary: 'ReactNode'},
            },
        },
        limit: {
            control: 'number',
            description: 'Limits the number of items displayed at a time.',
            table: {
                defaultValue: {summary: 'Infinity'},
                type: {summary: 'number'},
            },
        },
        hideSearch: {
            control: 'boolean',
            description: 'Hides the search input.',
            table: {
                defaultValue: {summary: 'data.length <= 7'},
                type: {summary: 'boolean'},
            },
        },
        removable: {
            control: 'boolean',
            description: 'Displays a button to remove the facet.',
            table: {
                defaultValue: {summary: 'false'},
                type: {summary: 'boolean'},
            },
        },
    },
    render: (props) => (
        <Box w={280}>
            <Facet {...withTitleContextualHelpProps(props)} />
        </Box>
    ),
};
