import {
    Box,
    getTreeExpandedState,
    Tree,
    type RenderTreeNodePayload,
    type TreeNodeData,
    type TreeProps,
    useTree,
} from '@coveord/plasma-mantine';
import {IconFile, IconFolder} from '@coveord/plasma-react-icons';
import type {Meta, StoryObj} from '@storybook/react-vite';

const data: TreeNodeData[] = [
    {
        label: 'src',
        value: 'src',
        children: [
            {
                label: 'components',
                value: 'src/components',
                children: [
                    {label: 'Accordion.tsx', value: 'src/components/Accordion.tsx'},
                    {label: 'Tree.tsx', value: 'src/components/Tree.tsx'},
                ],
            },
            {label: 'generated.ts', value: 'src/generated.ts', nodeProps: {disabled: true}},
        ],
    },
    {label: 'package.json', value: 'package.json'},
];

const renderFileIcon = ({hasChildren}: RenderTreeNodePayload) =>
    hasChildren ? <IconFolder size={16} /> : <IconFile size={16} />;

interface TreeStoryArgs extends Pick<TreeProps, 'withLines' | 'withCheckbox' | 'selectOnClick'> {
    withIcon: boolean;
}

const TreeDemo = ({withIcon, ...args}: TreeStoryArgs) => {
    const tree = useTree({initialExpandedState: getTreeExpandedState(data, '*')});
    return (
        <Box w={280}>
            <Tree
                {...args}
                aria-label="Project files"
                data={data}
                tree={tree}
                renderIcon={withIcon ? renderFileIcon : undefined}
            />
        </Box>
    );
};

const meta: Meta<TreeStoryArgs> = {
    title: 'Components/Data display/Tree',
    id: 'Tree',
    component: Tree,
    parameters: {
        layout: 'centered',
    },
    args: {
        withLines: true,
        withCheckbox: true,
        withIcon: true,
        selectOnClick: false,
    },
    argTypes: {
        withLines: {
            control: 'boolean',
            description: 'Draws lines that connect each child to its parent.',
            table: {
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
        withCheckbox: {
            control: 'boolean',
            description: 'Shows a checkbox in each row. Checking a parent checks all its children.',
            table: {
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
        withIcon: {
            control: 'boolean',
            name: 'renderIcon',
            description:
                'Renders the leading icon of each row. This demo shows a folder for rows with children and a file for the others.',
            table: {
                type: {summary: '(payload: RenderTreeNodePayload) => ReactNode'},
                defaultValue: {summary: 'undefined'},
            },
        },
        selectOnClick: {
            control: 'boolean',
            description: 'Selects a node when its row is clicked.',
            table: {
                type: {summary: 'boolean'},
                defaultValue: {summary: 'false'},
            },
        },
    },
};
export default meta;
type Story = StoryObj<TreeStoryArgs>;

export const Demo: Story = {
    name: 'Tree',
    render: (args) => <TreeDemo {...args} />,
};
