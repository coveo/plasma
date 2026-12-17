import {type UseTreeInput, useTree} from '@mantine/core';
import {act, render, screen, userEvent} from '@test-utils';
import {Tree} from '../Tree.js';

const data: Tree.NodeData[] = [
    {
        label: 'src',
        value: 'src',
        children: [
            {label: 'index.ts', value: 'src/index.ts'},
            {label: 'Tree.tsx', value: 'src/Tree.tsx'},
            {label: 'legacy.ts', value: 'src/legacy.ts', nodeProps: {disabled: true}},
        ],
    },
    {label: 'package.json', value: 'package.json'},
    {label: 'README.md', value: 'README.md', nodeProps: {disabled: true}},
    {
        label: 'docs',
        value: 'docs',
        nodeProps: {disabled: true},
        children: [{label: 'guide.md', value: 'docs/guide.md'}],
    },
    {
        label: 'archive',
        value: 'archive',
        children: [{label: 'old.md', value: 'archive/old.md', nodeProps: {disabled: true}}],
    },
];

const dataWithoutDisabledNodes: Tree.NodeData[] = [
    {
        label: 'src',
        value: 'src',
        children: [
            {label: 'index.ts', value: 'src/index.ts'},
            {label: 'Tree.tsx', value: 'src/Tree.tsx'},
        ],
    },
];

interface FixtureProps extends Omit<Tree.Props, 'data' | 'tree'> {
    nodes?: Tree.NodeData[];
    treeOptions?: UseTreeInput;
}

const Fixture = ({nodes = data, treeOptions, ...props}: FixtureProps) => {
    const tree = useTree({initialExpandedState: {src: true, docs: true}, ...treeOptions});
    return (
        <>
            <Tree data={nodes} tree={tree} selectOnClick {...props} />
            <output aria-label="selected">{tree.selectedState.join(',')}</output>
            <output aria-label="checked">{tree.checkedState.join(',')}</output>
            <output aria-label="src checked">{String(tree.isNodeChecked('src'))}</output>
        </>
    );
};

const getNode = (name: string) => screen.getByRole('treeitem', {name: new RegExp(`^${name.replace('.', '\\.')}`)});
const getRow = (name: string) => screen.getByText(name).parentElement as HTMLElement;
// The checkbox and chevron are decorative (the tree item exposes their state), so they have no role to query by.
// These lookups throw when the element is missing, so a renamed class fails the test instead of passing it.
const queryInRow = (name: string, selector: string, description: string) => {
    const element = getRow(name).querySelector<HTMLElement>(selector);
    if (!element) {
        throw new Error(`No ${description} in the ${name} row`);
    }
    return element;
};
const getCheckbox = (name: string) => queryInRow(name, '.mantine-CheckboxIndicator-indicator', 'checkbox');
const getChevron = (name: string) => queryInRow(name, '.tabler-icon-chevron-right', 'chevron');
const getItemsWithCheckedState = () =>
    screen.getAllByRole('treeitem').filter((treeItem) => treeItem.hasAttribute('aria-checked'));
const getStatus = (name: 'selected' | 'checked' | 'src checked') => screen.getByRole('status', {name});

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
        expect(getNode('src')).toHaveAttribute('aria-expanded', 'true');

        await user.click(getChevron('src'));

        expect(getNode('src')).toHaveAttribute('aria-expanded', 'false');
        expect(screen.queryByText('index.ts')).not.toBeInTheDocument();
        expect(getStatus('selected')).toHaveTextContent('');
    });

    it('does not show checkboxes by default', () => {
        render(<Fixture />);

        expect(getItemsWithCheckedState()).toEqual([]);
    });

    it('checks the enabled children of a node when clicking its checkbox, without selecting it', async () => {
        const user = userEvent.setup();
        render(<Fixture withCheckbox />);

        await user.click(getCheckbox('src'));

        expect(getStatus('checked')).toHaveTextContent(/^src\/index\.ts,src\/Tree\.tsx$/);
        expect(getStatus('selected')).toHaveTextContent('');
        expect(getNode('legacy.ts')).toHaveAttribute('aria-checked', 'false');
    });

    it('shows the same checked state for a parent as the tree controller when a disabled child is unchecked', async () => {
        const user = userEvent.setup();
        render(<Fixture withCheckbox />);

        await user.click(getCheckbox('src'));

        expect(getStatus('src checked')).toHaveTextContent('false');
        expect(getNode('src')).toHaveAttribute('aria-checked', 'mixed');
    });

    it('unchecks the enabled children of a node when clicking its checkbox again', async () => {
        const user = userEvent.setup();
        render(<Fixture withCheckbox />);

        await user.click(getCheckbox('src'));
        await user.click(getCheckbox('src'));

        expect(getStatus('checked')).toHaveTextContent(/^$/);
        expect(getNode('src')).toHaveAttribute('aria-checked', 'false');
    });

    it('shows a parent as mixed when only some of its children are checked', async () => {
        const user = userEvent.setup();
        render(<Fixture withCheckbox />);

        await user.click(getCheckbox('index.ts'));

        expect(getCheckbox('src').querySelector('.tabler-icon-minus')).not.toBeNull();
        expect(getNode('src')).toHaveAttribute('aria-checked', 'mixed');
        expect(getNode('index.ts')).toHaveAttribute('aria-checked', 'true');
        expect(getStatus('checked')).toHaveTextContent(/^src\/index\.ts$/);
    });

    it('checks the focused node with the Space key when checkboxes are shown, without collapsing it', async () => {
        const user = userEvent.setup();
        render(<Fixture withCheckbox />);

        act(() => getNode('src').focus());
        await user.keyboard('[Space]');

        expect(getStatus('checked')).toHaveTextContent(/^src\/index\.ts,src\/Tree\.tsx$/);
        expect(getNode('src')).toHaveAttribute('aria-expanded', 'true');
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
        expect(getStatus('selected')).toHaveTextContent('');

        await user.click(getCheckbox('README.md'));
        expect(getStatus('checked')).toHaveTextContent('');
        expect(getNode('README.md')).toHaveAttribute('aria-disabled', 'true');
    });

    it('marks the enabled children of a disabled node as enabled for assistive technologies', () => {
        render(<Fixture />);

        expect(getNode('docs')).toHaveAttribute('aria-disabled', 'true');
        expect(getNode('guide.md')).toHaveAttribute('aria-disabled', 'false');
    });

    it('does not check a disabled node with the Space key', async () => {
        const user = userEvent.setup();
        render(<Fixture withCheckbox checkOnSpace />);

        act(() => getNode('README.md').focus());
        await user.keyboard('[Space]');

        expect(getStatus('checked')).toHaveTextContent('');
    });

    it('leaves disabled nodes out of a Shift range selection', async () => {
        const user = userEvent.setup();
        render(<Fixture />);

        await user.click(screen.getByText('index.ts'));
        await user.keyboard('{Shift>}');
        await user.click(screen.getByText('README.md'));
        await user.keyboard('{/Shift}');

        expect(getStatus('selected')).toHaveTextContent(/^src\/index\.ts,src\/Tree\.tsx,package\.json$/);
    });

    it('selects an enabled node on click', async () => {
        const user = userEvent.setup();
        render(<Fixture />);

        await user.click(screen.getByText('package.json'));

        expect(getStatus('selected')).toHaveTextContent('package.json');
        expect(getNode('package.json')).toHaveAttribute('aria-selected', 'true');
    });

    it('keeps the default Space key behavior when a custom renderNode replaces the checkbox row', async () => {
        const user = userEvent.setup();
        render(
            <Fixture
                withCheckbox
                renderNode={({node, elementProps}) => <div {...elementProps}>Custom {node.label}</div>}
            />,
        );

        act(() => getNode('Custom src').focus());
        await user.keyboard('[Space]');

        expect(getStatus('checked')).toHaveTextContent('');
        expect(getNode('Custom src')).toHaveAttribute('aria-expanded', 'false');
    });

    it('keeps the focus on the tree item of a clicked checkbox or chevron', async () => {
        const user = userEvent.setup();
        render(<Fixture withCheckbox />);

        await user.click(getCheckbox('package.json'));
        expect(getNode('package.json')).toHaveFocus();

        act(() => getNode('index.ts').focus());
        await user.click(getChevron('src'));
        expect(getNode('src')).toHaveFocus();
    });

    it('keeps a checked node checked when a custom renderNode checks it again', async () => {
        const user = userEvent.setup();
        render(
            <Fixture
                renderNode={({node, elementProps, tree}) => (
                    <div {...elementProps}>
                        {node.label}
                        <button type="button" onClick={() => tree.checkNode(node.value)}>
                            Check {node.label}
                        </button>
                    </div>
                )}
            />,
        );

        await user.click(screen.getByRole('button', {name: 'Check package.json'}));
        await user.click(screen.getByRole('button', {name: 'Check package.json'}));

        expect(getStatus('checked')).toHaveTextContent(/^package\.json$/);
    });

    it('checks and unchecks all the children of a node when no node is disabled', async () => {
        const user = userEvent.setup();
        render(<Fixture nodes={dataWithoutDisabledNodes} withCheckbox />);

        await user.click(getCheckbox('src'));
        expect(getStatus('checked')).toHaveTextContent(/^src\/index\.ts,src\/Tree\.tsx$/);
        expect(getNode('src')).toHaveAttribute('aria-checked', 'true');

        await user.click(getCheckbox('src'));
        expect(getStatus('checked')).toHaveTextContent(/^$/);
        expect(getNode('src')).toHaveAttribute('aria-checked', 'false');
    });

    it('checks only the clicked node with checkStrictly, and never a disabled one', async () => {
        const user = userEvent.setup();
        render(<Fixture withCheckbox treeOptions={{checkStrictly: true}} />);

        await user.click(getCheckbox('src'));
        await user.click(getCheckbox('legacy.ts'));

        expect(getStatus('checked')).toHaveTextContent(/^src$/);
        expect(getNode('src')).toHaveAttribute('aria-checked', 'true');
        expect(getNode('index.ts')).toHaveAttribute('aria-checked', 'false');
    });

    it('does not report a change when checking a node whose children are all disabled', async () => {
        const user = userEvent.setup();
        const onCheckedStateChange = vi.fn();
        render(<Fixture withCheckbox treeOptions={{onCheckedStateChange}} />);
        onCheckedStateChange.mockClear();

        await user.click(getCheckbox('archive'));

        expect(onCheckedStateChange).not.toHaveBeenCalled();
    });

    it('applies the disabled rules without a tree prop', async () => {
        const user = userEvent.setup();
        render(<Tree data={data} withCheckbox selectOnClick />);

        await user.click(getCheckbox('src'));
        await user.click(screen.getByText('README.md'));
        await user.click(getCheckbox('README.md'));

        // Mixed: the disabled legacy.ts stays unchecked while its siblings are checked.
        expect(getNode('src')).toHaveAttribute('aria-checked', 'mixed');
        expect(getNode('README.md')).toHaveAttribute('aria-selected', 'false');
        expect(getNode('README.md')).toHaveAttribute('aria-checked', 'false');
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
        expect(getItemsWithCheckedState()).toEqual([]);
    });
});
