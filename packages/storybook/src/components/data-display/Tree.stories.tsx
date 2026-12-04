import {
    Box,
    filterTreeData,
    getTreeExpandedState,
    Highlight,
    Stack,
    TextInput,
    Tree,
    type RenderTreeNodePayload,
    type TreeNodeData,
    type TreeProps,
    useTree,
} from '@coveord/plasma-mantine';
import {IconFile, IconFolder, IconSearch} from '@coveord/plasma-react-icons';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {useEffect, useMemo, useState} from 'react';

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
            {
                label: 'hooks',
                value: 'src/hooks',
                children: [{label: 'useTree.ts', value: 'src/hooks/useTree.ts'}],
            },
        ],
    },
    {label: 'package.json', value: 'package.json'},
];

const dataWithDisabledNodes: TreeNodeData[] = [
    {
        label: 'src',
        value: 'src',
        children: [
            {label: 'index.ts', value: 'src/index.ts'},
            {label: 'legacy.ts', value: 'src/legacy.ts', nodeProps: {disabled: true}},
            {label: 'generated.ts', value: 'src/generated.ts', nodeProps: {disabled: true}},
        ],
    },
    {label: 'package.json', value: 'package.json'},
];

const renderFileIcon = ({hasChildren}: RenderTreeNodePayload) =>
    hasChildren ? <IconFolder size={16} /> : <IconFile size={16} />;

const highlightLabels = (nodes: TreeNodeData[], query: string): TreeNodeData[] =>
    nodes.map((node) => ({
        ...node,
        label: <Highlight highlight={query}>{String(node.label)}</Highlight>,
        children: node.children && highlightLabels(node.children, query),
    }));

interface TreeStoryArgs extends Pick<TreeProps, 'withLines' | 'withCheckbox' | 'selectOnClick'> {
    withIcon: boolean;
}

const ExpandedTree = ({withIcon, ...props}: Partial<TreeStoryArgs> & Partial<TreeProps>) => {
    const tree = useTree({initialExpandedState: getTreeExpandedState(props.data ?? data, '*')});
    return (
        <Box w={280}>
            <Tree data={data} tree={tree} renderIcon={withIcon ? renderFileIcon : undefined} {...props} />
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
        withLines: false,
        withCheckbox: false,
        withIcon: false,
        selectOnClick: true,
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
    render: (args) => <ExpandedTree {...args} />,
};

export const WithLines: Story = {
    name: 'With lines',
    args: {withLines: true},
    render: (args) => <ExpandedTree {...args} />,
};

export const WithCheckboxes: Story = {
    name: 'With checkboxes',
    args: {withCheckbox: true},
    render: (args) => <ExpandedTree {...args} />,
};

export const WithIcons: Story = {
    name: 'With icons',
    args: {withIcon: true},
    render: (args) => <ExpandedTree {...args} />,
};

const DisabledNodesTree = (args: TreeStoryArgs) => {
    const tree = useTree({
        initialExpandedState: getTreeExpandedState(dataWithDisabledNodes, '*'),
        initialSelectedState: ['src/generated.ts'],
    });
    return (
        <Box w={280}>
            <Tree
                {...args}
                data={dataWithDisabledNodes}
                tree={tree}
                renderIcon={args.withIcon ? renderFileIcon : undefined}
            />
        </Box>
    );
};

export const DisabledNodes: Story = {
    name: 'Disabled nodes',
    args: {withCheckbox: true},
    render: (args) => <DisabledNodesTree {...args} />,
};

const SearchableTree = (args: TreeStoryArgs) => {
    const [query, setQuery] = useState('');
    const tree = useTree({initialExpandedState: getTreeExpandedState(data, '*')});
    const filteredData = useMemo(() => filterTreeData(data, query), [query]);

    useEffect(() => {
        if (query) {
            tree.setExpandedState(getTreeExpandedState(filteredData, '*'));
        }
    }, [filteredData]);

    return (
        <Stack gap="xs" w={280}>
            <TextInput
                aria-label="Search files"
                placeholder="Search"
                leftSection={<IconSearch size={16} />}
                value={query}
                onChange={(event) => setQuery(event.currentTarget.value)}
            />
            <Tree
                {...args}
                data={highlightLabels(filteredData, query)}
                tree={tree}
                renderIcon={args.withIcon ? renderFileIcon : undefined}
            />
        </Stack>
    );
};

export const Search: Story = {
    name: 'Search',
    args: {withIcon: true},
    render: (args) => <SearchableTree {...args} />,
};
