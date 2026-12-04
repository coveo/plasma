import {type TreeNodeData, useTree} from '@mantine/core';
import {render, screen, userEvent} from '@test-utils';
import {Tree, type TreeProps} from '../Tree.js';

const data: TreeNodeData[] = [
    {
        label: 'src',
        value: 'src',
        children: [
            {label: 'index.ts', value: 'src/index.ts'},
            {label: 'Tree.tsx', value: 'src/Tree.tsx'},
        ],
    },
    {label: 'package.json', value: 'package.json'},
    {label: 'README.md', value: 'README.md', nodeProps: {disabled: true}},
];

const Fixture = (props: Omit<TreeProps, 'data' | 'tree'>) => {
    const tree = useTree({initialExpandedState: {src: true}});
    return (
        <>
            <Tree data={data} tree={tree} selectOnClick {...props} />
            <output aria-label="selected">{tree.selectedState.join(',')}</output>
            <output aria-label="checked">
                {tree
                    .getCheckedNodes()
                    .filter(({checked}) => checked)
                    .map(({value}) => value)
                    .join(',')}
            </output>
        </>
    );
};

const getNode = (name: string) => screen.getByRole('treeitem', {name: new RegExp(`^${name.replace('.', '\\.')}`)});
const getRow = (name: string) => screen.getByText(name).parentElement as HTMLElement;

describe('Tree', () => {
    it('renders the label of each node', () => {
        render(<Fixture />);

        expect(screen.getByText('src')).toBeVisible();
        expect(screen.getByText('index.ts')).toBeVisible();
        expect(screen.getByText('package.json')).toBeVisible();
    });

    it('expands and collapses a node with children from its chevron without selecting it', async () => {
        const user = userEvent.setup();
        render(<Fixture expandOnClick={false} />);
        const src = getNode('src');
        expect(src).toHaveAttribute('aria-expanded', 'true');

        await user.click(getRow('src').querySelector('.tabler-icon-chevron-right')!);

        expect(src).toHaveAttribute('aria-expanded', 'false');
        expect(screen.queryByText('index.ts')).not.toBeInTheDocument();
        expect(screen.getByRole('status', {name: 'selected'})).toHaveTextContent('');
    });

    it('does not show checkboxes by default', () => {
        render(<Fixture />);

        expect(getRow('package.json').querySelector('.mantine-CheckboxIndicator-indicator')).toBeNull();
    });

    it('checks a node and its children when clicking its checkbox, without selecting it', async () => {
        const user = userEvent.setup();
        render(<Fixture withCheckbox />);

        await user.click(getRow('src').querySelector('.mantine-CheckboxIndicator-indicator')!);

        expect(screen.getByRole('status', {name: 'checked'})).toHaveTextContent('src/index.ts,src/Tree.tsx');
        expect(screen.getByRole('status', {name: 'selected'})).toHaveTextContent('');
        expect(getRow('src').querySelector('.mantine-CheckboxIndicator-indicator')).toHaveAttribute('data-checked');
    });

    it('shows a parent as indeterminate when only some of its children are checked', async () => {
        const user = userEvent.setup();
        render(<Fixture withCheckbox />);

        await user.click(getRow('index.ts').querySelector('.mantine-CheckboxIndicator-indicator')!);

        const parentCheckbox = getRow('src').querySelector('.mantine-CheckboxIndicator-indicator')!;
        expect(parentCheckbox.querySelector('.tabler-icon-minus')).not.toBeNull();
        expect(screen.getByRole('status', {name: 'checked'})).toHaveTextContent('src/index.ts');
    });

    it('renders the icon returned by renderIcon for each node', () => {
        render(
            <Fixture
                renderIcon={({hasChildren, node}) => (
                    <span data-testid={`icon-${node.value}`}>{hasChildren ? 'folder' : 'file'}</span>
                )}
            />,
        );

        expect(screen.getByTestId('icon-src')).toHaveTextContent('folder');
        expect(screen.getByTestId('icon-package.json')).toHaveTextContent('file');
    });

    it('does not select a disabled node or check its checkbox', async () => {
        const user = userEvent.setup();
        render(<Fixture withCheckbox />);

        await user.click(screen.getByText('README.md'));
        expect(screen.getByRole('status', {name: 'selected'})).toHaveTextContent('');

        await user.click(getRow('README.md').querySelector('.mantine-CheckboxIndicator-indicator')!);
        expect(screen.getByRole('status', {name: 'checked'})).toHaveTextContent('');
        expect(getRow('README.md')).toHaveAttribute('aria-disabled', 'true');
    });

    it('selects an enabled node on click', async () => {
        const user = userEvent.setup();
        render(<Fixture />);

        await user.click(screen.getByText('package.json'));

        expect(screen.getByRole('status', {name: 'selected'})).toHaveTextContent('package.json');
        expect(getNode('package.json')).toHaveAttribute('aria-selected', 'true');
    });

    it('uses the renderNode passed by the consumer instead of the default row', () => {
        render(
            <Fixture
                withCheckbox
                renderNode={({node, elementProps}) => <div {...elementProps}>Custom {node.label}</div>}
            />,
        );

        expect(screen.getByText('Custom package.json')).toBeVisible();
        expect(screen.queryByText('package.json')).not.toBeInTheDocument();
        expect(document.querySelector('.mantine-CheckboxIndicator-indicator')).toBeNull();
    });
});
