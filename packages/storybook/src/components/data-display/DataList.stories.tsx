import {Badge, DataList, type DataListProps} from '@coveord/plasma-mantine';
import type {Meta, StoryObj} from '@storybook/react-vite';

type DataListStoryArgs = Pick<DataListProps, 'size' | 'orientation' | 'withDivider'>;

const meta: Meta<DataListStoryArgs> = {
    title: 'Components/Data display/DataList',
    id: 'DataList',
    component: DataList,
    parameters: {
        layout: 'centered',
    },
    args: {
        size: 'sm',
        orientation: 'horizontal',
        withDivider: false,
    },
    argTypes: {
        size: {
            control: 'inline-radio',
            options: ['xs', 'sm', 'md'],
            description: 'Sets the font size and line height of labels and values.',
            table: {
                type: {summary: "'xs' | 'sm' | 'md'"},
                defaultValue: {summary: "'sm'"},
            },
        },
        orientation: {
            control: 'inline-radio',
            options: ['horizontal', 'vertical'],
            description: 'Places each label next to its value, or above it.',
            table: {
                type: {summary: "'horizontal' | 'vertical'"},
                defaultValue: {summary: "'horizontal'"},
            },
        },
        withDivider: {
            control: 'boolean',
            description: 'Adds a border between items.',
            table: {
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
    },
};
export default meta;
type Story = StoryObj<DataListStoryArgs>;

export const Demo: Story = {
    name: 'DataList',
    render: (args) => (
        <DataList {...args}>
            <DataList.Item>
                <DataList.ItemLabel>Name</DataList.ItemLabel>
                <DataList.ItemValue>Product catalog</DataList.ItemValue>
            </DataList.Item>
            <DataList.Item>
                <DataList.ItemLabel>Status</DataList.ItemLabel>
                <DataList.ItemValue>
                    <Badge.Success>Active</Badge.Success>
                </DataList.ItemValue>
            </DataList.Item>
            <DataList.Item>
                <DataList.ItemLabel>Created by</DataList.ItemLabel>
                <DataList.ItemValue>jdoe@example.com</DataList.ItemValue>
            </DataList.Item>
            <DataList.Item>
                <DataList.ItemLabel>Last updated</DataList.ItemLabel>
                <DataList.ItemValue>March 4, 2026</DataList.ItemValue>
            </DataList.Item>
        </DataList>
    ),
};
