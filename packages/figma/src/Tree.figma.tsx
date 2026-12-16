import {Tree, type TreeNodeData} from '@coveord/plasma-mantine';
import {IconFile, IconFolder} from '@coveord/plasma-react-icons';
import {figma} from '@figma/code-connect';

const TREE_URL = 'https://www.figma.com/design/FIkUthFdwxiJKSBE06qjY0/Plasma---Components?node-id=11478-1888';

// The rows of the Figma data slot map to the data prop of Tree.
const data: TreeNodeData[] = [];

const props = {
    withLines: figma.enum('withLines', {
        false: undefined,
        true: true,
    }),
    withCheckbox: figma.enum('_withCheckbox', {
        false: undefined,
        true: true,
    }),
};

figma.connect(Tree, TREE_URL, {
    variant: {_withIcon: 'false'},
    props,
    example: ({withLines, withCheckbox}) => <Tree data={data} withLines={withLines} withCheckbox={withCheckbox} />,
});

figma.connect(Tree, TREE_URL, {
    variant: {_withIcon: 'true'},
    props,
    example: ({withLines, withCheckbox}) => (
        <Tree
            data={data}
            withLines={withLines}
            withCheckbox={withCheckbox}
            renderIcon={({hasChildren}) => (hasChildren ? <IconFolder size={16} /> : <IconFile size={16} />)}
        />
    ),
});
