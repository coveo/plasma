import {IconChevronRight} from '@coveord/plasma-react-icons';
import {
    Checkbox,
    factory,
    type Factory,
    Tree as MantineTree,
    type RenderTreeNodePayload,
    type TreeCssVariables,
    type TreeNodeData,
    type TreeProps as MantineTreeProps,
    type TreeStylesNames,
    useProps,
    useTree,
} from '@mantine/core';
import {type MouseEvent, type ReactNode, useLayoutEffect, useRef} from 'react';
import classes from './Tree.module.css';
import {isTreeNodeDisabled, useDisabledTreeController} from './useDisabledTreeController.js';

export interface TreeProps extends MantineTreeProps {
    /**
     * Shows a checkbox in each row, bound to the checked state of the tree controller.
     * Clicking it checks or unchecks the node and its children. The Space key checks the focused node,
     * unless `checkOnSpace` is set. Ignored when `renderNode` is set.
     *
     * @default false
     */
    withCheckbox?: boolean;
    /**
     * Renders the leading icon of each row, for example a folder for nodes with children.
     * Rows show no icon when it is not set. Ignored when `renderNode` is set.
     */
    renderIcon?: (payload: RenderTreeNodePayload) => ReactNode;
}

export type TreeFactory = Factory<{
    props: TreeProps;
    ref: HTMLUListElement;
    stylesNames: TreeStylesNames;
    vars: TreeCssVariables;
}>;

interface TreeNodeRowProps extends Pick<TreeProps, 'withCheckbox' | 'renderIcon'> {
    payload: RenderTreeNodePayload;
}

const TreeNodeRow = ({payload, withCheckbox, renderIcon}: TreeNodeRowProps) => {
    const {node, tree, hasChildren, expanded, elementProps} = payload;
    const rowRef = useRef<HTMLDivElement>(null);
    const disabled = isTreeNodeDisabled(node);
    const checked = withCheckbox ? tree.isNodeChecked(node.value) : false;
    const indeterminate = withCheckbox ? tree.isNodeIndeterminate(node.value) : false;

    // Mantine renders the treeitem around this row and doesn't let renderNode set its attributes.
    useLayoutEffect(() => {
        const treeItem = rowRef.current?.parentElement;
        if (!treeItem) {
            return undefined;
        }
        if (withCheckbox) {
            treeItem.setAttribute('aria-checked', indeterminate ? 'mixed' : String(checked));
        }
        // Mantine nests child items inside their parent item: set it on every item so a disabled
        // parent doesn't make its enabled children look disabled to assistive technologies.
        treeItem.setAttribute('aria-disabled', String(disabled));
        return () => {
            treeItem.removeAttribute('aria-checked');
            treeItem.removeAttribute('aria-disabled');
        };
    }, [withCheckbox, checked, indeterminate, disabled]);

    const toggleExpanded = (event: MouseEvent) => {
        event.stopPropagation();
        tree.toggleExpanded(node.value);
    };

    const toggleChecked = (event: MouseEvent) => {
        event.stopPropagation();
        if (checked) {
            tree.uncheckNode(node.value);
        } else {
            tree.checkNode(node.value);
        }
    };

    return (
        <div {...elementProps} ref={rowRef} data-disabled={disabled || undefined}>
            <span className={classes.chevron} onClick={hasChildren ? toggleExpanded : undefined}>
                {hasChildren ? (
                    <IconChevronRight
                        size="100%"
                        className={classes.chevronIcon}
                        data-expanded={expanded || undefined}
                    />
                ) : null}
            </span>
            {withCheckbox ? (
                <Checkbox.Indicator
                    checked={checked}
                    indeterminate={indeterminate}
                    disabled={disabled}
                    onClick={toggleChecked}
                />
            ) : null}
            {renderIcon ? <span className={classes.icon}>{renderIcon(payload)}</span> : null}
            <span className={classes.labelText}>{node.label}</span>
        </div>
    );
};

export const Tree = factory<TreeFactory>((_props) => {
    const {withCheckbox, renderIcon, renderNode, tree, checkOnSpace, expandOnSpace, ...others} = useProps(
        'Tree',
        {},
        _props,
    );
    const defaultController = useTree();
    const controller = useDisabledTreeController(tree ?? defaultController, others.data);
    const showsCheckbox = !!withCheckbox && !renderNode;

    const renderDefaultNode = (payload: RenderTreeNodePayload) => (
        <TreeNodeRow payload={payload} withCheckbox={withCheckbox} renderIcon={renderIcon} />
    );

    return (
        <MantineTree
            {...others}
            tree={controller}
            // With checkboxes, Space checks the focused node; the arrow keys still expand and collapse it.
            checkOnSpace={checkOnSpace ?? showsCheckbox}
            expandOnSpace={expandOnSpace ?? !showsCheckbox}
            renderNode={renderNode ?? renderDefaultNode}
        />
    );
});

Tree.classes = MantineTree.classes;
Tree.varsResolver = MantineTree.varsResolver;
Tree.displayName = 'Tree';

export namespace Tree {
    export type Props = TreeProps;
    export type StylesNames = TreeStylesNames;
    export type CssVariables = TreeCssVariables;
    export type Factory = TreeFactory;
    export type NodeData = TreeNodeData;
    export type RenderNodePayload = RenderTreeNodePayload;
}
